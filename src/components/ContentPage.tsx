'use client';

import { useState } from 'react';
import type { Content, Subject, Flashcard, Quiz } from '@/types';
import { summarizeText, generateFlashcards, generateQuizQuestions } from '@/utils/ai';

interface ContentPageProps {
  theme: 'light' | 'dark';
  subjects: Subject[];
  contents: Content[];
  onAddContent: (content: Omit<Content, 'id' | 'createdAt' | 'updatedAt'>) => Content;
  onUpdateContent: (id: string, updates: Partial<Content>) => void;
  onDeleteContent: (id: string) => void;
  onAddFlashcards: (cards: Omit<Flashcard, 'id'>[]) => void;
  onAddQuiz: (quiz: Omit<Quiz, 'id' | 'attempts'>) => void;
}

export default function ContentPage({ theme, subjects, contents, onAddContent, onUpdateContent, onDeleteContent, onAddFlashcards, onAddQuiz }: ContentPageProps) {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || '');
  const [selectedContent, setSelectedContent] = useState<Content | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingAction, setLoadingAction] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');

  const cardBg = theme === 'dark' ? 'bg-slate-800' : 'bg-white';
  const inputBg = theme === 'dark' ? 'bg-slate-700' : 'bg-slate-50';
  const textSecondary = theme === 'dark' ? 'text-slate-400' : 'text-slate-500';

  const filteredContents = contents.filter(c => {
    const matchesSearch = c.title.includes(searchQuery) || c.text.includes(searchQuery);
    const matchesSubject = filterSubject === 'all' || c.subjectId === filterSubject;
    return matchesSearch && matchesSubject;
  });

  const handleAddContent = () => {
    if (!title.trim() || !text.trim()) return;
    const newContent = onAddContent({ title: title.trim(), text: text.trim(), subjectId });
    setSelectedContent(newContent);
    setTitle('');
    setText('');
  };

  const handleSummarize = async () => {
    if (!selectedContent) return;
    setIsLoading(true);
    setLoadingAction('جاري التلخيص...');
    try {
      const result = await summarizeText(selectedContent.text);
      onUpdateContent(selectedContent.id, { summary: result.summary, keyPoints: result.keyPoints });
      setSelectedContent({ ...selectedContent, summary: result.summary, keyPoints: result.keyPoints });
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
      setLoadingAction('');
    }
  };

  const handleGenerateFlashcards = async () => {
    if (!selectedContent) return;
    setIsLoading(true);
    setLoadingAction('جاري إنشاء البطاقات...');
    try {
      const cards = await generateFlashcards(selectedContent.text, selectedContent.id);
      onAddFlashcards(cards);
      alert(`تم إنشاء ${cards.length} بطاقة! 🎴`);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
      setLoadingAction('');
    }
  };

  const handleGenerateQuiz = async () => {
    if (!selectedContent) return;
    setIsLoading(true);
    setLoadingAction('جاري إنشاء الاختبار...');
    try {
      const questions = await generateQuizQuestions(selectedContent.text, selectedContent.id);
      onAddQuiz({ contentId: selectedContent.id, title: `اختبار: ${selectedContent.title}`, questions });
      alert(`تم إنشاء اختبار بـ ${questions.length} سؤال! 📋`);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
      setLoadingAction('');
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 animate-fadeIn">
      {/* Sidebar */}
      <div className={`${cardBg} rounded-xl sm:rounded-2xl p-4 sm:p-6 w-full lg:w-80 lg:flex-shrink-0`}>
        <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">📚 المحتويات</h2>
        <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
          <input type="text" placeholder="🔍 بحث..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className={`input-field ${inputBg}`} />
          <select value={filterSubject} onChange={e => setFilterSubject(e.target.value)} className={`input-field ${inputBg}`}>
            <option value="all">جميع المواد</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
          </select>
        </div>
        <div className="space-y-2 max-h-48 sm:max-h-64 lg:max-h-96 overflow-y-auto">
          {filteredContents.length === 0 ? (
            <p className={`text-center py-6 sm:py-8 ${textSecondary} text-sm`}>لا توجد محتويات 📭</p>
          ) : (
            filteredContents.map(content => {
              const subject = subjects.find(s => s.id === content.subjectId);
              return (
                <div key={content.id} onClick={() => setSelectedContent(content)}
                  className={`p-2 sm:p-3 rounded-xl cursor-pointer transition-all ${selectedContent?.id === content.id ? 'bg-indigo-500 text-white' : theme === 'dark' ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{subject?.icon}</span>
                    <span className="font-medium text-sm truncate">{content.title}</span>
                  </div>
                  <div className={`text-xs mt-1 ${selectedContent?.id === content.id ? 'text-indigo-100' : textSecondary}`}>
                    {content.summary ? '✓ ملخص' : ''}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 space-y-4 sm:space-y-6">
        {/* Add Content Form */}
        <div className={`${cardBg} rounded-xl sm:rounded-2xl p-4 sm:p-6`}>
          <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">➕ إضافة محتوى جديد</h2>
          <div className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <input type="text" placeholder="عنوان المحتوى" value={title} onChange={e => setTitle(e.target.value)} className={`input-field ${inputBg}`} />
              <select value={subjectId} onChange={e => setSubjectId(e.target.value)} className={`input-field ${inputBg}`}>
                {subjects.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
              </select>
            </div>
            <textarea placeholder="الصق أو اكتب المحتوى التعليمي هنا..." value={text} onChange={e => setText(e.target.value)} className={`input-field textarea-field ${inputBg}`} rows={4} />
            <button onClick={handleAddContent} disabled={!title.trim() || !text.trim()} className="btn-primary w-full disabled:opacity-50">حفظ المحتوى 💾</button>
          </div>
        </div>

        {/* Selected Content */}
        {selectedContent && (
          <div className={`${cardBg} rounded-xl sm:rounded-2xl p-4 sm:p-6 animate-slideIn`}>
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <h2 className="text-lg sm:text-xl font-bold truncate flex-1">{selectedContent.title}</h2>
              <button onClick={() => { if (confirm('حذف؟')) { onDeleteContent(selectedContent.id); setSelectedContent(null); }}} className="text-red-500 p-2">🗑️</button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-6">
              <button onClick={handleSummarize} disabled={isLoading} className="btn-primary flex-1 sm:flex-none disabled:opacity-50 text-sm sm:text-base">
                {isLoading && loadingAction.includes('تلخيص') ? '⏳' : '📝'} تلخيص
              </button>
              <button onClick={handleGenerateFlashcards} disabled={isLoading} className="btn-secondary flex-1 sm:flex-none disabled:opacity-50 text-sm sm:text-base">
                {isLoading && loadingAction.includes('بطاقات') ? '⏳' : '🎴'} بطاقات
              </button>
              <button onClick={handleGenerateQuiz} disabled={isLoading} className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-gradient-to-l from-amber-500 to-orange-500 text-white font-medium disabled:opacity-50 text-sm sm:text-base">
                {isLoading && loadingAction.includes('اختبار') ? '⏳' : '📋'} اختبار
              </button>
            </div>

            {isLoading && (
              <div className={`p-3 sm:p-4 rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-100'} text-center mb-4 text-sm`}>
                <div className="animate-pulse">{loadingAction}</div>
              </div>
            )}

            {/* Original Text */}
            <div className={`p-3 sm:p-4 rounded-xl ${theme === 'dark' ? 'bg-slate-700/50' : 'bg-slate-50'} mb-3 sm:mb-4`}>
              <h3 className="font-bold mb-2 text-sm sm:text-base">📄 النص الأصلي</h3>
              <p className={`${textSecondary} whitespace-pre-wrap leading-relaxed text-sm`}>
                {selectedContent.text.substring(0, 300)}{selectedContent.text.length > 300 && '...'}
              </p>
            </div>

            {/* Summary */}
            {selectedContent.summary && (
              <div className={`p-3 sm:p-4 rounded-xl border-r-4 border-indigo-500 ${theme === 'dark' ? 'bg-slate-700/50' : 'bg-indigo-50'} mb-3 sm:mb-4`}>
                <h3 className="font-bold mb-2 text-sm sm:text-base">📝 الملخص</h3>
                <p className="whitespace-pre-wrap leading-relaxed text-sm">{selectedContent.summary}</p>
              </div>
            )}

            {/* Key Points */}
            {selectedContent.keyPoints && selectedContent.keyPoints.length > 0 && (
              <div className={`p-3 sm:p-4 rounded-xl border-r-4 border-emerald-500 ${theme === 'dark' ? 'bg-slate-700/50' : 'bg-emerald-50'}`}>
                <h3 className="font-bold mb-2 text-sm sm:text-base">🎯 النقاط الرئيسية</h3>
                <ul className="space-y-1 sm:space-y-2">
                  {selectedContent.keyPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-emerald-500">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

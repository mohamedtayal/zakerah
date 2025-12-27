'use client';

import { useState, useMemo } from 'react';
import type { Flashcard, Content, Subject } from '@/types';

interface FlashcardsPageProps {
  theme: 'light' | 'dark';
  flashcards: Flashcard[];
  contents: Content[];
  subjects: Subject[];
  onUpdateFlashcard: (id: string, updates: Partial<Flashcard>) => void;
}

export default function FlashcardsPage({ theme, flashcards, contents, subjects, onUpdateFlashcard }: FlashcardsPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [filterContent, setFilterContent] = useState('all');
  const [showMastered, setShowMastered] = useState(true);

  const cardBg = theme === 'dark' ? 'bg-slate-800' : 'bg-white';
  const textSecondary = theme === 'dark' ? 'text-slate-400' : 'text-slate-500';

  const filteredCards = useMemo(() => {
    return flashcards.filter(card => {
      const matchesContent = filterContent === 'all' || card.contentId === filterContent;
      const matchesMastered = showMastered || !card.mastered;
      return matchesContent && matchesMastered;
    });
  }, [flashcards, filterContent, showMastered]);

  const currentCard = filteredCards[currentIndex];
  const progress = filteredCards.length > 0 ? ((currentIndex + 1) / filteredCards.length) * 100 : 0;

  const goToNext = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex(prev => (prev + 1) % filteredCards.length), 200);
  };

  const goToPrev = () => {
    setIsFlipped(false);
    setTimeout(() => setCurrentIndex(prev => (prev - 1 + filteredCards.length) % filteredCards.length), 200);
  };

  const markAsReviewed = () => {
    if (currentCard) {
      onUpdateFlashcard(currentCard.id, { reviewed: true, reviewCount: currentCard.reviewCount + 1, lastReviewed: new Date() });
    }
    goToNext();
  };

  const markAsMastered = () => {
    if (currentCard) {
      onUpdateFlashcard(currentCard.id, { reviewed: true, mastered: true, reviewCount: currentCard.reviewCount + 1, lastReviewed: new Date() });
    }
    goToNext();
  };

  const stats = {
    total: flashcards.length,
    reviewed: flashcards.filter(f => f.reviewed).length,
    mastered: flashcards.filter(f => f.mastered).length,
    remaining: flashcards.filter(f => !f.mastered).length,
  };

  return (
    <div className="space-y-4 sm:space-y-6 animate-fadeIn">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
        {[
          { label: 'إجمالي', value: stats.total, icon: '🎴' },
          { label: 'مراجعة', value: stats.reviewed, icon: '👁️' },
          { label: 'إتقان', value: stats.mastered, icon: '⭐' },
          { label: 'متبقي', value: stats.remaining, icon: '📚' },
        ].map((stat, index) => (
          <div key={index} className={`${cardBg} rounded-xl p-3 sm:p-4 text-center`}>
            <div className="text-xl sm:text-2xl mb-1">{stat.icon}</div>
            <div className="text-lg sm:text-2xl font-bold">{stat.value}</div>
            <div className={`text-xs sm:text-sm ${textSecondary}`}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className={`${cardBg} rounded-xl sm:rounded-2xl p-3 sm:p-4`}>
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <select value={filterContent} onChange={e => { setFilterContent(e.target.value); setCurrentIndex(0); setIsFlipped(false); }}
            className={`input-field sm:max-w-xs ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-50'}`}>
            <option value="all">جميع المحتويات</option>
            {contents.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
          <label className="flex items-center gap-2 cursor-pointer text-sm sm:text-base">
            <input type="checkbox" checked={showMastered} onChange={e => { setShowMastered(e.target.checked); setCurrentIndex(0); }} className="w-4 h-4 sm:w-5 sm:h-5 rounded" />
            <span>إظهار المُتقنة</span>
          </label>
          <button onClick={() => { setCurrentIndex(Math.floor(Math.random() * filteredCards.length)); setIsFlipped(false); }}
            className={`px-4 py-2 rounded-lg text-sm sm:text-base ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-100'}`}>
            🔀 خلط
          </button>
        </div>
      </div>

      {/* Flashcard Area */}
      {filteredCards.length === 0 ? (
        <div className={`${cardBg} rounded-xl sm:rounded-2xl p-8 sm:p-12 text-center`}>
          <div className="text-5xl sm:text-6xl mb-4">🎴</div>
          <h3 className="text-lg sm:text-xl font-bold mb-2">لا توجد بطاقات</h3>
          <p className={`text-sm sm:text-base ${textSecondary}`}>أنشئ بطاقات من صفحة المحتوى</p>
        </div>
      ) : (
        <>
          {/* Progress */}
          <div className={`${cardBg} rounded-xl p-3 sm:p-4`}>
            <div className="flex items-center justify-between mb-2 text-sm sm:text-base">
              <span className={textSecondary}>التقدم</span>
              <span className="font-bold">{currentIndex + 1} / {filteredCards.length}</span>
            </div>
            <div className={`h-2 rounded-full ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-200'}`}>
              <div className="progress-bar" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Card */}
          <div className="flex justify-center px-2">
            <div className={`flashcard w-full max-w-md h-56 sm:h-72 lg:h-80 cursor-pointer ${isFlipped ? 'flipped' : ''}`} onClick={() => setIsFlipped(!isFlipped)}>
              <div className="flashcard-inner">
                <div className={`flashcard-front ${cardBg} border-2 ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
                  <div className="text-center">
                    <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">❓</div>
                    <p className="text-sm sm:text-base lg:text-lg font-medium leading-relaxed px-2">{currentCard?.front}</p>
                    <p className={`mt-3 sm:mt-4 text-xs sm:text-sm ${textSecondary}`}>اضغط لرؤية الإجابة</p>
                  </div>
                </div>
                <div className="flashcard-back bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                  <div className="text-center">
                    <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">💡</div>
                    <p className="text-sm sm:text-base lg:text-lg font-medium leading-relaxed px-2">{currentCard?.back}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card Status */}
          {currentCard && (
            <div className="flex justify-center gap-2 flex-wrap">
              {currentCard.mastered && <span className="px-2 py-1 rounded-full bg-amber-500/20 text-amber-500 text-xs sm:text-sm">⭐ مُتقنة</span>}
              {currentCard.reviewed && !currentCard.mastered && <span className="px-2 py-1 rounded-full bg-blue-500/20 text-blue-500 text-xs sm:text-sm">👁️ مراجعة {currentCard.reviewCount}x</span>}
              {!currentCard.reviewed && <span className="px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-500 text-xs sm:text-sm">🆕 جديدة</span>}
            </div>
          )}

          {/* Controls */}
          <div className="flex justify-center gap-2 sm:gap-4 flex-wrap">
            <button onClick={goToPrev} className={`p-3 sm:p-4 rounded-xl text-sm sm:text-base ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-100'}`}>→ السابقة</button>
            <button onClick={markAsReviewed} className="px-4 sm:px-6 py-3 sm:py-4 rounded-xl bg-blue-500 text-white font-medium text-sm sm:text-base">👁️ راجعت</button>
            <button onClick={markAsMastered} className="px-4 sm:px-6 py-3 sm:py-4 rounded-xl bg-amber-500 text-white font-medium text-sm sm:text-base">⭐ أتقنت</button>
            <button onClick={goToNext} className={`p-3 sm:p-4 rounded-xl text-sm sm:text-base ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-100'}`}>التالية ←</button>
          </div>
        </>
      )}
    </div>
  );
}

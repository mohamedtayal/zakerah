'use client';

import type { Content, Flashcard, Quiz, Subject } from '@/types';

interface HomePageProps {
  theme: 'light' | 'dark';
  subjects: Subject[];
  contents: Content[];
  flashcards: Flashcard[];
  quizzes: Quiz[];
  onNavigate: (page: string) => void;
}

export default function HomePage({ theme, subjects, contents, flashcards, quizzes, onNavigate }: HomePageProps) {
  const cardBg = theme === 'dark' ? 'bg-slate-800' : 'bg-white';
  const textSecondary = theme === 'dark' ? 'text-slate-400' : 'text-slate-500';

  const stats = [
    { label: 'المحتويات', value: contents.length, icon: '📝', color: 'from-indigo-500 to-purple-500' },
    { label: 'البطاقات', value: flashcards.length, icon: '🎴', color: 'from-emerald-500 to-teal-500' },
    { label: 'الاختبارات', value: quizzes.length, icon: '📋', color: 'from-amber-500 to-orange-500' },
    { label: 'المراجعات', value: flashcards.filter(f => f.reviewed).length, icon: '✅', color: 'from-pink-500 to-rose-500' },
  ];

  const recentContents = contents.slice(-3).reverse();

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8 animate-fadeIn">
      <div className={`${cardBg} rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-center relative overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-bl from-indigo-500/10 to-purple-500/10" />
        <div className="relative">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 sm:mb-4">
            مرحباً بك في <span className="bg-gradient-to-l from-indigo-500 to-purple-600 bg-clip-text text-transparent">مُذاكر</span> 📚
          </h1>
          <p className={`text-sm sm:text-base lg:text-lg ${textSecondary} mb-4 sm:mb-6 max-w-2xl mx-auto`}>
            أداتك الذكية للمذاكرة والتحضير للاختبارات
          </p>
          <button onClick={() => onNavigate('content')} className="btn-primary">
            ابدأ الآن ✨
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
        {stats.map((stat, index) => (
          <div key={index} className={`${cardBg} rounded-xl p-3 sm:p-4 lg:p-5 text-center cursor-pointer active:scale-95 transition-transform`}
            onClick={() => onNavigate(stat.label === 'المحتويات' ? 'content' : stat.label === 'البطاقات' ? 'flashcards' : 'quizzes')}>
            <div className="text-2xl sm:text-3xl lg:text-4xl mb-1 sm:mb-2">{stat.icon}</div>
            <div className={`text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-l ${stat.color} bg-clip-text text-transparent`}>{stat.value}</div>
            <div className={`text-xs sm:text-sm ${textSecondary}`}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div className={`${cardBg} rounded-xl sm:rounded-2xl p-4 sm:p-6`}>
        <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">إجراءات سريعة ⚡</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 lg:gap-4">
          <button onClick={() => onNavigate('content')} className="flex items-center justify-center gap-2 p-3 sm:p-4 rounded-xl bg-gradient-to-l from-indigo-500 to-purple-500 text-white font-medium active:scale-95 transition-transform">
            <span className="text-xl">➕</span><span className="text-sm sm:text-base">إضافة محتوى</span>
          </button>
          <button onClick={() => onNavigate('flashcards')} className="flex items-center justify-center gap-2 p-3 sm:p-4 rounded-xl bg-gradient-to-l from-emerald-500 to-teal-500 text-white font-medium active:scale-95 transition-transform">
            <span className="text-xl">🎴</span><span className="text-sm sm:text-base">مراجعة البطاقات</span>
          </button>
          <button onClick={() => onNavigate('quizzes')} className="flex items-center justify-center gap-2 p-3 sm:p-4 rounded-xl bg-gradient-to-l from-amber-500 to-orange-500 text-white font-medium active:scale-95 transition-transform">
            <span className="text-xl">📝</span><span className="text-sm sm:text-base">اختبر نفسك</span>
          </button>
        </div>
      </div>

      <div className={`${cardBg} rounded-xl sm:rounded-2xl p-4 sm:p-6`}>
        <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">المواد الدراسية 📖</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {subjects.map(subject => {
            const subjectContents = contents.filter(c => c.subjectId === subject.id).length;
            return (
              <div key={subject.id} className={`p-3 sm:p-4 rounded-xl border-2 cursor-pointer active:scale-95 transition-all ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}
                style={{ borderColor: subjectContents > 0 ? subject.color : undefined }}>
                <div className="text-2xl sm:text-3xl mb-1">{subject.icon}</div>
                <div className="font-medium text-sm sm:text-base">{subject.name}</div>
                <div className={`text-xs sm:text-sm ${textSecondary}`}>{subjectContents} محتوى</div>
              </div>
            );
          })}
        </div>
      </div>

      {recentContents.length > 0 && (
        <div className={`${cardBg} rounded-xl sm:rounded-2xl p-4 sm:p-6`}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg sm:text-xl font-bold">آخر المحتويات 📄</h2>
            <button onClick={() => onNavigate('content')} className="text-indigo-500 text-sm sm:text-base">عرض الكل ←</button>
          </div>
          <div className="space-y-2">
            {recentContents.map(content => {
              const subject = subjects.find(s => s.id === content.subjectId);
              return (
                <div key={content.id} className={`p-3 rounded-xl ${theme === 'dark' ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{subject?.icon || '📄'}</span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm truncate">{content.title}</h3>
                      <p className={`text-xs ${textSecondary}`}>{subject?.name}</p>
                    </div>
                    {content.summary && <span className="text-emerald-500 text-sm">✓</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className={`${cardBg} rounded-xl sm:rounded-2xl p-4 sm:p-6 border-r-4 border-indigo-500`}>
        <h2 className="text-lg sm:text-xl font-bold mb-2">💡 نصيحة اليوم</h2>
        <p className={`text-sm sm:text-base ${textSecondary}`}>استخدم تقنية التكرار المتباعد لتحسين الذاكرة. راجع البطاقات بانتظام!</p>
      </div>
    </div>
  );
}

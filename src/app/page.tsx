'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import Header from '@/components/Header';
import HomePage from '@/components/HomePage';
import ContentPage from '@/components/ContentPage';
import FlashcardsPage from '@/components/FlashcardsPage';
import QuizzesPage from '@/components/QuizzesPage';
import RemindersPage from '@/components/RemindersPage';
import ChatAssistant from '@/components/ChatAssistant';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const store = useStore();

  // تطبيق الثيم على الـ body
  useEffect(() => {
    document.body.className = store.theme;
  }, [store.theme]);

  // عرض شاشة التحميل
  if (!store.isLoaded) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${store.theme === 'dark' ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">📚</div>
          <p className={store.theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}>
            جاري التحميل...
          </p>
        </div>
      </div>
    );
  }

  // تحديد الصفحة الحالية
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            theme={store.theme}
            subjects={store.subjects}
            contents={store.contents}
            flashcards={store.flashcards}
            quizzes={store.quizzes}
            onNavigate={setCurrentPage}
          />
        );
      case 'content':
        return (
          <ContentPage
            theme={store.theme}
            subjects={store.subjects}
            contents={store.contents}
            onAddContent={store.addContent}
            onUpdateContent={store.updateContent}
            onDeleteContent={store.deleteContent}
            onAddFlashcards={store.addFlashcards}
            onAddQuiz={store.addQuiz}
          />
        );
      case 'flashcards':
        return (
          <FlashcardsPage
            theme={store.theme}
            flashcards={store.flashcards}
            contents={store.contents}
            subjects={store.subjects}
            onUpdateFlashcard={store.updateFlashcard}
          />
        );
      case 'quizzes':
        return (
          <QuizzesPage
            theme={store.theme}
            quizzes={store.quizzes}
            contents={store.contents}
            onUpdateQuiz={store.updateQuiz}
          />
        );
      case 'reminders':
        return (
          <RemindersPage
            theme={store.theme}
            reminders={store.reminders}
            contents={store.contents}
            onAddReminder={store.addReminder}
            onDeleteReminder={store.deleteReminder}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen min-h-dvh flex flex-col transition-colors duration-300 ${
      store.theme === 'dark' ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      <Header
        theme={store.theme}
        onToggleTheme={store.toggleTheme}
        onNavigate={setCurrentPage}
        currentPage={currentPage}
      />
      
      <main className="flex-1 w-full px-3 sm:px-4 lg:px-6 py-4 sm:py-6">
        {renderPage()}
      </main>

      <ChatAssistant
        theme={store.theme}
        chatHistory={store.chatHistory}
        onAddMessage={store.addChatMessage}
        onClearChat={store.clearChat}
      />

      {/* Footer */}
      <footer className={`py-3 sm:py-4 text-center text-xs sm:text-sm ${
        store.theme === 'dark' ? 'text-slate-500' : 'text-slate-400'
      }`}>
        <p>صُنع بـ ❤️ للطلاب</p>
      </footer>
    </div>
  );
}

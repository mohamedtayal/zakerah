'use client';

import { useState } from 'react';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Header({ theme, onToggleTheme, onNavigate, currentPage }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'الرئيسية', icon: '🏠' },
    { id: 'content', label: 'المحتوى', icon: '📝' },
    { id: 'flashcards', label: 'البطاقات', icon: '🎴' },
    { id: 'quizzes', label: 'الاختبارات', icon: '📋' },
    { id: 'reminders', label: 'التذكيرات', icon: '⏰' },
  ];

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-lg ${theme === 'dark' ? 'bg-slate-900/90' : 'bg-white/90'} border-b ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
      <div className="w-full px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <span className="text-2xl sm:text-3xl">📚</span>
            <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-l from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              مُذاكر
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 lg:px-4 py-2 rounded-lg font-medium transition-all text-sm lg:text-base ${
                  currentPage === item.id
                    ? 'bg-indigo-500 text-white'
                    : theme === 'dark'
                    ? 'text-slate-300 hover:bg-slate-800'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span className="ml-1 lg:ml-2">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className={`p-2 rounded-lg transition-all ${
                theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'
              }`}
              aria-label="تبديل الوضع"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden p-2 rounded-lg text-xl ${
                theme === 'dark' ? 'bg-slate-800' : 'bg-slate-100'
              }`}
              aria-label="القائمة"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className={`md:hidden py-3 border-t ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'} animate-fadeIn`}>
            <div className="grid grid-cols-2 gap-2">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMenuOpen(false);
                  }}
                  className={`flex items-center justify-center gap-2 px-3 py-3 rounded-xl font-medium transition-all ${
                    currentPage === item.id
                      ? 'bg-indigo-500 text-white'
                      : theme === 'dark'
                      ? 'text-slate-300 bg-slate-800'
                      : 'text-slate-600 bg-slate-100'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

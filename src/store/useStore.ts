'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Subject, Content, Flashcard, Quiz, Reminder, ChatMessage } from '@/types';

// توليد معرف فريد
const generateId = () => Math.random().toString(36).substring(2, 15);

// المواد الافتراضية
const defaultSubjects: Subject[] = [
  { id: '1', name: 'رياضيات', color: '#6366f1', icon: '📐' },
  { id: '2', name: 'علوم', color: '#10b981', icon: '🔬' },
  { id: '3', name: 'فيزياء', color: '#f59e0b', icon: '⚡' },
  { id: '4', name: 'كيمياء', color: '#ef4444', icon: '🧪' },
  { id: '5', name: 'تاريخ', color: '#8b5cf6', icon: '📜' },
  { id: '6', name: 'جغرافيا', color: '#06b6d4', icon: '🌍' },
  { id: '7', name: 'لغة عربية', color: '#ec4899', icon: '📖' },
  { id: '8', name: 'لغة إنجليزية', color: '#14b8a6', icon: '🔤' },
];

// Hook مخصص لإدارة الحالة
export function useStore() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [subjects, setSubjects] = useState<Subject[]>(defaultSubjects);
  const [contents, setContents] = useState<Content[]>([]);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // تحميل البيانات من localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('study-app-theme') as 'light' | 'dark';
      const savedContents = localStorage.getItem('study-app-contents');
      const savedFlashcards = localStorage.getItem('study-app-flashcards');
      const savedQuizzes = localStorage.getItem('study-app-quizzes');
      const savedReminders = localStorage.getItem('study-app-reminders');
      const savedChat = localStorage.getItem('study-app-chat');

      if (savedTheme) setTheme(savedTheme);
      if (savedContents) setContents(JSON.parse(savedContents));
      if (savedFlashcards) setFlashcards(JSON.parse(savedFlashcards));
      if (savedQuizzes) setQuizzes(JSON.parse(savedQuizzes));
      if (savedReminders) setReminders(JSON.parse(savedReminders));
      if (savedChat) setChatHistory(JSON.parse(savedChat));
      
      setIsLoaded(true);
    }
  }, []);

  // حفظ البيانات في localStorage
  useEffect(() => {
    if (isLoaded && typeof window !== 'undefined') {
      localStorage.setItem('study-app-theme', theme);
      localStorage.setItem('study-app-contents', JSON.stringify(contents));
      localStorage.setItem('study-app-flashcards', JSON.stringify(flashcards));
      localStorage.setItem('study-app-quizzes', JSON.stringify(quizzes));
      localStorage.setItem('study-app-reminders', JSON.stringify(reminders));
      localStorage.setItem('study-app-chat', JSON.stringify(chatHistory));
    }
  }, [theme, contents, flashcards, quizzes, reminders, chatHistory, isLoaded]);

  // تبديل الوضع
  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  // إضافة محتوى جديد
  const addContent = useCallback((content: Omit<Content, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newContent: Content = {
      ...content,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setContents(prev => [...prev, newContent]);
    return newContent;
  }, []);

  // تحديث محتوى
  const updateContent = useCallback((id: string, updates: Partial<Content>) => {
    setContents(prev => prev.map(c => 
      c.id === id ? { ...c, ...updates, updatedAt: new Date() } : c
    ));
  }, []);

  // حذف محتوى
  const deleteContent = useCallback((id: string) => {
    setContents(prev => prev.filter(c => c.id !== id));
    setFlashcards(prev => prev.filter(f => f.contentId !== id));
    setQuizzes(prev => prev.filter(q => q.contentId !== id));
  }, []);

  // إضافة بطاقات
  const addFlashcards = useCallback((cards: Omit<Flashcard, 'id'>[]) => {
    const newCards = cards.map(card => ({
      ...card,
      id: generateId(),
    }));
    setFlashcards(prev => [...prev, ...newCards]);
    return newCards;
  }, []);

  // تحديث بطاقة
  const updateFlashcard = useCallback((id: string, updates: Partial<Flashcard>) => {
    setFlashcards(prev => prev.map(f => 
      f.id === id ? { ...f, ...updates } : f
    ));
  }, []);

  // إضافة اختبار
  const addQuiz = useCallback((quiz: Omit<Quiz, 'id' | 'attempts'>) => {
    const newQuiz: Quiz = {
      ...quiz,
      id: generateId(),
      attempts: 0,
    };
    setQuizzes(prev => [...prev, newQuiz]);
    return newQuiz;
  }, []);

  // تحديث اختبار
  const updateQuiz = useCallback((id: string, updates: Partial<Quiz>) => {
    setQuizzes(prev => prev.map(q => 
      q.id === id ? { ...q, ...updates } : q
    ));
  }, []);

  // إضافة تذكير
  const addReminder = useCallback((reminder: Omit<Reminder, 'id'>) => {
    const newReminder: Reminder = {
      ...reminder,
      id: generateId(),
    };
    setReminders(prev => [...prev, newReminder]);
    return newReminder;
  }, []);

  // حذف تذكير
  const deleteReminder = useCallback((id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  }, []);

  // إضافة رسالة للدردشة
  const addChatMessage = useCallback((message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    const newMessage: ChatMessage = {
      ...message,
      id: generateId(),
      timestamp: new Date(),
    };
    setChatHistory(prev => [...prev, newMessage]);
    return newMessage;
  }, []);

  // مسح الدردشة
  const clearChat = useCallback(() => {
    setChatHistory([]);
  }, []);

  return {
    theme,
    subjects,
    contents,
    flashcards,
    quizzes,
    reminders,
    chatHistory,
    isLoaded,
    toggleTheme,
    addContent,
    updateContent,
    deleteContent,
    addFlashcards,
    updateFlashcard,
    addQuiz,
    updateQuiz,
    addReminder,
    deleteReminder,
    addChatMessage,
    clearChat,
  };
}

// أنواع البيانات الأساسية للتطبيق

export interface Subject {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface Content {
  id: string;
  title: string;
  text: string;
  subjectId: string;
  summary?: string;
  keyPoints?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Flashcard {
  id: string;
  contentId: string;
  front: string;
  back: string;
  reviewed: boolean;
  mastered: boolean;
  reviewCount: number;
  lastReviewed?: Date;
}

export interface QuizQuestion {
  id: string;
  contentId: string;
  question: string;
  type: 'multiple-choice' | 'true-false';
  options?: string[];
  correctAnswer: string | boolean;
  explanation?: string;
}

export interface Quiz {
  id: string;
  contentId: string;
  title: string;
  questions: QuizQuestion[];
  score?: number;
  completedAt?: Date;
  attempts: number;
}

export interface StudySession {
  id: string;
  contentId: string;
  type: 'flashcards' | 'quiz' | 'reading';
  startedAt: Date;
  endedAt?: Date;
  progress: number;
}

export interface Reminder {
  id: string;
  contentId?: string;
  title: string;
  message: string;
  scheduledFor: Date;
  isActive: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface AppState {
  theme: 'light' | 'dark';
  subjects: Subject[];
  contents: Content[];
  flashcards: Flashcard[];
  quizzes: Quiz[];
  reminders: Reminder[];
  chatHistory: ChatMessage[];
}

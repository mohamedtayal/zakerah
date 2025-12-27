'use client';

import { useState, useMemo } from 'react';
import type { Quiz, QuizQuestion, Content } from '@/types';

interface QuizzesPageProps {
  theme: 'light' | 'dark';
  quizzes: Quiz[];
  contents: Content[];
  onUpdateQuiz: (id: string, updates: Partial<Quiz>) => void;
}

export default function QuizzesPage({
  theme,
  quizzes,
  contents,
  onUpdateQuiz,
}: QuizzesPageProps) {
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | boolean>>({});
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  const cardBg = theme === 'dark' ? 'bg-slate-800' : 'bg-white';
  const textSecondary = theme === 'dark' ? 'text-slate-400' : 'text-slate-500';

  const currentQuestion = selectedQuiz?.questions[currentQuestionIndex];
  const progress = selectedQuiz ? ((currentQuestionIndex + 1) / selectedQuiz.questions.length) * 100 : 0;

  // حساب النتيجة
  const calculateScore = useMemo(() => {
    if (!selectedQuiz) return { correct: 0, total: 0, percentage: 0 };
    
    let correct = 0;
    selectedQuiz.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    
    return {
      correct,
      total: selectedQuiz.questions.length,
      percentage: Math.round((correct / selectedQuiz.questions.length) * 100),
    };
  }, [selectedQuiz, answers]);

  // بدء الاختبار
  const startQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowResults(false);
    setQuizStarted(true);
  };

  // اختيار إجابة
  const selectAnswer = (answer: string | boolean) => {
    if (!currentQuestion) return;
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: answer }));
  };

  // الانتقال للسؤال التالي
  const nextQuestion = () => {
    if (!selectedQuiz) return;
    
    if (currentQuestionIndex < selectedQuiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // إنهاء الاختبار
      setShowResults(true);
      onUpdateQuiz(selectedQuiz.id, {
        score: calculateScore.percentage,
        completedAt: new Date(),
        attempts: selectedQuiz.attempts + 1,
      });
    }
  };

  // السؤال السابق
  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  // إعادة الاختبار
  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowResults(false);
  };

  // العودة للقائمة
  const backToList = () => {
    setSelectedQuiz(null);
    setQuizStarted(false);
    setShowResults(false);
  };

  // عرض قائمة الاختبارات
  if (!quizStarted) {
    return (
      <div className="space-y-6 animate-fadeIn min-h-[calc(100vh-180px)]">
        <div className={`${cardBg} rounded-2xl p-6`}>
          <h2 className="text-2xl font-bold mb-6">📋 الاختبارات</h2>
          
          {quizzes.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-bold mb-2">لا توجد اختبارات</h3>
              <p className={textSecondary}>
                أضف محتوى وأنشئ اختبارات من صفحة المحتوى
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quizzes.map(quiz => {
                const content = contents.find(c => c.id === quiz.contentId);
                return (
                  <div
                    key={quiz.id}
                    className={`p-5 rounded-xl border-2 transition-all cursor-pointer hover:scale-[1.02] ${
                      theme === 'dark' ? 'border-slate-700 hover:border-indigo-500' : 'border-slate-200 hover:border-indigo-500'
                    }`}
                    onClick={() => startQuiz(quiz)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-bold text-lg">{quiz.title}</h3>
                      <span className="text-2xl">📋</span>
                    </div>
                    
                    <div className={`space-y-2 ${textSecondary}`}>
                      <p>📚 {content?.title || 'محتوى محذوف'}</p>
                      <p>❓ {quiz.questions.length} سؤال</p>
                      <p>🔄 {quiz.attempts} محاولة</p>
                      {quiz.score !== undefined && (
                        <p className={quiz.score >= 70 ? 'text-emerald-500' : quiz.score >= 50 ? 'text-amber-500' : 'text-red-500'}>
                          📊 آخر نتيجة: {quiz.score}%
                        </p>
                      )}
                    </div>
                    
                    <button className="btn-primary w-full mt-4">
                      ابدأ الاختبار ▶️
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // عرض النتائج
  if (showResults && selectedQuiz) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
        <div className={`${cardBg} rounded-2xl p-8 text-center`}>
          <div className="text-6xl mb-4">
            {calculateScore.percentage >= 80 ? '🏆' : calculateScore.percentage >= 60 ? '👍' : calculateScore.percentage >= 40 ? '📚' : '💪'}
          </div>
          
          <h2 className="text-2xl font-bold mb-2">انتهى الاختبار!</h2>
          
          <div className={`text-6xl font-bold my-6 ${
            calculateScore.percentage >= 70 ? 'text-emerald-500' : 
            calculateScore.percentage >= 50 ? 'text-amber-500' : 'text-red-500'
          }`}>
            {calculateScore.percentage}%
          </div>
          
          <p className={`text-lg ${textSecondary} mb-6`}>
            أجبت على {calculateScore.correct} من {calculateScore.total} سؤال بشكل صحيح
          </p>
          
          <div className="flex gap-4 justify-center">
            <button onClick={restartQuiz} className="btn-primary">
              🔄 إعادة الاختبار
            </button>
            <button onClick={backToList} className={`px-6 py-3 rounded-xl ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-200'}`}>
              ← العودة للقائمة
            </button>
          </div>
        </div>

        {/* مراجعة الإجابات */}
        <div className={`${cardBg} rounded-2xl p-6`}>
          <h3 className="text-xl font-bold mb-4">📝 مراجعة الإجابات</h3>
          <div className="space-y-4">
            {selectedQuiz.questions.map((q, index) => {
              const userAnswer = answers[q.id];
              const isCorrect = userAnswer === q.correctAnswer;
              
              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border-r-4 ${
                    isCorrect ? 'border-emerald-500 bg-emerald-500/10' : 'border-red-500 bg-red-500/10'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl">{isCorrect ? '✅' : '❌'}</span>
                    <div className="flex-1">
                      <p className="font-medium mb-2">س{index + 1}: {q.question}</p>
                      <p className={textSecondary}>
                        إجابتك: {String(userAnswer)}
                      </p>
                      {!isCorrect && (
                        <p className="text-emerald-500 mt-1">
                          الإجابة الصحيحة: {String(q.correctAnswer)}
                        </p>
                      )}
                      {q.explanation && (
                        <p className={`mt-2 text-sm ${textSecondary}`}>
                          💡 {q.explanation}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // عرض السؤال الحالي
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
      {/* الهيدر */}
      <div className={`${cardBg} rounded-2xl p-4`}>
        <div className="flex items-center justify-between mb-3">
          <button onClick={backToList} className={textSecondary}>
            ← خروج
          </button>
          <span className="font-bold">{selectedQuiz?.title}</span>
          <span className={textSecondary}>
            {currentQuestionIndex + 1} / {selectedQuiz?.questions.length}
          </span>
        </div>
        <div className={`h-2 rounded-full ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-200'}`}>
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* السؤال */}
      {currentQuestion && (
        <div className={`${cardBg} rounded-2xl p-6`}>
          <div className="mb-6">
            <span className={`text-sm ${textSecondary}`}>
              {currentQuestion.type === 'multiple-choice' ? 'اختيار من متعدد' : 'صح أم خطأ'}
            </span>
            <h3 className="text-xl font-bold mt-2">{currentQuestion.question}</h3>
          </div>

          {/* خيارات الإجابة */}
          <div className="space-y-3">
            {currentQuestion.type === 'multiple-choice' ? (
              currentQuestion.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => selectAnswer(option)}
                  className={`w-full p-4 rounded-xl text-right transition-all ${
                    answers[currentQuestion.id] === option
                      ? 'bg-indigo-500 text-white'
                      : theme === 'dark'
                      ? 'bg-slate-700 hover:bg-slate-600'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  <span className="ml-3">{['أ', 'ب', 'ج', 'د'][index]}.</span>
                  {option}
                </button>
              ))
            ) : (
              <>
                <button
                  onClick={() => selectAnswer(true)}
                  className={`w-full p-4 rounded-xl transition-all ${
                    answers[currentQuestion.id] === true
                      ? 'bg-emerald-500 text-white'
                      : theme === 'dark'
                      ? 'bg-slate-700 hover:bg-slate-600'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  ✓ صح
                </button>
                <button
                  onClick={() => selectAnswer(false)}
                  className={`w-full p-4 rounded-xl transition-all ${
                    answers[currentQuestion.id] === false
                      ? 'bg-red-500 text-white'
                      : theme === 'dark'
                      ? 'bg-slate-700 hover:bg-slate-600'
                      : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  ✗ خطأ
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* أزرار التنقل */}
      <div className="flex gap-4">
        <button
          onClick={prevQuestion}
          disabled={currentQuestionIndex === 0}
          className={`flex-1 p-4 rounded-xl font-medium disabled:opacity-50 ${
            theme === 'dark' ? 'bg-slate-700' : 'bg-slate-200'
          }`}
        >
          → السابق
        </button>
        <button
          onClick={nextQuestion}
          disabled={!currentQuestion || answers[currentQuestion.id] === undefined}
          className="flex-1 btn-primary disabled:opacity-50"
        >
          {currentQuestionIndex === (selectedQuiz?.questions.length || 0) - 1 ? 'إنهاء ✓' : 'التالي ←'}
        </button>
      </div>
    </div>
  );
}

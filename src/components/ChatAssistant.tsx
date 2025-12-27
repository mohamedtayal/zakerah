'use client';

import { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '@/types';
import { chatWithAI } from '@/utils/ai';

interface ChatAssistantProps {
  theme: 'light' | 'dark';
  chatHistory: ChatMessage[];
  onAddMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  onClearChat: () => void;
}

export default function ChatAssistant({ theme, chatHistory, onAddMessage, onClearChat }: ChatAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const cardBg = theme === 'dark' ? 'bg-slate-800' : 'bg-white';
  const inputBg = theme === 'dark' ? 'bg-slate-700' : 'bg-slate-100';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMessage = input.trim();
    setInput('');
    onAddMessage({ role: 'user', content: userMessage });
    setIsLoading(true);
    try {
      const response = await chatWithAI(userMessage);
      onAddMessage({ role: 'assistant', content: response });
    } catch {
      onAddMessage({ role: 'assistant', content: 'عذراً، حدث خطأ. 😔' });
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = ['اشرح لي', 'أعطني أمثلة', 'نصائح للمذاكرة', 'كيف أحفظ؟'];

  return (
    <>
      {/* Toggle Button */}
      <button onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-lg flex items-center justify-center text-xl sm:text-2xl transition-all active:scale-95 ${
          isOpen ? 'bg-red-500 text-white' : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white'
        }`}>
        {isOpen ? '✕' : '🤖'}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-20 sm:bottom-24 left-2 right-2 sm:left-6 sm:right-auto z-50 w-auto sm:w-80 md:w-96 h-[70vh] sm:h-[500px] max-h-[500px] ${cardBg} rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slideIn`}>
          {/* Header */}
          <div className="bg-gradient-to-l from-indigo-500 to-purple-600 text-white p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xl sm:text-2xl">🤖</span>
                <div>
                  <h3 className="font-bold text-sm sm:text-base">المساعد الذكي</h3>
                  <p className="text-xs text-indigo-100">جاهز لمساعدتك</p>
                </div>
              </div>
              <button onClick={onClearChat} className="text-xs sm:text-sm bg-white/20 px-2 sm:px-3 py-1 rounded-lg">مسح</button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4">
            {chatHistory.length === 0 ? (
              <div className="text-center py-6 sm:py-8">
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">👋</div>
                <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>كيف يمكنني مساعدتك؟</p>
                <div className="mt-3 sm:mt-4 space-y-2">
                  {suggestions.map((s, i) => (
                    <button key={i} onClick={() => setInput(s)}
                      className={`block w-full text-right px-3 py-2 rounded-lg text-xs sm:text-sm ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-100'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              chatHistory.map(msg => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-2 sm:p-3 rounded-2xl ${
                    msg.role === 'user' ? 'bg-indigo-500 text-white rounded-bl-sm' : theme === 'dark' ? 'bg-slate-700 rounded-br-sm' : 'bg-slate-100 rounded-br-sm'
                  }`}>
                    <p className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div className={`p-2 sm:p-3 rounded-2xl rounded-br-sm ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-100'}`}>
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className={`p-3 sm:p-4 border-t ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
            <div className="flex gap-2">
              <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()}
                placeholder="اكتب سؤالك..." disabled={isLoading}
                className={`flex-1 px-3 sm:px-4 py-2 rounded-xl text-sm ${inputBg} focus:outline-none focus:ring-2 focus:ring-indigo-500`} />
              <button onClick={handleSend} disabled={!input.trim() || isLoading} className="btn-primary px-3 sm:px-4 py-2 disabled:opacity-50">➤</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

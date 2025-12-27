'use client';

import { useState } from 'react';
import type { Reminder, Content } from '@/types';

interface RemindersPageProps {
  theme: 'light' | 'dark';
  reminders: Reminder[];
  contents: Content[];
  onAddReminder: (reminder: Omit<Reminder, 'id'>) => void;
  onDeleteReminder: (id: string) => void;
}

export default function RemindersPage({
  theme,
  reminders,
  contents,
  onAddReminder,
  onDeleteReminder,
}: RemindersPageProps) {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [contentId, setContentId] = useState('');

  const cardBg = theme === 'dark' ? 'bg-slate-800' : 'bg-white';
  const inputBg = theme === 'dark' ? 'bg-slate-700' : 'bg-slate-50';
  const textSecondary = theme === 'dark' ? 'text-slate-400' : 'text-slate-500';

  // إضافة تذكير
  const handleAddReminder = () => {
    if (!title.trim() || !date || !time) return;

    const scheduledFor = new Date(`${date}T${time}`);
    
    onAddReminder({
      title: title.trim(),
      message: message.trim(),
      contentId: contentId || undefined,
      scheduledFor,
      isActive: true,
    });

    // إعادة تعيين النموذج
    setTitle('');
    setMessage('');
    setDate('');
    setTime('');
    setContentId('');
  };

  // فرز التذكيرات حسب التاريخ
  const sortedReminders = [...reminders].sort(
    (a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime()
  );

  // تصنيف التذكيرات
  const upcomingReminders = sortedReminders.filter(
    r => new Date(r.scheduledFor) > new Date() && r.isActive
  );
  const pastReminders = sortedReminders.filter(
    r => new Date(r.scheduledFor) <= new Date() || !r.isActive
  );

  // تنسيق التاريخ
  const formatDate = (date: Date) => {
    const d = new Date(date);
    const now = new Date();
    const diff = d.getTime() - now.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'اليوم';
    if (days === 1) return 'غداً';
    if (days < 7) return `بعد ${days} أيام`;
    
    return d.toLocaleDateString('ar-SA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('ar-SA', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
      {/* نموذج إضافة تذكير */}
      <div className={`${cardBg} rounded-2xl p-6 lg:col-span-1 h-fit`}>
        <h2 className="text-xl font-bold mb-4">➕ إضافة تذكير</h2>
        
        <div className="space-y-4">
          <div>
            <label className={`block mb-2 ${textSecondary}`}>العنوان *</label>
            <input
              type="text"
              placeholder="مثال: مراجعة الفيزياء"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className={`input-field ${inputBg}`}
            />
          </div>

          <div>
            <label className={`block mb-2 ${textSecondary}`}>الرسالة</label>
            <textarea
              placeholder="تفاصيل إضافية..."
              value={message}
              onChange={e => setMessage(e.target.value)}
              className={`input-field ${inputBg}`}
              rows={3}
            />
          </div>

          <div>
            <label className={`block mb-2 ${textSecondary}`}>ربط بمحتوى (اختياري)</label>
            <select
              value={contentId}
              onChange={e => setContentId(e.target.value)}
              className={`input-field ${inputBg}`}
            >
              <option value="">بدون ربط</option>
              {contents.map(c => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block mb-2 ${textSecondary}`}>التاريخ *</label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className={`input-field ${inputBg}`}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div>
              <label className={`block mb-2 ${textSecondary}`}>الوقت *</label>
              <input
                type="time"
                value={time}
                onChange={e => setTime(e.target.value)}
                className={`input-field ${inputBg}`}
              />
            </div>
          </div>

          <button
            onClick={handleAddReminder}
            disabled={!title.trim() || !date || !time}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            إضافة التذكير ⏰
          </button>
        </div>
      </div>

      {/* قائمة التذكيرات */}
      <div className="lg:col-span-2 space-y-6">
        {/* التذكيرات القادمة */}
        <div className={`${cardBg} rounded-2xl p-6`}>
          <h2 className="text-xl font-bold mb-4">⏰ التذكيرات القادمة</h2>
          
          {upcomingReminders.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">📭</div>
              <p className={textSecondary}>لا توجد تذكيرات قادمة</p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingReminders.map(reminder => {
                const content = contents.find(c => c.id === reminder.contentId);
                const isToday = new Date(reminder.scheduledFor).toDateString() === new Date().toDateString();
                
                return (
                  <div
                    key={reminder.id}
                    className={`p-4 rounded-xl border-r-4 ${
                      isToday ? 'border-amber-500' : 'border-indigo-500'
                    } ${theme === 'dark' ? 'bg-slate-700/50' : 'bg-slate-50'}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xl">{isToday ? '🔔' : '⏰'}</span>
                          <h3 className="font-bold">{reminder.title}</h3>
                          {isToday && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-500 text-xs">
                              اليوم
                            </span>
                          )}
                        </div>
                        
                        {reminder.message && (
                          <p className={`${textSecondary} mb-2`}>{reminder.message}</p>
                        )}
                        
                        <div className={`flex flex-wrap gap-3 text-sm ${textSecondary}`}>
                          <span>📅 {formatDate(new Date(reminder.scheduledFor))}</span>
                          <span>🕐 {formatTime(new Date(reminder.scheduledFor))}</span>
                          {content && <span>📚 {content.title}</span>}
                        </div>
                      </div>
                      
                      <button
                        onClick={() => onDeleteReminder(reminder.id)}
                        className="text-red-500 hover:text-red-600 p-2"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* التذكيرات السابقة */}
        {pastReminders.length > 0 && (
          <div className={`${cardBg} rounded-2xl p-6`}>
            <h2 className="text-xl font-bold mb-4 opacity-60">📋 التذكيرات السابقة</h2>
            
            <div className="space-y-3 opacity-60">
              {pastReminders.slice(0, 5).map(reminder => (
                <div
                  key={reminder.id}
                  className={`p-4 rounded-xl ${theme === 'dark' ? 'bg-slate-700/30' : 'bg-slate-100'}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{reminder.title}</h3>
                      <p className={`text-sm ${textSecondary}`}>
                        {formatDate(new Date(reminder.scheduledFor))} - {formatTime(new Date(reminder.scheduledFor))}
                      </p>
                    </div>
                    <button
                      onClick={() => onDeleteReminder(reminder.id)}
                      className="text-red-500 hover:text-red-600 p-2"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* نصائح */}
        <div className={`${cardBg} rounded-2xl p-6 border-r-4 border-emerald-500`}>
          <h3 className="font-bold mb-2">💡 نصيحة</h3>
          <p className={textSecondary}>
            استخدم التذكيرات لجدولة جلسات المراجعة المنتظمة. يُنصح بمراجعة المحتوى بعد يوم، ثم بعد أسبوع، ثم بعد شهر لتثبيت المعلومات في الذاكرة طويلة المدى.
          </p>
        </div>
      </div>
    </div>
  );
}

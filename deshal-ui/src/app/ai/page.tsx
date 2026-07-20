'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Bot, Sparkles, Send, Lightbulb, FileSpreadsheet, ShieldAlert, Cpu } from 'lucide-react';

export default function AIPage() {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'مرحباً بك في المستشار الذكي (Deshal AI). أستطيع مساعدتك في تحليل التدفقات المالية، إعداد إقرارات القيمة المضافة 5%، واستكشاف فرص نمو أعمالك بالسوق العُماني.',
      time: 'الآن',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: input, time: 'الآن' },
      {
        sender: 'ai',
        text: `بناءً على طلبك حول "${input}": يُظهر التحليل المالي استقرار الهامش الربحي للمؤسسة عند 38.9%. نوصي بترحيل الفواتير المعلقة في الربع الحالي للحفاظ على الامتثال الضريبي مع جهاز الضرائب العماني.`,
        time: 'الآن',
      },
    ]);
    setInput('');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center space-s-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-purple-600 to-deshal-primary-600 flex items-center justify-center text-white shadow-md shadow-purple-500/20">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center space-s-2">
                <span>المستشار الذكي (Deshal AI)</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 border border-purple-500/20">
                  ذكاء اصطناعي إداري
                </span>
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                مساعد افتراضي مدعوم بأحدث النماذج لتحليل الأداء المالي، التكاليف والأنظمة العُمانية
              </p>
            </div>
          </div>
        </div>

        {/* Chat Interface */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col h-[520px]">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center space-s-2">
              <Sparkles className="h-4 w-4 text-deshal-primary-500" />
              <span className="font-bold text-slate-900 dark:text-white">جلسة استشارية مباشرة</span>
            </div>
            <span className="text-emerald-600 font-bold">متصل - Ready</span>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-slate-900 text-white dark:bg-slate-800'
                    : 'bg-deshal-primary-600 text-white'
                }`}>
                  {msg.sender === 'user' ? 'أنت' : <Bot className="h-4 w-4" />}
                </div>
                <div className={`max-w-xl p-4 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-deshal-primary-600 text-white rounded-te-none'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 rounded-ts-none'
                }`}>
                  <p>{msg.text}</p>
                  <span className="text-[10px] opacity-60 mt-2 block">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="اطرح استفسارك المالي أو الإداري على المستشار الذكي..."
              className="flex-1 px-4 py-3 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
            />
            <button
              onClick={handleSend}
              className="px-5 py-3 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs transition-colors flex items-center space-s-2 shrink-0"
            >
              <span>إرسال</span>
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

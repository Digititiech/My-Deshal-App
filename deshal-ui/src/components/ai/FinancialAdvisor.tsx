'use client';

import React, { useState } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  User,
  X,
  RefreshCw,
  TrendingDown,
  BrainCircuit,
  MessageSquare
} from 'lucide-react';

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

interface FinancialAdvisorProps {
  onClose?: () => void;
}

export function FinancialAdvisor({ onClose }: FinancialAdvisorProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'أهلاً، أنا مستشارك المالي الذكي (Deshal AI Advisor). كيف يمكنني مساعدتك في تحليل أداء شركتك والتدفقات النقدية اليوم؟',
      timestamp: 'الآن',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const promptChips = [
    'لماذا انخفض هامش الربح هذا الشهر؟',
    'ما هي التوصيات لتحسين التدفق النقدي؟',
    'كم تبلغ ضريبة القيمة المضافة VAT المستحقة؟',
  ];

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString('ar-OM', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/deshal/ai/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userText }),
      });

      const data = await res.json();
      const aiResponseText =
        data.response ||
        'بناءً على قراءة البيانات المالية، نلاحظ زيادة في مصاريف التسويق بنسبة 12% هذا الشهر مما أثر مؤقتاً على هامش الربح الصافي، بينما ارتفعت المبيعات الإجمالية بنسبة 16.4%. نوصي بزيادة التحصيل وتخفيض الائتمان.';

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString('ar-OM', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error('AI Advisor Error:', error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: 'عذراً، تعذر الاتصال بمحرك الذكاء الاصطناعي حالياً. يرجى المحاولة لاحقاً.',
        timestamp: 'الآن',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-panel rounded-2xl flex flex-col h-[560px] max-w-xl mx-auto border border-slate-200 dark:border-slate-800 shadow-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl dir-rtl">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40">
        <div className="flex items-center space-s-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-deshal-primary-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-deshal-primary-500/20">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center space-s-2">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                المستشار المالي الذكي (Deshal AI Advisor)
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                Ollama / Qwen2
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              تحليل المؤشرات اتخاذ القرارات باللغة العربية
            </p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Messages Stream Body */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-s-3 ${
              msg.sender === 'user' ? 'flex-row-reverse space-s-reverse' : ''
            }`}
          >
            <div
              className={`h-8 w-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold ${
                msg.sender === 'ai'
                  ? 'bg-deshal-primary-600 text-white shadow-sm'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {msg.sender === 'ai' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
            </div>

            <div
              className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed text-start shadow-sm ${
                msg.sender === 'ai'
                  ? 'bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 rounded-tr-none border border-slate-200 dark:border-slate-700/60'
                  : 'bg-deshal-primary-600 text-white rounded-tl-none font-medium'
              }`}
            >
              <p>{msg.text}</p>
              <span className="block text-[10px] text-end mt-1.5 opacity-60">
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center space-s-3 text-xs text-slate-400">
            <div className="h-8 w-8 rounded-xl bg-deshal-primary-600/20 text-deshal-primary-400 flex items-center justify-center animate-spin">
              <RefreshCw className="h-4 w-4" />
            </div>
            <span>جاري تحليل البيانات وإعداد التوصيات...</span>
          </div>
        )}
      </div>

      {/* Prompt Chips Bar */}
      <div className="px-4 py-2 bg-slate-50/50 dark:bg-slate-950/40 border-t border-slate-200/60 dark:border-slate-800/60">
        <div className="flex items-center space-s-2 overflow-x-auto pb-1 text-xs">
          <Sparkles className="h-3.5 w-3.5 text-deshal-primary-500 shrink-0" />
          {promptChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(chip)}
              className="shrink-0 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-deshal-primary-500 hover:text-deshal-primary-600 transition-all font-medium text-[11px]"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Input Footer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(input);
        }}
        className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center space-s-2"
      >
        <input
          type="text"
          placeholder="اكتب استفسارك المالي هنا..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl ps-4 pe-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-deshal-primary-500"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="h-10 w-10 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white flex items-center justify-center transition-colors disabled:opacity-40"
          aria-label="إرسال"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

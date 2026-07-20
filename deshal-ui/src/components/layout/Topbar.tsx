'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  ChevronDown,
  Sparkles
} from 'lucide-react';

interface TopbarProps {
  onOpenMenu?: () => void;
}

export function Topbar({ onOpenMenu }: TopbarProps) {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <header className="sticky top-0 z-30 h-16 glass-topbar px-4 sm:px-6 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
      <div className="flex items-center space-s-4">
        {/* Mobile menu button */}
        <button
          onClick={onOpenMenu}
          className="lg:hidden text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          aria-label="فتح القائمة الجانبية"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Search Input with Logical Properties */}
        <div className="relative hidden sm:block w-72 md:w-96">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="ابحث في المعاملات، العملاء، التقارير..."
            className="w-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl ps-10 pe-4 py-2 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-deshal-primary-500 focus:ring-1 focus:ring-deshal-primary-500 transition-all"
          />
        </div>
      </div>

      {/* Topbar Quick Actions & Profile */}
      <div className="flex items-center space-s-3">
        {/* Deshal AI Assistant Button */}
        <button className="hidden sm:flex items-center space-s-2 px-3 py-1.5 rounded-xl bg-deshal-primary-50 dark:bg-deshal-primary-950/60 text-deshal-primary-700 dark:text-deshal-primary-300 border border-deshal-primary-200 dark:border-deshal-primary-800/60 text-xs font-bold hover:bg-deshal-primary-100 dark:hover:bg-deshal-primary-900/60 transition-all">
          <Sparkles className="h-3.5 w-3.5 text-deshal-primary-600 dark:text-deshal-primary-400" />
          <span>المستشار الذكي</span>
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
          title={isDark ? 'الوضع النهارية' : 'الوضع الليلي'}
        >
          {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-600" />}
        </button>

        {/* Notifications Icon */}
        <button className="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 end-1.5 h-2 w-2 rounded-full bg-deshal-primary-500 animate-pulse" />
        </button>

        {/* User Profile Avatar Card */}
        <div className="flex items-center space-s-3 ps-3 border-s border-slate-200 dark:border-slate-800">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-deshal-primary-600 to-deshal-secondary-600 flex items-center justify-center font-bold text-white shadow-sm border border-white/20">
            أ
          </div>
          <div className="hidden md:flex flex-col text-start">
            <span className="text-xs font-bold text-slate-900 dark:text-white">أحمد البوسعيدي</span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">مدير النظام (Admin)</span>
          </div>
          <ChevronDown className="h-4 w-4 text-slate-400 hidden sm:block" />
        </div>
      </div>
    </header>
  );
}

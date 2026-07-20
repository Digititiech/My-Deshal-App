'use client';

import React, { useState } from 'react';
import {
  LayoutDashboard,
  Wallet,
  Users,
  Building2,
  Bot,
  Settings,
  Search,
  Bell,
  Sparkles,
  ChevronDown,
  Menu,
  X,
  LogOut,
  UserCheck
} from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { id: 'home', label: 'الرئيسية', icon: LayoutDashboard, badge: null },
    { id: 'finance', label: 'Deshal Finance (المالية)', icon: Wallet, badge: 'جديد' },
    { id: 'crm', label: 'Deshal CRM (العملاء)', icon: Users, badge: null },
    { id: 'spaces', label: 'Deshal Spaces (المساحات)', icon: Building2, badge: null },
    { id: 'ai', label: 'Deshal AI (المستشار الذكي)', icon: Bot, badge: 'AI' },
    { id: 'settings', label: 'الإعدادات والنظام', icon: Settings, badge: null },
  ];

  return (
    <div className="min-h-screen bg-[#0b1329] text-white flex flex-col font-[var(--font-cairo)]">
      {/* Background Glows */}
      <div className="pointer-events-none fixed top-0 start-1/4 h-96 w-96 rounded-full bg-sky-600/15 blur-3xl animate-pulse-glow" />
      <div className="pointer-events-none fixed bottom-0 end-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl animate-pulse-glow" />

      {/* Right Sidebar (الشريط الجانبي الأيمن) */}
      <aside
        className={`fixed inset-y-0 start-0 z-40 w-64 glass-sidebar transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        } flex flex-col justify-between border-e border-white/10`}
      >
        <div>
          {/* Logo & Brand Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
            <div className="flex items-center space-s-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 to-emerald-400 font-extrabold text-slate-950 shadow-lg shadow-sky-500/20">
                MD
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold tracking-tight text-lg text-white">MY DESHAL</span>
                <span className="text-[10px] text-sky-400 font-semibold tracking-wider">منصة الأعمال المتكاملة</span>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white focus:outline-none"
              aria-label="إغلاق القائمة"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="mt-6 px-4 space-y-1.5">
            <div className="px-3 pb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              وحدات النظام الرئيسية
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-sky-600/30 to-sky-500/10 text-sky-300 border border-sky-500/30 shadow-md shadow-sky-950/50'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-s-3">
                    <Icon className={`h-5 w-5 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.badge === 'AI'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer / Deshal AI Card */}
        <div className="p-4 m-4 rounded-xl bg-gradient-to-b from-sky-950/40 to-slate-900/60 border border-sky-500/20">
          <div className="flex items-center space-s-2 text-sky-400 font-bold text-xs mb-1">
            <Sparkles className="h-4 w-4" />
            <span>المستشار الذكي (Deshal AI)</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed mb-3">
            جاهز لمساعدتك في تحليل البيانات اتخاذ القرارات المالية والإدارية.
          </p>
          <button className="w-full text-center py-1.5 px-3 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs transition-colors shadow-md shadow-sky-900/40">
            تحدث مع المستشار
          </button>
        </div>
      </aside>

      {/* Main Content Area Container (مع مراعاة موقع الشريط الجانبي في RTL) */}
      <div className="lg:ms-64 flex flex-col flex-1 min-h-screen">
        {/* Topbar (الشريط العلوي) */}
        <header className="sticky top-0 z-30 h-16 glass-topbar px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center space-s-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-300 hover:text-white p-1.5 rounded-lg bg-white/5 border border-white/10"
              aria-label="فتح القائمة الجانبية"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* RTL Search Bar (شريط البحث المنطقي) */}
            <div className="relative hidden sm:block w-72 md:w-96">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="ابحث في الوحدات، العملاء، التقارير..."
                className="w-full bg-slate-900/70 border border-white/10 rounded-xl ps-10 pe-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-500/60 focus:ring-1 focus:ring-sky-500/60 transition-all"
              />
            </div>
          </div>

          {/* Topbar Quick Actions */}
          <div className="flex items-center space-s-3">
            {/* Quick AI Trigger */}
            <button className="hidden sm:flex items-center space-s-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/30 transition-all">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <span>أسئلة المستشار</span>
            </button>

            {/* Notifications Button */}
            <button className="relative p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 end-1.5 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </button>

            {/* User Profile Card */}
            <div className="flex items-center space-s-3 ps-3 border-s border-white/10">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md border border-white/20">
                أ
              </div>
              <div className="hidden md:flex flex-col text-start">
                <span className="text-xs font-bold text-white">أحمد البوسعيدي</span>
                <span className="text-[10px] text-slate-400">مدير النظام (Admin)</span>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400 hidden sm:block" />
            </div>
          </div>
        </header>

        {/* Viewport Dynamic Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

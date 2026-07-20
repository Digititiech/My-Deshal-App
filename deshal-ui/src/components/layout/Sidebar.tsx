'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Wallet,
  Users,
  Building2,
  Bot,
  Settings,
  X,
  Sparkles,
  ShoppingBag,
  BarChart3,
  Package
} from 'lucide-react';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const navigationItems = [
    { name: 'الرئيسية', href: '/', icon: LayoutDashboard },
    { name: 'Deshal Finance', href: '/finance', icon: Wallet, badge: 'المالية' },
    { name: 'المنتجات والخدمات', href: '/finance/products', icon: Package, badge: 'الكتالوج' },
    { name: 'نقطة البيع POS', href: '/finance/pos', icon: ShoppingBag, badge: 'سريع' },
    { name: 'تقارير المبيعات والضرائب', href: '/finance/reports', icon: BarChart3, badge: '5% VAT' },
    { name: 'Deshal CRM', href: '/crm', icon: Users, badge: 'العملاء' },
    { name: 'Deshal Spaces', href: '/spaces', icon: Building2, badge: 'المساحات' },
    { name: 'Deshal AI', href: '/ai', icon: Bot, badge: 'مستشار' },
    { name: 'إعدادات النظام', href: '/settings', icon: Settings },
  ];

  return (
    <aside
      className={`fixed inset-y-0 start-0 z-40 w-64 glass-sidebar transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
      } flex flex-col justify-between border-e border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 ps-4 pe-4 py-6`}
    >
      <div>
        {/* Brand Logo & Header */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
          <Link href="/" className="flex items-center space-s-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-deshal-primary-600 to-deshal-secondary-500 font-extrabold text-white shadow-md shadow-deshal-primary-500/20">
              د
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold tracking-tight text-lg text-slate-900 dark:text-white">
                MY DESHAL
              </span>
              <span className="text-[10px] text-deshal-primary-600 dark:text-deshal-primary-400 font-semibold tracking-wide">
                منصة إدارة الأعمال
              </span>
            </div>
          </Link>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden text-slate-400 hover:text-slate-600 dark:hover:text-white focus:outline-none"
              aria-label="إغلاق القائمة"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5">
          <div className="ps-2 pb-2 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            وحدات النظام الرئيسية
          </div>
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center justify-between ps-3 pe-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-deshal-primary-50 dark:bg-deshal-primary-950/50 text-deshal-primary-700 dark:text-deshal-primary-300 font-bold border border-deshal-primary-200 dark:border-deshal-primary-800/50'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center space-s-3">
                  <Icon
                    className={`h-5 w-5 ${
                      isActive
                        ? 'text-deshal-primary-600 dark:text-deshal-primary-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] font-bold ps-2 pe-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-deshal-primary-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Deshal AI Floating Card */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-s-2 text-deshal-primary-600 dark:text-deshal-primary-400 font-bold text-xs mb-1">
          <Sparkles className="h-4 w-4" />
          <span>المستشار الذكي (Deshal AI)</span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
          مستشارك الافتراضي لاتخاذ القرارات الإدارية والمالية.
        </p>
        <button className="w-full text-center py-1.5 ps-3 pe-3 rounded-lg bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-semibold text-xs transition-colors shadow-sm">
          تحدث مع المستشار
        </button>
      </div>
    </aside>
  );
}

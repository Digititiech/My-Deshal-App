'use client';

import React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import {
  Users,
  UserPlus,
  GitPullRequest,
  TrendingUp,
  Building2,
  PhoneCall,
  Mail,
  ChevronLeft,
  Search,
  Filter,
  Briefcase,
  Star,
  Clock
} from 'lucide-react';

export default function CRMPage() {
  const kpis = [
    {
      title: 'إجمالي العملاء النشطين',
      value: '248',
      change: '+12.5%',
      subtitle: 'عميل مسجل بالنظام',
      icon: Users,
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    },
    {
      title: 'قيمة فرصة البيع المحتملة',
      value: '420,000.000',
      unit: 'ر.ع.',
      change: '+18.2%',
      subtitle: 'في خطة المبيعات (Pipeline)',
      icon: TrendingUp,
      color: 'bg-deshal-primary-500/10 text-deshal-primary-600 dark:text-deshal-primary-400 border-deshal-primary-500/20',
    },
    {
      title: 'معدل تحويل الفرص',
      value: '34.2%',
      change: '+3.1%',
      subtitle: 'أعلى من الربع السابق',
      icon: GitPullRequest,
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    },
    {
      title: 'الاجتماعات المجدولة هذا الأسبوع',
      value: '18',
      change: 'جديد',
      subtitle: 'متابعات واستشارات ميدانية',
      icon: PhoneCall,
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    },
  ];

  const crmSections = [
    {
      title: 'قائمة ومجتمع العملاء (Clients Directory)',
      description: 'إدارة جميع بيانات العملاء، المستندات الرسمية، والسجل التجاري (CR)',
      href: '/crm/clients',
      icon: Users,
      count: '248 عميل',
      badge: 'دليل العملاء',
    },
    {
      title: 'مسار المبيعات (Sales Pipeline)',
      description: 'متابعة مراحل الفرص البيعية من التلقي إلى التوقيع النهائي',
      href: '/crm/pipeline',
      icon: GitPullRequest,
      count: '32 صفقة جارية',
      badge: 'الفرص البيعية',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center space-s-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                إدارة علاقات العملاء (Deshal CRM)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                منظومة متكاملة لمتابعة العملاء والصفقات التجارية ومراحل البيع في السوق العماني
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/crm/clients"
              className="inline-flex items-center space-s-2 px-4 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs transition-all shadow-md shadow-deshal-primary-600/20 active:scale-95"
            >
              <UserPlus className="h-4 w-4" />
              <span>إضافة عميل جديد</span>
            </Link>
            <Link
              href="/crm/pipeline"
              className="inline-flex items-center space-s-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs transition-all shadow-sm active:scale-95"
            >
              <GitPullRequest className="h-4 w-4" />
              <span>عرض مسار الصفقات</span>
            </Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {kpi.title}
                  </span>
                  <div className="h-9 w-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="flex items-baseline space-s-2 mt-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {kpi.value}
                  </span>
                  {kpi.unit && <span className="text-xs font-bold text-slate-400">{kpi.unit}</span>}
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${kpi.color}`}>
                    {kpi.change}
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500">
                    {kpi.subtitle}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Nav Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {crmSections.map((sec, idx) => {
            const Icon = sec.icon;
            return (
              <Link
                key={idx}
                href={sec.href}
                className="group bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-deshal-primary-500/50 hover:bg-deshal-primary-50/50 dark:hover:bg-deshal-primary-950/30 transition-all duration-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-s-4">
                    <div className="h-12 w-12 rounded-2xl bg-deshal-primary-100 dark:bg-deshal-primary-900/40 text-deshal-primary-600 dark:text-deshal-primary-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center space-s-2">
                        <h3 className="font-extrabold text-base text-slate-900 dark:text-white group-hover:text-deshal-primary-600 dark:group-hover:text-deshal-primary-400 transition-colors">
                          {sec.title}
                        </h3>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {sec.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {sec.description}
                      </p>
                    </div>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-deshal-primary-600 group-hover:text-white transition-all shrink-0">
                    <ChevronLeft className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span>{sec.count}</span>
                  <span className="font-bold text-deshal-primary-600 dark:text-deshal-primary-400 group-hover:underline">
                    فتح القسم ←
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}

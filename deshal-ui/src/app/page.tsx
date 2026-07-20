'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { FinancialKPIs } from '@/components/dashboard/FinancialKPIs';
import { CashFlowChart } from '@/components/dashboard/CashFlowChart';
import {
  Calendar,
  Sparkles,
  Download,
  Filter,
  CheckCircle2,
  Clock,
  FileText,
  Building2,
  Users,
  ChevronDown
} from 'lucide-react';

export default function Home() {
  const [selectedRange, setSelectedRange] = useState('الربع الحالي (Q3 2026)');

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Executive Summary Header Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center space-s-2 text-xs font-bold text-deshal-primary-600 dark:text-deshal-primary-400 mb-1">
              <Sparkles className="h-4 w-4" />
              <span>لوحة القيادة الموحدة</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              الملخص التنفيذي (Executive Summary)
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              تحليل شامل للأداء المالي، نسبة الأرباح، وتدفقات النقدية وفق المعايير المحاسبية المعتمدة بالسلطنة.
            </p>
          </div>

          {/* Date Range Picker & Action Buttons */}
          <div className="flex flex-wrap items-center space-s-3">
            {/* Date Range Filter Selector Dropdown */}
            <div className="relative">
              <button className="flex items-center space-s-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-sm hover:border-deshal-primary-500 transition-all">
                <Calendar className="h-4 w-4 text-deshal-primary-600 dark:text-deshal-primary-400" />
                <span>{selectedRange}</span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400 ms-1" />
              </button>
            </div>

            {/* Export Report Button */}
            <button className="flex items-center space-s-2 px-3.5 py-2 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white text-xs font-bold shadow-sm shadow-deshal-primary-600/30 transition-colors">
              <Download className="h-4 w-4" />
              <span>تصدير التقرير التنفيذي</span>
            </button>
          </div>
        </div>

        {/* 1. Accounting KPIs Grid */}
        <section>
          <FinancialKPIs />
        </section>

        {/* 2. Analytical Cash Flow & Net Margin Trend Chart */}
        <section>
          <CashFlowChart />
        </section>

        {/* 3. Operational Activity & Service Status Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Financial Transactions Stream */}
          <div className="lg:col-span-2 glass-panel rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-s-3">
                <div className="h-8 w-8 rounded-lg bg-deshal-primary-100 dark:bg-deshal-primary-950 flex items-center justify-center text-deshal-primary-600 dark:text-deshal-primary-400">
                  <FileText className="h-4 w-4" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  أحدث المعاملات المالية والعقود
                </h3>
              </div>
              <button className="text-xs font-semibold text-deshal-primary-600 dark:text-deshal-primary-400 hover:underline">
                سجل القيود اليومية
              </button>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: 'إصدار فاتورة مبيعات استشارية #INV-2026-089',
                  module: 'Deshal Finance',
                  time: 'منذ 15 دقيقة',
                  status: 'مسددة بالكامل',
                  amount: '3,450.000 ر.ع.',
                  icon: FileText,
                  color: 'text-deshal-primary-600 dark:text-deshal-primary-400',
                  bg: 'bg-deshal-primary-50 dark:bg-deshal-primary-950/50'
                },
                {
                  title: 'تحصيل إيجار وحدة مكتبية - برج المطار',
                  module: 'Deshal Spaces',
                  time: 'منذ ساعتين',
                  status: 'تم التحصيل النظيف',
                  amount: '12,000.000 ر.ع.',
                  icon: Building2,
                  color: 'text-indigo-600 dark:text-indigo-400',
                  bg: 'bg-indigo-50 dark:bg-indigo-950/50'
                },
                {
                  title: 'اعتماد عقد توريد خدمات مع شركة النهضة',
                  module: 'Deshal CRM',
                  time: 'منذ 4 ساعات',
                  status: 'قيد المتابعة',
                  amount: '8,750.000 ر.ع.',
                  icon: Users,
                  color: 'text-deshal-secondary-600 dark:text-deshal-secondary-400',
                  bg: 'bg-deshal-secondary-50 dark:bg-deshal-secondary-950/50'
                }
              ].map((tx, idx) => {
                const Icon = tx.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 hover:border-deshal-primary-500/30 transition-all"
                  >
                    <div className="flex items-center space-s-4">
                      <div className={`h-10 w-10 rounded-xl ${tx.bg} flex items-center justify-center ${tx.color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">{tx.title}</h4>
                        <div className="flex items-center space-s-3 mt-1 text-xs text-slate-500 dark:text-slate-400">
                          <span className="text-deshal-primary-600 dark:text-deshal-primary-400 font-medium">{tx.module}</span>
                          <span>•</span>
                          <div className="flex items-center space-s-1">
                            <Clock className="h-3 w-3" />
                            <span>{tx.time}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-end">
                      <div className="font-bold text-sm text-slate-900 dark:text-white">{tx.amount}</div>
                      <span className="inline-block mt-1 text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50 font-medium">
                        {tx.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Backend & Frappe Health Integration Panel */}
          <div className="glass-panel rounded-2xl p-6 space-y-6">
            <div className="flex items-center space-s-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="h-8 w-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">جاهزية الخدمات المحاسبية</h3>
            </div>

            <div className="space-y-4">
              {[
                { name: 'محرك ERPNext Accounting Engine', status: 'مزامنة مستمرة', ping: '10ms', color: 'bg-emerald-500' },
                { name: 'بوابة ضريبة القيمة المضافة (5% VAT Oman)', status: 'معتمدة وفعالة', ping: '14ms', color: 'bg-emerald-500' },
                { name: 'خادم BFF API Handler (Next.js)', status: 'جاهز للاستجابة', ping: '4ms', color: 'bg-emerald-500' },
                { name: 'المستشار الذكي (Deshal AI Advisor)', status: 'مباشر', ping: '16ms', color: 'bg-deshal-primary-500' }
              ].map((service, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{service.name}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{service.status}</div>
                  </div>
                  <div className="flex items-center space-s-2">
                    <span className={`h-2 w-2 rounded-full ${service.color}`} />
                    <span className="text-[10px] font-mono text-slate-400">{service.ping}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

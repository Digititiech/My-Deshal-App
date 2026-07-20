'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import {
  Kanban,
  Plus,
  Building2,
  User,
  DollarSign,
  Calendar,
  Sparkles,
  MoreHorizontal,
  CheckCircle2,
  Clock,
  Send,
  Trophy
} from 'lucide-react';

interface Opportunity {
  id: string;
  title: string;
  company: string;
  contact: string;
  value: string;
  expectedDate: string;
  stage: 'leads' | 'qualified' | 'proposal' | 'won';
}

export default function PipelinePage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([
    {
      id: 'OPP-101',
      title: 'مشروع تطوير النظام المالي والإداري',
      company: 'شركة صحار للخدمات اللوجستية',
      contact: 'مريم الزدجالية',
      value: '18,500.000 ر.ع.',
      expectedDate: '2026-08-15',
      stage: 'leads',
    },
    {
      id: 'OPP-102',
      title: 'عقد استشارات تحول رقمي لسلسلة فروع',
      company: 'مجموعة مسقط الاستثمارية',
      contact: 'حمود البوسعيدي',
      value: '35,000.000 ر.ع.',
      expectedDate: '2026-08-01',
      stage: 'qualified',
    },
    {
      id: 'OPP-103',
      title: 'توريد رخص وتراخيص مساحات الأعمال',
      company: 'شركة النور للحلول',
      contact: 'خالد السالمي',
      value: '9,200.000 ر.ع.',
      expectedDate: '2026-07-30',
      stage: 'proposal',
    },
    {
      id: 'OPP-104',
      title: 'اتفاقية إدارة المبيعات والـ ERP الموحد',
      company: 'شركة النهضة للتجارة ش.م.م',
      contact: 'سالم الكندي',
      value: '42,000.000 ر.ع.',
      expectedDate: '2026-07-20',
      stage: 'won',
    },
  ]);

  const stages = [
    { id: 'leads', label: 'عملاء محتملون (Leads)', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10 border-amber-500/20' },
    { id: 'qualified', label: 'مؤهلون للتعامل (Qualified)', icon: Sparkles, color: 'text-sky-500', bg: 'bg-sky-500/10 border-sky-500/20' },
    { id: 'proposal', label: 'تم تقديم العرض (Proposal Sent)', icon: Send, color: 'text-indigo-500', bg: 'bg-indigo-500/10 border-indigo-500/20' },
    { id: 'won', label: 'صفقات مكتملة (Won)', icon: Trophy, color: 'text-emerald-500', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 dir-rtl">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center space-s-2 text-xs font-bold text-deshal-primary-600 dark:text-deshal-primary-400 mb-1">
              <Kanban className="h-4 w-4" />
              <span>Deshal CRM Pipeline</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              لوحة تتبع الفرص البيعية (Sales Kanban Board)
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              متابعة مراحل تحول الفرص البيعية من عميل محتمل إلى صفقات ومبيعات مكتملة.
            </p>
          </div>

          <button className="flex items-center space-s-2 px-5 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-sm shadow-md shadow-deshal-primary-600/30 transition-all">
            <Plus className="h-4 w-4" />
            <span>إضافة فرصة بيعية جديدة</span>
          </button>
        </div>

        {/* RTL Smooth Horizontal Scrolling Kanban Pipeline */}
        <div className="flex overflow-x-auto gap-6 pb-6 pt-2 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
          {stages.map((stg) => {
            const StageIcon = stg.icon;
            const stageOpps = opportunities.filter((o) => o.stage === stg.id);
            const totalStageValue = stageOpps.reduce((acc, curr) => {
              const num = parseFloat(curr.value.replace(/[^0-9.]/g, '')) || 0;
              return acc + num;
            }, 0);

            return (
              <div
                key={stg.id}
                className="w-80 shrink-0 flex flex-col rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 p-4 min-h-[500px]"
              >
                {/* Column Stage Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-4">
                  <div className="flex items-center space-s-2">
                    <div className={`p-1.5 rounded-lg border ${stg.bg} ${stg.color}`}>
                      <StageIcon className="h-4 w-4" />
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      {stg.label}
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {stageOpps.length}
                  </span>
                </div>

                {/* Stage Value Summary */}
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-4 ps-1 flex justify-between">
                  <span>إجمالي قيمة المرحلة:</span>
                  <span className="font-bold text-slate-900 dark:text-white font-mono">
                    {totalStageValue.toLocaleString()} ر.ع.
                  </span>
                </div>

                {/* Opportunity Cards */}
                <div className="space-y-3.5 flex-1">
                  {stageOpps.map((opp) => (
                    <div
                      key={opp.id}
                      className="p-4 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-deshal-primary-500/40 transition-all cursor-pointer group text-start"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-[10px] font-mono text-deshal-primary-600 dark:text-deshal-primary-400 font-bold bg-deshal-primary-50 dark:bg-deshal-primary-950 px-2 py-0.5 rounded-md">
                          {opp.id}
                        </span>
                        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </div>

                      <h4 className="font-bold text-xs text-slate-900 dark:text-white leading-snug group-hover:text-deshal-primary-600 dark:group-hover:text-deshal-primary-400 transition-colors mb-3">
                        {opp.title}
                      </h4>

                      <div className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700/60 pt-2.5">
                        <div className="flex items-center space-s-2">
                          <Building2 className="h-3.5 w-3.5 text-slate-400" />
                          <span className="font-medium truncate">{opp.company}</span>
                        </div>
                        <div className="flex items-center justify-between pt-1">
                          <div className="flex items-center space-s-1.5 text-slate-500">
                            <User className="h-3.5 w-3.5 text-slate-400" />
                            <span>{opp.contact}</span>
                          </div>
                          <div className="font-extrabold text-xs text-emerald-600 dark:text-emerald-400 font-mono">
                            {opp.value}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}

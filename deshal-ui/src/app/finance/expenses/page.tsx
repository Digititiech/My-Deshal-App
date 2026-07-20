'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ExpenseForm } from '@/components/finance/ExpenseForm';
import { FinancialAdvisor } from '@/components/ai/FinancialAdvisor';
import {
  Wallet,
  Plus,
  Search,
  Filter,
  Download,
  Calendar,
  Sparkles,
  Paperclip,
  CheckCircle2,
  Bot
} from 'lucide-react';

interface ExpenseRecord {
  id: string;
  category: string;
  amount: string;
  vatAmount: string;
  date: string;
  method: string;
  attachment: boolean;
}

export default function ExpensesPage() {
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [showAiAdvisor, setShowAiAdvisor] = useState(false);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>([
    {
      id: 'EXP-2026-001',
      category: 'إيجار المكاتب والمساحات',
      amount: '1,250.000 ر.ع.',
      vatAmount: '59.523 ر.ع.',
      date: '2026-07-19',
      method: 'تحويل بنكي',
      attachment: true,
    },
    {
      id: 'EXP-2026-002',
      category: 'رواتب وأجور الموظفين',
      amount: '4,800.000 ر.ع.',
      vatAmount: '0.000 ر.ع.',
      date: '2026-07-15',
      method: 'تحويل بنكي',
      attachment: false,
    },
    {
      id: 'EXP-2026-003',
      category: 'تسويق وإعلانات رقمية',
      amount: '450.000 ر.ع.',
      vatAmount: '22.500 ر.ع.',
      date: '2026-07-12',
      method: 'تحويل بنكي',
      attachment: true,
    },
    {
      id: 'EXP-2026-004',
      category: 'مستلزمات وقرطاسية مكتبية',
      amount: '85.000 ر.ع.',
      vatAmount: '4.250 ر.ع.',
      date: '2026-07-08',
      method: 'نقداً',
      attachment: true,
    },
  ]);

  return (
    <DashboardLayout>
      <div className="space-y-8 dir-rtl">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center space-s-2 text-xs font-bold text-deshal-primary-600 dark:text-deshal-primary-400 mb-1">
              <Wallet className="h-4 w-4" />
              <span>Deshal Finance</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              إدارة المصروفات والنفقات التشغيلية
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              تسجيل ومتابعة كافة المصاريف وتصنيف الضريبة المضافة (5% Oman VAT) بدقة.
            </p>
          </div>

          <div className="flex items-center space-s-3">
            <button
              onClick={() => setShowAiAdvisor(!showAiAdvisor)}
              className="flex items-center space-s-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-all"
            >
              <Bot className="h-4 w-4" />
              <span>استشارة المستشار الذكي</span>
            </button>
            <button
              onClick={() => setShowExpenseForm(true)}
              className="flex items-center space-s-2 px-5 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-sm shadow-md shadow-deshal-primary-600/30 transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>تسجيل مصروف جديد</span>
            </button>
          </div>
        </div>

        {/* AI Advisor Modal Drawer */}
        {showAiAdvisor && (
          <div className="mb-8">
            <FinancialAdvisor onClose={() => setShowAiAdvisor(false)} />
          </div>
        )}

        {/* Expense Form Modal / Inline Panel */}
        {showExpenseForm && (
          <div className="mb-8">
            <ExpenseForm
              onClose={() => setShowExpenseForm(false)}
              onSuccess={() => {
                const newExp: ExpenseRecord = {
                  id: `EXP-2026-00${expenses.length + 1}`,
                  category: 'مصاريف تشغيلية',
                  amount: '250.000 ر.ع.',
                  vatAmount: '12.500 ر.ع.',
                  date: new Date().toISOString().split('T')[0],
                  method: 'تحويل بنكي',
                  attachment: true,
                };
                setExpenses((prev) => [newExp, ...prev]);
              }}
            />
          </div>
        )}

        {/* Search & Filter Toolbar */}
        <div className="glass-panel rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="ابحث بالفئة، التاريخ، أو المبلغ..."
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl ps-10 pe-4 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
            />
          </div>

          <div className="flex items-center space-s-3 w-full sm:w-auto justify-end">
            <button className="flex items-center space-s-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              <Filter className="h-3.5 w-3.5" />
              <span>تصفية الفئات</span>
            </button>
            <button className="flex items-center space-s-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              <Download className="h-3.5 w-3.5" />
              <span>تصدير النفقات</span>
            </button>
          </div>
        </div>

        {/* Expenses Table */}
        <div className="glass-panel rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 font-bold text-sm text-slate-900 dark:text-white">
            سجل المصروفات والنفقات التشغيلية (Expense Log)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="bg-slate-100/80 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-3.5 px-4 text-start">رقم القيد</th>
                  <th className="py-3.5 px-4 text-start">فئة المصروف</th>
                  <th className="py-3.5 px-4 text-start">تاريخ الصرف</th>
                  <th className="py-3.5 px-4 text-start">ضريبة VAT (5%)</th>
                  <th className="py-3.5 px-4 text-start">الإجمالي (ر.ع.)</th>
                  <th className="py-3.5 px-4 text-start">وسيلة الدفع</th>
                  <th className="py-3.5 px-4 text-center">المرفق</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800">
                {expenses.map((exp) => (
                  <tr
                    key={exp.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-bold text-deshal-primary-600 dark:text-deshal-primary-400 font-mono">
                      {exp.id}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                      {exp.category}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">
                      {exp.date}
                    </td>
                    <td className="py-3.5 px-4 text-amber-600 dark:text-amber-400 font-medium font-mono">
                      {exp.vatAmount}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white font-mono">
                      {exp.amount}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">
                      {exp.method}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {exp.attachment ? (
                        <span className="inline-flex items-center space-s-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 font-medium text-[10px]">
                          <Paperclip className="h-3 w-3" />
                          <span>مرفق</span>
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[10px]">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

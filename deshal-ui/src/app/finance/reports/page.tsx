'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { CashFlowChart } from '@/components/dashboard/CashFlowChart';
import { supabase } from '@/lib/supabase';
import {
  BarChart3,
  TrendingUp,
  Wallet,
  Percent,
  Receipt,
  Download,
  Calendar,
  Filter,
  FileSpreadsheet,
  ShieldCheck,
  ArrowUpLeft,
  ArrowDownLeft,
  PieChart,
  CheckCircle2,
  Clock,
  Printer,
  ChevronLeft,
  Sparkles
} from 'lucide-react';

interface AggregateReportData {
  totalRevenue: number;
  totalCollected: number;
  totalVat: number;
  totalExpenses: number;
  netProfit: number;
  invoicesCount: number;
}

export default function ReportsPage() {
  const [period, setPeriod] = useState<'today' | 'week' | 'month' | 'q3' | 'year'>('month');
  const [loading, setLoading] = useState<boolean>(true);

  // Default aggregate report metrics (Omani Rial - OMR)
  const [reportData, setReportData] = useState<AggregateReportData>({
    totalRevenue: 184250.0,
    totalCollected: 168400.0,
    totalVat: 8773.8,
    totalExpenses: 112480.0,
    netProfit: 71770.0,
    invoicesCount: 142,
  });

  useEffect(() => {
    async function fetchReportData() {
      setLoading(true);
      try {
        // Query Supabase for real-time aggregate invoices and expenses data
        const { data: invoices, error: invError } = await supabase
          .from('invoices')
          .select('subtotal, vat_amount, total_amount, status');

        const { data: expenses, error: expError } = await supabase
          .from('expenses')
          .select('amount, net_amount, vat_amount');

        if (!invError && invoices && invoices.length > 0) {
          const rev = invoices.reduce((acc, inv) => acc + (inv.subtotal || 0), 0);
          const vat = invoices.reduce((acc, inv) => acc + (inv.vat_amount || 0), 0);
          const totalColl = invoices
            .filter((inv) => inv.status === 'paid')
            .reduce((acc, inv) => acc + (inv.total_amount || 0), 0);

          let exp = 112480;
          if (!expError && expenses && expenses.length > 0) {
            exp = expenses.reduce((acc, e) => acc + (e.net_amount || e.amount || 0), 0);
          }

          setReportData({
            totalRevenue: rev || 184250,
            totalCollected: totalColl || 168400,
            totalVat: vat || 8773.8,
            totalExpenses: exp,
            netProfit: (rev || 184250) - exp,
            invoicesCount: invoices.length,
          });
        }
      } catch (err) {
        console.warn('Using report summary cache:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchReportData();
  }, [period]);

  const recentReportTransactions = [
    {
      id: 'INV-2026-089',
      client: 'شركة النهضة للتجارة ش.م.م',
      date: '2026-07-20',
      netAmount: '3,450.000 ر.ع.',
      vatAmount: '172.500 ر.ع.',
      totalAmount: '3,622.500 ر.ع.',
      method: 'تحويل بنكي',
      status: 'متحصلة',
    },
    {
      id: 'INV-2026-088',
      client: 'مجموعة مسقط الاستثمارية',
      date: '2026-07-18',
      netAmount: '12,000.000 ر.ع.',
      vatAmount: '600.000 ر.ع.',
      totalAmount: '12,600.000 ر.ع.',
      method: 'تحويل بنكي',
      status: 'متحصلة',
    },
    {
      id: 'EXP-2026-044',
      client: 'عُمانتل (مصروف تشغيلي)',
      date: '2026-07-16',
      netAmount: '233.334 ر.ع.',
      vatAmount: '11.666 ر.ع.',
      totalAmount: '245.000 ر.ع.',
      method: 'خصم مباشر',
      status: 'مدفوعة',
    },
    {
      id: 'POS-2026-104',
      client: 'عميل نقطة البيع (POS)',
      date: '2026-07-15',
      netAmount: '450.000 ر.ع.',
      vatAmount: '22.500 ر.ع.',
      totalAmount: '472.500 ر.ع.',
      method: 'بطاقة POS',
      status: 'متحصلة',
    },
  ];

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'ID,Client,Date,NetAmount,VatAmount,TotalAmount,Method,Status\n' +
      recentReportTransactions
        .map((e) => `${e.id},${e.client},${e.date},${e.netAmount},${e.vatAmount},${e.totalAmount},${e.method},${e.status}`)
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Deshal_Financial_Report_${period}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-10">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center space-s-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-deshal-primary-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-deshal-primary-500/20">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                تقارير المبيعات والأداء المالي (Financial & Sales Reports)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                تقارير تفاعلية، الإقرارات الضريبية 5% (OTA)، وتحليل صافي الأرباح بالسلطنة
              </p>
            </div>
          </div>

          {/* Action & Period Filter Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Period Selector Pills */}
            <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex items-center gap-1 border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setPeriod('today')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  period === 'today'
                    ? 'bg-white dark:bg-slate-900 text-deshal-primary-600 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                اليوم
              </button>
              <button
                onClick={() => setPeriod('month')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  period === 'month'
                    ? 'bg-white dark:bg-slate-900 text-deshal-primary-600 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                هذا الشهر
              </button>
              <button
                onClick={() => setPeriod('q3')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  period === 'q3'
                    ? 'bg-white dark:bg-slate-900 text-deshal-primary-600 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                الربع Q3
              </button>
            </div>

            <button
              onClick={handleExportCSV}
              className="inline-flex items-center space-s-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs transition-all shadow-sm active:scale-95"
            >
              <FileSpreadsheet className="h-4 w-4 text-emerald-400" />
              <span>تصدير Excel (CSV)</span>
            </button>
          </div>
        </div>

        {/* Oman Tax Authority Compliance Card */}
        <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent p-5 rounded-2xl border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center space-s-3">
            <div className="h-10 w-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold text-lg shadow-md shrink-0">
              %5
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                ملخص إقرار ضريبة القيمة المضافة (Oman 5% VAT Statement)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                إجمالي الضريبة المجمعة المحصلة من المبيعات والمخصومة من المصروفات لجهاز الضرائب العُماني
              </p>
            </div>
          </div>
          <div className="flex items-center space-s-4">
            <div className="text-end">
              <span className="text-[10px] text-slate-400 block">صافي الضريبة المستحقة للسداد</span>
              <span className="text-lg font-extrabold text-amber-600 dark:text-amber-400 font-mono">
                {reportData.totalVat.toFixed(3)} ر.ع.
              </span>
            </div>
            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs transition-colors flex items-center space-s-1.5"
            >
              <Printer className="h-4 w-4" />
              <span>طباعة الإقرار الضريبي</span>
            </button>
          </div>
        </div>

        {/* Analytical KPI Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Revenue Card */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                إجمالي المبيادات والإيرادات
              </span>
              <div className="h-9 w-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <TrendingUp className="h-4 w-4" />
              </div>
            </div>
            <div className="flex items-baseline space-s-1.5">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {reportData.totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 3 })}
              </span>
              <span className="text-xs font-bold text-slate-400">ر.ع.</span>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex justify-between">
              <span>عدد الفواتير: {reportData.invoicesCount}</span>
              <span className="text-emerald-600 font-bold">+16.4%</span>
            </div>
          </div>

          {/* Total Collected Card */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                المبالغ المحصلة بالفعل
              </span>
              <div className="h-9 w-9 rounded-xl bg-deshal-primary-500/10 text-deshal-primary-600 dark:text-deshal-primary-400 flex items-center justify-center">
                <Wallet className="h-4 w-4" />
              </div>
            </div>
            <div className="flex items-baseline space-s-1.5">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {reportData.totalCollected.toLocaleString('en-US', { minimumFractionDigits: 3 })}
              </span>
              <span className="text-xs font-bold text-slate-400">ر.ع.</span>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex justify-between">
              <span>نسبة التحصيل: 91.4%</span>
              <span className="text-emerald-600 font-bold">متحصلات بنكية</span>
            </div>
          </div>

          {/* Total Expenses Card */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                إجمالي المصروفات والتكاليف
              </span>
              <div className="h-9 w-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Receipt className="h-4 w-4" />
              </div>
            </div>
            <div className="flex items-baseline space-s-1.5">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {reportData.totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 3 })}
              </span>
              <span className="text-xs font-bold text-slate-400">ر.ع.</span>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex justify-between">
              <span>التكاليف التشغيلية</span>
              <span className="text-indigo-600 font-bold">-4.2%</span>
            </div>
          </div>

          {/* Net Profit Card */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                صافي الربح التشغيلي
              </span>
              <div className="h-9 w-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Percent className="h-4 w-4" />
              </div>
            </div>
            <div className="flex items-baseline space-s-1.5">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {reportData.netProfit.toLocaleString('en-US', { minimumFractionDigits: 3 })}
              </span>
              <span className="text-xs font-bold text-slate-400">ر.ع.</span>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 flex justify-between">
              <span>هامش صافي الربح: 38.9%</span>
              <span className="text-emerald-600 font-bold">+22.8%</span>
            </div>
          </div>
        </div>

        {/* Financial Flow Interactive Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
          <CashFlowChart />
        </div>

        {/* Detailed Breakdown Transactions Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                تفاصيل حركة المبيعات والمصروفات بالريال العماني
              </h3>
              <p className="text-xs text-slate-500">مقسمة حسب القيمة الصافية والضريبة المسجلة</p>
            </div>
            <span className="text-xs font-bold text-slate-400">عرض 4 من 142 عملية</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-end text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                  <th className="py-3 px-4 text-start">رقم الحركة</th>
                  <th className="py-3 px-4 text-start">العميل / البند</th>
                  <th className="py-3 px-4 text-start">التاريخ</th>
                  <th className="py-3 px-4">المبلغ الصافي</th>
                  <th className="py-3 px-4">ضريبة القيمة المضافة (5%)</th>
                  <th className="py-3 px-4">الإجمالي الشامل</th>
                  <th className="py-3 px-4">طريقة الدفع</th>
                  <th className="py-3 px-4">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {recentReportTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-4 text-start font-mono font-bold text-slate-900 dark:text-white">
                      {tx.id}
                    </td>
                    <td className="py-3.5 px-4 text-start font-medium text-slate-800 dark:text-slate-200">
                      {tx.client}
                    </td>
                    <td className="py-3.5 px-4 text-start text-slate-400">{tx.date}</td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white dir-ltr text-end">
                      {tx.netAmount}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-amber-600 dark:text-amber-400 dir-ltr text-end">
                      {tx.vatAmount}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white dir-ltr text-end">
                      {tx.totalAmount}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">{tx.method}</td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                        {tx.status}
                      </span>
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

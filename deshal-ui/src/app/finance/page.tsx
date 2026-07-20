'use client';

import React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { CashFlowChart } from '@/components/dashboard/CashFlowChart';
import {
  Wallet,
  TrendingUp,
  Receipt,
  FileText,
  PlusCircle,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Building,
  CreditCard,
  Download,
  Calendar,
  ChevronLeft,
  PieChart,
  BarChart3,
  Percent,
  ShoppingBag
} from 'lucide-react';

export default function FinanceDashboardPage() {
  const financialKPIs = [
    {
      title: 'إجمالي الإيرادات (Total Revenue)',
      value: '184,250.000',
      currency: 'ر.ع.',
      change: '+16.4%',
      isPositive: true,
      subtitle: 'مقارنة بالربع السابق',
      icon: TrendingUp,
      badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
      accentColor: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'إجمالي المصروفات (Total Expenses)',
      value: '112,480.000',
      currency: 'ر.ع.',
      change: '-4.2%',
      isPositive: true,
      subtitle: 'ضمن الميزانية المعتمدة',
      icon: Receipt,
      badgeColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
      accentColor: 'from-indigo-500 to-blue-600',
    },
    {
      title: 'ضريبة القيمة المضافة 5% (Oman VAT Due)',
      value: '3,588.500',
      currency: 'ر.ع.',
      change: 'مستحقة Q3',
      isPositive: true,
      subtitle: 'جهاز الضرائب العُماني (OTA)',
      icon: Percent,
      badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
      accentColor: 'from-amber-500 to-orange-600',
    },
    {
      title: 'صافي الأرباح (Net Profit)',
      value: '71,770.000',
      currency: 'ر.ع.',
      change: '+22.8%',
      isPositive: true,
      subtitle: 'هامش ربح صافي 38.9%',
      icon: Wallet,
      badgeColor: 'bg-deshal-primary-500/10 text-deshal-primary-600 dark:text-deshal-primary-400 border-deshal-primary-500/20',
      accentColor: 'from-deshal-primary-600 to-deshal-secondary-500',
    },
  ];

  const quickNavLinks = [
    {
      title: 'نقطة البيع السريعة (Deshal POS)',
      description: 'واجهة كاشير سريعة لإصدار الفواتير الفورية وإتمام عمليات البيع باللمس',
      href: '/finance/pos',
      icon: ShoppingBag,
      count: 'شاشة كاشير سريعة',
      badge: 'نقطة البيع',
      color: 'hover:border-emerald-500/50 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30',
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'تقارير المبيعات والأداء المالي',
      description: 'تقارير تفاعلية، ملخص ضريبة القيمة المضافة 5% (OTA) وتصدير الإقرارات',
      href: '/finance/reports',
      icon: BarChart3,
      count: 'إقرار VAT 5%',
      badge: 'التقارير والضرائب',
      color: 'hover:border-amber-500/50 hover:bg-amber-50/50 dark:hover:bg-amber-950/30',
      iconBg: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400',
    },
    {
      title: 'إدارة الفواتير والمبيعات',
      description: 'إنشاء ومتابعة الفواتير الضريبية وتدقيق القيمة المضافة 5%',
      href: '/finance/invoices',
      icon: FileText,
      count: '142 فاتورة active',
      badge: 'الفواتير الضريبية',
      color: 'hover:border-deshal-primary-500/50 hover:bg-deshal-primary-50/50 dark:hover:bg-deshal-primary-950/30',
      iconBg: 'bg-deshal-primary-100 dark:bg-deshal-primary-900/40 text-deshal-primary-600 dark:text-deshal-primary-400',
    },
    {
      title: 'سجل المصروفات والتكاليف',
      description: 'تسجيل التكاليف التشغيلية والمشتروات مع رفع الإيصالات فورياً',
      href: '/finance/expenses',
      icon: Receipt,
      count: '89 مصروف هذا الشهر',
      badge: 'إدارة التكاليف',
      color: 'hover:border-indigo-500/50 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30',
      iconBg: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400',
    },
  ];

  const recentTransactions = [
    {
      id: 'INV-2026-089',
      type: 'فاتورة مبيعات',
      entity: 'شركة النهضة للتجارة ش.م.م',
      amount: '+3,622.500 ر.ع.',
      vat: '172.500 ر.ع. (VAT 5%)',
      status: 'مسددة',
      date: 'اليوم، 02:30 م',
      statusColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    },
    {
      id: 'EXP-2026-044',
      type: 'مصروف تشغيلي',
      entity: 'شركة عمانتل للاتصالات',
      amount: '-245.000 ر.ع.',
      vat: '11.666 ر.ع. (VAT 5%)',
      status: 'مكتمل',
      date: 'أمس، 11:15 ص',
      statusColor: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20',
    },
    {
      id: 'INV-2026-088',
      type: 'فاتورة مبيعات',
      entity: 'مجموعة مسقط الاستثمارية',
      amount: '+12,600.000 ر.ع.',
      vat: '600.000 ر.ع. (VAT 5%)',
      status: 'معلقة',
      date: '18 يوليو 2026',
      statusColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-10">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center space-s-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-deshal-primary-600 to-deshal-secondary-500 flex items-center justify-center text-white shadow-md shadow-deshal-primary-500/20">
                <Wallet className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  اللوحة المالية الشاملة (Deshal Finance)
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  إدارة الإيرادات، المصروفات، والإقرارات الضريبية حسب معايير جهاز الضرائب العماني (OTA)
                </p>
              </div>
            </div>
          </div>

          {/* Quick Action Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/finance/invoices"
              className="inline-flex items-center space-s-2 px-4 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs transition-all shadow-md shadow-deshal-primary-600/20 active:scale-95"
            >
              <PlusCircle className="h-4 w-4" />
              <span>إنشاء فاتورة ضريبية</span>
            </Link>
            <Link
              href="/finance/expenses"
              className="inline-flex items-center space-s-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs transition-all shadow-sm active:scale-95"
            >
              <Receipt className="h-4 w-4" />
              <span>تسجيل مصروف جديد</span>
            </Link>
            <button className="inline-flex items-center space-s-2 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs transition-all border border-slate-200 dark:border-slate-700">
              <Download className="h-4 w-4 text-slate-500" />
              <span>تصدير الإقرار الضريبي (PDF)</span>
            </button>
          </div>
        </div>

        {/* Oman Tax Compliance Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-deshal-primary-950 p-6 text-white shadow-lg border border-slate-800">
          <div className="absolute end-0 top-0 -mt-6 -me-6 h-48 w-48 rounded-full bg-deshal-primary-500/10 blur-3xl pointer-events-none"></div>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
            <div className="flex items-start space-s-4">
              <div className="h-12 w-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-s-2">
                  <span className="font-bold text-sm text-amber-400">متوافق 100% مع جهاز الضرائب العُماني (OTA)</span>
                  <span className="text-[10px] bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full font-bold">
                    VAT 5% Enabled
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                  تطبيق آلي لنظام ضريبة القيمة المضافة 5%، وحساب الرقم الضريبي الموحد (VATIN)، وإصدار الفواتير المعتمدة قانونياً لجميع الشركات والمؤسسات بالعُمان.
                </p>
              </div>
            </div>
            <div className="text-end shrink-0">
              <span className="block text-[11px] text-slate-400">الرقم الضريبي للمؤسسة</span>
              <span className="font-mono font-extrabold text-sm text-white tracking-widest">OM-10928374-VAT</span>
            </div>
          </div>
        </div>

        {/* Summary KPI Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {financialKPIs.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {kpi.title}
                    </span>
                    <div className={`h-9 w-9 rounded-xl bg-gradient-to-tr ${kpi.accentColor} flex items-center justify-center text-white shadow-sm`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="flex items-baseline space-s-2 mt-2">
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                      {kpi.value}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {kpi.currency}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${kpi.badgeColor}`}>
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

        {/* Quick Navigation Cards to Sub-pages */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-s-2">
              <BarChart3 className="h-5 w-5 text-deshal-primary-600 dark:text-deshal-primary-400" />
              <span>الأقسام الرئيسية للوحدة المالية</span>
            </h2>
            <span className="text-xs text-slate-500">اختر القطب المطلوب لإدارته</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {quickNavLinks.map((nav, idx) => {
              const Icon = nav.icon;
              return (
                <Link
                  key={idx}
                  href={nav.href}
                  className={`group bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all duration-200 ${nav.color}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-s-4">
                      <div className={`h-12 w-12 rounded-2xl ${nav.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center space-s-2">
                          <h3 className="font-extrabold text-base text-slate-900 dark:text-white group-hover:text-deshal-primary-600 dark:group-hover:text-deshal-primary-400 transition-colors">
                            {nav.title}
                          </h3>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {nav.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {nav.description}
                        </p>
                      </div>
                    </div>
                    <div className="h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-deshal-primary-600 group-hover:text-white transition-all shrink-0">
                      <ChevronLeft className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span>{nav.count}</span>
                    <span className="font-bold text-deshal-primary-600 dark:text-deshal-primary-400 group-hover:underline">
                      الانتقال للصفحة الآن ←
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Financial Cash Flow Chart */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
          <CashFlowChart />
        </div>

        {/* Recent Financial Transactions Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                آخر المعاملات المالية الضريبية
              </h3>
              <p className="text-xs text-slate-500">سجل متزامن لأحدث العمليات الصادرة والواردة</p>
            </div>
            <Link
              href="/finance/invoices"
              className="text-xs font-bold text-deshal-primary-600 dark:text-deshal-primary-400 hover:underline flex items-center space-s-1"
            >
              <span>عرض جميع المعاملات</span>
              <ChevronLeft className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-end text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                  <th className="py-3 px-4 text-start">رقم المرجع / النوع</th>
                  <th className="py-3 px-4 text-start">العميل / الجهة</th>
                  <th className="py-3 px-4">المبلغ الإجمالي</th>
                  <th className="py-3 px-4">ضريبة القيمة المضافة (5%)</th>
                  <th className="py-3 px-4">الحالة</th>
                  <th className="py-3 px-4 text-start">التاريخ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
                {recentTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 text-start font-mono font-bold text-slate-900 dark:text-white">
                      <div>{tx.id}</div>
                      <div className="text-[10px] font-sans font-normal text-slate-400">{tx.type}</div>
                    </td>
                    <td className="py-3.5 px-4 text-start font-medium text-slate-900 dark:text-slate-100">
                      {tx.entity}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white dir-ltr text-end">
                      {tx.amount}
                    </td>
                    <td className="py-3.5 px-4 text-amber-600 dark:text-amber-400 font-medium dir-ltr text-end">
                      {tx.vat}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${tx.statusColor}`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-start text-slate-400">
                      {tx.date}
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

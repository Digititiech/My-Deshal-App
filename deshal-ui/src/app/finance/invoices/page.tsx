'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { InvoiceWizard } from '@/components/finance/InvoiceWizard';
import {
  FileText,
  Plus,
  Search,
  Filter,
  Download,
  CheckCircle2,
  Clock,
  AlertCircle,
  Eye,
  MoreVertical
} from 'lucide-react';

interface InvoiceRecord {
  id: string;
  client: string;
  date: string;
  amount: string;
  vatAmount: string;
  status: 'مسددة' | 'معلقة' | 'متأخرة';
  paymentMethod: string;
}

export default function InvoicesPage() {
  const [showWizard, setShowWizard] = useState(false);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>([
    {
      id: 'INV-2026-089',
      client: 'شركة النهضة للتجارة ش.م.م',
      date: '2026-07-20',
      amount: '3,622.500 ر.ع.',
      vatAmount: '172.500 ر.ع.',
      status: 'مسددة',
      paymentMethod: 'تحويل بنكي',
    },
    {
      id: 'INV-2026-088',
      client: 'مجموعة مسقط الاستثمارية',
      date: '2026-07-18',
      amount: '12,600.000 ر.ع.',
      vatAmount: '600.000 ر.ع.',
      status: 'مسددة',
      paymentMethod: 'تحويل بنكي',
    },
    {
      id: 'INV-2026-087',
      client: 'شركة صحار للخدمات اللوجستية',
      date: '2026-07-15',
      amount: '5,250.000 ر.ع.',
      vatAmount: '250.000 ر.ع.',
      status: 'معلقة',
      paymentMethod: 'على الحساب',
    },
    {
      id: 'INV-2026-086',
      client: 'مؤسسة الأفق الذكي',
      date: '2026-07-10',
      amount: '1,890.000 ر.ع.',
      vatAmount: '90.000 ر.ع.',
      status: 'مسددة',
      paymentMethod: 'نقداً',
    },
  ]);

  const handleInvoiceSuccess = (invoiceId: string) => {
    // Add new invoice dynamically to list
    const newRecord: InvoiceRecord = {
      id: invoiceId,
      client: 'شركة النهضة للتجارة ش.م.م',
      date: new Date().toISOString().split('T')[0],
      amount: '525.000 ر.ع.',
      vatAmount: '25.000 ر.ع.',
      status: 'مسددة',
      paymentMethod: 'تحويل بنكي',
    };
    setInvoices((prev) => [newRecord, ...prev]);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 dir-rtl">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center space-s-2 text-xs font-bold text-deshal-primary-600 dark:text-deshal-primary-400 mb-1">
              <FileText className="h-4 w-4" />
              <span>Deshal Finance</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              إدارة الفواتير (Invoice Management)
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              إنشاء فواتير المبيعات المبسطة، متابعة السداد، وترحيل القيود التلقائي إلى ERPNext.
            </p>
          </div>

          <button
            onClick={() => setShowWizard(true)}
            className="flex items-center space-s-2 px-5 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-sm shadow-md shadow-deshal-primary-600/30 transition-all"
          >
            <Plus className="h-4 w-4" />
            <span>إنشاء فاتورة جديدة</span>
          </button>
        </div>

        {/* Modal / Inline Panel for Smart Invoice Wizard */}
        {showWizard && (
          <div className="mb-8">
            <InvoiceWizard
              onClose={() => setShowWizard(false)}
              onSuccess={handleInvoiceSuccess}
            />
          </div>
        )}

        {/* Search & Filter Bar */}
        <div className="glass-panel rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="ابحث برقم الفاتورة أو اسم العميل..."
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl ps-10 pe-4 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
            />
          </div>

          <div className="flex items-center space-s-3 w-full sm:w-auto justify-end">
            <button className="flex items-center space-s-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              <Filter className="h-3.5 w-3.5" />
              <span>تصفية الفواتير</span>
            </button>
            <button className="flex items-center space-s-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              <Download className="h-3.5 w-3.5" />
              <span>تصدير كـ PDF</span>
            </button>
          </div>
        </div>

        {/* Recent Invoices Table (مع محاذاة النص البدائية text-start) */}
        <div className="glass-panel rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 font-bold text-sm text-slate-900 dark:text-white">
            قائمة الفواتير الأخيرة (Recent Invoices)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="bg-slate-100/70 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-3.5 px-4 text-start">رقم الفاتورة</th>
                  <th className="py-3.5 px-4 text-start">العميل</th>
                  <th className="py-3.5 px-4 text-start">التاريخ</th>
                  <th className="py-3.5 px-4 text-start">ضريبة VAT (5%)</th>
                  <th className="py-3.5 px-4 text-start">الإجمالي</th>
                  <th className="py-3.5 px-4 text-start">طريقة الدفع</th>
                  <th className="py-3.5 px-4 text-start">الحالة</th>
                  <th className="py-3.5 px-4 text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800">
                {invoices.map((inv) => (
                  <tr
                    key={inv.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-bold text-deshal-primary-600 dark:text-deshal-primary-400">
                      {inv.id}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-white">
                      {inv.client}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">
                      {inv.date}
                    </td>
                    <td className="py-3.5 px-4 text-amber-600 dark:text-amber-400 font-medium">
                      {inv.vatAmount}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                      {inv.amount}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">
                      {inv.paymentMethod}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center space-s-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          inv.status === 'مسددة'
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                            : inv.status === 'معلقة'
                            ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                            : 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800'
                        }`}
                      >
                        {inv.status === 'مسددة' ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        <span>{inv.status}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <button className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-white">
                        <Eye className="h-4 w-4" />
                      </button>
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

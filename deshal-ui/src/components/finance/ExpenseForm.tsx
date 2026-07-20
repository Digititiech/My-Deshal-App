'use client';

import React, { useState } from 'react';
import {
  Wallet,
  Calendar,
  CreditCard,
  Paperclip,
  CheckCircle2,
  Sparkles,
  Percent,
  X,
  Upload
} from 'lucide-react';

interface ExpenseFormProps {
  onSuccess?: () => void;
  onClose?: () => void;
}

export function ExpenseForm({ onSuccess, onClose }: ExpenseFormProps) {
  const [category, setCategory] = useState('إيجار');
  const [amount, setAmount] = useState<number | ''>('');
  const [expenseDate, setExpenseDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [paymentMethod, setPaymentMethod] = useState<'bank' | 'cash'>('bank');
  const [vatMode, setVatMode] = useState<'inclusive' | 'exclusive'>('inclusive');
  const [fileName, setFileName] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // 5% Oman VAT Calculations
  const numericAmount = typeof amount === 'number' ? amount : 0;
  let netAmount = 0;
  let vatAmount = 0;
  let totalAmount = 0;

  if (vatMode === 'inclusive') {
    // Amount already includes 5% VAT (Net = Amount / 1.05)
    netAmount = numericAmount / 1.05;
    vatAmount = numericAmount - netAmount;
    totalAmount = numericAmount;
  } else {
    // Amount is exclusive of VAT (Total = Amount * 1.05)
    netAmount = numericAmount;
    vatAmount = numericAmount * 0.05;
    totalAmount = numericAmount + vatAmount;
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!numericAmount || numericAmount <= 0) {
      alert('يرجى إدخال مبلغ صحيح للمصروف.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMsg('تم تسجيل المصروف وترحيل القيد المالي بنجاح!');
      if (onSuccess) onSuccess();
    }, 500);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 relative max-w-xl mx-auto shadow-xl dir-rtl">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-5">
        <div className="flex items-center space-s-3">
          <div className="h-9 w-9 rounded-xl bg-deshal-primary-50 dark:bg-deshal-primary-950 border border-deshal-primary-200 dark:border-deshal-primary-800 flex items-center justify-center text-deshal-primary-600 dark:text-deshal-primary-400">
            <Wallet className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              تسجيل مصروف تشغيلي جديد (Log Expense)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              تسجيل المصاريف بسرعة وحساب الضريبة تلقائياً دون تعقيد شجرة الحسابات.
            </p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {successMsg ? (
        <div className="text-center py-8 space-y-4">
          <div className="h-14 w-14 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            {successMsg}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            تم تخصيص المبلغ وفئة المصروف وتحديث لوحة المؤشرات التنفيذية.
          </p>
          <button
            onClick={() => {
              setSuccessMsg(null);
              setAmount('');
              if (onClose) onClose();
            }}
            className="px-5 py-2 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs shadow-md"
          >
            تسجيل مصروف آخر
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-start">
          {/* Expense Category */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              فئة المصروف *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl ps-4 pe-10 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
            >
              <option value="رواتب">رواتب وأجور الموظفين</option>
              <option value="إيجار">إيجارات المكاتب والمساحات</option>
              <option value="تسويق">تسويق وإعلانات</option>
              <option value="قرطاسية">مستلزمات وقرطاسية مكتبية</option>
              <option value="أخرى">مصاريف تشغيلية أخرى</option>
            </select>
          </div>

          {/* Amount & VAT Toggle Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                المبلغ (بالريال العماني ر.ع.) *
              </label>
              <input
                type="number"
                step="0.001"
                min="0"
                required
                placeholder="0.000"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || '')}
                className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl ps-4 pe-4 py-2.5 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:border-deshal-primary-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                طريقة احتساب ضريبة (5% Oman VAT)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setVatMode('inclusive')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition-all ${
                    vatMode === 'inclusive'
                      ? 'bg-deshal-primary-50 dark:bg-deshal-primary-950/60 border-deshal-primary-500 text-deshal-primary-700 dark:text-deshal-primary-300'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                >
                  شاملة للضريبة
                </button>
                <button
                  type="button"
                  onClick={() => setVatMode('exclusive')}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition-all ${
                    vatMode === 'exclusive'
                      ? 'bg-deshal-primary-50 dark:bg-deshal-primary-950/60 border-deshal-primary-500 text-deshal-primary-700 dark:text-deshal-primary-300'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                >
                  يضاف عليها 5%
                </button>
              </div>
            </div>
          </div>

          {/* Dynamic Calculated VAT Breakdown Box */}
          {numericAmount > 0 && (
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1 text-xs font-mono">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>الصافي بدون ضريبة:</span>
                <span>{netAmount.toFixed(3)} ر.ع.</span>
              </div>
              <div className="flex justify-between text-amber-600 dark:text-amber-400 font-semibold">
                <span>ضريبة القيمة المضافة (5%):</span>
                <span>{vatAmount.toFixed(3)} ر.ع.</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-slate-200 dark:border-slate-700 font-extrabold text-slate-900 dark:text-white">
                <span>الإجمالي الفعلي المصروف:</span>
                <span className="text-deshal-primary-600 dark:text-deshal-primary-400">
                  {totalAmount.toFixed(3)} ر.ع.
                </span>
              </div>
            </div>
          )}

          {/* Date & Payment Method */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                تاريخ المصروف
              </label>
              <input
                type="date"
                value={expenseDate}
                onChange={(e) => setExpenseDate(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl ps-4 pe-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                وسيلة الدفع
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'bank', label: 'تحويل بنكي' },
                  { id: 'cash', label: 'نقداً' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as any)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                      paymentMethod === m.id
                        ? 'bg-deshal-primary-50 dark:bg-deshal-primary-950/60 border-deshal-primary-500 text-deshal-primary-700 dark:text-deshal-primary-300'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Attachment Upload Field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              إرفاق الفاتورة أو الإيصال (Attachment)
            </label>
            <label className="flex items-center justify-center space-s-2 p-3 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl cursor-pointer hover:border-deshal-primary-500 transition-colors bg-slate-50 dark:bg-slate-800/40">
              <Upload className="h-4 w-4 text-slate-400" />
              <span className="text-xs text-slate-600 dark:text-slate-300">
                {fileName ? fileName : 'انقر لرفع الفاتورة (PDF أو صورة)'}
              </span>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex justify-end space-s-3">
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold"
              >
                إلغاء
              </button>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center space-s-2 px-6 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs shadow-md shadow-deshal-primary-600/30 transition-all disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4" />
              <span>{isSubmitting ? 'جاري الحفظ...' : 'حفظ المصروف وترحيل القيد'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

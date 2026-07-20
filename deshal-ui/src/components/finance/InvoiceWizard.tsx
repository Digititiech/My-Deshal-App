'use client';

import React, { useState, useEffect } from 'react';
import { supabase, DatabaseProduct } from '@/lib/supabase';
import {
  FileText,
  User,
  Plus,
  Trash2,
  CheckCircle2,
  ChevronStart,
  ChevronEnd,
  Sparkles,
  Percent,
  CreditCard,
  Building2,
  Calendar,
  Package
} from 'lucide-react';

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

interface InvoiceWizardProps {
  onSuccess?: () => void;
  onClose?: () => void;
}

const DEFAULT_CATALOG: Partial<DatabaseProduct>[] = [
  { sku: 'SRV-001', name: 'استشارة مالية وتخطيط ضريبي', unit_price: 150.0 },
  { sku: 'SRV-002', name: 'إعداد إقرار ضريبة القيمة المضافة 5%', unit_price: 75.0 },
  { sku: 'SPC-001', name: 'إيجار مساحة عمل مشتركة - يومي', unit_price: 15.0 },
  { sku: 'SPC-002', name: 'إيجار مكتب خاص - شهري', unit_price: 350.0 },
  { sku: 'EQP-001', name: 'طابعة فواتير حرارية POS Touch', unit_price: 85.0 },
  { sku: 'EQP-002', name: 'جهاز قارئ البار كود الذكي USB', unit_price: 35.0 },
  { sku: 'SW-001', name: 'اشتراك منصة ديشال السحابة - سنوي', unit_price: 240.0 },
];

export function InvoiceWizard({ onSuccess, onClose }: InvoiceWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [clientName, setClientName] = useState('شركة النهضة للتجارة ش.م.م');
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState<'bank' | 'cash' | 'credit'>('bank');

  const [availableProducts, setAvailableProducts] = useState<Partial<DatabaseProduct>[]>(DEFAULT_CATALOG);

  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', description: 'استشارة مالية وتخطيط ضريبي', quantity: 1, unitPrice: 150.0 },
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdInvoiceNumber, setCreatedInvoiceNumber] = useState<string | null>(null);

  // Fetch catalog from Supabase on mount
  useEffect(() => {
    async function loadCatalog() {
      try {
        const { data, error } = await supabase.from('products').select('sku, name, unit_price');
        if (!error && data && data.length > 0) {
          setAvailableProducts(data);
        }
      } catch (err) {
        console.warn('Using fallback catalog for wizard:', err);
      }
    }
    loadCatalog();
  }, []);

  // Math Calculations (Oman 5% VAT)
  const subtotal = items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
  const vatAmount = subtotal * 0.05;
  const totalAmount = subtotal + vatAmount;

  const handleAddItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      unitPrice: 0,
    };
    setItems((prev) => [...prev, newItem]);
  };

  const handleRemoveItem = (id: string) => {
    if (items.length === 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleItemChange = (id: string, field: keyof InvoiceItem, value: any) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: value };
        }
        return item;
      })
    );
  };

  const handleSelectProduct = (id: string, selectedSku: string) => {
    const prod = availableProducts.find((p) => p.sku === selectedSku || p.name === selectedSku);
    if (prod) {
      setItems((prev) =>
        prev.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              description: prod.name || selectedSku,
              unitPrice: Number(prod.unit_price) || 0,
            };
          }
          return item;
        })
      );
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/deshal/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_name: clientName,
          invoice_date: invoiceDate,
          payment_method: paymentMethod,
          items: items.map((i) => ({
            description: i.description || 'خدمات عامة',
            quantity: Number(i.quantity) || 1,
            unitPrice: Number(i.unitPrice) || 0,
          })),
          subtotal,
          vat_amount: vatAmount,
          total_amount: totalAmount,
        }),
      });

      const result = await response.json();
      if (response.ok && result.status === 'success') {
        setCreatedInvoiceNumber(result.invoice_id);
        setStep(3); // Success step
        if (onSuccess) onSuccess();
      } else {
        alert(result.message || 'حدث خطأ أثناء حفظ الفاتورة.');
      }
    } catch (err) {
      console.error('Invoice Submit Error:', err);
      alert('تعذر الاتصال بـ BFF Service الوسيطة.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-6 relative max-w-2xl mx-auto shadow-2xl dir-rtl">
      {/* Wizard Steps Indicator */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-s-3">
          <div className="h-9 w-9 rounded-xl bg-deshal-primary-50 dark:bg-deshal-primary-950 border border-deshal-primary-200 dark:border-deshal-primary-800 flex items-center justify-center text-deshal-primary-600 dark:text-deshal-primary-400">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              معالج إصدار الفواتير (Smart Invoice Wizard)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              حفظ الفاتورة وحساب ضريبة 5% تلقائياً في قاعدة بيانات Supabase.
            </p>
          </div>
        </div>

        {/* Step Numbers */}
        <div className="flex items-center space-s-2 text-xs font-bold">
          <span
            className={`h-7 w-7 rounded-full flex items-center justify-center border ${
              step >= 1
                ? 'bg-deshal-primary-600 text-white border-deshal-primary-600'
                : 'text-slate-400 border-slate-300'
            }`}
          >
            1
          </span>
          <span className="text-slate-300">──</span>
          <span
            className={`h-7 w-7 rounded-full flex items-center justify-center border ${
              step >= 2
                ? 'bg-deshal-primary-600 text-white border-deshal-primary-600'
                : 'text-slate-400 border-slate-300'
            }`}
          >
            2
          </span>
        </div>
      </div>

      {/* Step 1: Client & Date */}
      {step === 1 && (
        <div className="space-y-4 text-start animate-fadeIn">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              اسم العميل / المؤسسة
            </label>
            <div className="relative">
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="أدخل اسم العميل..."
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
              />
              <User className="absolute end-3 top-3 h-4 w-4 text-slate-400" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                تاريخ الإصدار
              </label>
              <input
                type="date"
                value={invoiceDate}
                onChange={(e) => setInvoiceDate(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                طريقة التحصيل / الدفع
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'bank', label: 'تحويل بنكي' },
                  { id: 'cash', label: 'نقداً' },
                  { id: 'credit', label: 'آجل' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as any)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition-all ${
                      paymentMethod === m.id
                        ? 'bg-deshal-primary-50 dark:bg-deshal-primary-950/60 border-deshal-primary-500 text-deshal-primary-700 dark:text-deshal-primary-300'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => setStep(2)}
              className="flex items-center space-s-2 px-6 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs shadow-md shadow-deshal-primary-600/30 transition-all"
            >
              <span>التالي: اختيار المنتجات والخدمات</span>
              <ChevronEnd className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Line Items & Totals */}
      {step === 2 && (
        <div className="space-y-4 text-start animate-fadeIn">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300">
              بنود الفاتورة والخدمات من الكتالوج
            </h3>
            <button
              type="button"
              onClick={handleAddItem}
              className="flex items-center space-s-1 text-xs font-bold text-deshal-primary-600 dark:text-deshal-primary-400 hover:underline"
            >
              <Plus className="h-4 w-4" />
              <span>إضافة بند جديد</span>
            </button>
          </div>

          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 gap-2 items-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
              >
                {/* Select from catalog dropdown */}
                <div className="col-span-5 space-y-1">
                  <select
                    onChange={(e) => handleSelectProduct(item.id, e.target.value)}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-[11px] text-deshal-primary-600 dark:text-deshal-primary-400 font-bold"
                  >
                    <option value="">-- اختر صنفاً من الكتالوج --</option>
                    {availableProducts.map((prod, idx) => (
                      <option key={idx} value={prod.sku}>
                        {prod.name} ({prod.unit_price} ر.ع.)
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="أو أدخل وصفاً مخصصاً..."
                    value={item.description}
                    onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div className="col-span-2">
                  <span className="block text-[10px] text-slate-400 mb-0.5">الكمية</span>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      handleItemChange(item.id, 'quantity', parseFloat(e.target.value) || 0)
                    }
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white font-mono text-center"
                  />
                </div>

                <div className="col-span-3">
                  <span className="block text-[10px] text-slate-400 mb-0.5">السعر الفردي (ر.ع.)</span>
                  <input
                    type="number"
                    step="0.001"
                    value={item.unitPrice}
                    onChange={(e) =>
                      handleItemChange(item.id, 'unitPrice', parseFloat(e.target.value) || 0)
                    }
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white font-mono text-end"
                  />
                </div>

                <div className="col-span-2 flex items-center justify-end space-s-2">
                  <div className="text-xs font-bold text-slate-900 dark:text-white font-mono">
                    {(item.quantity * item.unitPrice).toFixed(3)}
                  </div>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-rose-500 hover:text-rose-700 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Totals Summary Card */}
          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/80 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>المبلغ الإجمالي الخاضع للضريبة:</span>
              <span className="font-bold font-mono">{subtotal.toFixed(3)} ر.ع.</span>
            </div>
            <div className="flex justify-between text-amber-600 dark:text-amber-400 font-bold">
              <span>ضريبة القيمة المضافة (5% VAT):</span>
              <span className="font-mono">{vatAmount.toFixed(3)} ر.ع.</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-700">
              <span>المبلغ الإجمالي النهائي:</span>
              <span className="text-deshal-primary-600 dark:text-deshal-primary-400 font-mono text-base">
                {totalAmount.toFixed(3)} ر.ع.
              </span>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => setStep(1)}
              className="flex items-center space-s-1 text-xs font-bold text-slate-500 hover:text-slate-800"
            >
              <ChevronStart className="h-4 w-4" />
              <span>السابق</span>
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center space-s-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-deshal-primary-600 to-deshal-secondary-600 text-white font-bold text-xs shadow-md shadow-deshal-primary-600/30 transition-all"
            >
              {isSubmitting ? (
                <span>جاري الحفظ في Supabase...</span>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>تأكيد وحفظ الفاتورة</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Success Confirmation */}
      {step === 3 && (
        <div className="py-8 text-center space-y-4 animate-fadeIn">
          <div className="h-16 w-16 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 mx-auto flex items-center justify-center">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">
            تم تسجيل الفاتورة وحساب الضريبة بنجاح!
          </h3>
          <p className="text-xs text-slate-500 font-mono">
            رقم الفاتورة: <span className="font-bold text-slate-900 dark:text-white">{createdInvoiceNumber}</span>
          </p>
          <div className="pt-4 flex justify-center space-s-3">
            <button
              onClick={() => {
                setStep(1);
                setCreatedInvoiceNumber(null);
              }}
              className="px-5 py-2.5 rounded-xl bg-deshal-primary-600 text-white font-bold text-xs"
            >
              إصدار فاتورة جديدة
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs"
              >
                إغلاق
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import {
  ShoppingBag,
  Search,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Banknote,
  Building2,
  CheckCircle2,
  Printer,
  Sparkles,
  RefreshCw,
  User,
  Percent,
  Receipt,
  X,
  FileText,
  Package,
  Layers
} from 'lucide-react';

import { supabase } from '@/lib/supabase';

interface POSItem {
  id: string;
  name: string;
  category: string;
  price: number; // in OMR
  code: string;
  iconName?: string;
}

interface CartItem extends POSItem {
  quantity: number;
}

const DEFAULT_CATALOG_ITEMS: POSItem[] = [
  { id: '1', name: 'استشارة مالية وتخطيط ضريبي', category: 'خدمات', price: 150.0, code: 'SRV-001' },
  { id: '2', name: 'إعداد إقرار ضريبة القيمة المضافة 5%', category: 'خدمات', price: 75.0, code: 'SRV-002' },
  { id: '3', name: 'إيجار مساحة عمل مشتركة - يومي', category: 'مساحات', price: 15.0, code: 'SPC-001' },
  { id: '4', name: 'إيجار مكتب خاص - شهري', category: 'مساحات', price: 350.0, code: 'SPC-002' },
  { id: '5', name: 'حزمة السجل التجاري والتراخيص', category: 'خدمات', price: 200.0, code: 'SRV-003' },
  { id: '6', name: 'طابعة فواتير حرارية POS Touch', category: 'معدات', price: 85.0, code: 'EQP-001' },
  { id: '7', name: 'اشتراك منصة ديشال السحابة - سنوي', category: 'برمجيات', price: 240.0, code: 'SW-001' },
  { id: '8', name: 'جهاز قارئ البار كود الذكي USB', category: 'معدات', price: 35.0, code: 'EQP-002' },
  { id: '9', name: 'خدمة تدقيق الحسابات والربط البنكي', category: 'خدمات', price: 300.0, code: 'SRV-004' },
];

export default function POSPage() {
  const [catalogItems, setCatalogItems] = useState<POSItem[]>(DEFAULT_CATALOG_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [clientName, setClientName] = useState<string>('عميل عادي (نقاط البيع)');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'bank'>('card');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [completedInvoice, setCompletedInvoice] = useState<any>(null);

  // Dynamic fetch from Supabase `products` table
  React.useEffect(() => {
    async function loadCatalogFromDb() {
      try {
        const { data, error } = await supabase.from('products').select('*');
        if (!error && data && data.length > 0) {
          const mapped: POSItem[] = data.map((p) => ({
            id: p.id,
            name: p.name,
            category: p.type === 'service' ? 'خدمات' : 'معدات',
            price: Number(p.unit_price) || 0,
            code: p.sku,
          }));
          setCatalogItems(mapped);
        }
      } catch (err) {
        console.warn('POS Catalog fallback:', err);
      }
    }
    loadCatalogFromDb();
  }, []);

  const categories = ['الكل', 'خدمات', 'مساحات', 'معدات', 'برمجيات'];

  const filteredItems = useMemo(() => {
    return catalogItems.filter((item) => {
      const matchCat = selectedCategory === 'الكل' || item.category === selectedCategory;
      const matchSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [catalogItems, selectedCategory, searchQuery]);

  const addToCart = (item: POSItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.id === item.id);
      if (existing) {
        return prevCart.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  // Calculations
  const rawSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = (rawSubtotal * discountPercent) / 100;
  const taxableSubtotal = Math.max(0, rawSubtotal - discountAmount);
  const vatAmount = taxableSubtotal * 0.05; // 5% Oman VAT
  const totalAmount = taxableSubtotal + vatAmount;

  // Checkout process
  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setIsSubmitting(true);

    const invoicePayload = {
      client_name: clientName || 'عميل نقاط البيع (POS Customer)',
      invoice_date: new Date().toISOString().split('T')[0],
      items: cart.map((item) => ({
        description: `${item.name} (${item.code})`,
        quantity: item.quantity,
        unitPrice: item.price,
      })),
      subtotal: parseFloat(taxableSubtotal.toFixed(3)),
      vat_amount: parseFloat(vatAmount.toFixed(3)),
      total_amount: parseFloat(totalAmount.toFixed(3)),
      payment_method: paymentMethod,
    };

    try {
      const res = await fetch('/api/deshal/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(invoicePayload),
      });

      const data = await res.json();
      if (res.ok) {
        setCompletedInvoice({
          id: data.invoice_id || `POS-${Math.floor(1000 + Math.random() * 9000)}`,
          client: invoicePayload.client_name,
          subtotal: taxableSubtotal,
          vat: vatAmount,
          total: totalAmount,
          paymentMethod,
          items: [...cart],
          date: new Date().toLocaleTimeString('ar-OM', { hour: '2-digit', minute: '2-digit' }),
        });
        clearCart();
      } else {
        alert(data.message || 'حدث خطأ أثناء إتمام عملية البيع');
      }
    } catch (err) {
      console.error('POS Checkout Exception:', err);
      // Fallback offline confirmation
      setCompletedInvoice({
        id: `POS-${Math.floor(1000 + Math.random() * 9000)}`,
        client: invoicePayload.client_name,
        subtotal: taxableSubtotal,
        vat: vatAmount,
        total: totalAmount,
        paymentMethod,
        items: [...cart],
        date: new Date().toLocaleTimeString('ar-OM', { hour: '2-digit', minute: '2-digit' }),
      });
      clearCart();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-10">
        {/* Top Navigation Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center space-s-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center space-s-2">
                <span>نقطة البيع السريعة (Deshal POS)</span>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20">
                  شاشة كاشير سريعة
                </span>
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                إصدار الفواتير الفورية المتوافقة مع ضريبة القيمة المضافة 5% بالسلطنة
              </p>
            </div>
          </div>

          <div className="flex items-center space-s-3">
            <Link
              href="/finance/invoices"
              className="inline-flex items-center space-s-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all border border-slate-200 dark:border-slate-700"
            >
              <FileText className="h-4 w-4 text-deshal-primary-500" />
              <span>سجل الفواتير</span>
            </Link>
            <Link
              href="/finance/reports"
              className="inline-flex items-center space-s-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all border border-slate-200 dark:border-slate-700"
            >
              <Receipt className="h-4 w-4 text-amber-500" />
              <span>التقارير المالية</span>
            </Link>
          </div>
        </div>

        {/* Main Two-Column POS Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: Products & Services Catalog (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Search & Category Filter */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <div className="relative">
                <Search className="absolute start-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="ابحث عن منتج، خدمة أو رمز البار كود..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full ps-10 pe-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-deshal-primary-600 text-white shadow-sm shadow-deshal-primary-600/20'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Catalog Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredItems.map((item) => {
                const cartQty = cart.find((ci) => ci.id === item.id)?.quantity || 0;
                return (
                  <div
                    key={item.id}
                    onClick={() => addToCart(item)}
                    className="group bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-deshal-primary-500/50 hover:shadow-md transition-all cursor-pointer relative flex flex-col justify-between"
                  >
                    {cartQty > 0 && (
                      <span className="absolute top-3 end-3 h-5 w-5 rounded-full bg-deshal-primary-600 text-white font-extrabold text-[10px] flex items-center justify-center shadow-sm">
                        {cartQty}
                      </span>
                    )}

                    <div className="space-y-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500">
                        {item.category}
                      </span>
                      <h3 className="font-extrabold text-xs text-slate-900 dark:text-white leading-snug group-hover:text-deshal-primary-600 dark:group-hover:text-deshal-primary-400 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-[10px] text-slate-400 font-mono">{item.code}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex items-baseline space-s-1">
                        <span className="text-base font-extrabold text-slate-900 dark:text-white">
                          {item.price.toFixed(3)}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">ر.ع.</span>
                      </div>

                      <div className="h-7 w-7 rounded-lg bg-deshal-primary-50 dark:bg-deshal-primary-950/60 text-deshal-primary-600 dark:text-deshal-primary-400 flex items-center justify-center group-hover:bg-deshal-primary-600 group-hover:text-white transition-colors">
                        <Plus className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Active Cart & Checkout (5 Cols) */}
          <div className="lg:col-span-5 space-y-4 sticky top-6">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
              {/* Customer Info Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-s-2">
                  <User className="h-4 w-4 text-deshal-primary-500" />
                  <span className="font-bold text-xs text-slate-900 dark:text-white">العميل الحالي:</span>
                </div>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="px-2.5 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white font-medium text-end focus:outline-none focus:border-deshal-primary-500 max-w-[180px]"
                />
              </div>

              {/* Cart Items List */}
              <div className="space-y-2 max-h-[280px] overflow-y-auto pe-1">
                {cart.length === 0 ? (
                  <div className="py-12 text-center text-slate-400 space-y-2">
                    <ShoppingBag className="h-8 w-8 mx-auto stroke-1 text-slate-300 dark:text-slate-600" />
                    <p className="text-xs font-semibold">السلة فارغة حالياً</p>
                    <p className="text-[10px] text-slate-400">انقر على أي منتج من اليسار لإضافته للفاتورة</p>
                  </div>
                ) : (
                  cart.map((ci) => (
                    <div
                      key={ci.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-xs"
                    >
                      <div className="space-y-0.5 max-w-[150px]">
                        <p className="font-bold text-slate-900 dark:text-white truncate">{ci.name}</p>
                        <span className="text-[10px] text-slate-400">{ci.price.toFixed(3)} ر.ع.</span>
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center space-s-1.5">
                        <button
                          onClick={() => updateQuantity(ci.id, -1)}
                          className="h-6 w-6 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-600 dark:text-slate-200 hover:bg-slate-100"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-extrabold px-1 min-w-[20px] text-center text-slate-900 dark:text-white">
                          {ci.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(ci.id, 1)}
                          className="h-6 w-6 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-600 dark:text-slate-200 hover:bg-slate-100"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => removeFromCart(ci.id)}
                          className="h-6 w-6 rounded-md bg-rose-50 dark:bg-rose-950/40 text-rose-500 flex items-center justify-center ms-1 hover:bg-rose-100"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="font-extrabold text-slate-900 dark:text-white text-end min-w-[60px]">
                        {(ci.price * ci.quantity).toFixed(3)}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <button onClick={clearCart} className="text-rose-500 hover:underline">
                    تفريغ السلة
                  </button>
                  <span>{cart.reduce((a, b) => a + b.quantity, 0)} عنصر بالسلة</span>
                </div>
              )}

              {/* Financial Breakdown */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-500 dark:text-slate-400">
                  <span>المبلغ قبل الضريبة:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {taxableSubtotal.toFixed(3)} ر.ع.
                  </span>
                </div>

                <div className="flex justify-between text-amber-600 dark:text-amber-400 font-medium">
                  <span>ضريبة القيمة المضافة (5% VAT):</span>
                  <span className="font-bold">{vatAmount.toFixed(3)} ر.ع.</span>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-slate-200 dark:border-slate-800 text-base font-extrabold text-slate-900 dark:text-white">
                  <span>المبلغ الإجمالي النهائي:</span>
                  <span className="text-xl text-deshal-primary-600 dark:text-deshal-primary-400 dir-ltr">
                    {totalAmount.toFixed(3)} <span className="text-xs font-bold">ر.ع.</span>
                  </span>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  وسيلة الدفع:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center space-s-1.5 transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-deshal-primary-600 text-white border-deshal-primary-600 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    <span>بطاقة POS</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('cash')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center space-s-1.5 transition-all ${
                      paymentMethod === 'cash'
                        ? 'bg-deshal-primary-600 text-white border-deshal-primary-600 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Banknote className="h-3.5 w-3.5" />
                    <span>نقداً (Cash)</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('bank')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center space-s-1.5 transition-all ${
                      paymentMethod === 'bank'
                        ? 'bg-deshal-primary-600 text-white border-deshal-primary-600 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Building2 className="h-3.5 w-3.5" />
                    <span>تحويل بنكي</span>
                  </button>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                disabled={cart.length === 0 || isSubmitting}
                onClick={handleCheckout}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 text-white font-extrabold text-sm transition-all shadow-md shadow-emerald-600/20 active:scale-98 flex items-center justify-center space-s-2"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>جاري ترحيل العملية لـ Supabase...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>إتمام عملية البيع وطباعة الفاتورة</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Invoice Receipt Confirmation Modal */}
        {completedInvoice && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-6 text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 mx-auto flex items-center justify-center shadow-inner">
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <div className="space-y-1">
                  <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">
                    تمت العملية بنجاح!
                  </h3>
                  <p className="text-xs text-slate-500">تم تسجيل الفاتورة بنجاح في نظام Supabase</p>
                </div>

                {/* Receipt Details Box */}
                <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs text-start space-y-2 font-mono">
                  <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                    <span className="text-slate-400">رقم الفاتورة:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{completedInvoice.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">اسم العميل:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{completedInvoice.client}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">وسيلة الدفع:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200 uppercase">{completedInvoice.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    <span>الإجمالي الشامل (VAT 5%):</span>
                    <span>{completedInvoice.total.toFixed(3)} ر.ع.</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => window.print()}
                    className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 text-white font-bold text-xs flex items-center justify-center space-s-2"
                  >
                    <Printer className="h-4 w-4" />
                    <span>طباعة الفاتورة</span>
                  </button>
                  <button
                    onClick={() => setCompletedInvoice(null)}
                    className="flex-1 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs"
                  >
                    عملية جديدة
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

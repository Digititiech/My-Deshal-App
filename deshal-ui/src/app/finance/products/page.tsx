'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { supabase, DatabaseProduct } from '@/lib/supabase';
import {
  Package,
  Plus,
  Search,
  Filter,
  Percent,
  CheckCircle2,
  AlertCircle,
  Tag,
  Layers,
  Edit2,
  Trash2,
  RefreshCw,
  Box,
  Wrench,
  X,
  FileSpreadsheet
} from 'lucide-react';

const INITIAL_PRODUCTS: DatabaseProduct[] = [
  {
    id: '1',
    sku: 'SRV-001',
    name: 'استشارة مالية وتخطيط ضريبي',
    type: 'service',
    unit_price: 150.0,
    is_taxable: true,
    tax_rate: 5.0,
    stock_quantity: 0,
    income_account: '4100 - إيرادات الاستشارات المالية',
    tenant_id: 'default',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    sku: 'SRV-002',
    name: 'إعداد إقرار ضريبة القيمة المضافة 5%',
    type: 'service',
    unit_price: 75.0,
    is_taxable: true,
    tax_rate: 5.0,
    stock_quantity: 0,
    income_account: '4100 - إيرادات خدمات الضرائب',
    tenant_id: 'default',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    sku: 'SPC-001',
    name: 'إيجار مساحة عمل مشتركة - يومي',
    type: 'service',
    unit_price: 15.0,
    is_taxable: true,
    tax_rate: 5.0,
    stock_quantity: 0,
    income_account: '4200 - إيرادات إيجار المساحات',
    tenant_id: 'default',
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    sku: 'EQP-001',
    name: 'طابعة فواتير حرارية POS Touch',
    type: 'goods',
    unit_price: 85.0,
    is_taxable: true,
    tax_rate: 5.0,
    stock_quantity: 25,
    income_account: '4300 - إيرادات مبيعات الأجهزة',
    tenant_id: 'default',
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    sku: 'EQP-002',
    name: 'جهاز قارئ البار كود الذكي USB',
    type: 'goods',
    unit_price: 35.0,
    is_taxable: true,
    tax_rate: 5.0,
    stock_quantity: 40,
    income_account: '4300 - إيرادات مبيعات الأجهزة',
    tenant_id: 'default',
    created_at: new Date().toISOString(),
  },
  {
    id: '6',
    sku: 'SW-001',
    name: 'اشتراك منصة ديشال السحابة - سنوي',
    type: 'service',
    unit_price: 240.0,
    is_taxable: true,
    tax_rate: 5.0,
    stock_quantity: 0,
    income_account: '4400 - اشتراكات البرمجيات',
    tenant_id: 'default',
    created_at: new Date().toISOString(),
  },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<DatabaseProduct[]>(INITIAL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'goods' | 'service'>('all');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<DatabaseProduct | null>(null);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    sku: '',
    name: '',
    type: 'service' as 'goods' | 'service',
    unit_price: 0,
    is_taxable: true,
    stock_quantity: 0,
    income_account: '4100 - إيرادات الخدمات والمبيعات',
  });

  // Fetch from Supabase
  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      try {
        const { data, error } = await supabase.from('products').select('*');
        if (!error && data && data.length > 0) {
          setProducts(data as DatabaseProduct[]);
        }
      } catch (err) {
        console.warn('Using fallback products array:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchType = typeFilter === 'all' || p.type === typeFilter;
      const matchSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchQuery.toLowerCase());
      return matchType && matchSearch;
    });
  }, [products, typeFilter, searchQuery]);

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormData({
      sku: `PROD-${Math.floor(1000 + Math.random() * 9000)}`,
      name: '',
      type: 'service',
      unit_price: 50.0,
      is_taxable: true,
      stock_quantity: 10,
      income_account: '4100 - إيرادات المبيعات والخدمات',
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (product: DatabaseProduct) => {
    setEditingProduct(product);
    setFormData({
      sku: product.sku,
      name: product.name,
      type: product.type,
      unit_price: product.unit_price,
      is_taxable: product.is_taxable,
      stock_quantity: product.stock_quantity || 0,
      income_account: product.income_account || '4100 - إيرادات المبيعات والخدمات',
    });
    setShowModal(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.sku) return;

    const newProduct: DatabaseProduct = {
      id: editingProduct ? editingProduct.id : `PROD-${Date.now()}`,
      sku: formData.sku,
      name: formData.name,
      type: formData.type,
      unit_price: Number(formData.unit_price),
      is_taxable: formData.is_taxable,
      tax_rate: formData.is_taxable ? 5.0 : 0.0,
      stock_quantity: formData.type === 'goods' ? Number(formData.stock_quantity) : 0,
      income_account: formData.income_account,
      tenant_id: 'default',
      created_at: new Date().toISOString(),
    };

    try {
      if (editingProduct) {
        await supabase.from('products').update(newProduct).eq('id', editingProduct.id);
        setProducts((prev) => prev.map((p) => (p.id === editingProduct.id ? newProduct : p)));
      } else {
        await supabase.from('products').insert([newProduct]);
        setProducts((prev) => [newProduct, ...prev]);
      }
    } catch (err) {
      console.warn('Local state fallback:', err);
      if (editingProduct) {
        setProducts((prev) => prev.map((p) => (p.id === editingProduct.id ? newProduct : p)));
      } else {
        setProducts((prev) => [newProduct, ...prev]);
      }
    } finally {
      setShowModal(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('هل أنت تأكد من إزالة هذا الصنف من الكتالوج؟')) return;
    try {
      await supabase.from('products').delete().eq('id', id);
    } catch (err) {
      console.warn('Local state delete:', err);
    }
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center space-s-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-deshal-primary-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-deshal-primary-500/20">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                إدارة الكتالوج والمنتجات والخدمات (Products & Services)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                تعريف المنتجات والخدمات، تحديث الأسعار، وتحديد النسبة الضريبية (5% VAT)
              </p>
            </div>
          </div>

          <div className="flex items-center space-s-3">
            <button
              onClick={handleOpenAddModal}
              className="inline-flex items-center space-s-2 px-4 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs transition-all shadow-md shadow-deshal-primary-600/20 active:scale-95"
            >
              <Plus className="h-4 w-4" />
              <span>إضافة منتج أو خدمة جديدة</span>
            </button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500">إجمالي الأصناف المسجلة</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              {products.length} صنف
            </div>
            <span className="text-[11px] text-deshal-primary-600 font-bold mt-2 inline-block">
              {products.filter((p) => p.type === 'service').length} خدمة | {products.filter((p) => p.type === 'goods').length} منتج مادي
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500">الأصناف الخاضعة للضريبة (5% VAT)</span>
            <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">
              {products.filter((p) => p.is_taxable).length} صنف
            </div>
            <span className="text-[11px] text-slate-400 mt-2 inline-block">متوافق مع جهاز الضرائب العماني</span>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500">إجمالي وحدات المخزون المادي</span>
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
              {products.reduce((acc, p) => acc + (p.stock_quantity || 0), 0)} قطعة
            </div>
            <span className="text-[11px] text-emerald-600 font-bold mt-2 inline-block">متابعة آلية للمستودعات</span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute start-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="ابحث برمز الصنف SKU أو الاسم..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full ps-10 pe-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
            />
          </div>

          {/* Type Filter Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                typeFilter === 'all'
                  ? 'bg-deshal-primary-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              عرض الكل
            </button>
            <button
              onClick={() => setTypeFilter('service')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                typeFilter === 'service'
                  ? 'bg-deshal-primary-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              الخدمات فقط
            </button>
            <button
              onClick={() => setTypeFilter('goods')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                typeFilter === 'goods'
                  ? 'bg-deshal-primary-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              المنتجات والمعدات
            </button>
          </div>
        </div>

        {/* Catalog Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-end text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                  <th className="py-3 px-4 text-start">رمز الصنف (SKU) / الاسم</th>
                  <th className="py-3 px-4 text-start">النوع</th>
                  <th className="py-3 px-4">السعر الفردي</th>
                  <th className="py-3 px-4">حالة الضريبة (5%)</th>
                  <th className="py-3 px-4">المخزون المتوفر</th>
                  <th className="py-3 px-4 text-start">حساب الإيرادات</th>
                  <th className="py-3 px-4 text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-4 text-start font-bold text-slate-900 dark:text-white">
                      <div>{p.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{p.sku}</div>
                    </td>
                    <td className="py-3.5 px-4 text-start">
                      <span className={`inline-flex items-center space-s-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        p.type === 'service'
                          ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                          : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {p.type === 'service' ? <Wrench className="h-3 w-3" /> : <Box className="h-3 w-3" />}
                        <span>{p.type === 'service' ? 'خدمة' : 'منتج مادي'}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-slate-900 dark:text-white dir-ltr text-end">
                      {Number(p.unit_price).toFixed(3)} <span className="text-[10px] text-slate-400">ر.ع.</span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        {p.is_taxable ? 'خاضع 5% VAT' : 'معفى'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold">
                      {p.type === 'goods' ? (
                        <span className="text-emerald-600 dark:text-emerald-400">{p.stock_quantity} قطعة</span>
                      ) : (
                        <span className="text-slate-400 font-normal">غير محدود</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-start text-slate-500 text-[11px]">
                      {p.income_account || '4100 - المبيادات والخدمات'}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center space-s-2">
                        <button
                          onClick={() => handleOpenEditModal(p)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-deshal-primary-600 hover:bg-deshal-primary-50 dark:hover:bg-deshal-primary-950/40"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add/Edit Product Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {editingProduct ? 'تعديل بيانات المنتج / الخدمة' : 'إضافة منتج أو خدمة جديدة'}
                </h3>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="p-6 space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    اسم المنتج أو الخدمة (بالعربية)
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="مثال: استشارة مالية، أو طابعة حرارية"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      رمز الصنف (SKU)
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      نوع الصنف
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value as 'goods' | 'service' })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                    >
                      <option value="service">خدمة (Service)</option>
                      <option value="goods">منتج مادي (Physical Goods)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      السعر الفردي (ر.ع.)
                    </label>
                    <input
                      type="number"
                      step="0.001"
                      required
                      value={formData.unit_price}
                      onChange={(e) => setFormData({ ...formData, unit_price: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                    />
                  </div>

                  {formData.type === 'goods' && (
                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        كمية المخزون
                      </label>
                      <input
                        type="number"
                        value={formData.stock_quantity}
                        onChange={(e) => setFormData({ ...formData, stock_quantity: Number(e.target.value) })}
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                      />
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="font-bold text-slate-700 dark:text-slate-300">خاضع لضريبة القيمة المضافة (5% Oman VAT)</span>
                  <input
                    type="checkbox"
                    checked={formData.is_taxable}
                    onChange={(e) => setFormData({ ...formData, is_taxable: e.target.checked })}
                    className="h-4 w-4 text-deshal-primary-600 rounded"
                  />
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs"
                  >
                    حفظ التغييرات
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs"
                  >
                    إلغاء
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

'use client';

import React, { useState } from 'react';
import { Building2, User, Phone, Mail, FileText, X, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { ClientRecord } from './ClientTable';
import { supabase } from '@/lib/supabase';

interface AddClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddClient: (newClient: ClientRecord) => void;
}

export function AddClientModal({ isOpen, onClose, onAddClient }: AddClientModalProps) {
  const [companyName, setCompanyName] = useState('');
  const [crNumber, setCrNumber] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('+968 ');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'عميل نشط' | 'محتمل (Lead)'>('محتمل (Lead)');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!companyName || !contactPerson) {
      setErrorMsg('يرجى تعبئة اسم الشركة ومسؤول التواصل على الأقل.');
      return;
    }

    setIsSubmitting(true);

    const dbStatus = status === 'عميل نشط' ? 'active' : 'lead';

    try {
      // 1. Insert row into Supabase Live Database
      const { data, error } = await supabase
        .from('clients')
        .insert([
          {
            company_name: companyName,
            cr_number: crNumber.trim() || undefined,
            contact_person: contactPerson,
            phone: phone.trim(),
            email: email.trim() || 'info@company.om',
            status: dbStatus,
          },
        ])
        .select();

      if (error) {
        console.warn('Supabase Live Insert Note:', error.message);
        // Fallback local creation if connection keys are uninitialized
      }

      const insertedRow = data && data[0];

      const newClient: ClientRecord = {
        id: insertedRow?.id || `CLI-${Math.floor(1000 + Math.random() * 9000)}`,
        companyName,
        crNumber: crNumber.trim() || undefined,
        contactPerson,
        phone: phone.trim(),
        email: email.trim() || 'info@company.om',
        status,
      };

      onAddClient(newClient);
      onClose();

      // Reset form
      setCompanyName('');
      setCrNumber('');
      setContactPerson('');
      setPhone('+968 ');
      setEmail('');
    } catch (err: any) {
      console.error('Supabase Client Onboarding Error:', err);
      setErrorMsg('حدث خطأ غير متوقع أثناء الاتصال بقاعدة البيانات السحابية.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn dir-rtl">
      <div className="glass-panel rounded-2xl w-full max-w-lg overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl bg-white dark:bg-slate-900">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
          <div className="flex items-center space-s-3">
            <div className="h-9 w-9 rounded-xl bg-deshal-primary-50 dark:bg-deshal-primary-950 border border-deshal-primary-200 dark:border-deshal-primary-800 flex items-center justify-center text-deshal-primary-600 dark:text-deshal-primary-400">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                إضافة عميل جديد (Supabase Sync)
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                تسجيل العميل وحفظه سحابياً في جدول PostgreSQL مع تفعيل RLS.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs flex items-center space-s-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-start">
          {/* Company Name */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              اسم الشركة / المؤسسة *
            </label>
            <div className="relative">
              <Building2 className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                required
                placeholder="مثال: شركة الرؤية المستقبلية ش.م.م"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl ps-10 pe-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
              />
            </div>
          </div>

          {/* CR Number */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              رقم السجل التجاري (CR Number - اختياري)
            </label>
            <div className="relative">
              <FileText className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="مثال: 1098425"
                value={crNumber}
                onChange={(e) => setCrNumber(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl ps-10 pe-4 py-2.5 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:border-deshal-primary-500"
              />
            </div>
          </div>

          {/* Contact Person */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              اسم مسؤول التواصل *
            </label>
            <div className="relative">
              <User className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                required
                placeholder="مثال: الفاضل/ سعيد المعمري"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl ps-10 pe-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
              />
            </div>
          </div>

          {/* Phone & Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                رقم الهاتف (عمان)
              </label>
              <div className="relative">
                <Phone className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="+968 9123 4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl ps-10 pe-4 py-2.5 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:border-deshal-primary-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                البريد الإلكتروني
              </label>
              <div className="relative">
                <Mail className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  placeholder="contact@company.om"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl ps-10 pe-4 py-2.5 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:border-deshal-primary-500"
                />
              </div>
            </div>
          </div>

          {/* Client Initial Status */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              تصنيف العميل المبدئي
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'عميل محتمل (Lead)', val: 'محتمل (Lead)' },
                { label: 'عميل نشط (Active)', val: 'عميل نشط' },
              ].map((st) => (
                <button
                  key={st.val}
                  type="button"
                  onClick={() => setStatus(st.val as any)}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    status === st.val
                      ? 'bg-deshal-primary-50 dark:bg-deshal-primary-950/60 border-deshal-primary-500 text-deshal-primary-700 dark:text-deshal-primary-300'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-s-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center space-s-2 px-5 py-2 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white text-xs font-bold shadow-md shadow-deshal-primary-600/30 transition-all disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4" />
              <span>{isSubmitting ? 'جاري الحفظ في Supabase...' : 'حفظ العميل سحابياً'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Building2, Plus, Layers, MapPin, Key, DollarSign, CheckCircle2, Clock } from 'lucide-react';

export default function SpacesPage() {
  const spacesList = [
    {
      id: 'SPC-101',
      name: 'مكتب رقم 402 - برج الموج المسقطي',
      location: 'الموج مسقط، الشاطئ',
      area: '145 م²',
      tenant: 'شركة النهضة للتجارة',
      rent: '850.000 ر.ع. / شهرياً',
      status: 'مؤجر',
      expiry: '2027-03-15',
    },
    {
      id: 'SPC-102',
      name: 'مخزن رقم 12 - المنطقة اللوجستية بصحار',
      location: 'ميناء صحار والمنطقة حرة',
      area: '500 م²',
      tenant: 'صحار للخدمات اللوجستية',
      rent: '1,400.000 ر.ع. / شهرياً',
      status: 'مؤجر',
      expiry: '2026-11-30',
    },
    {
      id: 'SPC-103',
      name: 'مساحة عمل مشتركة B3 - الخوير',
      location: 'شارع المعارض، الخوير',
      area: '60 م²',
      tenant: 'شاغر',
      rent: '350.000 ر.ع. / شهرياً',
      status: 'شاغر',
      expiry: '-',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center space-s-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md shadow-orange-500/20">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                إدارة المساحات والعقارات (Deshal Spaces)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                إدارة العقارات، المكاتب، المستودعات، وعقود الإيجار المسجلة بالسلطنة
              </p>
            </div>
          </div>

          <button className="inline-flex items-center space-s-2 px-4 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs transition-all shadow-md shadow-deshal-primary-600/20">
            <Plus className="h-4 w-4" />
            <span>إضافة مساحة جديدة</span>
          </button>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500">إجمالي المساحات</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">12 مساحة</div>
            <span className="text-[11px] text-emerald-600 font-semibold mt-2 inline-block">نسبة الإشغال 91%</span>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500">الإيراد الشهري للعقارات</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">6,850.000 ر.ع.</div>
            <span className="text-[11px] text-slate-400 mt-2 inline-block">تحصيل مباشر عبر البنوك</span>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500">العقود المنتهية قريباً</span>
            <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">2 عقد</div>
            <span className="text-[11px] text-amber-600 font-semibold mt-2 inline-block">تحتاج للتجديد هذا الشهر</span>
          </div>
        </div>

        {/* Spaces List */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h2 className="font-extrabold text-lg text-slate-900 dark:text-white">قائمة العقارات والمساحات</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-end text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                  <th className="py-3 px-4 text-start">اسم المساحة / الكود</th>
                  <th className="py-3 px-4 text-start">الموقع</th>
                  <th className="py-3 px-4">المساحة</th>
                  <th className="py-3 px-4 text-start">المستأجر الحالي</th>
                  <th className="py-3 px-4">الإيجار الشهري</th>
                  <th className="py-3 px-4">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {spacesList.map((space) => (
                  <tr key={space.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-4 text-start font-bold text-slate-900 dark:text-white">
                      <div>{space.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{space.id}</div>
                    </td>
                    <td className="py-3.5 px-4 text-start text-slate-600 dark:text-slate-300">
                      {space.location}
                    </td>
                    <td className="py-3.5 px-4 text-slate-900 dark:text-white font-semibold">{space.area}</td>
                    <td className="py-3.5 px-4 text-start font-medium">{space.tenant}</td>
                    <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400 dir-ltr text-end">{space.rent}</td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        space.status === 'مؤجر'
                          ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                      }`}>
                        {space.status}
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

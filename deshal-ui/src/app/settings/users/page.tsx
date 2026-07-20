'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { supabase } from '@/lib/supabase';
import {
  Users,
  UserPlus,
  ShieldCheck,
  Power,
  Search,
  CheckCircle2,
  XCircle,
  Trash2,
  Mail,
  User,
  Shield,
  ChevronLeft,
  X,
  RefreshCw
} from 'lucide-react';

interface UserRecord {
  id: string;
  fullName: string;
  email: string;
  role: 'owner' | 'accountant' | 'sales' | 'viewer';
  status: 'active' | 'invited' | 'disabled';
  lastActive: string;
}

export default function UsersManagementPage() {
  const [users, setUsers] = useState<UserRecord[]>([
    {
      id: '1',
      fullName: 'أحمد المعمري',
      email: 'ahmed@deshal.om',
      role: 'owner',
      status: 'active',
      lastActive: 'الآن (متصل)',
    },
    {
      id: '2',
      fullName: 'سارة البلوشية',
      email: 'sara@deshal.om',
      role: 'accountant',
      status: 'active',
      lastActive: 'قبل 15 دقيقة',
    },
    {
      id: '3',
      fullName: 'خالد الهنائي',
      email: 'khalid@deshal.om',
      role: 'sales',
      status: 'active',
      lastActive: 'قبل ساعة',
    },
    {
      id: '4',
      fullName: 'مريم الزجالية',
      email: 'maryam@deshal.om',
      role: 'viewer',
      status: 'disabled',
      lastActive: 'قبل 5 أيام',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteForm, setInviteForm] = useState({
    fullName: '',
    email: '',
    role: 'accountant' as 'owner' | 'accountant' | 'sales' | 'viewer',
  });

  // Toggle User Active/Disabled Status
  const handleToggleUserStatus = async (id: string) => {
    setUsers((prev) =>
      prev.map((user) => {
        if (user.id === id) {
          const nextStatus = user.status === 'active' ? 'disabled' : 'active';
          // Sync with Supabase
          supabase.from('tenant_users').update({ status: nextStatus }).eq('id', id).then();
          return { ...user, status: nextStatus };
        }
        return user;
      })
    );
  };

  const handleInviteUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteForm.fullName || !inviteForm.email) return;

    const newUser: UserRecord = {
      id: Date.now().toString(),
      fullName: inviteForm.fullName,
      email: inviteForm.email,
      role: inviteForm.role,
      status: 'invited',
      lastActive: 'دعوة معلقة',
    };

    setUsers((prev) => [...prev, newUser]);
    setInviteForm({ fullName: '', email: '', role: 'accountant' });
    setShowInviteModal(false);
  };

  const filteredUsers = users.filter(
    (u) =>
      u.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center space-s-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                إدارة المستخدمين والأمان المتقدم (User Management & Status Control)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                تفعيل وإيقاف الحسابات فورياً، تخصيص أدوار RBAC، وإدار الفريق بالسلطنة
              </p>
            </div>
          </div>

          <div className="flex items-center space-s-3">
            <Link
              href="/settings"
              className="inline-flex items-center space-s-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all border border-slate-200 dark:border-slate-700"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>العودة للإعدادات الشاملة</span>
            </Link>

            <button
              onClick={() => setShowInviteModal(true)}
              className="inline-flex items-center space-s-2 px-4 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs transition-all shadow-md shadow-deshal-primary-600/20 active:scale-95"
            >
              <UserPlus className="h-4 w-4" />
              <span>دعوة مستخدم جديد</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500">إجمالي أعضاء الفريق</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              {users.length} مستخدم
            </div>
            <span className="text-[11px] text-emerald-600 font-bold mt-2 inline-block">
              {users.filter((u) => u.status === 'active').length} نشط حالياً
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500">الحسابات الموقوفة (Disabled)</span>
            <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-1">
              {users.filter((u) => u.status === 'disabled').length} حساب
            </div>
            <span className="text-[11px] text-slate-400 mt-2 inline-block">موقوف مؤقتاً بدون حذف بياناته</span>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500">مستوى الأمان وحماية الصلاحيات</span>
            <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">RBAC Active</div>
            <span className="text-[11px] text-indigo-600 font-bold mt-2 inline-block">متوافق مع ERPNext v15 Bridge</span>
          </div>
        </div>

        {/* User Search */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="relative max-w-sm">
            <Search className="absolute start-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="ابحث بالاسم أو البريد الإلكتروني..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full ps-10 pe-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
            />
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-end text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
                  <th className="py-3 px-4 text-start">الاسم الكامل / البريد الإلكتروني</th>
                  <th className="py-3 px-4 text-start">الدور الوظيفي (Role)</th>
                  <th className="py-3 px-4 text-start">آخر ظهور</th>
                  <th className="py-3 px-4 text-center">حالة الحساب</th>
                  <th className="py-3 px-4 text-center">زر التفعيل / الإيقاف الفوري</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="py-3.5 px-4 text-start font-bold text-slate-900 dark:text-white">
                      <div>{user.fullName}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{user.email}</div>
                    </td>
                    <td className="py-3.5 px-4 text-start">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        user.role === 'owner'
                          ? 'bg-purple-500/10 text-purple-600 border-purple-500/20'
                          : user.role === 'accountant'
                          ? 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20'
                          : 'bg-blue-500/10 text-blue-600 border-blue-500/20'
                      }`}>
                        {user.role === 'owner'
                          ? 'مالك المنشأة (Owner)'
                          : user.role === 'accountant'
                          ? 'محاسب (Accountant)'
                          : user.role === 'sales'
                          ? 'مبيعات (Sales)'
                          : 'مطلع (Viewer)'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-start text-slate-400">{user.lastActive}</td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        user.status === 'active'
                          ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
                          : user.status === 'invited'
                          ? 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                          : 'bg-rose-500/10 text-rose-600 border-rose-500/20'
                      }`}>
                        {user.status === 'active' ? 'حساب نشط' : user.status === 'invited' ? 'دعوة معلقة' : 'حساب موقوف'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      {user.role !== 'owner' ? (
                        <button
                          onClick={() => handleToggleUserStatus(user.id)}
                          className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center space-s-1 mx-auto border ${
                            user.status === 'active'
                              ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 border-rose-200 dark:border-rose-800 hover:bg-rose-100'
                              : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100'
                          }`}
                        >
                          <Power className="h-3.5 w-3.5" />
                          <span>{user.status === 'active' ? 'إيقاف الحساب' : 'تفعيل الحساب'}</span>
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-bold">الحساب الرئيسي</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Invite User Modal */}
        {showInviteModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  دعوة عضو جديد لفريق العمل
                </h3>
                <button onClick={() => setShowInviteModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleInviteUser} className="p-6 space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">الاسم الكامل</label>
                  <input
                    type="text"
                    required
                    value={inviteForm.fullName}
                    onChange={(e) => setInviteForm({ ...inviteForm, fullName: e.target.value })}
                    placeholder="سالم الوهيبي"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    value={inviteForm.email}
                    onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                    placeholder="salim@company.om"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">الدور الوظيفي والصلاحية</label>
                  <select
                    value={inviteForm.role}
                    onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  >
                    <option value="accountant">محاسب رئيسي (إصدار فواتير وتقارير)</option>
                    <option value="sales">مسؤول مبيعات (إدارة الـ CRM والعملاء)</option>
                    <option value="viewer">مطلع فقط (عرض اللوحات فقط)</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-xs"
                  >
                    إرسال الدعوة
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowInviteModal(false)}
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

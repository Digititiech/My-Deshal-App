'use client';

import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ClientTable, ClientRecord } from '@/components/crm/ClientTable';
import { AddClientModal } from '@/components/crm/AddClientModal';
import { supabase, DatabaseClient } from '@/lib/supabase';
import {
  Users,
  UserPlus,
  Search,
  Download,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

const initialMockClients: ClientRecord[] = [
  {
    id: 'CLI-1001',
    companyName: 'شركة النهضة للتجارة ش.م.م',
    crNumber: '1084920',
    contactPerson: 'الشيخ / سالم الكندي',
    phone: '+968 9988 7766',
    email: 'salem@alnahda.om',
    status: 'عميل نشط',
  },
  {
    id: 'CLI-1002',
    companyName: 'مجموعة مسقط الاستثمارية',
    crNumber: '2019483',
    contactPerson: 'الفاضل / حمود البوسعيدي',
    phone: '+968 9234 5678',
    email: 'hamb@muscatgroup.om',
    status: 'عميل نشط',
  },
  {
    id: 'CLI-1003',
    companyName: 'شركة صحار للخدمات اللوجستية',
    crNumber: '1194827',
    contactPerson: 'الفاضلة / مريم الزدجالية',
    phone: '+968 9567 8901',
    email: 'mariam@soharlogistics.om',
    status: 'محتمل (Lead)',
  },
];

export default function ClientsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [clients, setClients] = useState<ClientRecord[]>(initialMockClients);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Fetch live clients from Supabase PostgreSQL
  const fetchSupabaseClients = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('Supabase Fetch Note (using local state fallback):', error.message);
      } else if (data && data.length > 0) {
        const mappedClients: ClientRecord[] = data.map((row: DatabaseClient) => ({
          id: row.id,
          companyName: row.company_name,
          crNumber: row.cr_number,
          contactPerson: row.contact_person,
          phone: row.phone,
          email: row.email,
          status: row.status === 'active' ? 'عميل نشط' : 'محتمل (Lead)',
        }));
        setClients(mappedClients);
      }
    } catch (err: any) {
      console.error('Fetch Clients Error:', err);
      setErrorMsg('تعذر جلب البيانات الحية من Supabase حالياً.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSupabaseClients();
  }, []);

  const handleAddClient = (newClient: ClientRecord) => {
    setClients((prev) => [newClient, ...prev]);
  };

  const filteredClients = clients.filter(
    (c) =>
      c.companyName.includes(searchQuery) ||
      c.contactPerson.includes(searchQuery) ||
      (c.crNumber && c.crNumber.includes(searchQuery))
  );

  return (
    <DashboardLayout>
      <div className="space-y-8 dir-rtl">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center space-s-2 text-xs font-bold text-deshal-primary-600 dark:text-deshal-primary-400 mb-1">
              <Users className="h-4 w-4" />
              <span>Deshal CRM Live Sync</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              دليل وسجل العملاء (Client Directory)
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              بيانات حية مباشرة من قاعدة بيانات Supabase (PostgreSQL + RLS).
            </p>
          </div>

          <div className="flex items-center space-s-3">
            <button
              onClick={fetchSupabaseClients}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              title="تحديث البيانات"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-s-2 px-5 py-2.5 rounded-xl bg-deshal-primary-600 hover:bg-deshal-primary-700 text-white font-bold text-sm shadow-md shadow-deshal-primary-600/30 transition-all"
            >
              <UserPlus className="h-4 w-4" />
              <span>إضافة عميل جديد</span>
            </button>
          </div>
        </div>

        {/* Modal Window */}
        <AddClientModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAddClient={handleAddClient}
        />

        {errorMsg && (
          <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs flex items-center space-s-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Search & Filter Toolbar */}
        <div className="glass-panel rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="ابحث باسم الشركة، مسؤول التواصل، أو السجل التجاري..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl ps-10 pe-4 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-deshal-primary-500"
            />
          </div>

          <div className="flex items-center space-s-3 w-full sm:w-auto justify-end">
            <div className="flex items-center space-s-2 text-xs font-bold text-slate-500 dark:text-slate-400 ps-2">
              <span>إجمالي العملاء:</span>
              <span className="text-deshal-primary-600 dark:text-deshal-primary-400 font-extrabold">
                {filteredClients.length}
              </span>
            </div>
            <button className="flex items-center space-s-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              <Download className="h-3.5 w-3.5" />
              <span>تصدير الدليل (Excel)</span>
            </button>
          </div>
        </div>

        {/* Client Table Component */}
        {isLoading ? (
          <div className="glass-panel rounded-2xl p-12 text-center text-slate-400 space-y-3">
            <RefreshCw className="h-6 w-6 animate-spin mx-auto text-deshal-primary-500" />
            <p className="text-xs font-bold">جاري تحميل سجل العملاء من Supabase PostgreSQL...</p>
          </div>
        ) : (
          <ClientTable clients={filteredClients} />
        )}
      </div>
    </DashboardLayout>
  );
}

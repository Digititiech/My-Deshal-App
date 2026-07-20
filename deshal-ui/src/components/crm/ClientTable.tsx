'use client';

import React from 'react';
import { Building2, User, Phone, Mail, CheckCircle2, Clock, Eye, Edit3, MoreVertical } from 'lucide-react';

export interface ClientRecord {
  id: string;
  companyName: string;
  crNumber?: string;
  contactPerson: string;
  phone: string;
  email: string;
  status: 'عميل نشط' | 'محتمل (Lead)';
  totalInvoiced?: string;
}

interface ClientTableProps {
  clients: ClientRecord[];
}

export function ClientTable({ clients }: ClientTableProps) {
  return (
    <div className="glass-panel rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 dir-rtl">
      <div className="overflow-x-auto">
        <table className="w-full text-start text-xs">
          <thead className="bg-slate-100/80 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="py-3.5 px-4 text-start">الشركة / العميل</th>
              <th className="py-3.5 px-4 text-start">مسؤول التواصل</th>
              <th className="py-3.5 px-4 text-start">رقم الهاتف</th>
              <th className="py-3.5 px-4 text-start">البريد الإلكتروني</th>
              <th className="py-3.5 px-4 text-start">حالة العميل</th>
              <th className="py-3.5 px-4 text-center">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800">
            {clients.map((client) => (
              <tr
                key={client.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
              >
                {/* Company Name & CR Number */}
                <td className="py-4 px-4 text-start">
                  <div className="flex items-center space-s-3">
                    <div className="h-9 w-9 rounded-xl bg-deshal-primary-50 dark:bg-deshal-primary-950/60 border border-deshal-primary-200 dark:border-deshal-primary-800/60 flex items-center justify-center text-deshal-primary-600 dark:text-deshal-primary-400 font-bold">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-sm">
                        {client.companyName}
                      </div>
                      {client.crNumber && (
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                          سجل تجاري: {client.crNumber}
                        </div>
                      )}
                    </div>
                  </div>
                </td>

                {/* Contact Person */}
                <td className="py-4 px-4 text-start">
                  <div className="flex items-center space-s-2 text-slate-700 dark:text-slate-300 font-medium">
                    <User className="h-3.5 w-3.5 text-slate-400" />
                    <span>{client.contactPerson}</span>
                  </div>
                </td>

                {/* Phone */}
                <td className="py-4 px-4 text-start">
                  <div className="flex items-center space-s-2 text-slate-600 dark:text-slate-400 font-mono dir-ltr justify-end">
                    <span>{client.phone}</span>
                    <Phone className="h-3.5 w-3.5 text-slate-400 ms-1" />
                  </div>
                </td>

                {/* Email */}
                <td className="py-4 px-4 text-start text-slate-600 dark:text-slate-400 font-mono">
                  <div className="flex items-center space-s-2">
                    <Mail className="h-3.5 w-3.5 text-slate-400" />
                    <span>{client.email}</span>
                  </div>
                </td>

                {/* Status Badge */}
                <td className="py-4 px-4 text-start">
                  <span
                    className={`inline-flex items-center space-s-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      client.status === 'عميل نشط'
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border border-sky-200 dark:border-sky-800'
                    }`}
                  >
                    {client.status === 'عميل نشط' ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <Clock className="h-3 w-3" />
                    )}
                    <span>{client.status}</span>
                  </span>
                </td>

                {/* Actions */}
                <td className="py-4 px-4 text-center">
                  <div className="flex items-center justify-center space-s-1">
                    <button
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                      title="عرض التفاصيل"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                      title="تعديل العميل"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

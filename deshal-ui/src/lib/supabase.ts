import { createClient } from '@supabase/supabase-js';

// Database Schema Interfaces
export interface DatabaseClient {
  id: string;
  created_at: string;
  company_name: string;
  cr_number?: string;
  contact_person: string;
  phone: string;
  email: string;
  status: 'active' | 'lead';
  tenant_id: string;
}

export interface DatabaseInvoice {
  id: string;
  created_at: string;
  invoice_number: string;
  client_name: string;
  client_id?: string;
  invoice_date: string;
  due_date?: string;
  subtotal: number;
  vat_amount: number;
  total_amount: number;
  payment_method: 'bank' | 'cash' | 'credit';
  status: 'paid' | 'pending' | 'overdue';
  tenant_id: string;
}

export interface DatabaseInvoiceItem {
  id: string;
  invoice_id: string;
  description: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface DatabaseExpense {
  id: string;
  created_at: string;
  category: string;
  amount: number;
  net_amount: number;
  vat_amount: number;
  vat_mode: 'inclusive' | 'exclusive';
  expense_date: string;
  payment_method: 'bank' | 'cash';
  attachment_url?: string;
  tenant_id: string;
}

export interface DatabaseProduct {
  id: string;
  created_at: string;
  sku: string;
  name: string;
  name_en?: string;
  type: 'goods' | 'service';
  unit_price: number;
  is_taxable: boolean;
  tax_rate: number;
  stock_quantity?: number;
  income_account?: string;
  tenant_id: string;
}

export interface DatabaseOpportunity {
  id: string;
  created_at: string;
  title: string;
  company_name: string;
  contact_person: string;
  value: number;
  expected_date: string;
  stage: 'leads' | 'qualified' | 'proposal' | 'won';
  tenant_id: string;
}

export interface Database {
  public: {
    Tables: {
      clients: {
        Row: DatabaseClient;
        Insert: Omit<DatabaseClient, 'id' | 'created_at'>;
        Update: Partial<Omit<DatabaseClient, 'id' | 'created_at'>>;
      };
      products: {
        Row: DatabaseProduct;
        Insert: Omit<DatabaseProduct, 'id' | 'created_at'>;
        Update: Partial<Omit<DatabaseProduct, 'id' | 'created_at'>>;
      };
      invoices: {
        Row: DatabaseInvoice;
        Insert: Omit<DatabaseInvoice, 'id' | 'created_at'>;
        Update: Partial<Omit<DatabaseInvoice, 'id' | 'created_at'>>;
      };
      invoice_items: {
        Row: DatabaseInvoiceItem;
        Insert: Omit<DatabaseInvoiceItem, 'id'>;
        Update: Partial<Omit<DatabaseInvoiceItem, 'id'>>;
      };
      expenses: {
        Row: DatabaseExpense;
        Insert: Omit<DatabaseExpense, 'id' | 'created_at'>;
        Update: Partial<Omit<DatabaseExpense, 'id' | 'created_at'>>;
      };
      opportunities: {
        Row: DatabaseOpportunity;
        Insert: Omit<DatabaseOpportunity, 'id' | 'created_at'>;
        Update: Partial<Omit<DatabaseOpportunity, 'id' | 'created_at'>>;
      };
    };
  };
}

// Fallback values for build-time safety if env variables are pending initialization
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://your-supabase-project.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-supabase-anon-key';

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

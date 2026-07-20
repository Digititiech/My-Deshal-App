-- ============================================================================
-- MY DESHAL APP - PostgreSQL Initial Database Schema Migration
-- Migration ID: 20260720000001_initial_schema.sql
-- Stack: Supabase (PostgreSQL with Row Level Security - RLS Enabled)
-- Currency Standard: Omani Rials (NUMERIC(12, 3) for 3-decimal precision)
-- ============================================================================

-- Enable pgcrypto extension for UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. CLIENTS TABLE (دليل العملاء والسجلات التجارية)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL DEFAULT auth.uid(),
    company_name TEXT NOT NULL,
    cr_number TEXT,
    contact_person TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    status TEXT NOT NULL DEFAULT 'lead' CHECK (status IN ('active', 'lead')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- 2. INVOICES TABLE (سجل الفواتير والمبيعات)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL DEFAULT auth.uid(),
    invoice_number TEXT NOT NULL UNIQUE,
    client_name TEXT NOT NULL,
    client_id UUID REFERENCES public.clients(id) ON DELETE SET NULL,
    invoice_date DATE NOT NULL DEFAULT CURRENT_DATE,
    due_date DATE,
    subtotal NUMERIC(12, 3) NOT NULL DEFAULT 0.000,
    vat_amount NUMERIC(12, 3) NOT NULL DEFAULT 0.000,
    total_amount NUMERIC(12, 3) NOT NULL DEFAULT 0.000,
    payment_method TEXT NOT NULL DEFAULT 'bank' CHECK (payment_method IN ('bank', 'cash', 'credit')),
    status TEXT NOT NULL DEFAULT 'paid' CHECK (status IN ('paid', 'pending', 'overdue')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- 3. INVOICE ITEMS TABLE (بنود الفواتير)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.invoice_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_id UUID NOT NULL REFERENCES public.invoices(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    quantity NUMERIC(10, 2) NOT NULL DEFAULT 1.00,
    unit_price NUMERIC(12, 3) NOT NULL DEFAULT 0.000,
    total_price NUMERIC(12, 3) NOT NULL DEFAULT 0.000
);

-- ----------------------------------------------------------------------------
-- 4. EXPENSES TABLE (سجل النفقات والمصروفات التشغيلية)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL DEFAULT auth.uid(),
    category TEXT NOT NULL,
    amount NUMERIC(12, 3) NOT NULL DEFAULT 0.000,
    net_amount NUMERIC(12, 3) NOT NULL DEFAULT 0.000,
    vat_amount NUMERIC(12, 3) NOT NULL DEFAULT 0.000,
    vat_mode TEXT NOT NULL DEFAULT 'inclusive' CHECK (vat_mode IN ('inclusive', 'exclusive')),
    expense_date DATE NOT NULL DEFAULT CURRENT_DATE,
    payment_method TEXT NOT NULL DEFAULT 'bank' CHECK (payment_method IN ('bank', 'cash')),
    attachment_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- 5. OPPORTUNITIES TABLE (لوحة الفرص البيعية Kanban)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.opportunities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL DEFAULT auth.uid(),
    title TEXT NOT NULL,
    company_name TEXT NOT NULL,
    contact_person TEXT,
    value NUMERIC(12, 3) NOT NULL DEFAULT 0.000,
    expected_date DATE,
    stage TEXT NOT NULL DEFAULT 'leads' CHECK (stage IN ('leads', 'qualified', 'proposal', 'won')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- INDEXES FOR PERFORMANCE OPTIMIZATION
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_clients_tenant_id ON public.clients(tenant_id);
CREATE INDEX IF NOT EXISTS idx_invoices_tenant_id ON public.invoices(tenant_id);
CREATE INDEX IF NOT EXISTS idx_invoices_number ON public.invoices(invoice_number);
CREATE INDEX IF NOT EXISTS idx_invoice_items_invoice_id ON public.invoice_items(invoice_id);
CREATE INDEX IF NOT EXISTS idx_expenses_tenant_id ON public.expenses(tenant_id);
CREATE INDEX IF NOT EXISTS idx_opportunities_tenant_id ON public.opportunities(tenant_id);
CREATE INDEX IF NOT EXISTS idx_opportunities_stage ON public.opportunities(stage);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) & MULTI-TENANCY ISOLATION POLICIES
-- ============================================================================

-- 1. Enable RLS on ALL tables
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;

-- 2. CLIENTS POLICIES
CREATE POLICY "Clients: Users can view their own tenant clients"
    ON public.clients FOR SELECT
    USING (tenant_id = auth.uid());

CREATE POLICY "Clients: Users can insert clients into their tenant"
    ON public.clients FOR INSERT
    WITH CHECK (tenant_id = auth.uid());

CREATE POLICY "Clients: Users can update their own tenant clients"
    ON public.clients FOR UPDATE
    USING (tenant_id = auth.uid());

CREATE POLICY "Clients: Users can delete their own tenant clients"
    ON public.clients FOR DELETE
    USING (tenant_id = auth.uid());

-- 3. INVOICES POLICIES
CREATE POLICY "Invoices: Users can view their own tenant invoices"
    ON public.invoices FOR SELECT
    USING (tenant_id = auth.uid());

CREATE POLICY "Invoices: Users can insert invoices into their tenant"
    ON public.invoices FOR INSERT
    WITH CHECK (tenant_id = auth.uid());

CREATE POLICY "Invoices: Users can update their own tenant invoices"
    ON public.invoices FOR UPDATE
    USING (tenant_id = auth.uid());

CREATE POLICY "Invoices: Users can delete their own tenant invoices"
    ON public.invoices FOR DELETE
    USING (tenant_id = auth.uid());

-- 4. INVOICE ITEMS POLICIES (Access restricted via parent invoice tenant_id)
CREATE POLICY "InvoiceItems: Users can view items belonging to their invoices"
    ON public.invoice_items FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.invoices
            WHERE invoices.id = invoice_items.invoice_id
            AND invoices.tenant_id = auth.uid()
        )
    );

CREATE POLICY "InvoiceItems: Users can insert items into their invoices"
    ON public.invoice_items FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.invoices
            WHERE invoices.id = invoice_items.invoice_id
            AND invoices.tenant_id = auth.uid()
        )
    );

CREATE POLICY "InvoiceItems: Users can update items of their invoices"
    ON public.invoice_items FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM public.invoices
            WHERE invoices.id = invoice_items.invoice_id
            AND invoices.tenant_id = auth.uid()
        )
    );

CREATE POLICY "InvoiceItems: Users can delete items of their invoices"
    ON public.invoice_items FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM public.invoices
            WHERE invoices.id = invoice_items.invoice_id
            AND invoices.tenant_id = auth.uid()
        )
    );

-- 5. EXPENSES POLICIES
CREATE POLICY "Expenses: Users can view their own tenant expenses"
    ON public.expenses FOR SELECT
    USING (tenant_id = auth.uid());

CREATE POLICY "Expenses: Users can insert expenses into their tenant"
    ON public.expenses FOR INSERT
    WITH CHECK (tenant_id = auth.uid());

CREATE POLICY "Expenses: Users can update their own tenant expenses"
    ON public.expenses FOR UPDATE
    USING (tenant_id = auth.uid());

CREATE POLICY "Expenses: Users can delete their own tenant expenses"
    ON public.expenses FOR DELETE
    USING (tenant_id = auth.uid());

-- 6. OPPORTUNITIES POLICIES
CREATE POLICY "Opportunities: Users can view their own tenant opportunities"
    ON public.opportunities FOR SELECT
    USING (tenant_id = auth.uid());

CREATE POLICY "Opportunities: Users can insert opportunities into their tenant"
    ON public.opportunities FOR INSERT
    WITH CHECK (tenant_id = auth.uid());

CREATE POLICY "Opportunities: Users can update their own tenant opportunities"
    ON public.opportunities FOR UPDATE
    USING (tenant_id = auth.uid());

CREATE POLICY "Opportunities: Users can delete their own tenant opportunities"
    ON public.opportunities FOR DELETE
    USING (tenant_id = auth.uid());

-- ============================================================================
-- MY DESHAL APP - Settings & Tenant Settings Migration
-- Migration ID: 20260720000003_settings_schema.sql
-- Stack: Supabase (PostgreSQL)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.tenant_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL DEFAULT auth.uid(),
    company_name_ar TEXT NOT NULL DEFAULT 'شركة ديشال لإدارة الأعمال ش.م.م',
    company_name_en TEXT DEFAULT 'Deshal Business Management LLC',
    cr_number TEXT NOT NULL DEFAULT 'CR-1098472',
    vat_number TEXT NOT NULL DEFAULT 'OM-10928374-VAT',
    phone TEXT DEFAULT '+968 9123 4567',
    email TEXT DEFAULT 'info@deshal.om',
    address TEXT DEFAULT 'برج الموج، مسقط، سلطنة عُمان',
    bank_name TEXT DEFAULT 'بنك مسقط (Bank Muscat)',
    bank_iban TEXT DEFAULT 'OM98000123456789012345678',
    invoice_prefix TEXT DEFAULT 'INV-2026-',
    currency TEXT DEFAULT 'OMR',
    currency_decimals INT DEFAULT 3,
    vat_enabled BOOLEAN DEFAULT true,
    vat_rate NUMERIC(5, 2) DEFAULT 5.00,
    default_payment_terms TEXT DEFAULT '30_days',
    email_alerts BOOLEAN DEFAULT true,
    tax_reminders BOOLEAN DEFAULT true,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Table for User Roles & Permissions (RBAC)
CREATE TABLE IF NOT EXISTS public.tenant_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL DEFAULT auth.uid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL DEFAULT 'accountant' CHECK (role IN ('owner', 'accountant', 'sales', 'viewer')),
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'invited', 'disabled')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed Initial Users
INSERT INTO public.tenant_users (full_name, email, role, status)
VALUES 
    ('أحمد المعمري', 'ahmed@deshal.om', 'owner', 'active'),
    ('سارة البلوشية', 'sara@deshal.om', 'accountant', 'active'),
    ('خالد الهنائي', 'khalid@deshal.om', 'sales', 'active')
ON CONFLICT (email) DO NOTHING;

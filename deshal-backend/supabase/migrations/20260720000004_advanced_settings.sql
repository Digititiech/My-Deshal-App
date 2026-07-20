-- ============================================================================
-- MY DESHAL APP - Advanced Settings & ERPNext Bridge Schema Migration
-- Migration ID: 20260720000004_advanced_settings.sql
-- Stack: Supabase (PostgreSQL) + ERPNext v15 Synchronization Fields
-- ============================================================================

-- Add advanced branding, footer, timezone, and SMTP columns to tenant_settings
ALTER TABLE public.tenant_settings 
ADD COLUMN IF NOT EXISTS company_logo_url TEXT DEFAULT '/images/deshal-logo.png',
ADD COLUMN IF NOT EXISTS timezone TEXT DEFAULT 'Asia/Muscat',
ADD COLUMN IF NOT EXISTS invoice_footer_text TEXT DEFAULT 'شكراً لتعاملكم معنا. الدفع عبر التحويل البنكي لحساب شركة ديشال. VATIN: OM-10928374-VAT',
ADD COLUMN IF NOT EXISTS default_terms TEXT DEFAULT 'تعتبر الفاتورة مسددة فور استلام التحويل البنكي. تسقط المطالبة بعد 30 يوماً من تاريخ الاستحقاق.',
ADD COLUMN IF NOT EXISTS smtp_host TEXT DEFAULT 'smtp.deshal.om',
ADD COLUMN IF NOT EXISTS smtp_port INT DEFAULT 587,
ADD COLUMN IF NOT EXISTS smtp_user TEXT DEFAULT 'notifications@deshal.om',
ADD COLUMN IF NOT EXISTS smtp_pass TEXT DEFAULT 'encrypted_smtp_secret',
ADD COLUMN IF NOT EXISTS smtp_from TEXT DEFAULT 'no-reply@deshal.om',
ADD COLUMN IF NOT EXISTS erpnext_synced BOOLEAN DEFAULT true;

-- Update tenant_users status check to support 'disabled'
ALTER TABLE public.tenant_users 
DROP CONSTRAINT IF EXISTS tenant_users_status_check;

ALTER TABLE public.tenant_users 
ADD CONSTRAINT tenant_users_status_check CHECK (status IN ('active', 'invited', 'disabled'));

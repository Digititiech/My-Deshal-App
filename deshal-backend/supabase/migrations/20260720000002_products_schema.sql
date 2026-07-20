-- ============================================================================
-- MY DESHAL APP - Products & Services Catalog Migration
-- Migration ID: 20260720000002_products_schema.sql
-- Stack: Supabase (PostgreSQL)
-- Currency Standard: Omani Rials (NUMERIC(12, 3))
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL DEFAULT auth.uid(),
    name TEXT NOT NULL,
    name_en TEXT,
    sku TEXT NOT NULL UNIQUE,
    type TEXT NOT NULL DEFAULT 'service' CHECK (type IN ('goods', 'service')),
    unit_price NUMERIC(12, 3) NOT NULL DEFAULT 0.000,
    is_taxable BOOLEAN NOT NULL DEFAULT true,
    tax_rate NUMERIC(5, 2) NOT NULL DEFAULT 5.00,
    stock_quantity NUMERIC(10, 2) DEFAULT 0.00,
    income_account TEXT DEFAULT '4100 - Sales Revenue',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index for fast tenant & SKU lookup
CREATE INDEX IF NOT EXISTS idx_products_tenant_id ON public.products(tenant_id);
CREATE INDEX IF NOT EXISTS idx_products_sku ON public.products(sku);
CREATE INDEX IF NOT EXISTS idx_products_type ON public.products(type);

-- Seed initial catalog items for Oman Business Market
INSERT INTO public.products (sku, name, type, unit_price, is_taxable, tax_rate, stock_quantity)
VALUES 
    ('SRV-001', 'استشارة مالية وتخطيط ضريبي', 'service', 150.000, true, 5.00, 0),
    ('SRV-002', 'إعداد إقرار ضريبة القيمة المضافة 5%', 'service', 75.000, true, 5.00, 0),
    ('SPC-001', 'إيجار مساحة عمل مشتركة - يومي', 'service', 15.000, true, 5.00, 0),
    ('SPC-002', 'إيجار مكتب خاص - شهري', 'service', 350.000, true, 5.00, 0),
    ('EQP-001', 'طابعة فواتير حرارية POS Touch', 'goods', 85.000, true, 5.00, 25),
    ('EQP-002', 'جهاز قارئ البار كود الذكي USB', 'goods', 35.000, true, 5.00, 40),
    ('SW-001', 'اشتراك منصة ديشال السحابة - سنوي', 'service', 240.000, true, 5.00, 0)
ON CONFLICT (sku) DO NOTHING;

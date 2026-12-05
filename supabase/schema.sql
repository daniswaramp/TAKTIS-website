-- TAKTIS Website & CRM/CMS Schema (Supabase PostgreSQL)
-- Architecture: Open-Source Visual Canvas (Approach 2 — Puck + Supabase)
-- Compatible with Cloudflare Pages + Puck visual editor (/admin) + n8n webhook

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Global site settings (contact email, nav labels, feature flags)
CREATE TABLE IF NOT EXISTS public.site_settings (
  key TEXT PRIMARY KEY,
  value_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Pages (one row per slug + language: en | id, plus Puck visual canvas JSON)
CREATE TABLE IF NOT EXISTS public.pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL CHECK (slug IN ('home', 'capabilities', 'how-it-works', 'approach', 'about', 'contact')),
  lang TEXT NOT NULL CHECK (lang IN ('en', 'id')),
  chapter TEXT NOT NULL,
  h1 TEXT NOT NULL,
  lede TEXT NOT NULL,
  body TEXT,
  sec_label TEXT,
  sec_target TEXT,
  sec_page TEXT,
  record_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  flow_band_json JSONB,
  puck_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (slug, lang)
);

-- 3. Sections (structured Crystal blocks / fallback & modular data per page)
CREATE TABLE IF NOT EXISTS public.sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id UUID NOT NULL REFERENCES public.pages(id) ON DELETE CASCADE,
  section_key TEXT NOT NULL,
  rail TEXT NOT NULL,
  h2 TEXT NOT NULL,
  lede TEXT,
  body TEXT,
  address TEXT,
  section_type TEXT NOT NULL CHECK (
    section_type IN ('pairs', 'modules', 'twoLane', 'pathBand', 'spec', 'table', 'questions', 'ordered', 'cta')
  ),
  content_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  link_text TEXT,
  link_page TEXT,
  sec_text TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_sections_page_order
  ON public.sections (page_id, sort_order);

-- 4. CRM Leads (captured from Contact Dispatch Terminal)
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  work_email TEXT NOT NULL,
  selected_modules TEXT[] NOT NULL DEFAULT '{}',
  notes TEXT,
  lang TEXT NOT NULL DEFAULT 'en' CHECK (lang IN ('en', 'id')),
  source_page TEXT NOT NULL DEFAULT 'contact',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at
  ON public.leads (created_at DESC);

-- Auto-update updated_at timestamps
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_pages_updated_at ON public.pages;
CREATE TRIGGER trg_pages_updated_at
  BEFORE UPDATE ON public.pages
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_sections_updated_at ON public.sections;
CREATE TRIGGER trg_sections_updated_at
  BEFORE UPDATE ON public.sections
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- Row-Level Security (RLS)
-- ============================================================================
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Public read access for published website content
CREATE POLICY "Public read site_settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read published pages"
  ON public.pages FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Public read visible sections"
  ON public.sections FOR SELECT
  TO anon, authenticated
  USING (
    is_visible = true
    AND EXISTS (
      SELECT 1 FROM public.pages p
      WHERE p.id = sections.page_id AND p.is_published = true
    )
  );

-- Public insert-only access for contact inquiry form (no public read of leads)
CREATE POLICY "Public submit leads"
  ON public.leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Authenticated admin full access
-- Tip: To restrict to specific admin emails, add:
--   AND (auth.jwt() ->> 'email') IN ('daniswaramp@gmail.com')
CREATE POLICY "Admin manage site_settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin manage pages"
  ON public.pages FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin manage sections"
  ON public.sections FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Admin manage leads"
  ON public.leads FOR ALL
  TO authenticated
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

import pkg from 'pg'
const { Client } = pkg

const client = new Client({
  connectionString: process.env.POSTGRES_URL_NON_POOLING,
  ssl: { rejectUnauthorized: false }
})

await client.connect()
console.log('[v0] Connected to Supabase Postgres')

const sql = `
-- ─── NORMATIVA ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.normativa_categories (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT NOT NULL UNIQUE,
  slug       TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.normativa (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT NOT NULL,
  description TEXT,
  category_id UUID REFERENCES public.normativa_categories(id) ON DELETE SET NULL,
  type        TEXT NOT NULL CHECK (type IN ('pdf', 'link', 'doc')),
  url         TEXT NOT NULL,
  year        INTEGER,
  tags        TEXT[] DEFAULT '{}',
  published   BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT now(),
  updated_at  TIMESTAMPTZ DEFAULT now()
);

-- ─── ARTICULOS ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.article_categories (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT NOT NULL UNIQUE,
  slug       TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.articles (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title          TEXT NOT NULL,
  subtitle       TEXT,
  slug           TEXT NOT NULL UNIQUE,
  excerpt        TEXT,
  content        TEXT,
  category_id    UUID REFERENCES public.article_categories(id) ON DELETE SET NULL,
  author_name    TEXT NOT NULL DEFAULT 'Arq. Maria Elena Gonzalez',
  author_role    TEXT,
  featured_image TEXT,
  published      BOOLEAN DEFAULT false,
  featured       BOOLEAN DEFAULT false,
  created_at     TIMESTAMPTZ DEFAULT now(),
  updated_at     TIMESTAMPTZ DEFAULT now()
);

-- ─── TEAM ────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.team_members (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT NOT NULL,
  role       TEXT NOT NULL,
  email      TEXT,
  bio        TEXT,
  photo      TEXT,
  area       TEXT,
  sort_order INTEGER DEFAULT 0,
  active     BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ─── UPDATED_AT TRIGGER ──────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS normativa_updated_at ON public.normativa;
CREATE TRIGGER normativa_updated_at
  BEFORE UPDATE ON public.normativa
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS articles_updated_at ON public.articles;
CREATE TRIGGER articles_updated_at
  BEFORE UPDATE ON public.articles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ─── ROW LEVEL SECURITY ──────────────────────────────────────────────────────
ALTER TABLE public.normativa_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.normativa            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_categories   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members         ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "public_read_normativa_categories" ON public.normativa_categories;
DROP POLICY IF EXISTS "public_read_normativa"            ON public.normativa;
DROP POLICY IF EXISTS "public_read_article_categories"   ON public.article_categories;
DROP POLICY IF EXISTS "public_read_articles"             ON public.articles;
DROP POLICY IF EXISTS "public_read_team"                 ON public.team_members;
DROP POLICY IF EXISTS "admin_all_normativa_categories"   ON public.normativa_categories;
DROP POLICY IF EXISTS "admin_all_normativa"              ON public.normativa;
DROP POLICY IF EXISTS "admin_all_article_categories"     ON public.article_categories;
DROP POLICY IF EXISTS "admin_all_articles"               ON public.articles;
DROP POLICY IF EXISTS "admin_all_team"                   ON public.team_members;

-- Public read
CREATE POLICY "public_read_normativa_categories" ON public.normativa_categories FOR SELECT USING (true);
CREATE POLICY "public_read_normativa"            ON public.normativa            FOR SELECT USING (published = true);
CREATE POLICY "public_read_article_categories"   ON public.article_categories   FOR SELECT USING (true);
CREATE POLICY "public_read_articles"             ON public.articles             FOR SELECT USING (published = true);
CREATE POLICY "public_read_team"                 ON public.team_members         FOR SELECT USING (active = true);

-- Authenticated (admin) full access
CREATE POLICY "admin_all_normativa_categories" ON public.normativa_categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "admin_all_normativa"            ON public.normativa            FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "admin_all_article_categories"   ON public.article_categories   FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "admin_all_articles"             ON public.articles             FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "admin_all_team"                 ON public.team_members         FOR ALL USING (auth.role() = 'authenticated');

-- ─── SEED: default categories ────────────────────────────────────────────────
INSERT INTO public.normativa_categories (name, slug) VALUES
  ('Código Urbanístico',   'codigo-urbanistico'),
  ('Código de Edificación','codigo-edificacion'),
  ('Plan de Zonificación', 'plan-zonificacion'),
  ('Ordenanzas',           'ordenanzas'),
  ('Decretos',             'decretos'),
  ('Disposiciones DGROC',  'disposiciones-dgroc')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.article_categories (name, slug) VALUES
  ('Caso de Estudio',         'caso-de-estudio'),
  ('Actualización Normativa', 'actualizacion-normativa'),
  ('Opinión',                 'opinion'),
  ('Insight',                 'insight'),
  ('Noticias',                'noticias')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.team_members (name, role, email, area, sort_order)
SELECT * FROM (VALUES
  ('Esteban',   'Diagnósticos Parcelarios', 'esteban@arete-pi.com.ar', 'Diagnósticos',   1),
  ('M. Eggers', 'Asesoramientos',           'meggers@arete-pi.com.ar', 'Asesoramientos', 2),
  ('Leonel',    'Gestiones',                'leonel@arete-pi.com.ar',  'Gestiones',      3),
  ('Micaela',   'Planos',                   'micaela@arete-pi.com.ar', 'Planos',         4)
) AS v(name, role, email, area, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.team_members);
`

try {
  await client.query(sql)
  console.log('[v0] All tables created and seeded successfully')
} catch (err) {
  console.error('[v0] Migration error:', err.message)
  process.exit(1)
} finally {
  await client.end()
  console.log('[v0] Connection closed')
}

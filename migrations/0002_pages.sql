CREATE TABLE IF NOT EXISTS pages (
  slug TEXT NOT NULL,
  lang TEXT NOT NULL DEFAULT 'id',
  puck_data TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (slug, lang)
);
CREATE INDEX IF NOT EXISTS idx_pages_updated_at ON pages (updated_at DESC);

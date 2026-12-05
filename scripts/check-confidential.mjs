// Fails when forbidden words appear in the given directories.
// Extra terms (the confidential client's name) come from a gitignored file, never from the repo.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DEFAULTS = [/\bPPIC\b/i, /\bSAP\b/i, /slab/i, /\bGRP\b/i];
const SKIP = new Set(['node_modules', 'docs', '.git', 'dist-ssr']);
const TEXT = /\.(html?|css|js|mjs|ts|tsx|json|md|txt|svg|xml|sql|toml|webmanifest)$/i;

const termsFile = process.env.CONFIDENTIAL_TERMS_FILE ?? '.confidential-terms';
const extra = existsSync(termsFile)
  ? readFileSync(termsFile, 'utf8').split(/\r?\n/).map((t) => t.trim()).filter(Boolean)
  : [];
const SPECIAL = '.*+?^${}()|[]\\';
const escape = (t) => [...t].map((c) => (SPECIAL.includes(c) ? '\\' + c : c)).join('');
const patterns = [...DEFAULTS, ...extra.map((t) => new RegExp(escape(t), 'i'))];

function* walk(path) {
  const st = statSync(path);
  if (st.isDirectory()) {
    for (const name of readdirSync(path)) {
      if (!SKIP.has(name)) yield* walk(join(path, name));
    }
  } else yield path;
}

let hits = 0;
for (const target of process.argv.slice(2)) {
  if (!existsSync(target)) continue;
  for (const file of walk(target)) {
    if (patterns.some((p) => p.test(file))) { console.error(`${file}: forbidden term in file name`); hits++; }
    if (!TEXT.test(file)) continue;
    readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
      if (patterns.some((p) => p.test(line))) { console.error(`${file}:${i + 1}: forbidden term`); hits++; }
    });
  }
}
process.exit(hits ? 1 : 0);

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./check-confidential.mjs', import.meta.url));

function run(files, terms = '') {
  const root = mkdtempSync(join(tmpdir(), 'conf-'));
  const src = join(root, 'src');
  mkdirSync(src);
  for (const [name, body] of Object.entries(files)) writeFileSync(join(src, name), body);
  const termsFile = join(root, 'terms.txt');
  writeFileSync(termsFile, terms);
  const r = spawnSync('node', [script, src], {
    env: { ...process.env, CONFIDENTIAL_TERMS_FILE: termsFile },
    encoding: 'utf8',
  });
  return { status: r.status, out: r.stdout + r.stderr };
}

test('clean directory passes', () => {
  assert.equal(run({ 'a.txt': 'Halo UMKM' }).status, 0);
});

test('a term from the terms file fails and names the file', () => {
  const r = run({ 'a.txt': 'Proyek Zorbax Corp selesai' }, 'zorbax\n');
  assert.equal(r.status, 1);
  assert.match(r.out, /a\.txt/);
});

test('default words are always checked, case-insensitive', () => {
  for (const word of ['PPIC', 'ppic', 'slab', 'GRP', 'SAP']) {
    assert.equal(run({ 'a.txt': `kata ${word} di sini` }).status, 1, word);
  }
});

test('SAP matches as a whole word only', () => {
  assert.equal(run({ 'a.txt': 'sapi dan sapu' }).status, 0);
});

test('docs directory is skipped', () => {
  const root = mkdtempSync(join(tmpdir(), 'conf-'));
  mkdirSync(join(root, 'docs'));
  writeFileSync(join(root, 'docs', 'x.md'), 'PPIC');
  const r = spawnSync('node', [script, root], { env: { ...process.env, CONFIDENTIAL_TERMS_FILE: join(root, 'none.txt') }, encoding: 'utf8' });
  assert.equal(r.status, 0);
});

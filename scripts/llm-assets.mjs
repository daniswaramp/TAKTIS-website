// Prepares the stack assistant's files for Cloudflare R2 (see CLAUDE.md, "Stack assistant").
//
//   node scripts/llm-assets.mjs                        ONNX Runtime files, the site's model, cors.json
//   node scripts/llm-assets.mjs --model qwen2.5-0.5b   another model from src/lib/assistant/models.json
//   node scripts/llm-assets.mjs --no-download          copy and write files, skip the Hugging Face download
//
// Output goes to llm-assets/ (git-ignored). Upload it to the R2 bucket with the commands the script prints.
// The model is fetched from Hugging Face here, on the owner's machine; the site never loads it from there.

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BUCKET = 'taktis-llm';
const SITE_ORIGIN = 'https://taktis.pages.dev';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'llm-assets');
const args = process.argv.slice(2);
const noDownload = args.includes('--no-download');
const modelArg = args.includes('--model') ? args[args.indexOf('--model') + 1] : null;

// The site's default model is read from site.config.ts (same pattern the SEO script uses).
const siteSource = readFileSync(join(root, 'src', 'site.config.ts'), 'utf8');
const siteModel = siteSource.match(/llmModel:\s*'([^']+)'/)?.[1];
const modelKey = modelArg ?? siteModel;
const models = JSON.parse(readFileSync(join(root, 'src', 'lib', 'assistant', 'models.json'), 'utf8'));
const spec = models[modelKey];
if (!spec) throw new Error(`Unknown model "${modelKey}". Choose one of: ${Object.keys(models).join(', ')}`);
console.log(`model: ${modelKey} (${spec.label}, dtype ${spec.dtype}, about ${spec.sizeMB} MB)`);

// 1. ONNX Runtime files: the same version transformers.js was built against, so nothing comes from a CDN.
const distDir = join(root, 'node_modules', 'onnxruntime-web', 'dist');
const ortDir = join(out, 'ort');
mkdirSync(ortDir, { recursive: true });
const ortFiles = readdirSync(distDir).filter((f) => f.startsWith('ort-wasm-simd-threaded'));
if (ortFiles.length === 0) throw new Error(`No ONNX Runtime files found in ${distDir}. Run npm ci first.`);
if (!ortFiles.some((f) => f.endsWith('.wasm'))) throw new Error('Expected ONNX Runtime wasm binaries; check the onnxruntime-web version.');
for (const f of ortFiles) copyFileSync(join(distDir, f), join(ortDir, f));
console.log(`copied ${ortFiles.length} runtime files to llm-assets/ort/`);

// 2. Model files from Hugging Face (owner's machine only). The list comes from models.json.
const modelDir = join(out, 'models', spec.repo);
if (!noDownload) {
  for (const file of spec.files) {
    const target = join(modelDir, file);
    if (existsSync(target) && statSync(target).size > 0) {
      console.log(`have ${file}`);
      continue;
    }
    mkdirSync(dirname(target), { recursive: true });
    const res = await fetch(`https://huggingface.co/${spec.repo}/resolve/main/${file}`);
    if (!res.ok) throw new Error(`Download failed for ${file}: HTTP ${res.status}. Check the file list against the model repo.`);
    writeFileSync(target, Buffer.from(await res.arrayBuffer()));
    console.log(`downloaded ${file}`);
  }
}

// 3. CORS rules for the bucket: the browser fetches these files from the site's origin.
const cors = [{ AllowedOrigins: [SITE_ORIGIN], AllowedMethods: ['GET', 'HEAD'], AllowedHeaders: ['*'], MaxAgeSeconds: 86400 }];
writeFileSync(join(out, 'cors.json'), JSON.stringify(cors, null, 2) + '\n');

// 4. Upload commands. Keys mirror the paths the site requests under llmBaseUrl.
console.log('\nUpload (run from the repo root, after `npx wrangler login`):');
for (const f of ortFiles) console.log(`npx wrangler r2 object put ${BUCKET}/ort/${f} --file llm-assets/ort/${f} --remote`);
for (const file of spec.files) {
  console.log(`npx wrangler r2 object put ${BUCKET}/models/${spec.repo}/${file} --file llm-assets/models/${spec.repo}/${file} --remote`);
}
console.log(`npx wrangler r2 bucket cors set ${BUCKET} --file llm-assets/cors.json`);

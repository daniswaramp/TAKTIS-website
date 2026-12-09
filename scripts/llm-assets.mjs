// Prepares the stack assistant's files for Cloudflare R2 (see CLAUDE.md, "Stack assistant").
//
//   node scripts/llm-assets.mjs            copy the ONNX Runtime files, download the model, write cors.json
//   node scripts/llm-assets.mjs --no-download   only copy the runtime files and write cors.json
//
// Output goes to llm-assets/ (git-ignored). Upload it to the R2 bucket with the commands the script prints.
// The model is fetched from Hugging Face here, on the owner's machine; the site itself never loads it from there.

import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Keep these two values in step with src/lib/assistant/llm.ts (MODEL_ID and MODEL_FILES).
const MODEL_ID = 'onnx-community/Qwen2.5-0.5B-Instruct';
const MODEL_FILES = ['config.json', 'generation_config.json', 'tokenizer.json', 'tokenizer_config.json', 'onnx/model_q4.onnx'];
const BUCKET = 'taktis-llm';
const SITE_ORIGIN = 'https://taktis.pages.dev';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'llm-assets');
const noDownload = process.argv.includes('--no-download');

// 1. ONNX Runtime files: the same version transformers.js was built against, so nothing comes from a CDN.
const distDir = join(root, 'node_modules', 'onnxruntime-web', 'dist');
const ortDir = join(out, 'ort');
mkdirSync(ortDir, { recursive: true });
const ortFiles = readdirSync(distDir).filter((f) => f.startsWith('ort-wasm-simd-threaded'));
if (ortFiles.length === 0) throw new Error(`No ONNX Runtime files found in ${distDir}. Run npm ci first.`);
if (!ortFiles.some((f) => f.endsWith('.wasm'))) throw new Error('Expected ONNX Runtime wasm binaries; check the onnxruntime-web version.');
for (const f of ortFiles) copyFileSync(join(distDir, f), join(ortDir, f));
console.log(`copied ${ortFiles.length} runtime files to llm-assets/ort/`);

// 2. Model files from Hugging Face (owner's machine only).
const modelDir = join(out, 'models', MODEL_ID);
if (!noDownload) {
  for (const file of MODEL_FILES) {
    const target = join(modelDir, file);
    if (existsSync(target) && statSync(target).size > 0) {
      console.log(`have ${file}`);
      continue;
    }
    mkdirSync(dirname(target), { recursive: true });
    const res = await fetch(`https://huggingface.co/${MODEL_ID}/resolve/main/${file}`);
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
for (const file of MODEL_FILES) {
  console.log(`npx wrangler r2 object put ${BUCKET}/models/${MODEL_ID}/${file} --file llm-assets/models/${MODEL_ID}/${file} --remote`);
}
console.log(`npx wrangler r2 bucket cors set ${BUCKET} --file llm-assets/cors.json`);

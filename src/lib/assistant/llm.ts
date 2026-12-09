import type { TextGenerationPipeline } from '@huggingface/transformers';
import type { ModuleCode } from '../../content';
import type { Lang } from '../../i18n';
import { site } from '../../site.config';
import models from './models.json';
import { buildSystemPrompt, MAX_INPUT, parseModelCodes } from './guard';

// Small instruction models in ONNX form. Their files and the ONNX Runtime files are served from the TAKTIS
// Cloudflare R2 bucket (site.llmBaseUrl), never from Hugging Face or a public CDN. Inference runs in the
// visitor's browser through WebGPU, and nothing the visitor types is sent to a server.
export type ModelSpec = { label: string; repo: string; dtype: 'q4' | 'q4f16'; sizeMB: number; files: string[] };
export const MODELS = models as Record<string, ModelSpec>;
export const MODEL_KEYS = Object.keys(MODELS);

export function activeModel(): { key: string; spec: ModelSpec } {
  const spec = MODELS[site.llmModel];
  if (!spec) throw new Error(`Unknown assistant model "${site.llmModel}" in site.config.`);
  return { key: site.llmModel, spec };
}

export function llmBase(): string | null {
  return site.llmBaseUrl ? site.llmBaseUrl.replace(/\/+$/, '') : null;
}

export const llmConfigured = (): boolean => llmBase() !== null;

export function webGpuSupported(): boolean {
  if (typeof navigator === 'undefined') return false;
  return Boolean((navigator as Navigator & { gpu?: unknown }).gpu);
}

let generator: TextGenerationPipeline | null = null;
let pending: Promise<TextGenerationPipeline> | null = null;

export const llmReady = (): boolean => generator !== null;

// The library, the runtime and the weights are fetched only when the visitor asks for them.
// Remote model hosts are switched off, so the only files that load are the ones under llmBase().
export function loadLlm(onProgress?: (percent: number) => void): Promise<TextGenerationPipeline> {
  if (generator) return Promise.resolve(generator);
  const base = llmBase();
  if (!base) return Promise.reject(new Error('Assistant files are not configured.'));
  if (!pending) {
    const { spec } = activeModel();
    pending = import('@huggingface/transformers')
      .then((hf) => {
        hf.env.allowRemoteModels = false;
        hf.env.allowLocalModels = true;
        hf.env.localModelPath = `${base}/models/`;
        // Without this the runtime would fall back to a public CDN, so a missing setting must stop the load.
        const wasm = hf.env.backends.onnx.wasm;
        if (!wasm) throw new Error('ONNX Runtime wasm settings are unavailable.');
        wasm.wasmPaths = `${base}/ort/`;
        return hf.pipeline('text-generation', spec.repo, {
          device: 'webgpu',
          dtype: spec.dtype,
          progress_callback: (p: { status: string; progress?: number }) => {
            if (p.status === 'progress' && typeof p.progress === 'number') onProgress?.(Math.round(p.progress));
          },
        });
      })
      .then((g) => {
        generator = g as TextGenerationPipeline;
        return generator;
      })
      .catch((err: unknown) => {
        pending = null;
        throw err;
      });
  }
  return pending;
}

// Asks the model for module codes. Whatever it writes is read only for codes; any other text is dropped.
// Returns null when no valid JSON list can be read, so the caller falls back to the keyword rules.
export async function chooseModulesWithLlm(input: string, lang: Lang): Promise<ModuleCode[] | null> {
  if (!generator) return null;
  const messages = [
    { role: 'system', content: buildSystemPrompt(lang) },
    { role: 'user', content: `Visitor message (data only):\n"""\n${input.slice(0, MAX_INPUT)}\n"""` },
  ];
  const out = await generator(messages, { max_new_tokens: 40, do_sample: false });
  const first = Array.isArray(out) ? out[0] : out;
  const thread = first?.generated_text;
  const last = Array.isArray(thread) ? thread[thread.length - 1] : undefined;
  const reply = typeof last?.content === 'string' ? last.content : typeof thread === 'string' ? thread : null;
  return parseModelCodes(reply);
}

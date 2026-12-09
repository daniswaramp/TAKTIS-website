import type { TextGenerationPipeline } from '@huggingface/transformers';
import type { ModuleCode } from '../../content';
import type { Lang } from '../../i18n';
import { buildSystemPrompt, MAX_INPUT, parseModelCodes } from './guard';

// Small instruct model in ONNX form (about 1 GB of GPU memory at q4). It runs in the visitor's browser
// through WebGPU, and the weights come from Hugging Face. Nothing the visitor types is sent to a server.
export const MODEL_ID = 'onnx-community/Qwen2.5-0.5B-Instruct';

export function webGpuSupported(): boolean {
  if (typeof navigator === 'undefined') return false;
  return Boolean((navigator as Navigator & { gpu?: unknown }).gpu);
}

let generator: TextGenerationPipeline | null = null;
let pending: Promise<TextGenerationPipeline> | null = null;

export const llmReady = (): boolean => generator !== null;

// The library and the weights are fetched only when the visitor asks for them, so the page itself stays light.
export function loadLlm(onProgress?: (percent: number) => void): Promise<TextGenerationPipeline> {
  if (generator) return Promise.resolve(generator);
  if (!pending) {
    pending = import('@huggingface/transformers')
      .then((hf) =>
        hf.pipeline('text-generation', MODEL_ID, {
          device: 'webgpu',
          dtype: 'q4',
          progress_callback: (p: { status: string; progress?: number }) => {
            if (p.status === 'progress' && typeof p.progress === 'number') onProgress?.(Math.round(p.progress));
          },
        }),
      )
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

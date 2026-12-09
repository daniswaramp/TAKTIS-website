import { describe, expect, it } from 'vitest';
import { activeModel, llmBase, llmConfigured, loadLlm, MODEL_KEYS, MODELS } from './llm';

// The site ships with no base URL, so the local AI must stay off and never reach a remote host.
describe('local model configuration', () => {
  it('is off until a base URL is set in site.config', () => {
    expect(llmConfigured()).toBe(false);
    expect(llmBase()).toBeNull();
  });

  it('refuses to load without a base URL instead of falling back to a public host', async () => {
    await expect(loadLlm()).rejects.toThrow(/not configured/);
  });

  it('the configured model exists in the catalogue', () => {
    expect(MODEL_KEYS).toEqual(['gemma-3-270m', 'qwen2.5-0.5b', 'llama-3.2-1b']);
    expect(activeModel().spec).toBe(MODELS['gemma-3-270m']);
  });

  it('every catalogue entry lists its config, tokenizer and the main model file', () => {
    for (const spec of Object.values(MODELS)) {
      expect(spec.files).toEqual(expect.arrayContaining(['config.json', 'tokenizer.json']));
      expect(spec.files.some((f) => f.startsWith('onnx/model_') && f.endsWith('.onnx'))).toBe(true);
      expect(spec.repo).toMatch(/^onnx-community\//);
    }
  });
});

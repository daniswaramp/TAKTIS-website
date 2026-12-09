import { describe, expect, it } from 'vitest';
import { llmBase, llmConfigured, loadLlm, MODEL_FILES } from './llm';

// The site ships with no model base URL, so the local AI must stay off and never reach a remote host.
describe('local model configuration', () => {
  it('is off until a base URL is set in site.config', () => {
    expect(llmConfigured()).toBe(false);
    expect(llmBase()).toBeNull();
  });

  it('refuses to load without a base URL instead of falling back to a public host', async () => {
    await expect(loadLlm()).rejects.toThrow(/not configured/);
  });

  it('lists the model files the loader and the upload script both use', () => {
    expect(MODEL_FILES).toContain('onnx/model_q4.onnx');
    expect(MODEL_FILES).toContain('tokenizer.json');
  });
});

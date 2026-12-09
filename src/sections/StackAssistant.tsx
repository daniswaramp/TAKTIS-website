import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { ModuleCode } from '../content';
import { useContent, useLang } from '../i18n';
import { stackCatalogue } from '../lib/assistant/catalogue';
import { checkScope, matchModules, MAX_INPUT, type ScopeReason } from '../lib/assistant/guard';
import { chooseModulesWithLlm, llmConfigured, llmReady, loadLlm, webGpuSupported } from '../lib/assistant/llm';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { site } from '../site.config';

type LlmState = 'checking' | 'off' | 'unsupported' | 'idle' | 'loading' | 'ready' | 'failed';
type Result =
  | { kind: 'refused'; reason: ScopeReason }
  | { kind: 'stack'; codes: ModuleCode[]; source: 'rules' | 'ai' }
  | { kind: 'none' };

// Asks a visitor's business problem which TAKTIS modules fit. Keywords always answer; the local model, when the
// visitor turns it on, only chooses among the same module codes.
export function StackAssistant() {
  const c = useContent();
  const { lang } = useLang();
  const t = c.assistant;
  const [text, setText] = useState('');
  const [llm, setLlm] = useState<LlmState>('checking');
  const [percent, setPercent] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const latest = useRef(0);

  // Checked after mount only, so the pre-rendered HTML shows no model status it cannot know yet.
  useEffect(() => {
    setLlm(!llmConfigured() ? 'off' : llmReady() ? 'ready' : webGpuSupported() ? 'idle' : 'unsupported');
  }, []);

  const catalogue = stackCatalogue(lang);
  const byCode = new Map(catalogue.map((m) => [m.code, m]));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = text.trim();
    const run = ++latest.current;
    const scope = checkScope(input);
    if (!scope.ok) {
      setResult({ kind: 'refused', reason: scope.reason });
      return;
    }
    const rules = matchModules(input);
    setResult(rules.length ? { kind: 'stack', codes: rules, source: 'rules' } : { kind: 'none' });
    if (llm !== 'ready') return;
    try {
      const picked = await chooseModulesWithLlm(input, lang);
      if (run !== latest.current) return; // a newer question has been asked
      if (picked && picked.length) setResult({ kind: 'stack', codes: picked, source: 'ai' });
      else if (!rules.length) setResult({ kind: 'none' });
    } catch {
      if (run === latest.current) setLlm('failed');
    }
  }

  async function enable() {
    setLlm('loading');
    setPercent(0);
    try {
      await loadLlm((progress) => setPercent(Math.round(progress * 100)));
      setLlm('ready');
    } catch {
      setLlm('failed');
    }
  }

  const refusal =
    result?.kind === 'refused'
      ? result.reason === 'empty'
        ? t.refused.empty
        : result.reason === 'too-long'
          ? t.refused.tooLong
          : t.refused.offTopic
      : null;

  const picked = result?.kind === 'stack' ? result.codes.map((code) => byCode.get(code)).filter((m) => m !== undefined) : [];
  const waMessage = `${t.whatsappLead} ${picked.map((m) => m.title).join(', ')}.`;

  return (
    <section id="asisten-stack" aria-labelledby="asisten-stack-title" className="mx-auto max-w-4xl px-4 py-12">
      <p className="font-sans text-sm font-semibold uppercase tracking-wide text-logo-teal">{t.eyebrow}</p>
      <h2 id="asisten-stack-title" className="mt-2 text-2xl">{t.title}</h2>
      <p className="mt-2 max-w-2xl font-sans text-body">{t.lede}</p>

      <form onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="asisten-input" className="block font-sans text-sm font-semibold text-deep-navy">
            {t.inputLabel}
          </label>
          <textarea
            id="asisten-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={MAX_INPUT}
            rows={2}
            placeholder={t.placeholder}
            className="mt-1 w-full rounded-g2-sm border border-border bg-white px-4 py-3 font-sans text-body"
          />
        </div>
        <button type="submit" className="btn-micro inline-flex justify-center rounded-g2-sm bg-bright-teal px-5 py-3 font-sans text-sm font-semibold text-deep-navy">
          {t.submit}
        </button>
      </form>

      <div className="mt-3 font-sans text-sm text-body">
        {llm === 'unsupported' && <p>{t.llm.unsupported}</p>}
        {llm === 'idle' && (
          <div className="flex flex-col gap-2">
            <button type="button" onClick={enable} className="self-start rounded-g2-sm border border-border bg-white px-4 py-2 font-sans text-sm font-semibold text-deep-navy">
              {t.llm.enable}
            </button>
            <p>{t.llm.enableNote}</p>
          </div>
        )}
        {llm === 'loading' && <p role="status">{t.llm.loading.replace('{percent}', String(percent))}</p>}
        {llm === 'ready' && <p role="status">{t.llm.ready}</p>}
        {llm === 'failed' && <p role="alert">{t.llm.failed}</p>}
      </div>

      <div aria-live="polite" className="mt-6">
        {refusal && <p className="font-sans text-body">{refusal}</p>}
        {result?.kind === 'none' && <p className="font-sans text-body">{t.noMatch}</p>}
        {result?.kind === 'stack' && (
          <div>
            <h3 className="text-lg">{t.resultTitle}</h3>
            <p className="mt-1 font-sans text-sm text-body">{result.source === 'ai' ? t.source.ai : t.source.rules}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {picked.map((m) => (
                <li key={m.code} className="rounded-g2-sm border border-border bg-white p-4">
                  <p className="font-sans text-xs font-semibold text-logo-teal">{m.code}</p>
                  <p className="font-sans font-semibold text-deep-navy">{m.title}</p>
                  <p className="mt-1 font-sans text-sm text-body">{m.summary}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 font-sans text-sm text-body">{t.disclaimer}</p>
            <a
              href={buildWhatsAppUrl(site.whatsapp, waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-micro mt-4 inline-flex rounded-g2-sm bg-logo-teal px-5 py-3 font-sans text-sm font-bold text-white"
            >
              {t.whatsapp}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

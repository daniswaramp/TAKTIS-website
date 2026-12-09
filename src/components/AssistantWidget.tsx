import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import type { ModuleCode } from '../content';
import { useContent, useLang } from '../i18n';
import { stackCatalogue } from '../lib/assistant/catalogue';
import { MAX_INPUT, type ScopeReason } from '../lib/assistant/guard';
import { chooseModulesWithLlm, llmConfigured, llmReady, loadLlm, webGpuSupported } from '../lib/assistant/llm';
import { answerFor, type Answer } from '../lib/assistant/route';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { site } from '../site.config';

// A floating assistant on every page. It answers with page links, plan prices and module cards, all taken from
// the content files. Free text goes through the same guardrails as the homepage tool (see src/lib/assistant).
type LlmState = 'checking' | 'off' | 'unsupported' | 'idle' | 'loading' | 'ready' | 'failed';
type Msg =
  | { id: number; from: 'user' | 'bot'; text: string }
  | { id: number; from: 'bot'; answer: Answer; source: 'rules' | 'ai' };

const PANEL_ID = 'asisten-taktis';
const TITLE_ID = 'asisten-taktis-title';

export function AssistantWidget() {
  const c = useContent();
  const { lang } = useLang();
  const t = c.assistant;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [llm, setLlm] = useState<LlmState>('checking');
  const [percent, setPercent] = useState(0);
  const nextId = useRef(1);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const mounted = useRef(false);

  // Checked after mount only, so the pre-rendered HTML shows no model state it cannot know yet.
  useEffect(() => {
    setLlm(!llmConfigured() ? 'off' : llmReady() ? 'ready' : webGpuSupported() ? 'idle' : 'unsupported');
  }, []);

  // Focus goes into the panel on open and back to the launcher on close (keyboard and screen reader users).
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (open) input.current?.focus();
    else launcher.current?.focus();
  }, [open]);

  function setPanel(next: boolean) {
    setOpen(next);
    if (next && msgs.length === 0) push('bot', t.greeting);
  }

  function push(from: 'user' | 'bot', value: string) {
    setMsgs((prev) => [...prev, { id: nextId.current++, from, text: value }]);
  }

  function pushAnswer(answer: Answer, source: 'rules' | 'ai') {
    setMsgs((prev) => [...prev, { id: nextId.current++, from: 'bot', answer, source }]);
  }

  function refusalText(reason: ScopeReason): string {
    if (reason === 'empty') return t.refused.empty;
    if (reason === 'too-long') return t.refused.tooLong;
    return t.refused.offTopic;
  }

  async function send(raw: string) {
    const value = raw.trim();
    if (busy) return;
    setText('');
    if (!value) {
      push('bot', refusalText('empty'));
      return;
    }
    push('user', value.slice(0, MAX_INPUT));
    const answer = answerFor(value, lang);
    if (answer.refused) {
      push('bot', refusalText(answer.refused));
      return;
    }
    let codes: ModuleCode[] = answer.codes;
    let source: 'rules' | 'ai' = 'rules';
    if (llm === 'ready') {
      setBusy(true);
      try {
        const picked = await chooseModulesWithLlm(value, lang);
        if (picked && picked.length) {
          codes = picked;
          source = 'ai';
        }
      } catch {
        setLlm('failed');
      } finally {
        setBusy(false);
      }
    }
    if (!answer.links.length && !codes.length) {
      push('bot', t.noMatch);
      return;
    }
    pushAnswer({ ...answer, codes }, source);
  }

  async function enable() {
    setLlm('loading');
    setPercent(0);
    try {
      await loadLlm((p) => setPercent(p));
      setLlm('ready');
    } catch {
      setLlm('failed');
    }
  }

  function onPanelKey(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape') setPanel(false);
  }

  const chips: { label: string; text: string }[] = [
    { label: t.chips.services, text: t.chips.services },
    { label: t.chips.plans, text: t.chips.plans },
    { label: t.chips.solutions, text: t.chips.solutions },
    { label: t.chips.contact, text: t.chips.contact },
  ];

  return (
    <>
      <button
        ref={launcher}
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={t.launcherAria}
        onClick={() => setPanel(!open)}
        className="fixed bottom-20 right-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-full bg-deep-navy px-5 py-3 font-sans text-sm font-bold text-white shadow-lg transition-colors hover:bg-logo-teal md:bottom-6 md:right-6"
      >
        {t.launcher}
      </button>

      {open && (
        <div
          id={PANEL_ID}
          role="dialog"
          aria-modal="false"
          aria-labelledby={TITLE_ID}
          onKeyDown={onPanelKey}
          className="fixed inset-x-3 bottom-3 z-50 flex max-h-[80dvh] flex-col rounded-g2 border border-border bg-white shadow-xl sm:inset-x-auto sm:bottom-24 sm:right-6 sm:w-[24rem] md:bottom-24"
        >
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
            <h2 id={TITLE_ID} className="font-sans text-base font-bold text-deep-navy">{t.title}</h2>
            <button
              type="button"
              onClick={() => setPanel(false)}
              className="min-h-11 min-w-11 rounded-g2-sm px-3 font-sans text-sm font-semibold text-deep-navy"
            >
              {t.close}
            </button>
          </div>

          <LlmRow state={llm} percent={percent} onEnable={enable} />

          <div role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
            {msgs.map((m) =>
              m.from === 'user' ? (
                <p key={m.id} className="ml-auto max-w-[85%] rounded-g2-sm bg-deep-navy px-3 py-2 font-sans text-sm text-white">
                  {m.text}
                </p>
              ) : 'text' in m ? (
                <p key={m.id} className="max-w-[90%] rounded-g2-sm border border-border bg-white px-3 py-2 font-sans text-sm text-body">
                  {m.text}
                </p>
              ) : (
                <AnswerView key={m.id} answer={m.answer} source={m.source} onNavigate={() => setPanel(false)} />
              ),
            )}
            {busy && <p role="status" className="font-sans text-sm text-body">…</p>}
          </div>

          <div className="border-t border-border px-4 py-3">
            <p id="asisten-chips-label" className="sr-only">{t.quickChoices}</p>
            <ul aria-labelledby="asisten-chips-label" className="mb-3 flex flex-wrap gap-2">
              {chips.map((ch) => (
                <li key={ch.label}>
                  <button
                    type="button"
                    onClick={() => send(ch.text)}
                    className="min-h-11 rounded-full border border-border bg-white px-3 py-2 font-sans text-sm font-semibold text-deep-navy"
                  >
                    {ch.label}
                  </button>
                </li>
              ))}
            </ul>
            <form
              onSubmit={(e: FormEvent<HTMLFormElement>) => {
                e.preventDefault();
                send(text);
              }}
              className="flex gap-2"
            >
              <label htmlFor="asisten-input" className="sr-only">{t.inputLabel}</label>
              <input
                ref={input}
                id="asisten-input"
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={MAX_INPUT}
                placeholder={t.placeholder}
                autoComplete="off"
                className="min-h-11 min-w-0 flex-1 rounded-g2-sm border border-border bg-white px-3 py-2 font-sans text-sm text-body"
              />
              <button
                type="submit"
                disabled={busy}
                className="min-h-11 rounded-g2-sm bg-bright-teal px-4 py-2 font-sans text-sm font-semibold text-deep-navy disabled:opacity-60"
              >
                {t.send}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

function LlmRow({ state, percent, onEnable }: { state: LlmState; percent: number; onEnable: () => void }) {
  const t = useContent().assistant.llm;
  if (state === 'off' || state === 'checking') return null;
  return (
    <div className="border-b border-border px-4 py-2 font-sans text-xs text-body">
      {state === 'unsupported' && <p>{t.unsupported}</p>}
      {state === 'idle' && (
        <div className="flex flex-col gap-2">
          <button type="button" onClick={onEnable} className="min-h-11 self-start rounded-g2-sm border border-border bg-white px-3 py-2 font-semibold text-deep-navy">
            {t.enable}
          </button>
          <p>{t.enableNote}</p>
        </div>
      )}
      {state === 'loading' && <p role="status">{t.loading.replace('{percent}', String(percent))}</p>}
      {state === 'ready' && <p role="status">{t.ready}</p>}
      {state === 'failed' && <p role="alert">{t.failed}</p>}
    </div>
  );
}

function AnswerView({ answer, source, onNavigate }: { answer: Answer; source: 'rules' | 'ai'; onNavigate: () => void }) {
  const { lang } = useLang();
  const c = useContent();
  const t = c.assistant;
  const byCode = new Map(stackCatalogue(lang).map((m) => [m.code, m]));
  const modules = answer.codes.map((code) => byCode.get(code)).filter((m) => m !== undefined);
  const waMessage = `${t.whatsappLead} ${modules.map((m) => m.title).join(', ')}.`;
  return (
    <div className="max-w-[95%] space-y-3 rounded-g2-sm border border-border bg-white px-3 py-3 font-sans text-sm text-body">
      {answer.links.length > 0 && (
        <div>
          <p className="font-semibold text-deep-navy">{t.linksLead}</p>
          <ul className="mt-1 space-y-1">
            {answer.links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={onNavigate} className="font-semibold text-logo-teal underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {answer.plans && (
        <div>
          <p className="font-semibold text-deep-navy">{t.plansLead}</p>
          <ul className="mt-1 space-y-1">
            {c.plans.map((p) => (
              <li key={p.id}>
                <span className="font-semibold">{p.name}</span>: {p.priceFrom}
              </li>
            ))}
          </ul>
        </div>
      )}
      {modules.length > 0 && (
        <div>
          <p className="font-semibold text-deep-navy">{t.stackLead}</p>
          <p className="text-xs text-body">{source === 'ai' ? t.stackSource.ai : t.stackSource.rules}</p>
          <ul className="mt-1 space-y-2">
            {modules.map((m) => (
              <li key={m.code}>
                <span className="font-semibold text-deep-navy">{m.title}</span>
                <span className="block text-xs text-body">{m.summary}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-body">{t.disclaimer}</p>
          <a
            href={buildWhatsAppUrl(site.whatsapp, waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 items-center rounded-g2-sm bg-logo-teal px-4 py-2 font-bold text-white"
          >
            {t.whatsapp}
          </a>
        </div>
      )}
    </div>
  );
}

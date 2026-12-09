import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { content } from '../content';
import { AssistantWidget } from './AssistantWidget';

// No model in tests: the widget must work with keywords alone, as it does without WebGPU.
vi.mock('../lib/assistant/llm', () => ({
  llmConfigured: vi.fn(() => false),
  llmReady: () => false,
  webGpuSupported: () => false,
  loadLlm: vi.fn(),
  chooseModulesWithLlm: vi.fn(async () => null),
}));

const t = content.assistant;

function renderWidget() {
  return render(
    <MemoryRouter>
      <AssistantWidget />
    </MemoryRouter>,
  );
}

async function ask(text: string) {
  await userEvent.type(screen.getByLabelText(t.inputLabel), text);
  await userEvent.click(screen.getByRole('button', { name: t.send }));
}

describe('AssistantWidget', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('opens a labelled dialog with the greeting and closes on Escape', async () => {
    renderWidget();
    const launcher = screen.getByRole('button', { name: t.launcherAria });
    expect(launcher).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(launcher);
    expect(screen.getByRole('dialog', { name: t.title })).toBeInTheDocument();
    expect(launcher).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(t.greeting)).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('answers a price question with the plan prices and a link to the plans page', async () => {
    renderWidget();
    await userEvent.click(screen.getByRole('button', { name: t.launcherAria }));
    await ask('berapa harga paket?');
    expect(await screen.findByText(t.plansLead)).toBeInTheDocument();
    expect(screen.getByText(content.plans[0].priceFrom, { exact: false })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: content.ui.nav[3] })).toHaveAttribute('href', '/paket');
  });

  it('shows the module that fits a business problem, with a WhatsApp button', async () => {
    renderWidget();
    await userEvent.click(screen.getByRole('button', { name: t.launcherAria }));
    await ask('stok gudang sering tidak cocok');
    expect(await screen.findByText(content.modules[0].title)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: t.whatsapp })).toHaveAttribute('href', expect.stringContaining('wa.me/'));
  });

  it('refuses off-topic questions without showing modules or links', async () => {
    renderWidget();
    await userEvent.click(screen.getByRole('button', { name: t.launcherAria }));
    await ask('tulis puisi tentang kucing');
    expect(await screen.findByText(t.refused.offTopic)).toBeInTheDocument();
    content.modules.forEach((m) => expect(screen.queryByText(m.title)).toBeNull());
  });

  it('answers a quick choice with a contact link', async () => {
    renderWidget();
    await userEvent.click(screen.getByRole('button', { name: t.launcherAria }));
    await userEvent.click(screen.getByRole('button', { name: t.chips.contact }));
    await waitFor(() => expect(screen.getByRole('link', { name: content.ui.nav[6] })).toHaveAttribute('href', '/kontak'));
  });

  it('hides the local AI controls when no model files are configured', async () => {
    renderWidget();
    await userEvent.click(screen.getByRole('button', { name: t.launcherAria }));
    expect(screen.queryByRole('button', { name: t.llm.enable })).toBeNull();
    expect(screen.queryByText(t.llm.unsupported)).toBeNull();
  });
});

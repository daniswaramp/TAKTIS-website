import '@measured/puck/puck.css';
import '../styles/puck-crystal.css';
import { Puck, type Data } from '@measured/puck';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../content';
import { contentEn } from '../content.en';
import type { Lang } from '../i18n';
import { pages as builtInPages } from '../lib/pages';
import { BlockThumbnail } from '../puck/BlockThumbnail';
import { puckConfig } from '../puck/config';
import { getDefaultPuckData, PUCK_PAGES, type NavItem } from '../puck/defaults';

type LeadRow = {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  lang: string;
  created_at: string;
};

const defaultNavFor = (l: Lang): NavItem[] => {
  const c = l === 'en' ? contentEn : content;
  return builtInPages.map((p, i) => ({ id: p.id, label: c.ui.nav[i], href: p.path, children: [] }));
};

export default function AdminPage() {
  const [tab, setTab] = useState<'editor' | 'nav' | 'leads'>('editor');
  const [slug, setSlug] = useState<string>('beranda');
  const [lang, setLang] = useState<Lang>('id');
  const [customSlugs, setCustomSlugs] = useState<string[]>([]);
  const [newSlugInput, setNewSlugInput] = useState('');
  const [showNewPage, setShowNewPage] = useState(false);

  const [puckData, setPuckData] = useState<Data>(() => getDefaultPuckData('beranda', 'id') as Data);
  const [source, setSource] = useState<'default' | 'd1'>('default');
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [navItems, setNavItems] = useState<NavItem[]>(() => defaultNavFor('id'));
  const [navSaving, setNavSaving] = useState(false);

  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [search, setSearch] = useState('');

  const loadAllSlugs = useCallback(async (targetLang: Lang) => {
    try {
      const res = await fetch(`/api/pages?lang=${targetLang}`);
      if (res.ok) {
        const json = (await res.json()) as { ok?: boolean; pages?: { slug: string }[] };
        if (json.ok && Array.isArray(json.pages)) {
          const builtIn = new Set(PUCK_PAGES.map((p) => p.slug));
          setCustomSlugs(json.pages.map((p) => p.slug).filter((s) => !builtIn.has(s)));
        }
      }
    } catch {
      // Ignore locally without D1.
    }
  }, []);

  const loadPage = useCallback(async (targetSlug: string, targetLang: Lang) => {
    setLoading(true);
    setStatusMsg(null);
    const fallback = getDefaultPuckData(targetSlug, targetLang) as Data;
    try {
      const res = await fetch(`/api/pages?slug=${encodeURIComponent(targetSlug)}&lang=${targetLang}`);
      if (res.ok) {
        const json = (await res.json()) as { ok?: boolean; page?: { puck_data?: Data } | null };
        if (json.ok && json.page?.puck_data) {
          setPuckData(json.page.puck_data);
          setSource('d1');
          setLoading(false);
          return;
        }
      }
    } catch {
      // Fall back to built-in default when running locally without D1.
    }
    setPuckData(fallback);
    setSource('default');
    setLoading(false);
  }, []);

  const loadNav = useCallback(async (targetLang: Lang) => {
    try {
      const res = await fetch(`/api/site?lang=${targetLang}`);
      if (res.ok) {
        const json = (await res.json()) as { ok?: boolean; nav?: NavItem[] | null };
        if (json.ok && Array.isArray(json.nav) && json.nav.length > 0) {
          setNavItems(json.nav);
          return;
        }
      }
    } catch {
      // Ignore locally.
    }
    setNavItems(defaultNavFor(targetLang));
  }, []);

  const loadLeads = useCallback(async () => {
    setLeadsLoading(true);
    try {
      const res = await fetch('/api/leads');
      if (res.ok) {
        const json = (await res.json()) as { ok?: boolean; leads?: LeadRow[] };
        if (json.ok && Array.isArray(json.leads)) setLeads(json.leads);
      }
    } catch {
      setLeads([]);
    }
    setLeadsLoading(false);
  }, []);

  useEffect(() => {
    loadAllSlugs(lang);
    loadPage(slug, lang);
    loadNav(lang);
  }, [slug, lang, loadAllSlugs, loadPage, loadNav]);

  useEffect(() => {
    if (tab === 'leads') loadLeads();
  }, [tab, loadLeads]);

  const handlePublish = async (data: Data) => {
    setStatusMsg('Menyimpan ke Cloudflare D1...');
    try {
      const res = await fetch('/api/pages', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, lang, puck_data: data }),
      });
      if (res.ok) {
        setPuckData(data);
        setSource('d1');
        loadAllSlugs(lang);
        setStatusMsg('Berhasil dipublikasikan ke Cloudflare D1.');
        return;
      }
      const err = (await res.json().catch(() => ({}))) as { error?: string };
      setStatusMsg(`Gagal menyimpan (${err.error ?? res.status}).`);
    } catch {
      setStatusMsg('Gagal terhubung ke /api/pages.');
    }
  };

  const handleReset = async () => {
    setStatusMsg('Mengembalikan ke bawaan...');
    try {
      await fetch(`/api/pages?slug=${encodeURIComponent(slug)}&lang=${lang}`, { method: 'DELETE' });
    } catch {
      // Ignore locally.
    }
    setPuckData(getDefaultPuckData(slug, lang) as Data);
    setSource('default');
    setStatusMsg('Dikembalikan ke tata letak bawaan.');
  };

  const handleCreatePage = () => {
    const clean = newSlugInput.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
    if (!clean || clean === 'admin' || clean === 'api') {
      setStatusMsg('Gunakan slug huruf kecil/angka/tanda hubung (selain admin/api).');
      return;
    }
    if (!PUCK_PAGES.some((p) => p.slug === clean) && !customSlugs.includes(clean)) {
      setCustomSlugs((prev) => [...prev, clean]);
    }
    setSlug(clean);
    setNewSlugInput('');
    setShowNewPage(false);
    setStatusMsg(`Halaman /${clean} siap diedit. Klik Publish untuk menyimpan ke D1.`);
  };

  const handleSaveNav = async () => {
    setNavSaving(true);
    setStatusMsg('Menyimpan menu navigasi...');
    try {
      const res = await fetch('/api/site', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, nav: navItems }),
      });
      setStatusMsg(res.ok ? `Menu navigasi (${lang.toUpperCase()}) tersimpan ke D1.` : 'Gagal menyimpan menu navigasi.');
    } catch {
      setStatusMsg('Gagal terhubung ke /api/site.');
    }
    setNavSaving(false);
  };

  const allPageOptions = [
    ...PUCK_PAGES,
    ...customSlugs.map((s) => ({ slug: s, label: `Custom: /${s}`, path: `/${s}` })),
  ];

  const filteredLeads = leads.filter((l) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return l.name.toLowerCase().includes(q) || l.email.toLowerCase().includes(q) || l.phone.toLowerCase().includes(q) || l.message.toLowerCase().includes(q);
  });

  return (
    <div className="taktis-puck-shell min-h-screen bg-canvas font-sans text-deep-navy">
      <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 border-b border-white/90 bg-white/60 px-4 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Link to="/" className="font-display text-base font-extrabold tracking-tight text-deep-navy">
            TAKTIS <span className="font-mono text-xs font-semibold text-logo-teal">STUDIO</span>
          </Link>
          <div className="flex rounded-full border border-white/90 bg-white/60 p-0.5 text-xs font-semibold shadow-sm backdrop-blur">
            <button
              type="button"
              onClick={() => setTab('editor')}
              className={`rounded-full px-3.5 py-1.5 transition ${tab === 'editor' ? 'bg-deep-navy text-white shadow-sm' : 'text-body hover:text-deep-navy'}`}
            >
              Visual Editor
            </button>
            <button
              type="button"
              onClick={() => setTab('nav')}
              className={`rounded-full px-3.5 py-1.5 transition ${tab === 'nav' ? 'bg-deep-navy text-white shadow-sm' : 'text-body hover:text-deep-navy'}`}
            >
              Menus &amp; Dropdowns
            </button>
            <button
              type="button"
              onClick={() => setTab('leads')}
              className={`rounded-full px-3.5 py-1.5 transition ${tab === 'leads' ? 'bg-deep-navy text-white shadow-sm' : 'text-body hover:text-deep-navy'}`}
            >
              CRM Leads
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {tab === 'editor' && (
            <>
              <select
                aria-label="Select page"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="rounded-g2-sm border border-border bg-white/80 px-2.5 py-1.5 font-medium text-deep-navy"
              >
                {allPageOptions.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setShowNewPage((v) => !v)}
                className="rounded-g2-sm border border-logo-teal/40 bg-teal-50/70 px-2.5 py-1.5 font-semibold text-logo-teal hover:bg-teal-50"
              >
                + New Page
              </button>
            </>
          )}

          {tab !== 'leads' && (
            <div className="flex rounded-full border border-border bg-white/70 p-0.5 font-semibold">
              {(['id', 'en'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`rounded-full px-2.5 py-1 uppercase ${lang === l ? 'bg-logo-teal text-white' : 'text-body'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          )}

          {tab === 'editor' && (
            <>
              <span className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold ${source === 'd1' ? 'bg-teal-50 text-logo-teal' : 'bg-white/80 text-body'}`}>
                {source === 'd1' ? 'D1 Published' : 'Default'}
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-g2-sm border border-border bg-white/80 px-3 py-1.5 font-semibold text-deep-navy hover:bg-white"
              >
                Reset Default
              </button>
              <Link
                to={allPageOptions.find((p) => p.slug === slug)?.path ?? `/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-g2-sm border border-border bg-white/80 px-3 py-1.5 font-semibold text-logo-teal hover:bg-white"
              >
                View Live ↗
              </Link>
            </>
          )}
        </div>
      </header>

      {showNewPage && tab === 'editor' && (
        <div className="flex flex-wrap items-center gap-2 border-b border-border bg-white/80 px-4 py-2.5 text-xs backdrop-blur">
          <span className="font-mono font-semibold text-logo-teal">New Page URL: /</span>
          <input
            type="text"
            value={newSlugInput}
            onChange={(e) => setNewSlugInput(e.target.value)}
            placeholder="promo-umkm"
            className="rounded-g2-sm border border-border bg-white px-2.5 py-1 text-xs"
          />
          <button type="button" onClick={handleCreatePage} className="rounded-g2-sm bg-logo-teal px-3 py-1 font-bold text-white">
            Create Page
          </button>
          <button type="button" onClick={() => setShowNewPage(false)} className="px-2 py-1 text-body">
            Cancel
          </button>
        </div>
      )}

      {statusMsg && (
        <div className="border-b border-border bg-teal-50/90 px-4 py-2 text-xs font-medium text-deep-navy">
          {statusMsg}
        </div>
      )}

      {tab === 'editor' ? (
        loading ? (
          <div className="p-8 text-center text-sm text-body">Memuat tata letak halaman...</div>
        ) : (
          <Puck
            key={`${slug}-${lang}-${source}`}
            config={puckConfig}
            data={puckData}
            onPublish={handlePublish}
            overrides={{
              componentItem: ({ name }) => (
                <BlockThumbnail name={name} label={puckConfig.components[name]?.label ?? name} />
              ),
            }}
          />
        )
      ) : tab === 'nav' ? (
        <div className="mx-auto max-w-4xl px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Navigation &amp; Dropdown Menus ({lang.toUpperCase()})</h1>
              <p className="mt-1 text-sm text-body">Kelola tautan navbar utama dan sub-menu dropdown yang tampil di website.</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setNavItems((prev) => [...prev, { id: `nav-${Date.now()}`, label: 'Menu Baru', href: '/promo', children: [] }])}
                className="rounded-g2-sm border border-border bg-white px-3.5 py-2 text-xs font-semibold text-deep-navy"
              >
                + Add Top Link
              </button>
              <button
                type="button"
                disabled={navSaving}
                onClick={handleSaveNav}
                className="rounded-g2-sm bg-logo-teal px-4 py-2 text-xs font-bold text-white"
              >
                {navSaving ? 'Saving...' : 'Save Menu'}
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {navItems.map((item, idx) => (
              <div key={item.id} className="rounded-g2-md border border-white/90 bg-white/75 p-4 shadow-sm backdrop-blur-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) => setNavItems((prev) => prev.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)))}
                    placeholder="Label"
                    className="rounded-g2-sm border border-border bg-white px-3 py-1.5 text-sm font-semibold"
                  />
                  <input
                    type="text"
                    value={item.href}
                    onChange={(e) => setNavItems((prev) => prev.map((x, i) => (i === idx ? { ...x, href: e.target.value } : x)))}
                    placeholder="/path"
                    className="rounded-g2-sm border border-border bg-white px-3 py-1.5 font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setNavItems((prev) =>
                        prev.map((x, i) =>
                          i === idx
                            ? { ...x, children: [...(x.children ?? []), { id: `sub-${Date.now()}`, label: 'Sub-menu', href: '/promo' }] }
                            : x
                        )
                      )
                    }
                    className="rounded-g2-sm border border-logo-teal/40 bg-teal-50/70 px-2.5 py-1.5 text-xs font-semibold text-logo-teal"
                  >
                    + Dropdown Item
                  </button>
                  <button
                    type="button"
                    onClick={() => setNavItems((prev) => prev.filter((_, i) => i !== idx))}
                    className="ml-auto rounded-g2-sm border border-rose-200 px-2.5 py-1.5 text-xs text-rose-600"
                  >
                    Delete
                  </button>
                </div>

                {Array.isArray(item.children) && item.children.length > 0 && (
                  <div className="mt-3 space-y-2 border-l-2 border-logo-teal/40 pl-4">
                    {item.children.map((sub, sIdx) => (
                      <div key={sub.id} className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={sub.label}
                          onChange={(e) =>
                            setNavItems((prev) =>
                              prev.map((x, i) =>
                                i === idx
                                  ? { ...x, children: x.children!.map((c, ci) => (ci === sIdx ? { ...c, label: e.target.value } : c)) }
                                  : x
                              )
                            )
                          }
                          className="rounded-g2-sm border border-border bg-white px-2.5 py-1 text-xs"
                        />
                        <input
                          type="text"
                          value={sub.href}
                          onChange={(e) =>
                            setNavItems((prev) =>
                              prev.map((x, i) =>
                                i === idx
                                  ? { ...x, children: x.children!.map((c, ci) => (ci === sIdx ? { ...c, href: e.target.value } : c)) }
                                  : x
                              )
                            )
                          }
                          className="rounded-g2-sm border border-border bg-white px-2.5 py-1 font-mono text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setNavItems((prev) =>
                              prev.map((x, i) =>
                                i === idx ? { ...x, children: x.children!.filter((_, ci) => ci !== sIdx) } : x
                              )
                            )
                          }
                          className="text-xs text-rose-600"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">CRM Leads (Cloudflare D1)</h1>
              <p className="mt-1 text-sm text-body">Pesan masuk dari formulir kontak TAKTIS.</p>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama, email, telepon..."
                className="rounded-g2-sm border border-border bg-white px-3 py-2 text-sm"
              />
              <button type="button" onClick={loadLeads} className="rounded-g2-sm bg-logo-teal px-4 py-2 text-sm font-bold text-white">
                Refresh
              </button>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-g2-md border border-white/90 bg-white/75 shadow-sm backdrop-blur-xl">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-white/70 font-mono text-xs uppercase text-body">
                <tr>
                  <th className="px-4 py-3">Tanggal</th>
                  <th className="px-4 py-3">Nama</th>
                  <th className="px-4 py-3">Kontak</th>
                  <th className="px-4 py-3">Pesan</th>
                  <th className="px-4 py-3">Bahasa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {leadsLoading ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-body">
                      Memuat data leads...
                    </td>
                  </tr>
                ) : filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-body">
                      Belum ada pesan masuk (atau endpoint /api/leads belum terhubung ke D1).
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-white/60">
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-body">
                        {new Date(lead.created_at).toLocaleString('id-ID')}
                      </td>
                      <td className="px-4 py-3 font-semibold">{lead.name}</td>
                      <td className="px-4 py-3 text-xs">
                        <div>{lead.email}</div>
                        <div className="font-mono text-logo-teal">{lead.phone}</div>
                      </td>
                      <td className="max-w-md px-4 py-3 text-body">{lead.message}</td>
                      <td className="px-4 py-3 font-mono text-xs uppercase">{lead.lang}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

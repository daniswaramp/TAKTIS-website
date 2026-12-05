-- TAKTIS Website Initial Content Seed (EN & ID)
-- Generated from taktis_blueprint_preview.html PAGES object

INSERT INTO public.site_settings (key, value_json) VALUES
  ('contact_email', '{"email": "daniswaramp@gmail.com", "provisional": true}'::jsonb),
  ('nav_labels', '{"en": [["home", "Home"], ["capabilities", "Capabilities"], ["how-it-works", "How it works"], ["approach", "Approach"], ["about", "About"], ["contact", "Contact"]], "id": [["home", "Beranda"], ["capabilities", "Kapabilitas"], ["how-it-works", "Cara kerja"], ["approach", "Pendekatan"], ["about", "Tentang"], ["contact", "Kontak"]]}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value_json = EXCLUDED.value_json;

-- Page: home (en)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('home', 'en', '01 / Home', 'Operations, automation, and software, running as one system.', 'Taktis designs and builds end-to-end operational systems—from stock, warehouse, and production tracking to sales pipelines, content automation, CRM, and AI customer service—then installs them in your business.', 'Hands-free automation is the point. Your workflows, channels, and records stay synchronized automatically so the day does not end with manual data re-entry.', 'See the operational flow', '#flow', NULL, '[["Scope", "Warehouse, production, web & backend, sales pipelines, content automation, CRM, and AI service."], ["Channels", "WhatsApp, Facebook, TikTok, YouTube, Telegram, and Web."], ["Next", "An email, a discussion, then a written proposal."]]'::jsonb, '["01 Warehouse & Stock", "02 Production Tracking", "03 Web, API & TAKTIS Core", "04 Sales & Orders", "05 Content Automation", "06 CRM & Database"]'::jsonb, 1, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('scope', 'Scope', 'Operations and growth on one shared record.', 'Back-office inventory and production sit on one side. Sales, customer service, and content distribution sit on the other. Taktis connects both sides so every channel reads the same source of truth.', NULL, NULL, 'pairs', '{"pairs": [{"code": "A", "title": "Operations & fulfillment", "items": ["Warehouse stock, SKU mutations, and goods receiving recorded once.", "Production tracking from raw materials to finished output.", "Web control panels and custom backends built around your workflow.", "Movement and output history you can inspect anytime."]}, {"code": "B", "title": "Sales, content & service", "items": ["Sales & order automation pipelines with invoicing and follow-ups.", "Multi-channel content production and scheduled publishing.", "Centralized CRM for leads, customer records, and retention.", "24/7 AI customer service chatbots across WhatsApp, Telegram, and Web."]}]}'::jsonb, NULL, NULL, NULL, 1),
  ('capabilities', 'Capabilities', 'Seven modular systems across four core capabilities.', 'Every engagement combines the exact modules your business needs—built around your workflow rather than forcing a rigid template.', NULL, NULL, 'modules', '{"rows": [["SVC-01", "Operational & content automation", "Warehouse management, production tracking, sales pipelines, and automated multi-channel content distribution.", ["Built for the way your business already moves.", "Connected to WhatsApp, TikTok, Facebook, YouTube, Telegram, and Web."]], ["SVC-02", "Custom web & software", "Static or dynamic websites, internal control panels, and API-ready backends where off-the-shelf tools fall short.", ["Built around your process, not a template.", "Fits alongside the tools you already use."]], ["SVC-03", "Process design & CRM", "Workflow mapping, centralized customer databases, and automated lead retention before any code is written.", ["Drawn before anything is built.", "Removes redundant manual steps first."]], ["SVC-04", "AI customer service & consultation", "24/7 AI chatbots paired with a structured consultation to map where automation creates the highest leverage.", ["English or Bahasa Indonesia.", "Ends with a written proposal if the work fits."]]]}'::jsonb, 'Explore all 7 modular systems', 'capabilities', NULL, 2),
  ('flow', 'Flow', 'From goods in and production to orders, content, and service.', 'Operations move inventory and production. Commercial pipelines move orders, content, and customer conversations. Both lanes write to the same record.', NULL, NULL, 'twoLane', '{"laneA": {"title": "Lane A · Operations & infrastructure", "nodes": [["01", "Warehouse & Stock", "Goods in, SKU mutations, and real-time stock."], ["02", "Production Tracking", "Stage-by-stage progress and output logs."], ["03", "Web & Control Panel", "Fast web apps and unified operational dashboards."]]}, "handoff": "Every order, stock change, and customer inquiry updates one shared record in real time.", "laneB": {"title": "Lane B · Sales, content & service", "nodes": [["04", "Sales & Orders", "Order capture, invoicing, and automated follow-ups."], ["05", "Content Automation", "Automated production and multi-channel scheduling."], ["06", "CRM & AI Chatbot", "Centralized leads and 24/7 AI customer responses."]]}}'::jsonb, 'Read the full workflow', 'how-it-works', NULL, 3),
  ('engagement', 'Engagement', 'How a project runs.', 'Four steps in a fixed order. Nothing is built before the first two are finished.', NULL, NULL, 'pathBand', '{"steps": [["01", "Discussion", "What the business does, what is tracked by hand, and which workflows cost the most time."], ["02", "Proposal", "Scope, modules, price, and support terms agreed in writing before work starts."], ["03", "Build", "The system is built and integrated against the agreed scope."], ["04", "Install & handover", "Installed in your business with SOPs and team walkthroughs."]]}'::jsonb, 'Read the approach', 'approach', NULL, 4),
  ('support', 'Support', 'Support belongs to the service tier.', NULL, 'Systems delivered through a consultation and a proposal carry up to two years of warranty and free maintenance. That support applies to the service tier, and it is agreed before work starts.', NULL, 'spec', '{"specs": [["Tier", "Service, built for one business."], ["Warranty", "Up to 2 years."], ["Maintenance", "Free, within the service tier."]]}'::jsonb, NULL, NULL, NULL, 5),
  ('contact', 'Contact', 'Start with a description of the work.', NULL, 'Write what the business does, what you record or publish by hand today, and which part of the week you would rather automate. A discussion follows, and a proposal after that.', NULL, 'cta', '{}'::jsonb, NULL, NULL, 'What to include in your message', 6)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'home' AND pages.lang = 'en';

-- Page: capabilities (en)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('capabilities', 'en', '02 / Capabilities', 'Seven modular systems. Built around your business.', 'Taktis works as an IT solution and automation partner for UMKM, startups, and growing businesses. Each module below can stand alone or connect into one unified suite.', 'Nothing here is a rigid ready-made box. Scope and price are agreed in writing after understanding your workflow.', 'See the 7-module index', '#modules', NULL, '[["Scope", "Warehouse, production, web, sales, content, CRM, AI chatbot."], ["Channels", "WhatsApp, Facebook, TikTok, YouTube, Telegram, Web."], ["Price", "Agreed in the proposal. No prices on this site."]]'::jsonb, '["01–02 Operations", "03 Web & Backend", "04–05 Growth", "06–07 CRM & AI"]'::jsonb, 2, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('modules', 'Modules', 'The 7-module operational suite.', 'An engagement selects the modules your business needs. Every module is configured and connected to your existing channels.', NULL, NULL, 'table', '{"headers": ["Code", "Module", "Domain", "Scope"], "tableRows": [["01", "Warehouse Management System", "Operations", "Real-time stock control, warehouse mutations & SKU tracking"], ["02", "Production Tracking System", "Operations", "Monitor production stages and output per phase"], ["03", "Static / Dynamic Website + Backend", "Platform", "Fast, secure web apps and API-ready backend systems"], ["04", "Sales & Order Automation Pipeline", "Commerce", "Automated order flow, invoicing & customer follow-up"], ["05", "Content Production & Automation", "Marketing", "Automated multi-channel content production & publishing"], ["06", "Customer Relationship Management (CRM)", "Customers", "Centralized customer database, leads & retention"], ["07", "Chatbot for Customer Services", "Service", "AI-powered 24/7 automated customer responses"]], "note": "All modules support API and webhook integrations across WhatsApp, Facebook, TikTok, YouTube, Telegram, and Web Pages."}'::jsonb, NULL, NULL, NULL, 1),
  ('agreement', 'Agreement', 'How scope and price are agreed.', NULL, 'No prices appear on this site. A discussion establishes what the work is; the proposal then sets scope, price and support in writing. Work starts after that, not before.', NULL, 'spec', '{"specs": [["Price", "Agreed in the proposal. Not published."], ["Scope", "Written, with the selected modules named by code."], ["Support", "Up to 2 years warranty and free maintenance on the service tier."], ["Start", "After the proposal is agreed."]]}'::jsonb, NULL, NULL, NULL, 2),
  ('contact', 'Contact', 'Describe the work, and the proposal follows.', NULL, 'Say what the business does and which workflows are still manual. If the fit is unclear, the discussion will say so.', NULL, 'cta', '{}'::jsonb, NULL, NULL, 'What to include in your message', 3)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'capabilities' AND pages.lang = 'en';

-- Page: how-it-works (en)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('how-it-works', 'en', '03 / How it works', 'From operations and production to sales, content, and service.', 'Six stages across two connected lanes. Each stage removes manual re-entry and keeps every channel in sync.', 'The handoff between back-office operations and customer-facing channels is where manual businesses usually lose time.', 'See the approach', NULL, 'approach', '[["Lanes", "Operations & infrastructure; sales, content & service."], ["Stages", "Six, numbered 01 to 06."], ["Integration", "API & webhook ready across 6+ channels."]]'::jsonb, NULL, 3, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('map', 'Map', 'The whole flow, lane A to lane B.', 'Lane A manages stock, production, and web control panels. Lane B drives orders, content distribution, and AI customer service.', NULL, NULL, 'twoLane', '{"laneA": {"title": "Lane A · Operations & platform", "nodes": [["01", "Warehouse & Stock", "Goods in, SKU & mutations"], ["02", "Production Tracking", "Stage progress & output"], ["03", "Web & Control Panel", "Centralized dashboard & API"]]}, "handoff": "Every stage writes to the same operational record, triggering notifications and updates automatically.", "laneB": {"title": "Lane B · Sales, content & service", "nodes": [["04", "Sales & Orders", "Order capture & invoicing"], ["05", "Content Automation", "Multi-channel publishing"], ["06", "CRM & AI Chatbot", "Leads & 24/7 customer care"]]}}'::jsonb, NULL, NULL, NULL, 1),
  ('questions', 'Questions', 'Questions the system answers.', 'Operational clarity without chasing spreadsheets or manual chat logs.', NULL, NULL, 'questions', '{"items": ["How many units of this SKU are in the warehouse right now?", "Which production batch is currently at finishing stage?", "Which orders are confirmed, invoiced, or awaiting follow-up?", "What content is scheduled across TikTok, IG, and YouTube today?", "Which leads have not been followed up in CRM?", "How did the AI chatbot handle customer inquiries overnight?"], "note": "Any custom operational question is mapped during the consultation before the proposal."}'::jsonb, NULL, NULL, NULL, 2),
  ('contact', 'Contact', 'Bring the flow, not a brief.', NULL, 'Describe the stage where manual work piles up. That is enough to start a discussion.', NULL, 'cta', '{}'::jsonb, NULL, NULL, 'What to include in your message', 3)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'how-it-works' AND pages.lang = 'en';

-- Page: approach (en)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('approach', 'en', '04 / Approach', 'Discussion, proposal, build, install.', 'Four steps in a fixed order. The first two decide whether the last two should happen at all.', 'Taktis implements and installs the system in your business. Nothing in that path is a commitment until the proposal is agreed.', 'Read the support terms', '#support', NULL, '[["Step 1", "Discussion. No price agreed yet."], ["Step 2", "Proposal. Scope and price in writing."], ["Steps 3–4", "Build, then install in your business."]]'::jsonb, NULL, 4, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('path', 'Path', 'What you hold at the end of each step.', 'Each step produces something concrete you can review.', NULL, NULL, 'pathBand', '{"steps": [["01", "Discussion", "Notes on manual bottlenecks and target integrations."], ["02", "Proposal", "Scope, modules, price and support terms in writing."], ["03", "Build", "The system, built and tested against the proposal."], ["04", "Install", "Installed in your business with team walkthroughs."]]}'::jsonb, NULL, NULL, NULL, 1),
  ('support', 'Support', 'Support terms.', 'Systems that go through consultation and a proposal carry up to two years of warranty and free maintenance.', 'Those terms belong to the service tier and are stated in the proposal.', NULL, 'spec', '{"specs": [["Tier", "Service, built for one business."], ["Warranty", "Up to 2 years."], ["Maintenance", "Free, within the tier."], ["Condition", "Consultation and proposal first."]]}'::jsonb, NULL, NULL, NULL, 2),
  ('contact', 'Contact', 'Start with the discussion.', NULL, 'Write what the business does and where manual work slows you down.', NULL, 'cta', '{}'::jsonb, NULL, NULL, 'What to include in your message', 3)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'approach' AND pages.lang = 'en';

-- Page: about (en)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('about', 'en', '05 / About', 'An IT solution and automation partner for UMKM, startups, and growing businesses.', 'Taktis builds operational, web, content, and AI automation systems—and installs them directly into the business that will run them.', 'The work is hands-free system automation, so owners can focus on growing the business rather than repeating manual admin.', 'See how a project runs', NULL, 'approach', '[["Work", "Automation, web & backend, process design, AI service."], ["Language", "English and Bahasa Indonesia."]]'::jsonb, NULL, 5, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('what', 'What Taktis is', 'What Taktis is.', NULL, 'The offer is a service. Each system is built around the business that will run it, and installed there.', NULL, 'spec', '{"specs": [["Service", "Individually built systems. Price agreed in the proposal."], ["Path", "Consultation, then proposal, then implementation and install."], ["Support", "Up to 2 years warranty and free maintenance on the service tier."], ["Language", "English and Bahasa Indonesia."]]}'::jsonb, NULL, NULL, NULL, 1),
  ('principles', 'Principles', 'Four principles.', 'How the work is done, in four rules.', NULL, NULL, 'ordered', '{"items": [["01 Map before automate.", "Redundant manual steps are removed before any workflow is automated."], ["02 One shared record.", "Warehouse, production, sales, CRM, and content stay aligned on one source of truth."], ["03 The owner keeps the decisions.", "The system executes and reports; strategic calls remain yours."], ["04 Handover means it runs.", "Installed where the work happens, with your team shown how to run it."]]}'::jsonb, NULL, NULL, NULL, 2),
  ('contact', 'Contact', 'Write to Taktis.', NULL, 'Say what the business does and which workflows are still manual.', NULL, 'cta', '{}'::jsonb, NULL, NULL, 'What to include in your message', 3)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'about' AND pages.lang = 'en';

-- Page: contact (en)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('contact', 'en', '06 / Contact', 'Write to Taktis.', 'One address, read by the person who will answer it.', 'Describe your business and the workflows you want to automate. English or Bahasa Indonesia.', NULL, NULL, NULL, '[["Email", "daniswaramp@gmail.com"], ["Language", "English and Bahasa Indonesia."], ["After that", "A reply, then a discussion."]]'::jsonb, NULL, 6, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('email', 'Email', 'The address.', NULL, 'Write in English or Bahasa Indonesia. Detail helps us prepare a sharper discussion.', 'daniswaramp@gmail.com', 'spec', '{"specs": [["Channel", "Email, one address."], ["Language", "English and Bahasa Indonesia."], ["After that", "A reply, then a discussion."]]}'::jsonb, NULL, NULL, NULL, 1),
  ('message', 'Message', 'What to include.', 'Answering these five points lets us move straight into a focused discussion.', NULL, NULL, 'ordered', '{"items": [["01 The business.", "What you sell or produce, and your current scale."], ["02 What is manual.", "Which records, orders, content, or replies are still handled by hand."], ["03 Where it breaks.", "Where delays, stock mismatches, or missed follow-ups happen."], ["04 What you use now.", "Spreadsheets, POS, WhatsApp, social channels, or web tools."], ["05 Your language.", "English or Bahasa Indonesia."]]}'::jsonb, NULL, NULL, NULL, 2)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'contact' AND pages.lang = 'en';

-- Page: home (id)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('home', 'id', '01 / Beranda', 'Operasional, otomatisasi, dan perangkat lunak berjalan dalam satu sistem.', 'Taktis merancang dan membangun sistem operasional menyeluruh—mulai dari stok, gudang, dan pelacakan produksi hingga alur penjualan, otomatisasi konten, CRM, dan chatbot AI—lalu memasangnya di bisnis Anda.', 'Otomatisasi tanpa pengawasan manual adalah tujuannya. Alur kerja, kanal komunikasi, dan catatan bisnis tersinkronisasi otomatis sehingga hari Anda tidak habis untuk input ulang.', 'Lihat alur operasional', '#flow', NULL, '[["Cakupan", "Gudang, produksi, web & backend, alur penjualan, otomatisasi konten, CRM, dan layanan AI."], ["Kanal", "WhatsApp, Facebook, TikTok, YouTube, Telegram, dan Web."], ["Langkah", "Email, diskusi, lalu proposal tertulis."]]'::jsonb, '["01 Gudang & Stok", "02 Pelacakan Produksi", "03 Web, API & Inti TAKTIS", "04 Penjualan & Pesanan", "05 Otomatisasi Konten", "06 CRM & Database"]'::jsonb, 1, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('scope', 'Cakupan', 'Operasional dan pertumbuhan dalam satu catatan bersama.', 'Inventaris dan produksi berada di satu sisi. Penjualan, layanan pelanggan, dan distribusi konten berada di sisi lain. Taktis menghubungkan keduanya agar setiap kanal membaca data yang sama.', NULL, NULL, 'pairs', '{"pairs": [{"code": "A", "title": "Operasional & produksi", "items": ["Kontrol stok gudang, mutasi, dan SKU secara real-time.", "Pantau progres produksi dan output di setiap tahap.", "Website statis/dinamis, control panel, dan backend siap API.", "Riwayat pergerakan dan produksi yang mudah ditelusuri."]}, {"code": "B", "title": "Penjualan, konten & layanan", "items": ["Otomatisasi alur pesanan, invoice, dan follow-up pelanggan.", "Produksi dan distribusi konten multi-kanal terjadwal.", "Sistem CRM terpusat untuk database pelanggan, leads & retensi.", "Chatbot AI 24/7 untuk layanan pelanggan di WhatsApp, Telegram, dan Web."]}]}'::jsonb, NULL, NULL, NULL, 1),
  ('capabilities', 'Kapabilitas', 'Tujuh modul sistem dalam empat kapabilitas utama.', 'Setiap proyek menggabungkan modul yang dibutuhkan bisnis Anda—dirancang mengikuti alur kerja nyata, bukan templat kaku.', NULL, NULL, 'modules', '{"rows": [["SVC-01", "Otomatisasi operasional & konten", "Manajemen gudang, pelacakan produksi, alur penjualan, serta produksi & distribusi konten otomatis.", ["Dibangun mengikuti cara bisnis Anda berjalan.", "Terhubung ke WhatsApp, TikTok, Facebook, YouTube, Telegram, dan Web."]], ["SVC-02", "Website & perangkat lunak khusus", "Website cepat, control panel internal, dan backend siap integrasi API saat alat standar tidak lagi memadai.", ["Dibangun mengikuti proses Anda, bukan templat.", "Berjalan selaras dengan alat yang sudah Anda pakai."]], ["SVC-03", "Desain proses & CRM", "Pemetaan alur kerja, sentralisasi database pelanggan, dan retensi leads sebelum sistem dibangun.", ["Digambar sebelum apa pun dibangun.", "Menghapus langkah manual yang tidak perlu lebih dulu."]], ["SVC-04", "Chatbot AI & konsultasi", "Respon pelanggan otomatis 24/7 berbasis AI bersama konsultasi terstruktur untuk memetakan prioritas otomatisasi.", ["Bahasa Indonesia atau Inggris.", "Berakhir dengan proposal tertulis jika cocok."]]]}'::jsonb, 'Lihat seluruh 7 modul sistem', 'capabilities', NULL, 2),
  ('flow', 'Alur', 'Dari gudang dan produksi hingga pesanan, konten, dan layanan.', 'Jalur operasional menggerakkan stok dan produksi. Jalur komersial menggerakkan pesanan, konten, dan percakapan pelanggan pada satu catatan yang sama.', NULL, NULL, 'twoLane', '{"laneA": {"title": "Jalur A · Operasional & platform", "nodes": [["01", "Gudang & Stok", "Barang masuk, SKU, dan mutasi real-time."], ["02", "Pelacakan Produksi", "Progres tahap produksi dan output."], ["03", "Web & Control Panel", "Dashboard terpusat dan integrasi API."]]}, "handoff": "Setiap pesanan, perubahan stok, dan pesan pelanggan memperbarui satu catatan yang sama secara real-time.", "laneB": {"title": "Jalur B · Penjualan, konten & layanan", "nodes": [["04", "Penjualan & Pesanan", "Alur order, invoice, dan follow-up otomatis."], ["05", "Otomatisasi Konten", "Produksi dan jadwal tayang multi-kanal."], ["06", "CRM & Chatbot AI", "Database pelanggan & respon otomatis 24/7."]]}}'::jsonb, 'Baca alur lengkapnya', 'how-it-works', NULL, 3),
  ('engagement', 'Langkah', 'Cara sebuah proyek berjalan.', 'Empat langkah dengan urutan tetap. Tidak ada yang dibangun sebelum dua langkah pertama selesai.', NULL, NULL, 'pathBand', '{"steps": [["01", "Diskusi", "Apa yang dijalankan bisnis, apa yang masih manual, dan alur mana yang paling menyita waktu."], ["02", "Proposal", "Cakupan, modul, harga, dan dukungan disepakati tertulis sebelum pekerjaan mulai."], ["03", "Pembangunan", "Sistem dibangun dan diintegrasikan sesuai cakupan yang disepakati."], ["04", "Pemasangan & serah terima", "Dipasang di bisnis Anda lengkap dengan SOP dan panduan tim."]]}'::jsonb, 'Baca pendekatannya', 'approach', NULL, 4),
  ('support', 'Dukungan', 'Dukungan termasuk dalam tingkat layanan.', NULL, 'Sistem yang melewati konsultasi dan proposal membawa garansi hingga dua tahun serta perawatan gratis. Dukungan itu berlaku untuk tingkat layanan tersebut.', NULL, 'spec', '{"specs": [["Tingkat", "Layanan, dibangun untuk satu bisnis."], ["Garansi", "Hingga 2 tahun."], ["Perawatan", "Gratis, dalam tingkat layanan."]]}'::jsonb, NULL, NULL, NULL, 5),
  ('contact', 'Kontak', 'Mulai dari penjelasan tentang pekerjaannya.', NULL, 'Tuliskan apa yang dijalankan bisnis, bagian mana yang masih dicatat atau diposting manual, dan apa yang ingin diotomatisasi. Setelah itu ada diskusi, lalu proposal.', NULL, 'cta', '{}'::jsonb, NULL, NULL, 'Apa yang perlu disertakan', 6)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'home' AND pages.lang = 'id';

-- Page: capabilities (id)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('capabilities', 'id', '02 / Kapabilitas', 'Tujuh modul sistem. Dibangun mengikuti bisnis Anda.', 'Taktis bekerja sebagai mitra solusi TI dan otomatisasi untuk UMKM, startup, dan bisnis berkembang. Setiap modul di bawah bisa berdiri sendiri atau terhubung menjadi satu ekosistem.', 'Tidak ada paket kaku. Cakupan dan harga disepakati tertulis setelah memahami alur kerja Anda.', 'Lihat indeks 7 modul', '#modules', NULL, '[["Cakupan", "Gudang, produksi, web, penjualan, konten, CRM, chatbot AI."], ["Kanal", "WhatsApp, Facebook, TikTok, YouTube, Telegram, Web."], ["Harga", "Disepakati dalam proposal. Tidak ada harga di situs ini."]]'::jsonb, '["01–02 Operasional", "03 Web & Backend", "04–05 Pertumbuhan", "06–07 CRM & AI"]'::jsonb, 2, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('modules', 'Modul', 'Daftar 7 modul operasional Taktis.', 'Setiap proyek memilih modul yang dibutuhkan bisnis Anda dan menghubungkannya ke kanal yang sudah Anda gunakan.', NULL, NULL, 'table', '{"headers": ["Kode", "Modul", "Bidang", "Cakupan"], "tableRows": [["01", "Warehouse Management System", "Operasional", "Kontrol stok, mutasi gudang & SKU real-time"], ["02", "Production Tracking Management System", "Operasional", "Pantau progres produksi & output per tahap"], ["03", "Static / Dynamic Website + Backend", "Platform", "Web cepat, aman & siap integrasi API"], ["04", "Sales & Order Automation Pipeline", "Penjualan", "Otomasi alur order, invoice & follow-up"], ["05", "Content Production & Automation", "Pemasaran", "Produksi & distribusi konten multi-kanal otomatis"], ["06", "Customer Relationship Management (CRM)", "Pelanggan", "Database pelanggan, leads & retensi terpusat"], ["07", "Chatbot for Customer Services", "Layanan", "Respon pelanggan otomatis 24/7 berbasis AI"]], "note": "Seluruh modul mendukung integrasi API & webhook ke WhatsApp, Facebook, TikTok, YouTube, Telegram, dan Web Page."}'::jsonb, NULL, NULL, NULL, 1),
  ('agreement', 'Kesepakatan', 'Cara cakupan dan harga disepakati.', NULL, 'Tidak ada harga di situs ini. Diskusi menetapkan pekerjaannya; proposal kemudian menuliskan cakupan, harga, dan dukungan.', NULL, 'spec', '{"specs": [["Harga", "Disepakati dalam proposal. Tidak diterbitkan."], ["Cakupan", "Tertulis, dengan modul yang disebut memakai kode."], ["Dukungan", "Garansi hingga 2 tahun dan perawatan gratis pada tingkat layanan."], ["Mulai", "Setelah proposal disepakati."]]}'::jsonb, NULL, NULL, NULL, 2),
  ('contact', 'Kontak', 'Jelaskan pekerjaannya, proposal menyusul.', NULL, 'Sebutkan apa yang dijalankan bisnis dan alur mana yang masih manual.', NULL, 'cta', '{}'::jsonb, NULL, NULL, 'Apa yang perlu disertakan', 3)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'capabilities' AND pages.lang = 'id';

-- Page: how-it-works (id)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('how-it-works', 'id', '03 / Cara kerja', 'Dari operasional dan produksi hingga penjualan, konten, dan layanan.', 'Enam tahap di dua jalur yang saling terhubung untuk menghapus input ulang manual.', 'Titik serah terima antara operasional internal dan kanal pelanggan adalah tempat bisnis manual biasanya kehilangan waktu.', 'Lihat pendekatannya', NULL, 'approach', '[["Jalur", "Operasional & platform; penjualan, konten & layanan."], ["Tahap", "Enam, bernomor 01 sampai 06."], ["Integrasi", "Siap API & webhook di 6+ kanal."]]'::jsonb, NULL, 3, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('map', 'Peta', 'Seluruh alur, jalur A ke jalur B.', 'Jalur A mengelola stok, produksi, dan web control panel. Jalur B menggerakkan pesanan, distribusi konten, dan layanan pelanggan AI.', NULL, NULL, 'twoLane', '{"laneA": {"title": "Jalur A · Operasional & platform", "nodes": [["01", "Gudang & Stok", "Barang masuk, SKU & mutasi"], ["02", "Pelacakan Produksi", "Progres tahap & output"], ["03", "Web & Control Panel", "Dashboard terpusat & API"]]}, "handoff": "Setiap tahap menulis ke catatan yang sama, memicu notifikasi dan pembaruan otomatis.", "laneB": {"title": "Jalur B · Penjualan, konten & layanan", "nodes": [["04", "Penjualan & Pesanan", "Alur order & tagihan"], ["05", "Otomatisasi Konten", "Jadwal tayang multi-kanal"], ["06", "CRM & Chatbot AI", "Leads & respon 24/7"]]}}'::jsonb, NULL, NULL, NULL, 1),
  ('questions', 'Pertanyaan', 'Pertanyaan yang dijawab sistem.', 'Kejelasan operasional tanpa membongkar spreadsheet atau riwayat chat manual.', NULL, NULL, 'questions', '{"items": ["Berapa unit SKU ini yang tersedia di gudang sekarang?", "Batch produksi mana yang sedang berada di tahap akhir?", "Pesanan mana yang sudah dikonfirmasi, ditagih, atau perlu follow-up?", "Konten apa saja yang terjadwal tayang di TikTok, IG, dan YouTube hari ini?", "Leads mana yang belum di-follow-up di CRM?", "Bagaimana chatbot AI menjawab pertanyaan pelanggan semalam?"], "note": "Setiap kebutuhan khusus dipetakan saat konsultasi sebelum proposal."}'::jsonb, NULL, NULL, NULL, 2),
  ('contact', 'Kontak', 'Bawa alurnya, bukan ringkasan singkat.', NULL, 'Jelaskan tahap tempat pekerjaan manual menumpuk. Itu cukup untuk memulai diskusi.', NULL, 'cta', '{}'::jsonb, NULL, NULL, 'Apa yang perlu disertakan', 3)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'how-it-works' AND pages.lang = 'id';

-- Page: approach (id)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('approach', 'id', '04 / Pendekatan', 'Diskusi, proposal, pembangunan, pemasangan.', 'Empat langkah dengan urutan tetap. Dua langkah pertama menentukan apakah dua langkah berikutnya perlu terjadi.', 'Taktis mengimplementasikan dan memasang sistem di bisnis Anda. Tidak ada yang mengikat sebelum proposal disepakati.', 'Baca ketentuan dukungan', '#support', NULL, '[["Langkah 1", "Diskusi. Belum ada harga."], ["Langkah 2", "Proposal. Cakupan dan harga tertulis."], ["Langkah 3–4", "Pembangunan, lalu pemasangan di bisnis Anda."]]'::jsonb, NULL, 4, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('path', 'Jalur', 'Yang Anda pegang di akhir setiap langkah.', 'Setiap langkah menghasilkan dokumen atau sistem nyata yang bisa Anda tinjau.', NULL, NULL, 'pathBand', '{"steps": [["01", "Diskusi", "Catatan hambatan manual dan target integrasi."], ["02", "Proposal", "Cakupan, modul, harga, dan ketentuan dukungan tertulis."], ["03", "Pembangunan", "Sistem dibangun dan diuji sesuai proposal."], ["04", "Pemasangan", "Dipasang di bisnis Anda beserta panduan tim."]]}'::jsonb, NULL, NULL, NULL, 1),
  ('support', 'Dukungan', 'Ketentuan dukungan.', 'Sistem yang melewati konsultasi dan proposal membawa garansi hingga dua tahun dan perawatan gratis.', 'Ketentuan itu bagian dari tingkat layanan dan dituliskan dalam proposal.', NULL, 'spec', '{"specs": [["Tingkat", "Layanan, dibangun untuk satu bisnis."], ["Garansi", "Hingga 2 tahun."], ["Perawatan", "Gratis, dalam tingkat layanan."], ["Syarat", "Konsultasi dan proposal lebih dulu."]]}'::jsonb, NULL, NULL, NULL, 2),
  ('contact', 'Kontak', 'Mulai dari diskusi.', NULL, 'Tuliskan apa yang dijalankan bisnis dan di mana pekerjaan manual memperlambat tim Anda.', NULL, 'cta', '{}'::jsonb, NULL, NULL, 'Apa yang perlu disertakan', 3)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'approach' AND pages.lang = 'id';

-- Page: about (id)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('about', 'id', '05 / Tentang', 'Mitra solusi TI dan otomatisasi untuk UMKM, startup, dan bisnis berkembang.', 'Taktis membangun sistem operasional, web, konten otomatis, CRM, dan layanan AI—lalu memasangnya langsung di bisnis Anda.', 'Pekerjaannya adalah otomatisasi sistem tanpa pengawasan manual, supaya pemilik bisa fokus mengembangkan bisnis.', 'Lihat cara proyek berjalan', NULL, 'approach', '[["Bidang", "Otomatisasi, web & backend, desain proses, layanan AI."], ["Bahasa", "Bahasa Indonesia dan Inggris."]]'::jsonb, NULL, 5, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('what', 'Apa itu Taktis', 'Apa itu Taktis.', NULL, 'Yang ditawarkan adalah layanan. Setiap sistem dibangun mengikuti bisnis yang akan menjalankannya, lalu dipasang di sana.', NULL, 'spec', '{"specs": [["Layanan", "Sistem yang dibangun khusus. Harga disepakati dalam proposal."], ["Jalur", "Konsultasi, proposal, lalu implementasi dan pemasangan."], ["Dukungan", "Garansi hingga 2 tahun dan perawatan gratis pada tingkat layanan."], ["Bahasa", "Bahasa Indonesia dan Inggris."]]}'::jsonb, NULL, NULL, NULL, 1),
  ('principles', 'Prinsip', 'Empat prinsip.', 'Beginilah pekerjaannya dijalankan, dalam empat aturan.', NULL, NULL, 'ordered', '{"items": [["01 Petakan sebelum otomatisasi.", "Langkah manual yang tidak perlu dihapus sebelum alur diotomatisasi."], ["02 Satu catatan bersama.", "Gudang, produksi, penjualan, CRM, dan konten membaca sumber data yang sama."], ["03 Pemilik memegang keputusan.", "Sistem mengeksekusi dan melaporkan; keputusan strategis tetap di tangan Anda."], ["04 Serah terima berarti berjalan.", "Dipasang di tempat kerja nyata, dengan tim Anda ditunjukkan cara pakainya."]]}'::jsonb, NULL, NULL, NULL, 2),
  ('contact', 'Kontak', 'Tulis ke Taktis.', NULL, 'Sebutkan apa yang dijalankan bisnis dan alur mana yang masih manual.', NULL, 'cta', '{}'::jsonb, NULL, NULL, 'Apa yang perlu disertakan', 3)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'about' AND pages.lang = 'id';

-- Page: contact (id)
WITH upserted_page AS (
  INSERT INTO public.pages (slug, lang, chapter, h1, lede, body, sec_label, sec_target, sec_page, record_json, flow_band_json, sort_order, is_published)
  VALUES ('contact', 'id', '06 / Kontak', 'Tulis ke Taktis.', 'Satu alamat, dibaca oleh orang yang akan menjawabnya.', 'Jelaskan bisnis Anda dan alur yang ingin diotomatisasi. Bahasa Indonesia atau Inggris.', NULL, NULL, NULL, '[["Email", "daniswaramp@gmail.com"], ["Bahasa", "Bahasa Indonesia dan Inggris."], ["Setelah itu", "Balasan, lalu diskusi."]]'::jsonb, NULL, 6, true)
  ON CONFLICT (slug, lang) DO UPDATE SET
    chapter = EXCLUDED.chapter, h1 = EXCLUDED.h1, lede = EXCLUDED.lede, body = EXCLUDED.body,
    sec_label = EXCLUDED.sec_label, sec_target = EXCLUDED.sec_target, sec_page = EXCLUDED.sec_page,
    record_json = EXCLUDED.record_json, flow_band_json = EXCLUDED.flow_band_json, sort_order = EXCLUDED.sort_order
  RETURNING id
)
DELETE FROM public.sections WHERE page_id = (SELECT id FROM upserted_page);
INSERT INTO public.sections (page_id, section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order, is_visible)
SELECT id, v.section_key, v.rail, v.h2, v.lede, v.body, v.address, v.section_type, v.content_json, v.link_text, v.link_page, v.sec_text, v.sort_order, true
FROM public.pages, (VALUES
  ('email', 'Email', 'Alamatnya.', NULL, 'Tulis dalam bahasa Indonesia atau Inggris. Detail membantu kami menyiapkan diskusi yang lebih tepat.', 'daniswaramp@gmail.com', 'spec', '{"specs": [["Saluran", "Email, satu alamat."], ["Bahasa", "Bahasa Indonesia dan Inggris."], ["Setelah itu", "Balasan, lalu diskusi."]]}'::jsonb, NULL, NULL, NULL, 1),
  ('message', 'Pesan', 'Yang perlu disertakan.', 'Menjawab lima hal ini membuat diskusi langsung terarah.', NULL, NULL, 'ordered', '{"items": [["01 Bisnisnya.", "Apa yang Anda jual atau produksi, dan skala saat ini."], ["02 Yang masih manual.", "Catatan, pesanan, konten, atau balasan pelanggan yang masih manual."], ["03 Di mana putusnya.", "Di mana keterlambatan, selisih stok, atau follow-up terlewat terjadi."], ["04 Yang dipakai sekarang.", "Spreadsheet, POS, WhatsApp, media sosial, atau web."], ["05 Bahasa Anda.", "Bahasa Indonesia atau Inggris."]]}'::jsonb, NULL, NULL, NULL, 2)
) AS v(section_key, rail, h2, lede, body, address, section_type, content_json, link_text, link_page, sec_text, sort_order)
WHERE pages.slug = 'contact' AND pages.lang = 'id';

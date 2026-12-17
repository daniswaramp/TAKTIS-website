import type { Content } from './content';

export const contentEn: Content = {
  seo: {
    title: 'TAKTIS | Automation and IT Solutions for Small Business',
    description:
      'TAKTIS helps small businesses and solopreneurs in Indonesia automate repetitive work: stock, orders, content, customers and chatbots. First consultation is free.',
    pages: {
      layanan: {
        title: 'Automation Services for Small Business | TAKTIS',
        description:
          'Seven core automation services and six extension modules from TAKTIS for small businesses: stock, production, integrations, orders, content, CRM and chatbots.',
      },
      solusi: {
        title: 'Automation Solutions by Sector | TAKTIS',
        description:
          'See TAKTIS automation for food and retail, workshops, distribution, creators, exporters, communities, schools and research teams. Pick what fits best.',
      },
      paket: {
        title: 'Automation Plans and Pricing | TAKTIS',
        description:
          'Choose a TAKTIS automation plan that fits your stage, from Spark to Growth. See starting prices and answers to the questions we hear most often.',
      },
      'studi-kasus': {
        title: 'Case Study: From Paper Counts to Live Data | TAKTIS',
        description:
          'See how TAKTIS tidied up stock recording in real work, from counting on paper to data that matches right away, without naming the client.',
      },
      tentang: {
        title: 'About TAKTIS, IT and Automation Partner',
        description:
          'Meet TAKTIS, an IT and automation partner for small business owners in Indonesia. We listen, map out the work and stay with you until the system runs.',
      },
      kontak: {
        title: 'Contact TAKTIS | Free First Consultation',
        description:
          'Tell us the process that bothers you most on WhatsApp or through the question form. Your first consultation with TAKTIS is free and we are ready to listen.',
      },
    },
    modules: {
      'modul-01': {
        title: 'Module 01: Warehouse & Stock Automation | TAKTIS',
        description:
          'Interactive Module 01 TAKTIS preview for monitoring warehouse SKUs, auto-detecting suppliers, and tracking real-time stock health ratios for small business.',
      },
      'modul-02': {
        title: 'Module 02: Production & Assembly Tracking | TAKTIS',
        description:
          'Interactive Module 02 TAKTIS preview for tracking production batch stages from cutting and assembly through quality checks to ready-to-ship packaging.',
      },
      'modul-03': {
        title: 'Module 03: Web, Marketplace & API Sync | TAKTIS',
        description:
          'Interactive Module 03 TAKTIS preview for syncing online store inventory, marketplace webhooks, endpoint latency monitoring, and automated retry queues.',
      },
      'modul-04': {
        title: 'Module 04: Multi-Channel Sales & Orders | TAKTIS',
        description:
          'Interactive Module 04 TAKTIS preview for managing cross-channel order queues from WhatsApp, marketplaces, and web stores with fast status updates.',
      },
      'modul-05': {
        title: 'Module 05: Content Schedule Automation | TAKTIS',
        description:
          'Interactive Module 05 TAKTIS preview for weekly publishing schedules, per-channel active or paused controls, and automated weekly post volume counts.',
      },
      'modul-06': {
        title: 'Module 06: Customer CRM & Retention Tracking | TAKTIS',
        description:
          'Interactive Module 06 TAKTIS preview for tracking priority B2B and B2C customer follow-ups, buyer segment tags, and daily completion ratios live.',
      },
      'modul-07': {
        title: 'Module 07: AI Chatbot & Support Assistant | TAKTIS',
        description:
          'Interactive Module 07 TAKTIS preview for testing customer support AI prompts connected directly to live warehouse stock and shipping cutoff rules.',
      },
    },
  },
  cta: {
    title: 'Ready to tidy up the process that bothers you most?',
    text: 'Your first consultation is free. Tell us about it through the form or on WhatsApp, and we will see which part is best to automate first.',
    secondary: 'Send a question',
  },
  hero: {
    title: 'Work less, achieve more.',
    titleLead: 'Work less,',
    titleHighlight: 'achieve more.',
    eyebrow: 'Seller ↔ Buyer automation for small business',
    lede: 'TAKTIS helps small businesses in Indonesia hand repetitive work to smart systems that run by themselves, so you can focus on what grows your business.',
    note: 'Your first consultation is free. Tell us the process that bothers you most.',
    ctaPrimary: 'Chat via WhatsApp',
    ctaSecondary: 'Free consultation',
    sellerBadge: 'You (Seller) · TAKTIS Connected',
    buyerBadge: 'Buyer · Auto-Handled',
    interactions: [
      {
        id: 'orders',
        buyerTag: 'Buyer · Order',
        buyerSignal: 'Can I order 3 coffee packs for delivery today?',
        automationLabel: 'TAKTIS · Orders',
        automationLine: 'Log order, deduct stock & send total automatically',
        resolvedTag: 'Logged <2s',
        resolvedReply: 'IDR 245k confirmed, sent straight to prep queue',
      },
      {
        id: 'stock',
        buyerTag: 'Buyer · Stock',
        buyerSignal: 'Do you still have Size L in black available?',
        automationLabel: 'TAKTIS · Stock',
        automationLine: 'Check live warehouse stock & reserve item',
        resolvedTag: 'Stock Synced',
        resolvedReply: '8 pcs ready in stock, checkout link sent',
      },
      {
        id: 'quote',
        buyerTag: 'Buyer · Status',
        buyerSignal: 'What stage is custom order #2048 at right now?',
        automationLabel: 'TAKTIS · Production',
        automationLine: 'Pull live workshop status & send update automatically',
        resolvedTag: 'Sent',
        resolvedReply: 'In finishing stage, ready tomorrow at 10:00',
      },
      {
        id: 'followup',
        buyerTag: 'Buyer · Catalog',
        buyerSignal: 'Could you share this month’s wholesale price list?',
        automationLabel: 'TAKTIS · Reply',
        automationLine: 'Deliver updated catalog & schedule CRM follow-up',
        resolvedTag: 'Replied',
        resolvedReply: 'Price list sent, follow-up reminder scheduled',
      },
    ],
  },
  problem: {
    title: 'The problem is not effort. It is a lack of hands.',
    points: [
      'Counting and recording by hand makes the numbers in your records drift from what is actually there.',
      'Small business owners do everything themselves, and one person cannot do ten things at once.',
      'Automation takes over the repetitive part, so your time returns to your customers and growth.',
    ],
  },
  modules: [
    {
      code: '01',
      title: 'Warehouse & Stock',
      summary: 'Record and match stock with what is really on the shelf, without paper or re-typing.',
      icon: '01_warehouse_stock.svg',
      fill: '#38BDF8',
      stroke: '#0369A1',
      color: '#0D9488',
    },
    {
      code: '02',
      title: 'Production & Assembly',
      summary: 'Follow work stages from raw materials through to finished goods in one view.',
      icon: '02_production_tracking.svg',
      fill: '#818CF8',
      stroke: '#4338CA',
      color: '#1C737F',
    },
    {
      code: '03',
      title: 'Web & API Integration',
      summary: 'Connect your website, apps and existing tools so data flows on its own.',
      icon: '03_web_api_taktis_core.svg',
      fill: '#14B8A6',
      stroke: '#0F766E',
      color: '#14B8A6',
    },
    {
      code: '04',
      title: 'Sales & Orders',
      summary: 'Receive, record and track orders from different channels without copy-pasting.',
      icon: '04_sales_orders.svg',
      fill: '#FBBF24',
      stroke: '#B45309',
      color: '#0284C7',
    },
    {
      code: '05',
      title: 'Content Automation',
      summary: 'Prepare and schedule regular content so your online presence stays active.',
      icon: '05_content_automation.svg',
      fill: '#34D399',
      stroke: '#047857',
      color: '#0D9488',
    },
    {
      code: '06',
      title: 'CRM & Database',
      summary: 'Keep customer details and history tidy, complete with follow-up reminders.',
      icon: '06_crm_database.svg',
      fill: '#A78BFA',
      stroke: '#6D28D9',
      color: '#133C61',
    },
    {
      code: '07',
      title: 'AI Chatbot & Service',
      summary: 'Answer the same daily customer questions from your own documents while you focus elsewhere.',
      icon: '07_ai_chatbot_service.svg',
      fill: '#FB7185',
      stroke: '#BE123C',
      color: '#1C737F',
    },
  ],
  extensionModules: [
    {
      code: '08',
      title: 'Market & Price Monitor',
      summary: 'Collect public product listings and prices on schedule, then keep them organized in one clean table.',
      color: '#0D9488',
    },
    {
      code: '09',
      title: 'Analytics & Ads',
      summary: 'View sales numbers and ad performance in one dashboard with clean conversion tracking.',
      color: '#0284C7',
    },
    {
      code: '10',
      title: 'Revenue & Profit Calculator',
      summary: 'Calculate turnover, cost of goods and net profit automatically from your sales records.',
      color: '#1C737F',
    },
    {
      code: '11',
      title: 'Business Outreach Emails',
      summary: 'Draft and schedule business introduction emails with timely follow-up reminders.',
      color: '#14B8A6',
    },
    {
      code: '12',
      title: 'Learning & Animation Modules',
      summary: 'Learning material hosted in Notion or web apps, 2D/3D explainer animations, summaries and flow diagrams.',
      color: '#133C61',
    },
    {
      code: '13',
      title: 'Lineage & Research Tracking',
      summary: 'Trace where data or materials came from and spot recurring publications relevant to your field.',
      color: '#0D9488',
    },
  ],
  sectors: [
    {
      id: 'fnb-retail',
      group: 'usaha',
      name: 'Food, beverage and retail',
      title: 'Automation for cafes, restaurants and shops',
      short: 'Stock, orders and regular customers kept tidy.',
      pain: [
        'Stock of ingredients and goods often differs from the records, especially on busy days.',
        'Orders arrive through many channels and get re-entered one by one.',
        'It is hard to tell which menu items or products really make a profit.',
      ],
      modules: ['01', '04', '06', '10'],
      scenario: {
        title: 'A shop or cafe with several order channels',
        before: [
          'Orders from the till, WhatsApp and marketplaces are recorded separately.',
          'Stock is counted by hand at the end of the week.',
          'Profit per menu item is worked out on a calculator.',
        ],
        after: [
          'All orders land in one list.',
          'Stock goes down automatically, with a reminder when it runs low.',
          'Revenue and profit per menu item are visible every day.',
        ],
      },
      waMessage: 'Hello TAKTIS, I run a food, beverage or retail business and would like to talk about automation.',
      seo: {
        title: 'Automation for Food, Beverage and Retail | TAKTIS',
        description:
          'Tidy the stock, orders and customer data of your cafe, restaurant or shop with automation from TAKTIS. Your first consultation is free on WhatsApp.',
      },
    },
    {
      id: 'manufaktur-kecil',
      group: 'usaha',
      name: 'Small manufacturing and workshops',
      title: 'Automation for workshops and small-scale production',
      short: 'Follow materials, work stages and orders through to finished goods.',
      pain: [
        'It is hard to know which stage an order is at without asking the team.',
        'Raw materials run out or pile up because stock is not tracked.',
        'Customers keep asking for status, and the answer has to be looked up first.',
      ],
      modules: ['02', '01', '04', '03'],
      scenario: {
        title: 'A workshop with many custom orders',
        before: [
          'Order status is kept in a notebook and a group chat.',
          'Materials are checked by hand before work starts.',
          'Customers have to phone to find out progress.',
        ],
        after: [
          'Every order has stages the whole team can see.',
          'Material stock is recorded, with a reminder when it runs low.',
          'Customers can be updated on status automatically.',
        ],
      },
      waMessage: 'Hello TAKTIS, I run a workshop or small production business and would like to talk about automation.',
      seo: {
        title: 'Automation for Small Manufacturing and Workshops | TAKTIS',
        description:
          'Follow materials, production stages and orders through to finished goods in one view. TAKTIS helps workshops and small producers. First consultation is free.',
      },
    },
    {
      id: 'distribusi-logistik',
      group: 'usaha',
      name: 'Distribution and logistics',
      title: 'Automation for distributors and deliveries',
      short: 'Stock across locations, orders and deliveries in one set of data.',
      pain: [
        'Stock across several warehouses or shops is hard to match.',
        'Reseller orders and deliveries are recorded in separate places.',
        'Stock discrepancies are only caught too late.',
      ],
      modules: ['01', '04', '03', '06'],
      scenario: {
        title: 'A distributor with multiple warehouses and resellers',
        before: [
          'Each warehouse keeps its own stock sheet.',
          'Reseller orders arrive over scattered chat threads.',
          'Daily delivery recaps are compiled manually.',
        ],
        after: [
          'Stock across all sites is visible in one view.',
          'Reseller orders are logged and traceable.',
          'Delivery recaps are generated automatically.',
        ],
      },
      waMessage: 'Hello TAKTIS, I work in distribution or logistics and would like to talk about automation.',
      seo: {
        title: 'Automation for Distribution and Logistics | TAKTIS',
        description:
          'Combine multi-site warehouse stock, reseller orders and delivery recaps in one automated system built for growing distributors.',
      },
    },
    {
      id: 'kreator-media',
      group: 'usaha',
      name: 'Creators and media',
      title: 'Automation for creators and content teams',
      short: 'Content schedule, audience metrics and sponsor collaborations.',
      pain: [
        'Content is prepared and uploaded manually across many platforms.',
        'Audience metrics live in scattered apps.',
        'Sponsor offers get lost in email and chat history.',
      ],
      modules: ['05', '09', '06', '11'],
      scenario: {
        title: 'A creator publishing across channels',
        before: [
          'Posting schedules sit in phone notes.',
          'Platform stats are checked one app at a time.',
          'Sponsor threads are dug up from old messages.',
        ],
        after: [
          'Content is scheduled from one place.',
          'Audience numbers land in one unified dashboard.',
          'Sponsor contacts and follow-ups stay neatly organized.',
        ],
      },
      waMessage: 'Hello TAKTIS, I am a creator or run a media team and would like to discuss automation.',
      seo: {
        title: 'Automation for Creators and Content Teams | TAKTIS',
        description:
          'Schedule posts from one hub, collect cross-channel metrics in a single dashboard, and keep sponsor follow-ups organized with TAKTIS.',
      },
    },
    {
      id: 'eksportir',
      group: 'usaha',
      name: 'Exporters',
      title: 'Automation for exporters and trade teams',
      short: 'Track market prices, overseas buyer leads and shipment data.',
      pain: [
        'Researching target market pricing takes hours every week.',
        'Buyer leads and past replies are scattered across files.',
        'Introduction emails are written and sent one by one.',
      ],
      modules: ['08', '06', '11', '03'],
      scenario: {
        title: 'Small exporters contacting multiple buyer leads',
        before: [
          'Market prices are checked manually per enquiry.',
          'Buyer lists sit in disconnected spreadsheets.',
          'Intro emails and follow-ups happen ad hoc.',
        ],
        after: [
          'Market prices are refreshed and grouped regularly.',
          'Buyer leads and reply history live in one place.',
          'Intro emails and follow-ups follow a reliable schedule.',
        ],
      },
      waMessage: 'Hello TAKTIS, I am an exporter looking to automate market and buyer workflows.',
      seo: {
        title: 'Automation Solutions for Exporters | TAKTIS',
        description:
          'Track market pricing, manage overseas buyer leads and automate introduction follow-ups reliably with custom workflows from TAKTIS.',
      },
    },
    {
      id: 'event-komunitas',
      group: 'usaha',
      name: 'Events and communities',
      title: 'Automation for event hosts and community leads',
      short: 'Registrations, attendee lists and automated participant updates.',
      pain: [
        'Sign-ups come from forms, chat and DMs and need manual cleanup.',
        'Event reminders are sent individually to attendees.',
        'Past participant lists are hard to reuse next event.',
      ],
      modules: ['03', '06', '05', '07'],
      scenario: {
        title: 'A community running regular events',
        before: [
          'Attendees are copied over from multiple forms and chats.',
          'Reminders go out manually before event day.',
          'Past members are rarely re-engaged smoothly.',
        ],
        after: [
          'Every registration enters a single attendee list.',
          'Reminders and updates go out on schedule automatically.',
          'Participant history stays ready for your next event.',
        ],
      },
      waMessage: 'Hello TAKTIS, I organize events or manage a community and want to discuss automation.',
      seo: {
        title: 'Automation for Events and Communities | TAKTIS',
        description:
          'Merge registrations across channels, automate attendee reminders and keep member histories ready for future community events.',
      },
    },
    {
      id: 'sekolah-pelatihan',
      group: 'pendidikan',
      name: 'Schools and training centers',
      title: 'Automation for schools and training centers',
      short: 'Online study modules, summaries and a chatbot trained on your material.',
      pain: [
        'Teaching material is scattered across files and hard to reuse.',
        'Instructors keep answering the same participant questions.',
        'Preparing summaries and flow diagrams eats teaching time.',
      ],
      modules: ['12', '07', '05', '06'],
      scenario: {
        title: 'A training academy with large cohorts',
        before: [
          'Files are dropped into chat groups week by week.',
          'Instructors answer repeated questions manually.',
          'Study guides are typed from scratch each cohort.',
        ],
        after: [
          'Materials live in structured online study modules.',
          'A chatbot answers strictly from your center’s own documents.',
          'Summaries and flow diagrams are ready much faster.',
        ],
      },
      waMessage: 'Hello TAKTIS, I am from a school or training center and want to explore automation.',
      seo: {
        title: 'Automation for Schools & Training Centers | TAKTIS',
        description:
          'Organize online study materials, generate clear lesson summaries and offer a document-backed chatbot for students and trainees.',
      },
    },
    {
      id: 'riset',
      group: 'riset',
      name: 'Researchers and labs',
      title: 'Automation for researchers and research teams',
      short: 'Data lineage tracking and recurring publication alerts in your field.',
      pain: [
        'Origin and handoff of samples or data are difficult to trace.',
        'Relevant new papers have to be searched manually.',
        'Team notes live across disconnected documents.',
      ],
      modules: ['13', '09', '07', '03'],
      scenario: {
        title: 'Research groups tracking data and literature',
        before: [
          'Sample and dataset lineage sits in scattered files.',
          'New papers are hunted down manually each month.',
          'Lab notes are hard to combine across members.',
        ],
        after: [
          'Data and sample steps are visible in one dashboard.',
          'Relevant recurring papers are flagged automatically.',
          'Shared notes stay searchable in one team hub.',
        ],
      },
      waMessage: 'Hello TAKTIS, I am a researcher interested in workflow and publication tracking.',
      seo: {
        title: 'Automation for Researchers & Research Teams | TAKTIS',
        description:
          'Trace dataset lineage clearly and receive automatic highlights of recurring publications in your research domain with TAKTIS.',
      },
    },
  ],
  plans: [
    {
      id: 'spark',
      name: 'Spark',
      hook: 'Your Excel, Power BI style.',
      delivery: 'about 1 working day',
      priceFrom: 'Start from IDR 99,000',
      priceNote: 'No monthly fee',
      forWho: 'For owners who already keep sales or stock in Excel and want to see the summary at a glance.',
      includes: [
        '1 Excel dashboard file, Power BI style (PivotTables, PivotCharts, slicers)',
        'Built fully in Excel, no Power BI subscription needed',
        'One-click refresh (paste or upload by hand) + a short guide',
      ],
      vps: [],
      price: 'IDR 99,000',
      cta: 'Discuss Spark',
      tag: 'One-off',
      examples: [
        'Sales dashboard per product and month, with slicers',
        'Stock dashboard that shows items running low',
        'Expense summary per category with a monthly chart',
        'Branch comparison: sales per branch side by side',
      ],
      pros: [
        'Stay in Excel, with nothing new to learn',
        'No server and no tool cost',
        'The fastest to deliver and the lowest price',
      ],
      cons: [
        'Needs clean, consistent source data',
        'Refresh is manual',
        'Looks less polished than Power BI',
      ],
      featured: false,
      oneOff: true,
    },
    {
      id: 'lite',
      name: 'Lite',
      hook: 'Merge Excel files in one click.',
      delivery: 'about 2 working days',
      priceFrom: 'Start from IDR 499,000',
      priceNote: 'No monthly fee',
      forWho: 'For anyone who merges the same Excel files by hand every week.',
      includes: [
        'One HTML page: drop in files, processed in the browser, results downloaded right away',
        'Works offline or hosted free on Cloudflare Pages',
        'Files are uploaded by hand (no server cost)',
      ],
      vps: [],
      price: 'IDR 499,000',
      cta: 'Discuss Lite',
      tag: 'One-off',
      examples: [
        'Merge 3 branch sales Excel files into 1 clean report',
        'Clean a customer list: names, phone numbers, duplicates',
        'Match supplier price lists to your own product codes',
        'Merge Shopee and Tokopedia reports downloaded from Seller Center',
        'Turn a marketplace order export into a stock-out sheet',
      ],
      pros: [
        'Your data never leaves your computer',
        'No tool cost and no server',
        'Quick to build and easy to try',
      ],
      cons: [
        'Marketplace reports are uploaded by hand, not pulled in automatically',
        'A logic change means shipping a new file',
        'The file is easy to copy and pass around',
      ],
      featured: false,
      oneOff: true,
    },
    {
      id: 'starter',
      name: 'Starter',
      hook: 'One module, running on your phone.',
      delivery: 'about 3 working days',
      priceFrom: 'Start from IDR 1,499,000',
      priceNote: '+ IDR 99,000/mo',
      forWho: 'For one team that wants to run 1 daily workflow straight from their phones.',
      includes: [
        '1 ready-to-use module on your phone, for example Stock or Orders',
        'Quick-start guide and team training until it runs smoothly',
        'Routine maintenance, hosting and automation included',
      ],
      vps: [],
      price: 'IDR 1,499,000',
      cta: 'Discuss Starter',
      tag: '1 workflow',
      techSummary: 'See technical & storage details',
      tech: [
        { label: 'Backend', text: 'Google Sheets + Cloudflare hosting (no extra server cost).' },
        { label: 'Automation', text: 'The automation engine (n8n) is included in the monthly fee.' },
      ],
      examples: [
        'Stock count from a phone, with photos',
        'Simple order log for WhatsApp orders',
        'Product catalog page with an order-by-WhatsApp button',
        'Daily cash in/out log for a small shop',
      ],
      pros: [
        'Ready in about 3 working days',
        'Data in Google Sheets, which you already know',
        'A light first step for your business',
      ],
      cons: [
        'Google Sheets is a poor fit once data grows large',
        'Little room for custom work',
      ],
      featured: false,
      oneOff: false,
    },
    {
      id: 'growth',
      name: 'Growth',
      hook: 'Stock, orders and chats in one place.',
      delivery: 'about 2 weeks',
      priceFrom: 'Start from IDR 3,999,000',
      priceNote: '+ IDR 249,000/mo',
      forWho: 'For small businesses whose stock, orders and customer chats are still scattered.',
      includes: [
        'Two or more linked modules (Stock, Orders, CRM)',
        'Ready-made links to WhatsApp, Google Sheets, marketplaces and web forms',
        'A central database with more capacity and routine upkeep',
      ],
      vps: [
        { id: 'free', label: 'Free tier', note: 'Supabase free tier with Cloudflare hosting. No extra server cost.' },
        { id: 'shared', label: 'Shared TAKTIS VPS', note: 'Runs on a shared VPS managed by TAKTIS, with more room for traffic and capacity.' },
        { id: 'dedicated', label: 'VPS bought for you', note: 'A VPS bought in your business name; we help set it up and look after it.' },
      ],
      price: 'IDR 3,999,000',
      cta: 'Choose & discuss Growth',
      includesLead: 'Everything in Starter, plus:',
      techSummary: 'See technical & server options',
      tech: [
        { label: 'Database & automation', text: 'Supabase + the automation engine (n8n).' },
        { label: 'Hosting', text: 'Cloudflare or a VPS, sized to your data.' },
      ],
      examples: [
        'Stock and orders in one place: stock drops when an order comes in',
        'WhatsApp alert to the owner for each new order',
        'Daily sales report sent to Google Sheets',
        'Marketplace orders pulled into one list',
        'Simple customer list (CRM) with follow-up reminders',
      ],
      pros: [
        'One place for data, with modules that talk to each other',
        'Ready-made connections for WhatsApp, Sheets, marketplace and web forms',
        'The backend can grow with your business',
      ],
      cons: [
        'More setup and testing time',
        'The WhatsApp gateway is billed separately by usage',
        'The WhatsApp gateway is unofficial, so a number can get blocked',
      ],
      featured: true,
      oneOff: false,
    },
    {
      id: 'enterprise',
      name: 'Need your own server, POS or ERP integration?',
      hook: 'We start with a discovery session, then a detailed quote you can trim or add to.',
      delivery: '',
      priceFrom: '',
      priceNote: '',
      forWho: 'For businesses that need their own server, a link to their POS or ERP, or a bigger system than the plans above.',
      includes: [
        'Your own Linux VPS & PostgreSQL (SSH tunnel)',
        'Custom API to your POS/ERP',
        'Full documentation',
      ],
      vps: [],
      price: '',
      cta: 'Book a discovery session',
      examples: [
        'Custom API that syncs stock with your POS or ERP',
        'Multi-branch stock and production tracking',
        'AI chatbot that answers from your own product data',
        'Owner dashboard with sales, stock and cash in one view',
      ],
      pros: [
        'Fits your process fully',
        'Your own server, with your data kept apart',
        'Quote items you can take out or add',
      ],
      cons: [
        'A longer build where scope can creep',
        'Needs documentation, handover and a maintenance deal',
        'The highest running cost: own VPS and managed service',
      ],
      featured: false,
      oneOff: false,
      contactOnly: true,
    },
  ],
  caseStudy: {
    eyebrow: 'Case study',
    title: 'From paper counts to data that matches right away',
    beforeLabel: 'Before',
    afterLabel: 'After',
    before: [
      'Several people counted stock on paper sheets.',
      'The results were typed again into Excel.',
      'Then each item was checked one by one against another system by hand.',
    ],
    after: [
      'Staff recorded counts and took photos right from their phones.',
      'The data synced on the spot, complete with photo proof.',
      'The data team ran a single search to spot every discrepancy.',
    ],
    note: 'This case study comes from real client work and is told without naming the company.',
    opname: {
      heading: 'Interactive app preview',
      subheading: 'Try searching an item code or toggling a status below.',
      cardTitle: 'Stock Opname — Dashboard summary',
      cardSubtitle: 'Interactive illustration of the reconciliation view',
      progressText: 'Progress',
      searchLabel: 'Search code or item name',
      searchPlaceholder: 'E.g. BRG-104...',
      filterAria: 'Filter stock status',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'sync', label: 'Synced' },
        { id: 'miss', label: 'Missing data' },
      ] as const,
      syncText: 'Synced',
      missingText: 'Missing data',
      emptyLabel: 'No matching items found',
      items: [
        { code: 'BRG-104', name: 'Kopi Arabika Gayo 1kg', status: 'Sinkron' },
        { code: 'BRG-218', name: 'Susu Oat Barista 1L', status: 'Sinkron' },
        { code: 'BRG-305', name: 'Cup Paper 12oz (Pack)', status: 'Data hilang' },
      ],
    },
  },
  about: {
    eyebrow: 'IT and automation partner',
    title: 'About us',
    body: [
      'We are an IT and automation partner for small business owners in Indonesia. Many SMEs and solopreneurs still count and record by hand, so records drift from reality and hours vanish into repetitive tasks.',
      'We step in to take that tiring busywork off your plate. With automation, we design and build systems around how you work: stock, orders, content, customers, and customer-service chatbots.',
      'Whatever stage your business is in, from one small workflow to a complete system, we listen, map, and stay with you until it runs. Your first consultation is free.',
    ],
    name: null,
    photo: null,
    pillarsTitle: 'How we work with you',
    pillars: [
      {
        title: 'Listening',
        text: 'We start from your story: which process eats the most time, not from a list of features.',
      },
      {
        title: 'Mapping',
        text: 'We map out the flow, then give you a proposal, a time estimate and the exact price before any work starts.',
      },
      {
        title: 'Staying with you',
        text: 'We build the system and hand it over, then stay with you until it runs. Maintenance afterwards is optional.',
      },
    ],
  },
  faq: [
    {
      q: 'Do I need to understand technology?',
      a: 'No. Just tell us which process is the most troublesome, and we design and set up the system.',
    },
    {
      q: 'How long until the system is running?',
      a: 'Spark takes about 1 working day, Lite 2 working days, Starter 3 working days and Growth about 2 weeks. After the mapping session, we give you a firm estimate before you decide.',
    },
    {
      q: 'Are the prices on this page final?',
      a: 'The prices shown are starting prices. We agree on the exact figure after understanding your needs, before any work begins.',
    },
    {
      q: 'What about my business data?',
      a: 'Your data stays yours. We only access what the work needs, and we agree on it together beforehand.',
    },
    {
      q: 'Is there a monthly fee?',
      a: 'Spark and Lite are one-off payments with no monthly fee. From Starter up there is a monthly fee for hosting, the database, the automation engine and maintenance. New features outside the scope are billed per working hour.',
    },
    {
      q: 'How do I get started?',
      a: 'Reach us on WhatsApp or book a free consultation. Describe the process, and we will look at which part is most worth automating first.',
    },
  ],
  howItWorks: {
    eyebrow: 'How it works',
    title: 'From a first chat to a running system',
    steps: [
      {
        title: 'Tell us the process',
        text: 'Reach us on WhatsApp or the form and describe the process that bothers you most. Your first consultation is free.',
      },
      {
        title: 'We map it and propose',
        text: 'We map out your needs, then give you a proposal, a time estimate and the exact price. You agree before any work starts.',
      },
      {
        title: 'We build it and stay with you',
        text: 'We build the system, hand it over and stay with you until it runs. Ongoing maintenance is optional.',
      },
    ],
  },
  contact: {
    title: "Let's talk about your business",
    lede: 'Your first consultation is free. Pick whichever way suits you best, everything reaches us directly.',
    whatsappTitle: 'Chat via WhatsApp',
    whatsappHint: 'If you would rather chat, tell us about your business process here.',
    privacyTitle: 'Your data privacy',
    privacyNote: 'What you send is used only to respond to your request and is never shared with others.',
    labels: { whatsapp: 'Chat via WhatsApp', booking: 'Book a Free Consultation', form: 'Fill in the Form' },
    waMessage: 'Hello TAKTIS, I would like to talk about my business.',
    form: {
      title: 'Free Consultation',
      lede: 'Write it here and we will reply by email or WhatsApp.',
      requiredNote: 'Required',
      name: 'Name',
      namePlaceholder: 'Full name',
      email: 'Email',
      emailPlaceholder: 'name@example.com',
      phone: 'Phone / WhatsApp number',
      phonePlaceholder: '08xxxxxxxxxx',
      sector: 'Business sector (optional)',
      sectorPlaceholder: 'F&B, workshop, etc.',
      message: 'Your question',
      messagePlaceholder: 'Tell us which process you want to automate...',
      submit: 'Send question',
      sending: 'Sending…',
      success: 'Thank you! We received your question and will get back to you soon.',
      failed: 'Your question was not sent. Please try again, or reach us on WhatsApp.',
      privacy: 'Your details are stored only to answer this question and are not shared with anyone else.',
      errors: {
        required: 'This field is required.',
        name: 'Name must be at least 2 characters.',
        email: 'Enter a valid email, for example name@example.com.',
        phone: 'Enter a valid phone number (8–15 digits).',
        message: 'Your question must be between 5 and 2000 characters.',
      },
    },
  },
  sections: {
    services: {
      eyebrow: 'Services',
      title: 'Seven core modules, six extension modules',
      homeTitle: 'Seven modules you can combine to fit your needs',
      lede: 'Each module works on its own, yet shines when connected together. We select and combine only what solves your real bottleneck.',
      extensionTitle: 'Extension modules',
      extensionSubtitle: 'Added when tailored for specific industry needs.',
      modulePrefix: 'Module',
      askModule: 'Ask about this module',
    },
    sectors: {
      homeTitle: 'Pick the sector closest to yours',
      homeSubtitle: 'The same modules fit together differently for every sector. See how your workflow can shift.',
      solusiTitle: 'Pick the sector closest to yours',
      solusiSubtitle: 'The same modules are tailored differently per sector. Pick the closest match and tell us what you need.',
      groups: {
        usaha: 'For business',
        pendidikan: 'For education',
        riset: 'For research',
      },
      backToSolusi: 'Back to all solutions',
      painHeading: 'What usually slows teams down',
      modulesHeading: 'Modules commonly used',
      askSector: 'Ask about this sector',
    },
    plans: {
      eyebrow: 'Plans',
      title: 'Choose the plan that fits your stage',
      subtitle: 'Prices marked "start from" are early estimates. The exact figure is set after we understand your needs, and you agree to it before any work begins.',
      priceFromLabel: 'Start from',
      categoryLabel: 'TAKTIS plan categories',
      tabs: {
        otomasi: { label: 'Automation Systems', hint: 'Setup + monthly · Main' },
        excel: { label: 'Excel Helpers', hint: 'One-off · From IDR 99k' },
      },
      jump: {
        title: 'Want stock, orders and WhatsApp synced automatically, with no manual uploads?',
        text: 'See the Starter and Growth plans for daily workflows that run straight from your team\'s phones.',
        cta: 'See Automation Systems',
      },
      compare: {
        summary: 'Compare all four plans side by side',
        aspect: 'Aspect',
        popularSuffix: '(Popular)',
        rows: [
          { label: 'Payment', values: ['One-off', 'One-off', 'Setup + monthly', 'Setup + monthly'] },
          { label: 'Starting price', values: ['IDR 99,000', 'IDR 499,000', 'IDR 1,499,000 + IDR 99k/mo', 'IDR 3,999,000 + IDR 249k/mo'] },
          { label: 'Delivery estimate', values: ['about 1 working day', 'about 2 working days', 'about 3 working days', 'about 2 weeks'] },
          { label: 'How data gets in', values: ['Pasted into Excel by hand', 'Dropped in and uploaded by hand', 'Entered straight on the phone', 'Synced automatically across channels'] },
          { label: 'Database & hosting', values: ['Local Excel file', 'Offline / Cloudflare Pages', 'Google Sheets + Cloudflare', 'Supabase + Cloudflare / VPS'] },
        ],
      },
      askPlan: 'Ask about this plan',
      contactUs: 'Contact us',
      popular: 'Most popular',
      deliveryLabel: 'Ready in',
      monthlyIncludes: 'Spark and Lite are one-off payments. From Starter up, the monthly fee covers hosting, the database for your plan, the automation engine (n8n), and maintenance and updates.',
      servicesHeading: 'Services',
      backendHeading: 'Backend',
      detailsOpen: 'See details',
      detailsClose: 'Close',
      examplesHeading: 'Example apps (demo)',
      examplesNote: 'Illustrative examples. TAKTIS has no clients yet, so these are not past projects.',
      prosHeading: 'Pros',
      consHeading: 'Cons',
      exclusions: 'Billed separately: API or AI usage (for example Gemini, Veo), the WhatsApp gateway by usage, domain and email, third-party subscriptions, and 24/7 support.',
    },
    faq: { title: 'Frequently asked questions' },
  },
  legal: {
    backHome: 'Back to home',
    reopenCookieBtn: 'Change Cookie Settings',
    privasi: {
      id: 'privasi',
      title: 'Privacy Policy',
      subtitle: 'Our "Routing Only" approach keeps your operational data minimal, confidential and under your control.',
      seo: {
        title: 'Privacy Policy & Data Protection | TAKTIS',
        description:
          'Learn how TAKTIS follows a Routing Only data model, stores contact form enquiries securely and safeguards client business confidentiality.',
      },
      sections: [
        {
          heading: '1. "Routing Only" Data Model',
          body: 'The TAKTIS website acts as an information layer and communication router via WhatsApp and email. We do not collect public account registrations or build visitor user profiles here.',
        },
        {
          heading: '2. Contact Form Storage',
          body: 'Enquiries submitted through our contact form are stored securely in Cloudflare D1 solely so your request is received reliably and handled promptly.',
        },
        {
          heading: '3. Pre-Built Modules & Custom Systems',
          body: 'TAKTIS modules do not harvest visitor personal data. For custom automation projects, client workflows and operational data are strictly confidential.',
        },
        {
          heading: '4. Data Deletion Rights',
          body: 'You may request deletion of your enquiry history at any time via the Data Deletion page or our official WhatsApp contact.',
        },
      ],
    },
    syarat: {
      id: 'syarat',
      title: 'Terms & Conditions',
      subtitle: 'Service terms, liability boundaries, custom project payments and dispute resolution.',
      seo: {
        title: 'Terms & Conditions of Service | TAKTIS',
        description:
          'Read the TAKTIS terms of service covering platform responsibility boundaries, client obligations, custom payment milestones and dispute handling.',
      },
      sections: [
        {
          heading: '1. Two-Tier Liability Boundary',
          body: 'TAKTIS is responsible for the configuration and build of the automation systems we deliver. TAKTIS is not liable for upstream outages or policy changes from external AI platforms or third-party cloud hosts.',
        },
        {
          heading: '2. Client Responsibilities',
          body: 'Clients remain responsible for platform compliance, credential security, messaging policy adherence and keeping their third-party hosting or domain subscriptions active.',
        },
        {
          heading: '3. Payments & Intellectual Property',
          body: 'Custom project deposits and final handover milestones are agreed transparently in writing before work starts, with full workflow access handed over upon completion.',
        },
        {
          heading: '4. Governing Law',
          body: 'These terms are governed by the laws of the Republic of Indonesia with prior good-faith audit and negotiation before formal dispute action.',
        },
      ],
    },
    cookie: {
      id: 'cookie',
      title: 'Cookie & Tracking Policy',
      subtitle: 'Strict opt-in analytics — no tracking script runs until you explicitly consent.',
      seo: {
        title: 'Cookie Policy & Opt-In Analytics | TAKTIS',
        description:
          'TAKTIS runs anonymous analytics only after your consent and stores only local browser preferences for theme, language and consent choice.',
      },
      sections: [
        {
          heading: '1. Consent-Based Analytics',
          body: 'TAKTIS uses anonymous aggregate analytics strictly after opt-in approval, stripping personal identifiers such as emails or phone numbers before logging.',
        },
        {
          heading: '2. Spam Protection & Local Storage',
          body: 'The contact form uses privacy-first spam protection without invasive tracking cookies. Your browser stores only local preferences: taktis-consent, taktis-lang and taktis-theme.',
        },
      ],
    },
    'hapus-data': {
      id: 'hapus-data',
      title: 'Data Deletion Procedure',
      subtitle: 'Request removal of your enquiry history or contact details from our records.',
      seo: {
        title: 'User Data Deletion Procedure | TAKTIS',
        description:
          'Learn how to request permanent deletion of your submitted contact form enquiries and communication details from TAKTIS systems.',
      },
      sections: [
        {
          heading: '1. Submitting a Request',
          body: 'Send a message through our official WhatsApp or contact channel mentioning the name, email address or phone number previously used on the form.',
        },
        {
          heading: '2. Internal Deletion Process',
          body: 'Our team permanently removes matching enquiry rows from Cloudflare D1 and confirms deletion to fulfil your privacy request.',
        },
      ],
    },
  },
  ui: {
    nav: ['Home', 'Services', 'Solutions', 'Plans', 'Case Study', 'About', 'Contact'],
    navTopLinks: ['layanan', 'solusi', 'paket', 'studi-kasus', 'tentang'] as const,
    menu: 'Menu',
    menuClose: 'Close menu',
    menuCta: 'Free Consultation',
    footerNavLabel: 'Site map',
    footerLegalLabel: 'Legal & Privacy',
    footerTagline: 'Operational automation for small businesses and solopreneurs',
    copyright: '© 2026 TAKTIS',
    cookieSettings: 'Cookie Settings',
    skip: 'Skip to content',
    askPlan: 'Ask about this plan',
    themeLabel: 'Toggle light or dark theme',
    backToTop: 'Back to top',
    consent: {
      aria: 'Analytics consent',
      text: 'We use anonymous analytics only after you agree.',
      privacyLink: 'Privacy Policy',
      cookieLink: 'Cookie Policy',
      accept: 'Accept',
      decline: 'Decline',
    },
    switchLabel: 'Choose language',
  },
};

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
          'Seven automation services from TAKTIS for small businesses: stock, production, integrations, orders, content, customer data and a chatbot that answers for you.',
      },
      solusi: {
        title: 'Automation Solutions for Every Sector | TAKTIS',
        description:
          'See TAKTIS automation for food and retail, small manufacturing, distribution, creators, exporters, communities, schools and research. Pick the one closest to you.',
      },
      paket: {
        title: 'Automation Plans and Pricing | TAKTIS',
        description:
          'Choose a TAKTIS automation plan that fits your stage, from Starter to Full Custom. See the starting prices and answers to the questions we hear most often.',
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
  },
  cta: {
    title: 'Ready to tidy up the process that bothers you most?',
    text: 'Your first consultation is free. Tell us about it on WhatsApp or through the form, and we will see which part is best to automate first.',
    secondary: 'Send a question',
  },
  hero: {
    eyebrow: 'IT & automation partner for small businesses and solopreneurs',
    title: 'Work less, gain more.',
    lede: 'TAKTIS helps small businesses in Indonesia hand repetitive work to smart systems that run by themselves, so you can focus on what grows your business.',
    note: 'Your first consultation is free. Tell us the process that bothers you most.',
    toolsIntro: 'Can connect with the tools you already use',
    toolsNote: 'Logos and brand names belong to their respective owners.',
    ctaPrimary: 'Chat on WhatsApp',
    ctaSecondary: 'Free Consultation',
  },
  problem: {
    title: 'The problem is not effort. It is a lack of hands.',    points: [
      'Counting and recording by hand makes the numbers in your records drift from what is actually there.',
      'Small business owners do everything themselves, and one person cannot do many things at once.',
      'Automation takes over the repetitive part, so your time goes back to customers and growth.',
    ],
  },
  modules: [
    { code: '01', title: 'Warehouse & Stock', summary: 'Record stock and match it to reality, with no paper and no retyping.', icon: '01_warehouse_stock.svg', fill: '#38BDF8', stroke: '#0369A1' },
    { code: '02', title: 'Production & Assembly', summary: 'Follow each stage from raw material to finished goods in one view.', icon: '02_production_tracking.svg', fill: '#818CF8', stroke: '#4338CA' },
    { code: '03', title: 'Web & API Integration', summary: 'Connect your website, apps and the tools you already use so data flows by itself.', icon: '03_web_api_taktis_core.svg', fill: '#14B8A6', stroke: '#0F766E' },
    { code: '04', title: 'Sales & Orders', summary: 'Receive, record and track orders from every channel without copy and paste.', icon: '04_sales_orders.svg', fill: '#FBBF24', stroke: '#B45309' },
    { code: '05', title: 'Content Automation', summary: 'Prepare and schedule routine content so your online presence keeps running.', icon: '05_content_automation.svg', fill: '#34D399', stroke: '#047857' },
    { code: '06', title: 'CRM & Database', summary: 'Keep customer data and history tidy, with follow-up reminders built in.', icon: '06_crm_database.svg', fill: '#A78BFA', stroke: '#6D28D9' },
    { code: '07', title: 'AI Chatbot & Service', summary: 'Answer the same questions every day, even from your own documents, while you work on other things.', icon: '07_ai_chatbot_service.svg', fill: '#FB7185', stroke: '#BE123C' },
  ],
  extensionModules: [
    { code: '08', title: 'Market & Price Monitor', summary: 'Collect product lists and prices from sources you may access on a schedule, and tidy them into one table.', icon: 'how_it_works_sync.svg', fill: '#38BDF8', stroke: '#0369A1' },
    { code: '09', title: 'Analytics & Ads', summary: 'See sales and ad numbers in one dashboard, with ad tracking set up correctly.', icon: 'taktis_system_flow.svg', fill: '#818CF8', stroke: '#4338CA' },
    { code: '10', title: 'Revenue & Profit Calculator', summary: 'Work out revenue, cost and net profit automatically from your sales data.', icon: '04_sales_orders.svg', fill: '#FBBF24', stroke: '#B45309' },
    { code: '11', title: 'Business Intro Emails', summary: 'Write and schedule introduction emails to prospective business customers, with follow-up reminders.', icon: 'contact_dispatch.svg', fill: '#34D399', stroke: '#047857' },
    { code: '12', title: 'Learning Modules & Animation', summary: 'Learning material in a web app or Notion, 2D/3D explainer animation, plus summaries and flow charts.', icon: 'approach_delivery_path.svg', fill: '#A78BFA', stroke: '#6D28D9' },
    { code: '13', title: 'Tracking & Research', summary: 'Trace where data or materials came from and how they moved, and find publications that recur in your field.', icon: 'items/shared_record_hub.svg', fill: '#14B8A6', stroke: '#0F766E' },
  ],
  plans: [
    {
      id: 'starter',
      name: 'Starter',
      priceFrom: 'From IDR 499K',
      forWho: 'For businesses that want to tidy up one process.',
      includes: ['One automated workflow', 'A needs-mapping session', 'A short usage guide'],
    },
    {
      id: 'bertumbuh',
      name: 'Growing Business',
      priceFrom: 'From IDR 1.999M',
      forWho: 'For businesses that are getting busy and need several processes connected.',
      includes: ['Several modules that work together', 'Fitted to the tools you already use', 'Initial support after go-live'],
    },
    {
      id: 'custom',
      name: 'Full Custom',
      priceFrom: 'From IDR 3.999M',
      forWho: 'For specific needs that do not fit a standard package.',
      includes: ['A system designed around your process', 'Every part of the system connected', 'Documentation and handover'],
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
        'Stock across several warehouses or shops is hard to match up.',
        'Reseller orders and deliveries are recorded in different places.',
        'Differences in goods are only noticed once it is too late.',
      ],
      modules: ['01', '04', '03', '06'],
      scenario: {
        title: 'A distributor with several warehouses and resellers',
        before: [
          'Each warehouse keeps its own stock notes.',
          'Reseller orders are passed along by chat.',
          'The delivery summary is put together by hand at the end of the day.',
        ],
        after: [
          'Stock at every location is visible in one view.',
          'Reseller orders are recorded and can be tracked.',
          'The delivery summary builds itself.',
        ],
      },
      waMessage: 'Hello TAKTIS, I work in distribution or logistics and would like to talk about automation.',
      seo: {
        title: 'Automation for Distribution and Logistics | TAKTIS',
        description:
          'Match stock across warehouses, record reseller orders and track deliveries in one set of data. TAKTIS helps small distributors. First consultation is free.',
      },
    },
    {
      id: 'kreator-media',
      group: 'usaha',
      name: 'Creators and media',
      title: 'Automation for creators and content teams',
      short: 'Content schedule, audience numbers and sponsor deals.',
      pain: [
        'Content is made and posted one by one on many platforms.',
        'Audience numbers are scattered across many apps.',
        'Collaboration and sponsor offers get lost in chats and email.',
      ],
      modules: ['05', '09', '06', '11'],
      scenario: {
        title: 'A creator with several channels',
        before: [
          'The posting schedule lives in a phone note.',
          'Each platform is opened one at a time to read the numbers.',
          'Sponsor contacts are dug out of old chats.',
        ],
        after: [
          'Content is scheduled from one place.',
          'Audience numbers are gathered in one dashboard.',
          'Sponsor contacts and follow-ups are kept tidy.',
        ],
      },
      waMessage: 'Hello TAKTIS, I am a creator or run a media team and would like to talk about automation.',
      seo: {
        title: 'Automation for Creators and Media | TAKTIS',
        description:
          'Schedule content, gather audience numbers in one dashboard and keep sponsor deals tidy. TAKTIS helps creators and media teams. First consultation is free.',
      },
    },
    {
      id: 'eksportir',
      group: 'usaha',
      name: 'Exporters',
      title: 'Automation for exporters and export beginners',
      short: 'Follow market prices, prospective buyers and shipment data.',
      pain: [
        'Finding and following prices in the target market takes time.',
        'Lists of prospective buyers and chat history are not kept together.',
        'New prospective buyers are contacted one by one.',
      ],
      modules: ['08', '06', '11', '03'],
      scenario: {
        title: 'A small-product exporter with many prospective buyers',
        before: [
          'Market prices are looked up by hand with every offer.',
          'Prospective buyers are noted in various files.',
          'Introduction emails are written one at a time.',
        ],
        after: [
          'Market prices are collected and refreshed on a schedule.',
          'Prospective buyers and their history are kept in one place.',
          'Introduction emails and follow-ups are scheduled.',
        ],
      },
      waMessage: 'Hello TAKTIS, I am an exporter or want to start exporting and would like to talk about automation.',
      seo: {
        title: 'Automation for Exporters and Export Businesses | TAKTIS',
        description:
          'Follow target market prices, tidy prospective buyer data and schedule business introduction emails. TAKTIS helps small exporters. First consultation is free.',
      },
    },
    {
      id: 'event-komunitas',
      group: 'usaha',
      name: 'Events and communities',
      title: 'Automation for event organisers and communities',
      short: 'Sign-ups, attendee data and updates to attendees.',
      pain: [
        'Sign-ups arrive from many places and have to be tallied by hand.',
        'Reminders and news are sent to attendees one by one.',
        'Attendee data is hard to reuse for the next event.',
      ],
      modules: ['03', '06', '05', '07'],
      scenario: {
        title: 'A community that holds regular events',
        before: [
          'Sign-ups are noted from forms, chats and direct messages.',
          'Reminders are sent by hand before the event.',
          'Past attendees are hard to reach again.',
        ],
        after: [
          'Every sign-up goes into one list.',
          'Reminders and information are sent automatically.',
          'Attendee data is kept for the next event.',
        ],
      },
      waMessage: 'Hello TAKTIS, I organise events or run a community and would like to talk about automation.',
      seo: {
        title: 'Automation for Events and Communities | TAKTIS',
        description:
          'Tally sign-ups, send automatic reminders and keep attendee data for the next event. TAKTIS helps event organisers and communities. First consultation is free.',
      },
    },
    {
      id: 'sekolah-pelatihan',
      group: 'pendidikan',
      name: 'Schools and training centres',
      title: 'Automation for schools and training centres',
      short: 'Online learning material, summaries and a chatbot built from your material.',
      pain: [
        'Material is spread over many files and hard to reuse.',
        'The same participant questions are answered again and again by instructors.',
        'Writing summaries and flow charts eats instructors’ time.',
      ],
      modules: ['12', '07', '05', '06'],
      scenario: {
        title: 'A training centre with many participants',
        before: [
          'Material is sent as files and in group chats.',
          'Instructors answer the same questions one at a time.',
          'Summaries of the material are written by hand.',
        ],
        after: [
          'Material is organised in one online learning module.',
          'A chatbot answers from the centre’s own material.',
          'Summaries and flow charts come together faster.',
        ],
      },
      waMessage: 'Hello TAKTIS, I am from a school or training centre and would like to talk about automation.',
      seo: {
        title: 'Automation for Schools and Training Centres | TAKTIS',
        description:
          'Build online learning modules, explainer animation, summaries and a chatbot that answers from your own material. Contact TAKTIS for a free consultation.',
      },
    },
    {
      id: 'riset',
      group: 'riset',
      name: 'Researchers and research institutes',
      title: 'Automation for researchers and research institutes',
      short: 'Data tracking and publication monitoring in your field.',
      pain: [
        'Where data or samples came from and how they moved is hard to trace back.',
        'Following new relevant publications is done by hand.',
        'Results and notes are spread over many files.',
      ],
      modules: ['13', '09', '07', '03'],
      scenario: {
        title: 'A research team tracing data and publications',
        before: [
          'Data history is noted in many files.',
          'New publications are found through manual searches.',
          'Notes from different team members are hard to merge.',
        ],
        after: [
          'The path of the data is traced in one dashboard.',
          'Publications that recur in your field are flagged automatically.',
          'Team notes are kept in one place.',
        ],
      },
      waMessage: 'Hello TAKTIS, I am a researcher or from a research institute and would like to talk about automation.',
      seo: {
        title: 'Automation for Researchers and Research Teams | TAKTIS',
        description:
          'Trace where data came from and how it moved in one dashboard, and follow publications that recur in your field. TAKTIS helps research teams. Free consultation.',
      },
    },
  ],
  sectorsSection: {
    eyebrow: 'Solutions',
    title: 'Pick the sector closest to yours',
    lede: 'The same modules are put together differently for each sector. Pick the closest one, then tell us what you need.',
    groups: { usaha: 'For businesses', pendidikan: 'For education', riset: 'For research' },
    open: 'See the solution',
    painTitle: 'What often eats your time',
    modulesTitle: 'Modules usually used',
    scenarioLabel: 'Example scenario',
    scenarioNote: 'This is an illustration, not a real client story.',
    beforeLabel: 'Before',
    afterLabel: 'After',
    priceNote: 'Prices follow the same plans for every sector. We set the exact figure after understanding your needs.',
    ask: 'Ask about this sector',
    pickerTitle: 'Pick your sector',
    pickerLede: 'See an example of automation closest to your business or institution.',
    notListed: 'Your sector is not listed? Tell us on WhatsApp and we will help map it out.',
  },
  caseStudy: {
    title: 'From paper counts to data that matches right away',
    before: [
      'Several people counted goods on paper.',
      'The results were retyped into Excel.',
      'Then checked one by one against another system by hand.',
    ],
    after: [
      'Staff record counts and photos of goods straight from their phones.',
      'Data syncs instantly, with photo evidence attached.',
      'The data team runs one data search to see the differences.',
    ],
    note: 'This case study comes from real work and is written without naming the client.',
    eyebrow: 'Case study',
    beforeLabel: 'Before',
    afterLabel: 'After',
    compareLabel: 'Drag to compare before and after',
    screens: {
      title: 'Example app screens',
      note: 'Illustrative screens, not real data.',
      login: { caption: 'Sign in with your own account', alt: 'Illustration of the stock count app sign-in page', title: 'Stock Count', subtitle: 'Reconciliation portal', user: 'Username', pass: 'Password', button: 'Sign in' },
      overview: { caption: 'Live summary of reconciliation status', alt: 'Illustration of the dashboard summarising stock reconciliation status', title: 'Dashboard overview', live: 'Live', stats: ['Synchronized', 'Missing data', 'Not available'], progress: 'Overall progress' },
      search: { caption: 'Look up an item, then record the finding with a photo', alt: 'Illustration of the item search page for recording count results', title: 'Search or enter an item code', placeholder: 'Enter an item code to search...', actions: ['Synchronized', 'Missing data', 'Not available'] },
    },
  },
  about: {
    title: 'About us',
    body: [
      'We are an IT and automation partner for small business owners in Indonesia. Many small businesses and solopreneurs still count and record by hand, so the numbers drift from reality and time disappears into repetitive work.',
      'We are here to take over the tiring part. With automation, we design and build systems that fit how you work: stock, orders, content, customers, even a service chatbot.',
      'Whatever stage your business is at, from one small process to a full system, we are ready to listen, map it out and stay with you until it runs. Tell us the process that bothers you most, and your first consultation is on us.',
    ],
    name: null,
    photo: null,
    eyebrow: 'IT & automation partner',
    bubble: "Tell us the process. The coffee's ready.",
    mascotAlt: 'The TAKTIS mascot: a friendly robot in headphones holding a cup of coffee',
    pillarsTitle: 'How we work with you',
    pillars: [
      { title: 'Listening', text: 'We start from your story: which process eats the most time, not from a list of features.' },
      { title: 'Mapping', text: 'We map out the flow, then give you a proposal, a time estimate and the exact price before any work starts.' },
      { title: 'Staying with you', text: 'We build the system and hand it over, then stay with you until it runs. Maintenance afterwards is optional.' },
    ],
  },
  faq: [
    { q: 'Do I need to understand technology?', a: 'No. Just tell us which process is the most troublesome, and we design and set up the system.' },
    { q: 'How long until the system is running?', a: 'It depends on the package and how complex the process is. After the mapping session, we give you an estimate before you decide.' },
    { q: 'Are the prices on this page final?', a: 'The prices shown are starting prices. We set the exact figure after understanding your needs, and you agree to it before any work starts.' },
    { q: 'What about my business data?', a: 'Your data stays yours. We only access what the work needs, and we agree on it together beforehand.' },
    { q: 'Is there a monthly fee?', a: 'Not required. Maintenance and adjustments after the system is running are optional, and we can discuss them whenever you need.' },
    { q: 'How do I get started?', a: 'Reach us on WhatsApp or book a free consultation. Describe the process, and we will look at which part is most worth automating first.' },
  ],
  howItWorks: {
    eyebrow: 'How it works',
    title: 'From a first chat to a running system',
    steps: [
      { title: 'Tell us the process', text: 'Reach us on WhatsApp or the form and describe the process that bothers you most. Your first consultation is free.' },
      { title: 'We map it and propose', text: 'We map out your needs, then give you a proposal, a time estimate and the exact price. You agree before any work starts.' },
      { title: 'We build it and stay with you', text: 'We build the system, hand it over and stay with you until it runs. Ongoing maintenance is optional.' },
    ],
  },
  contact: {
    title: "Let's talk about your business",
    lede: 'Your first consultation is free. Pick whichever way suits you best, everything reaches us directly.',
    privacyNote: 'What you send is used only to respond to your request.',
    labels: { whatsapp: 'Chat on WhatsApp', booking: 'Book a Free Consultation', form: 'Fill in the Form' },
    waMessage: 'Hello TAKTIS, I would like to talk about my business.',
    form: {
      title: 'Have a question?',
      lede: 'Write it here and we will reply by email or WhatsApp.',
      requiredNote: 'All fields are required, except the sector.',
      sector: { label: 'Sector (optional)', none: 'Pick a sector', other: 'Other' },
      name: 'Name',
      email: 'Email',
      phone: 'Phone / WhatsApp number',
      message: 'Your question',
      submit: 'Send question',
      sending: 'Sending…',
      success: 'Thank you! We received your question and will get back to you soon.',
      failed: 'Your question was not sent. Please try again, or reach us on WhatsApp.',
      privacy: 'Your details are stored only to answer this question and are not shared with anyone else. Spam protection by Cloudflare Turnstile.',
      errors: {
        required: 'This field is required.',
        name: 'Name must be at least 2 characters.',
        email: 'Enter a valid email, for example name@example.com.',
        phone: 'Enter a valid phone number (8–15 digits).',
        message: 'Your question must be between 5 and 2000 characters.',
      },
    },
  },
  assistant: {
    launcher: 'Ask the assistant',
    launcherAria: 'Open the TAKTIS assistant',
    title: 'TAKTIS assistant',
    close: 'Close',
    greeting: 'Hi, I am the TAKTIS assistant. I can help you find a page, look at plans, or find the modules that fit your business problem.',
    inputLabel: 'Your question or business problem',
    placeholder: 'For example: stock in the warehouse often does not match',
    send: 'Send',
    quickChoices: 'Quick choices',
    chips: { services: 'Services', plans: 'Plans & prices', solutions: 'Solutions', contact: 'Contact' },
    linksLead: 'Pages you might be looking for:',
    plansLead: 'Plans and starting prices (the exact figure is set after consultation):',
    stackLead: 'Modules that are likely to be used:',
    stackSource: {
      rules: 'Matched from keywords on your device.',
      ai: 'Chosen by a small AI model running in your browser.',
    },
    noMatch: 'Nothing matches yet. Try other words, pick a quick choice, or ask us directly on WhatsApp.',
    refused: {
      empty: 'Please type your question or business problem first.',
      tooLong: 'That message is too long. Shorten it to under 400 characters.',
      offTopic: 'This assistant only helps with TAKTIS pages, plans, and modules for business problems. Try asking about services, plans, or a business process.',
    },
    whatsappLead: "Hi TAKTIS, I'm interested in these modules for my business:",
    whatsapp: 'Discuss on WhatsApp',
    disclaimer: 'This is a first picture. We confirm your needs in the free first consultation.',
    llm: {
      unsupported: 'This browser does not support WebGPU yet, so answers are matched from keywords.',
      enable: 'Turn on local AI',
      enableNote:
        'The small model is downloaded once from TAKTIS storage on Cloudflare and kept in your browser. Your device needs WebGPU and enough graphics memory. Your questions are processed on your device and are not sent to TAKTIS servers.',
      loading: 'Downloading the model… {percent}%',
      ready: 'Local AI is on. Your next questions are answered with help from an AI on your device.',
      failed: 'Local AI cannot run in this browser. Answers stay matched from keywords.',
    },
  },
  sections: {
    services: { eyebrow: 'Services', title: 'Seven modules you can combine to fit your needs' },
    plans: { eyebrow: 'Plans', title: 'Choose what fits your stage' },
    faq: { title: 'Frequently asked questions' },
  },
  ui: {
    nav: ['Home', 'Services', 'Solutions', 'Plans', 'Case Study', 'About', 'Contact'],
    menu: 'Menu',
    menuCta: 'Free consultation',
    footerNavLabel: 'Site map',
    skip: 'Skip to content',
    askPlan: 'Ask about',
    moduleAlt: 'Illustration of the module',
    heroAlt: 'Isometric illustration of a small business workflow that is connected and runs automatically',
    consent: {
      aria: 'Analytics consent',
      text: 'We use anonymous analytics to understand which pages are useful.',
      accept: 'Accept',
      decline: 'Decline',
    },
    switchLabel: 'Choose language',
  },
};

import type { Content } from './content';

export const contentEn: Content = {
  seo: {
    title: 'TAKTIS | Automation and IT Solutions for Small Business',
    description:
      'TAKTIS helps small businesses and solopreneurs in Indonesia automate repetitive work: stock, orders, content, customers and chatbots. First consultation is free.',
  },
  hero: {
    eyebrow: 'IT & automation partner for small businesses and solopreneurs',
    title: 'Work less, gain more.',
    lede: 'TAKTIS helps small businesses in Indonesia hand repetitive work to agentic automation, so you can focus on what grows your business.',
    ctaPrimary: 'Chat on WhatsApp',
    ctaSecondary: 'Free Consultation',
  },
  problem: {
    title: 'The problem is not effort. It is a lack of hands.',
    points: [
      'Counting and recording by hand makes the numbers in your records drift from what is actually there.',
      'Small business owners do everything themselves, and one person cannot do many things at once.',
      'Agentic automation takes over the repetitive part, so your time goes back to customers and growth.',
    ],
  },
  modules: [
    { code: '01', title: 'Warehouse & Stock', summary: 'Record stock and match it to reality, with no paper and no retyping.', icon: '01_warehouse_stock.svg', fill: '#38BDF8', stroke: '#0369A1' },
    { code: '02', title: 'Production & Assembly', summary: 'Follow each stage from raw material to finished goods in one view.', icon: '02_production_tracking.svg', fill: '#818CF8', stroke: '#4338CA' },
    { code: '03', title: 'Web & API Integration', summary: 'Connect your website, apps and the tools you already use so data flows by itself.', icon: '03_web_api_taktis_core.svg', fill: '#14B8A6', stroke: '#0F766E' },
    { code: '04', title: 'Sales & Orders', summary: 'Receive, record and track orders from every channel without copy and paste.', icon: '04_sales_orders.svg', fill: '#FBBF24', stroke: '#B45309' },
    { code: '05', title: 'Content Automation', summary: 'Prepare and schedule routine content so your online presence keeps running.', icon: '05_content_automation.svg', fill: '#34D399', stroke: '#047857' },
    { code: '06', title: 'CRM & Database', summary: 'Keep customer data and history tidy, with follow-up reminders built in.', icon: '06_crm_database.svg', fill: '#A78BFA', stroke: '#6D28D9' },
    { code: '07', title: 'AI Chatbot & Service', summary: 'Answer the same customer questions every day while you work on other things.', icon: '07_ai_chatbot_service.svg', fill: '#FB7185', stroke: '#BE123C' },
  ],
  plans: [
    {
      id: 'starter',
      name: 'Starter',
      priceRange: 'IDR 500K–1.2M',
      forWho: 'For businesses that want to tidy up one process.',
      includes: ['One automated workflow', 'A needs-mapping session', 'A short usage guide'],
    },
    {
      id: 'bertumbuh',
      name: 'Growing Business',
      priceRange: 'IDR 2.5M–3.5M',
      forWho: 'For businesses that are getting busy and need several processes connected.',
      includes: ['Several integrated modules', 'Fitted to the tools you already use', 'Initial support after go-live'],
    },
    {
      id: 'custom',
      name: 'Full Custom',
      priceRange: 'IDR 5.4M–7.5M',
      forWho: 'For specific needs that do not fit a standard package.',
      includes: ['A system designed around your process', 'Cross-module integration', 'Documentation and handover'],
    },
  ],
  retainer: {
    name: 'Retainer (optional)',
    price: 'IDR 400K/month',
    note: 'Maintenance, small fixes and regular adjustments after the system is running.',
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
      'The data team runs one query to see the differences.',
    ],
    note: 'This case study comes from real work and is written without naming the client.',
    eyebrow: 'Case study',
    beforeLabel: 'Before',
    afterLabel: 'After',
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
      'We are here to take over the tiring part. With agentic automation, we design and build systems that fit how you work: stock, orders, content, customers, even a service chatbot.',
      'Whatever stage your business is at, from one small process to a full system, we are ready to listen, map it out and stay with you until it runs. Tell us the process that bothers you most, and your first consultation is on us.',
    ],
    name: null,
    photo: null,
  },
  faq: [
    { q: 'Do I need to understand technology?', a: 'No. Just tell us which process is the most troublesome, and we design and set up the system.' },
    { q: 'How long until the system is running?', a: 'It depends on the package and how complex the process is. After the mapping session, we give you an estimate before you decide.' },
    { q: 'Are the prices on this page final?', a: 'Prices are ranges. We set the exact figure after understanding your needs, and you agree to it before any work starts.' },
    { q: 'What about my business data?', a: 'Your data stays yours. We only access what the work needs, and we agree on it together beforehand.' },
    { q: 'Is there a monthly fee?', a: 'Not required. The IDR 400K/month retainer is optional, for maintenance and adjustments after the system is running.' },
    { q: 'How do I get started?', a: 'Reach us on WhatsApp or book a free consultation. Describe the process, and we will look at which part is most worth automating first.' },
  ],
  contact: {
    title: "Let's talk about your business",
    lede: 'Pick whichever way suits you best. Everything reaches us directly.',
    privacyNote: 'The booking and form buttons open Google pages. What you submit there is used only to respond to your request.',
    labels: { whatsapp: 'Chat on WhatsApp', booking: 'Book a Free Consultation', form: 'Fill in the Form' },
    waMessage: 'Hello TAKTIS, I would like to talk about my business.',
  },
  sections: {
    services: { eyebrow: 'Services', title: 'Seven modules you can combine to fit your needs' },
    plans: { eyebrow: 'Plans', title: 'Choose what fits your stage' },
    faq: { title: 'Frequently asked questions' },
  },
  ui: {
    nav: ['Services', 'Plans', 'Case Study', 'About', 'FAQ', 'Contact'],
    menu: 'Menu',
    skip: 'Skip to content',
    askPlan: 'Ask about',
    moduleAlt: 'Illustration of the module',
    heroAlt: 'Isometric illustration of a small business workflow that is connected and runs automatically',
    consent: {
      aria: 'Analytics consent',
      text: 'We use anonymous analytics to understand which pages are useful. The booking and form buttons open Google pages.',
      accept: 'Accept',
      decline: 'Decline',
    },
    switchLabel: 'Choose language',
  },
};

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
      paket: {
        title: 'Automation Plans and Pricing | TAKTIS',
        description:
          'Choose a TAKTIS automation plan that fits your stage, from Starter to Full Custom. See the price ranges and answers to the questions we hear most often.',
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
      includes: ['Several modules that work together', 'Fitted to the tools you already use', 'Initial support after go-live'],
    },
    {
      id: 'custom',
      name: 'Full Custom',
      priceRange: 'IDR 5.4M–7.5M',
      forWho: 'For specific needs that do not fit a standard package.',
      includes: ['A system designed around your process', 'Every part of the system connected', 'Documentation and handover'],
    },
  ],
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
    { q: 'Are the prices on this page final?', a: 'Prices are ranges. We set the exact figure after understanding your needs, and you agree to it before any work starts.' },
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
      requiredNote: 'All fields are required.',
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
  sections: {
    services: { eyebrow: 'Services', title: 'Seven modules you can combine to fit your needs' },
    plans: { eyebrow: 'Plans', title: 'Choose what fits your stage' },
    faq: { title: 'Frequently asked questions' },
  },
  ui: {
    nav: ['Home', 'Services', 'Plans', 'Case Study', 'About', 'Contact'],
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

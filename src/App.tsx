import { ConsentBanner } from './components/ConsentBanner';
import { Footer } from './components/Footer';
import { GlyphBackground } from './components/GlyphBackground';
import { Header } from './components/Header';
import { Head } from './seo/Head';
import { LangProvider, useContent } from './i18n';
import { About } from './sections/About';
import { CaseStudy } from './sections/CaseStudy';
import { Contact } from './sections/Contact';
import { Faq } from './sections/Faq';
import { Hero } from './sections/Hero';
import { Plans } from './sections/Plans';
import { Problem } from './sections/Problem';
import { Services } from './sections/Services';

function Page() {
  const c = useContent();
  return (
    <>
      <Head />
      <GlyphBackground />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-g2-sm focus:bg-white focus:px-3 focus:py-2">
        {c.ui.skip}
      </a>
      <Header />
      <main id="main" className="relative">
        <Hero />
        <Problem />
        <Services />
        <Plans />
        <CaseStudy />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ConsentBanner />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}

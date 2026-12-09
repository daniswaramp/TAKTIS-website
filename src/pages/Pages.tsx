import { CtaBar } from '../components/CtaBar';
import { About } from '../sections/About';
import { CaseStudy } from '../sections/CaseStudy';
import { Contact } from '../sections/Contact';
import { Faq } from '../sections/Faq';
import { Hero } from '../sections/Hero';
import { HowItWorks } from '../sections/HowItWorks';
import { Plans } from '../sections/Plans';
import { Problem } from '../sections/Problem';
import { Services } from '../sections/Services';
import { SectorDetail } from '../sections/Sector';
import { SectorHub } from '../sections/SectorHub';
import { SectorPicker } from '../sections/SectorPicker';
import { StackAssistant } from '../sections/StackAssistant';
import { Head } from '../seo/Head';
import type { SectorId } from '../lib/sectorIds';

// Sections are direct children of <main> (the Layout), which the scroll snap and reveal CSS rely on.
export const HomePage = () => (
  <>
    <Head page="beranda" />
    <Hero />
    <SectorPicker />
    <StackAssistant />
    <Problem />
    <HowItWorks />
    <CtaBar />
  </>
);

export const ServicesPage = () => (
  <>
    <Head page="layanan" />
    <Services />
    <CtaBar />
  </>
);

export const PlansPage = () => (
  <>
    <Head page="paket" />
    <Plans />
    <Faq />
    <CtaBar />
  </>
);

export const CaseStudyPage = () => (
  <>
    <Head page="studi-kasus" />
    <CaseStudy />
    <CtaBar />
  </>
);

export const AboutPage = () => (
  <>
    <Head page="tentang" />
    <About />
    <CtaBar />
  </>
);

// The contact page is the call to action, so it has no bar of its own.
export const ContactPage = () => (
  <>
    <Head page="kontak" />
    <Contact />
  </>
);

export const SolutionsPage = () => (
  <>
    <Head page="solusi" />
    <SectorHub />
    <CtaBar />
  </>
);

// One component for every sector page; the sector id picks the copy, modules and SEO text.
export const SectorPage = ({ id }: { id: SectorId }) => (
  <>
    <Head page="solusi" sector={id} />
    <SectorDetail id={id} />
    <Plans heading="h2" />
    <CtaBar sector={id} />
  </>
);

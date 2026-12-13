import { CtaBar } from '../components/CtaBar';
import { DynamicPage } from '../components/DynamicPage';
import { About } from '../sections/About';
import { CaseStudy, CaseStudyPreview } from '../sections/CaseStudy';
import { Contact } from '../sections/Contact';
import { Faq } from '../sections/Faq';
import { Hero } from '../sections/Hero';
import { HeroAnalytics } from '../sections/HeroAnalytics';
import { HowItWorks } from '../sections/HowItWorks';
import { Plans } from '../sections/Plans';
import { Problem } from '../sections/Problem';
import { SectorPreview } from '../sections/SectorPreview';
import { Services, ServicesPreview } from '../sections/Services';
import { Head } from '../seo/Head';

export const HomePage = () => (
  <>
    <Head page="beranda" />
    <DynamicPage
      slug="beranda"
      fallback={
        <>
          <Hero />
          <HeroAnalytics />
          <Problem />
          <ServicesPreview />
          <SectorPreview />
          <HowItWorks />
          <CaseStudyPreview />
          <Plans />
          <Faq />
          <CtaBar />
        </>
      }
    />
  </>
);

export const ServicesPage = () => (
  <>
    <Head page="layanan" />
    <DynamicPage
      slug="layanan"
      fallback={
        <>
          <Services />
          <CtaBar />
        </>
      }
    />
  </>
);

export const PlansPage = () => (
  <>
    <Head page="paket" />
    <DynamicPage
      slug="paket"
      fallback={
        <>
          <Plans asPage />
          <Faq />
          <CtaBar />
        </>
      }
    />
  </>
);

export const CaseStudyPage = () => (
  <>
    <Head page="studi-kasus" />
    <DynamicPage
      slug="studi-kasus"
      fallback={
        <>
          <CaseStudy />
          <CtaBar />
        </>
      }
    />
  </>
);

export const AboutPage = () => (
  <>
    <Head page="tentang" />
    <DynamicPage
      slug="tentang"
      fallback={
        <>
          <About />
          <CtaBar />
        </>
      }
    />
  </>
);

export const ContactPage = () => (
  <>
    <Head page="kontak" />
    <DynamicPage slug="kontak" fallback={<Contact />} />
  </>
);

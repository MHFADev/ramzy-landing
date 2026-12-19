import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Facts } from './components/Facts';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Gallery } from './components/Gallery';
import { Compare } from './components/Compare';
import { Faq } from './components/Faq';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { I18nProvider, useI18n } from './i18n';
import { useTheme } from './hooks/useTheme';

function Page() {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a className="skip-link" href="#main">
        {t.common.skip}
      </a>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <Facts />
        <Features />
        <HowItWorks />
        <Gallery />
        <Compare />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <Page />
    </I18nProvider>
  );
}

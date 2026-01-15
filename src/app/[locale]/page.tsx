import { Header } from '@/components/landing/Header';
import {
  Hero,
  StatsWarning,
  Performance,
  LanguageBanner,
  JourneySelector,
  ThanksSection,
  Testimonials,
  OfficialLinks,
  Footer,
} from '@/components/landing/LandingSections';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <StatsWarning />
      <Performance />
      <LanguageBanner />
      <JourneySelector />
      <ThanksSection />
      <Testimonials />
      <OfficialLinks />
      <Footer />
    </main>
  );
}

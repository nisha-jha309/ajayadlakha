import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import HeroSection from './sections/HeroSection';
import TrustSection from './sections/TrustSection';
import ChallengeSection from './sections/ChallengeSection';
import DiagnosisSection from './sections/DiagnosisSection';
import BenefitsSection from './sections/BenefitsSection';
import FrameworkSection from './sections/FrameworkSection';
import ManualSection from './sections/ManualSection';
import AboutSection from './sections/AboutSection';
import BookSection from './sections/BookSection';
import TestimonialSection from './sections/TestimonialSection';
import InsightsSection from './sections/InsightsSection';
import MissionSection from './sections/MissionSection';
import './Home.css';

export default function Home() {
  useDocumentTitle('BrandShaala.ai | Build a Brand. Build Value.');

  return (
    <div className="home-page" id="home">
      <HeroSection />
      <TrustSection />
      <ChallengeSection />
      <DiagnosisSection />
      <BenefitsSection />
      <div id="what-we-do">
        <FrameworkSection />
      </div>
      <ManualSection />
      <AboutSection />
      <BookSection />
      <TestimonialSection />
      <InsightsSection />
      <MissionSection />
    </div>
  );
}

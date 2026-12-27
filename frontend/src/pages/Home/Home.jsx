import { useEffect, useState } from 'react';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { publicCmsApi } from '@/services/publicCmsApi';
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

const DEFAULT_ORDER = [
  'hero',
  'trust',
  'challenge',
  'diagnosis',
  'benefits',
  'framework',
  'manual',
  'about',
  'book',
  'testimonials',
  'insights',
  'contact',
];

const SECTION_MAP = {
  hero: (content) => <HeroSection data={content} />,
  trust: (content) => <TrustSection data={content} />,
  challenge: (content) => <ChallengeSection data={content} />,
  diagnosis: (content) => <DiagnosisSection data={content} />,
  benefits: (content) => <BenefitsSection data={content} />,
  framework: (content) => (
    <div id="what-we-do">
      <FrameworkSection data={content} />
    </div>
  ),
  manual: (content) => <ManualSection data={content} />,
  about: (content) => <AboutSection data={content} />,
  book: (content) => <BookSection data={content} />,
  testimonials: (content) => <TestimonialSection data={content} />,
  insights: (content) => <InsightsSection data={content} />,
  contact: (content) => <MissionSection data={content} />,
};

export default function Home() {
  useDocumentTitle('BrandShaala.ai | Build a Brand. Build Value.');
  const [cmsSections, setCmsSections] = useState(null);

  useEffect(() => {
    let active = true;
    publicCmsApi.getHomepage().then((res) => {
      if (active && res?.items?.length) {
        setCmsSections(res.items);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  if (cmsSections) {
    return (
      <div className="home-page" id="home">
        {cmsSections
          .filter((sec) => sec.visible !== false && SECTION_MAP[sec.key])
          .map((sec) => (
            <div key={sec.key}>{SECTION_MAP[sec.key](sec.content)}</div>
          ))}
      </div>
    );
  }

  return (
    <div className="home-page" id="home">
      {DEFAULT_ORDER.map((key) => (
        <div key={key}>{SECTION_MAP[key](undefined)}</div>
      ))}
    </div>
  );
}

import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { ServicesSection } from './ServicesSection';
import { AreasServicedSection } from './AreasServicedSection';
import { ProjectsShowcaseSection } from './ProjectsShowcaseSection';
import { ReviewsSection } from './ReviewsSection';
import { SkillsCertificationsSection } from './SkillsCertificationsSection';
import { SocialAndMapsSection } from './SocialAndMapsSection';
import { SeoAndBacklinksSection } from './SeoAndBacklinksSection';
import { FaqSection } from './FaqSection';
import { Footer } from './Footer';
import { InstantEstimatorModal } from './InstantEstimatorModal';
import { InspectionBookingModal } from './InspectionBookingModal';
import { AiRoofAdvisorModal } from './AiRoofAdvisorModal';

interface RoofingWebsiteViewProps {
  onNavigateToOps?: () => void;
  onNavigateToMap?: () => void;
}

export const RoofingWebsiteView: React.FC<RoofingWebsiteViewProps> = ({
  onNavigateToOps,
  onNavigateToMap
}) => {
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState(false);
  const [selectedCityForBooking, setSelectedCityForBooking] = useState<string>('McKinney');
  const [activeSection, setActiveSection] = useState<string>('hero');

  const handleOpenBooking = (city?: string) => {
    if (city) setSelectedCityForBooking(city);
    setIsBookingOpen(true);
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen selection:bg-blue-600 selection:text-white relative">
      {/* Top Fixed Navigation Bar */}
      <Navbar
        onOpenEstimator={() => setIsEstimatorOpen(true)}
        onOpenBooking={() => handleOpenBooking()}
        onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Website Sections */}
      <main className="space-y-0">
        {/* 1. Hero Section */}
        <HeroSection
          onOpenBooking={() => handleOpenBooking()}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
          onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
          onNavigateToMap={onNavigateToMap ? onNavigateToMap : () => handleNavigate('social-maps')}
        />

        {/* 2. About Us & Adjuster Credentials Section */}
        <AboutSection onOpenBooking={() => handleOpenBooking()} />

        {/* 3. Services Offered Section */}
        <ServicesSection
          onOpenBooking={() => handleOpenBooking()}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
        />

        {/* 4. Areas Serviced Section */}
        <AreasServicedSection onOpenBooking={(city) => handleOpenBooking(city)} />

        {/* 5. Projects Showcase Section */}
        <ProjectsShowcaseSection
          onOpenBooking={() => handleOpenBooking()}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
        />

        {/* 6. Google Reviews & BBB Ratings Section */}
        <ReviewsSection onOpenBooking={() => handleOpenBooking()} />

        {/* 7. Skills & Certifications Section */}
        <SkillsCertificationsSection />

        {/* 8. Social Media Images & Google Maps Section */}
        <SocialAndMapsSection />

        {/* 9. SEO Canonical & Backlinks Section */}
        <SeoAndBacklinksSection />

        {/* 10. Frequently Asked Questions Section */}
        <FaqSection
          onOpenBooking={() => handleOpenBooking()}
          onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
        />
      </main>

      {/* Footer with All Profiles & Legal info */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenEstimator={() => setIsEstimatorOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Interactive Modals */}
      <InstantEstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onBookInspection={() => {
          setIsEstimatorOpen(false);
          setIsBookingOpen(true);
        }}
      />

      <InspectionBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultCity={selectedCityForBooking}
      />

      <AiRoofAdvisorModal
        isOpen={isAiAdvisorOpen}
        onClose={() => setIsAiAdvisorOpen(false)}
        onBookInspection={() => {
          setIsAiAdvisorOpen(false);
          setIsBookingOpen(true);
        }}
      />
    </div>
  );
};

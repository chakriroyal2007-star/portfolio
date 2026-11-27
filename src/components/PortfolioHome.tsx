import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { CinematicWorldCanvas } from './3d/CinematicWorldCanvas';
import { ProjectShowcase } from './ProjectShowcase';
import { StalkerSection } from './StalkerSection';
import { SkillsSection } from './SkillsSection';
import { AboutSection } from './AboutSection';
import { AchievementsSection } from './AchievementsSection';
import { CertificationsSection } from './CertificationsSection';
import { EducationSection } from './EducationSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';
import { ResumeModal } from './ResumeModal';
import { ProjectDetailModal } from './ProjectDetailModal';
import { ProfileType, Project } from '../types';
import { ArrowDown, Box, Layout, Sparkles } from 'lucide-react';

interface PortfolioHomeProps {
  activeProfile: ProfileType;
  onSwitchProfile: () => void;
  onReplayIntro: () => void;
  onOpenCaseStudy?: (path: string) => void;
}

export const PortfolioHome: React.FC<PortfolioHomeProps> = ({
  activeProfile,
  onSwitchProfile,
  onReplayIntro,
  onOpenCaseStudy,
}) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [viewMode, setViewMode] = useState<'3d' | 'classic'>('3d');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="portfolio-home-container"
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: '#000000',
        color: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'hidden',
      }}
    >
      {/* 1. Main Navigation Bar with Profile Switcher, Resume, Intro Replay & View Toggle */}
      <Navbar
        activeProfile={activeProfile}
        onSwitchProfile={onSwitchProfile}
        onReplayIntro={onReplayIntro}
        onOpenResume={() => setResumeModalOpen(true)}
        activeSection={activeSection}
        onNavigateSection={scrollToSection}
        viewMode={viewMode}
        onToggleViewMode={() => setViewMode((v) => (v === '3d' ? 'classic' : '3d'))}
      />

      {/* 2. Primary Spotlight Experience */}
      {viewMode === '3d' ? (
        <section
          id="hero"
          style={{
            position: 'relative',
            width: '100%',
            height: '92vh',
            minHeight: '620px',
            background: '#000000',
            overflow: 'hidden',
          }}
          aria-label="Interactive 3D Architectural Studio with Chakradhar Avatar"
        >
          {/* Real-time 3D Architectural World with Avatar & TERA Display */}
          <CinematicWorldCanvas
            activeProfile={activeProfile}
            onSelectProject={(proj) => setSelectedProject(proj)}
            onOpenCaseStudy={onOpenCaseStudy}
            onExploreProjects={() => scrollToSection('projects')}
            onViewResume={() => setResumeModalOpen(true)}
            onSwitchToClassic={() => setViewMode('classic')}
          />
        </section>
      ) : (
        <div id="hero">
          <HeroSection
            activeProfile={activeProfile}
            onExploreProjects={() => scrollToSection('projects')}
            onContactClick={() => scrollToSection('contact')}
            onViewResume={() => setResumeModalOpen(true)}
          />
        </div>
      )}

      {/* 3. Stalker Easter Egg Dossier (Revealed when Stalker Profile is Active) */}
      {activeProfile === 'stalker' && <StalkerSection />}

      {/* Main Content Body: Complete Technical Detail Sections */}
      <main style={{ flex: 1, position: 'relative', zIndex: 10 }}>
        {/* 4. Featured Projects Catalogue */}
        <div id="projects">
          <ProjectShowcase
            onOpenProject={(proj) => setSelectedProject(proj)}
            onOpenCaseStudy={onOpenCaseStudy}
          />
        </div>

        {/* 5. Technical Skills Section */}
        <div id="skills">
          <SkillsSection />
        </div>

        {/* 6. About Me Section */}
        <div id="about">
          <AboutSection />
        </div>

        {/* 7. Experience & Achievements Section (Accurately Citing SIH Internal Qualifier) */}
        <div id="achievements">
          <AchievementsSection />
        </div>

        {/* 8. Certifications Section */}
        <CertificationsSection />

        {/* 9. Education Section */}
        <EducationSection />

        {/* 10. Contact Section */}
        <ContactSection />
      </main>

      {/* 11. Site Footer */}
      <Footer onSwitchProfile={onSwitchProfile} onReplayIntro={onReplayIntro} />

      {/* Modals */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenProject={(proj) => setSelectedProject(proj)}
        />
      )}
    </div>
  );
};

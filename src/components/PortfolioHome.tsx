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
}

export const PortfolioHome: React.FC<PortfolioHomeProps> = ({
  activeProfile,
  onSwitchProfile,
  onReplayIntro,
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
          {/* Real-time 3D Architectural World with Avatar & Project Monoliths */}
          <CinematicWorldCanvas
            activeProfile={activeProfile}
            onSelectProject={(proj) => setSelectedProject(proj)}
            onExploreSkills={() => scrollToSection('skills')}
            onViewResume={() => setResumeModalOpen(true)}
          />

          {/* Quick Jump Ribbon at the base of the 3D canvas */}
          <div
            style={{
              position: 'absolute',
              bottom: '0.8rem',
              right: '2.5rem',
              zIndex: 15,
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem',
            }}
          >
            <button
              onClick={() => scrollToSection('projects')}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                borderRadius: '999px',
                padding: '0.4rem 0.9rem',
                color: '#CBD5E1',
                fontSize: '0.76rem',
                fontFamily: 'var(--font-mono, monospace)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.borderColor = '#E50914';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#CBD5E1';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.16)';
              }}
              aria-label="Scroll to detailed project specifications"
            >
              <span>EXPLORE SPECIFICATIONS</span>
              <ArrowDown size={13} color="#E50914" />
            </button>
          </div>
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
          <ProjectShowcase onOpenProject={(proj) => setSelectedProject(proj)} />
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

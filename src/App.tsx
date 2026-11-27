import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CinematicIntro } from './components/CinematicIntro';
import { ProfileSelector } from './components/ProfileSelector';
import { PortfolioHome } from './components/PortfolioHome';
import { TeraCaseStudyPage } from './components/TeraCaseStudyPage';
import { ProfileType } from './types';
import { getSavedProfile, saveProfile } from './utils/storage';

type AppStage = 'intro' | 'profiles' | 'portfolio';

export function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (path: string) => {
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setPathname(path);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };
  const [stage, setStage] = useState<AppStage>(() => {
    if (typeof window === 'undefined') return 'intro';
    try {
      const seen = sessionStorage.getItem('chakri_intro_seen');
      if (seen !== 'true') return 'intro';
      const saved = getSavedProfile();
      return saved ? 'portfolio' : 'profiles';
    } catch {
      return 'intro';
    }
  });

  const [activeProfile, setActiveProfile] = useState<ProfileType>(() => {
    return getSavedProfile() || 'recruiter';
  });

  const handleIntroComplete = () => {
    try {
      sessionStorage.setItem('chakri_intro_seen', 'true');
    } catch {
      // Ignore
    }
    setStage('profiles');
  };

  const handleProfileSelect = (profile: ProfileType) => {
    setActiveProfile(profile);
    saveProfile(profile);
    setStage('portfolio');
  };

  const handleSwitchProfile = () => {
    setStage('profiles');
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setStage('intro');
  };

  if (pathname === '/projects/tera' || pathname === '/projects/tera/') {
    return (
      <TeraCaseStudyPage
        onBackToPortfolio={() => {
          setStage('portfolio');
          navigateTo('/');
        }}
      />
    );
  }

  return (
    <div
      className="portfolio-app-root"
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: '#000000',
        color: '#FFFFFF',
      }}
    >
      <a className="skip-link" href="#hero">
        Skip to main content
      </a>

      <AnimatePresence mode="wait">
        {/* Screen One: Minimal Cinematic brand intro */}
        {stage === 'intro' && (
          <motion.div
            key="screen-intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <CinematicIntro onComplete={handleIntroComplete} />
          </motion.div>
        )}

        {/* Screen Two: Elegant Profile Selection (Who's Watching?) */}
        {stage === 'profiles' && (
          <motion.div
            key="screen-profiles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ProfileSelector onSelectProfile={handleProfileSelect} />
          </motion.div>
        )}

        {/* Screen Three: Polished Personal Portfolio */}
        {stage === 'portfolio' && (
          <motion.div
            key={`screen-portfolio-${activeProfile}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <PortfolioHome
              activeProfile={activeProfile}
              onSwitchProfile={handleSwitchProfile}
              onReplayIntro={handleReplayIntro}
              onOpenCaseStudy={(path) => navigateTo(path)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
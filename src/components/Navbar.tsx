import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, RotateCcw, FileText, Menu, X, Users, Box, Layout } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { getSoundSettings, saveSoundSettings } from '../utils/audio';
import { ProfileType } from '../types';
import { visitorProfiles } from '../data/profiles';

interface NavbarProps {
  activeProfile?: ProfileType;
  onSwitchProfile?: () => void;
  onReplayIntro: () => void;
  onOpenResume: () => void;
  activeSection?: string;
  onNavigateSection?: (sectionId: string) => void;
  viewMode?: '3d' | 'classic';
  onToggleViewMode?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeProfile = 'recruiter',
  onSwitchProfile,
  onReplayIntro,
  onOpenResume,
  activeSection = 'hero',
  onNavigateSection,
  viewMode = '3d',
  onToggleViewMode,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundSettings, setSoundState] = useState(() => getSoundSettings());

  const currentProfileData = visitorProfiles[activeProfile] || visitorProfiles.recruiter;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const nextMuted = !soundSettings.muted;
    setSoundState((prev) => ({ ...prev, muted: nextMuted }));
    saveSoundSettings(nextMuted, soundSettings.volume);
  };

  const navItems = [
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`site-navbar ${scrolled ? 'scrolled' : ''}`}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        background: scrolled ? 'rgba(7, 8, 11, 0.95)' : 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(229, 9, 20, 0.2)' : '1px solid rgba(255, 255, 255, 0.05)',
        transition: 'all 0.3s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '0.8rem clamp(1.2rem, 4vw, 3rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Brand Wordmark & Nav Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
            aria-label="Scroll to top of Beesabattini Chakradhar portfolio"
          >
            <BrandLogo size="sm" isIlluminated={true} />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav-links" style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: activeSection === item.id ? '#FFFFFF' : '#94A3B8',
                  fontSize: '0.88rem',
                  fontWeight: activeSection === item.id ? 700 : 500,
                  cursor: 'pointer',
                  padding: '0.2rem 0',
                  position: 'relative',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                onMouseLeave={(e) => {
                  if (activeSection !== item.id) e.currentTarget.style.color = '#94A3B8';
                }}
              >
                {item.label}
                {activeSection === item.id && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-4px',
                      left: 0,
                      right: 0,
                      height: '2px',
                      background: '#E50914',
                      borderRadius: '1px',
                    }}
                  />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          {/* Mode Switcher Toggle (3D Gallery vs Classic View) */}
          {onToggleViewMode && (
            <button
              onClick={onToggleViewMode}
              style={{
                background: viewMode === '3d' ? 'rgba(229, 9, 20, 0.15)' : 'rgba(255, 255, 255, 0.08)',
                border: viewMode === '3d' ? '1px solid rgba(229, 9, 20, 0.45)' : '1px solid rgba(255, 255, 255, 0.18)',
                color: viewMode === '3d' ? '#FF4D5E' : '#FFFFFF',
                padding: '0.45rem 0.85rem',
                borderRadius: '4px',
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              title={viewMode === '3d' ? 'Switch to Classic Document Layout' : 'Switch to Interactive 3D Gallery'}
              aria-label={viewMode === '3d' ? 'Switch to Classic Document Layout' : 'Switch to Interactive 3D Gallery'}
            >
              {viewMode === '3d' ? <Layout size={13} /> : <Box size={13} />}
              <span>{viewMode === '3d' ? 'CLASSIC VIEW' : '3D GALLERY'}</span>
            </button>
          )}

          {/* Replay Intro Button */}
          <button
            onClick={onReplayIntro}
            style={{
              background: 'rgba(229, 9, 20, 0.1)',
              border: '1px solid rgba(229, 9, 20, 0.35)',
              color: '#FF6B7A',
              padding: '0.45rem 0.8rem',
              borderRadius: '4px',
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.74rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#E50914';
              e.currentTarget.style.color = '#FFFFFF';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(229, 9, 20, 0.1)';
              e.currentTarget.style.color = '#FF6B7A';
            }}
            title="Replay Cinematic Studio Intro"
            aria-label="Replay Cinematic Studio Intro"
          >
            <RotateCcw size={13} />
            <span className="replay-intro-text">Replay Intro</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: soundSettings.muted ? '#64748B' : '#E50914',
              width: '34px',
              height: '34px',
              borderRadius: '4px',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            title={soundSettings.muted ? 'Unmute Audio' : 'Mute Audio'}
            aria-label={soundSettings.muted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {soundSettings.muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          {/* View Resume Button */}
          <button
            onClick={onOpenResume}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              color: '#FFFFFF',
              padding: '0.45rem 0.9rem',
              borderRadius: '4px',
              fontSize: '0.82rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.16)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)')}
            aria-label="Open Resume modal"
          >
            <FileText size={14} color="#E50914" />
            <span className="resume-btn-text">Resume</span>
          </button>

          {/* Profile Switcher Trigger */}
          {onSwitchProfile && (
            <button
              onClick={onSwitchProfile}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                padding: '0.3rem 0.55rem',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#FFFFFF')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)')}
              title={`Active profile: ${currentProfileData.name}. Click to switch profile.`}
              aria-label={`Active profile: ${currentProfileData.name}. Click to switch profile.`}
            >
              <img
                src={currentProfileData.avatarUrl}
                alt={currentProfileData.name}
                style={{ width: '22px', height: '22px', borderRadius: '3px', objectFit: 'cover' }}
              />
              <span style={{ fontSize: '0.78rem', color: '#CBD5E1', fontWeight: 600 }} className="profile-name-text">
                {currentProfileData.name}
              </span>
            </button>
          )}

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-nav-toggle"
            style={{
              background: 'transparent',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#FFFFFF',
              width: '34px',
              height: '34px',
              borderRadius: '4px',
              display: 'none',
              placeItems: 'center',
              cursor: 'pointer',
            }}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          style={{
            background: '#0D0E13',
            borderTop: '1px solid rgba(229, 9, 20, 0.2)',
            padding: '1rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: '#CBD5E1',
                fontSize: '1rem',
                fontWeight: 600,
                textAlign: 'left',
                padding: '0.5rem 0',
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
          {onSwitchProfile && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onSwitchProfile();
              }}
              style={{
                background: 'rgba(229, 9, 20, 0.1)',
                border: '1px solid rgba(229, 9, 20, 0.3)',
                color: '#FF6B7A',
                fontSize: '0.9rem',
                fontWeight: 600,
                textAlign: 'left',
                padding: '0.6rem 0.8rem',
                borderRadius: '4px',
                cursor: 'pointer',
                marginTop: '0.5rem',
              }}
            >
              Switch Profile (Who's Watching?)
            </button>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .desktop-nav-links {
            display: none !important;
          }
          .mobile-nav-toggle {
            display: grid !important;
          }
          .replay-intro-text, .resume-btn-text, .profile-name-text {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

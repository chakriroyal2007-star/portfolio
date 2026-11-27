import React from 'react';
import { ArrowUp, RotateCcw, Heart } from 'lucide-react';
import { personalProfile } from '../config/profile';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSwitchProfile?: () => void;
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(229, 9, 20, 0.2)',
        background: '#060709',
        padding: '4rem clamp(1.5rem, 5vw, 4rem) 3rem clamp(1.5rem, 5vw, 4rem)',
        color: '#64748B',
        fontSize: '0.85rem',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '2.5rem',
            marginBottom: '3rem',
          }}
        >
          {/* Brand Column */}
          <div style={{ maxWidth: '380px' }}>
            <BrandLogo size="sm" isIlluminated={true} />
            <p style={{ marginTop: '1rem', color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.6 }}>
              {personalProfile.tagline}
            </p>
            <div style={{ color: '#64748B', fontSize: '0.82rem', marginTop: '0.4rem', fontFamily: 'var(--font-mono, monospace)' }}>
              Second-Year B.Tech CSE · Amrita Vishwa Vidyapeetham, Bengaluru
            </div>
          </div>

          {/* Quick Links Column */}
          <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: '#E50914',
                  letterSpacing: '0.12em',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                }}
              >
                NAVIGATION
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <li>
                  <a href="#projects" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>
                    Featured Projects
                  </a>
                </li>
                <li>
                  <a href="#skills" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>
                    Technical Skills
                  </a>
                </li>
                <li>
                  <a href="#about" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>
                    About Journey
                  </a>
                </li>
                <li>
                  <a href="#certifications" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>
                    Certifications
                  </a>
                </li>
                <li>
                  <a href="#education" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>
                    Education
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: '#E50914',
                  letterSpacing: '0.12em',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                }}
              >
                EXPERIENCE
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <li>
                  <button
                    onClick={onReplayIntro}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#FF6B7A',
                      padding: 0,
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <RotateCcw size={13} /> Replay Intro
                  </button>
                </li>
                <li>
                  <a
                    href={personalProfile.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#94A3B8', textDecoration: 'none' }}
                  >
                    GitHub Repositories
                  </a>
                </li>
                <li>
                  <a
                    href={personalProfile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#94A3B8', textDecoration: 'none' }}
                  >
                    LinkedIn Network
                  </a>
                </li>
                <li>
                  <button
                    onClick={scrollToTop}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#94A3B8',
                      padding: 0,
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    Back to Top <ArrowUp size={13} />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Copyright Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingTop: '2rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: '0.75rem',
          }}
        >
          <div>
            BEESABATTINI CHAKRADHAR <span style={{ color: '#E50914' }}>·</span> SOFTWARE DEVELOPER PORTFOLIO
          </div>
          <div>
            © {new Date().getFullYear()} BEESABATTINI CHAKRADHAR · ALL RIGHTS RESERVED
          </div>
        </div>
      </div>
    </footer>
  );
};

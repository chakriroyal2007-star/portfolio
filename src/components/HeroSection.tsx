import React from 'react';
import { motion } from 'framer-motion';
import { Play, Mail, FileText, ArrowUpRight } from 'lucide-react';
import { personalProfile } from '../config/profile';
import { visitorProfiles } from '../data/profiles';
import { ProfileType } from '../types';
import { HeroSculpture3D } from './HeroSculpture3D';

interface HeroSectionProps {
  activeProfile?: ProfileType;
  onExploreProjects: () => void;
  onContactClick: () => void;
  onViewResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeProfile = 'recruiter',
  onExploreProjects,
  onContactClick,
  onViewResume,
}) => {
  const currentProfile = visitorProfiles[activeProfile] || visitorProfiles.recruiter;

  return (
    <section
      className="hero-section"
      aria-label="Hero Spotlight: BEESABATTINI CHAKRADHAR"
      style={{
        position: 'relative',
        minHeight: '88vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: '5rem clamp(1.5rem, 5vw, 4.5rem) 4rem clamp(1.5rem, 5vw, 4.5rem)',
        boxSizing: 'border-box',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, rgba(20, 20, 20, 0.5) 0%, #000000 85%)',
      }}
    >
      {/* Subtle Restrained Ambient Crimson Vignette */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: 'min(650px, 70vw)',
          height: 'min(650px, 70vw)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(229, 9, 20, 0.12) 0%, transparent 70%)',
          filter: 'blur(75px)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Hero Grid Container: Left Content, Right 3D Visual */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          alignItems: 'center',
          gap: '2.5rem',
          width: '100%',
          maxWidth: '1360px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 3,
        }}
      >
        {/* Main Hero Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            maxWidth: '720px',
          }}
        >
          {/* Subtle Persona Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.35rem 0.85rem',
              borderRadius: '999px',
              background: 'rgba(229, 9, 20, 0.12)',
              border: '1px solid rgba(229, 9, 20, 0.28)',
              marginBottom: '1.25rem',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#E50914',
                display: 'inline-block',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-mono, "DM Mono", monospace)',
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#FF6B7A',
                textTransform: 'uppercase',
              }}
            >
              {currentProfile.name.toUpperCase()} PERSPECTIVE · BEESABATTINI CHAKRADHAR
            </span>
          </div>

          {/* Brand Name Headline */}
          <div style={{ marginBottom: '1.25rem' }}>
            <div
              style={{
                fontFamily: 'var(--font-display, "Montserrat", sans-serif)',
                fontSize: 'clamp(0.95rem, 2.2vw, 1.5rem)',
                fontWeight: 800,
                letterSpacing: '0.34em',
                textTransform: 'uppercase',
                color: '#A3A3A3',
                lineHeight: 1.1,
                marginBottom: '0.25rem',
              }}
            >
              BEESABATTINI
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-condensed, "Bebas Neue", "Oswald", sans-serif)',
                fontSize: 'clamp(3.8rem, 9.5vw, 7.5rem)',
                fontWeight: 900,
                letterSpacing: '0.04em',
                lineHeight: 0.92,
                margin: 0,
                textTransform: 'uppercase',
                color: '#E50914',
                textShadow: '0 0 35px rgba(229, 9, 20, 0.35)',
              }}
            >
              CHAKRADHAR
            </h1>
          </div>

          {/* Role & Positioning: Computer Science Student · Aspiring Software Engineer */}
          <h2
            style={{
              fontSize: 'clamp(1.15rem, 2.4vw, 1.55rem)',
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.35,
              letterSpacing: '0.01em',
              margin: '0 0 0.5rem 0',
              fontFamily: 'var(--font-body, "Manrope", sans-serif)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ color: '#E50914' }}>Computer Science Student</span>
            <span style={{ color: '#555' }}>·</span>
            <span style={{ color: '#E5E5E5' }}>Aspiring Software Engineer</span>
          </h2>

          <div
            style={{
              fontSize: '0.88rem',
              color: '#94A3B8',
              fontFamily: 'var(--font-mono, monospace)',
              marginBottom: '1.1rem',
            }}
          >
            Amrita Vishwa Vidyapeetham, Bengaluru · 2nd Year B.Tech CSE
          </div>

          {/* Suggested Hero Quote */}
          <p
            style={{
              fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
              lineHeight: 1.6,
              color: '#F3F4F6',
              fontWeight: 500,
              margin: '0 0 0.85rem 0',
              maxWidth: '680px',
              fontFamily: 'var(--font-body, "Manrope", sans-serif)',
            }}
          >
            "Exploring software engineering, solving problems through code, and building projects that turn ideas into reality."
          </p>

          {/* Profile-Tailored Description */}
          <p
            style={{
              fontSize: 'clamp(0.9rem, 1.5vw, 1rem)',
              lineHeight: 1.6,
              color: '#B3B3B3',
              margin: '0 0 2.25rem 0',
              maxWidth: '640px',
              fontFamily: 'var(--font-body, "Manrope", sans-serif)',
            }}
          >
            {currentProfile.heroSubheadline}
          </p>

          {/* Clear Actions: Explore Projects & View Resume (+ Contact) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <button
              onClick={onExploreProjects}
              style={{
                background: '#E50914',
                color: '#FFFFFF',
                border: 'none',
                padding: '0.85rem 2rem',
                borderRadius: '4px',
                fontWeight: 800,
                fontSize: '0.94rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 20px rgba(229, 9, 20, 0.45)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.background = '#FF1A2A';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.background = '#E50914';
              }}
              aria-label="Explore featured software projects"
            >
              <Play size={17} fill="#FFFFFF" />
              <span>Explore Projects</span>
            </button>

            <button
              onClick={onViewResume}
              style={{
                background: '#141414',
                color: '#FFFFFF',
                border: '1px solid #333333',
                padding: '0.85rem 1.8rem',
                borderRadius: '4px',
                fontWeight: 700,
                fontSize: '0.94rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#202020';
                e.currentTarget.style.borderColor = '#E50914';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#141414';
                e.currentTarget.style.borderColor = '#333333';
                e.currentTarget.style.transform = 'none';
              }}
              aria-label="View developer resume modal"
            >
              <FileText size={17} color="#E50914" />
              <span>View Resume</span>
            </button>

            <button
              onClick={onContactClick}
              style={{
                background: 'transparent',
                color: '#B3B3B3',
                border: '1px solid transparent',
                padding: '0.85rem 1.4rem',
                borderRadius: '4px',
                fontWeight: 600,
                fontSize: '0.94rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.border = '1px solid #333333';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#B3B3B3';
                e.currentTarget.style.border = '1px solid transparent';
              }}
              aria-label="Contact Chakradhar directly"
            >
              <Mail size={16} />
              <span>Contact</span>
            </button>
          </div>

          {/* Profile Focus Pillars */}
          <div
            style={{
              marginTop: '2.5rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: '1.75rem',
              flexWrap: 'wrap',
            }}
          >
            {currentProfile.recommendedFocus.slice(0, 3).map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#E50914' }} />
                <span style={{ fontSize: '0.84rem', color: '#D4D4D4', fontWeight: 500 }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right 3D Visual: Elegant Interactive Architectural Sculpture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'relative',
            width: '100%',
            height: 'clamp(360px, 48vh, 520px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          {/* Subtle Background Glow behind 3D Object */}
          <div
            style={{
              position: 'absolute',
              width: '60%',
              height: '60%',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(229, 9, 20, 0.16) 0%, transparent 70%)',
              filter: 'blur(45px)',
              pointerEvents: 'none',
            }}
          />

          <HeroSculpture3D />
        </motion.div>
      </div>
    </section>
  );
};

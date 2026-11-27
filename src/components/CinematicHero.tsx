import React from 'react';
import { motion } from 'framer-motion';
import { Play, Info, Sparkles, Compass } from 'lucide-react';
import { ProfileType, Project } from '../types';
import { projectsData } from '../data/projects';
import { visitorProfiles } from '../data/profiles';

interface CinematicHeroProps {
  activeProfile: ProfileType;
  onOpenProject: (project: Project) => void;
}

export const CinematicHero: React.FC<CinematicHeroProps> = ({
  activeProfile,
  onOpenProject,
}) => {
  const profile = visitorProfiles[activeProfile] || visitorProfiles.recruiter;
  const featuredProject = projectsData[0]; // CYBERTRACE

  return (
    <section
      className="hero-banner-container"
      aria-label="Cosmic Spotlight Feature"
      style={{
        position: 'relative',
        minHeight: '85vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '0 clamp(1.5rem, 5vw, 4.5rem) 6.5rem clamp(1.5rem, 5vw, 4.5rem)',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Semi-transparent Cosmic Nebula Backplate */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(5,7,12,0.45) 50%, rgba(0,0,0,0.85) 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(5,7,12,0.65) 45%, transparent 85%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Hero Content Layer */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'relative', zIndex: 3, maxWidth: '720px' }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.3rem 0.8rem',
            borderRadius: '999px',
            background: 'rgba(255, 82, 101, 0.12)',
            border: '1px solid rgba(255, 82, 101, 0.25)',
            marginBottom: '1rem',
          }}
        >
          <Compass size={13} color="#FF5265" />
          <span
            style={{
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.74rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: '#FF8A98',
              textTransform: 'uppercase',
            }}
          >
            {profile.heroKicker || `TRAJECTORY · ${profile.name}`}
          </span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(2.6rem, 6.2vw, 4.6rem)',
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
            margin: '0 0 1.25rem 0',
            fontFamily: 'var(--font-display, "Cinzel", "Montserrat", sans-serif)',
          }}
        >
          {profile.heroHeadline}
        </h1>

        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            lineHeight: 1.6,
            color: '#CBD5E1',
            margin: '0 0 2.2rem 0',
            maxWidth: '600px',
            fontFamily: 'var(--font-body, "Manrope", sans-serif)',
          }}
        >
          {profile.heroSubheadline}
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem', flexWrap: 'wrap' }}>
          <button
            className="btn-netflix-play"
            onClick={() => onOpenProject(featuredProject)}
            aria-label={`Explore featured project ${featuredProject.title}`}
            style={{
              background: '#FFFFFF',
              color: '#000000',
              border: 'none',
              padding: '0.75rem 1.8rem',
              borderRadius: '4px',
              fontWeight: 700,
              fontSize: '0.92rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: '0 4px 20px rgba(255, 255, 255, 0.25)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'none')}
          >
            <Play size={18} fill="#000" />
            <span>Explore {featuredProject.title}</span>
          </button>

          <button
            className="btn-netflix-info"
            onClick={() => onOpenProject(featuredProject)}
            aria-label="View project details"
            style={{
              background: 'rgba(255, 255, 255, 0.12)',
              color: '#FFFFFF',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              padding: '0.75rem 1.6rem',
              borderRadius: '4px',
              fontWeight: 600,
              fontSize: '0.92rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              cursor: 'pointer',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)')}
          >
            <Info size={18} />
            <span>Architecture & Details</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};

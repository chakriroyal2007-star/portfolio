import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { visitorProfiles } from '../data/profiles';
import { ProfileType } from '../types';
import { playProfileSelectSound } from '../utils/audio';

interface ProfileSelectorProps {
  onSelectProfile: (profile: ProfileType) => void;
}

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({ onSelectProfile }) => {
  const profileKeys: ProfileType[] = ['recruiter', 'developer', 'stalker', 'adventurer'];
  const [hoveredProfile, setHoveredProfile] = useState<ProfileType | null>(null);

  const handleSelect = (id: ProfileType) => {
    playProfileSelectSound();
    onSelectProfile(id);
  };

  return (
    <div
      className="profile-selector-screen"
      style={{
        minHeight: '100vh',
        width: '100%',
        background: '#000000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.5rem',
        boxSizing: 'border-box',
        userSelect: 'none',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: '1200px',
          width: '100%',
        }}
      >
        {/* Large, clean, white sans-serif heading */}
        <h1
          style={{
            fontFamily: 'var(--font-body, "Manrope", -apple-system, BlinkMacSystemFont, sans-serif)',
            fontSize: 'clamp(2.4rem, 5vw, 4rem)',
            fontWeight: 500,
            color: '#FFFFFF',
            margin: '0 0 clamp(2.5rem, 5vw, 4rem) 0',
            letterSpacing: '-0.02em',
          }}
        >
          Who's Watching?
        </h1>

        {/* 4 Profile Cards in a centered horizontal row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'clamp(1.2rem, 3.5vw, 3rem)',
            flexWrap: 'wrap',
          }}
          role="group"
          aria-label="Select user profile"
        >
          {profileKeys.map((key) => {
            const profile = visitorProfiles[key];
            if (!profile) return null;
            const isHovered = hoveredProfile === key;

            return (
              <div
                key={profile.id}
                onClick={() => handleSelect(profile.id)}
                onMouseEnter={() => setHoveredProfile(profile.id)}
                onMouseLeave={() => setHoveredProfile(null)}
                tabIndex={0}
                role="button"
                aria-label={`Enter portfolio as ${profile.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect(profile.id);
                  }
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  cursor: 'pointer',
                  outline: 'none',
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  transition: 'transform 0.25s cubic-bezier(0.2, 0, 0, 1)',
                }}
              >
                {/* Square Avatar Container */}
                <div
                  style={{
                    width: 'clamp(115px, 14vw, 160px)',
                    height: 'clamp(115px, 14vw, 160px)',
                    borderRadius: '5px',
                    overflow: 'hidden',
                    background: '#141414',
                    border: isHovered ? '2.5px solid #FFFFFF' : '2.5px solid transparent',
                    transform: isHovered ? 'scale(1.06)' : 'scale(1)',
                    boxShadow: isHovered ? '0 10px 30px rgba(0, 0, 0, 0.8)' : 'none',
                    transition: 'all 0.25s cubic-bezier(0.2, 0, 0, 1)',
                    position: 'relative',
                  }}
                >
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    loading="eager"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </div>

                {/* Clean Muted Label beneath image */}
                <span
                  style={{
                    marginTop: '0.9rem',
                    fontFamily: 'var(--font-body, "Manrope", sans-serif)',
                    fontSize: 'clamp(1rem, 1.4vw, 1.25rem)',
                    fontWeight: 400,
                    color: isHovered ? '#FFFFFF' : '#808080',
                    transition: 'color 0.2s ease',
                    letterSpacing: '0.01em',
                  }}
                >
                  {profile.name}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

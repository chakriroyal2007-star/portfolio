import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Volume2, VolumeX, FastForward } from 'lucide-react';
import { playCinematicIntroSound, stopIntroSound, ensureAudioResumed, setAudioMuted, getAudioMuted } from '../utils/audio';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'blackout' | 'reveal' | 'settled' | 'hold' | 'fadeout'>('blackout');
  const [isMuted, setIsMuted] = useState(() => getAudioMuted());
  const reducedMotion = useReducedMotion();
  const completedRef = useRef(false);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !isMuted;
    setIsMuted(next);
    setAudioMuted(next);
  };

  const handleFinish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    stopIntroSound();
    onComplete();
  }, [onComplete]);

  // Keyboard accessibility: Escape, Space, or Enter immediately skips to profile selection
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleFinish();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleFinish]);

  // Main Minimal Cinematic Sequence
  useEffect(() => {
    if (reducedMotion) {
      const quick = setTimeout(handleFinish, 1200);
      return () => clearTimeout(quick);
    }

    // Play subtle synthesized audio (handles browser autoplay silently)
    playCinematicIntroSound().catch(() => {});

    // 1. Brief pause in complete blackness (0.0s - 0.7s)
    const tReveal = setTimeout(() => {
      setStage('reveal');
    }, 700);

    // 2. Letters settle into crisp focus (2.6s)
    const tSettle = setTimeout(() => {
      setStage('settled');
    }, 2600);

    // 3. Hold the completed wordmark (3.8s)
    const tHold = setTimeout(() => {
      setStage('hold');
    }, 3800);

    // 4. Smooth transition to profile selection screen (4.6s -> complete at 5.2s)
    const tFade = setTimeout(() => {
      setStage('fadeout');
      setTimeout(handleFinish, 600);
    }, 4600);

    return () => {
      clearTimeout(tReveal);
      clearTimeout(tSettle);
      clearTimeout(tHold);
      clearTimeout(tFade);
      stopIntroSound();
    };
  }, [handleFinish, reducedMotion]);

  // User click on screen unblocks audio if browser blocked it, or skips if double-clicked
  const handleClick = () => {
    ensureAudioResumed();
    // Allow single click to unmute, or double click to skip
  };

  return (
    <AnimatePresence>
      <motion.div
        className="cinematic-brand-intro"
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === 'fadeout' ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        onClick={handleClick}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999999,
          background: '#000000',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          userSelect: 'none',
          cursor: 'default',
        }}
        role="region"
        aria-label="Cinematic Brand Intro: BEESABATTINI CHAKRADHAR"
      >
        {/* Pure Black Background with subtle center crimson illumination during reveal */}
        <motion.div
          animate={{
            opacity: stage === 'blackout' ? 0 : stage === 'reveal' ? 0.35 : stage === 'settled' ? 0.25 : 0.15,
          }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            width: 'min(700px, 90vw)',
            height: 'min(400px, 60vh)',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(229, 9, 20, 0.35) 0%, transparent 70%)',
            filter: 'blur(60px)',
            pointerEvents: 'none',
          }}
        />

        {/* Central Pure Crimson Wordmark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{
            opacity: stage === 'blackout' ? 0 : 1,
            scale: stage === 'blackout' ? 0.96 : stage === 'settled' || stage === 'hold' ? 1 : 0.99,
          }}
          transition={{
            duration: stage === 'reveal' ? 1.6 : 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '0 1.5rem',
          }}
        >
          {/* Supporting Line: BEESABATTINI */}
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{
              opacity: stage === 'blackout' ? 0 : stage === 'reveal' ? 0.75 : 0.9,
              y: stage === 'blackout' ? -4 : 0,
            }}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-display, "Montserrat", sans-serif)',
              fontSize: 'clamp(0.85rem, 2vw, 1.45rem)',
              fontWeight: 800,
              letterSpacing: '0.42em',
              textTransform: 'uppercase',
              color: '#E50914',
              lineHeight: 1.1,
              marginBottom: '0.4rem',
              paddingLeft: '0.42em', // optical centering for tracked-out text
            }}
          >
            BEESABATTINI
          </motion.div>

          {/* Dominant Line: CHAKRADHAR */}
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <h1
              style={{
                fontFamily: 'var(--font-condensed, "Bebas Neue", "Oswald", sans-serif)',
                fontSize: 'clamp(4.2rem, 15vw, 11rem)',
                fontWeight: 900,
                letterSpacing: '0.06em',
                lineHeight: 0.88,
                margin: 0,
                textTransform: 'uppercase',
                color: '#E50914',
                textShadow:
                  stage === 'settled' || stage === 'hold'
                    ? '0 0 40px rgba(229, 9, 20, 0.7), 0 0 90px rgba(229, 9, 20, 0.35)'
                    : '0 0 20px rgba(229, 9, 20, 0.3)',
                transition: 'text-shadow 0.8s ease',
              }}
            >
              CHAKRADHAR
            </h1>

            {/* Subtle light sweep reflection sheen across letters */}
            {stage === 'reveal' && (
              <motion.div
                initial={{ x: '-100%', opacity: 0 }}
                animate={{ x: '130%', opacity: [0, 0.8, 0] }}
                transition={{ duration: 1.8, delay: 0.3, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(105deg, transparent 30%, rgba(255, 255, 255, 0.6) 50%, transparent 70%)',
                  mixBlendMode: 'screen',
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>
        </motion.div>

        {/* Bottom Minimal Controls: Audio Mute & Skip Option */}
        <div
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '2.5rem',
            right: '2.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 20,
            pointerEvents: 'auto',
          }}
        >
          {/* Mute / Unmute Toggle */}
          <button
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '999px',
              padding: '0.45rem 0.85rem',
              color: '#A3A3A3',
              fontSize: '0.78rem',
              fontFamily: 'var(--font-mono, monospace)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#FFFFFF';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#A3A3A3';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
            }}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            <span>{isMuted ? 'UNMUTE' : 'SOUND ON'}</span>
          </button>

          {/* Explicit Skip Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleFinish();
            }}
            aria-label="Skip cinematic intro to profile selection"
            style={{
              background: 'rgba(229, 9, 20, 0.12)',
              border: '1px solid rgba(229, 9, 20, 0.35)',
              borderRadius: '999px',
              padding: '0.45rem 1.1rem',
              color: '#FFFFFF',
              fontSize: '0.78rem',
              fontWeight: 700,
              fontFamily: 'var(--font-mono, monospace)',
              letterSpacing: '0.1em',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#E50914';
              e.currentTarget.style.borderColor = '#E50914';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(229, 9, 20, 0.12)';
              e.currentTarget.style.borderColor = 'rgba(229, 9, 20, 0.35)';
            }}
          >
            <span>SKIP INTRO</span>
            <FastForward size={14} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

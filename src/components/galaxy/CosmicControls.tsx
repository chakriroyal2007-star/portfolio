import React from 'react';
import { RotateCcw, Play, Pause, Volume2, VolumeX, Compass, Navigation } from 'lucide-react';

interface CosmicControlsProps {
  isPaused: boolean;
  onTogglePause: () => void;
  onResetView: () => void;
  isMuted: boolean;
  onToggleSound: () => void;
  currentTrajectory?: string;
}

export const CosmicControls: React.FC<CosmicControlsProps> = ({
  isPaused,
  onTogglePause,
  onResetView,
  isMuted,
  onToggleSound,
  currentTrajectory,
}) => {
  return (
    <div
      className="cosmic-hud-panel"
      style={{
        position: 'fixed',
        bottom: '1.75rem',
        left: '2rem',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        gap: '0.85rem',
        background: 'rgba(5, 7, 12, 0.72)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '8px',
        padding: '0.45rem 0.85rem',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.65)',
        userSelect: 'none',
      }}
      role="toolbar"
      aria-label="Cosmic Environment Controls"
    >
      {/* Trajectory Status Pill */}
      {currentTrajectory && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            paddingRight: '0.85rem',
            borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <Compass size={13} color="#00E5FF" />
          <span
            style={{
              fontSize: '0.72rem',
              fontFamily: 'var(--font-mono, monospace)',
              letterSpacing: '0.12em',
              color: '#00E5FF',
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            {currentTrajectory}
          </span>
        </div>
      )}

      {/* Interactive Guidance Hint */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          paddingRight: '0.85rem',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
        }}
        className="hud-hint-desktop"
      >
        <Navigation size={12} color="#8892B0" />
        <span
          style={{
            fontSize: '0.68rem',
            fontFamily: 'var(--font-mono, monospace)',
            letterSpacing: '0.08em',
            color: '#8892B0',
          }}
        >
          DRAG TO ORBIT · SCROLL TO ZOOM
        </span>
      </div>

      {/* Reset Camera View Button */}
      <button
        onClick={onResetView}
        style={{
          background: 'transparent',
          border: 'none',
          color: '#CCD6F6',
          cursor: 'pointer',
          padding: '0.35rem 0.55rem',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
          fontSize: '0.7rem',
          fontFamily: 'var(--font-mono, monospace)',
          letterSpacing: '0.08em',
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
        title="Reset 3D camera to default overview"
        aria-label="Reset galaxy camera view"
      >
        <RotateCcw size={13} />
        <span>RESET VIEW</span>
      </button>

      {/* Pause / Resume Motion Button */}
      <button
        onClick={onTogglePause}
        style={{
          background: 'transparent',
          border: 'none',
          color: '#CCD6F6',
          cursor: 'pointer',
          padding: '0.35rem 0.55rem',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
          fontSize: '0.7rem',
          fontFamily: 'var(--font-mono, monospace)',
          letterSpacing: '0.08em',
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
        title={isPaused ? 'Resume celestial motion' : 'Pause celestial motion'}
        aria-label={isPaused ? 'Resume galaxy motion' : 'Pause galaxy motion'}
      >
        {isPaused ? <Play size={13} color="#D6FF6B" /> : <Pause size={13} />}
        <span>{isPaused ? 'RESUME' : 'PAUSE'}</span>
      </button>

      {/* Cosmic Audio Ambience Toggle */}
      <button
        onClick={onToggleSound}
        style={{
          background: 'transparent',
          border: 'none',
          color: isMuted ? '#64748B' : '#FF5265',
          cursor: 'pointer',
          padding: '0.35rem 0.55rem',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
          fontSize: '0.7rem',
          fontFamily: 'var(--font-mono, monospace)',
          letterSpacing: '0.08em',
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
        title={isMuted ? 'Enable cosmic audio ambience' : 'Mute cosmic audio'}
        aria-label={isMuted ? 'Unmute cosmic audio' : 'Mute cosmic audio'}
      >
        {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
        <span>{isMuted ? 'AUDIO OFF' : 'AUDIO ON'}</span>
      </button>
    </div>
  );
};

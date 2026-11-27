import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'intro';
  animated?: boolean;
  isIlluminated?: boolean;
  lightSweep?: boolean;
  onClick?: () => void;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  animated = false,
  isIlluminated = true,
  lightSweep = false,
  onClick,
  className = '',
}) => {
  // Size-specific styling presets
  const sizeStyles = {
    sm: {
      subSize: '0.55rem',
      mainSize: '1.25rem',
      letterSpacingSub: '0.22em',
      letterSpacingMain: '0.06em',
      gap: '0.05rem',
    },
    md: {
      subSize: '0.72rem',
      mainSize: '1.75rem',
      letterSpacingSub: '0.28em',
      letterSpacingMain: '0.08em',
      gap: '0.1rem',
    },
    lg: {
      subSize: '1.05rem',
      mainSize: '2.8rem',
      letterSpacingSub: '0.34em',
      letterSpacingMain: '0.09em',
      gap: '0.2rem',
    },
    intro: {
      subSize: 'clamp(1rem, 2.8vw, 1.9rem)',
      mainSize: 'clamp(3rem, 9.8vw, 7.8rem)',
      letterSpacingSub: '0.42em',
      letterSpacingMain: '0.12em',
      gap: '0.3rem',
    },
  };

  const currentSize = sizeStyles[size];

  return (
    <div
      onClick={onClick}
      className={`brand-wordmark-container ${className}`}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: onClick ? 'pointer' : 'default',
        userSelect: 'none',
        position: 'relative',
        textDecoration: 'none',
      }}
      role={onClick ? 'button' : undefined}
      aria-label="BEESABATTINI CHAKRADHAR"
    >
      {/* Line 1: BEESABATTINI (Supporting Line) */}
      <span
        style={{
          fontFamily: 'var(--font-display, "Montserrat", "Bebas Neue", sans-serif)',
          fontSize: currentSize.subSize,
          fontWeight: 800,
          letterSpacing: currentSize.letterSpacingSub,
          textTransform: 'uppercase',
          lineHeight: 1.1,
          margin: 0,
          paddingLeft: currentSize.letterSpacingSub, // Optical alignment for tracked out letters
          color: isIlluminated ? '#FFFFFF' : '#333333',
          background: isIlluminated
            ? 'linear-gradient(180deg, #FFFFFF 0%, #FFB4BE 50%, #E50914 100%)'
            : 'none',
          WebkitBackgroundClip: isIlluminated ? 'text' : 'unset',
          WebkitTextFillColor: isIlluminated ? 'transparent' : 'inherit',
          textShadow: isIlluminated ? '0 0 20px rgba(229, 9, 20, 0.4)' : 'none',
          transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        BEESABATTINI
      </span>

      {/* Line 2: CHAKRADHAR (Dominant Cinematic Line) */}
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <h1
          style={{
            fontFamily: 'var(--font-condensed, "Bebas Neue", "Oswald", sans-serif)',
            fontSize: currentSize.mainSize,
            fontWeight: 900,
            letterSpacing: currentSize.letterSpacingMain,
            textTransform: 'uppercase',
            lineHeight: 0.95,
            margin: `${currentSize.gap} 0 0 0`,
            padding: '0 0.15em',
            color: isIlluminated ? '#E50914' : '#1a0004',
            background: isIlluminated
              ? 'linear-gradient(180deg, #FF4558 0%, #E50914 40%, #B81D24 75%, #5E000A 100%)'
              : 'none',
            WebkitBackgroundClip: isIlluminated ? 'text' : 'unset',
            WebkitTextFillColor: isIlluminated ? 'transparent' : 'inherit',
            filter: isIlluminated
              ? 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.9)) drop-shadow(0 0 25px rgba(229, 9, 20, 0.65)) drop-shadow(0 0 65px rgba(184, 29, 36, 0.35))'
              : 'none',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          CHAKRADHAR
        </h1>

        {/* Specular Light Sweep Sheen (Netflix-grade gloss reflection) */}
        {lightSweep && (
          <div
            className="brand-specular-glint"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(105deg, transparent 30%, rgba(255, 255, 255, 0.85) 50%, rgba(255, 140, 150, 0.6) 55%, transparent 70%)',
              mixBlendMode: 'screen',
              pointerEvents: 'none',
              animation: 'specularGlintSweep 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite',
            }}
          />
        )}
      </div>

      <style>{`
        @keyframes specularGlintSweep {
          0% {
            transform: translateX(-120%) skewX(-15deg);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            transform: translateX(140%) skewX(-15deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Terminal, Sparkles, Moon, Code, ShieldAlert, Heart, Zap } from 'lucide-react';

export const StalkerSection: React.FC = () => {
  const secrets = [
    {
      icon: <Moon size={20} color="#E50914" />,
      title: 'Dark Mode Only',
      desc: 'Cannot write code in light mode. Current favorite editor theme: Tokyo Night + JetBrains Mono with font ligatures.',
    },
    {
      icon: <Coffee size={20} color="#E50914" />,
      title: 'Coffee & Late-Night Commits',
      desc: 'SIH internal qualifier prototype was shipped after an all-nighter with final commits pushed at 4:32 AM fueled by cold brew.',
    },
    {
      icon: <Terminal size={20} color="#E50914" />,
      title: 'Command Line Addiction',
      desc: 'Zsh shell with Starship prompt, custom aliases for everything, and lazygit for rapid Git staging.',
    },
    {
      icon: <Zap size={20} color="#E50914" />,
      title: 'Pet Peeves',
      desc: 'Magic numbers in codebases, missing OpenAPI contracts, unindexed foreign keys, and slow-loading web pages.',
    },
    {
      icon: <Code size={20} color="#E50914" />,
      title: 'Favorite Backend Stack',
      desc: 'Java + Spring Boot for mission-critical enterprise systems; Python + FastAPI for rapid AI prototypes.',
    },
    {
      icon: <Heart size={20} color="#E50914" />,
      title: 'Coding Soundtrack',
      desc: 'Lofi hip hop beats, Hans Zimmer film scores, and ambient synthwave when debugging complex state machines.',
    },
  ];

  return (
    <section
      id="stalker-telemetry"
      style={{
        padding: '4rem clamp(1.5rem, 5vw, 4.5rem)',
        background: '#0A0A0A',
        borderTop: '1px solid rgba(229, 9, 20, 0.25)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      }}
      aria-label="Behind the scenes developer dossier"
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.3rem 0.8rem',
              borderRadius: '999px',
              background: 'rgba(229, 9, 20, 0.12)',
              border: '1px solid rgba(229, 9, 20, 0.3)',
              marginBottom: '0.8rem',
            }}
          >
            <ShieldAlert size={14} color="#E50914" />
            <span
              style={{
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '0.74rem',
                fontWeight: 700,
                color: '#E50914',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              PROFILE: STALKER · CLASSIFIED DOSSIER
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              color: '#FFFFFF',
              margin: '0 0 0.5rem 0',
              fontFamily: 'var(--font-display, "Montserrat", sans-serif)',
            }}
          >
            You caught me. Here’s the <span style={{ color: '#E50914' }}>raw telemetry.</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1rem', margin: 0, maxWidth: '680px' }}>
            Unfiltered coding preferences, late-night origins, and behind-the-scenes realities of building software.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {secrets.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              style={{
                background: '#141414',
                border: '1px solid rgba(255, 255, 255, 0.07)',
                borderRadius: '8px',
                padding: '1.5rem',
              }}
            >
              <div style={{ marginBottom: '0.8rem' }}>{item.icon}</div>
              <h3 style={{ fontSize: '1.1rem', color: '#FFFFFF', margin: '0 0 0.4rem 0', fontWeight: 700 }}>
                {item.title}
              </h3>
              <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

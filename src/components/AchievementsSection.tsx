import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, ShieldCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import { achievementsData } from '../data/achievements';

export const AchievementsSection: React.FC = () => {
  return (
    <section className="carousel-section" style={{ paddingTop: '3.5rem' }} aria-label="Achievements and Milestones">
      <div className="carousel-heading-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--netflix-red)', fontWeight: 700 }}>
            CRITICS' CHOICE & AWARDS
          </span>
          <span style={{ color: '#555' }}>/</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            VERIFIED HIGHLIGHTS
          </span>
        </div>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: '#FFF', margin: 0, fontWeight: 800 }}>
          Proof over <span style={{ color: 'var(--netflix-red)' }}>promises.</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', margin: 0, maxWidth: '640px', fontSize: '1rem' }}>
          Honest track record of competitive hackathons, academic foundations, and deployed technical solutions.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {achievementsData.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            style={{
              background: 'var(--bg-card)',
              border: `1px solid ${item.accent}33`,
              borderRadius: '8px',
              padding: '1.5rem',
              position: 'relative',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: item.accent,
                  background: `${item.accent}15`,
                  padding: '0.25rem 0.6rem',
                  borderRadius: '3px',
                }}
              >
                {item.badge}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {item.year}
              </span>
            </div>

            <h3 style={{ color: '#FFF', fontSize: '1.2rem', margin: '0 0 0.35rem 0', fontWeight: 700 }}>
              {item.title}
            </h3>

            <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.85rem' }}>
              {item.organization}
            </div>

            <p style={{ color: '#CCC', fontSize: '0.88rem', lineHeight: 1.55, margin: '0 0 1rem 0' }}>
              {item.description}
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: item.accent,
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '0.75rem',
              }}
            >
              <ShieldCheck size={15} /> Verified Achievement
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

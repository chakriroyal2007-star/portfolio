import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { educationData } from '../data/education';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="education-section"
      aria-label="Academic Education and Foundations"
      style={{
        padding: '4rem clamp(1.5rem, 5vw, 4.5rem)',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.74rem',
              fontWeight: 800,
              color: '#E50914',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            ACADEMIC FOUNDATION
          </span>
          <span style={{ color: '#444' }}>/</span>
          <span
            style={{
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.74rem',
              color: '#94A3B8',
            }}
          >
            COMPUTER SCIENCE
          </span>
        </div>

        <h2
          style={{
            fontSize: 'clamp(1.9rem, 4vw, 2.8rem)',
            fontWeight: 800,
            color: '#FFFFFF',
            margin: '0 0 0.6rem 0',
            fontFamily: 'var(--font-display, "Montserrat", sans-serif)',
          }}
        >
          Education & <span style={{ color: '#E50914' }}>Foundations.</span>
        </h2>
        <p style={{ color: '#94A3B8', fontSize: '1rem', margin: 0, maxWidth: '640px' }}>
          Undergraduate studies grounding computational theory, data structures, algorithms, and system design fundamentals.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {educationData.map((edu, idx) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            style={{
              background: '#141414',
              border: '1px solid #262626',
              borderRadius: '8px',
              padding: '2rem',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Ambient Corner Flare */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '180px',
                height: '180px',
                background: 'radial-gradient(circle, rgba(229, 9, 20, 0.12) 0%, transparent 70%)',
                filter: 'blur(30px)',
                pointerEvents: 'none',
              }}
            />

            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '8px',
                    background: 'rgba(229, 9, 20, 0.15)',
                    display: 'grid',
                    placeItems: 'center',
                    color: '#E50914',
                    border: '1px solid rgba(229, 9, 20, 0.3)',
                  }}
                >
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#FFF', margin: '0 0 0.25rem 0' }}>
                    {edu.degree}
                  </h3>
                  <div style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>
                    {edu.institution} · <span style={{ color: '#94A3B8' }}>{edu.location}</span>
                  </div>
                </div>
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '0.8rem',
                  color: '#E50914',
                  background: 'rgba(229, 9, 20, 0.1)',
                  padding: '0.35rem 0.8rem',
                  borderRadius: '4px',
                  fontWeight: 700,
                  border: '1px solid rgba(229, 9, 20, 0.25)',
                }}
              >
                {edu.period}
              </div>
            </div>

            {/* Highlights */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.74rem', color: '#64748B', letterSpacing: '0.08em', marginBottom: '0.6rem', textTransform: 'uppercase' }}>
                Key Highlights
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#CBD5E1', fontSize: '0.88rem', lineHeight: 1.7 }}>
                {edu.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>

            {/* Coursework */}
            <div>
              <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.74rem', color: '#64748B', letterSpacing: '0.08em', marginBottom: '0.6rem', textTransform: 'uppercase' }}>
                Relevant Core Coursework
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {edu.coursework.map((course, i) => (
                  <span
                    key={i}
                    style={{
                      fontFamily: 'var(--font-mono, monospace)',
                      fontSize: '0.74rem',
                      color: '#E2E8F0',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      padding: '0.3rem 0.7rem',
                      borderRadius: '4px',
                    }}
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

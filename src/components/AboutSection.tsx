import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, BookOpen, Sparkles, Milestone, ArrowUpRight, GraduationCap, Terminal, Code2, Cpu } from 'lucide-react';
import { personalProfile } from '../config/profile';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="about-section-container"
      style={{
        padding: '5rem clamp(1.5rem, 5vw, 4.5rem)',
        position: 'relative',
        zIndex: 5,
      }}
      aria-label="About Me and Engineering Journey"
    >
      <div style={{ marginBottom: '3rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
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
            BEHIND THE BUILDER
          </span>
          <span style={{ color: '#444' }}>/</span>
          <span
            style={{
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.74rem',
              color: '#94A3B8',
            }}
          >
            ORIGIN & PHILOSOPHY
          </span>
        </div>

        <h2
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
            color: '#FFF',
            margin: '0 0 0.8rem 0',
            fontWeight: 800,
            fontFamily: 'var(--font-display, "Montserrat", sans-serif)',
          }}
        >
          Engineer by study. <span style={{ color: '#E50914' }}>Builder</span> by nature.
        </h2>

        <p
          style={{
            color: '#94A3B8',
            margin: 0,
            maxWidth: '720px',
            fontSize: '1.05rem',
            lineHeight: 1.65,
          }}
        >
          {personalProfile.introduction}
        </p>
      </div>

      {/* Grid of Core Engineering Pillars */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{
            background: '#141414',
            border: '1px solid rgba(229, 9, 20, 0.25)',
            borderRadius: '8px',
            padding: '1.75rem',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '6px',
              background: 'rgba(229, 9, 20, 0.12)',
              display: 'grid',
              placeItems: 'center',
              color: '#E50914',
              marginBottom: '1rem',
            }}
          >
            <Terminal size={22} />
          </div>
          <h3 style={{ color: '#FFF', fontSize: '1.2rem', fontWeight: 700, margin: '0 0 0.5rem 0' }}>
            Backend & Systems Foundations
          </h3>
          <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
            Focusing on Java, Spring Boot, and Python. Actively practicing object-oriented design, REST APIs, relational SQL schema modeling, and core data structures.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          style={{
            background: '#141414',
            border: '1px solid rgba(255, 77, 94, 0.25)',
            borderRadius: '8px',
            padding: '1.75rem',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '6px',
              background: 'rgba(255, 77, 94, 0.12)',
              display: 'grid',
              placeItems: 'center',
              color: '#FF4D5E',
              marginBottom: '1rem',
            }}
          >
            <Cpu size={22} />
          </div>
          <h3 style={{ color: '#FFF', fontSize: '1.2rem', fontWeight: 700, margin: '0 0 0.5rem 0' }}>
            Cloud Fundamentals & Tools
          </h3>
          <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
            Certified in Oracle Cloud Infrastructure (OCI). Learning containerization with Docker, Git version control workflows, and comfortable in Linux terminal environments.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          style={{
            background: '#141414',
            border: '1px solid rgba(214, 255, 107, 0.25)',
            borderRadius: '8px',
            padding: '1.75rem',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '6px',
              background: 'rgba(214, 255, 107, 0.12)',
              display: 'grid',
              placeItems: 'center',
              color: '#D6FF6B',
              marginBottom: '1rem',
            }}
          >
            <Sparkles size={22} />
          </div>
          <h3 style={{ color: '#FFF', fontSize: '1.2rem', fontWeight: 700, margin: '0 0 0.5rem 0' }}>
            Applied AI & Practical Prototypes
          </h3>
          <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
            Experimenting with generative AI APIs, prompt engineering, vector embeddings for resume analysis, and building interactive web tools to help peers.
          </p>
        </motion.div>
      </div>

      {/* Engineering Philosophy Quote Banner */}
      <div
        style={{
          background: '#141414',
          border: '1px solid #262626',
          borderRadius: '8px',
          padding: '2rem 2.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '4px',
            height: '100%',
            background: '#E50914',
          }}
        />
        <div
          style={{
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: '0.74rem',
            color: '#E50914',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          STUDENT PHILOSOPHY
        </div>
        <blockquote
          style={{
            margin: 0,
            fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
            fontWeight: 600,
            color: '#F8FAFC',
            lineHeight: 1.5,
            fontStyle: 'italic',
          }}
        >
          "Exploring software engineering, solving problems through code, and building projects that turn ideas into reality."
        </blockquote>
        <div style={{ color: '#64748B', fontSize: '0.84rem' }}>
          — <strong style={{ color: '#CBD5E1' }}>Beesabattini Chakradhar</strong> · 2nd Year B.Tech CSE, Amrita Vishwa Vidyapeetham, Bengaluru
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Cloud, Sparkles, Cpu } from 'lucide-react';
import { skillsCategories } from '../data/skills';

export const SkillsSection: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'languages':
        return <Code2 size={20} color="var(--netflix-red)" />;
      case 'backend':
        return <Server size={20} color="var(--netflix-red)" />;
      case 'databases':
        return <Database size={20} color="var(--netflix-red)" />;
      case 'frontend':
        return <Layout size={20} color="var(--netflix-red)" />;
      case 'cloud-devops':
        return <Cloud size={20} color="var(--netflix-red)" />;
      case 'ai-ml':
        return <Sparkles size={20} color="var(--netflix-red)" />;
      default:
        return <Code2 size={20} color="var(--netflix-red)" />;
    }
  };

  const filteredCategories =
    selectedCat === 'all'
      ? skillsCategories
      : skillsCategories.filter((c) => c.id === selectedCat);

  return (
    <section className="carousel-section" style={{ paddingTop: '3rem', padding: '3rem clamp(1.5rem, 5vw, 4rem) 0' }} aria-label="Technical Skills and Stack">
      <div className="carousel-heading-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', color: '#FFF', margin: 0, fontWeight: 800 }}>
          The Toolkit
        </h2>
        <p style={{ color: 'var(--text-secondary)', margin: 0, maxWidth: '640px', fontSize: '0.98rem' }}>
          Tools and technologies used for architecting systems from user interface to distributed backends.
        </p>

        {/* Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
          <button
            onClick={() => setSelectedCat('all')}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              padding: '0.4rem 1rem',
              borderRadius: '20px',
              border: selectedCat === 'all' ? '1px solid #FFF' : '1px solid var(--border-subtle)',
              background: selectedCat === 'all' ? '#FFF' : 'rgba(255,255,255,0.06)',
              color: selectedCat === 'all' ? '#000' : '#CCC',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            ALL
          </button>
          {skillsCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                padding: '0.4rem 1rem',
                borderRadius: '20px',
                border: selectedCat === cat.id ? `1px solid ${cat.accent}` : '1px solid var(--border-subtle)',
                background: selectedCat === cat.id ? `${cat.accent}22` : 'rgba(255,255,255,0.06)',
                color: selectedCat === cat.id ? cat.accent : '#CCC',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Skill Categories */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {filteredCategories.map((cat, idx) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            style={{
              background: '#141414',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '6px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden',
              transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, border-color 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'perspective(800px) translateY(-4px) translateZ(6px)';
              e.currentTarget.style.borderColor = 'rgba(229, 9, 20, 0.35)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.7)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'perspective(800px) translateY(0px) translateZ(0px)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: cat.accent,
              }}
            />

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
              {getCategoryIcon(cat.id)}
              <h3 style={{ fontSize: '1.1rem', color: '#FFF', margin: 0, fontWeight: 700 }}>
                {cat.title}
              </h3>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0 0 1.25rem 0' }}>
              {cat.subtitle}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  style={{
                    background: skill.highlight ? 'rgba(255,255,255,0.04)' : 'transparent',
                    border: '1px solid rgba(255,255,255,0.04)',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '4px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <strong style={{ color: '#FFF', fontSize: '0.88rem' }}>{skill.name}</strong>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: skill.highlight ? cat.accent : '#888',
                      }}
                    >
                      {skill.level}
                    </span>
                  </div>
                  <div style={{ color: '#888', fontSize: '0.75rem', marginTop: '0.15rem' }}>
                    {skill.experience}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

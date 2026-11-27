import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, X, ArrowRight, Code2, Trophy, Layers } from 'lucide-react';
import { Project, SkillCategory, Achievement } from '../types';
import { projectsData } from '../data/projects';
import { skillsCategories } from '../data/skills';
import { achievementsData } from '../data/achievements';

interface SearchModalProps {
  onClose: () => void;
  onOpenProject: (project: Project) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ onClose, onOpenProject }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const q = query.trim().toLowerCase();

  const matchedProjects = projectsData.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  );

  const matchedSkills: { cat: string; skill: string }[] = [];
  skillsCategories.forEach((category) => {
    category.skills.forEach((s) => {
      if (
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.experience.toLowerCase().includes(q) ||
        category.title.toLowerCase().includes(q)
      ) {
        matchedSkills.push({ cat: category.title, skill: s.name });
      }
    });
  });

  const matchedAchievements = achievementsData.filter(
    (a) => !q || a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
  );

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search content catalog"
    >
      <motion.div
        style={{
          width: '100%',
          maxWidth: '680px',
          background: '#141519',
          border: '1px solid var(--border-medium)',
          borderRadius: '10px',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0,0,0,0.9)',
        }}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
      >
        {/* Search Input Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1.25rem 1.5rem',
            borderBottom: '1px solid var(--border-subtle)',
            background: '#191a21',
          }}
        >
          <Search size={22} color="var(--netflix-red)" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, technologies (e.g. React, Java, Graph, Hackathon)..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              color: '#FFF',
              fontSize: '1.1rem',
              outline: 'none',
              fontFamily: 'var(--font-sans)',
            }}
          />
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
            aria-label="Close search modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Results List */}
        <div style={{ maxHeight: '60vh', overflowY: 'auto', padding: '1.25rem 1.5rem' }}>
          {/* Projects Results */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.1em',
                marginBottom: '0.75rem',
              }}
            >
              PROJECTS ({matchedProjects.length})
            </div>

            {matchedProjects.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {matchedProjects.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onClose();
                      onOpenProject(p);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem 1rem',
                      background: '#1a1b22',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      border: '1px solid transparent',
                      transition: 'border-color 0.2s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = p.accentColor)}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'transparent')}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <strong style={{ color: '#FFF', fontSize: '0.95rem' }}>{p.title}</strong>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: p.accentColor }}>
                          {p.category}
                        </span>
                      </div>
                      <p style={{ color: '#888', fontSize: '0.82rem', margin: '0.2rem 0 0' }}>
                        {p.subtitle}
                      </p>
                    </div>
                    <ArrowRight size={16} color="#AAA" />
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#666', fontSize: '0.88rem' }}>No projects found for "{query}"</p>
            )}
          </div>

          {/* Skills Results */}
          {matchedSkills.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.1em',
                  marginBottom: '0.75rem',
                }}
              >
                SKILLS & TECHNOLOGIES
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {matchedSkills.slice(0, 12).map((s, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid var(--border-subtle)',
                      color: '#E0E0E8',
                      padding: '0.3rem 0.65rem',
                      borderRadius: '4px',
                    }}
                  >
                    {s.skill} <small style={{ color: '#888' }}>({s.cat})</small>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Achievements Results */}
          {matchedAchievements.length > 0 && (
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.1em',
                  marginBottom: '0.75rem',
                }}
              >
                ACHIEVEMENTS & EDUCATION
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {matchedAchievements.map((a) => (
                  <div
                    key={a.id}
                    style={{
                      padding: '0.65rem 0.85rem',
                      background: '#191a21',
                      borderRadius: '4px',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <strong style={{ color: '#D6FF6B', fontSize: '0.88rem' }}>{a.title}</strong>
                    <p style={{ color: '#888', fontSize: '0.8rem', margin: '0.15rem 0 0' }}>
                      {a.organization} · {a.year}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

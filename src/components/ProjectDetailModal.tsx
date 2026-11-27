import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Check, Plus, ShieldCheck, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import { Project } from '../types';
import { getMyWatchlist, toggleWatchlist, addToSessionHistory } from '../utils/storage';
import { playModalOpenSound } from '../utils/audio';

interface ProjectDetailModalProps {
  project: Project;
  onClose: () => void;
  onOpenProject: (project: Project) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onOpenProject,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'stack' | 'challenges'>('overview');
  const [inWatchlist, setInWatchlist] = useState(false);

  useEffect(() => {
    playModalOpenSound();
    addToSessionHistory(project.id);
    const list = getMyWatchlist();
    setInWatchlist(list.includes(project.id));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project.id, onClose]);

  const handleWatchlist = () => {
    const updated = toggleWatchlist(project.id);
    setInWatchlist(updated);
  };

  return (
    <AnimatePresence>
      <div
        className="modal-overlay"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <motion.div
          className="case-study-modal"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxWidth: '820px' }}
        >
          {/* Close button */}
          <button
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project modal (Esc)"
          >
            <X size={18} />
          </button>

          {/* Modal Header with Project Artwork */}
          <div
            className="modal-header-hero"
            style={{
              position: 'relative',
              height: '300px',
              backgroundImage: `url(${project.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(20,21,25,0.2) 0%, rgba(20,21,25,0.95) 100%)',
              }}
            />

            <div style={{ position: 'relative', zIndex: 2 }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: project.accentColor,
                  letterSpacing: '0.1em',
                  display: 'block',
                  marginBottom: '0.4rem',
                }}
              >
                {project.category} · {project.year}
              </span>

              <h2
                id="modal-project-title"
                style={{
                  fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                  fontWeight: 800,
                  color: '#FFF',
                  margin: '0 0 0.35rem 0',
                }}
              >
                {project.title}
              </h2>

              <p style={{ color: '#D0D0D8', fontSize: '0.98rem', margin: '0 0 1.25rem 0' }}>
                {project.subtitle}
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-netflix-play"
                    style={{ padding: '0.55rem 1.3rem', fontSize: '0.92rem' }}
                  >
                    <ExternalLink size={16} />
                    <span>Live Demo</span>
                  </a>
                )}

                <button
                  onClick={handleWatchlist}
                  className="btn-netflix-info"
                  style={{ padding: '0.55rem 1.1rem', fontSize: '0.92rem' }}
                >
                  {inWatchlist ? (
                    <>
                      <Check size={16} color="#D6FF6B" /> In List
                    </>
                  ) : (
                    <>
                      <Plus size={16} /> Add to List
                    </>
                  )}
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-netflix-info"
                    style={{ padding: '0.55rem 1.1rem', fontSize: '0.92rem' }}
                  >
                    <GithubIcon size={16} /> Source Code
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Modal Tabs Bar */}
          <div
            style={{
              display: 'flex',
              gap: '1.5rem',
              padding: '0 2.5rem',
              borderBottom: '1px solid var(--border-subtle)',
              background: '#141519',
            }}
          >
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'architecture', label: 'Architecture' },
              { id: 'stack', label: 'Tech Stack' },
              { id: 'challenges', label: 'Challenges' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: activeTab === tab.id ? '#FFF' : 'var(--text-secondary)',
                  fontWeight: activeTab === tab.id ? 700 : 500,
                  padding: '0.85rem 0',
                  borderBottom: activeTab === tab.id ? '2px solid var(--netflix-red)' : '2px solid transparent',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Scrollable Content Body */}
          <div className="modal-scroll-body">
            {activeTab === 'overview' && (
              <div>
                <h3 style={{ fontSize: '1.15rem', color: '#FFF', marginTop: 0 }}>The Problem</h3>
                <p style={{ color: '#CCC', lineHeight: 1.6, fontSize: '0.95rem' }}>{project.problem}</p>

                <h3 style={{ fontSize: '1.15rem', color: '#FFF', marginTop: '1.5rem' }}>The Solution</h3>
                <p style={{ color: '#CCC', lineHeight: 1.6, fontSize: '0.95rem' }}>{project.solution}</p>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div>
                <h3 style={{ fontSize: '1.15rem', color: '#FFF', marginTop: 0 }}>System Design & Engineering Decisions</h3>
                <p style={{ color: '#CCC', lineHeight: 1.6, fontSize: '0.95rem' }}>{project.architectureNotes}</p>

                <div
                  style={{
                    background: '#090a0d',
                    border: '1px solid var(--border-medium)',
                    borderRadius: '6px',
                    padding: '1.25rem',
                    margin: '1.25rem 0',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <Layers size={16} color={project.accentColor} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#FFF', fontWeight: 700 }}>
                      SYSTEM FLOW · {project.title}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                    }}
                  >
                    <div style={{ background: '#15161c', padding: '0.6rem 0.8rem', borderRadius: '4px', border: '1px solid #333', textAlign: 'center', flex: 1, minWidth: '100px' }}>
                      <span style={{ fontSize: '0.72rem', color: '#888', display: 'block' }}>CLIENT</span>
                      <strong style={{ fontSize: '0.85rem', color: '#FFF' }}>{project.stack[0]}</strong>
                    </div>
                    <span style={{ color: '#666' }}>➔</span>
                    <div style={{ background: '#15161c', padding: '0.6rem 0.8rem', borderRadius: '4px', border: '1px solid #333', textAlign: 'center', flex: 1, minWidth: '100px' }}>
                      <span style={{ fontSize: '0.72rem', color: '#888', display: 'block' }}>SERVICES</span>
                      <strong style={{ fontSize: '0.85rem', color: '#FFF' }}>{project.stack[2] || 'API Layer'}</strong>
                    </div>
                    <span style={{ color: '#666' }}>➔</span>
                    <div style={{ background: '#15161c', padding: '0.6rem 0.8rem', borderRadius: '4px', border: '1px solid #333', textAlign: 'center', flex: 1, minWidth: '100px' }}>
                      <span style={{ fontSize: '0.72rem', color: '#888', display: 'block' }}>DATABASE</span>
                      <strong style={{ fontSize: '0.85rem', color: '#FFF' }}>{project.stack[3] || 'Storage'}</strong>
                    </div>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.15rem', color: '#FFF' }}>Key Trade-offs</h3>
                <ul style={{ color: '#CCC', paddingLeft: '1.25rem', lineHeight: 1.6, fontSize: '0.92rem' }}>
                  {project.tradeoffs.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'stack' && (
              <div>
                <h3 style={{ fontSize: '1.15rem', color: '#FFF', marginTop: 0 }}>Technologies</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.82rem',
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid var(--border-medium)',
                        color: '#FFF',
                        padding: '0.35rem 0.75rem',
                        borderRadius: '4px',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <h3 style={{ fontSize: '1.15rem', color: '#FFF' }}>Key Features</h3>
                <ul style={{ color: '#CCC', paddingLeft: '1.25rem', lineHeight: 1.6, fontSize: '0.92rem' }}>
                  {project.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'challenges' && (
              <div>
                <h3 style={{ fontSize: '1.15rem', color: '#FFF', marginTop: 0 }}>Challenges & Learnings</h3>
                <ul style={{ color: '#CCC', paddingLeft: '1.25rem', lineHeight: 1.6, fontSize: '0.92rem' }}>
                  {project.challenges.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>

                <div
                  style={{
                    background: 'rgba(214, 255, 107, 0.06)',
                    border: '1px solid rgba(214, 255, 107, 0.2)',
                    padding: '0.85rem 1rem',
                    borderRadius: '6px',
                    marginTop: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                  }}
                >
                  <ShieldCheck size={18} color="#D6FF6B" style={{ flexShrink: 0 }} />
                  <span style={{ color: '#CCC', fontSize: '0.82rem' }}>
                    Verified student engineering project details.
                  </span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

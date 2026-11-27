import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Layers, Play, Info, CheckCircle2, Terminal } from 'lucide-react';
import { GithubIcon } from './Icons';
import { Project } from '../types';
import { projectsData } from '../data/projects';

interface ProjectShowcaseProps {
  onOpenProject: (project: Project) => void;
  onOpenCaseStudy?: (path: string) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ onOpenProject, onOpenCaseStudy }) => {
  return (
    <section
      id="projects"
      className="project-showcase-section"
      aria-label="Featured Projects Showcase"
      style={{
        padding: '5rem clamp(1.5rem, 5vw, 4.5rem)',
        position: 'relative',
        zIndex: 5,
      }}
    >
      {/* Section Header */}
      <div style={{ marginBottom: '3rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.74rem',
              fontWeight: 800,
              color: '#E50914',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            FEATURED PRODUCTIONS
          </span>
          <span style={{ color: '#444' }}>/</span>
          <span
            style={{
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.74rem',
              color: '#94A3B8',
              letterSpacing: '0.1em',
            }}
          >
            ENGINEERING SHOWCASE
          </span>
        </div>

        <h2
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
            fontWeight: 800,
            color: '#FFFFFF',
            margin: '0 0 0.8rem 0',
            lineHeight: 1.15,
            fontFamily: 'var(--font-display, "Montserrat", sans-serif)',
          }}
        >
          Selected Engineering <span style={{ color: '#E50914' }}>Builds.</span>
        </h2>

        <p
          style={{
            color: '#94A3B8',
            fontSize: '1.05rem',
            lineHeight: 1.6,
            maxWidth: '680px',
            margin: 0,
          }}
        >
          Architected with modern software engineering principles, high-concurrency patterns, and intuitive human interfaces.
        </p>
      </div>

      {/* Projects Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
        }}
      >
        {projectsData.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="featured-project-card"
            style={{
              background: '#141414',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '6px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'perspective(900px) translateY(-6px) translateZ(8px)';
              e.currentTarget.style.borderColor = project.accentColor || '#E50914';
              e.currentTarget.style.boxShadow = `0 20px 40px rgba(0, 0, 0, 0.8), 0 0 30px ${project.accentColor}25`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'perspective(900px) translateY(0px) translateZ(0px)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Top Accent Line */}
            <div
              style={{
                height: '3px',
                width: '100%',
                background: `linear-gradient(90deg, ${project.accentColor || '#E50914'}, transparent)`,
              }}
            />

            {/* Featured Screenshot Preview */}
            {project.image && (
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 9',
                  overflow: 'hidden',
                  background: '#09090B',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                }}
              >
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 50%, rgba(20, 20, 20, 0.92) 100%)',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            )}

            {/* Card Header & Metadata */}
            <div style={{ padding: '1.75rem 1.75rem 1rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1rem',
                  gap: '0.5rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono, monospace)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    color: project.accentColor || '#E50914',
                    background: `${project.accentColor || '#E50914'}18`,
                    padding: '0.25rem 0.65rem',
                    borderRadius: '3px',
                  }}
                >
                  {project.category}
                </span>

                <span
                  style={{
                    fontFamily: 'var(--font-mono, monospace)',
                    fontSize: '0.75rem',
                    color: '#64748B',
                  }}
                >
                  {project.year}
                </span>
              </div>

              <h3
                style={{
                  fontSize: '1.45rem',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  margin: '0 0 0.4rem 0',
                  letterSpacing: '-0.01em',
                }}
              >
                {project.title}
              </h3>

              <div
                style={{
                  fontSize: '0.84rem',
                  color: '#CBD5E1',
                  fontWeight: 600,
                  marginBottom: project.tagline ? '0.45rem' : '1rem',
                  lineHeight: 1.4,
                }}
              >
                {project.subtitle}
              </div>

              {project.tagline && (
                <div
                  style={{
                    fontSize: '0.82rem',
                    color: project.accentColor || '#E50914',
                    fontWeight: 700,
                    fontStyle: 'italic',
                    marginBottom: '0.75rem',
                  }}
                >
                  {project.tagline}
                </div>
              )}

              <p
                style={{
                  color: '#94A3B8',
                  fontSize: '0.88rem',
                  lineHeight: 1.65,
                  margin: '0 0 1.25rem 0',
                }}
              >
                {project.description}
              </p>

              {/* Tech Stack Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.5rem' }}>
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontFamily: 'var(--font-mono, monospace)',
                      fontSize: '0.72rem',
                      color: '#E2E8F0',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      padding: '0.2rem 0.55rem',
                      borderRadius: '3px',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Action Footer */}
            <div
              style={{
                marginTop: 'auto',
                padding: '1.1rem 1.75rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                background: 'rgba(0, 0, 0, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
              }}
            >
              {project.caseStudyPath && onOpenCaseStudy ? (
                <button
                  onClick={() => onOpenCaseStudy(project.caseStudyPath!)}
                  style={{
                    background: project.accentColor || '#E50914',
                    border: 'none',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: '0.45rem 0.9rem',
                    borderRadius: '4px',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                  aria-label={`Read case study for ${project.title}`}
                >
                  <Info size={15} />
                  <span>Read case study</span>
                </button>
              ) : (
                <button
                  onClick={() => onOpenProject(project)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = project.accentColor || '#E50914')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                  aria-label={`View deep dive architectural details for ${project.title}`}
                >
                  <Info size={16} color={project.accentColor || '#E50914'} />
                  <span>Architecture & Deep Dive</span>
                </button>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: '#94A3B8',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      textDecoration: 'none',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-mono, monospace)',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#FFF')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
                    aria-label={`View source code of ${project.title} on GitHub`}
                  >
                    <GithubIcon size={15} />
                    <span>{project.caseStudyPath ? 'Source code' : 'GitHub'}</span>
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: project.accentColor || '#E50914',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      textDecoration: 'none',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono, monospace)',
                      background: `${project.accentColor || '#E50914'}15`,
                      padding: '0.25rem 0.6rem',
                      borderRadius: '3px',
                      border: `1px solid ${project.accentColor || '#E50914'}35`,
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = project.accentColor || '#E50914';
                      e.currentTarget.style.color = '#FFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = `${project.accentColor || '#E50914'}15`;
                      e.currentTarget.style.color = project.accentColor || '#E50914';
                    }}
                    aria-label={`Open live demonstration of ${project.title}`}
                  >
                    <ExternalLink size={13} />
                    <span>{project.caseStudyPath ? 'Prototype demo' : 'Live Demo'}</span>
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

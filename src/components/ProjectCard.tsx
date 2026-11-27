import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Info, Plus, Check } from 'lucide-react';
import { Project } from '../types';
import { getMyWatchlist, toggleWatchlist } from '../utils/storage';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
  progressPercent?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpen, progressPercent }) => {
  const [inWatchlist, setInWatchlist] = useState(false);

  useEffect(() => {
    const list = getMyWatchlist();
    setInWatchlist(list.includes(project.id));
  }, [project.id]);

  const handleToggleWatchlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = toggleWatchlist(project.id);
    setInWatchlist(updated);
  };

  return (
    <motion.div
      className="netflix-card"
      onClick={() => onOpen(project)}
      whileHover={{ scale: 1.05, y: -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      style={{
        flex: '0 0 clamp(260px, 24vw, 320px)',
        background: '#121316',
        borderRadius: '6px',
        overflow: 'hidden',
        cursor: 'pointer',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
      }}
      aria-label={`View ${project.title}`}
    >
      {/* Artwork Thumbnail Box */}
      <div
        style={{
          position: 'relative',
          height: '175px',
          width: '100%',
          backgroundImage: `url(${project.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: '#0c0d10',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, transparent 40%, rgba(18, 19, 22, 0.95) 100%)',
          }}
        />

        {/* Category Tag */}
        <span
          style={{
            position: 'absolute',
            top: '0.65rem',
            left: '0.65rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            fontWeight: 700,
            color: '#FFF',
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(6px)',
            padding: '0.2rem 0.5rem',
            borderRadius: '2px',
          }}
        >
          {project.category}
        </span>

        {/* Progress bar if continuing */}
        {typeof progressPercent === 'number' && (
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '3px',
              backgroundColor: 'rgba(255,255,255,0.2)',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progressPercent}%`,
                backgroundColor: 'var(--netflix-red)',
              }}
            />
          </div>
        )}
      </div>

      {/* Card Body */}
      <div style={{ padding: '0.9rem 1rem 1.1rem 1rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
          <button
            className="btn-circle-action primary"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(project);
            }}
            aria-label="Play case study"
          >
            <Play size={13} fill="#000" />
          </button>

          <button
            className="btn-circle-action"
            onClick={handleToggleWatchlist}
            aria-label={inWatchlist ? 'Remove from My List' : 'Add to My List'}
          >
            {inWatchlist ? <Check size={13} color="#D6FF6B" /> : <Plus size={13} />}
          </button>

          <button
            className="btn-circle-action"
            style={{ marginLeft: 'auto' }}
            onClick={(e) => {
              e.stopPropagation();
              onOpen(project);
            }}
            aria-label="More details"
          >
            <Info size={13} />
          </button>
        </div>

        <h3 style={{ color: '#FFF', fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.35rem 0' }}>
          {project.title}
        </h3>

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '0.82rem',
            lineHeight: 1.45,
            margin: '0 0 0.75rem 0',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.description}
        </p>

        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginTop: 'auto' }}>
          {project.stack.slice(0, 3).map((s) => (
            <span
              key={s}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                color: '#AAA',
                background: 'rgba(255,255,255,0.05)',
                padding: '0.15rem 0.45rem',
                borderRadius: '2px',
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

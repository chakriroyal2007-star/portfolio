import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Project } from '../types';
import { ProjectCard } from './ProjectCard';

interface ContentCarouselProps {
  title: string;
  badge?: string;
  projects: Project[];
  onOpenProject: (project: Project) => void;
  progressMap?: Record<string, number>;
}

export const ContentCarousel: React.FC<ContentCarouselProps> = ({
  title,
  badge,
  projects,
  onOpenProject,
  progressMap,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: -600, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: 600, behavior: 'smooth' });
    }
  };

  if (!projects || projects.length === 0) return null;

  return (
    <section className="carousel-section" aria-label={title} style={{ marginBottom: '2.75rem', padding: '0 clamp(1.5rem, 5vw, 4rem)' }}>
      <div className="carousel-heading-row" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <h2 style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.45rem)', fontWeight: 700, color: '#EAEAEA', margin: 0, letterSpacing: '-0.01em' }}>
          {title}
          {badge && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400, marginLeft: '0.6rem' }}>
              · {badge}
            </span>
          )}
        </h2>
      </div>

      <div className="carousel-viewport-wrapper" style={{ position: 'relative' }}>
        <button
          className="carousel-arrow left"
          onClick={scrollLeft}
          aria-label={`Scroll ${title} left`}
        >
          <ChevronLeft size={28} />
        </button>

        <div className="carousel-track" ref={trackRef}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={onOpenProject}
              progressPercent={progressMap ? progressMap[project.id] : undefined}
            />
          ))}
        </div>

        <button
          className="carousel-arrow right"
          onClick={scrollRight}
          aria-label={`Scroll ${title} right`}
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </section>
  );
};

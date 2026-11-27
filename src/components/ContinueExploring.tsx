import React, { useState, useEffect } from 'react';
import { Trash2, History } from 'lucide-react';
import { Project, SessionHistoryItem } from '../types';
import { getSessionHistory, clearSessionHistory } from '../utils/storage';
import { projectsData } from '../data/projects';
import { ContentCarousel } from './ContentCarousel';

interface ContinueExploringProps {
  onOpenProject: (project: Project) => void;
}

export const ContinueExploring: React.FC<ContinueExploringProps> = ({ onOpenProject }) => {
  const [historyItems, setHistoryItems] = useState<SessionHistoryItem[]>([]);

  const loadHistory = () => {
    const items = getSessionHistory();
    setHistoryItems(items);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleClear = () => {
    clearSessionHistory();
    setHistoryItems([]);
  };

  if (historyItems.length === 0) return null;

  const historyProjects = historyItems
    .map((item) => projectsData.find((p) => p.id === item.projectId))
    .filter((p): p is Project => Boolean(p));

  const progressMap: Record<string, number> = {};
  historyItems.forEach((item) => {
    progressMap[item.projectId] = item.progressPercent;
  });

  return (
    <div style={{ position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          top: '0',
          right: '3.5rem',
          zIndex: 10,
        }}
      >
        <button
          onClick={handleClear}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
          }}
          aria-label="Clear session history"
          title="Clear browsing history"
        >
          <Trash2 size={13} /> Clear History
        </button>
      </div>

      <ContentCarousel
        title="Continue Exploring"
        badge="Session Activity"
        projects={historyProjects}
        onOpenProject={onOpenProject}
        progressMap={progressMap}
      />
    </div>
  );
};

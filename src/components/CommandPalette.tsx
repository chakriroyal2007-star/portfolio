import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Command, ArrowRight, User, Terminal, Sparkles, Mail, FileText, FolderKanban, Award, Cpu, Home } from 'lucide-react';
import { ProfileType, Project } from '../types';
import { projectsData } from '../data/projects';
import { personalProfile } from '../config/profile';

interface CommandPaletteProps {
  onClose: () => void;
  onSelectTab: (tab: string) => void;
  onSelectProfile: (profile: ProfileType) => void;
  onOpenProject: (project: Project) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  onClose,
  onSelectTab,
  onSelectProfile,
  onOpenProject,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const defaultCommands = [
    {
      id: 'home',
      label: 'Home Feed',
      detail: 'Return to personalized streaming hero',
      icon: <Home size={16} />,
      action: () => {
        onSelectTab('home');
        onClose();
      },
    },
    {
      id: 'projects',
      label: 'Browse All Projects',
      detail: 'View complete catalog of engineering builds',
      icon: <FolderKanban size={16} />,
      action: () => {
        onSelectTab('projects');
        onClose();
      },
    },
    {
      id: 'skills',
      label: 'Technical Toolkit & Stack',
      detail: 'Inspect languages, frontend, backend & system skills',
      icon: <Cpu size={16} />,
      action: () => {
        onSelectTab('skills');
        onClose();
      },
    },
    {
      id: 'achievements',
      label: 'Education & Hackathons',
      detail: 'Smart India Hackathon 2026 internal qualifier, Amrita Bengaluru education',
      icon: <Award size={16} />,
      action: () => {
        onSelectTab('achievements');
        onClose();
      },
    },
    {
      id: 'prof-recruiter',
      label: 'Switch to Recruiter Mode',
      detail: 'Optimized for internship and role evaluations',
      icon: <User size={16} />,
      action: () => {
        onSelectProfile('recruiter');
        onClose();
      },
    },
    {
      id: 'prof-dev',
      label: 'Switch to Developer Mode',
      detail: 'Deeper dive into architecture, schemas & code',
      icon: <Terminal size={16} />,
      action: () => {
        onSelectProfile('developer');
        onClose();
      },
    },
    {
      id: 'contact',
      label: 'Contact Chakri',
      detail: 'Copy email or start a message',
      icon: <Mail size={16} />,
      action: () => {
        onSelectTab('contact');
        onClose();
      },
    },
  ];

  const projectCommands = projectsData.map((p) => ({
    id: `project-${p.id}`,
    label: `Open Case Study: ${p.title}`,
    detail: p.subtitle,
    icon: <Sparkles size={16} color={p.accentColor} />,
    action: () => {
      onOpenProject(p);
      onClose();
    },
  }));

  const allCommands = [...defaultCommands, ...projectCommands];
  const filtered = allCommands.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.detail.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <motion.div
        style={{
          width: '100%',
          maxWidth: '620px',
          background: '#141519',
          border: '1px solid var(--border-medium)',
          borderRadius: '10px',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0,0,0,0.95)',
        }}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '1rem 1.25rem',
            borderBottom: '1px solid var(--border-subtle)',
            background: '#181920',
          }}
        >
          <Command size={18} color="var(--netflix-red)" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to section..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              color: '#FFF',
              fontSize: '1rem',
              outline: 'none',
              fontFamily: 'var(--font-sans)',
            }}
          />
          <kbd
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: '#888',
              background: 'rgba(255,255,255,0.08)',
              padding: '0.2rem 0.5rem',
              borderRadius: '3px',
            }}
          >
            ESC
          </kbd>
        </div>

        <div style={{ maxHeight: '380px', overflowY: 'auto', padding: '0.75rem' }}>
          {filtered.map((cmd) => (
            <button
              key={cmd.id}
              onClick={cmd.action}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                padding: '0.75rem 1rem',
                background: 'transparent',
                border: 'none',
                borderRadius: '6px',
                color: '#FFF',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ color: '#AAA' }}>{cmd.icon}</span>
                <div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 600 }}>{cmd.label}</div>
                  <div style={{ fontSize: '0.78rem', color: '#888' }}>{cmd.detail}</div>
                </div>
              </div>
              <ArrowRight size={14} color="#666" />
            </button>
          ))}

          {filtered.length === 0 && (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#888', fontSize: '0.9rem' }}>
              No commands found for "{query}".
            </div>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.6rem 1.25rem',
            background: '#101115',
            borderTop: '1px solid var(--border-subtle)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: '#666',
          }}
        >
          <span>↑↓ TO NAVIGATE</span>
          <span>↵ TO SELECT</span>
          <span>ESC TO DISMISS</span>
        </div>
      </motion.div>
    </div>
  );
};

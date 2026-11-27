import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal, Cpu, Sparkles, Code2, Flame } from 'lucide-react';
import { playModalOpenSound } from '../utils/audio';

interface DevelopersRoomModalProps {
  onClose: () => void;
}

export const DevelopersRoomModal: React.FC<DevelopersRoomModalProps> = ({ onClose }) => {
  useEffect(() => {
    playModalOpenSound();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Developer's Secret Room"
    >
      <motion.div
        style={{
          width: '100%',
          maxWidth: '720px',
          background: '#0e0f13',
          border: '1px solid var(--border-medium)',
          borderRadius: '10px',
          padding: '2rem 2.5rem',
          boxShadow: '0 25px 60px rgba(0,0,0,0.95)',
          position: 'relative',
          maxHeight: '85vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
      >
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close Developer's Room"
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
          <Terminal size={20} color="var(--accent-lime)" />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent-lime)', fontWeight: 700 }}>
            EASTER EGG UNLOCKED · DEVELOPER'S ROOM
          </span>
        </div>

        <h2 style={{ fontSize: '1.8rem', color: '#FFF', margin: '0 0 1rem 0', fontWeight: 800 }}>
          Behind the Builds & Raw Engineering Log
        </h2>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '2rem' }}>
          You found the hidden developer room. Here are unpolished notes, architectural experiments, and what I'm currently prototyping late at night.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ background: '#141519', border: '1px solid var(--border-subtle)', borderRadius: '6px', padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <Code2 size={16} color="var(--accent-cyan)" />
              <strong style={{ color: '#FFF', fontSize: '0.95rem' }}>Why Canvas graph rendering in CyberTrace?</strong>
            </div>
            <p style={{ color: '#BBB', fontSize: '0.85rem', margin: 0, lineHeight: 1.5 }}>
              DOM and SVG node graphs hit heavy memory bottlenecks around 200+ active nodes. Shifting to an HTML5 Canvas rendering loop with spatial quad-trees enabled smooth 60fps drag and zoom interactions across 1,000+ wallet transactions.
            </p>
          </div>

          <div style={{ background: '#141519', border: '1px solid var(--border-subtle)', borderRadius: '6px', padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <Cpu size={16} color="var(--accent-violet)" />
              <strong style={{ color: '#FFF', fontSize: '0.95rem' }}>Idempotency keys in UPI Lab</strong>
            </div>
            <p style={{ color: '#BBB', fontSize: '0.85rem', margin: 0, lineHeight: 1.5 }}>
              When simulating high-throughput transfers, network retries can silently duplicate debits. Using UUIDv4 idempotency keys mapped in Redis with TTLs + PostgreSQL row-level locks ensures total transactional consistency under simulated chaos.
            </p>
          </div>

          <div style={{ background: '#141519', border: '1px solid var(--border-subtle)', borderRadius: '6px', padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <Flame size={16} color="var(--accent-coral)" />
              <strong style={{ color: '#FFF', fontSize: '0.95rem' }}>What's next?</strong>
            </div>
            <p style={{ color: '#BBB', fontSize: '0.85rem', margin: 0, lineHeight: 1.5 }}>
              Exploring local-first vector search embedded directly into web workers using WebAssembly, making zero-latency search possible without sending user data over the wire.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

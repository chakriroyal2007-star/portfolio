import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, Mail, Phone, MapPin, Award, BookOpen, Briefcase, Code } from 'lucide-react';
import { personalProfile } from '../config/profile';
import { skillsCategories } from '../data/skills';
import { educationData } from '../data/education';
import { certificationsData } from '../data/certifications';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Printable / Downloadable view
    window.print();
  };

  return (
    <AnimatePresence>
      <div
        className="modal-backdrop"
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 99999,
          background: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Resume of Beesabattini Chakradhar"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: '#0F1014',
            border: '1px solid rgba(229, 9, 20, 0.3)',
            borderRadius: '10px',
            width: 'min(860px, 100%)',
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 25px 80px rgba(0, 0, 0, 0.9), 0 0 40px rgba(229, 9, 20, 0.15)',
          }}
        >
          {/* Header Bar */}
          <div
            style={{
              padding: '1.25rem 1.75rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#14151B',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '0.72rem',
                  color: '#E50914',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                }}
              >
                OFFICIAL RESUME · CURRICULUM VITAE
              </span>
              <h2 style={{ margin: '0.2rem 0 0', color: '#FFF', fontSize: '1.25rem', fontWeight: 800 }}>
                {personalProfile.fullName}
              </h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button
                onClick={handleDownload}
                style={{
                  background: 'rgba(229, 9, 20, 0.15)',
                  border: '1px solid rgba(229, 9, 20, 0.4)',
                  color: '#FFF',
                  padding: '0.45rem 0.9rem',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono, monospace)',
                }}
              >
                <Download size={14} color="#E50914" />
                <span>Save / Print PDF</span>
              </button>

              <button
                onClick={onClose}
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#AAA',
                  width: '32px',
                  height: '32px',
                  borderRadius: '4px',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
                aria-label="Close resume modal"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Resume Body Content */}
          <div
            style={{
              padding: '2rem',
              overflowY: 'auto',
              color: '#D1D5DB',
              lineHeight: 1.6,
              fontSize: '0.92rem',
            }}
          >
            {/* Contact & Bio Header */}
            <div style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
              <h1 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#FFF', margin: '0 0 0.35rem 0' }}>
                BEESABATTINI CHAKRADHAR
              </h1>
              <p style={{ color: '#E50914', fontWeight: 700, margin: '0 0 0.75rem 0', fontSize: '1rem' }}>
                Computer Science Student · Aspiring Software Engineer
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.82rem', color: '#9CA3AF' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Mail size={13} color="#E50914" /> {personalProfile.email}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={13} color="#E50914" /> Bengaluru, India ({personalProfile.timezone})
                </span>
                <a
                  href={personalProfile.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: '#E50914', display: 'flex', alignItems: 'center', gap: '0.35rem', textDecoration: 'none' }}
                >
                  <ExternalLink size={13} /> GitHub Profile
                </a>
                <a
                  href={personalProfile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: '#E50914', display: 'flex', alignItems: 'center', gap: '0.35rem', textDecoration: 'none' }}
                >
                  <ExternalLink size={13} /> LinkedIn Profile
                </a>
              </div>
            </div>

            {/* Summary */}
            <div style={{ marginBottom: '1.75rem' }}>
              <h3 style={{ color: '#FFF', fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Briefcase size={16} color="#E50914" /> Academic & Internship Objective
              </h3>
              <p style={{ margin: 0, color: '#9CA3AF', fontSize: '0.9rem', lineHeight: 1.65 }}>
                {personalProfile.introduction}
              </p>
            </div>

            {/* Technical Skills Matrix */}
            <div style={{ marginBottom: '1.75rem' }}>
              <h3 style={{ color: '#FFF', fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Code size={16} color="#E50914" /> Technical Skills
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                {skillsCategories.map((cat) => (
                  <div
                    key={cat.id}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                      borderRadius: '6px',
                      padding: '0.75rem 1rem',
                    }}
                  >
                    <div style={{ color: '#FFF', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                      {cat.title}
                    </div>
                    <div style={{ color: '#9CA3AF', fontSize: '0.8rem', lineHeight: 1.5 }}>
                      {cat.skills.map((s) => s.name).join(' • ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div style={{ marginBottom: '1.75rem' }}>
              <h3 style={{ color: '#FFF', fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={16} color="#E50914" /> Education
              </h3>
              {educationData.map((edu) => (
                <div
                  key={edu.id}
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    borderRadius: '6px',
                    padding: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <strong style={{ color: '#FFF' }}>{edu.degree}</strong>
                    <span style={{ color: '#E50914', fontFamily: 'var(--font-mono, monospace)', fontSize: '0.8rem' }}>
                      {edu.period}
                    </span>
                  </div>
                  <div style={{ color: '#9CA3AF', fontSize: '0.85rem', marginTop: '0.2rem' }}>
                    {edu.institution} · {edu.location}
                  </div>
                  <div style={{ marginTop: '0.5rem', fontSize: '0.82rem', color: '#CBD5E1' }}>
                    Coursework: {edu.coursework.join(', ')}
                  </div>
                </div>
              ))}
            </div>

            {/* Key Certifications & Honors */}
            <div>
              <h3 style={{ color: '#FFF', fontSize: '1.05rem', fontWeight: 700, margin: '0 0 0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award size={16} color="#E50914" /> Certifications & Achievements
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                <div
                  style={{
                    background: 'rgba(229, 9, 20, 0.05)',
                    border: '1px solid rgba(229, 9, 20, 0.25)',
                    borderRadius: '6px',
                    padding: '0.85rem',
                  }}
                >
                  <div style={{ color: '#FF4D5E', fontWeight: 700, fontSize: '0.85rem' }}>
                    Smart India Hackathon 2026 — Internal Qualifier
                  </div>
                  <div style={{ color: '#9CA3AF', fontSize: '0.78rem', marginTop: '0.25rem' }}>
                    Qualified through the internal hackathon for the Smart India Hackathon 2026 selection process at Amrita Vishwa Vidyapeetham, Bengaluru.
                  </div>
                </div>

                {certificationsData.slice(0, 2).map((cert) => (
                  <div
                    key={cert.id}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                      borderRadius: '6px',
                      padding: '0.85rem',
                    }}
                  >
                    <div style={{ color: '#FFF', fontWeight: 700, fontSize: '0.85rem' }}>
                      {cert.title}
                    </div>
                    <div style={{ color: '#9CA3AF', fontSize: '0.78rem', marginTop: '0.25rem' }}>
                      Issued by {cert.issuer} ({cert.issueDate}) · Credential ID: {cert.credentialId}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

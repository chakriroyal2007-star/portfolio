import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { certificationsData } from '../data/certifications';

export const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="certifications-section"
      aria-label="Certifications and Credentials"
      style={{
        padding: '4rem clamp(1.5rem, 5vw, 4.5rem)',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.74rem',
              fontWeight: 800,
              color: '#E50914',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            CREDENTIALS & SPECIALIZATIONS
          </span>
          <span style={{ color: '#444' }}>/</span>
          <span
            style={{
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.74rem',
              color: '#94A3B8',
            }}
          >
            INDUSTRY VERIFICATION
          </span>
        </div>

        <h2
          style={{
            fontSize: 'clamp(1.9rem, 4vw, 2.8rem)',
            fontWeight: 800,
            color: '#FFFFFF',
            margin: '0 0 0.6rem 0',
            fontFamily: 'var(--font-display, "Montserrat", sans-serif)',
          }}
        >
          Certifications & <span style={{ color: '#E50914' }}>Accreditations.</span>
        </h2>
        <p style={{ color: '#94A3B8', fontSize: '1rem', margin: 0, maxWidth: '640px' }}>
          Industry-recognized certifications validating competence in cloud infrastructure, backend frameworks, and AI workflows.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {certificationsData.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            style={{
              background: '#141414',
              border: `1px solid ${cert.accent}33`,
              borderRadius: '8px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease, border-color 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'perspective(800px) translateY(-4px) translateZ(6px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.7)';
              e.currentTarget.style.borderColor = `${cert.accent}88`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'perspective(800px) translateY(0px) translateZ(0px)';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.borderColor = `${cert.accent}33`;
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  color: cert.accent,
                  background: `${cert.accent}18`,
                  padding: '0.2rem 0.55rem',
                  borderRadius: '3px',
                }}
              >
                {cert.badge}
              </span>

              <span
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '0.75rem',
                  color: '#64748B',
                }}
              >
                {cert.issueDate}
              </span>
            </div>

            <h3
              style={{
                fontSize: '1.15rem',
                fontWeight: 700,
                color: '#FFFFFF',
                margin: '0 0 0.4rem 0',
                lineHeight: 1.3,
              }}
            >
              {cert.title}
            </h3>

            <div
              style={{
                color: '#CBD5E1',
                fontSize: '0.85rem',
                marginBottom: '0.9rem',
              }}
            >
              Issued by <strong style={{ color: '#FFF' }}>{cert.issuer}</strong>
            </div>

            {/* Skills Covered */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
              {cert.skillsCovered.map((s) => (
                <span
                  key={s}
                  style={{
                    fontFamily: 'var(--font-mono, monospace)',
                    fontSize: '0.7rem',
                    color: '#94A3B8',
                    background: 'rgba(255, 255, 255, 0.04)',
                    padding: '0.15rem 0.45rem',
                    borderRadius: '2px',
                  }}
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Credential ID & Link */}
            <div
              style={{
                marginTop: 'auto',
                paddingTop: '0.75rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono, monospace)',
              }}
            >
              <span style={{ color: '#64748B' }}>ID: {cert.credentialId}</span>
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: cert.accent,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  <span>Verify</span>
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

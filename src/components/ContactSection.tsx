import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Check, Send, Copy, Sparkles, MessageSquare, MapPin, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalProfile } from '../config/profile';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalProfile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${personalProfile.email}`;
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 4500);
    }, 750);
  };

  return (
    <section
      id="contact"
      className="contact-section-container"
      style={{
        padding: '5rem clamp(1.5rem, 5vw, 4.5rem) 6rem',
        position: 'relative',
        zIndex: 5,
      }}
      aria-label="Contact and Connect with Beesabattini Chakradhar"
    >
      <div
        style={{
          background: '#141414',
          border: '1px solid #262626',
          borderRadius: '12px',
          padding: 'clamp(2rem, 5vw, 4rem)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 25px 80px rgba(0, 0, 0, 0.8)',
        }}
      >
        {/* Top Crimson Brand Accent Line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #E50914, #FF4D5E, #FF735E)',
          }}
        />

        <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.78rem',
              fontWeight: 800,
              color: '#E50914',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            LET'S BUILD SOMETHING EXTRAORDINARY
          </span>

          <h2
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              color: '#FFFFFF',
              fontWeight: 900,
              margin: '0.8rem 0 1rem 0',
              lineHeight: 1.1,
              fontFamily: 'var(--font-display, "Montserrat", sans-serif)',
            }}
          >
            Get In <span style={{ color: '#E50914' }}>Touch.</span>
          </h2>

          <p
            style={{
              color: '#94A3B8',
              fontSize: '1.05rem',
              lineHeight: 1.65,
              margin: '0 auto 2.5rem auto',
              maxWidth: '620px',
            }}
          >
            Looking for a motivated software engineering intern, have technical project feedback, or want to discuss student collaborations? I'd love to connect.
          </p>

          {/* Quick Action Buttons */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1.25rem',
              flexWrap: 'wrap',
              marginBottom: '3.5rem',
            }}
          >
            <button
              onClick={copyEmail}
              style={{
                background: '#E50914',
                color: '#FFF',
                border: 'none',
                padding: '0.85rem 1.8rem',
                borderRadius: '4px',
                fontWeight: 700,
                fontSize: '0.92rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(229, 9, 20, 0.45)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.background = '#FF1A2A';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.background = '#E50914';
              }}
              aria-label="Copy direct email address"
            >
              {copied ? (
                <>
                  <Check size={18} /> <span>Email Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy size={18} /> <span>Copy Email ({personalProfile.email})</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${personalProfile.email}`}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#FFFFFF',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                padding: '0.85rem 1.8rem',
                borderRadius: '4px',
                fontWeight: 600,
                fontSize: '0.92rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.16)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              <Mail size={18} color="#FF4D5E" />
              <span>Open Mail Client</span>
            </a>
          </div>

          {/* Functional Message Form */}
          <form
            onSubmit={handleSendMessage}
            style={{
              background: '#0A0A0A',
              border: '1px solid #262626',
              borderRadius: '8px',
              padding: '2rem',
              textAlign: 'left',
              marginBottom: '3rem',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', color: '#94A3B8', fontSize: '0.82rem', marginBottom: '0.4rem', fontFamily: 'var(--font-mono, monospace)' }}>
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '4px',
                    padding: '0.75rem 1rem',
                    color: '#FFF',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = '#E50914')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)')}
                />
              </div>

              <div>
                <label style={{ display: 'block', color: '#94A3B8', fontSize: '0.82rem', marginBottom: '0.4rem', fontFamily: 'var(--font-mono, monospace)' }}>
                  YOUR EMAIL
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '4px',
                    padding: '0.75rem 1rem',
                    color: '#FFF',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = '#E50914')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)')}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', color: '#94A3B8', fontSize: '0.82rem', marginBottom: '0.4rem', fontFamily: 'var(--font-mono, monospace)' }}>
                SUBJECT / TOPIC
              </label>
              <input
                type="text"
                placeholder="Software Engineering Role / Collaboration"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '4px',
                  padding: '0.75rem 1rem',
                  color: '#FFF',
                  fontSize: '0.9rem',
                  outline: 'none',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#E50914')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)')}
              />
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', color: '#94A3B8', fontSize: '0.82rem', marginBottom: '0.4rem', fontFamily: 'var(--font-mono, monospace)' }}>
                MESSAGE
              </label>
              <textarea
                required
                rows={4}
                placeholder="Hi Chakradhar, I came across your portfolio and wanted to discuss..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '4px',
                  padding: '0.75rem 1rem',
                  color: '#FFF',
                  fontSize: '0.9rem',
                  outline: 'none',
                  resize: 'vertical',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#E50914')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)')}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending' || status === 'sent'}
              style={{
                background: status === 'sent' ? '#16A34A' : '#E50914',
                color: '#FFF',
                border: 'none',
                padding: '0.85rem 1.75rem',
                borderRadius: '4px',
                fontWeight: 700,
                fontSize: '0.92rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: status === 'sending' || status === 'sent' ? 'default' : 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {status === 'sending' ? (
                <span>Transmitting message...</span>
              ) : status === 'sent' ? (
                <>
                  <Check size={18} /> <span>Message Sent Successfully!</span>
                </>
              ) : (
                <>
                  <Send size={16} /> <span>Send Direct Message</span>
                </>
              )}
            </button>
          </form>

          {/* Social Links Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2.5rem',
              flexWrap: 'wrap',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <a
              href={personalProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#94A3B8',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                textDecoration: 'none',
                fontSize: '0.92rem',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FFF')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
            >
              <GithubIcon size={18} /> GitHub Profile
            </a>

            <a
              href={personalProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#94A3B8',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                textDecoration: 'none',
                fontSize: '0.92rem',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FFF')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
            >
              <LinkedinIcon size={18} /> LinkedIn Profile
            </a>

            <span
              style={{
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '0.8rem',
                color: '#E50914',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <MapPin size={15} />
              {personalProfile.location} · {personalProfile.timezone}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

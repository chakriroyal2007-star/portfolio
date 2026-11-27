import React, { useState, useEffect } from 'react';
import { Search, Command, Volume2, VolumeX, Sliders, RotateCcw, Sparkles } from 'lucide-react';
import { ProfileType } from '../types';
import { visitorProfiles } from '../data/profiles';
import { getSoundSettings, saveSoundSettings } from '../utils/audio';

interface SiteNavbarProps {
  activeProfile: ProfileType;
  onSwitchProfile: () => void;
  onSelectProfileDirect: (profile: ProfileType) => void;
  onOpenSearch: () => void;
  onOpenCommand: () => void;
  onReplayIntro: () => void;
  onOpenEasterEgg: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
}

export const SiteNavbar: React.FC<SiteNavbarProps> = ({
  activeProfile,
  onSwitchProfile,
  onSelectProfileDirect,
  onOpenSearch,
  onOpenCommand,
  onReplayIntro,
  onOpenEasterEgg,
  activeTab,
  onSelectTab,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundSettings, setSoundState] = useState(() => getSoundSettings());
  const [logoClicks, setLogoClicks] = useState(0);

  const currentProfileData = visitorProfiles[activeProfile] || visitorProfiles.recruiter;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = () => {
    const next = logoClicks + 1;
    setLogoClicks(next);
    if (next >= 5) {
      setLogoClicks(0);
      onOpenEasterEgg();
    } else {
      onSelectTab('home');
    }
  };

  const toggleSound = () => {
    const nextMuted = !soundSettings.muted;
    setSoundState((prev) => ({ ...prev, muted: nextMuted }));
    saveSoundSettings(nextMuted, soundSettings.volume);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setSoundState((prev) => ({ ...prev, volume: newVol }));
    saveSoundSettings(soundSettings.muted, newVol);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'My Toolkit' },
  ];

  return (
    <header className={`site-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-left">
        <button
          className="brand-logo-btn"
          onClick={handleLogoClick}
          aria-label="Chakaradhar Cosmos Home"
        >
          <span className="brand-logo-text" style={{ fontFamily: 'var(--font-display, "Cinzel", "Montserrat", sans-serif)', letterSpacing: '0.12em', fontWeight: 900 }}>
            CHAKARADHAR
          </span>
          <span style={{ color: '#FF5265', marginLeft: '2px' }}>.</span>
        </button>

        <nav aria-label="Main Navigation">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  className={`nav-link-btn ${activeTab === link.id ? 'active' : ''}`}
                  onClick={() => onSelectTab(link.id)}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="nav-right">
        {/* Search */}
        <button
          className="nav-icon-btn"
          onClick={onOpenSearch}
          aria-label="Search catalog"
          title="Search (/)"
        >
          <Search size={18} />
        </button>

        {/* Command Palette Trigger */}
        <button
          className="nav-icon-btn"
          onClick={onOpenCommand}
          aria-label="Command Palette (⌘K)"
          title="Command Palette (⌘K)"
        >
          <Command size={18} />
        </button>

        {/* Profile / Settings Dropdown Trigger */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              borderRadius: '4px',
              overflow: 'hidden',
            }}
            aria-label="Profile and settings menu"
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '4px',
                backgroundColor: currentProfileData.avatarColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 800,
                color: '#000',
              }}
            >
              {currentProfileData.name.charAt(0)}
            </div>
          </button>

          {menuOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 12px)',
                right: 0,
                width: '240px',
                background: '#121316',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '0.75rem',
                boxShadow: '0 20px 40px rgba(0,0,0,0.95)',
                zIndex: 200,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  padding: '0.25rem 0.5rem 0.5rem',
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                SWITCH PROFILE
              </div>

              {Object.values(visitorProfiles).map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onSelectProfileDirect(p.id);
                    setMenuOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    width: '100%',
                    padding: '0.45rem 0.5rem',
                    background: p.id === activeProfile ? 'rgba(255,255,255,0.08)' : 'transparent',
                    border: 'none',
                    borderRadius: '4px',
                    color: '#FFF',
                    cursor: 'pointer',
                    textAlign: 'left',
                    marginTop: '0.2rem',
                  }}
                >
                  <div
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '3px',
                      backgroundColor: p.avatarColor,
                    }}
                  />
                  <span style={{ fontSize: '0.85rem', fontWeight: p.id === activeProfile ? 700 : 400 }}>
                    {p.name}
                  </span>
                </button>
              ))}

              <div style={{ margin: '0.6rem 0', borderTop: '1px solid var(--border-subtle)' }} />

              {/* Sound & Volume Control */}
              <div style={{ padding: '0.4rem 0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <span style={{ fontSize: '0.82rem', color: '#AAA' }}>Audio</span>
                  <button
                    onClick={toggleSound}
                    style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer', padding: 0 }}
                  >
                    {soundSettings.muted ? <VolumeX size={15} color="#888" /> : <Volume2 size={15} color="#FFF" />}
                  </button>
                </div>
                {!soundSettings.muted && (
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={soundSettings.volume}
                    onChange={handleVolumeChange}
                    style={{ width: '100%', accentColor: 'var(--netflix-red)' }}
                    aria-label="Volume slider"
                  />
                )}
              </div>

              <div style={{ margin: '0.4rem 0', borderTop: '1px solid var(--border-subtle)' }} />

              <button
                onClick={() => {
                  setMenuOpen(false);
                  onSwitchProfile();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  width: '100%',
                  padding: '0.45rem 0.5rem',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                <Sparkles size={14} /> Full Profile Screen
              </button>

              <button
                onClick={() => {
                  setMenuOpen(false);
                  onReplayIntro();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  width: '100%',
                  padding: '0.45rem 0.5rem',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                }}
              >
                <RotateCcw size={14} /> Replay Intro
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

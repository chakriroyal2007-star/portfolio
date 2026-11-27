// Cinematic Audio Engine (Web Audio API Synthesizer)
// 100% Original, zero external dependencies, studio-mastered frequency curves

let audioCtx: AudioContext | null = null;
let activeNodes: { stop: () => void }[] = [];

export function getSoundSettings(): { muted: boolean; volume: number } {
  if (typeof window === 'undefined') return { muted: true, volume: 0.85 };
  try {
    const stored = localStorage.getItem('chakri_sound_muted');
    const muted = stored !== 'false';
    const volumeStr = localStorage.getItem('chakri_sound_volume');
    const volume = volumeStr !== null ? parseFloat(volumeStr) : 0.85;
    return { muted, volume: isNaN(volume) ? 0.85 : volume };
  } catch {
    return { muted: true, volume: 0.85 };
  }
}

export function saveSoundSettings(muted: boolean, volume: number) {
  try {
    localStorage.setItem('chakri_sound_muted', muted ? 'true' : 'false');
    localStorage.setItem('chakri_sound_volume', volume.toString());
  } catch {
    // Ignore storage errors
  }
}

export function getAudioMuted(): boolean {
  return getSoundSettings().muted;
}

export function setAudioMuted(muted: boolean) {
  const current = getSoundSettings();
  saveSoundSettings(muted, current.volume);
}

export function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  return audioCtx;
}

export async function ensureAudioResumed(): Promise<boolean> {
  const ctx = getAudioContext();
  if (!ctx) return false;
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
      return (ctx.state as string) === 'running';
    } catch {
      return false;
    }
  }
  return (ctx.state as string) === 'running';
}

/**
 * Stop any ongoing audio nodes safely (used when skipping intro)
 */
export function stopIntroSound() {
  activeNodes.forEach((node) => {
    try {
      node.stop();
    } catch {
      // Ignore already stopped nodes
    }
  });
  activeNodes = [];
}

/**
 * Original Cinematic Studio Intro Audio Design
 * Synchronized with the 5.2s Visual Reveal:
 * - 0.0s - 0.8s: Sub-bass atmospheric silence & deep drone
 * - 0.8s - 2.4s: Crimson light beam emergence & filtered noise whoosh
 * - 2.4s - 3.8s: Harmonic crystal sweep across letterforms
 * - 3.8s: MONUMENTAL "TA-DUM" IMPACT HIT (Sub drop + warm orchestral brass + metallic shimmer + stereo decay)
 */
export async function playCinematicIntroSound(onBlocked?: () => void): Promise<boolean> {
  const { muted, volume } = getSoundSettings();
  if (muted || volume <= 0) return true;

  const ctx = getAudioContext();
  if (!ctx) return false;

  // Try resuming audio context (respecting browser autoplay policies)
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      if (onBlocked) onBlocked();
      return false;
    }
  }

  if (ctx.state !== 'running') {
    if (onBlocked) onBlocked();
    return false;
  }

  stopIntroSound();

  try {
    const now = ctx.currentTime;

    // Master bus with studio compressor to avoid any digital clipping
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-18, now);
    compressor.knee.setValueAtTime(20, now);
    compressor.ratio.setValueAtTime(4, now);
    compressor.attack.setValueAtTime(0.003, now);
    compressor.release.setValueAtTime(0.25, now);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(volume * 0.95, now);

    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    // =========================================================================
    // 1. ATMOSPHERIC DEEP SUB-DRONE (0.0s -> 3.8s)
    // =========================================================================
    const atmosOsc = ctx.createOscillator();
    const atmosGain = ctx.createGain();
    const atmosFilter = ctx.createBiquadFilter();

    atmosOsc.type = 'sine';
    atmosOsc.frequency.setValueAtTime(36, now);
    atmosOsc.frequency.exponentialRampToValueAtTime(48, now + 3.5);

    atmosFilter.type = 'lowpass';
    atmosFilter.frequency.setValueAtTime(80, now);
    atmosFilter.frequency.exponentialRampToValueAtTime(140, now + 3.5);

    atmosGain.gain.setValueAtTime(0.0001, now);
    atmosGain.gain.linearRampToValueAtTime(0.25, now + 1.2);
    atmosGain.gain.exponentialRampToValueAtTime(0.08, now + 3.7);
    atmosGain.gain.linearRampToValueAtTime(0.0001, now + 3.85);

    atmosOsc.connect(atmosFilter);
    atmosFilter.connect(atmosGain);
    atmosGain.connect(compressor);

    atmosOsc.start(now);
    atmosOsc.stop(now + 3.9);
    activeNodes.push(atmosOsc);

    // =========================================================================
    // 2. CRIMSON LIGHT BEAM WHOOSH & NOISE SWEEP (0.8s -> 3.8s)
    // =========================================================================
    const sweepStart = now + 0.8;
    const noiseDuration = 3.0;
    const bufferSize = ctx.sampleRate * noiseDuration;
    const noiseBuffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
    const leftChannel = noiseBuffer.getChannelData(0);
    const rightChannel = noiseBuffer.getChannelData(1);

    for (let i = 0; i < bufferSize; i++) {
      const envelope = Math.sin((Math.PI * i) / bufferSize);
      leftChannel[i] = (Math.random() * 2 - 1) * envelope * 0.32;
      rightChannel[i] = (Math.random() * 2 - 1) * envelope * 0.32;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(280, sweepStart);
    noiseFilter.frequency.exponentialRampToValueAtTime(2600, sweepStart + 2.8);
    noiseFilter.Q.setValueAtTime(3.2, sweepStart);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, sweepStart);
    noiseGain.gain.linearRampToValueAtTime(0.28, sweepStart + 2.0);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, sweepStart + 2.95);

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(compressor);

    noiseSource.start(sweepStart);
    noiseSource.stop(sweepStart + noiseDuration);
    activeNodes.push(noiseSource);

    // =========================================================================
    // 3. CRYSTALLINE SPECULAR HARMONIC RISE (1.8s -> 3.75s)
    // =========================================================================
    const crystalStart = now + 1.8;
    const crystalOsc1 = ctx.createOscillator();
    const crystalOsc2 = ctx.createOscillator();
    const crystalGain = ctx.createGain();

    crystalOsc1.type = 'sine';
    crystalOsc2.type = 'triangle';

    crystalOsc1.frequency.setValueAtTime(220, crystalStart); // A3
    crystalOsc1.frequency.exponentialRampToValueAtTime(659.25, crystalStart + 1.9); // E5
    crystalOsc2.frequency.setValueAtTime(440, crystalStart); // A4
    crystalOsc2.frequency.exponentialRampToValueAtTime(1318.51, crystalStart + 1.9); // E6

    crystalGain.gain.setValueAtTime(0.0001, crystalStart);
    crystalGain.gain.linearRampToValueAtTime(0.12, crystalStart + 1.5);
    crystalGain.gain.exponentialRampToValueAtTime(0.001, crystalStart + 2.0);

    crystalOsc1.connect(crystalGain);
    crystalOsc2.connect(crystalGain);
    crystalGain.connect(compressor);

    crystalOsc1.start(crystalStart);
    crystalOsc2.start(crystalStart);
    crystalOsc1.stop(crystalStart + 2.05);
    crystalOsc2.stop(crystalStart + 2.05);
    activeNodes.push(crystalOsc1, crystalOsc2);

    // =========================================================================
    // 4. MONUMENTAL "TA-DUM" IMPACT HIT AT EXACTLY 3.80s
    // =========================================================================
    const impactTime = now + 3.8;

    // A. Crisp Sub-Impact Punch Click (Transient presence)
    const punchOsc = ctx.createOscillator();
    const punchGain = ctx.createGain();
    punchOsc.type = 'sine';
    punchOsc.frequency.setValueAtTime(280, impactTime - 0.02);
    punchOsc.frequency.exponentialRampToValueAtTime(45, impactTime + 0.08);

    punchGain.gain.setValueAtTime(0.9, impactTime - 0.02);
    punchGain.gain.exponentialRampToValueAtTime(0.001, impactTime + 0.12);

    punchOsc.connect(punchGain);
    punchGain.connect(compressor);
    punchOsc.start(impactTime - 0.02);
    punchOsc.stop(impactTime + 0.15);
    activeNodes.push(punchOsc);

    // B. Hollywood Low Sub-Bass Drop (88Hz down to 24Hz monumental cinematic boom)
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(88, impactTime);
    subOsc.frequency.exponentialRampToValueAtTime(24, impactTime + 1.2);

    subGain.gain.setValueAtTime(1.0, impactTime);
    subGain.gain.exponentialRampToValueAtTime(0.0001, impactTime + 3.2);

    subOsc.connect(subGain);
    subGain.connect(compressor);
    subOsc.start(impactTime);
    subOsc.stop(impactTime + 3.3);
    activeNodes.push(subOsc);

    // C. Rich Cinematic Brass & Cello Body (F1 / C2 fundamental richness)
    const brassOsc1 = ctx.createOscillator();
    const brassOsc2 = ctx.createOscillator();
    const brassFilter = ctx.createBiquadFilter();
    const brassGain = ctx.createGain();

    brassOsc1.type = 'sawtooth';
    brassOsc2.type = 'triangle';
    brassOsc1.frequency.setValueAtTime(43.65, impactTime); // F1
    brassOsc2.frequency.setValueAtTime(65.41, impactTime); // C2

    brassFilter.type = 'lowpass';
    brassFilter.frequency.setValueAtTime(320, impactTime);
    brassFilter.frequency.exponentialRampToValueAtTime(1600, impactTime + 0.2);
    brassFilter.frequency.exponentialRampToValueAtTime(90, impactTime + 2.6);

    brassGain.gain.setValueAtTime(0.7, impactTime);
    brassGain.gain.exponentialRampToValueAtTime(0.0001, impactTime + 2.8);

    brassOsc1.connect(brassFilter);
    brassOsc2.connect(brassFilter);
    brassFilter.connect(brassGain);
    brassGain.connect(compressor);

    brassOsc1.start(impactTime);
    brassOsc2.start(impactTime);
    brassOsc1.stop(impactTime + 2.9);
    brassOsc2.stop(impactTime + 2.9);
    activeNodes.push(brassOsc1, brassOsc2);

    // D. Shimmer / Bell Reverb Trail (Harmonic 5th and Octave decay)
    const shimmerOsc1 = ctx.createOscillator();
    const shimmerOsc2 = ctx.createOscillator();
    const shimmerGain = ctx.createGain();

    shimmerOsc1.type = 'sine';
    shimmerOsc2.type = 'sine';
    shimmerOsc1.frequency.setValueAtTime(440, impactTime); // A4
    shimmerOsc2.frequency.setValueAtTime(659.25, impactTime); // E5

    shimmerGain.gain.setValueAtTime(0.18, impactTime);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, impactTime + 2.4);

    shimmerOsc1.connect(shimmerGain);
    shimmerOsc2.connect(shimmerGain);
    shimmerGain.connect(compressor);

    shimmerOsc1.start(impactTime);
    shimmerOsc2.start(impactTime);
    shimmerOsc1.stop(impactTime + 2.5);
    shimmerOsc2.stop(impactTime + 2.5);
    activeNodes.push(shimmerOsc1, shimmerOsc2);

    return true;
  } catch (err) {
    console.error('Audio playback error:', err);
    return false;
  }
}

export function playProfileSelectSound() {
  const { muted, volume } = getSoundSettings();
  if (muted || volume <= 0) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.12);

    gain.gain.setValueAtTime(0.12 * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  } catch {
    // Ignore
  }
}

export function playModalOpenSound() {
  const { muted, volume } = getSoundSettings();
  if (muted || volume <= 0) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(380, now);
    osc.frequency.exponentialRampToValueAtTime(290, now + 0.1);

    gain.gain.setValueAtTime(0.05 * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  } catch {
    // Ignore
  }
}

export function playButtonHoverSound() {
  const { muted, volume } = getSoundSettings();
  if (muted || volume <= 0) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.05);

    gain.gain.setValueAtTime(0.04 * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  } catch {
    // Ignore
  }
}

export function playButtonClickSound() {
  const { muted, volume } = getSoundSettings();
  if (muted || volume <= 0) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.08);

    gain.gain.setValueAtTime(0.12 * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  } catch {
    // Ignore
  }
}

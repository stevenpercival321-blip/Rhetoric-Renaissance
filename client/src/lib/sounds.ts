// Sound effects utility for the app
// Uses Web Audio API to generate celebration sounds

let audioContext: AudioContext | null = null;
let audioUnlocked = false;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioContext;
}

// Unlock audio on iOS - must be called from a user gesture (click/touch)
export function unlockAudio() {
  if (audioUnlocked) return;
  
  try {
    const ctx = getAudioContext();
    
    // Create and play a silent buffer to unlock audio
    const buffer = ctx.createBuffer(1, 1, 22050);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
    
    // Resume context if suspended
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    audioUnlocked = true;
  } catch (e) {
    // Silently fail
  }
}

// Play a celebratory cheer/applause sound for perfect scores
export function playCelebrationSound() {
  try {
    const ctx = getAudioContext();
    
    // Resume context if suspended (required by browsers)
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    const now = ctx.currentTime;
    
    // Create a layered celebration sound
    // Layer 1: Rising fanfare notes
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.value = freq;
      
      gain.gain.setValueAtTime(0, now + i * 0.12);
      gain.gain.linearRampToValueAtTime(0.15, now + i * 0.12 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.12 + 0.4);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 0.5);
    });
    
    // Layer 2: Shimmering high notes (like crowd cheering)
    for (let i = 0; i < 20; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      // Random frequencies in a high, bright range
      osc.frequency.value = 1500 + Math.random() * 2000;
      osc.type = 'sine';
      
      const startTime = now + 0.3 + Math.random() * 0.5;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.02 + Math.random() * 0.02, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3 + Math.random() * 0.3);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + 0.8);
    }
    
    // Layer 3: Low rumble (like crowd stomping/clapping)
    for (let i = 0; i < 8; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.frequency.value = 80 + Math.random() * 40;
      osc.type = 'sine';
      
      const startTime = now + 0.2 + i * 0.08;
      gain.gain.setValueAtTime(0.08, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.1);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + 0.15);
    }
    
  } catch (e) {
    // Silently fail if audio isn't available
    console.log('Audio not available');
  }
}

// Play a small success chime for correct answers
export function playCorrectSound() {
  try {
    const ctx = getAudioContext();
    
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    const now = ctx.currentTime;
    
    // Two-note rising chime
    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.value = freq;
      
      gain.gain.setValueAtTime(0, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.1, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.08 + 0.15);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.2);
    });
  } catch (e) {
    console.log('Audio not available');
  }
}

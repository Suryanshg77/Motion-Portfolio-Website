class AudioManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private lastPlayed: Record<string, number> = {};
  private masterGain: GainNode | null = null;

  // Initialize must be called after a user interaction
  public init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      
      // Use a slight compressor to avoid hard clipping if multiple sounds overlap
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-10, this.ctx.currentTime);
      compressor.knee.setValueAtTime(10, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
      compressor.attack.setValueAtTime(0.01, this.ctx.currentTime);
      compressor.release.setValueAtTime(0.1, this.ctx.currentTime);
      
      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
      
      // Double the overall volume (200%)
      this.masterGain.gain.value = 2.0;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public getMuted() {
    return this.isMuted;
  }

  private checkCooldown(type: string, cooldownMs: number = 50): boolean {
    const now = performance.now();
    if (this.lastPlayed[type] && now - this.lastPlayed[type] < cooldownMs) {
      return false;
    }
    this.lastPlayed[type] = now;
    return true;
  }

  public play(type: 'hover' | 'click' | 'menuOpen' | 'menuClose' | 'projectOpen' | 'projectClose' | 'transition' | 'enter') {
    const ctx = this.ctx;
    if (this.isMuted || !ctx) return;
    
    // Default cooldown is 50ms, some sounds might need more
    if (!this.checkCooldown(type, type === 'hover' ? 50 : 100)) return;

    const t = ctx.currentTime;
    const dest = this.masterGain || ctx.destination;

    switch (type) {
      case 'hover': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(dest);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, t);
        osc.frequency.exponentialRampToValueAtTime(400, t + 0.05);
        
        gain.gain.setValueAtTime(0.02, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        
        osc.start(t);
        osc.stop(t + 0.05);
        break;
      }
      
      case 'click': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(dest);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, t);
        osc.frequency.exponentialRampToValueAtTime(100, t + 0.1);
        
        gain.gain.setValueAtTime(0.05, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        
        osc.start(t);
        osc.stop(t + 0.1);
        break;
      }
      
      case 'menuOpen': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(dest);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, t);
        osc.frequency.exponentialRampToValueAtTime(600, t + 0.3);
        
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.03, t + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        
        osc.start(t);
        osc.stop(t + 0.3);
        break;
      }
      
      case 'menuClose': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(dest);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, t);
        osc.frequency.exponentialRampToValueAtTime(200, t + 0.3);
        
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.03, t + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        
        osc.start(t);
        osc.stop(t + 0.3);
        break;
      }
      
      case 'enter': {
        // Cinematic chord
        const freqs = [110, 164.81, 220, 277.18]; // A2, E3, A3, C#4
        const masterGain = ctx.createGain();
        masterGain.connect(dest);
        masterGain.gain.setValueAtTime(0, t);
        masterGain.gain.linearRampToValueAtTime(0.1, t + 1);
        masterGain.gain.exponentialRampToValueAtTime(0.001, t + 4);

        freqs.forEach((freq) => {
          const osc = ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.value = freq;
          osc.connect(masterGain);
          osc.start(t);
          osc.stop(t + 4);
        });
        break;
      }

      case 'projectOpen': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(dest);
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(50, t);
        osc.frequency.exponentialRampToValueAtTime(20, t + 0.5);
        
        // Lowpass filter for deep cinematic boom
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(400, t);
        filter.frequency.exponentialRampToValueAtTime(40, t + 0.5);
        
        osc.disconnect();
        osc.connect(filter);
        filter.connect(gain);
        
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.1, t + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
        
        osc.start(t);
        osc.stop(t + 0.5);
        break;
      }

      case 'projectClose': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(dest);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(100, t);
        osc.frequency.exponentialRampToValueAtTime(300, t + 0.4);
        
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.05, t + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
        
        osc.start(t);
        osc.stop(t + 0.4);
        break;
      }

      case 'transition': {
        // Soft noise sweep
        const bufferSize = ctx.sampleRate * 0.3; 
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(200, t);
        filter.frequency.exponentialRampToValueAtTime(2000, t + 0.15);
        filter.frequency.exponentialRampToValueAtTime(200, t + 0.3);
        
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.05, t + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(dest);
        
        noise.start(t);
        break;
      }
    }
  }
}

export const audioManager = new AudioManager();

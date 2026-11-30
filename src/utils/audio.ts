// Web Audio API Synthesizer for tactile UI feedback & Ambient Background Music
// Zero external dependencies, ultra-lightweight, resilient autoplay handler.

class SoundFX {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private bgAudio: HTMLAudioElement | null = null;
  private isMusicPlaying: boolean = false;
  private userDesiredMusic: boolean = false;
  private wasPlayingBeforeHidden: boolean = false;
  private musicListeners: Set<(playing: boolean, desired: boolean) => void> = new Set();
  private unlockAttached: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      // Check stored preference if any (default to false to prevent unprompted mobile audio block)
      try {
        const stored = localStorage.getItem('hasan_music_pref');
        if (stored !== null) {
          this.userDesiredMusic = stored === 'true';
        }
      } catch {
        // localStorage policy fallback
      }

      const unlockAudioContext = () => {
        this.init();
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
        window.removeEventListener('pointerdown', unlockAudioContext);
        window.removeEventListener('keydown', unlockAudioContext);
      };
      window.addEventListener('pointerdown', unlockAudioContext, { once: true, passive: true });
      window.addEventListener('keydown', unlockAudioContext, { once: true, passive: true });

      // Tab Visibility & Background Window handling:
      // When user minimizes tab, switches tabs, goes to another app, or locks screen,
      // pause music immediately and seamlessly resume when returning.
      const handleVisibilityChange = () => {
        if (document.hidden) {
          if (this.bgAudio && !this.bgAudio.paused) {
            this.wasPlayingBeforeHidden = true;
            this.bgAudio.pause();
          }
        } else {
          if (this.wasPlayingBeforeHidden && this.userDesiredMusic && this.bgAudio) {
            this.wasPlayingBeforeHidden = false;
            this.bgAudio.muted = false;
            this.bgAudio.play().catch(() => {});
          }
        }
      };

      document.addEventListener('visibilitychange', handleVisibilityChange);

      window.addEventListener('pagehide', () => {
        if (this.bgAudio && !this.bgAudio.paused) {
          this.wasPlayingBeforeHidden = true;
          this.bgAudio.pause();
        }
      });

      window.addEventListener('pageshow', () => {
        if (this.wasPlayingBeforeHidden && this.userDesiredMusic && this.bgAudio) {
          this.wasPlayingBeforeHidden = false;
          this.bgAudio.muted = false;
          this.bgAudio.play().catch(() => {});
        }
      });
    }
  }

  private init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private initBgAudio() {
    if (typeof window === 'undefined' || this.bgAudio) return;
    try {
      this.bgAudio = new Audio('/assets/audio/background-music.mp3');
      this.bgAudio.loop = true;
      this.bgAudio.volume = 0.35;
      this.bgAudio.muted = false;
      this.bgAudio.preload = 'auto';

      this.bgAudio.addEventListener('play', () => {
        this.isMusicPlaying = true;
        this.notifyMusic();
      });

      this.bgAudio.addEventListener('pause', () => {
        this.isMusicPlaying = false;
        this.notifyMusic();
      });

      this.bgAudio.addEventListener('error', (e) => {
        console.warn('Background audio error:', e);
        this.isMusicPlaying = false;
        this.notifyMusic();
      });
    } catch (e) {
      console.warn('Could not initialize background audio:', e);
    }
  }

  private registerGestureUnlock() {
    if (this.unlockAttached || typeof window === 'undefined') return;
    this.unlockAttached = true;

    const gestureHandler = () => {
      this.init();
      if (this.userDesiredMusic && this.bgAudio && this.bgAudio.paused) {
        this.bgAudio.muted = false;
        this.bgAudio.play().then(() => {
          this.isMusicPlaying = true;
          this.notifyMusic();
        }).catch((err) => {
          console.warn('Gesture play error:', err);
        });
      }

      window.removeEventListener('pointerdown', gestureHandler);
      window.removeEventListener('touchstart', gestureHandler);
      window.removeEventListener('click', gestureHandler);
      window.removeEventListener('keydown', gestureHandler);
      this.unlockAttached = false;
    };

    window.addEventListener('pointerdown', gestureHandler, { once: true, passive: true });
    window.addEventListener('touchstart', gestureHandler, { once: true, passive: true });
    window.addEventListener('click', gestureHandler, { once: true, passive: true });
    window.addEventListener('keydown', gestureHandler, { once: true, passive: true });
  }

  public subscribeMusic(listener: (playing: boolean, desired: boolean) => void) {
    this.musicListeners.add(listener);
    listener(this.isMusicPlaying, this.userDesiredMusic);
    return () => {
      this.musicListeners.delete(listener);
    };
  }

  private notifyMusic() {
    this.musicListeners.forEach((fn) => fn(this.isMusicPlaying, this.userDesiredMusic));
  }

  public getUserDesiredMusic(): boolean {
    return this.userDesiredMusic;
  }

  public getIsMusicPlaying(): boolean {
    if (this.bgAudio) {
      return !this.bgAudio.paused && !this.bgAudio.muted;
    }
    return this.isMusicPlaying;
  }

  public toggleMusic(): boolean {
    this.init();
    this.initBgAudio();
    if (!this.bgAudio) return false;

    // Direct toggle based on actual playback state
    if (!this.bgAudio.paused) {
      // It is playing -> Pause it immediately
      this.userDesiredMusic = false;
      this.wasPlayingBeforeHidden = false;
      try {
        localStorage.setItem('hasan_music_pref', 'false');
      } catch {}
      this.bgAudio.pause();
      this.isMusicPlaying = false;
      this.notifyMusic();
      return false;
    } else {
      // It is paused -> Play it immediately with user gesture
      this.userDesiredMusic = true;
      try {
        localStorage.setItem('hasan_music_pref', 'true');
      } catch {}
      this.bgAudio.muted = false;
      this.bgAudio.play().then(() => {
        this.isMusicPlaying = true;
        this.notifyMusic();
      }).catch((err) => {
        console.warn('Audio play error on toggle:', err);
        this.registerGestureUnlock();
      });
      this.isMusicPlaying = true;
      this.notifyMusic();
      return true;
    }
  }

  public startMusic(enabled: boolean = true) {
    this.init();
    this.initBgAudio();
    if (!this.bgAudio) return;

    if (enabled) {
      this.userDesiredMusic = true;
      this.bgAudio.muted = false;
      if (this.bgAudio.paused) {
        this.bgAudio.play().then(() => {
          this.isMusicPlaying = true;
          this.notifyMusic();
        }).catch((e) => {
          // Blocked by browser autoplay policy until user gesture
          console.warn('Audio autoplay pending gesture:', e);
          this.registerGestureUnlock();
          this.notifyMusic();
        });
      } else {
        this.isMusicPlaying = true;
        this.notifyMusic();
      }
    } else {
      this.userDesiredMusic = false;
      this.wasPlayingBeforeHidden = false;
      this.bgAudio.pause();
      this.isMusicPlaying = false;
      this.notifyMusic();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.bgAudio) {
      this.bgAudio.muted = muted;
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  // Subtle tactile UI hover chime
  public playHover() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.015);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.015);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.015);
    } catch {
      // AudioContext fallback
    }
  }

  // Crisp high-tech mechanical UI click (clearly audible on all devices)
  public playClick() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1600, now);
      osc.frequency.exponentialRampToValueAtTime(350, now + 0.025);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.025);
    } catch {
      // AudioContext policy fallback
    }
  }

  // Playful springy boing / bouncy sound when stickers hit the boundary
  public playBounce() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(580, now + 0.07);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.15);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.15);
    } catch {
      // AudioContext policy fallback
    }
  }

  // Heavy "Resolved" stamp thump
  public playStamp() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.16);

      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.16);
    } catch {
      // Fallback
    }
  }

  // Playful high-tech companion chime for Avatar clicks
  public playAvatarChime() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [587.33, 880, 1318.51].forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.05);
        gain.gain.setValueAtTime(0.2, now + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.05);
        osc.stop(now + i * 0.05 + 0.18);
      });
    } catch {
      // AudioContext policy fallback
    }
  }

  // Subtle success chime
  public playSuccess() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      [659.25, 880, 1174.66].forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        gain.gain.setValueAtTime(0.18, now + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.22);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.22);
      });
    } catch {
      // Fallback
    }
  }
}

export const sound = new SoundFX();

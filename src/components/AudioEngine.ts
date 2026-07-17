class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isMusicPlaying = false;
  private musicInterval: any = null;
  private soundVolume = 0.5;
  private musicVolume = 0.3;

  constructor() {
    // AudioContext is initialized lazily on first user interaction
  }

  private init() {
    if (this.ctx) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
      
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(1.0, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(this.musicVolume, this.ctx.currentTime);
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(this.soundVolume, this.ctx.currentTime);
      this.sfxGain.connect(this.masterGain);
    } catch (e) {
      console.error('Web Audio API not supported', e);
    }
  }

  setSoundVolume(val: number) {
    this.soundVolume = val;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(val, this.ctx.currentTime);
    }
  }

  setMusicVolume(val: number) {
    this.musicVolume = val;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(val, this.ctx.currentTime);
    }
  }

  playSfx(type: 'move' | 'echo' | 'success' | 'failure' | 'teleport' | 'switch' | 'door' | 'laser' | 'gravity' | 'rotate' | 'key' | 'button' | 'level_complete') {
    this.init();
    if (!this.ctx || this.soundVolume === 0) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const t = this.ctx.currentTime;
    const sfx = this.sfxGain;
    if (!sfx) return;

    switch (type) {
      case 'move': {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(sfx);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, t);
        osc.frequency.exponentialRampToValueAtTime(250, t + 0.1);

        gain.gain.setValueAtTime(0.15, t);
        gain.gain.linearRampToValueAtTime(0.01, t + 0.1);

        osc.start(t);
        osc.stop(t + 0.1);
        break;
      }
      case 'echo': {
        // Higher pitched echoing sound
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(sfx);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, t);
        osc.frequency.exponentialRampToValueAtTime(300, t + 0.25);

        gain.gain.setValueAtTime(0.2, t);
        gain.gain.linearRampToValueAtTime(0.01, t + 0.25);

        osc.start(t);
        osc.stop(t + 0.25);
        break;
      }
      case 'success': {
        // Happy synth arpeggio
        const notes = [261.63, 329.63, 392.00, 523.25]; // C, E, G, C
        notes.forEach((freq, idx) => {
          const osc = this.ctx!.createOscillator();
          const gain = this.ctx!.createGain();
          osc.connect(gain);
          gain.connect(sfx);

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + idx * 0.08);

          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(0.15, t + idx * 0.08 + 0.02);
          gain.gain.linearRampToValueAtTime(0.01, t + idx * 0.08 + 0.2);

          osc.start(t + idx * 0.08);
          osc.stop(t + idx * 0.08 + 0.25);
        });
        break;
      }
      case 'failure': {
        // Sad buzzer
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(sfx);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, t);
        osc.frequency.linearRampToValueAtTime(90, t + 0.35);

        gain.gain.setValueAtTime(0.2, t);
        gain.gain.linearRampToValueAtTime(0.01, t + 0.35);

        osc.start(t);
        osc.stop(t + 0.35);
        break;
      }
      case 'teleport': {
        // Sci-fi sweep
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(sfx);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(100, t);
        osc.frequency.exponentialRampToValueAtTime(1200, t + 0.3);

        gain.gain.setValueAtTime(0.15, t);
        gain.gain.linearRampToValueAtTime(0.01, t + 0.3);

        osc.start(t);
        osc.stop(t + 0.3);
        break;
      }
      case 'switch': {
        // Metallic click
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(sfx);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(400, t);
        osc.frequency.setValueAtTime(800, t + 0.02);

        gain.gain.setValueAtTime(0.2, t);
        gain.gain.linearRampToValueAtTime(0.01, t + 0.05);

        osc.start(t);
        osc.stop(t + 0.05);
        break;
      }
      case 'door': {
        // Low rumble opening/closing
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(sfx);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(80, t);
        osc.frequency.linearRampToValueAtTime(120, t + 0.4);

        gain.gain.setValueAtTime(0.25, t);
        gain.gain.linearRampToValueAtTime(0.01, t + 0.4);

        osc.start(t);
        osc.stop(t + 0.4);
        break;
      }
      case 'laser': {
        // Laser zap sound
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(sfx);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(880, t);
        osc.frequency.exponentialRampToValueAtTime(220, t + 0.15);

        gain.gain.setValueAtTime(0.1, t);
        gain.gain.linearRampToValueAtTime(0.01, t + 0.15);

        osc.start(t);
        osc.stop(t + 0.15);
        break;
      }
      case 'gravity': {
        // Swoosh frequency rise or fall
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(sfx);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, t);
        osc.frequency.exponentialRampToValueAtTime(600, t + 0.25);

        gain.gain.setValueAtTime(0.15, t);
        gain.gain.linearRampToValueAtTime(0.01, t + 0.25);

        osc.start(t);
        osc.stop(t + 0.25);
        break;
      }
      case 'rotate': {
        // Twirl sound
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(sfx);

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, t);
        osc.frequency.linearRampToValueAtTime(660, t + 0.15);

        gain.gain.setValueAtTime(0.15, t);
        gain.gain.linearRampToValueAtTime(0.01, t + 0.15);

        osc.start(t);
        osc.stop(t + 0.15);
        break;
      }
      case 'key': {
        // High crystal chime
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(sfx);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(987.77, t); // B5
        osc.frequency.exponentialRampToValueAtTime(1318.51, t + 0.1); // E6

        gain.gain.setValueAtTime(0.2, t);
        gain.gain.linearRampToValueAtTime(0.01, t + 0.2);

        osc.start(t);
        osc.stop(t + 0.2);
        break;
      }
      case 'button': {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(sfx);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(350, t);

        gain.gain.setValueAtTime(0.1, t);
        gain.gain.linearRampToValueAtTime(0.01, t + 0.08);

        osc.start(t);
        osc.stop(t + 0.08);
        break;
      }
      case 'level_complete': {
        // Full major chord arpeggiator & celebratory sound
        const chord = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
        chord.forEach((freq, idx) => {
          const osc = this.ctx!.createOscillator();
          const gain = this.ctx!.createGain();
          osc.connect(gain);
          gain.connect(sfx);

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + idx * 0.05);

          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(0.12, t + idx * 0.05 + 0.02);
          gain.gain.linearRampToValueAtTime(0.01, t + idx * 0.05 + 0.35);

          osc.start(t + idx * 0.05);
          osc.stop(t + idx * 0.05 + 0.4);
        });
        break;
      }
    }
  }

  startMusic() {
    this.init();
    if (!this.ctx) return;
    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    // Peaceful, ambient loop: plays a minor or pentatonic drone every few seconds
    const chords = [
      [130.81, 196.00, 261.63, 329.63], // C major ambient
      [146.83, 220.00, 293.66, 349.23], // D minor ambient
      [110.00, 164.81, 220.00, 261.63], // A minor ambient
      [130.81, 196.00, 261.63, 392.00]  // C sus9 ambient
    ];
    let chordIdx = 0;

    const playChord = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.musicGain || this.musicVolume === 0) return;
      
      const t = this.ctx.currentTime;
      const currentChord = chords[chordIdx];
      chordIdx = (chordIdx + 1) % chords.length;

      currentChord.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.connect(gain);
        gain.connect(this.musicGain!);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + idx * 0.2);

        // Soft build and decay (each note lasts ~3 seconds)
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.05, t + idx * 0.2 + 1.0);
        gain.gain.linearRampToValueAtTime(0, t + idx * 0.2 + 3.5);

        osc.start(t + idx * 0.2);
        osc.stop(t + idx * 0.2 + 4.0);
      });
    };

    // Play immediately and then repeat every 5 seconds
    playChord();
    this.musicInterval = setInterval(playChord, 5000);
  }

  stopMusic() {
    this.isMusicPlaying = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }
}

export const audio = new AudioEngine();

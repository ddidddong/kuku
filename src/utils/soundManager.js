class SoundManager {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
        this.masterVolume = 0.1; // Soft volume for kids
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                this.ctx = new AudioContext();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    setMuted(mute) {
        this.isMuted = mute;
    }

    playTone(freq, type, duration, vol) {
        if (this.isMuted || !this.ctx) return;
        this.init();
        if (!this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        const currentGain = vol * this.masterVolume;
        gain.gain.setValueAtTime(currentGain, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    playCorrect() {
        this.init();
        if (this.isMuted) return;
        this.playTone(600, 'sine', 0.1, 0.5);
        setTimeout(() => this.playTone(800, 'sine', 0.15, 0.5), 100);
    }

    playWrong() {
        this.init();
        if (this.isMuted) return;
        this.playTone(150, 'sawtooth', 0.2, 0.5);
    }

    playBingo() {
        this.init();
        if (this.isMuted) return;
        this.playTone(400, 'sine', 0.1, 0.5);
        setTimeout(() => this.playTone(500, 'sine', 0.1, 0.5), 100);
        setTimeout(() => this.playTone(600, 'sine', 0.1, 0.5), 200);
        setTimeout(() => this.playTone(800, 'sine', 0.4, 0.5), 300);
    }
}

export const soundManager = new SoundManager();

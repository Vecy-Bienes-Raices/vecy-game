import { Howl, Howler } from 'howler';

/**
 * Premium Audio Manager using Howler.js
 * Replaces basic SoundManager with professional audio handling
 */

class PremiumSoundManager {
    private sounds: Map<string, Howl> = new Map();
    private musicVolume: number = 0.7;
    private sfxVolume: number = 0.8;

    constructor() {
        // Set global volume
        Howler.volume(1.0);
        this.initializeSounds();
    }

    private initializeSounds() {
        // Spin sound (mechanical reels)
        this.sounds.set('spin', new Howl({
            src: ['/sounds/spin.mp3'],
            volume: this.sfxVolume,
            sprite: {
                tick: [0, 100],
            }
        }));

        // Win sounds (tiered)
        this.sounds.set('win_small', new Howl({
            src: ['/sounds/win_small.mp3'],
            volume: this.sfxVolume,
        }));

        this.sounds.set('win_big', new Howl({
            src: ['/sounds/win_big.mp3'],
            volume: this.sfxVolume,
        }));

        this.sounds.set('win_jackpot', new Howl({
            src: ['/sounds/win_jackpot.mp3'],
            volume: this.sfxVolume,
        }));

        // UI sounds
        this.sounds.set('ui_click', new Howl({
            src: ['/sounds/ui_click.mp3'],
            volume: this.sfxVolume * 0.5,
        }));

        this.sounds.set('coin_collect', new Howl({
            src: ['/sounds/coin_collect.mp3'],
            volume: this.sfxVolume,
        }));

        // Background music
        this.sounds.set('bgm', new Howl({
            src: ['/sounds/background_music.mp3'],
            volume: this.musicVolume,
            loop: true,
            autoplay: false,
        }));
    }

    /**
     * Play spin sound with rapid ticking effect
     */
    playSpin() {
        const sound = this.sounds.get('spin');
        if (sound) {
            sound.play();
        }
    }

    /**
     * Play win sound based on amount
     */
    playWin(amount: number = 0) {
        let soundKey = 'win_small';

        if (amount >= 5000) {
            soundKey = 'win_jackpot';
        } else if (amount >= 1000) {
            soundKey = 'win_big';
        }

        const sound = this.sounds.get(soundKey);
        if (sound) {
            sound.play();
        }
    }

    /**
     * Play UI interaction sound
     */
    playUIClick() {
        const sound = this.sounds.get('ui_click');
        if (sound) {
            sound.play();
        }
    }

    playUISelect() {
        this.playUIClick();
    }

    /**
     * Play coin collection sound
     */
    playCoin() {
        const sound = this.sounds.get('coin_collect');
        if (sound) {
            sound.play();
        }
    }

    /**
     * Play/Stop background music
     */
    playBackgroundMusic() {
        const bgm = this.sounds.get('bgm');
        if (bgm && !bgm.playing()) {
            bgm.play();
        }
    }

    stopBackgroundMusic() {
        const bgm = this.sounds.get('bgm');
        if (bgm) {
            bgm.stop();
        }
    }

    /**
     * Adjust volumes
     */
    setMusicVolume(volume: number) {
        this.musicVolume = Math.max(0, Math.min(1, volume));
        const bgm = this.sounds.get('bgm');
        if (bgm) {
            bgm.volume(this.musicVolume);
        }
    }

    setSFXVolume(volume: number) {
        this.sfxVolume = Math.max(0, Math.min(1, volume));
        this.sounds.forEach((sound, key) => {
            if (key !== 'bgm') {
                sound.volume(this.sfxVolume);
            }
        });
    }

    /**
     * Mute all sounds
     */
    muteAll() {
        Howler.mute(true);
    }

    unmuteAll() {
        Howler.mute(false);
    }
}

// Export singleton instance
export const premiumSoundManager = new PremiumSoundManager();

// Also export for backward compatibility with existing code
export const soundManager = premiumSoundManager;

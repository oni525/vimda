export type SoundType = 'levelClear'; // You can add 'error', 'keystroke', etc. here later

class SoundEngine {
    private sounds: Map<SoundType, HTMLAudioElement> = new Map();
    private enabled: boolean = true;

    constructor() {
        // Pre-register audio files located in the public/audio/ folder
        this.registerSound('levelClear', '/audio/level-clear.mp3');
        
        // Example: adding more sounds
        // this.registerSound('error', '/audio/error.mp3');
    }

    /**
     * Loads and registers an audio source into the map
     */
    private registerSound(type: SoundType, src: string) {
        const audio = new Audio(src);
        audio.preload = 'auto'; // Preload to prevent playback delay
        this.sounds.set(type, audio);
    }

    /**
     * Plays the specified type of sound
     */
    play(type: SoundType, volume: number = 1.0) {
        if (!this.enabled) return;

        const sound = this.sounds.get(type);
        if (sound) {
            // Reset playback time to 0 to allow rapid overlapping plays
            sound.currentTime = 0;
            sound.volume = volume;
            
            // Handle browser autoplay policy restrictions
            sound.play().catch(e => {
                console.warn(`Sound playback was blocked (${type}):`, e);
            });
        }
    }

    /**
     * Dynamically add or overwrite a custom sound
     */
    addCustomSound(type: SoundType, src: string) {
        this.registerSound(type, src);
    }

    /**
     * Toggles sound on/off
     */
    toggleSound() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}

export const soundEngine = new SoundEngine();

const files = {
    key: 'key',
    levelClear: 'level-clear',
    newRecord: 'new-record',
    nextStage: 'next-stage',
    navigate: 'navigate',
    hint: 'hint',
    retry: 'retry',
    checkpoint: 'checkpoint',
    toggle: 'toggle',
};
type SoundType = keyof typeof files;
const preference = 'vimGolfSound';

class SoundEngine {
    private enabled = true;
    private context?: AudioContext;
    private buffers = new Map<SoundType, Promise<AudioBuffer | undefined>>();
    private active?: { type: SoundType; source: AudioBufferSourceNode; gain: GainNode };
    private generation = 0;

    constructor() {
        try { this.enabled = localStorage.getItem(preference) !== 'off'; }
        catch { /* The toggle still works without storage. */ }
        if (typeof AudioContext === 'undefined') return;
        const context = new AudioContext({ latencyHint: 'interactive' });
        this.context = context;
        for (const type of Object.keys(files) as SoundType[]) {
            const buffer = fetch(`${import.meta.env.BASE_URL}audio/${files[type]}.wav`)
                .then(response => response.arrayBuffer())
                .then(data => context.decodeAudioData(data))
                .catch(error => {
                    console.warn(type, error);
                    return undefined;
                });
            this.buffers.set(type, buffer);
        }
    }

    get isEnabled() { return this.enabled; }

    toggleSound() {
        this.enabled = !this.enabled;
        try { localStorage.setItem(preference, this.enabled ? 'on' : 'off'); }
        catch { /* Keep the setting for this session. */ }
        if (this.enabled) this.play('hint');
        else {
            this.generation++;
            this.active?.source.stop();
            this.active = undefined;
        }
        return this.enabled;
    }

    // Resume within the input gesture, before the deferred Vim observation.
    unlock() {
        if (this.enabled && this.context?.state === 'suspended') {
            void this.context.resume().catch(() => {});
        }
    }

    play(type: SoundType) {
        const context = this.context;
        if (!this.enabled || !context) return;
        const clearPlaying = this.active?.type === 'levelClear' || this.active?.type === 'newRecord';
        if (type === 'navigate' && clearPlaying) return;
        this.unlock();
        const generation = ++this.generation;
        // Advance immediately, but let the clear phrase finish. New input cancels the cue.
        if (type === 'nextStage' && clearPlaying && this.active) {
            this.active.source.addEventListener('ended', () => {
                if (generation === this.generation) this.play('nextStage');
            }, { once: true });
            return;
        }
        void this.buffers.get(type)?.then(buffer => {
            if (!buffer || generation !== this.generation) return;
            let start = context.currentTime;
            // Fade the previous sound before starting the next to avoid clicks.
            if (this.active) {
                const { gain, source } = this.active;
                gain.gain.setValueAtTime(1, start);
                start += .002;
                gain.gain.linearRampToValueAtTime(0, start);
                source.stop(start);
            }
            const source = context.createBufferSource();
            const gain = context.createGain();
            source.buffer = buffer;
            source.connect(gain).connect(context.destination);
            this.active = { type, source, gain };
            source.onended = () => {
                if (this.active?.source === source) this.active = undefined;
            };
            source.start(start);
        });
    }
}

export const soundEngine = new SoundEngine();

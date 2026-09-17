import type { Level } from '../data/levels/types.ts';

export interface Progress {
    bestScores: Record<number, number>;
    unlockedLevels: number[];
}

export function readProgress(storage: Pick<Storage, 'getItem'>, levels: Level[]): Progress {
    const progress: Progress = { bestScores: {}, unlockedLevels: [levels[0].id] };
    try {
        const scores: unknown = JSON.parse(storage.getItem('vimGolfBestScores') ?? '{}');
        if (scores && typeof scores === 'object' && !Array.isArray(scores)) {
            for (const level of levels) {
                const score = (scores as Record<string, unknown>)[level.id];
                if (typeof score === 'number' && Number.isSafeInteger(score) && score >= 0) {
                    progress.bestScores[level.id] = score;
                }
            }
        }
    } catch { /* Invalid or unavailable storage must not prevent playing. */ }
    try {
        const unlocked: unknown = JSON.parse(storage.getItem('vimGolfUnlockedLevels') ?? '[]');
        if (Array.isArray(unlocked)) {
            progress.unlockedLevels = levels.filter((level, index) => index === 0 || unlocked.includes(level.id)).map(level => level.id);
        }
    } catch { /* Keep the first level available. */ }
    return progress;
}

export function createGame(levels: Level[], progress: Progress) {
    return {
        ...progress,
        currentLevelIndex: 0,
        editorContent: levels[0].startText,
        keystrokes: 0,
        gameState: progress.bestScores[levels[0].id] === undefined ? 'DIALOGUE' as const : 'PLAYING' as const,
        characterMessage: levels[0].dialogue.start,
        isCharacterVisible: false,
        shownTips: [] as string[],
        editorSession: 0,
    };
}

export type GameState = Omit<ReturnType<typeof createGame>, 'gameState'> & { gameState: 'DIALOGUE' | 'PLAYING' | 'CLEARED' };
export type Action = { type: 'select'; index: number } | { type: 'reset' | 'start' | 'instructions' | 'hideGuide' } | { type: 'key' | 'edit'; value: string };

export function reduceGame(state: GameState, action: Action, levels: Level[]): GameState {
    const level = levels[state.currentLevelIndex];
    switch (action.type) {
        case 'select': {
            const next = levels[action.index];
            if (!next || !state.unlockedLevels.includes(next.id)) return state;
            return { ...state, currentLevelIndex: action.index, editorContent: next.startText, keystrokes: 0,
                gameState: state.bestScores[next.id] === undefined ? 'DIALOGUE' : 'PLAYING',
                shownTips: [], characterMessage: next.dialogue.start, isCharacterVisible: false, editorSession: state.editorSession + 1 };
        }
        case 'reset':
            return { ...state, editorContent: level.startText, keystrokes: 0, gameState: 'PLAYING', shownTips: [], isCharacterVisible: false, editorSession: state.editorSession + 1 };
        case 'start': return { ...state, gameState: 'PLAYING', isCharacterVisible: false };
        case 'instructions': return { ...state, gameState: 'DIALOGUE', isCharacterVisible: false };
        case 'hideGuide': return { ...state, isCharacterVisible: false };
        case 'key': {
            if (state.gameState !== 'PLAYING') return state;
            const tip = level.dialogue.tips[action.value];
            const show = tip && !state.shownTips.includes(action.value);
            return { ...state, keystrokes: state.keystrokes + 1,
                ...(show ? { characterMessage: tip, isCharacterVisible: true, shownTips: [...state.shownTips, action.value] } : {}) };
        }
        case 'edit': {
            if (state.gameState !== 'PLAYING') return state;
            if (action.value !== level.targetText) return { ...state, editorContent: action.value };
            const best = state.bestScores[level.id];
            const next = levels[state.currentLevelIndex + 1];
            return { ...state, editorContent: action.value, gameState: 'CLEARED',
                bestScores: { ...state.bestScores, [level.id]: best === undefined ? state.keystrokes : Math.min(best, state.keystrokes) },
                unlockedLevels: next && !state.unlockedLevels.includes(next.id) ? [...state.unlockedLevels, next.id] : state.unlockedLevels,
                characterMessage: level.dialogue.success, isCharacterVisible: true };
        }
    }
}

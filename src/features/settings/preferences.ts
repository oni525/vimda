import { LEGACY_PROGRESS_KEY, PROGRESS_KEY } from '../curriculum/engine.ts';
export const POSITION_KEY = 'vimGolfPosition';
export const INTRO_KEY = 'vimGolfIntroSeen';
export const CHAPTERS_KEY = 'vimGolfChaptersSeen';
export function readSeenChapters(storage: Pick<Storage, 'getItem'>): number[] {
    try {
        const ids = JSON.parse(storage.getItem(CHAPTERS_KEY) ?? '[]');
        return Array.isArray(ids) ? ids.filter(Number.isSafeInteger) : [];
    } catch { return []; }
}

export const APP_STORAGE_KEYS = ['vimGolfBestScores', 'vimGolfUnlockedLevels', INTRO_KEY, CHAPTERS_KEY, POSITION_KEY, LEGACY_PROGRESS_KEY, PROGRESS_KEY] as const;

export function hasSeenIntro(storage: Pick<Storage, 'getItem'>): boolean {
    try { return storage.getItem(INTRO_KEY) === '1'; } catch { return false; }
}

export function resetAppData(storage: Pick<Storage, 'removeItem'>): void {
    for (const key of APP_STORAGE_KEYS) storage.removeItem(key);
}

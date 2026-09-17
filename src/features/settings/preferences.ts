import { PROGRESS_KEY } from '../curriculum/engine.ts';
export const INTRO_KEY = 'vimGolfIntroSeen';
export const APP_STORAGE_KEYS = ['vimGolfBestScores', 'vimGolfUnlockedLevels', INTRO_KEY, PROGRESS_KEY] as const;

export function hasSeenIntro(storage: Pick<Storage, 'getItem'>): boolean {
    try { return storage.getItem(INTRO_KEY) === '1'; } catch { return false; }
}

export function resetAppData(storage: Pick<Storage, 'removeItem'>): void {
    for (const key of APP_STORAGE_KEYS) storage.removeItem(key);
}

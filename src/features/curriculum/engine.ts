import { unlockAll } from '../tester/environment.ts';
import { combineUsage, commandKeys, readUsage, type Usage } from './learning.ts';
import type { Checkpoint, Lesson, Observation, Snapshot } from './types.ts';
export const LEGACY_PROGRESS_KEY = 'vimGolfCurriculum.v1';
export const PROGRESS_KEY = 'vimGolfCurriculum.v2';
export interface RecordEntry { revision: number; completed: boolean; best?: number; bestKeys?: string[]; hintsUsed: boolean; reviewAdded?: true; usage?: Usage }
export type Progress = Record<string, RecordEntry>;

// A player who already unlocked the next original lesson can do the inserted
// exercises later. This does not count those exercises as completed.
const addedLessons = new Set([
    'vim.substitute-character', 'vim.move-deleted-line', 'vim.count-characters', 'vim.count-substitute',
    'vim.yank-inner-word', 'vim.change-brackets', 'vim.objects-review', 'vim.change-field',
    'vim.match-pair', 'vim.repeat-next-line', 'vim.repeat-search', 'vim.repeat-review',
]);

function allowsProgress(entry?: RecordEntry) {
    return entry?.completed || entry?.reviewAdded;
}

function validKeys(value: unknown, best?: number): value is string[] {
    return Array.isArray(value) && value.length === best &&
        value.every(key => typeof key === 'string' && key.length > 0 && key.length <= 32);
}

export function readCurriculum(storage: Pick<Storage, 'getItem'>, lessons: Lesson[]): Progress {
    try {
        // The old snapshot remains intact. Both keys use the same record format.
        const current = storage.getItem(PROGRESS_KEY);
        const saved = JSON.parse(current ?? storage.getItem(LEGACY_PROGRESS_KEY) ?? '{}');
        if (saved.schema !== 1 || !saved.records || typeof saved.records !== 'object') return {};
        const progress: Progress = {};
        for (const lesson of lessons) {
            const value = saved.records[lesson.id] ?? (lesson.legacyId ? saved.records[lesson.legacyId] : undefined);
            if (addedLessons.has(lesson.id)) {
                const inherited = current === null && lesson.prerequisites.every(id => allowsProgress(progress[id]));
                const pending = value?.revision === lesson.revision && value.completed === false && value.reviewAdded === true;
                if (inherited || pending) {
                    progress[lesson.id] = { revision: lesson.revision, completed: false, hintsUsed: false, reviewAdded: true };
                    continue;
                }
            }
            if (current === null && lesson.revision === 2 && value?.revision === 1 && value.completed === true) {
                // Keep credit, but a different task has a different personal best.
                progress[lesson.id] = { revision: lesson.revision, completed: true, hintsUsed: value.hintsUsed === true };
                continue;
            }
            if (value?.revision === lesson.revision && value.completed === true) {
                const usage = readUsage(value.usage);
                progress[lesson.id] = { revision: lesson.revision, completed: true, hintsUsed: value.hintsUsed === true,
                    ...(usage && { usage }),
                    ...(validKeys(value.bestKeys, value.best) && { bestKeys: value.bestKeys }),
                    ...(Number.isSafeInteger(value.best) && value.best >= 0 ? { best: value.best } : {}) };
            }
        }
        return progress;
    } catch { return {}; }
}
export function isUnlocked(lesson: Lesson, progress: Progress): boolean {
    if (unlockAll) return true;
    const record = progress[lesson.id];
    return (allowsProgress(record) && record.revision === lesson.revision) || lesson.prerequisites.every(id => allowsProgress(progress[id]));
}
export function matches(point: Checkpoint, state: Snapshot): boolean {
    return (point.text === undefined || point.text === state.text)
        && (point.cursor === undefined || point.cursor === state.cursor)
        && point.mode === state.mode
        && (point.selection === undefined || (point.selection === null ? state.selection === null
            : point.selection.from === state.selection?.from && point.selection.to === state.selection?.to));
}
export interface Attempt {
    snapshot: Snapshot;
    checkpoint: number;
    commands: string[];
    usage?: Usage;
    keystrokes: number;
    keyHistory: string[];
    hint: number;
    externalInput: boolean;
    cleared: boolean;
    previousBest?: number;
    firstClear: boolean;
}
export function guideCue(lesson: Lesson, attempt: Attempt) {
    if (attempt.cleared) return 'feedback';
    const { snapshot, checkpoint } = attempt;
    const point = lesson.checkpoints[Math.min(checkpoint, lesson.checkpoints.length - 1)];
    const goal = point.text ?? lesson.initialState.text;
    if (point.mode === 'NORMAL' && snapshot.text === goal) {
        if (snapshot.recording && snapshot.mode === 'NORMAL') return 'stopRecording';
        if (snapshot.mode === 'INSERT') return 'escape';
        if (snapshot.mode.startsWith('VISUAL')
            && matches(point, { ...snapshot, mode: 'NORMAL', selection: null })) return 'deselect';
    }
    // Checkpoints record past visits. The cursor may have left the target since then.
    if (checkpoint === lesson.checkpoints.length && matches(point, snapshot)
        && lesson.completion.requiredCommands.some(command => !attempt.commands.includes(command))) return 'missing';
    // Wait for the edit to finish. Keep line breaks significant.
    if (point.mode === 'NORMAL' && snapshot.mode === 'NORMAL' && snapshot.text !== goal
        && snapshot.text !== lesson.initialState.text
        && snapshot.text.replace(/[ \t\u3000]/g, '') === goal.replace(/[ \t\u3000]/g, '')) return 'spacing';
    return 'intro';
}
export function startAttempt(lesson: Lesson, progress: Progress): Attempt {
    return { snapshot: lesson.initialState, checkpoint: 0, commands: [], keystrokes: 0, keyHistory: [], hint: 0, externalInput: false, cleared: false,
        previousBest: progress[lesson.id]?.best, firstClear: !progress[lesson.id]?.completed };
}
export function advance(lesson: Lesson, attempt: Attempt, event: Observation): Attempt {
    if (attempt.cleared) return attempt;
    const commands = [...new Set([...attempt.commands, ...event.commands])];
    const keys = commandKeys(event.commands);
    const time = event.time;
    const usage = keys.length && time ? combineUsage([attempt.usage,
        Object.fromEntries(keys.map(key => [key, { count: 1, last: time }]))]) : attempt.usage;
    const checkpoint = attempt.checkpoint + (lesson.checkpoints[attempt.checkpoint] && matches(lesson.checkpoints[attempt.checkpoint], event) ? 1 : 0);
    const cleared = !event.recording && checkpoint === lesson.checkpoints.length && matches(lesson.checkpoints[lesson.checkpoints.length - 1], event)
        && lesson.completion.requiredCommands.every(command => commands.includes(command));
    return { ...attempt, usage, snapshot: event, checkpoint, commands, keystrokes: attempt.keystrokes + event.keys.length,
        keyHistory: event.keys.length ? [...attempt.keyHistory, ...event.keys] : attempt.keyHistory,
        externalInput: attempt.externalInput || event.externalInput, cleared };
}
export function saveCompletion(lesson: Lesson, attempt: Attempt, progress: Progress): Progress {
    if (!attempt.cleared) return progress;
    const previous = progress[lesson.id];
    const update = !attempt.externalInput && (previous?.best === undefined ||
        attempt.keystrokes < previous.best || (attempt.keystrokes === previous.best && !previous.bestKeys));
    const best = update ? attempt.keystrokes : previous?.best;
    const bestKeys = update ? attempt.keyHistory : previous?.bestKeys;
    const usage = combineUsage([progress[lesson.id]?.usage, attempt.usage]);
    return { ...progress, [lesson.id]: { revision: lesson.revision, completed: true, hintsUsed: attempt.hint > 0,
        ...(Object.keys(usage).length && { usage }),
        ...(best !== undefined && { best }),
        ...(validKeys(bestKeys, best) && { bestKeys }) } };
}

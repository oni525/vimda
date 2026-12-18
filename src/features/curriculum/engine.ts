import type { Checkpoint, Lesson, Observation, Snapshot } from './types.ts';
export const PROGRESS_KEY = 'vimGolfCurriculum.v1';
export interface RecordEntry { revision: number; completed: boolean; best?: number; hintsUsed: boolean }
export type Progress = Record<string, RecordEntry>;
export function readCurriculum(storage: Pick<Storage, 'getItem'>, lessons: Lesson[]): Progress {
    try {
        const saved = JSON.parse(storage.getItem(PROGRESS_KEY) ?? '{}');
        if (saved.schema !== 1 || !saved.records || typeof saved.records !== 'object') return {};
        const progress: Progress = {};
        for (const lesson of lessons) {
            const value = saved.records[lesson.id];
            if (value?.revision === lesson.revision && value.completed === true) {
                progress[lesson.id] = { revision: lesson.revision, completed: true, hintsUsed: value.hintsUsed === true,
                    ...(Number.isSafeInteger(value.best) && value.best >= 0 ? { best: value.best } : {}) };
            }
        }
        return progress;
    } catch { return {}; }
}
export function isUnlocked(lesson: Lesson, progress: Progress): boolean {
    const record = progress[lesson.id];
    return (record?.completed === true && record.revision === lesson.revision) || lesson.prerequisites.every(id => progress[id]?.completed);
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
    if (snapshot.mode === 'INSERT' && point.mode === 'NORMAL' && snapshot.text === (point.text ?? lesson.initialState.text)) return 'escape';
    // Checkpoints record past visits. The cursor may have left the target since then.
    if (checkpoint === lesson.checkpoints.length && matches(point, snapshot)
        && lesson.completion.requiredCommands.some(command => !attempt.commands.includes(command))) return 'missing';
    return 'intro';
}
export function startAttempt(lesson: Lesson, progress: Progress): Attempt {
    return { snapshot: lesson.initialState, checkpoint: 0, commands: [], keystrokes: 0, keyHistory: [], hint: 0, externalInput: false, cleared: false,
        previousBest: progress[lesson.id]?.best, firstClear: !progress[lesson.id]?.completed };
}
export function advance(lesson: Lesson, attempt: Attempt, event: Observation): Attempt {
    if (attempt.cleared) return attempt;
    const commands = [...new Set([...attempt.commands, ...event.commands])];
    const checkpoint = attempt.checkpoint + (lesson.checkpoints[attempt.checkpoint] && matches(lesson.checkpoints[attempt.checkpoint], event) ? 1 : 0);
    const cleared = checkpoint === lesson.checkpoints.length && matches(lesson.checkpoints[lesson.checkpoints.length - 1], event)
        && lesson.completion.requiredCommands.every(command => commands.includes(command));
    return { ...attempt, snapshot: event, checkpoint, commands, keystrokes: attempt.keystrokes + event.keys.length,
        keyHistory: event.keys.length ? [...attempt.keyHistory, ...event.keys] : attempt.keyHistory,
        externalInput: attempt.externalInput || event.externalInput, cleared };
}
export function saveCompletion(lesson: Lesson, attempt: Attempt, progress: Progress): Progress {
    if (!attempt.cleared) return progress;
    const best = progress[lesson.id]?.best;
    return { ...progress, [lesson.id]: { revision: lesson.revision, completed: true, hintsUsed: attempt.hint > 0,
        ...(!attempt.externalInput ? { best: best === undefined ? attempt.keystrokes : Math.min(best, attempt.keystrokes) } : best === undefined ? {} : { best }) } };
}

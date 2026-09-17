import { lessons } from './lessons.ts';
import { advance, isUnlocked, saveCompletion, startAttempt, type Progress } from './engine.ts';
import type { Observation } from './types.ts';

export function createCurriculum(progress: Progress = {}) {
    const next = lessons.findIndex(lesson => !progress[lesson.id]?.completed && isUnlocked(lesson, progress));
    const index = Math.max(0, next);
    return { index, progress, attempt: startAttempt(lessons[index], progress), session: 0 };
}
type State = ReturnType<typeof createCurriculum>;
type Action = { type: 'observe'; event: Observation } | { type: 'select'; index: number } | { type: 'reset' } | { type: 'hint' };
export function reduceCurriculum(state: State, action: Action): State {
    const lesson = lessons[state.index];
    if (action.type === 'observe') {
        const attempt = advance(lesson, state.attempt, action.event);
        return { ...state, attempt, progress: attempt.cleared ? saveCompletion(lesson, attempt, state.progress) : state.progress };
    }
    if (action.type === 'hint') return { ...state, attempt: { ...state.attempt, hint: Math.min(3, state.attempt.hint + 1) } };
    const index = action.type === 'reset' ? state.index : action.index;
    if (!lessons[index] || !isUnlocked(lessons[index], state.progress)) return state;
    return { ...state, index, session: state.session + 1, attempt: startAttempt(lessons[index], state.progress) };
}

import { courses, type CourseId } from './lessons.ts';
import { advance, guideCue, isUnlocked, saveCompletion, startAttempt, type Progress } from './engine.ts';
import type { Observation } from './types.ts';

export function createCurriculum(progress: Progress = {}, course: CourseId = 'tutorial') {
    const { lessons } = courses[course];
    const next = lessons.findIndex(lesson => !progress[lesson.id]?.completed && !progress[lesson.id]?.reviewAdded && isUnlocked(lesson, progress));
    const index = next >= 0 ? next : Math.max(0, lessons.findIndex(lesson => progress[lesson.id]?.reviewAdded));
    return { course, index, progress, attempt: startAttempt(lessons[index], progress), session: 0, hintFor: null as ReturnType<typeof guideCue> | null };
}
type State = ReturnType<typeof createCurriculum>;
type Action = { type: 'observe'; event: Observation } | { type: 'select'; index: number } | { type: 'switchCourse'; course: CourseId } | { type: 'reset' } | { type: 'hint' } | { type: 'hideHint' };

export function nextStage({ course, index, progress }: State): number | undefined {
    const next = courses[course].lessons[index + 1];
    return next && isUnlocked(next, progress) ? index + 1 : undefined;
}

export function reduceCurriculum(state: State, action: Action): State {
    if (action.type === 'switchCourse') {
        if (action.course === state.course) return state;
        return { ...createCurriculum(state.progress, action.course), session: state.session + 1 };
    }
    const { lessons } = courses[state.course];
    const lesson = lessons[state.index];
    if (action.type === 'observe') {
        if (state.attempt.cleared) return state;
        const attempt = advance(lesson, state.attempt, action.event);
        return { ...state, attempt, progress: attempt.cleared ? saveCompletion(lesson, attempt, state.progress) : state.progress };
    }
    if (action.type === 'hideHint') return { ...state, hintFor: null };
    if (action.type === 'hint') {
        if (state.attempt.cleared) return state;
        const cue = guideCue(lesson, state.attempt);
        const hint = state.hintFor === cue ? Math.min(3, state.attempt.hint + 1) : Math.max(1, state.attempt.hint);
        return { ...state, hintFor: cue, attempt: { ...state.attempt, hint } };
    }
    const index = action.type === 'reset' ? state.index : action.index;
    if (!lessons[index] || !isUnlocked(lessons[index], state.progress)) return state;
    const attempt = startAttempt(lessons[index], state.progress);
    // Keep the learner's hint choice, even if a temporary cue or feedback took its place.
    if (action.type === 'reset') attempt.hint = state.attempt.hint;
    const hintFor = action.type === 'reset' && state.hintFor ? guideCue(lesson, attempt) : null;
    return { ...state, index, session: state.session + 1, attempt, hintFor };
}

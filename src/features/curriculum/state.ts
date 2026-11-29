import { courses, type CourseId } from './lessons.ts';
import { advance, isUnlocked, saveCompletion, startAttempt, type Progress } from './engine.ts';
import type { Observation } from './types.ts';

export function createCurriculum(progress: Progress = {}, course: CourseId = 'tutorial') {
    const { lessons } = courses[course];
    const next = lessons.findIndex(lesson => !progress[lesson.id]?.completed && isUnlocked(lesson, progress));
    const index = Math.max(0, next);
    return { course, index, progress, attempt: startAttempt(lessons[index], progress), session: 0 };
}
type State = ReturnType<typeof createCurriculum>;
type Action = { type: 'observe'; event: Observation } | { type: 'select'; index: number } | { type: 'switchCourse'; course: CourseId } | { type: 'reset' } | { type: 'hint' };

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
    if (action.type === 'hint') return { ...state, attempt: { ...state.attempt, hint: Math.min(3, state.attempt.hint + 1) } };
    const index = action.type === 'reset' ? state.index : action.index;
    if (!lessons[index] || !isUnlocked(lessons[index], state.progress)) return state;
    return { ...state, index, session: state.session + 1, attempt: startAttempt(lessons[index], state.progress) };
}

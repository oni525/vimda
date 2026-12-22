import { dailyIndex } from './daily.ts';
import { courses, type CourseId } from './lessons.ts';
import { advance, guideCue, isUnlocked, saveCompletion, startAttempt, type Progress } from './engine.ts';
import type { Observation } from './types.ts';

type Bookmarks = Partial<Record<CourseId, string>>;

export function createCurriculum(progress: Progress = {}, course: CourseId = 'tutorial', bookmarks: Bookmarks = {}) {
    const { lessons } = courses[course];
    const next = lessons.findIndex(lesson => !progress[lesson.id]?.completed && !progress[lesson.id]?.reviewAdded && isUnlocked(lesson, progress));
    const bookmarked = lessons.findIndex(lesson => lesson.id === bookmarks[course] && isUnlocked(lesson, progress));
    const index = bookmarked >= 0 ? bookmarked : next >= 0 ? next : Math.max(0, lessons.findIndex(lesson => progress[lesson.id]?.reviewAdded));
    return { course, returnCourse: course, index, progress, bookmarks, attempt: startAttempt(lessons[index], progress), session: 0, hintFor: null as ReturnType<typeof guideCue> | null };
}
type State = ReturnType<typeof createCurriculum>;
type Action = { type: 'daily'; date: string; today: string } | { type: 'observe'; event: Observation } | { type: 'select'; index: number } | { type: 'switchCourse'; course: CourseId } | { type: 'reset' } | { type: 'hint' } | { type: 'hideHint' };

export function nextStage({ course, index, progress }: State): number | undefined {
    if (course === 'daily') return;
    const next = courses[course].lessons[index + 1];
    return next && isUnlocked(next, progress) ? index + 1 : undefined;
}

export function resumePoint(state: State) {
    const { course, index, attempt, bookmarks } = state;
    if (course === 'daily') return { course: state.returnCourse, bookmarks };
    const target = attempt.cleared ? nextStage(state) ?? index : index;
    return { course, bookmarks: { ...bookmarks, [course]: courses[course].lessons[target].id } };
}

export function restoreCurriculum(progress: Progress, raw: string | null) {
    try {
        const point = JSON.parse(raw ?? 'null');
        if ((point?.course === 'tutorial' || point?.course === 'practice' || point?.course === 'advanced') && point.bookmarks) {
            const { tutorial, advanced } = point.bookmarks;
            return createCurriculum(progress, point.course === 'practice' ? 'tutorial' : point.course, { tutorial, advanced });
        }
    } catch { /* Ignore an invalid bookmark without losing cleared lessons. */ }
    return createCurriculum(progress);
}

export function reduceCurriculum(state: State, action: Action): State {
    if (action.type === 'daily') {
        const index = dailyIndex(action.date, action.today);
        if (index < 0) return state;
        const { course: returnCourse, bookmarks } = resumePoint(state);
        return { ...state, course: 'daily', returnCourse, bookmarks, index, hintFor: null,
            session: state.session + 1, attempt: startAttempt(courses.daily.lessons[index], state.progress) };
    }
    if (action.type === 'switchCourse') {
        if (action.course === 'daily') return state;
        if (action.course === state.course) return state;
        return { ...createCurriculum(state.progress, action.course, resumePoint(state).bookmarks), session: state.session + 1 };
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
    if (state.course === 'daily' && action.type === 'select' && action.index !== state.index) return state;
    const index = action.type === 'reset' ? state.index : action.index;
    if (!lessons[index] || !isUnlocked(lessons[index], state.progress)) return state;
    const attempt = startAttempt(lessons[index], state.progress);
    // Keep the learner's hint choice, even if a temporary cue or feedback took its place.
    if (action.type === 'reset') attempt.hint = state.attempt.hint;
    const hintFor = action.type === 'reset' && state.hintFor ? guideCue(lesson, attempt) : null;
    return { ...state, index, session: state.session + 1, attempt, hintFor };
}

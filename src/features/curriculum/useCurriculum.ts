import { learningStorage } from '../tester/environment';
import { useEffect, useReducer, useState } from 'react';
import { allLessons } from './lessons';
import { readCurriculum, PROGRESS_KEY } from './engine';
import { POSITION_KEY } from '../settings/preferences';
import { createCurriculum, reduceCurriculum, restoreCurriculum, resumePoint } from './state';

function restore() {
    try { return restoreCurriculum(readCurriculum(learningStorage(), allLessons), learningStorage().getItem(POSITION_KEY)); }
    catch { return createCurriculum(); }
}

function initialize(day?: string) {
    const state = restore();
    if (!day) return state;
    // A shared link must not create a tutorial bookmark for a first-time visitor.
    return { ...reduceCurriculum(state, { type: 'daily', date: day, today: day }), bookmarks: state.bookmarks };
}

export function useCurriculum(activeGame: boolean, initialDay?: string) {
    const [state, dispatch] = useReducer(reduceCurriculum, initialDay, initialize);
    const [saved, setSaved] = useState(true);
    const position = activeGame && state.course !== 'daily' ? JSON.stringify(resumePoint(state)) : null;
    useEffect(() => {
        if (!position) return;
        try { learningStorage().setItem(POSITION_KEY, position); } catch { /* Progress can still be saved separately. */ }
    }, [position]);
    useEffect(() => {
        let active = true;
        Promise.resolve().then(() => {
            if (!active) return;
            try { learningStorage().setItem(PROGRESS_KEY, JSON.stringify({ schema: 1, records: state.progress })); setSaved(true); }
            catch { setSaved(false); }
        });
        return () => { active = false; };
    }, [state.progress]);
    return { state, dispatch, saved };
}

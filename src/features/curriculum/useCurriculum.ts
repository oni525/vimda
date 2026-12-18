import { useEffect, useReducer, useState } from 'react';
import { allLessons } from './lessons';
import { readCurriculum, PROGRESS_KEY } from './engine';
import { POSITION_KEY } from '../settings/preferences';
import { createCurriculum, reduceCurriculum, restoreCurriculum, resumePoint } from './state';

function initialize() {
    try { return restoreCurriculum(readCurriculum(localStorage, allLessons), localStorage.getItem(POSITION_KEY)); }
    catch { return createCurriculum(); }
}

export function useCurriculum(activeGame: boolean) {
    const [state, dispatch] = useReducer(reduceCurriculum, undefined, initialize);
    const [saved, setSaved] = useState(true);
    const position = activeGame ? JSON.stringify(resumePoint(state)) : null;
    useEffect(() => {
        if (!position) return;
        try { localStorage.setItem(POSITION_KEY, position); } catch { /* Progress can still be saved separately. */ }
    }, [position]);
    useEffect(() => {
        let active = true;
        Promise.resolve().then(() => {
            if (!active) return;
            try { localStorage.setItem(PROGRESS_KEY, JSON.stringify({ schema: 1, records: state.progress })); setSaved(true); }
            catch { setSaved(false); }
        });
        return () => { active = false; };
    }, [state.progress]);
    return { state, dispatch, saved };
}

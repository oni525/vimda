import { useEffect, useReducer, useState } from 'react';
import { allLessons } from './lessons';
import { readCurriculum, PROGRESS_KEY } from './engine';
import { createCurriculum, reduceCurriculum } from './state';

function initialize() {
    try { return createCurriculum(readCurriculum(localStorage, allLessons)); }
    catch { return createCurriculum(); }
}

export function useCurriculum() {
    const [state, dispatch] = useReducer(reduceCurriculum, undefined, initialize);
    const [saved, setSaved] = useState(true);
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

import { useEffect, useEffectEvent, useState } from 'react';
import { makeChallenges } from '../curriculum/practice/exercise';
import { LessonEditor } from '../curriculum/LessonEditor';
import { LessonGuide } from '../curriculum/components/LessonGuide';
import { BufferPair } from '../curriculum/components/BufferPair';
import { GoalBuffer } from '../curriculum/components/GoalBuffer';
import { advance, guideCue, saveCompletion, startAttempt, type Progress } from '../curriculum/engine';
import { newYear } from './newYear';
import './CandidatePlay.css';

const lessons = makeChallenges(newYear, { chapterId: 1, chapter: '年末年始' });
const storageKey = 'vimda.tester.picks.2026-12-28';
type Review = { picks: string[]; progress: Progress };

function load(): Review {
    try {
        const data = JSON.parse(localStorage.getItem(storageKey) ?? 'null');
        if (Array.isArray(data?.picks) && data.progress) return data;
    } catch { /* Keep the page playable without storage. */ }
    return { picks: [], progress: {} };
}

function toggle(review: Review, id: string) {
    const picks = review.picks.includes(id) ? review.picks.filter(p => p !== id) : [...review.picks, id].sort();
    return { ...review, picks };
}

function Play({ index, review, save, go, retry }: {
    index: number; review: Review; save: (value: Review) => void; go: (index: number) => void; retry: () => void;
}) {
    const lesson = lessons[index];
    const point = lesson.checkpoints[0];
    const [attempt, setAttempt] = useState(() => startAttempt(lesson, review.progress));
    const [hint, setHint] = useState(false);
    const cue = guideCue(lesson, attempt);
    const [touch, setTouch] = useState(() => !matchMedia('(min-width: 37rem)').matches);
    useEffect(() => {
        const media = matchMedia('(min-width: 37rem)');
        const update = () => setTouch(!media.matches);
        media.addEventListener('change', update);
        return () => media.removeEventListener('change', update);
    }, []);
    const complete = useEffectEvent(() => {
        save({ ...review, progress: saveCompletion(lesson, attempt, review.progress) });
    });
    useEffect(() => {
        if (attempt.cleared) complete();
    }, [attempt.cleared]);
    const next = useEffectEvent(() => go(index + 1));
    useEffect(() => {
        if (!attempt.cleared) return;
        const enter = (event: KeyboardEvent) => {
            if (event.key === 'Enter' && !event.ctrlKey && !event.repeat && !document.querySelector('dialog[open]')
                && !(event.target instanceof HTMLButtonElement)) next();
        };
        window.addEventListener('keydown', enter);
        return () => window.removeEventListener('keydown', enter);
    }, [attempt.cleared]);
    const showHint = () => {
        setHint(true);
        setAttempt(old => ({ ...old, hint: Math.min(3, old.hint + 1) }));
    };
    const best = review.progress[lesson.id];
    const id = newYear[index].id;
    const picked = review.picks.includes(id);
    return <div className="dojo-shell dojo-layout candidate-play" data-touch-keys={touch} data-multiline={lesson.initialState.text.includes('\n')}
        onKeyDown={event => {
            if (event.target instanceof Element && event.target.closest('dialog')) return;
            if (event.ctrlKey && event.key === 'Enter') { event.preventDefault(); retry(); }
            else if (event.ctrlKey && event.key === '/' && !attempt.cleared) { event.preventDefault(); showHint(); }
        }}>
        <header className="candidate-header">
            <button className="dojo-button" onClick={() => go(-1)}>一覧</button>
            <h2>{id} · {lesson.title}</h2>
            <button className="dojo-button" aria-pressed={picked} disabled={!picked && review.picks.length >= 7}
                onMouseDown={e => e.preventDefault()}
                onClick={() => save(toggle(review, id))}>
                {picked ? '選択中' : '選ぶ'} {review.picks.length}/7
            </button>
        </header>
        <main className="dojo-workspace">
            <div className="dojo-task-bar"><p>{point.label}</p>
                <button className="dojo-button dojo-retry" data-cleared={attempt.cleared} onClick={retry}>{attempt.cleared ? '再挑戦' : 'やり直す'}</button>
            </div>
            <section aria-label="案内">
                <LessonGuide key={cue} lesson={lesson} point={point} cue={cue} attempt={attempt} beginner={false} touchKeys={touch}
                    bestScore={best?.best} bestKeys={best?.bestKeys} hintVisible={hint && !attempt.cleared}
                    onHint={showHint} onHideHint={() => setHint(false)} onRetry={retry} onNextLevel={() => go(index + 1)}/>
            </section>
            <BufferPair stacked={touch} goal={<GoalBuffer text={point.text!} point={point}/>}>
                <section className="dojo-pane dojo-editor-pane">
                    <h2 className="dojo-pane-heading">エディタ</h2>
                    <div id="lesson-editor-buffer" className="dojo-editor-buffer">
                        <LessonEditor lesson={lesson} touchKeys={touch} keystrokes={attempt.keystrokes} disabled={attempt.cleared}
                            onObserve={event => setAttempt(old => advance(lesson, old, event))}/>
                    </div>
                </section>
            </BufferPair>
        </main>
    </div>;
}

export default function CandidatePlay() {
    const [review, setReview] = useState(load);
    const [failed, setFailed] = useState(false);
    const [index, go] = useState(-1);
    const [session, setSession] = useState(0);
    const save = (value: Review) => {
        setReview(value);
        try { localStorage.setItem(storageKey, JSON.stringify(value)); setFailed(false); }
        catch { setFailed(true); }
    };
    if (lessons[index]) return <Play key={index + '-' + session} index={index} review={review} save={save} go={go} retry={() => setSession(session + 1)}/>;
    return <main className="dojo-shell candidate-list">
        <p>2026.12.28 — 2027.01.03</p>
        <h1>年末年始のデイリー候補</h1>
        <p>遊んでみて、好きな7問を選んでください！</p>
        <strong>{review.picks.length}/7 {review.picks.join(' · ')}</strong>
        {failed && <p role="alert">ブラウザに保存できませんでした。</p>}
        {newYear.map(({ id, title, stars }, i) => {
            const record = review.progress[lessons[i].id];
            const picked = review.picks.includes(id);
            return <div key={id}>
                <button className="dojo-button" onClick={() => go(i)}>
                    <b>{id}</b><span>{title}<small>{'★'.repeat(stars)}</small></span>
                    {record?.completed && <strong>{record.best ? record.best + ' 打鍵' : 'クリア'}</strong>}
                </button>
                <button className="dojo-button" aria-pressed={picked} disabled={!picked && review.picks.length >= 7}
                    onClick={() => save(toggle(review, id))}>
                    {picked ? '選択中' : '選ぶ'}
                </button>
            </div>;
        })}
    </main>;
}

import { useEffect, useReducer, useState } from 'react';
import { lessons } from './lessons';
import { advance, isUnlocked, readCurriculum, saveCompletion, startAttempt, PROGRESS_KEY, type Progress } from './engine';
import type { Observation } from './types';
import { LessonEditor } from './LessonEditor';
import { CharacterGuide } from '../components/CharacterGuide';
import { CheatSheetModal } from '../components/CheatSheetModal';
import { LevelClearOverlay } from '../components/LevelClearOverlay';

const chapterStories = ['Vimmyへの短い返事を書こう。', 'メモの目印をたどってみよう。', '間違ったメモも、直して戻せるよ。', '必要な言葉への近道を見つけよう。', 'メモに続きを書き足そう。', '散らばったメモを並べよう。', 'まとまった編集で片付けよう。', '名前や中身を入れ替えよう。', '長いメモから言葉を探そう。', '読みやすい手順書に仕上げよう。', '自分の手で編集を完結しよう。'];
function initialize() {
    let progress: Progress = {};
    try { progress = readCurriculum(localStorage, lessons); } catch { /* no persistence */ }
    const next = lessons.findIndex(lesson => !progress[lesson.id]?.completed && isUnlocked(lesson, progress));
    const index = Math.max(0, next);
    return { index, progress, attempt: startAttempt(lessons[index], progress), session: 0 };
}
type State = ReturnType<typeof initialize>;
type Action = { type: 'observe'; event: Observation } | { type: 'select'; index: number } | { type: 'reset' } | { type: 'hint' };
function reducer(state: State, action: Action): State {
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
const button = 'h-9 px-3 text-sm border border-[#3e4451] rounded-md hover:bg-[#3e4451] disabled:opacity-40';

export function CurriculumGame({ blocked, introductionOpen, onOpenSettings }: { blocked: boolean; introductionOpen: boolean; onOpenSettings: () => void }) {
    const [state, dispatch] = useReducer(reducer, undefined, initialize);
    const [dictionary, setDictionary] = useState(false);
    const [showAdvice, setShowAdvice] = useState(false);
    const [saved, setSaved] = useState(true);
    const lesson = lessons[state.index];
    const attempt = state.attempt;
    const point = lesson.checkpoints[Math.min(attempt.checkpoint, lesson.checkpoints.length - 1)];
    const targetText = point.text ?? lesson.initialState.text;
    const missing = lesson.completion.requiredCommands.filter(command => !attempt.commands.includes(command));
    const next = state.index + 1;
    const canNext = !!lessons[next] && isUnlocked(lessons[next], state.progress);
    useEffect(() => {
        let active = true;
        Promise.resolve().then(() => {
            if (!active) return;
            try { localStorage.setItem(PROGRESS_KEY, JSON.stringify({ schema: 1, records: state.progress })); setSaved(true); }
            catch { setSaved(false); }
        });
        return () => { active = false; };
    }, [state.progress]);
    const navigate = (index: number) => { setShowAdvice(false); dispatch({ type: 'select', index }); };
    const review = lessons.find(item => item.kind === 'review' && state.progress[item.id]?.hintsUsed && item.id !== lesson.id);
    return <div className="min-h-screen bg-[#282c34] text-[#abb2bf] px-4 pt-14 pb-44">
        <div className="max-w-5xl mx-auto space-y-5">
            <header className="flex flex-wrap justify-between items-center gap-3">
                <div><p className="text-xs text-[#98c379]">第{lesson.chapterId}章 · {lesson.chapter}</p><h1 className="mt-1 text-xl text-white font-semibold">L{String(lesson.order).padStart(2, '0')} {lesson.title}</h1></div>
                <div className="flex gap-2 items-center">
                    <label className="sr-only" htmlFor="lesson-select">レベルを選ぶ</label>
                    <select id="lesson-select" className="max-w-60 h-9 rounded border border-[#3e4451] bg-[#21252b] px-2 text-sm" value={state.index} onChange={event => navigate(Number(event.target.value))}>
                        {lessons.map((item, index) => <option key={item.id} value={index} disabled={!isUnlocked(item, state.progress)}>{state.progress[item.id]?.completed ? '✓ ' : ''}L{String(item.order).padStart(2, '0')} {item.title}{item.kind === 'golf' ? '（任意）' : ''}</option>)}
                    </select>
                    <button className={button} onClick={() => { setShowAdvice(false); dispatch({ type: 'reset' }); }}>やり直す</button>
                </div>
            </header>
            <section aria-label="Vimmyのレッスン案内" className="rounded-lg bg-[#21252b] border border-[#3e4451] p-4 flex gap-3 items-start">
                <img src="/vimmy.png" alt="Vimmy" className="h-12 w-12 object-contain shrink-0" />
                <div className="min-w-0"><p className="text-xs text-[#98c379]">{chapterStories[lesson.chapterId - 1]}</p><p className="mt-2 text-sm leading-6">{lesson.intro}</p></div>
            </section>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-white text-sm">{point.label}</p>
                <span className="text-xs">{lesson.kind === 'guided' ? '誘導付き練習' : lesson.kind === 'review' ? '自分で解く' : 'Golf（任意）'} · {Math.min(attempt.checkpoint + 1, lesson.checkpoints.length)} / {lesson.checkpoints.length}</span>
            </div>
            <main className="grid md:grid-cols-2 gap-4">
                <section className="min-w-0"><h2 className="mb-2 text-xs uppercase">目標</h2><pre aria-label="目標のテキスト" className="h-64 overflow-auto rounded border border-[#3e4451] bg-[#21252b] p-3 font-mono text-base leading-6">{Array.from(targetText).map((char, index) => <span key={index} className={point.cursor === index ? 'bg-[#e5c07b] text-[#181a1f]' : point.selection && index >= point.selection.from && index < point.selection.to ? 'bg-[#61afef]/40 text-white' : ''}>{char}</span>)}</pre></section>
                <section className="min-w-0"><h2 className="mb-2 text-xs text-[#98c379]">あなたのエディタ</h2><div className="h-64 overflow-hidden rounded border border-[#3e4451] bg-[#21252b]">
                    <LessonEditor key={state.session} lesson={lesson} target={point} disabled={blocked || dictionary || attempt.cleared}
                        onObserve={event => dispatch({ type: 'observe', event })} />
                </div></section>
            </main>
            {attempt.snapshot.text === targetText && attempt.snapshot.mode === 'INSERT' && <p role="status" className="text-sm text-[#98c379]">入力できました。EscでNormalに戻りましょう。</p>}
            {attempt.checkpoint === lesson.checkpoints.length && missing.length > 0 && <p role="status" className="text-sm text-[#e5c07b]">文章はできています。この練習では {missing.join(' / ')} の操作も試しましょう。必要なら「やり直す」で最初から。</p>}
            <footer className="flex flex-wrap items-center gap-3 border-t border-[#3e4451] pt-4">
                <button className={button} onClick={() => { dispatch({ type: 'hint' }); setShowAdvice(true); }}>{attempt.hint < 3 ? `ヒント ${attempt.hint + 1}/3` : 'ヒントを表示'}</button>
                <button className={button} onClick={() => setDictionary(true)}>コマンド辞書</button>
                <span className="ml-auto text-xs">{lesson.order > 10 ? `${attempt.keystrokes} 操作` : 'ゆっくり、自分のペースで'}</span>
            </footer>
            {attempt.hint === 3 && <div className="rounded border border-[#3e4451] p-3 text-sm"><p>操作の例（順に押します）</p><div className="mt-2 flex gap-1 flex-wrap">{(lesson.referenceSolutions[0].match(/<[^>]+>|./g) ?? []).map((key, index) => <kbd key={index} className="px-2 py-1 border border-[#3e4451] rounded text-[#e5c07b]">{key === ' ' ? 'Space' : key}</kbd>)}</div></div>}
            {attempt.externalInput && <p className="text-xs">貼り付け・IME入力を使用したため、この挑戦はベスト記録の対象外です。クリアと次への進行は可能です。</p>}
            {review && <button className="text-xs underline" onClick={() => navigate(lessons.indexOf(review))}>前にヒントを使った「{review.title}」を復習する</button>}
            {!saved && <p role="status" className="text-sm text-[#e5c07b]">進捗を保存できません。この画面では続けられますが、再読み込みで記録が失われる可能性があります。</p>}
        </div>
        {!attempt.cleared && <CharacterGuide message={lesson.hints[Math.max(0, attempt.hint - 1)]} isVisible={showAdvice} onClose={() => setShowAdvice(false)} />}
        <CheatSheetModal isOpen={dictionary} onClose={() => setDictionary(false)} />
        <LevelClearOverlay isVisible={attempt.cleared && !introductionOpen} keystrokes={attempt.keystrokes} bestScore={state.progress[lesson.id]?.best}
            completionMessage={lesson.order === 50 ? '本編を修了しました！ここからは任意のGolfに挑戦できます。' : lessons.every(item => state.progress[item.id]?.completed) ? 'すべてのステージをクリアしました！' : undefined}
            par={lesson.par ?? 0} practice={lesson.kind !== 'golf'} beginner={lesson.order <= 10} eligible={!attempt.externalInput}
            resultLabel={attempt.firstClear ? '初クリア' : attempt.externalInput ? 'クリア' : attempt.previousBest === undefined || attempt.keystrokes < attempt.previousBest ? '自己ベスト更新' : attempt.keystrokes === attempt.previousBest ? '自己ベストタイ' : 'クリア'}
            onRetry={() => dispatch({ type: 'reset' })} onOpenSettings={onOpenSettings} hasNextLevel={canNext} onNextLevel={() => navigate(next)} successMessage={lesson.feedback} />
    </div>;
}

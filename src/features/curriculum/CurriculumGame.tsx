import { soundEngine } from '../../shared/audio/sound';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Columns2, Rows2 } from 'lucide-react';
import { VimmySpeech } from '../../shared/ui/VimmySpeech';
import { useCurriculum } from './useCurriculum';
import { courses, stageNumber, type CourseId } from './lessons';
import { nextStage } from './state';
import { splitKeystrokes } from './keystrokes';
import { LessonEditor } from './LessonEditor';
import { CheatSheetModal } from './components/CheatSheetModal';
import { GoalBuffer } from './components/GoalBuffer';
import { BufferPair } from './components/BufferPair';
import { LevelClearResult } from './components/LevelClearResult';
import { StageNavigation } from './components/StageNavigation';
import { VimInstruction, VimKey } from '../../shared/ui/VimKey';

const wideNavigation = '(min-width: 960px)';
const wideBuffers = '(min-width: 37rem)';
const requiredActions: Record<string, string> = { countMove: '回数を指定した移動', countDelete: '回数を指定した行削除' };

export function CurriculumGame({ blocked }: { blocked: boolean }) {
    const { state, dispatch, saved } = useCurriculum();
    const [dictionary, setDictionary] = useState(false);
    const [showAdvice, setShowAdvice] = useState(false);
    const [navigationOpen, setNavigationOpen] = useState(() => window.matchMedia(wideNavigation).matches);
    const [wideViewport, setWideViewport] = useState(() => window.matchMedia(wideBuffers).matches);
    const [bufferLayout, setBufferLayout] = useState<'stacked' | 'split'>();
    const stacked = bufferLayout ? bufferLayout === 'stacked' : !wideViewport;
    const { attempt, progress, course } = state;
    const { lessons, title: courseTitle } = courses[course];
    const isPractice = course === 'practice';
    const lesson = lessons[state.index];
    const tutorialMilestone = !isPractice && (lesson.order === 50 || lesson.order === lessons.length);
    const point = lesson.checkpoints[Math.min(attempt.checkpoint, lesson.checkpoints.length - 1)];
    const targetText = point.text ?? lesson.initialState.text;
    const missing = lesson.completion.requiredCommands.filter(command => !attempt.commands.includes(command));
    const next = nextStage(state);
    const needsEscape = attempt.snapshot.text === targetText && attempt.snapshot.mode === 'INSERT';
    const needsCommand = attempt.checkpoint === lesson.checkpoints.length && missing.length > 0;
    const guidance = needsCommand ? undefined : point.guidance;
    const hintMessage = attempt.hint === 1 && !needsCommand ? point.label : guidance?.tip ?? lesson.hints[1];
    const exampleKeys = guidance?.keys ?? lesson.referenceSolutions[0];

    useEffect(() => {
        const query = window.matchMedia(wideBuffers);
        const update = () => setWideViewport(query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    const previous = useRef({ session: state.session, attempt });
    useLayoutEffect(() => {
        const before = previous.current;
        previous.current = { session: state.session, attempt };
        if (before.session !== state.session || blocked || before.attempt.cleared) return;
        // Choose a single sound after Vim has processed the key.
        if (attempt.cleared) soundEngine.play('levelClear');
        else if (attempt.checkpoint > before.attempt.checkpoint) soundEngine.play('checkpoint');
        else if (attempt.keystrokes > before.attempt.keystrokes) soundEngine.play('key');
    }, [state.session, attempt, blocked]);

    const navigate = useCallback((index: number) => {
        if (index === state.index) return;
        setShowAdvice(false);
        if (!window.matchMedia(wideNavigation).matches) setNavigationOpen(false);
        soundEngine.play(attempt.cleared && index === next ? 'nextStage' : 'navigate');
        dispatch({ type: 'select', index });
    }, [dispatch, state.index, attempt.cleared, next]);

    const switchCourse = (target: CourseId) => {
        if (target === course) return;
        setShowAdvice(false);
        soundEngine.play('navigate');
        dispatch({ type: 'switchCourse', course: target });
    };

    useLayoutEffect(() => {
        if (!attempt.cleared || next === undefined || blocked || dictionary) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'Enter' || event.defaultPrevented || event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.target instanceof Element && event.target.closest('button, a[href], summary, input, select, textarea')) return;
            event.preventDefault();
            event.stopPropagation();
            navigate(next);
        };
        window.addEventListener('keydown', onKeyDown, true);
        return () => window.removeEventListener('keydown', onKeyDown, true);
    }, [attempt.cleared, blocked, dictionary, navigate, next]);

    const retry = () => {
        setShowAdvice(false);
        soundEngine.play('retry');
        dispatch({ type: 'reset' });
    };
    const toggleHint = () => {
        soundEngine.play(showAdvice ? 'toggle' : 'hint');
        if (!attempt.hint) dispatch({ type: 'hint' });
        setShowAdvice(value => !value);
    };

    return <div className="dojo-shell dojo-layout" data-navigation-open={navigationOpen}>
        <header className="dojo-stage-header">
            <div>
                <p className="dojo-stage-context"><span className="dojo-mono">{stageNumber(course, lesson)}</span><span>{courseTitle} · {isPractice ? 'C++' : `第${lesson.chapterId}章 ${lesson.chapter}`}</span></p>
                <h1>{lesson.title}</h1>
            </div>
            <button type="button" className="dojo-button" onClick={() => { soundEngine.play('hint'); setDictionary(true); }}>コマンド辞書</button>
        </header>
        <StageNavigation course={course} current={lesson} progress={progress} expanded={navigationOpen} onToggle={() => { soundEngine.play('toggle'); setNavigationOpen(value => !value); }} onSelect={navigate} onSwitchCourse={switchCourse} />
        <main className="dojo-workspace">
            <section aria-label="Vimmyのレッスン案内">
                <VimmySpeech cue={lesson.id} explanation={lesson.explanation}>{lesson.intro}</VimmySpeech>
            </section>

            <div className="dojo-task-bar">
                <p><VimInstruction text={point.label} />{lesson.checkpoints.length > 1 && <span className="dojo-checkpoints dojo-mono">{Math.min(attempt.checkpoint + 1, lesson.checkpoints.length)}/{lesson.checkpoints.length}</span>}</p>
            </div>

            <BufferPair stacked={stacked} goal={<GoalBuffer text={targetText} point={point} />}>
                <section aria-labelledby="editor-buffer-title" className="dojo-pane dojo-editor-pane">
                    <header className="dojo-pane-heading dojo-editor-heading">
                        <div className="dojo-editor-title">
                            <h2 id="editor-buffer-title"><span className="dojo-active-dot" aria-hidden="true" />エディタ</h2>
                            {!attempt.cleared && <button type="button" className="dojo-button" onClick={retry}>やり直す</button>}
                        </div>
                        <button type="button" className="dojo-button" aria-controls="lesson-buffers"
                            onMouseDown={event => event.preventDefault()} onClick={() => { soundEngine.play('toggle'); setBufferLayout(stacked ? 'split' : 'stacked'); }}>
                            {stacked ? <><Columns2 size={14} aria-hidden="true" />横に並べる</> : <><Rows2 size={14} aria-hidden="true" />縦に並べる</>}
                        </button>
                    </header>
                    <div id="lesson-editor-buffer" className="dojo-editor-buffer">
                        <LessonEditor key={state.session} lesson={lesson} language={isPractice ? 'cpp' : undefined} disabled={blocked || dictionary || attempt.cleared}
                            keystrokes={isPractice || lesson.order > 10 ? attempt.keystrokes : undefined} onObserve={event => dispatch({ type: 'observe', event })} />
                    </div>
                </section>
            </BufferPair>

            <LevelClearResult isVisible={attempt.cleared} keyHistory={attempt.keyHistory} bestScore={progress[lesson.id]?.best} previousBest={attempt.previousBest}
                completionMessage={!isPractice && lesson.order === 50 ? 'チュートリアル本編を修了しました！ 任意のGolfや実践に進めます。' : lessons.every(item => progress[item.id]?.completed) ? `${courseTitle}の全ステージをクリアしました！` : undefined}
                par={lesson.par ?? 0} practice={lesson.kind !== 'golf'} beginner={!isPractice && lesson.order <= 10} eligible={!attempt.externalInput}
                resultLabel={attempt.firstClear ? '初クリア' : attempt.externalInput ? undefined : attempt.previousBest === undefined || attempt.keystrokes < attempt.previousBest ? '自己ベスト更新' : attempt.keystrokes === attempt.previousBest ? '自己ベストタイ' : undefined}
                onRetry={retry} onNextLevel={next === undefined ? undefined : () => navigate(next)} successMessage={lesson.feedback}
                onOpenPractice={tutorialMilestone ? () => switchCourse('practice') : undefined}
                referenceSolution={lesson.referenceSolutions[0]} />

            {(needsEscape || needsCommand) && <VimmySpeech cue={needsEscape ? 'escape' : missing.join(' / ')}>
                {needsEscape ? '文字がそろったね。`Esc` で Normal に戻ろう。' :
                    <>目標どおりになったね。この練習では {missing.map((command, index) => <span key={command}>
                        {index > 0 && '、'}{requiredActions[command] ?? <VimKey value={command === 'search' ? '/' : command} />}
                    </span>)} も使ってみよう。</>}
            </VimmySpeech>}

            {!attempt.cleared && <div className="dojo-actions">
                <button type="button" className="dojo-button" aria-controls="lesson-hint" aria-expanded={showAdvice}
                    onMouseDown={event => event.preventDefault()} onClick={toggleHint}>ヒント{attempt.hint > 0 && <span className="dojo-mono">{attempt.hint}/3</span>}</button>
            </div>}
            <section id="lesson-hint" hidden={!showAdvice || attempt.cleared} className="dojo-stage-hint" aria-label="Vimmyのヒント">
                {showAdvice && !attempt.cleared && <VimmySpeech cue={`${attempt.checkpoint}-${attempt.hint}`}>{hintMessage}</VimmySpeech>}
                {attempt.hint === 3 ? <>
                    {attempt.checkpoint > 0 && <p className="dojo-note">{guidance ? '前の目標を達成した直後からの操作例' : '最初からの操作例'}</p>}
                    <div className="dojo-keys" aria-label="操作の例">
                        {splitKeystrokes(exampleKeys).map((key, index) => <VimKey key={index} value={key} />)}
                    </div>
                </> : <button type="button" className="dojo-button dojo-button-quiet" onMouseDown={event => event.preventDefault()}
                    onClick={() => { soundEngine.play('hint'); dispatch({ type: 'hint' }); }}>次のヒント</button>}
            </section>

            {attempt.externalInput && !attempt.cleared && <p className="dojo-note">貼り付け・IME入力を使用したため、この挑戦はベスト記録の対象外です。</p>}
            {!saved && <p className="dojo-coaching" role="status">進捗を保存できません。再読み込みで記録が失われる可能性があります。</p>}
        </main>
        <CheatSheetModal isOpen={dictionary} onClose={() => setDictionary(false)} />
    </div>;
}

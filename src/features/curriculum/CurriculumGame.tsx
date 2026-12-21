import { recordGain } from './comparison';
import { TutorialFinish } from './components/TutorialFinish';
import { learningStorage } from '../tester/environment';
import { dailyStars, dailyLessons } from './daily';
import { soundEngine } from '../../shared/audio/sound';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BookOpen, PanelLeftOpen, Columns2, RotateCcw, Rows2 } from 'lucide-react';
import { ChapterIntro } from './components/ChapterIntro';
import { chapterPreview, nextChapterId } from './chapterGuide';
import { CHAPTERS_KEY, readSeenChapters } from '../settings/preferences';
import { LessonGuide } from './components/LessonGuide';
import { guideCue } from './engine';
import type { useCurriculum } from './useCurriculum';
import { chapterChallenges, courses, tutorialLevel, tutorialFinale, type CourseId } from './lessons';
import { nextStage } from './state';
import { LessonEditor } from './LessonEditor';
import { CheatSheetModal } from './components/CheatSheetModal';
import { GoalBuffer } from './components/GoalBuffer';
import { BufferPair } from './components/BufferPair';
import { TechniqueIntro } from './components/TechniqueIntro';
import { StageNavigation } from './components/StageNavigation';
import { StageMarker } from './components/StageMarker';
import { VimInstruction } from '../../shared/ui/VimKey';

const wideNavigation = '(min-width: 960px)';
const wideBuffers = '(min-width: 37rem)';

export function CurriculumGame({ blocked, curriculum, tools, today }: { today: string; tools: React.ReactNode; blocked: boolean; curriculum: ReturnType<typeof useCurriculum> }) {
    const { state, dispatch, saved } = curriculum;
    const [readTopics, setReadTopics] = useState<number[]>([]);
    const [dictionary, setDictionary] = useState(false);
    const [sidebar, setSidebar] = useState(() => window.matchMedia(wideNavigation).matches);
    const [navigationOpen, setNavigationOpen] = useState(() => window.matchMedia(wideNavigation).matches);
    const [wideViewport, setWideViewport] = useState(() => window.matchMedia(wideBuffers).matches);
    const [bufferLayout, setBufferLayout] = useState<'stacked' | 'split'>();

    const { attempt, progress, course } = state;
    const { lessons, title: courseTitle } = courses[course];
    const isPractice = course !== 'tutorial';
    const day = course === 'daily' ? dailyLessons[state.index].date : undefined;
    const lesson = lessons[state.index];
    const introduce = course === 'advanced' && !readTopics.includes(lesson.chapterId)
        && !courses.advanced.chapters[lesson.chapterId - 1].some(item => progress[item.id]?.completed);
    const closeIntro = () => setReadTopics(previous => [...previous, lesson.chapterId]);
    const touchKeys = !wideViewport;
    const stacked = touchKeys || (bufferLayout ? bufferLayout === 'stacked' : !wideViewport);
    const chapterEnd = chapterChallenges.includes(lesson);
    const finale = lesson === tutorialFinale;
    const [finish, setFinish] = useState<{ session: number; open: boolean }>();
    const celebrating = finale && attempt.cleared && attempt.firstClear && finish?.session !== state.session;
    const finishOpen = celebrating || (finish?.session === state.session && finish.open);
    const latestDaily = dailyLessons.filter(item => item.date <= today).at(-1);
    const closeFinish = () => setFinish({ session: state.session, open: false });
    const point = lesson.checkpoints[Math.min(attempt.checkpoint, lesson.checkpoints.length - 1)];
    const targetText = point.text ?? lesson.initialState.text;
    const next = nextStage(state);
    const [seen, setSeen] = useState<number[]>(() => {
        try { return readSeenChapters(learningStorage()); } catch { return []; }
    });
    const preview = chapterPreview(course, lesson, progress, seen);
    const nextChapter = nextChapterId(course, lesson, next === undefined ? undefined : lessons[next]);
    const startChapter = () => {
        const updated = [...seen, lesson.chapterId];
        setSeen(updated);
        try { learningStorage().setItem(CHAPTERS_KEY, JSON.stringify(updated)); } catch { /* Session only. */ }
        soundEngine.play('navigate');
    };
    const cue = guideCue(lesson, attempt);
    const courseComplete = attempt.cleared && (attempt.firstClear || state.index === lessons.length - 1)
        && lessons.every(item => progress[item.id]?.completed);

    useEffect(() => {
        const nav = window.matchMedia(wideNavigation);
        const syncNav = () => {
            setSidebar(nav.matches);
            setNavigationOpen(nav.matches);
        };
        nav.addEventListener('change', syncNav);
        return () => nav.removeEventListener('change', syncNav);
    }, []);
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
        if (attempt.cleared) soundEngine.play(recordGain(lesson, attempt) ? 'newRecord' : 'levelClear');
        else if (attempt.checkpoint > before.attempt.checkpoint) soundEngine.play('checkpoint');
        else if (attempt.keystrokes > before.attempt.keystrokes) soundEngine.play('key');
    }, [state.session, attempt, blocked, lesson]);

    const navigate = useCallback((index: number) => {
        if (!sidebar) setNavigationOpen(false);
        if (index === state.index) return;
        soundEngine.play(attempt.cleared && index === next ? 'nextStage' : 'navigate');
        dispatch({ type: 'select', index });
    }, [dispatch, state.index, attempt.cleared, next, sidebar]);

    const switchCourse = (target: CourseId) => {
        if (target === course) return;
        soundEngine.play('navigate');
        dispatch({ type: 'switchCourse', course: target });
    };

    const retry = useCallback(() => {
        soundEngine.play('retry');
        dispatch({ type: 'reset' });
    }, [dispatch]);

    const hintVisible = state.hintFor === cue;
    useLayoutEffect(() => {
        if (blocked || finishOpen || introduce || dictionary || preview || (!sidebar && navigationOpen)) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.altKey || event.metaKey || event.shiftKey) return;
            const target = event.target instanceof Element ? event.target : null;
            if (target?.closest('dialog, input, select, textarea')) return;
            const requestHint = event.ctrlKey && event.key === '/' && !attempt.cleared;
            const advance = !event.ctrlKey && attempt.cleared && next !== undefined && !target?.closest('button, a[href], summary');
            if (!requestHint && !(event.key === 'Enter' && (event.ctrlKey || advance))) return;
            event.preventDefault();
            event.stopPropagation();
            if (event.repeat) return;
            if (requestHint) {
                const hide = hintVisible && attempt.hint === 3;
                soundEngine.play(hide ? 'toggle' : 'hint');
                dispatch({ type: hide ? 'hideHint' : 'hint' });
            } else if (event.ctrlKey) retry();
            else if (next !== undefined) navigate(next);
        };
        window.addEventListener('keydown', onKeyDown, true);
        return () => window.removeEventListener('keydown', onKeyDown, true);
    }, [attempt.cleared, attempt.hint, hintVisible, blocked, finishOpen, introduce, dictionary, preview, dispatch, retry, navigate, next, sidebar, navigationOpen]);

    return <div className="dojo-shell dojo-layout" data-touch-keys={touchKeys} data-multiline={lesson.initialState.text.includes('\n') || targetText.includes('\n')} data-navigation-open={navigationOpen}>
        <header className="dojo-stage-header">
            {!sidebar && <button type="button" className="dojo-button dojo-stage-open" aria-label="ステージ一覧"
                aria-haspopup="dialog" onClick={() => { soundEngine.play('toggle'); setNavigationOpen(true); }}>
                <PanelLeftOpen size={18} />
            </button>}
            <div className="dojo-stage-name">
                <p className="dojo-stage-context">
                    <StageMarker course={course} lesson={lesson} />
                    <span>{isPractice ? courseTitle : tutorialLevel(lesson.chapterId)} · {day ? dailyStars(day) || '日本時間 0時更新' : isPractice ? lesson.chapter : `第${lesson.chapterId}章 ${lesson.chapter}`}</span>
                    {chapterEnd && <span className="dojo-stage-type">章末チャレンジ</span>}
                    {lesson.discovery && <span className="dojo-stage-type">練習問題</span>}
                    {!isPractice && lesson.kind === 'golf' && <span className="dojo-stage-type">Golf（任意）</span>}
                </p>
                <h1 title={lesson.title}>{lesson.title}</h1>
            </div>
            <button type="button" className="dojo-button dojo-book" aria-label="コマンド辞書" onClick={() => { soundEngine.play('hint'); setDictionary(true); }}>
                {wideViewport ? 'コマンド辞書' : <BookOpen size={18} />}
            </button>
            {!wideViewport && tools}
        </header>
        <StageNavigation onRead={id => setReadTopics(previous => [...previous, id])} today={today} onDaily={date => {
            if (!sidebar) setNavigationOpen(false);
            if (date !== day) dispatch({ type: 'daily', date, today });
        }} sidebar={sidebar} course={course} current={lesson} progress={progress} expanded={navigationOpen} onToggle={() => { soundEngine.play('toggle'); setNavigationOpen(value => !value); }} onSelect={navigate} onSwitchCourse={switchCourse} />
        <main className="dojo-workspace">
            <div className="dojo-task-bar">
                <p><VimInstruction text={point.label} />{lesson.checkpoints.length > 1 && <span className="dojo-checkpoints dojo-mono">{Math.min(attempt.checkpoint + 1, lesson.checkpoints.length)}/{lesson.checkpoints.length}</span>}</p>
                <button type="button" className={touchKeys && cue === 'missing' ? 'dojo-button dojo-retry dojo-button-primary' : 'dojo-button dojo-retry'} data-cleared={attempt.cleared}
                    title={touchKeys ? undefined : 'やり直す（Ctrl + Enter）'} aria-keyshortcuts="Control+Enter" onClick={retry}>
                    <RotateCcw size={14} aria-hidden="true" />{attempt.cleared ? '再挑戦' : 'やり直す'}
                </button>
            </div>

            <section aria-label="レッスン案内">
                <LessonGuide touchKeys={touchKeys} key={`${state.session}-${cue}-${attempt.checkpoint}`} lesson={lesson} point={point} attempt={attempt} cue={cue}
                    dailyDate={day} bestKeys={progress[lesson.id]?.bestKeys} bestScore={progress[lesson.id]?.best} beginner={!isPractice && lesson.order <= 10}
                    completion={!day && courseComplete ? '全問クリア' : finale ? '本編修了' :
                        chapterEnd ? `第${lesson.chapterId}章クリア！` : undefined}
                    startsGolf={finale}
                    nextChapter={nextChapter}
                    hintVisible={hintVisible} onHideHint={() => dispatch({ type: 'hideHint' })}
                    onHint={() => dispatch({ type: 'hint' })} onRetry={retry}
                    onNextLevel={next === undefined ? undefined : () => navigate(next)}
                    onOpenPractice={!isPractice && lesson.order === lessons.length ? () => switchCourse('practice') : undefined}
                    onFinish={finale ? () => setFinish({ session: state.session, open: true }) : undefined} />
            </section>

            <BufferPair stacked={stacked} goal={<GoalBuffer text={targetText} point={point} />}>
                <section aria-labelledby="editor-buffer-title" className="dojo-pane dojo-editor-pane">
                    <header className="dojo-pane-heading dojo-editor-heading">
                        <h2 id="editor-buffer-title"><span className="dojo-active-dot" aria-hidden="true" />エディタ</h2>
                        <div className="dojo-layout-switch" role="group" aria-label="目標とエディタの配置">
                            {(['split', 'stacked'] as const).map(layout => {
                                const vertical = layout === 'stacked';
                                const label = vertical ? '縦に並べる' : '横に並べる';
                                const Icon = vertical ? Rows2 : Columns2;
                                return <button key={layout} type="button" title={label} aria-label={label} aria-controls="lesson-buffers"
                                    aria-pressed={stacked === vertical} onMouseDown={event => event.preventDefault()}
                                    onClick={() => {
                                        if (stacked === vertical) return;
                                        soundEngine.play('toggle');
                                        setBufferLayout(layout);
                                    }}>
                                    <Icon size={16} aria-hidden="true" />
                                </button>;
                            })}
                        </div>
                    </header>
                    <div id="lesson-editor-buffer" className="dojo-editor-buffer">
                        <LessonEditor touchKeys={touchKeys} key={state.session} lesson={lesson} language={lesson.language} disabled={blocked || introduce || dictionary || !!preview || attempt.cleared}
                            keystrokes={touchKeys || isPractice || lesson.order > 10 ? attempt.keystrokes : undefined} onObserve={event => dispatch({ type: 'observe', event })} />
                    </div>
                </section>
            </BufferPair>

            {!attempt.cleared && <div className="dojo-shortcuts" role="group" aria-label="ショートカット">
                <span><kbd>Ctrl + /</kbd> ヒント</span>
                <span><kbd>Ctrl + Enter</kbd> やり直す</span>
            </div>}

            {attempt.externalInput && !attempt.cleared && <p className="dojo-note">貼り付け・IME入力を使用したため、この挑戦はベスト記録の対象外です。</p>}
            {!saved && <p className="dojo-coaching" role="status">進捗を保存できません。再読み込みで記録が失われる可能性があります。</p>}
        </main>
        {!blocked && finishOpen && next !== undefined && <TutorialFinish showCelebration={celebrating} onClose={closeFinish}
            onGolf={() => navigate(next)} onPractice={() => switchCourse('practice')} onAdvanced={() => switchCourse('advanced')}
            onDaily={latestDaily ? () => dispatch({ type: 'daily', date: latestDaily.date, today }) : undefined} />}
        {!blocked && introduce && (sidebar || !navigationOpen) && <TechniqueIntro lesson={lesson} onClose={closeIntro} onStart={closeIntro} />}
        {!blocked && preview && <ChapterIntro lesson={lesson} preview={preview} onStart={startChapter} />}
        {dictionary && <CheatSheetModal startAdvanced={course === 'advanced'} onClose={() => setDictionary(false)} />}
    </div>;
}

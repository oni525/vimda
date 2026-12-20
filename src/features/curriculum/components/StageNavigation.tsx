import { topicName } from '../techniques';
import { TechniqueIntro } from './TechniqueIntro';
import { dailyLessons } from '../daily';
import { useLayoutEffect, useRef, useState } from 'react';
import { BookOpen, Check, ChevronRight, LockKeyhole, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { isUnlocked, type Progress } from '../engine';
import { chapterChallenges, courses, tutorialLevel, type CourseId } from '../lessons';
import type { Lesson } from '../types';
import { StageMarker } from './StageMarker';

interface Props {
    today: string;
    onDaily: (date: string) => void;
    onRead: (chapter: number) => void;
    sidebar: boolean;
    course: CourseId;
    current: Lesson;
    progress: Progress;
    expanded: boolean;
    onToggle: () => void;
    onSelect: (index: number) => void;
    onSwitchCourse: (course: CourseId) => void;
}

const levels = ['初級編', '中級編'] as const;

export function StageNavigation({ today, onDaily, onRead, sidebar, course, current, progress, expanded, onToggle, onSelect, onSwitchCourse }: Props) {
    const { lessons, chapters } = courses[course];
    const published = dailyLessons.filter(item => item.date <= today);
    const latest = published.at(-1);
    const [tab, setTab] = useState<{ level: string; origin: Lesson }>();
    if (tab && tab.origin !== current) {
        // A tab chosen from a different course survives the switch, then follows the active lesson.
        setTab(course === 'tutorial' && !courses.tutorial.lessons.includes(tab.origin)
            ? { ...tab, origin: current } : undefined);
    }
    const level = course === 'tutorial' ? tab?.level ?? tutorialLevel(current.chapterId) : null;
    const groups = chapters.filter(group => !level || tutorialLevel(group[0].chapterId) === level);
    const visible = course === 'daily' ? published : groups.flat();
    const completed = visible.filter(lesson => progress[lesson.id]?.completed).length;
    const list = useRef<HTMLDivElement>(null);
    const active = useRef<HTMLButtonElement>(null);
    useLayoutEffect(() => {
        const container = list.current;
        const button = active.current;
        if (!expanded || !container || !button) return;
        // Keep the active row visible without scrolling the page or moving the editor.
        const reveal = () => {
            const bounds = container.getBoundingClientRect();
            const row = button.getBoundingClientRect();
            if (!row.height || !bounds.height) return;
            if (row.top < bounds.top) container.scrollTop -= bounds.top - row.top;
            else if (row.bottom > bounds.bottom) container.scrollTop += row.bottom - bounds.bottom;
        };
        reveal();
        const observer = new ResizeObserver(reveal);
        observer.observe(container);
        return () => observer.disconnect();
    }, [current, expanded]);

    const [intro, setIntro] = useState<Lesson>();
    const select = (lesson: Lesson) => {
        if (course === 'daily') return onDaily(dailyLessons[lesson.order - 1].date);
        onSelect(lessons.findIndex(item => item.id === lesson.id));
    };
    const renderStages = (stages: Lesson[]) => <ul>
        {stages.map(lesson => {
            const unlocked = isUnlocked(lesson, progress);
            const done = progress[lesson.id]?.completed;
            const challenge = chapterChallenges.includes(lesson);
            return <li key={lesson.id}>
                <button type="button" ref={lesson === current ? active : undefined} aria-current={lesson === current ? 'step' : undefined}
                    title={challenge ? lesson.title : undefined}
                    disabled={!unlocked} onClick={() => select(lesson)}>
                    <StageMarker course={course} lesson={lesson} />
                    <span>
                        {challenge ? <span className="dojo-stage-type">章末チャレンジ<span className="sr-only"> {lesson.title}</span></span> : <>
                            {lesson.discovery && <span className="sr-only">練習問題 </span>}
                            {lesson.title}{course === 'tutorial' && lesson.kind === 'golf' && '（任意）'}
                        </>}
                        {progress[lesson.id]?.reviewAdded && <span className="dojo-review-added">復習に追加</span>}
                    </span>
                    {done && <span className="dojo-stage-done"><Check size={14} aria-hidden="true" /><span className="sr-only">クリア済み</span></span>}
                    {!unlocked && <span><LockKeyhole size={13} aria-hidden="true" /><span className="sr-only">未解放</span></span>}
                </button>
            </li>;
        })}
    </ul>;

    const dialog = useRef<HTMLDialogElement>(null);
    useLayoutEffect(() => {
        const panel = dialog.current;
        if (!panel || !expanded) return;
        panel.showModal();
        return () => panel.close();
    }, [expanded, sidebar]);

    const navigation = <nav aria-label="ステージ一覧" className="dojo-navigation" data-expanded={expanded}>
        <header className="dojo-navigation-header">
            <h2><button type="button" className="dojo-button dojo-button-quiet dojo-navigation-toggle" aria-label="ステージ一覧"
                title="ステージ一覧" aria-controls="stage-chapters" aria-expanded={expanded} onClick={onToggle}>
                {expanded ? <PanelLeftClose size={16} aria-hidden="true" /> : <PanelLeftOpen size={16} aria-hidden="true" />}
                <span className="dojo-navigation-label">ステージ一覧</span>
            </button></h2>
            <span className="dojo-navigation-count dojo-mono" aria-label={`${level ?? courses[course].title} ${completed} / ${visible.length} ステージクリア`}>{completed}/{visible.length}</span>
        </header>
        <div id="stage-chapters" className="dojo-navigation-fold" ref={list} inert={!expanded}>
            <h3 className="dojo-level-heading" id="tutorial-levels">チュートリアル</h3>
            <div className="dojo-course-selector dojo-level-selector" role="group" aria-labelledby="tutorial-levels">
                {levels.map(name => <button key={name} type="button" className="dojo-button" aria-pressed={level === name}
                    onClick={() => {
                        if (course !== 'tutorial') onSwitchCourse('tutorial');
                        setTab({ level: name, origin: current });
                    }}>{name}</button>)}
                <button className="dojo-button" type="button" aria-pressed={course === 'advanced'}
                    onClick={() => onSwitchCourse('advanced')}>上級編</button>
            </div>
            <div className="dojo-course-selector dojo-play-selector" role="group" aria-label="挑戦する">
                <button className="dojo-button" type="button" aria-pressed={course === 'practice'}
                    onClick={() => onSwitchCourse('practice')}>チャレンジ</button>
                {latest && <button className="dojo-button" type="button" aria-pressed={course === 'daily'}
                    onClick={() => onDaily(latest.date)}>デイリー</button>}
            </div>
            {course === 'daily' && renderStages([...published].reverse())}
            {course !== 'daily' && groups.map(chapter => {
                const { chapterId, chapter: title } = chapter[0];
                return <details key={course + chapterId} open={chapterId === current.chapterId || (chapter === groups[0] && level !== null && level !== tutorialLevel(current.chapterId))}>
                    <summary>
                        <ChevronRight size={14} aria-hidden="true" />
                        {course === 'tutorial' && <span className="dojo-chapter-number dojo-mono">{String(chapterId).padStart(2, '0')}</span>}
                        <span>{title}</span>
                        {course !== 'tutorial' && <span className="dojo-navigation-count dojo-mono" style={{ marginLeft: 'auto' }}>
                            {chapter.filter(item => progress[item.id]?.completed).length}/{chapter.length}
                        </span>}
                    </summary>
                    {course === 'advanced' && <button type="button" className="dojo-button dojo-record-open" aria-haspopup="dialog"
                        onClick={() => setIntro(chapter[0])}><BookOpen size={16} />{topicName(chapterId)}とは？</button>}
                    {renderStages(chapter)}
                </details>;
            })}
        </div>
    </nav>;
    return <>
        {sidebar ? navigation : <dialog className="dojo-stage-overlay" ref={dialog} aria-label="ステージ一覧"
            onCancel={event => { event.preventDefault(); onToggle(); }}
            onClick={event => { if (event.target === event.currentTarget) onToggle(); }}>
            {navigation}
        </dialog>}
        {intro && <TechniqueIntro lesson={intro} onClose={() => setIntro(undefined)} onStart={() => {
            onRead(intro.chapterId);
            setIntro(undefined);
            onSelect(lessons.findIndex(item => item.id === intro.id));
        }} />}
    </>;
}

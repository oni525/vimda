import { dailyLabel, dailyLessons } from '../daily';
import { useLayoutEffect, useRef, useState } from 'react';
import { Check, ChevronRight, LockKeyhole, X } from 'lucide-react';
import { isUnlocked, type Progress } from '../engine';
import { combineUsage, taught } from '../learning';
import { commandLabels } from '../dictionary';
import { courses, stageNumber, tutorialLevel, type CourseId } from '../lessons';
import { splitKeystrokes } from '../keystrokes';
import type { Lesson } from '../types';

interface Props {
    today: string;
    progress: Progress;
    onClose: () => void;
    onPlay: (course: CourseId, index: number) => void;
}

const ids = ['tutorial', 'advanced', 'practice'] as const;
const sections = [
    ...(['初級編', '中級編'] as const).map(title => ({
        id: 'tutorial' as const, title,
        groups: courses.tutorial.chapters.filter(group => tutorialLevel(group[0].chapterId) === title)
            .map(group => group.filter(lesson => lesson.kind !== 'golf')),
    })),
    { id: 'advanced', title: '上級編', groups: courses.advanced.chapters },
    { id: 'tutorial', title: 'Golf', groups: [courses.tutorial.lessons.filter(lesson => lesson.kind === 'golf')] },
    { id: 'practice', title: 'チャレンジ', groups: courses.practice.chapters },
] as const;
const tabs = ['進み具合', '復習', 'コマンド', 'デイリー'] as const;

export function LearningRecord({ today, progress, onClose, onPlay }: Props) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [tab, setTab] = useState<typeof tabs[number]>('進み具合');
    useLayoutEffect(() => {
        const box = dialog.current!;
        box.showModal();
        return () => box.close();
    }, []);
    const completed = (group: Lesson[]) => group.filter(item => progress[item.id]?.completed).length;
    const usage = combineUsage(Object.values(progress).map(item => item.usage));
    const list = ids.flatMap(course => courses[course].lessons.map(lesson => ({ course, lesson })));
    const hints = list.filter(({ lesson }) => progress[lesson.id]?.hintsUsed);
    const longer = list.filter(({ lesson }) => (progress[lesson.id]?.best ?? 0) > splitKeystrokes(lesson.referenceSolutions[0]).length);
    const row = (course: CourseId, lesson: Lesson) => {
        const record = progress[lesson.id];
        const locked = !isUnlocked(lesson, progress);
        return <button type="button" className="record-entry" key={lesson.id} disabled={locked}
            onClick={() => onPlay(course, courses[course].lessons.findIndex(item => item.id === lesson.id))}>
            <span className="dojo-mono">{stageNumber(course, lesson)}</span>
            <span>{lesson.title}</span>
            {record?.best !== undefined && <span>{record.best} 打鍵</span>}
            {locked ? <LockKeyhole size={14} aria-label="未解放" /> : record?.completed ?
                <Check size={16} aria-label="クリア済み" /> : <ChevronRight size={16} />}
        </button>;
    };
    return <dialog ref={dialog} className="dojo-dialog dojo-record" aria-labelledby="record-title"
        onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
        <header className="dojo-dialog-header">
            <h2 id="record-title">学習記録</h2>
            <button type="button" className="dojo-button dojo-button-quiet" onClick={onClose}><X size={16}/>閉じる</button>
        </header>
        <div className="dojo-dialog-content">
            <div className="dojo-layout-options" role="group" aria-label="記録の種類">
                {tabs.map(name => <button type="button" key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>
                    {name}{name === '復習' && (hints.length + longer.length) > 0 && ' ・' + new Set([...hints, ...longer]).size}
                </button>)}
            </div>
            {tab === '進み具合' && sections.map(({ id, title, groups }) => {
                const lessons = groups.flat();
                return <section key={title}>
                    <h3>{title}<span>{completed(lessons)} / {lessons.length} 問</span></h3>
                    {groups.map(group => {
                        const first = group[0];
                        const done = completed(group);
                        return <details key={first.id}>
                            <summary>
                                <ChevronRight size={15} />
                                <span>{title === 'Golf' ? '追加問題' : <>
                                    {id === 'tutorial' && <small>{first.chapterId}</small>}{first.chapter}
                                </>}</span>
                                <span className="record-bar"><i style={{ width: 100 * done / group.length + '%' }} /></span>
                                <span className="dojo-mono">{done}/{group.length}</span>
                            </summary>
                            {group.map(lesson => row(id, lesson))}
                        </details>;
                    })}
                </section>;
            })}
            {tab === 'デイリー' && <section>
                <h3>デイリーチャレンジ<span>{completed(dailyLessons)} / {dailyLessons.length} 問</span></h3>
                <div className="dojo-week">
                    {dailyLessons.map((lesson, index) => <button key={lesson.id} type="button" disabled={lesson.date > today}
                        style={{ gridColumnStart: new Date(lesson.date).getUTCDay() || 7 }}
                        aria-current={lesson.date === today ? 'date' : undefined} aria-label={dailyLabel(lesson.date) + (progress[lesson.id]?.completed ? ' クリア済み' : '')}
                        onClick={() => onPlay('daily', index)}>
                        <small>{'日月火水木金土'[new Date(lesson.date).getUTCDay()]}</small>
                        <strong>{lesson.date.slice(-2)}</strong>
                        {progress[lesson.id]?.completed ? <Check size={14} /> : lesson.date > today ? <LockKeyhole size={11} /> : '·'}
                    </button>)}
                </div>
                {dailyLessons.map(lesson => lesson.date <= today ? row('daily', lesson) :
                    <p className="record-future" key={lesson.id}>{dailyLabel(lesson.date)} 公開予定</p>)}
            </section>}
            {tab === '復習' && <>
                <section><h3>前回ヒントを使った問題<span>{hints.length} 問</span></h3>
                    {hints.map(({ course, lesson }) => row(course, lesson))}
                    {!hints.length && <p>前回のクリアでヒントを使った問題はありません。</p>}
                </section>
                <section><h3>参考解答より打鍵が多い問題<span>{longer.length} 問</span></h3>
                    {longer.map(({ course, lesson }) => row(course, lesson))}
                    {!longer.length && <p>該当する問題はありません。</p>}
                </section>
            </>}
            {tab === 'コマンド' && <section>
                <p>クリアした回の操作を集計します。正規表現での検索も / に含みます。</p>
                {['初級編', '中級編', '上級編'].map(level => <div key={level}>
                    <h4 className="record-level">{level}</h4>
                    <div className="record-command"><span>操作</span><span>使用回数</span><span>最終使用日</span></div>
                    {taught.filter(item => item.level === level).map(({ key, lesson, course, index }) => {
                        const item = usage[key];
                        return <button type="button" className="record-command" key={key} disabled={!isUnlocked(lesson, progress)}
                            title={lesson.title} onClick={() => onPlay(course, index)}>
                            <kbd>{commandLabels[key] ?? key}</kbd><span>{item ? item.count + ' 回' : '—'}</span>
                            <span>{item ? new Date(item.last).toLocaleDateString('ja-JP') : '—'}</span>
                        </button>;
                    })}
                </div>)}
            </section>}
        </div>
    </dialog>;
}

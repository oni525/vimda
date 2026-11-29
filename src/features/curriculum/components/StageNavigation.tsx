import { Check, ChevronRight, LockKeyhole, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { isUnlocked, type Progress } from '../engine';
import { courses, stageNumber, type CourseId } from '../lessons';
import type { Lesson } from '../types';

interface Props {
    course: CourseId;
    current: Lesson;
    progress: Progress;
    expanded: boolean;
    onToggle: () => void;
    onSelect: (index: number) => void;
    onSwitchCourse: (course: CourseId) => void;
}

const courseIds = ['tutorial', 'practice'] as const;

export function StageNavigation({ course, current, progress, expanded, onToggle, onSelect, onSwitchCourse }: Props) {
    const { lessons, chapters } = courses[course];
    const completed = lessons.filter(lesson => progress[lesson.id]?.completed).length;
    const renderStages = (stages: Lesson[]) => <ul>
        {stages.map(lesson => {
            const unlocked = isUnlocked(lesson, progress);
            const done = progress[lesson.id]?.completed;
            return <li key={lesson.id}>
                <button type="button" aria-current={lesson.id === current.id ? 'step' : undefined}
                    disabled={!unlocked} onClick={() => onSelect(lessons.indexOf(lesson))}>
                    <span className="dojo-mono">{stageNumber(course, lesson)}</span>
                    <span>{lesson.title}{course === 'tutorial' && lesson.kind === 'golf' && '（任意）'}</span>
                    {done && <span className="dojo-stage-done"><Check size={14} aria-hidden="true" /><span className="sr-only">クリア済み</span></span>}
                    {!unlocked && <span><LockKeyhole size={13} aria-hidden="true" /><span className="sr-only">未解放</span></span>}
                </button>
            </li>;
        })}
    </ul>;

    return <nav aria-label="ステージ一覧" className="dojo-navigation" data-expanded={expanded}>
        <header className="dojo-navigation-header">
            <h2><button type="button" className="dojo-button dojo-button-quiet dojo-navigation-toggle" aria-label="ステージ一覧"
                title="ステージ一覧" aria-controls="stage-chapters" aria-expanded={expanded} onClick={onToggle}>
                {expanded ? <PanelLeftClose size={16} aria-hidden="true" /> : <PanelLeftOpen size={16} aria-hidden="true" />}
                <span className="dojo-navigation-label">ステージ一覧</span>
            </button></h2>
            <span className="dojo-navigation-count dojo-mono" aria-label={`${courses[course].title} ${completed} / ${lessons.length} ステージクリア`}>{completed}/{lessons.length}</span>
        </header>
        <div id="stage-chapters" className="dojo-navigation-fold" inert={!expanded}>
            <div className="dojo-course-selector" role="group" aria-label="コースを選ぶ">
                {courseIds.map(id => <button key={id} type="button" className="dojo-button" aria-pressed={id === course}
                    onClick={() => onSwitchCourse(id)}>{courses[id].title}</button>)}
            </div>
            {course === 'practice' ? renderStages(lessons) : chapters.map(chapter => {
                const { chapterId, chapter: title } = chapter[0];
                return <details key={chapterId} open={chapterId === current.chapterId}>
                    <summary>
                        <ChevronRight size={14} aria-hidden="true" />
                        <span className="dojo-chapter-number dojo-mono">{String(chapterId).padStart(2, '0')}</span>
                        <span>{title}</span>
                    </summary>
                    {renderStages(chapter)}
                </details>;
            })}
        </div>
    </nav>;
}

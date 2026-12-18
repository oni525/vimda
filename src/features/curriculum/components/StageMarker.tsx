import { Flag, Sparkles } from 'lucide-react';
import { chapterChallenges, stageNumber, type CourseId } from '../lessons';
import type { Lesson } from '../types';

export function StageMarker({ course, lesson }: { course: CourseId; lesson: Lesson }) {
    if (chapterChallenges.includes(lesson)) {
        return <span className="dojo-stage-marker dojo-stage-type"><Flag size={14} aria-hidden="true" /></span>;
    }
    const number = stageNumber(course, lesson);
    return <span className="dojo-stage-marker dojo-mono">
        {lesson.discovery ? <>
            <Sparkles className="dojo-combination-icon" size={12} aria-hidden="true" />
            <span className="sr-only">L</span>{number.slice(1)}
        </> : number}
    </span>;
}

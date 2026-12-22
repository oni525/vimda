import { useLayoutEffect, useRef, useState } from 'react';
import { chapters } from '../lessons';
import type { Lesson } from '../types';
import { soundEngine } from '../../../shared/audio/sound';
import { previews } from '../chapterGuide';
import { ChapterDiagram } from './ChapterDiagram';

interface Props {
    lesson: Lesson;
    preview: typeof previews[number];
    onStart: () => void;
}

export function ChapterIntro({ lesson, preview, onStart }: Props) {
    const ref = useRef<HTMLDialogElement>(null);
    const [showRecap, setShowRecap] = useState(Boolean(preview.recap));
    const chapterId = showRecap ? lesson.chapterId - 1 : lesson.chapterId;
    const chapter = chapters[chapterId - 1][0];
    const showModes = !showRecap && (chapterId === 1 || chapterId === 6);
    const advance = () => {
        if (!showRecap) return onStart();
        soundEngine.play('navigate');
        setShowRecap(false);
    };

    useLayoutEffect(() => {
        const dialog = ref.current!;
        dialog.showModal();
        return () => dialog.close();
    }, [chapterId]);

    const keys = <div className="dojo-chapter-example">
        {previews[chapterId].keys.map((key, index) => <span key={key}>
            {chapterId === 11 ? key : <kbd>{key}</kbd>}
            {chapterId === 2 && <span>{'←↓↑→'[index]}</span>}
        </span>)}
    </div>;
    return <dialog key={chapterId} ref={ref} className="dojo-dialog dojo-chapter-intro" aria-labelledby="chapter-number chapter-title"
        aria-describedby={showModes ? 'chapter-message mode-description' : 'chapter-message'} onCancel={event => { event.preventDefault(); advance(); }}
        onKeyDown={event => { if (event.key === 'Enter' && (event.repeat || event.ctrlKey || event.nativeEvent.isComposing)) event.preventDefault(); }}>
        <p id="chapter-number" className="dojo-mono">第{chapterId}章{showRecap && ' クリア！'}</p>
        <h2 id="chapter-title">{chapter.chapter}</h2>
        {showRecap ? keys : <ChapterDiagram chapterId={chapterId}>{keys}</ChapterDiagram>}
        <div id="chapter-message">
            <img src={import.meta.env.BASE_URL + 'guide-dog.png'} className="dojo-guide-dog" alt="" width="48" height="48" />
            <p>{showRecap ? `第${chapterId}章では、${preview.recap}` : preview.message}</p>
        </div>
        <button type="button" className="dojo-button dojo-button-primary" onClick={advance} aria-keyshortcuts="Enter">
            {showRecap ? '次へ' : `第${chapterId}章を始める`}<kbd aria-hidden="true">Enter</kbd>
        </button>
    </dialog>;
}

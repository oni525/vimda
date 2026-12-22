import { dailyLabel } from '../curriculum/daily';
import type { RecordEntry } from '../curriculum/engine';
import { CalendarDays, ChevronRight, ExternalLink, Play } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface Props {
    blocked: boolean;
    daily?: { date: string; past: boolean; record?: RecordEntry; open: () => void };
    resume?: string;
    onStart: () => void;
}

const portfolio = import.meta.env.VITE_PORTFOLIO_URL ?? 'https://oni525.github.io/';

export function TitleScreen({ daily, blocked, resume, onStart }: Props) {
    const start = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        if (blocked) return;
        const handle = (e: KeyboardEvent) => {
            if (e.key !== 'Enter' || e.repeat || e.defaultPrevented || e.isComposing || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
            if (e.target instanceof Element && e.target.closest('button, a, dialog')) return;
            e.preventDefault();
            start.current?.click();
        };
        window.addEventListener('keydown', handle);
        return () => window.removeEventListener('keydown', handle);
    }, [blocked]);

    return <main className="dojo-title">
        <div className="dojo-title-content">
            <h1 className="dojo-key-visual">
                <img src={import.meta.env.BASE_URL + 'vimda-key-visual.png'} alt="Vim打" width="1920" height="1080" />
                <img className="dojo-title-dog" src={import.meta.env.BASE_URL + 'guide-dog.png'} alt="" width="72" height="72" />
            </h1>
            <p className="dojo-tagline">編集パズルで、Vimを覚えよう！</p>
            <div className="dojo-menu">
                <button type="button" ref={start} className="dojo-button dojo-button-primary dojo-start"
                    onClick={onStart} aria-keyshortcuts="Enter">
                    <Play size={17} fill="currentColor" aria-hidden="true" />
                    {resume ? 'つづきから' : 'ゲームスタート'}<kbd>Enter</kbd>
                </button>
                {resume && <p className="dojo-resume">{resume}</p>}
                {daily && <button type="button" className="dojo-daily-start" onClick={daily.open}>
                    <CalendarDays size={22} aria-hidden="true" />
                    <span><strong>デイリーチャレンジ</strong>
                        <small>{dailyLabel(daily.date)} · {daily.past && '過去問 · '}
                            {daily.record?.best !== undefined ? `自己ベスト ${daily.record.best} 打鍵` : daily.record?.completed ? 'クリア済み' : '未クリア'}</small>
                    </span>
                    <ChevronRight size={18} />
                </button>}
            </div>
        </div>
        <footer>
            <a href="https://github.com/oni525" target="_blank" rel="noopener noreferrer">GitHub <ExternalLink size={13} /></a>
            {portfolio && <a href={portfolio} target="_blank" rel="noopener noreferrer">Portfolio <ExternalLink size={13} /></a>}
        </footer>
    </main>;
}

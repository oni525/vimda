import { useLayoutEffect, useRef, useState } from 'react';
import { CalendarDays, Flag, GraduationCap, Trophy, X } from 'lucide-react';
import './TutorialFinish.css';

interface Props {
    onClose: () => void;
    onGolf: () => void;
    onPractice: () => void;
    onAdvanced: () => void;
    onDaily?: () => void;
    showCelebration: boolean;
}

export function TutorialFinish({ onClose, onGolf, onPractice, onAdvanced, onDaily, showCelebration }: Props) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [celebrate, setCelebrate] = useState(showCelebration);
    useLayoutEffect(() => {
        const box = dialog.current!;
        box.showModal();
        return () => box.close();
    }, []);
    const choices = [
        { icon: Trophy, title: 'チャレンジ', text: '覚えた操作で、何打鍵まで縮められますか？', play: onPractice },
        { icon: CalendarDays, title: 'デイリーチャレンジ', text: '日替わりの一問。結果をシェアできます！', play: onDaily },
        { icon: Flag, title: 'Golf 2問', text: '最初のデモに出てきた問題に挑戦！', play: onGolf },
        { icon: GraduationCap, title: '上級編（任意）', text: 'マクロや一括置換など、気になる技から練習できます。', play: onAdvanced },
    ];
    return <dialog ref={dialog} className="dojo-dialog dojo-finish" aria-labelledby="finish-title" onCancel={onClose}>
        <button type="button" className="dojo-button dojo-button-quiet finish-close" aria-label="結果に戻る" onClick={onClose}><X size={18}/></button>
        <img src={import.meta.env.BASE_URL + 'guide-dog.png'} alt="" draggable={false} width="64" height="64"/>
        {celebrate ? <>
            <p className="dojo-mono">第11章 クリア！</p>
            <h2 id="finish-title">初級編・中級編 修了！</h2>
            <p>最初は cat の前に文字を入れるところからでしたね。<br/>最後は設定ファイルまで直せました！</p>
            <button type="button" className="dojo-button dojo-button-primary" autoFocus onClick={() => setCelebrate(false)}>これからの遊び方</button>
        </> : <>
            <h2 id="finish-title">これからの遊び方</h2>
            <p>ステージ一覧から、いつでも選べます！</p>
            <div className="finish-choices">
                {choices.map(({ icon: Icon, title, text, play }) => play && <button key={title} type="button" onClick={play}>
                    <Icon size={19} aria-hidden="true"/><span><strong>{title}</strong>{text}</span>
                </button>)}
            </div>
        </>}
    </dialog>;
}

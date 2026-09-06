import { type FC, useEffect, useRef } from 'react';
import { X, Command, Move, Edit3, Clipboard } from 'lucide-react';

interface CheatSheetModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const CheatSheetModal: FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    useEffect(() => {
        if (isOpen) dialogRef.current?.showModal();
    }, [isOpen]);

    if (!isOpen) return null;

    const commandSections = [
        {
            title: "カーソル移動 (Movement)",
            icon: <Move className="text-[#61afef] mb-2" size={24} />,
            commands: [
                { key: "h", desc: "左に移動" },
                { key: "j", desc: "下に移動" },
                { key: "k", desc: "上に移動" },
                { key: "l", desc: "右に移動" },
                { key: "w", desc: "次の単語の先頭へ" },
                { key: "b", desc: "前の単語の先頭へ" },
                { key: "e", desc: "単語の末尾へ" },
                { key: "0", desc: "行の先頭へ" },
                { key: "^", desc: "行の最初の空白でない文字へ" },
                { key: "$", desc: "行の末尾へ" },
                { key: "gg", desc: "ファイルの先頭へ" },
                { key: "G", desc: "ファイルの末尾へ" },
                { key: "2j", desc: "回数を付けて2行下へ" },
                { key: "f{文字}", desc: "行内の指定文字へ。;で次へ" },
                { key: "t{文字}", desc: "行内の指定文字の手前へ" },
                { key: "/語句 → Enter", desc: "語句を検索。nで次、Nで反対へ" },
            ]
        },
        {
            title: "編集・削除 (Editing)",
            icon: <Edit3 className="text-[#e06c75] mb-2" size={24} />,
            commands: [
                { key: "i", desc: "インサートモードに入る (カーソル位置)" },
                { key: "a", desc: "インサートモードに入る (カーソルの次)" },
                { key: "I / A", desc: "本文の先頭 / 行末から入力" },
                { key: "o / O", desc: "下 / 上に行を作って入力" },
                { key: "x", desc: "カーソル位置の文字を削除" },
                { key: "r{文字}", desc: "一文字を置き換える" },
                { key: "dd", desc: "1行削除" },
                { key: "2dd", desc: "2行をまとめて削除" },
                { key: "dw", desc: "次の単語の先頭まで削除" },
                { key: "ce", desc: "単語の末尾まで書き換える" },
                { key: "cc", desc: "一行を書き換える" },
                { key: "ciw", desc: "単語全体を書き換える" },
                { key: "daw", desc: "単語と隣接する空白を削除" },
                { key: 'ci" / ci(', desc: "引用符 / 括弧の中を書き換える" },
                { key: "D", desc: "カーソルから行末まで削除" },
                { key: "u", desc: "取り消し (Undo)" },
                { key: "<C-r>", desc: "やり直し (Redo)" },
                { key: ".", desc: "直前の変更を繰り返す" },
                { key: "J", desc: "次の行とつなぐ" },
            ]
        },
        {
            title: "コピー＆ペースト (Copy & Paste)",
            icon: <Clipboard className="text-[#98c379] mb-2" size={24} />,
            commands: [
                { key: "yy", desc: "1行コピー (ヤンク)" },
                { key: "yw", desc: "1単語コピー" },
                { key: "p", desc: "文字は後ろ、行は下に貼り付け" },
                { key: "P", desc: "文字は前、行は上に貼り付け" },
            ]
        },
        {
            title: "モード変更など (Others)",
            icon: <Command className="text-[#c678dd] mb-2" size={24} />,
            commands: [
                { key: "<Esc>", desc: "ノーマルモードに戻る" },
                { key: "v", desc: "ビジュアルモードに入る" },
                { key: "V", desc: "行単位のビジュアルモード" },
                { key: "d / c / y", desc: "選択範囲を削除 / 変更 / コピー" },
                { key: "> / <", desc: "選択した行を字下げ / 戻す" },
            ]
        }
    ];

    return (
        <dialog ref={dialogRef} aria-label="Vim Command Dictionary"
            onCancel={(event) => { event.preventDefault(); onClose(); }}
            className="fixed inset-0 m-0 w-screen h-screen max-w-none max-h-none border-0 p-0 bg-transparent">
            {/* Backdrop — full screen, click to close */}
            <div
                className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
                onClick={onClose}
            />
            {/* Modal — centered, above backdrop */}
            <div className="fixed inset-0 z-[51] flex items-center justify-center p-4 pointer-events-none">
            <div 
                className="pointer-events-auto bg-[#282c34] border-2 border-[#3e4451] rounded-2xl shadow-2xl w-full max-w-5xl min-h-[70vh] max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
            >
                <div className="p-6 border-b border-[#3e4451] bg-[#21252b]">
                    <h2 className="text-3xl font-black text-[#abb2bf] text-center">
                        Vim Command Dictionary
                    </h2>
                </div>

                <div className="p-8 overflow-y-auto flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {commandSections.map((section, idx) => (
                            <div key={idx} className="bg-[#21252b] p-6 rounded-xl border border-[#181a1f] shadow-inner">
                                <div className="flex items-center gap-3 mb-6 border-b border-[#3e4451] pb-4">
                                    {section.icon}
                                    <h3 className="text-xl font-bold text-[#abb2bf]">{section.title}</h3>
                                </div>
                                <div className="grid grid-cols-1 gap-3">
                                    {section.commands.map((cmd, i) => (
                                        <div key={i} className="flex items-center justify-between group hover:bg-[#2c313a] p-2 rounded transition-colors">
                                            <div className="flex items-center">
                                                <kbd className="font-mono font-bold text-[#e5c07b] bg-[#282c34] border border-[#3e4451] px-3 py-1 rounded shadow-sm group-hover:border-[#e5c07b] transition-colors min-w-[3rem] text-center">
                                                    {cmd.key}
                                                </kbd>
                                            </div>
                                            <span className="text-[#abb2bf] text-sm md:text-base font-medium flex-1 ml-6 text-right">
                                                {cmd.desc}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-6 border-t border-[#3e4451] bg-[#21252b] flex items-center justify-center">
                    <button
                        onClick={onClose}
                        className="flex items-center justify-center gap-2 bg-[#2c313a] text-[#abb2bf] hover:bg-[#3e4451] hover:text-white border border-[#3e4451] px-8 py-3 rounded-lg font-bold text-lg transition-colors shadow-sm w-full max-w-xs"
                    >
                        <X size={24} strokeWidth={2} />
                        閉じる
                    </button>
                </div>
            </div>  {/* modal */}
        </div>      {/* centering wrapper */}
        </dialog>
    );
};

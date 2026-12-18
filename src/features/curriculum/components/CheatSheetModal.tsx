import { type FC, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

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
            title: "カーソル移動",
            commands: [
                { key: "h", desc: "左に移動" },
                { key: "j", desc: "下に移動" },
                { key: "k", desc: "上に移動" },
                { key: "+", desc: "次の行の空白を除いた先頭へ" },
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
                { key: "2f,", desc: "右にある2番目のカンマへ" },
                { key: "t{文字}", desc: "行内の指定文字の手前へ" },
                { key: "%", desc: "対応する括弧へ移動" },
                { key: "*", desc: "カーソル下の単語を前方検索" },
                { key: "/語句 → Enter", desc: "語句を検索。nで次、Nで反対へ" },
            ]
        },
        {
            title: "編集・削除",
            commands: [
                { key: "i", desc: "インサートモードに入る (カーソル位置)" },
                { key: "a", desc: "インサートモードに入る (カーソルの次)" },
                { key: "I / A", desc: "本文の先頭 / 行末から入力" },
                { key: "o / O", desc: "下 / 上に行を作って入力" },
                { key: "x / 2x", desc: "カーソル位置から1文字 / 2文字削除" },
                { key: "r{文字}", desc: "1文字を置き換える。2r- は2文字をそれぞれ - にする" },
                { key: "s / 2s", desc: "1文字 / 2文字を消して入力を始める" },
                { key: "dd", desc: "1行削除" },
                { key: "2dd", desc: "2行をまとめて削除" },
                { key: "dw", desc: "次の単語の先頭まで削除" },
                { key: "ce", desc: "単語の末尾まで書き換える" },
                { key: "cw", desc: "単語の中では、今の位置から単語の末尾まで書き換える" },
                { key: "ct,", desc: "次のカンマの直前まで書き換える" },
                { key: "cc", desc: "一行を書き換える" },
                { key: "ciw", desc: "単語全体を書き換える" },
                { key: "daw", desc: "単語と隣接する空白を削除" },
                { key: 'ci" / ci( / ci[', desc: "引用符 / 丸括弧 / 角括弧の中を書き換える" },
                { key: "d%", desc: "対応する括弧まで、括弧ごと削除" },
                { key: "D", desc: "カーソルから行末まで削除" },
                { key: "u", desc: "取り消し (Undo)" },
                { key: "<C-r>", desc: "やり直し (Redo)" },
                { key: ".", desc: "直前の変更を繰り返す" },
                { key: "J", desc: "次の行とつなぐ" },
            ]
        },
        {
            title: "コピーと貼り付け",
            commands: [
                { key: "yy", desc: "1行コピー (ヤンク)" },
                { key: "yiw", desc: "単語の途中からでも、その単語全体をコピー" },
                { key: "yw", desc: "今の位置から次の単語の直前までコピー" },
                { key: "ddp", desc: "行を切り取り、下の行と入れ替える" },
                { key: "p", desc: "文字は後ろ、行は下に貼り付け" },
                { key: "P", desc: "文字は前、行は上に貼り付け" },
            ]
        },
        {
            title: "モード変更",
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
        <dialog ref={dialogRef} aria-labelledby="dictionary-title"
            onCancel={(event) => { event.preventDefault(); onClose(); }}
            onClick={event => { if (event.target === event.currentTarget) onClose(); }} className="dojo-dialog dojo-dictionary">
            <header className="dojo-dialog-header">
                <h2 id="dictionary-title">コマンド辞書</h2>
                <button type="button" autoFocus onClick={onClose} className="dojo-button dojo-button-quiet"><X size={16} aria-hidden="true" />閉じる</button>
            </header>
            <div className="dojo-dialog-content dojo-dictionary-content">
                {commandSections.map(section => <section key={section.title}>
                    <h3>{section.title}</h3>
                    <dl>
                        {section.commands.map(command => <div key={command.key}>
                            <dt><kbd className="dojo-mono">{command.key}</kbd></dt>
                            <dd>{command.desc}</dd>
                        </div>)}
                    </dl>
                </section>)}
            </div>
        </dialog>
    );
};

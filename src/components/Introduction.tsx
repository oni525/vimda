import { useRef, useState, useEffect } from 'react';

const steps = [
    {
        title: '文字を操る、小さな冒険へ。',
        message: 'やあ、Vimmyだよ。Vimは、キーボードで文字を入力したり、移動・選択・編集したりできるテキストエディタ。ここでは僕と一緒に、その操作を少しずつ身につけていこう。',
        note: 'プログラミングの知識は不要。まずは短い文章で、基本の移動と編集から。',
    },
    {
        title: '最後には、編集を自分で組み立てられる。',
        message: '目指すのは、直したい場所へ移動して、単語や行をまとめて編集できること。同じ修正も繰り返せるようになるよ。まずは、できるようになることを見てみよう。',
        note: 'これは到達目標のプレビュー。今はキーを覚えなくて大丈夫。',
    },
    {
        title: '一つできたら、次の一歩。',
        message: '最初は僕が操作を案内するよ。慣れたら、自分で解く問題へ。間違えても取り消せるし、何度でもやり直せる。少ない打鍵への挑戦は、その先のお楽しみだよ。',
        note: '移動と編集 → 範囲を扱う → 操作を組み合わせる。自分のペースで進もう。',
    },
];

const demo = [
    { code: 'old old old', keys: 'START', explanation: '三つの単語を、すべてnewへ書き換えます。' },
    { code: 'new old old', keys: 'ciw → new → Esc', explanation: '単語全体を書き換える。一文字ずつ消す必要はありません。' },
    { code: 'new new old', keys: 'w → .', explanation: '次の単語へ移動し、直前の変更を繰り返します。' },
    { code: 'new new new', keys: 'w → .', explanation: 'もう一度繰り返して完了。この操作も、基礎から段階的に学べます。' },
];

export function Introduction({ onComplete }: { onComplete: () => void }) {
    const [step, setStep] = useState(0);
    const [frame, setFrame] = useState(0);
    const headingRef = useRef<HTMLHeadingElement>(null);
    useEffect(() => { headingRef.current?.focus({ preventScroll: true }); }, [step]);
    const current = steps[step];
    return (
        <main className="min-h-screen bg-[#21252b] text-[#abb2bf] flex items-center justify-center px-5 py-20">
            <div className="w-full max-w-2xl">
                <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="font-mono text-[#98c379]">VIM GOLF DOJO / PROLOGUE</span>
                    <button onClick={onComplete} className="rounded px-3 py-2 hover:bg-[#3e4451] underline underline-offset-4">導入をスキップ</button>
                </div>
                <p className="mt-8 text-xs font-mono">{step + 1} / {steps.length}</p>
                <h1 ref={headingRef} tabIndex={-1} className="mt-3 text-2xl sm:text-3xl font-semibold text-white outline-none">{current.title}</h1>
                <div className="mt-6 flex items-start gap-4">
                    <img src="/vimmy.png" alt="案内役のVimmy" className="w-20 h-20 object-contain shrink-0" />
                    <p className="leading-8">{current.message}</p>
                </div>
                {step === 1 && (
                    <section aria-label="編集の到達目標" className="mt-6 rounded-lg border border-[#3e4451] bg-[#181a1f] p-5">
                        <div className="flex items-center justify-between gap-3 text-xs"><span>単語を書き換えて、繰り返す</span><span>デモ {frame} / 3</span></div>
                        <pre className="mt-5 overflow-x-auto text-xl text-[#98c379]">{demo[frame].code}</pre>
                        <kbd className="mt-4 inline-block font-mono text-sm text-[#e5c07b]">{demo[frame].keys}</kbd>
                        <p aria-live="polite" className="mt-3 min-h-12 text-sm leading-6">{demo[frame].explanation}</p>
                        <button onClick={() => setFrame((frame + 1) % demo.length)} className="mt-4 h-9 px-3 border border-[#3e4451] rounded-md hover:bg-[#3e4451] text-sm">
                            {frame === 3 ? 'デモをもう一度' : 'デモを1手進める'}
                        </button>
                    </section>
                )}
                <p className="mt-6 text-sm leading-6 text-[#98c379]">{current.note}</p>
                <nav aria-label="導入のページ" className="mt-8 flex justify-between gap-3">
                    <button disabled={step === 0} onClick={() => setStep(step - 1)} className="h-10 px-4 border border-[#3e4451] rounded-md hover:bg-[#3e4451] disabled:opacity-30">戻る</button>
                    <button onClick={() => step === steps.length - 1 ? onComplete() : setStep(step + 1)} className="h-10 px-5 rounded-md bg-[#98c379] text-[#21252b] font-semibold hover:bg-[#b5d69e]">
                        {step === steps.length - 1 ? '学習へ進む' : '次へ'}
                    </button>
                </nav>
            </div>
        </main>
    );
}

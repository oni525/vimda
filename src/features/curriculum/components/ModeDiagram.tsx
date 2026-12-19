const modes = { NORMAL: '移動・編集', INSERT: '文字入力', VISUAL: '範囲選択' };

function Mode({ name }: { name: keyof typeof modes }) {
    return <div className="dojo-mode-node" data-mode={name}>
        <b className="dojo-mono">{name}</b>
        <span>{modes[name]}</span>
        <samp>r<span>{name === 'VISUAL' ? 'ed' : 'e'}</span>{name !== 'VISUAL' && 'd'}</samp>
    </div>;
}

function Transitions({ enter }: { enter: 'i' | 'v' }) {
    return <div className="dojo-mode-arrows" data-enter={enter}>
        <div><kbd>{enter}</kbd></div>
        <div><kbd>Esc</kbd></div>
    </div>;
}

export function ModeDiagram({ visual }: { visual: boolean }) {
    return <>
        <p id="mode-description" className="sr-only">
            NORMAL は移動と編集のモードです。i で文字入力の INSERT に切り替えます。
            {visual && 'NORMAL から v で範囲選択の VISUAL に切り替えます。'}
            Esc で NORMAL に戻ります。
        </p>
        <div className="dojo-mode-map" aria-hidden="true">
            <Mode name="NORMAL" />
            <Transitions enter="i" />
            <Mode name="INSERT" />
            {visual && <>
                <Transitions enter="v" />
                <Mode name="VISUAL" />
            </>}
        </div>
    </>;
}

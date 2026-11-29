const keyLabels: Record<string, string> = { ' ': 'Space', '<Esc>': 'Esc', '<Enter>': 'Enter', '<C-r>': 'Ctrl + r', 'Ctrl+r': 'Ctrl + r' };

export function VimKey({ value }: { value: string }) {
    return <kbd className="dojo-key">{keyLabels[value] ?? value}</kbd>;
}

export function VimInstruction({ text }: { text: string }) {
    return <>{text.split(/(`[^`]+`)/).map((part, index) => part.startsWith('`') && part.endsWith('`')
        ? <VimKey key={index} value={part.slice(1, -1)} />
        : part)}</>;
}

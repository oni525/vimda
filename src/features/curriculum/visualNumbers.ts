import { Vim } from '@replit/codemirror-vim';
import { numberChange } from './numbers';

// Keep the two input paths and macro replay on the same Vim actions.
Vim.defineAction('dojoNumber', (cm, args) => {
    const cursor = cm.getCursor();
    const step = BigInt(args.repeat) * (args.increase ? 1n : -1n);
    const change = numberChange(cm.getLine(cursor.line), cursor.ch, step);
    if (!change) return;
    const { from, to, insert } = change;
    cm.replaceRange(insert, { line: cursor.line, ch: from }, { line: cursor.line, ch: to });
    cm.setCursor(cursor.line, from + insert.length - 1);
});
for (const key of ['a', 'x']) {
    Vim.mapCommand('<C-' + key + '>', 'action', 'dojoNumber', { increase: key === 'a' }, { context: 'normal', isEdit: true });
}

// Only scan selected text. In a block each row has its own range.
for (const sequence of [false, true]) {
    const action = sequence ? 'dojoSequence' : 'dojoAdjustNumbers';
    Vim.defineAction(action, (cm, args) => {
        const view = cm.cm6;
        const { doc, selection } = view.state;
        const changes: { from: number; to: number; insert: string }[] = [];
        const step = BigInt(args.repeat) * (args.increase ? 1n : -1n);
        for (const range of selection.ranges) {
            for (let n = doc.lineAt(range.from).number; n <= doc.lines; n++) {
                const line = doc.line(n);
                if (line.from >= range.to) break;
                const offset = Math.max(range.from, line.from);
                const text = doc.sliceString(offset, Math.min(line.to, range.to));
                const change = numberChange(text, 0, step * BigInt(sequence ? changes.length + 1 : 1));
                if (change) changes.push({ from: offset + change.from, to: offset + change.to, insert: change.insert });
            }
        }
        Vim.exitVisualMode(cm);
        view.dispatch({ changes, selection: { anchor: selection.ranges[0].from }, userEvent: 'input' });
    });
    for (const key of ['a', 'x']) {
        Vim.mapCommand((sequence ? 'g' : '') + '<C-' + key + '>', 'action', action, { increase: key === 'a' }, { context: 'visual' });
    }
}

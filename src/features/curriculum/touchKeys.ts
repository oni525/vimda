import { solutionKeys } from './shortest.ts';
import type { Lesson, Mode } from './types.ts';

export const letterRows = {
    abc: ['abcdefg', 'hijklmn', 'opqrstu', 'vwxyz'],
    qwerty: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'],
};
const letters = letterRows.abc.join('');
const digits = '1234567890';
export const symbolRows = [digits, '!@#$%^&*()', '-_=+[]{}<>', ';:\'"\x60~|\\', ',./?'];
const punctuation = symbolRows.slice(1).join('');
export const ctrlLetters = ['a', 'v', 'x', 'r'];
export function keyEnabled(key: string, mode: Mode) {
    if (mode === 'NORMAL' && key === 'Q') return false;
    return !key.startsWith('Ctrl+') || (mode !== 'INSERT' && mode !== 'SEARCH' && mode !== 'COMMAND');
}
const commands = 'hjklwbe0^$gG+fFtT;,%/nN*iaIAoOvVxXsScrdcyYpPuJ.<>WBECD~';
const unique = (keys: string[]) => [...new Set(keys)];
const printable = letters + letters.toUpperCase() + digits + punctuation;

// Prefer literal text immediately before Esc that also occurs in the goal.
// This only affects placement. Other characters remain available in the tray.
function literalKeys(lesson: Lesson, route: string[], search: boolean) {
    const goal = lesson.checkpoints.at(-1)?.text ?? lesson.initialState.text;
    const literals: string[] = [];
    route.forEach((key, end) => {
        if (search && key === '<Enter>') {
            const slash = route.lastIndexOf('/', end);
            if (slash >= 0) literals.push(...route.slice(slash + 1, end));
        } else if (!search && key === '<Esc>') {
            let start = end;
            while (start > 0 && goal.includes(route.slice(start - 1, end).join('').replaceAll('<Enter>', '\n'))) start--;
            literals.push(...route.slice(start, end));
        }
    });
    return literals;
}

export function touchLayout(lesson: Lesson, mode: Mode) {
    const typing = mode === 'INSERT' || mode === 'SEARCH' || mode === 'COMMAND';
    if (mode === 'COMMAND') return { main: [...'sgd/%^$.*', ' ', 'Backspace', 'Enter'], compact: false };
    if (['vim.insert-first', 'vim.insert-review', 'vim.move-horizontal'].includes(lesson.id)) {
        const main = typing ? ['a', 'c', 't', 'n', ' ', 'Backspace']
            : lesson.id === 'vim.move-horizontal' ? ['h', 'j', 'k', 'l', 'u', '0'] : ['i', 'a', 'u'];
        return { main, compact: true };
    }

    const { reference, shortest } = solutionKeys(lesson);
    const literals = typing ? [reference, shortest].flatMap(route => literalKeys(lesson, route, mode === 'SEARCH')) : [];
    const candidates = [...literals, ...reference, ...shortest].map(key => key.replace(/^<C-([ravx])>$/, 'Ctrl+$1'));
    // Use a consistent order, independent of the order of the solution.
    const pool = typing ? [...printable] : unique([...commands, ...printable, ...ctrlLetters.map(key => 'Ctrl+' + key)])
        .filter(key => keyEnabled(key, mode));
    const defaults = typing ? 'aeinrst' : 'hjkluxwia';
    const preferred = unique([...candidates, ...defaults]).filter(key => pool.includes(key)).slice(0, typing ? 9 : 13);
    const main = pool.filter(key => preferred.includes(key));
    if (typing) main.push(' ', 'Backspace', 'Enter');
    return { main, compact: false };
}

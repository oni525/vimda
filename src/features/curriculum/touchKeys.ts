import { solutionKeys } from './shortest.ts';
import type { Lesson, Mode } from './types.ts';

const letters = 'abcdefghijklmnopqrstuvwxyz';
const digits = '1234567890';
const punctuation = '.,;+-%*/()[]{}<>=!_:$^"\'|&~?@#\\`';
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
    const typing = mode === 'INSERT' || mode === 'SEARCH';
    if (['vim.insert-first', 'vim.insert-review', 'vim.move-horizontal'].includes(lesson.id)) {
        const main = typing ? ['a', 'c', 't', 'n', ' ', 'Backspace']
            : lesson.id === 'vim.move-horizontal' ? ['h', 'j', 'k', 'l', 'u', '0'] : ['i', 'a', 'u'];
        return { main, extra: [] };
    }

    const { reference, shortest } = solutionKeys(lesson);
    const literals = typing ? [reference, shortest].flatMap(route => literalKeys(lesson, route, mode === 'SEARCH')) : [];
    const candidates = [...literals, ...reference, ...shortest].map(key => key === '<C-r>' ? 'Ctrl+r' : key);
    // Use a consistent order, independent of the order of the solution.
    const pool = typing ? [...printable] : unique([...commands, ...printable, 'Ctrl+r'])
        .filter(key => mode !== 'NORMAL' || ![':', 'q', 'Q'].includes(key));
    const defaults = typing ? 'aeinrst' : 'hjkluxwia';
    const preferred = unique([...candidates, ...defaults]).filter(key => pool.includes(key)).slice(0, typing ? 9 : 13);
    const main = pool.filter(key => preferred.includes(key));
    if (typing) main.push(' ', 'Backspace', 'Enter');
    const extra = [...pool, ' ', 'Enter', 'Backspace'].filter(key => !main.includes(key));
    return { main, extra };
}

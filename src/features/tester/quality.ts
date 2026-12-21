import { splitKeystrokes } from '../curriculum/keystrokes.ts';
import { dailyLessons } from '../curriculum/daily.ts';
import { solutionKeys } from '../curriculum/shortest.ts';
import type { Draft } from './authoring.ts';

export interface CheckRoute {
    name: string;
    sequence: string;
    candidate?: boolean;
}
export interface Result extends CheckRoute {
    count: number;
    clear: boolean;
    advanced: boolean;
}
export interface Report {
    results: Result[];
    overflow: string[];
}

// Every suggestion must be played through to the goal, including any later dot repeats.
export function candidates(sequence: string) {
    const found = new Set<string>();
    const substitutions: [RegExp, (value: string) => string][] = [
        [/[ycdv]iw/g, s => s[0] + 'w'],
        [/j0/g, () => '+'],
        [/([hjklwbe])\1{2,}/g, s => s.length + s[0]],
    ];
    for (const [pattern, replace] of substitutions) {
        for (const match of sequence.matchAll(pattern)) {
            const start = match.index;
            found.add(sequence.slice(0, start) + replace(match[0]) + sequence.slice(start + match[0].length));
            if (found.size >= 12) break;
        }
        found.add(sequence.replace(pattern, replace));
    }
    return [...found].filter(item => splitKeystrokes(item).length < splitKeystrokes(sequence).length);
}

export function checkRoutes(draft: Draft): CheckRoute[] {
    const registered = [
        { name: '参考解答', sequence: draft.reference },
        { name: '最短手順', sequence: draft.shortest },
        { name: '基礎解法', sequence: draft.baseline },
    ].filter(row => row.sequence);
    const seen = new Set(registered.map(row => row.sequence));
    const routes: CheckRoute[] = [...registered];
    for (const row of registered) {
        for (const sequence of candidates(row.sequence)) {
            if (seen.has(sequence)) continue;
            seen.add(sequence);
            routes.push({ name: row.name, sequence, candidate: true });
        }
    }
    return routes;
}

export function summarize(results: Result[]) {
    const valid = results.filter(row => row.clear);
    const chosen = valid.find(row => row.name === '基礎解法' && !row.candidate);
    const baseline = results.some(row => row.name === '基礎解法' && !row.candidate)
        ? (chosen?.advanced ? undefined : chosen) : valid.find(row => row.name === '参考解答' && !row.candidate && !row.advanced);
    const registered = valid.filter(row => !row.candidate && row.name !== '基礎解法').sort((a,b) => a.count - b.count)[0];
    const shorter = valid.filter(row => (row.candidate || row.name === '基礎解法') && registered && row.count < registered.count)
        .sort((a,b) => a.count - b.count);
    const best = registered && (shorter.find(row => row.candidate) ?? registered);
    return { baseline, registered, shorter, best };
}

// Compare editing operations rather than inserted words, search terms or counts.
export function pattern(sequence: string) {
    const keys = splitKeystrokes(sequence);
    const shape: string[] = [];
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (/^[1-9]$/.test(key)) {
            while (/^\d$/.test(keys[i + 1] ?? '')) i++;
            shape.push('数字');
        } else if (['/', '?', ':'].includes(key)) {
            const begin = i;
            while (i + 1 < keys.length && keys[i + 1] !== '<Enter>') i++;
            shape.push(key === ':' ? keys.slice(begin, i+1).join('').match(/^:%?[a-z]+/)?.[0] ?? ':' : key);
            if (keys[i+1] === '<Enter>') i++;
        } else if (/^[fFtTr@"q]$/.test(key)) {
            shape.push(key + '…');
            if (key !== 'q' || !shape.slice(0,-1).includes('q…')) i++;
        } else if (/^[iaIAoOsScCR]$/.test(key)) {
            const end = keys.indexOf('<Esc>', i + 1);
            if (key === 'c' && keys[i+1] === 'i' && keys[i+2] === 'w') {
                shape.push('cw');
                i += 2;
            } else if (key === 'c') {
                shape.push(key + (keys[++i] ?? ''));
            } else shape.push(key);
            if (end > i) i = end;
        } else shape.push(key);
    }
    return shape;
}

export function similarity(left: string[], right: string[]) {
    if (!left.length || !right.length) return 0;
    const scores = Array(right.length + 1).fill(0);
    for (const key of left) {
        let previous = 0;
        right.forEach((other, i) => {
            const prior = scores[i+1];
            scores[i+1] = key === other ? previous + 1 : Math.max(prior, scores[i]);
            previous = prior;
        });
    }
    return 2 * scores[right.length] / (left.length + right.length);
}

export function related(draft: Draft) {
    const shapes = [draft.reference, draft.shortest].filter(Boolean).map(pattern);
    return dailyLessons.filter(lesson => lesson.date < draft.id).map(lesson => {
        const { reference, shortest } = solutionKeys(lesson);
        const existing = [reference, shortest].map(route => pattern(route.join('')));
        const score = Math.max(...shapes.flatMap(a => existing.map(b => similarity(a,b))));
        return { lesson, score };
    }).filter(item => item.score >= .7).sort((a,b) => b.score - a.score).slice(0,3);
}

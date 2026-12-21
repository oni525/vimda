import type { Attempt } from './engine.ts';
import type { Lesson } from './types.ts';
import { solutionKeys } from './shortest.ts';

export function recordGain(lesson: Lesson, attempt: Attempt) {
    if (!attempt.cleared || attempt.externalInput ||
        (attempt.previousBest !== undefined && attempt.keystrokes >= attempt.previousBest)) return 0;
    return Math.max(0, solutionKeys(lesson).shortest.length - attempt.keystrokes);
}

function normalize(key: string) {
    return key.replace(/^<(Esc|Enter)>$/, '$1').replace(/^<C-([ravx])>$/, 'Ctrl+$1');
}

export function compareSolutions(lesson: Lesson, attempt: Attempt, bestKeys?: string[]) {
    const { reference, shortest, explanation } = solutionKeys(lesson);
    const groups: { keys: string[]; labels: string[] }[] = [];
    function add(label: string, keys: string[]) {
        const same = groups.find(group => group.keys.length === keys.length &&
            group.keys.every((key, i) => normalize(key) === normalize(keys[i])));
        if (same) same.labels.push(label);
        else groups.push({ keys, labels: [label] });
    }
    add('今回', attempt.keyHistory);
    if (bestKeys) add('自己ベスト', bestKeys);
    add('参考解答', reference);
    const count = groups.length;
    add('掲載最短', shortest);
    const separate = groups.length > count;
    if (separate) groups.pop();
    return { groups, separate, reference, shortest, explanation };
}

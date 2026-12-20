import { courses, lessons, tutorialLevel } from './lessons.ts';

export type Usage = Record<string, { count: number; last: number }>;
const advancedCommands: Record<string, string[]> = {
    store: ['"0'], keep: ['"a'], record: ['qa', '@a'], again: ['@@'],
    column: ['Ctrl+v'], plus: ['Ctrl+a'], minus: ['Ctrl+x'], sequence: ['gCtrl+a'],
    once: [':%s'], all: [':s'], global: [':g'], inverse: [':v'],
};

export const taught = [
    ...lessons.flatMap((lesson, index) => lesson.introducedCommands
        .filter(key => !key.startsWith('count'))
        .map(key => ({ key, lesson, index, course: 'tutorial' as const, level: tutorialLevel(lesson.chapterId) }))),
    ...courses.advanced.lessons.flatMap((lesson, index) =>
        (advancedCommands[lesson.id.slice('advanced.'.length)] ?? [])
            .map(key => ({ key, lesson, index, course: 'advanced' as const, level: '上級編' }))),
];
const known = new Set(taught.map(({ key }) => key));

// Store only taught command names, never register contents, search strings or replacement text.
export function commandKeys(commands: string[]) {
    return [...new Set(commands.map(key => {
        if (/^q[a-z]$/i.test(key)) return 'qa';
        if (/^@[a-z]$/i.test(key)) return '@a';
        return key;
    }).filter(key => known.has(key)))];
}

export function readUsage(value: unknown): Usage | undefined {
    if (!value || typeof value !== 'object') return;
    const valid: Usage = {};
    for (const [key, item] of Object.entries(value)) {
        if (known.has(key) && Number.isSafeInteger(item?.count) && item.count > 0 &&
            Number.isSafeInteger(item.last) && item.last > 0 && item.last <= 8640000000000000) {
            valid[key] = { count: item.count, last: item.last };
        }
    }
    if (Object.keys(valid).length) return valid;
}

export function combineUsage(records: (Usage | undefined)[]): Usage {
    const total: Usage = {};
    for (const record of records) {
        for (const [key, item] of Object.entries(record ?? {})) {
            total[key] = { count: (total[key]?.count ?? 0) + item.count, last: Math.max(total[key]?.last ?? 0, item.last) };
        }
    }
    return total;
}

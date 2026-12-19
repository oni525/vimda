import { lessons } from './lessons.ts';

export type Usage = Record<string, { count: number; last: number }>;
export const taught = lessons.flatMap(lesson => lesson.introducedCommands.map(key => ({ key, lesson })));
const known = new Set(taught.map(({ key }) => key));

// A counted command can also emit a category, e.g. 2j emits j and countMove.
// Keep the concrete command, never its operand or search text.
export function commandKey(commands: string[]) {
    return commands.find(key => known.has(key) && !key.startsWith('count'));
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

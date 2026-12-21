import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareSolutions, recordGain } from '../src/features/curriculum/comparison.ts';
import { readCurriculum, saveCompletion, startAttempt, type Progress } from '../src/features/curriculum/engine.ts';
import { courses } from '../src/features/curriculum/lessons.ts';
import { solutionKeys } from '../src/features/curriculum/shortest.ts';

const lesson = courses.advanced.lessons.find(l => l.id === 'advanced.start')!;
const keys = [...':%s/^#//', 'Enter'];
function finish(keyHistory: string[], progress: Progress = {}) {
    return { ...startAttempt(lesson, progress), cleared: true, keyHistory, keystrokes: keyHistory.length };
}
function reload(records: Progress) {
    return readCurriculum({ getItem: () => JSON.stringify({ schema: 1, records }) }, [lesson]);
}

test('best keys survive reload, ties and slower or external attempts', () => {
    const progress = reload(saveCompletion(lesson, finish(keys), {}));
    const tie = finish([...':%s/^#//', 'Esc'], progress);
    assert.deepEqual(progress[lesson.id].bestKeys, keys);
    for (const attempt of [tie, finish(['l', ...keys], progress), { ...finish(['x'], progress), externalInput: true }]) {
        assert.equal(recordGain(lesson, attempt), 0);
        assert.deepEqual(saveCompletion(lesson, attempt, progress)[lesson.id].bestKeys, keys);
    }
    const faster = finish([...':%s/^#/', 'Enter'], progress);
    assert.ok(recordGain(lesson, faster) > 0);
    assert.deepEqual(saveCompletion(lesson, faster, progress)[lesson.id].bestKeys, faster.keyHistory);
});

test('old scores and invalid key histories retain their score and recover keys on a tie', () => {
    for (const bestKeys of [undefined, ['x'], Array(keys.length).fill(null)]) {
        const progress = reload({ [lesson.id]: {
            best: keys.length, bestKeys, hintsUsed: false, completed: true, revision: lesson.revision,
        } });
        assert.equal(progress[lesson.id].bestKeys, undefined);
        assert.equal(progress[lesson.id].best, keys.length);
        assert.deepEqual(saveCompletion(lesson, finish(keys, progress), progress)[lesson.id].bestKeys, keys);
    }
});

test('celebration requires a scored clear strictly below the published route', () => {
    const attempt = finish(keys);
    assert.equal(recordGain(lesson, attempt), solutionKeys(lesson).shortest.length - keys.length);
    assert.equal(recordGain(lesson, { ...attempt, cleared: false }), 0);
    assert.equal(recordGain(lesson, { ...attempt, externalInput: true }), 0);
    assert.equal(recordGain(lesson, finish(solutionKeys(lesson).shortest)), 0);
});

test('comparison merges matching keys, not just lengths, across editor and solution notation', () => {
    const target = courses.advanced.lessons.find(l => l.id === 'advanced.prefix')!;
    const route = solutionKeys(target).reference.map(key => key === '<C-v>' ? 'Ctrl+v' : key === '<Esc>' ? 'Esc' : key);
    const merged = compareSolutions(target, finish(route), route);
    assert.equal(merged.groups.length, 1);
    assert.deepEqual(merged.groups[0].labels, ['今回', '自己ベスト', '参考解答', '掲載最短']);
    assert.equal(merged.separate, false);
    const other = compareSolutions(target, finish(route), [...route].reverse());
    assert.equal(other.groups.length, 2);
    const pair = courses.advanced.lessons.find(l => l.id === 'advanced.pair')!;
    const best = solutionKeys(pair).shortest;
    assert.equal(compareSolutions(pair, finish(route), best).separate, false);
    assert.equal(compareSolutions(pair, finish(route)).separate, true);
});

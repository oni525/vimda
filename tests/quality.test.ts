import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decodeDraft, editDraft, newDraft } from '../src/features/tester/authoring.ts';
import { candidates, checkRoutes, pattern, related, similarity, summarize, type Result } from '../src/features/tester/quality.ts';

const draft = { ...newDraft('2026-12-28'), reference: 'ciwbig<Esc>' };
const reference: Result = { name: '参考解答', sequence: draft.reference, count: 7, clear: true, advanced: false };
const reduced = { ...reference, sequence: 'cwbig<Esc>', count: 6, candidate: true };

test('旧下書きを読み込み、目標の変更時には基礎解法も外す', () => {
    assert.deepEqual(decodeDraft(JSON.stringify({ ...draft, baseline: undefined }), ''), draft);
    assert.equal(editDraft({ ...draft, baseline: draft.reference }, 'goal', 'new').baseline, '');
});

test('iw は個別と一括で置き換え、登録済み手順は再提案しない', () => {
    assert.deepEqual(candidates('yiwwdiw'), ['ywwdiw', 'yiwwdw', 'ywwdw']);
    assert.ok(candidates('jjjj').includes('4j'));
    assert.equal(checkRoutes({ ...draft, shortest: reduced.sequence }).length, 2);
});

test('クリアできた短縮案だけを比較し、上級操作を基礎解法に含めない', () => {
    assert.equal(summarize([reference, reduced]).best, reduced);
    assert.equal(summarize([reference, { ...reduced, clear: false }]).shorter.length, 0);
    assert.equal(summarize([{ ...reference, advanced: true }]).baseline, undefined);
    assert.equal(summarize([reference, { ...reference, name: '基礎解法', advanced: true }]).baseline, undefined);
    const baseline = { ...reduced, candidate: false, name: '基礎解法' };
    const result = summarize([reference, baseline]);
    assert.equal(result.best, reference);
    assert.equal(result.baseline, baseline);
    assert.deepEqual(result.shorter, [baseline]);
});

test('入力する語や移動回数が違っても操作順を比較し、同日以降は除く', () => {
    assert.equal(similarity(pattern('2jciwtext<Esc>'), pattern('12jcwbig<Esc>')), 1);
    const similar = { ...draft, reference: 'Iabc<Esc>j.' };
    assert.ok(related(similar).some(row => row.lesson.date === '2026-12-19' && row.score === 1));
    assert.deepEqual(related({ ...similar, id: '2026-12-19' }), []);
});

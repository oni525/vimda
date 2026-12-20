import { test } from 'node:test';
import assert from 'node:assert/strict';
import { numberChange } from '../src/features/curriculum/numbers.ts';
import { splitKeystrokes } from '../src/features/curriculum/keystrokes.ts';

test('change the number under or after the cursor without crossing a line', () => {
    assert.deepEqual(numberChange('x=-12 y=7', 4, 2n), { from: 2, to: 5, insert: '-10' });
    assert.deepEqual(numberChange('x=-12 y=7', 5, -8n), { from: 8, to: 9, insert: '-1' });
    assert.equal(numberChange('1 end', 1, 1n), undefined);
});

test('number formats include octal, decimal with 8 or 9, hex and binary', () => {
    for (const [input, output] of [['007','010'], ['09','10'], ['0xFF','0x100'], ['0x00a','0x00b'], ['0b0011','0b0100']]) {
        assert.equal(numberChange(input, 0, 1n)?.insert, output);
    }
});

test('each Ctrl chord counts as one key', () => {
    assert.deepEqual(splitKeystrokes('<C-v>jjg<C-a><C-x><C-r>'), ['<C-v>', 'j', 'j', 'g', '<C-a>', '<C-x>', '<C-r>']);
});

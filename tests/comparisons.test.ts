import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { comparisons } from '../src/features/onboarding/comparisons.ts';

const vimAvailable = spawnSync('vim', ['--version']).status === 0;
for (const comparison of comparisons) {
    test(`${comparison.id}: both routes share the start, goal, and valid cursor positions`, () => {
        const [left, right] = comparison.routes.map(route => route.frames);
        assert.equal(left[0].text, right[0].text);
        assert.equal(left[0].cursor, right[0].cursor);
        assert.equal(left.at(-1)?.text, right.at(-1)?.text);
        if (left[0].mode !== 'TEXT') assert.equal(left.at(-1)?.cursor, right.at(-1)?.cursor);
        for (const route of comparison.routes) for (const frame of route.frames) {
            assert.ok(frame.cursor >= 0 && frame.cursor <= frame.text.length);
            assert.ok(frame.key === '' || frame.key === 'Esc' || frame.key === 'Backspace' || frame.key.length === 1);
        }
    });
    test(`${comparison.id}: recorded inputs reproduce final text and cursor in native Vim`, { skip: !vimAvailable }, () => {
        const dir = mkdtempSync(join(tmpdir(), 'vim-comparison-'));
        try {
            for (const route of comparison.routes) {
                const output = join(dir, 'result.json');
                const script = join(dir, 'verify.vim');
                const textMode = route.frames[0].mode === 'TEXT';
                const keys = route.frames.slice(1).map(frame => frame.key === 'Esc' ? '\\<Esc>' : frame.key === '→' ? '\\<Right>' : frame.key === 'Backspace' ? '\\<BS>' : frame.key).join('');
                const replay = textMode ? `i${keys}\\<Esc>` : keys;
                // Fixtures are controlled ASCII examples. No user-provided script content.
                writeFileSync(script, `set nocompatible\nset backspace=indent,eol,start\ncall setline(1, '${route.frames[0].text}')\ncall cursor(1, 1)\nexecute "normal! ${replay}"\ncall writefile([json_encode({'text': getline(1), 'cursor': col('.') - 1})], '${output}')\nqa!\n`);
                const result = spawnSync('vim', ['-Nu', 'NONE', '-n', '-es', '-S', script], { encoding: 'utf8' });
                assert.equal(result.status, 0, result.stderr);
                const expected = route.frames.at(-1)!;
                assert.deepEqual(JSON.parse(readFileSync(output, 'utf8')), { text: expected.text, cursor: expected.cursor - (textMode ? 1 : 0) });
            }
        } finally { rmSync(dir, { recursive: true, force: true }); }
    });
}

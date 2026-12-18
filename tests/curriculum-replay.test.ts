import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { splitKeystrokes } from '../src/features/curriculum/keystrokes.ts';
import { lessons } from '../src/features/curriculum/lessons.ts';

const vimAvailable = spawnSync('vim', ['--version']).status === 0;
const special: Record<string, string> = { '<Esc>': '\x1b', '<Enter>': '\r', '<C-r>': '\x12' };

// Sample before :normal exits Visual mode. Lesson text is ASCII, so Vim byte
// offsets minus one match the editor's zero-based document offsets.
const script = String.raw`
set nocompatible expandtab shiftwidth=2 tabstop=2 noautoindent
let sample = json_decode(readfile('sample.json')[0])
call setline(1, sample.lines)
call cursor(sample.line, sample.col)
let &undolevels = &undolevels
function Capture()
  let pos = line2byte(line('.')) + col('.') - 2
  let anchor = line2byte(line('v')) + col('v') - 2
  call writefile([json_encode([getline(1, '$'), mode(), pos, anchor])], 'result.json')
endfunction
execute 'normal! ' . sample.keys . "\<Cmd>call Capture()\<CR>"
qa!
`;

test('the primary reference reaches every ordered checkpoint in Vim', { skip: !vimAvailable }, () => {
    const dir = mkdtempSync(join(tmpdir(), 'vim-tutorial-'));
    try {
        writeFileSync(join(dir, 'verify.vim'), script);
        for (const lesson of lessons) {
            const { text, cursor } = lesson.initialState;
            const before = text.slice(0, cursor);
            const line = before.split('\n').length;
            const col = cursor - before.lastIndexOf('\n');
            let keys = '';
            for (const [index, point] of lesson.checkpoints.entries()) {
                const label = `${lesson.id} checkpoint ${index + 1}`;
                // Replay from the start so undo, redo, search and selections are
                // preserved within this lesson, with no state from earlier lessons.
                const part = point.guidance?.keys ?? lesson.referenceSolutions[0];
                keys += splitKeystrokes(part).map(key => special[key] ?? key).join('');
                writeFileSync(join(dir, 'sample.json'), JSON.stringify({ lines: text.split('\n'), line, col, keys }));
                const result = spawnSync('vim', ['-Nu', 'NONE', '-i', 'NONE', '-n', '--not-a-term', '-X', '-S', 'verify.vim'],
                    { cwd: dir, encoding: 'utf8', timeout: 5000 });
                assert.equal(result.status, 0, `${label}: ${result.error?.message ?? result.stderr}`);
                const output = join(dir, 'result.json');
                const [lines, mode, pos, anchor] = JSON.parse(readFileSync(output, 'utf8'));
                rmSync(output);
                assert.equal(lines.join('\n'), point.text ?? text, label);
                assert.equal(({ n: 'NORMAL', v: 'VISUAL', V: 'VISUAL LINE' } as Record<string, string>)[mode], point.mode, label);
                if (point.cursor !== undefined) assert.equal(pos, point.cursor, label);
                if (point.selection) {
                    assert.deepEqual({ from: Math.min(anchor, pos), to: Math.max(anchor, pos) + 1 }, point.selection, label);
                }
            }
        }
    } finally {
        rmSync(dir, { recursive: true, force: true });
    }
});

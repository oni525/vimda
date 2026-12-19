import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { splitKeystrokes } from '../src/features/curriculum/keystrokes.ts';
import { courses, stageNumber } from '../src/features/curriculum/lessons.ts';

const practiceLessons = courses.practice.lessons;

test('everyday and competitive challenges are independently playable with stable numbers', () => {
    assert.deepEqual(courses.practice.chapters.map(group => group.length), [10, 20]);
    assert.equal(new Set(practiceLessons.map(item => item.id)).size, 30);
    assert.equal(new Set(practiceLessons.map(item => stageNumber('practice', item))).size, 30);
    assert.equal(stageNumber('practice', practiceLessons[10]), 'P01');
    for (const item of courses.practice.chapters[0]) {
        assert.deepEqual(item.prerequisites, []);
        assert.deepEqual(item.completion.requiredCommands, []);
        assert.ok(item.par && item.par >= 5 && item.par <= 15);
        assert.ok(item.initialState.text.split('\n').length <= 5);
    }
});

const vimAvailable = spawnSync('vim', ['--version']).status === 0;
const vimKeys: Record<string, string> = { '<Esc>': '\\<Esc>', '<Enter>': '\\<Enter>', '<C-r>': '\\<C-r>' };

for (const lesson of [...practiceLessons, ...courses.daily.lessons]) {
    test(`${lesson.id}: reference keys reproduce the goal in Vim`, { skip: !vimAvailable }, () => {
        const dir = mkdtempSync(join(tmpdir(), 'vim-practice-'));
        try {
            const script = join(dir, 'verify.vim');
            const input = join(dir, 'initial.cpp');
            const output = join(dir, 'result.cpp');
            const keys = splitKeystrokes(lesson.referenceSolutions[0]);
            const replay = keys.map(key => vimKeys[key] ?? JSON.stringify(key).slice(1, -1)).join('');
            writeFileSync(input, lesson.initialState.text + '\n');
            writeFileSync(script, [
                'set expandtab shiftwidth=2 tabstop=2 backspace=indent,eol,start',
                'call cursor(1, 1)',
                `execute "normal! ${replay}"`,
                'call writefile(getline(1, "$"), "result.cpp", "b")',
                'qa!',
            ].join('\n') + '\n');
            const result = spawnSync('vim', ['-Nu', 'NONE', '-i', 'NONE', '-n', '-es', 'initial.cpp', '-S', 'verify.vim'],
                { cwd: dir, encoding: 'utf8', timeout: 5000 });
            assert.equal(result.status, 0, result.error?.message ?? result.stderr);
            assert.equal(readFileSync(output, 'utf8'), lesson.checkpoints[0].text);
            assert.equal(keys.length, lesson.par);
        } finally { rmSync(dir, { recursive: true, force: true }); }
    });
}

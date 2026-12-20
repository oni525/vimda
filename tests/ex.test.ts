import { test } from 'node:test';
import assert from 'node:assert/strict';
import { supportedEx } from '../src/features/curriculum/ex.ts';

test('Ex handles editing ranges, substitutions and global edits', () => {
    for (const input of [
        's/a/x', '%s/a//g', '2,4s#foo/bar#baz#g', "'<,'>s/^/x/", 's//new/',
        String.raw`%s/^\(.*\):.*/\1:\1/`, String.raw`g/a\/b/d`,
        'g/^A/s/x$/y/', 'global/foo/delete', 'v/^#/d', 'g!/foo/d', 'sort', 'sort! n',
    ]) assert.ok(supportedEx(input), input);
});

test('unsupported and incomplete Ex commands stay out of the editor', () => {
    for (const input of ['s', 's/foo', 'g/', 'g/x/', 'g/x/set pcre', 'g/x/d|q', 'set pcre', 'w', 'q!', 'map x dd', 's/x/y/c', 'd\nq']) {
        assert.equal(supportedEx(input), false, input);
    }
});

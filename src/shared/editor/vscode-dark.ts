import { EditorView } from '@codemirror/view';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';

const vscodeDarkTheme = EditorView.theme({
    "&": {
        color: "var(--dojo-text)",
        backgroundColor: "var(--dojo-editor)",
        fontSize: "var(--dojo-code-size)",
    },
    ".cm-scroller": {
        fontFamily: "var(--dojo-mono)",
        lineHeight: "var(--dojo-code-line-height)",
    },
    ".cm-content": {
        padding: ".65rem 0",
        caretColor: "var(--dojo-accent)",
    },
    ".cm-line": { padding: "0 .5rem 0 .2rem" },
    "&.cm-focused .cm-cursor": {
        borderLeftColor: "var(--dojo-accent)",
    },
    ".cm-fat-cursor": {
        background: "var(--dojo-accent)",
        color: "var(--dojo-accent-ink)",
    },
    ".cm-activeLine": {
        backgroundColor: "var(--dojo-active-line)",
    },
    ".cm-dojo-selected-text": {
        backgroundColor: "var(--dojo-cyan)",
        color: "var(--dojo-accent-ink)",
    },
    ".cm-gutters": {
        backgroundColor: "var(--dojo-editor)",
        color: "var(--dojo-muted)",
        border: "none",
    },
    ".cm-lineNumbers .cm-gutterElement": { minWidth: "2.4rem", padding: "0 .7rem 0 .4rem", boxSizing: "border-box" },
    ".cm-activeLineGutter": {
        backgroundColor: "var(--dojo-active-line)",
        color: "var(--dojo-text)",
    },
}, { dark: true });

const vscodeHighlightStyle = HighlightStyle.define([
    { tag: t.keyword, color: "#c586c0" },
    { tag: t.operator, color: "#d4d4d4" },
    { tag: t.special(t.variableName), color: "#dcdcaa" },
    { tag: t.typeName, color: "#4ec9b0" },
    { tag: t.atom, color: "#dcdcaa" },
    { tag: t.number, color: "#b5cea8" },
    { tag: t.definition(t.variableName), color: "#9cdcfe" },
    { tag: t.string, color: "#ce9178" },
    { tag: t.special(t.string), color: "#ce9178" },
    { tag: t.comment, color: "#6a9955" },
    { tag: t.variableName, color: "#9cdcfe" },
    { tag: t.tagName, color: "#569cd6" },
    { tag: t.bracket, color: "#808080" },
    { tag: t.meta, color: "#569cd6" },
    { tag: [t.function(t.variableName), t.definition(t.function(t.variableName))], color: "#dcdcaa" },
    { tag: t.className, color: "#4ec9b0" },
    { tag: t.definition(t.typeName), color: "#4ec9b0" }
]);

export const vscodeDark = [
    vscodeDarkTheme,
    syntaxHighlighting(vscodeHighlightStyle)
];

import { type FC } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';
import { EditorView } from '@codemirror/view';
import { vscodeDark } from '../../../../src/shared/editor/vscode-dark';

interface TargetAreaProps {
    targetText: string;
}

export const TargetArea: FC<TargetAreaProps> = ({ targetText }) => {
    return (
        <div className="h-full w-full bg-[#21252b]">
            <div className="h-full bg-[#21252b] relative overflow-hidden group/code">
                <CodeMirror
                    value={targetText}
                    height="100%"
                    theme={vscodeDark}
                    extensions={[cpp(), EditorView.editable.of(false)]}
                    className="h-full text-base font-mono"
                    basicSetup={{
                        lineNumbers: false,
                        highlightActiveLine: false,
                        foldGutter: false,
                    }}
                />
            </div>
        </div>
    );
};

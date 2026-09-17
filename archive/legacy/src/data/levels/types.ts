export interface Level {
    id: number;
    title: string;
    description: string;
    startText: string;
    targetText: string;
    hints: string[];
    goal: string;
    par: number;
    dialogue: {
        start: string;
        success: string;
        tips: Record<string, string>; // key: keystroke, value: message
    };
    introDialogue: string[];
}

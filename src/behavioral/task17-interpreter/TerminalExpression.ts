import type { Expression } from './Expression.ts';

export class TerminalExpression implements Expression {
    private word: string;

    constructor(word: string) {
        this.word = word.toLowerCase();
    }

    interpret(context: string): boolean {
        return context.toLowerCase().split(/\s+/).includes(this.word);
    }
}

import type { Expression } from './Expression.ts';

export class NotExpression implements Expression {
    private expression: Expression;

    constructor(expression: Expression) {
        this.expression = expression;
    }

    interpret(context: string): boolean {
        return !this.expression.interpret(context);
    }
}

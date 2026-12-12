import type { Expression } from './Expression.ts';
import { TerminalExpression } from './TerminalExpression.ts';
import { NotExpression } from './NotExpression.ts';

export class Main {
    static main() {
        const noSpam: Expression = new NotExpression(new TerminalExpression("spam"));

        const messages = [
            "Hello everyone",
            "This is spam",
            "Welcome to Java",
            "Spam message",
        ];

        console.log("Xabar".padEnd(20) + "Natija");
        console.log("-".repeat(26));
        for (const message of messages) {
            console.log(message.padEnd(20) + noSpam.interpret(message));
        }
    }
}

Main.main();

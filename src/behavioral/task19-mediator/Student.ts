import type { Chat } from './Chat.ts';
import type { User } from './User.ts';

export class Student implements User {
    private name: string;
    private chat: Chat;

    constructor(name: string, chat: Chat) {
        this.name = name;
        this.chat = chat;
        chat.addUser(this);
    }

    getName(): string {
        return this.name;
    }

    sendMessage(message: string): void {
        console.log(`\n${this.name.padEnd(8)} >  ${message}`);
        this.chat.sendMessage(message, this);
    }

    receiveMessage(message: string, from: User): void {
        console.log(`${this.name.padEnd(8)} <  ${from.getName()}: ${message}`);
    }
}

import type { Chat } from './Chat.ts';
import type { User } from './User.ts';

export class UniversityChat implements Chat {
    private users: User[] = [];

    addUser(user: User): void {
        this.users.push(user);
    }

    sendMessage(message: string, sender: User): void {
        for (const user of this.users) {
            if (user !== sender) {
                user.receiveMessage(message, sender);
            }
        }
    }
}

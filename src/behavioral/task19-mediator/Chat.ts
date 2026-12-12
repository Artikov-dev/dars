import type { User } from './User.ts';

export interface Chat {
    addUser(user: User): void;
    sendMessage(message: string, sender: User): void;
}

export interface User {
    getName(): string;
    sendMessage(message: string): void;
    receiveMessage(message: string, from: User): void;
}

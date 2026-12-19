import type { Observer } from './Observer.ts';

export class TelegramSubscriber implements Observer {
    private username: string;

    constructor(username: string) {
        this.username = username;
    }

    update(product: string, newPrice: number): void {
        console.log(`[Telegram -> @${this.username}] ${product}: ${newPrice} so'm`);
    }
}

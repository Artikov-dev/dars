import type { Observer } from './Observer.ts';

export class EmailSubscriber implements Observer {
    private email: string;

    constructor(email: string) {
        this.email = email;
    }

    update(product: string, newPrice: number): void {
        console.log(`[Email -> ${this.email}] ${product}: ${newPrice} so'm`);
    }
}

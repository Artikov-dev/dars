import type { Observed } from './Observed.ts';
import type { Observer } from './Observer.ts';

export class Product implements Observed {
    private name: string;
    private price: number;
    private observers: Observer[] = [];

    constructor(name: string, price: number) {
        this.name = name;
        this.price = price;
    }

    getName(): string {
        return this.name;
    }

    getPrice(): number {
        return this.price;
    }

    setPrice(newPrice: number): void {
        if (this.price === newPrice) {
            return;
        }
        this.price = newPrice;
        this.notifyObservers();
    }

    addObserver(observer: Observer): void {
        if (!this.observers.includes(observer)) {
            this.observers.push(observer);
        }
    }

    removeObserver(observer: Observer): void {
        const index = this.observers.indexOf(observer);
        if (index !== -1) {
            this.observers.splice(index, 1);
        }
    }

    notifyObservers(): void {
        for (const observer of this.observers) {
            observer.update(this.name, this.price);
        }
    }
}

import type { OrderState } from './OrderState.ts';

export class Delivered implements OrderState {
    printStatus(): void {
        console.log("Yetkazildi");
    }

    next(): OrderState {
        return this;
    }
}

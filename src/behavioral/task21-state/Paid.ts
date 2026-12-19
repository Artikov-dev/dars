import type { OrderState } from './OrderState.ts';
import { Shipped } from './Shipped.ts';

export class Paid implements OrderState {
    printStatus(): void {
        console.log("To'landi");
    }

    next(): OrderState {
        return new Shipped();
    }
}

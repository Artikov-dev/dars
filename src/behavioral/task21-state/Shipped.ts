import type { OrderState } from './OrderState.ts';
import { Delivered } from './Delivered.ts';

export class Shipped implements OrderState {
    printStatus(): void {
        console.log("Jo'natildi");
    }

    next(): OrderState {
        return new Delivered();
    }
}

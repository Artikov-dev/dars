import type { OrderState } from './OrderState.ts';
import { Paid } from './Paid.ts';

export class Created implements OrderState {
    printStatus(): void {
        console.log("Yaratildi");
    }

    next(): OrderState {
        return new Paid();
    }
}

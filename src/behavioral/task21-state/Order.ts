import type { OrderState } from './OrderState.ts';
import { Created } from './Created.ts';

export class Order {
    private state: OrderState;

    constructor(state: OrderState = new Created()) {
        this.state = state;
    }

    printStatus(): void {
        this.state.printStatus();
    }

    nextState(): void {
        this.state = this.state.next();
    }
}

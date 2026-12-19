import { Order } from './Order.ts';
import { Created } from './Created.ts';

export class Main {
    static main() {
        const order = new Order(new Created());

        for (let i = 0; i < 5; i++) {
            order.printStatus();
            order.nextState();
        }
    }
}

Main.main();

export interface OrderState {
    printStatus(): void;
    next(): OrderState;
}

export interface Observer {
    update(product: string, newPrice: number): void;
}

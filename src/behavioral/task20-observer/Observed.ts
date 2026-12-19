import type { Observer } from './Observer.ts';

export interface Observed {
    addObserver(observer: Observer): void;
    removeObserver(observer: Observer): void;
    notifyObservers(): void;
}

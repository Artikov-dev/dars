import type { Iterator } from './Iterator.ts';

export interface Collection<T> {
    getIterator(): Iterator<T>;
}

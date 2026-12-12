import type { Collection } from './Collection.ts';
import type { Iterator } from './Iterator.ts';
import type { Song } from './Song.ts';
import { SongIterator } from './SongIterator.ts';

export class Playlist implements Collection<Song> {
    private name: string;
    private songs: Song[] = [];

    constructor(name: string) {
        this.name = name;
    }

    getName(): string {
        return this.name;
    }

    addSong(song: Song): void {
        this.songs.push(song);
    }

    getIterator(): Iterator<Song> {
        return new SongIterator([...this.songs]);
    }
}

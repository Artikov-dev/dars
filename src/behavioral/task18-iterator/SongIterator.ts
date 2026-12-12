import type { Iterator } from './Iterator.ts';
import type { Song } from './Song.ts';

export class SongIterator implements Iterator<Song> {
    private songs: readonly Song[];
    private position = 0;

    constructor(songs: readonly Song[]) {
        this.songs = songs;
    }

    hasNext(): boolean {
        return this.position < this.songs.length;
    }

    next(): Song {
        if (!this.hasNext()) {
            throw new Error("Pleylistda boshqa qo'shiq yo'q");
        }
        return this.songs[this.position++];
    }
}

import { Playlist } from './Playlist.ts';
import { Song } from './Song.ts';

export class PlaylistRunner {
    static main() {
        const playlist = new Playlist("Sevimli qo'shiqlar");
        playlist.addSong(new Song("Bohemian Rhapsody", "Queen", 355));
        playlist.addSong(new Song("Imagine", "John Lennon", 183));
        playlist.addSong(new Song("Billie Jean", "Michael Jackson", 294));
        playlist.addSong(new Song("Hotel California", "Eagles", 391));
        playlist.addSong(new Song("Yesterday", "The Beatles", 125));

        console.log(`Pleylist: ${playlist.getName()}\n`);

        const iterator = playlist.getIterator();
        let index = 1;
        while (iterator.hasNext()) {
            const song = iterator.next();
            console.log(`${index++}. ${song}`);
        }
    }
}

PlaylistRunner.main();

export class Song {
    private title: string;
    private artist: string;
    private duration: number;

    constructor(title: string, artist: string, duration: number) {
        this.title = title;
        this.artist = artist;
        this.duration = duration;
    }

    getTitle(): string {
        return this.title;
    }

    getArtist(): string {
        return this.artist;
    }

    getDuration(): number {
        return this.duration;
    }

    getFormattedDuration(): string {
        const minutes = Math.floor(this.duration / 60);
        const seconds = String(this.duration % 60).padStart(2, "0");
        return `${minutes}:${seconds}`;
    }

    toString(): string {
        return `${this.artist} - ${this.title} (${this.getFormattedDuration()})`;
    }
}

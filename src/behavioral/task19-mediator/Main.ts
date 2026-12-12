import { UniversityChat } from './UniversityChat.ts';
import { Student } from './Student.ts';

export class Main {
    static main() {
        const chat = new UniversityChat();

        const ali = new Student("Ali", chat);
        const vali = new Student("Vali", chat);
        const gulnoza = new Student("Gulnoza", chat);

        console.log("UNIVERSITY CHAT");
        console.log("─".repeat(36));

        ali.sendMessage("Salom, ertaga imtihon bormi?");
        vali.sendMessage("Ha, soat 9:00 da");
        gulnoza.sendMessage("Rahmat, xabar berganingiz uchun");

        console.log("─".repeat(36));
    }
}

Main.main();

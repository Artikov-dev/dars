import { Product } from './Product.ts';
import { EmailSubscriber } from './EmailSubscriber.ts';
import { TelegramSubscriber } from './TelegramSubscriber.ts';

export class Main {
    static main() {
        const product = new Product("Samsung A55", 5500000);
        const emailSubscriber = new EmailSubscriber("user@gmail.com");
        const telegramSubscriber = new TelegramSubscriber("shop_user");

        product.addObserver(emailSubscriber);
        product.addObserver(telegramSubscriber);

        product.setPrice(5200000);

        product.removeObserver(telegramSubscriber);

        product.setPrice(4900000);
    }
}

Main.main();

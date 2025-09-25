import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectBot } from 'nestjs-telegraf';
import { Telegraf } from 'telegraf';

@Injectable()
export class BotService {
  private readonly logger = new Logger(BotService.name);
  private users: number[] = [];
  private lastMessageId: number | null = null; // Oxirgi xabar ID

  constructor(@InjectBot() private readonly bot: Telegraf) { }

  addUser(chatId: number) {
    if (!this.users.includes(chatId)) {
      this.users.push(chatId);
      this.logger.log(`✅ Yangi user qo‘shildi: ${chatId}`);
    }
  }

  @Cron(CronExpression.EVERY_5_HOURS) // har 10 daqi
  async sendBusinessInfo() {
    const message = `Bizda:  

📸 Professional fotosessiyalar  
🎥 Video suratga olish xizmatlari  
🎂 To‘y va tadbirlarni yoritish  

📢 Bek Marry Me Foto  

🏢 Manzil: Parkent FXDIO orqa tarafida  
📞 Telefon: +998 93 135 34 30  
🌐 Telegram: @ZetZet777  

ℹ️ Qo‘shimcha barcha ma’lumotlar telefon orqali yoki Telegram orqali beriladi.  
TG guroup => https://t.me/Parkent_foto_zona777  

Bot orqali ma’lumot olish: @parkentfotozona_bot`;

    const groupId = process.env.GROUP_ID!;
    try {
      // Avvalgi xabarni o‘chirish
      if (this.lastMessageId) {
        await this.bot.telegram.deleteMessage(groupId, this.lastMessageId);
        this.logger.log(`🗑️ Eski xabar o‘chirildi: ${this.lastMessageId}`);
      }

      // Yangi xabar yuborish
      const sent = await this.bot.telegram.sendMessage(
        groupId,
        message,
        {
          parse_mode: 'HTML',
          disable_web_page_preview: true, // eski variant
        } as any, // ✅ bu bilan TS error yo‘qoladi
      );
      this.lastMessageId = sent.message_id; // yangi ID ni saqlash
      this.logger.log(`📨 Yangi xabar yuborildi: ${this.lastMessageId}`);
    } catch (err) {
      this.logger.error('❌ Guruhga yuborib bo‘lmadi', err);
    }
  }
}

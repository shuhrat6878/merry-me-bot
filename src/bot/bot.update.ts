import { Update, Start, Ctx, Help } from 'nestjs-telegraf';
import { Context } from 'telegraf';
import { BotService } from './bot.service';

@Update()
export class BotUpdate {
  userService: any;
  constructor(private readonly botService: BotService) { }

  @Start()
  async start(@Ctx() ctx: Context) {

    console.log('Guruh yoki user ID:', ctx.chat?.id);
    ;


    const chatId = ctx.chat?.id;  
    if (chatId) {
      this.botService.addUser(chatId);
    }
    await ctx.reply(
      `👋 Salom! Biz sizga o‘z xizmatlarimizni taklif qilamiz!  
Bizda:  

📸 Professional fotosessiyalar  
🎥 Video suratga olish xizmatlari  
🎂 To‘y va tadbirlarni yoritish  

📢 Bek Marry Me Foto  

🏢 Manzil: Parkent FXDIO orqa tarafida  
📞 Telefon: +998 93 135 34 30  
🌐 Telegram: @ZetZet777  

ℹ️ Qo‘shimcha barcha ma’lumotlar telefon orqali yoki Telegram orqali beriladi.  
TG guroup => https://t.me/Parkent_foto_zona777  

Bot orqali ma’lumot olish: @parkentfotozona_bot


      `
    );
  }
  
 
}

import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { TelegrafModule } from 'nestjs-telegraf';
import { BotModule } from './bot/bot.module';

@Module({
  imports: [
    // .env faylni o‘qish
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Cron jobs uchun
    ScheduleModule.forRoot(),

    // Telegraf (Telegram bot)
    TelegrafModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const token = config.get<string>('BOT_TOKEN');
        if (!token) {
          throw new Error('❌ BOT_TOKEN .env faylda topilmadi!');
        }
        return { token };
      },
    }),

    // Bot modulini ulash
    BotModule,
  ],
})
export class AppModule {}

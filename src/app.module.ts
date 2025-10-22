// src/app.module.ts

import { Module, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        // ดึงค่าแต่ละตัวจาก .env มาใส่ใน property ที่ถูกต้อง
        host: configService.get<string>('DB_HOST'),
        port: Number(configService.get<number>('DB_PORT')), // ใช้เครื่องหมาย + เพื่อแปลง string เป็น number
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        
        // เพิ่มส่วนนี้เพื่อบังคับใช้ SSL (เหมือนกับ ?ssl-mode=REQUIRED ใน URL เดิม)
        ssl: {
          rejectUnauthorized: false,
        },
        
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true, // ตั้งเป็น false เมื่อขึ้น Production
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
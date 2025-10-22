import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export function getDatabaseConfig(configService: ConfigService): TypeOrmModuleOptions {
  return {
    type: 'mysql',
    host: configService.get<string>('DB_HOST'),
    port: Number(configService.get<string>('DB_PORT')),
    username: configService.get<string>('DB_USERNAME'),
    password: configService.get<string>('DB_PASSWORD'),
    database: configService.get<string>('DB_NAME'),
    entities: [__dirname + '/../**/*.entity{.ts,.js}'], // ปรับ path ให้เหมาะกับโปรเจ็กต์
    synchronize: false, // ปิดใน production เพื่อป้องกัน schema ถูกแก้โดยอัตโนมัติ
    logging: ['error'], // log เฉพาะ error
    extra: {
      ssl: {
        rejectUnauthorized: false, // สำหรับ Aiven Cloud MySQL ต้องใช้ SSL
      },
    },
  };
}

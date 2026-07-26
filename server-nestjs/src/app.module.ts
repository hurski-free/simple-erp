import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CounterpartyModule } from './counterparty/counterparty.module';
import { ProductModule } from './product/product.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { OrderModule } from './order/order.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [
        `.env.${process.env.NODE_ENV ?? 'development'}.local`,
        `.env.${process.env.NODE_ENV ?? 'development'}`,
        '.env.local',
        '.env',
      ],
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'nestjs',
      password: 'password',
      database: 'simple-erp',
      entities: [__dirname + '/db/typeorm/entities/**/*.typeorm{.ts,.js}'],
      synchronize: false,
      namingStrategy: new SnakeNamingStrategy(),
    }),
    CounterpartyModule,
    ProductModule,
    OrderModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

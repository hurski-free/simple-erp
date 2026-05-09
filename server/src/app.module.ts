import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CounterpartyModule } from './counterparty/counterparty.module';
import { ProductModule } from './product/product.module';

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
    CounterpartyModule,
    ProductModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

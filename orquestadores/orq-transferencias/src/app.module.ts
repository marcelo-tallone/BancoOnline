import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { CacheModule } from './cache/cache.module';
import { MqModule } from './mq/mq.module';
import { TransferenciasModule } from './transferencias/transferencias.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(
      process.env.MONGO_URI ??
        'mongodb://banco:banco@localhost:27017/bancoonline?authSource=admin',
    ),
    CacheModule,
    MqModule,
    TransferenciasModule,
  ],
})
export class AppModule {}

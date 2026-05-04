import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AltaCuentaModule } from './alta-cuenta/alta-cuenta.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(
      process.env.MONGO_URI ??
        'mongodb://banco:banco@localhost:27017/bancoonline?authSource=admin',
    ),
    AltaCuentaModule,
  ],
})
export class AppModule {}

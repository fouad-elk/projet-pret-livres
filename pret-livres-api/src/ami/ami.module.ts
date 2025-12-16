// src/ami/ami.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ami } from './ami.entity';
import { Pret } from '../pret/pret.entity';
import { AmiService } from './ami.service';
import { AmiController } from './ami.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Ami, Pret])],
  providers: [AmiService],
  controllers: [AmiController],
})
export class AmiModule {}

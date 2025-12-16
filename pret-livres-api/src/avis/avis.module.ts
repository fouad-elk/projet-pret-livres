import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Avis } from './avis.entity';
import { Livre } from '../livre/livre.entity';
import { AvisController } from './avis.controller';
import { AvisService } from './avis.service';

@Module({
  imports: [TypeOrmModule.forFeature([Avis, Livre])],
  controllers: [AvisController],
  providers: [AvisService],
  exports: [AvisService],
})
export class AvisModule {}
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pret } from './pret.entity';
import { PretService } from './pret.service';
import { PretController } from './pret.controller';
import { Livre } from '../livre/livre.entity';
import { Ami } from '../ami/ami.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Pret, Livre, Ami])],
  providers: [PretService],
  controllers: [PretController],
})
export class PretModule {}

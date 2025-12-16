import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Livre } from './livre.entity';
import { Pret } from '../pret/pret.entity';
import { LivreService } from './livre.service';
import { LivreController } from './livre.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Livre, Pret])],
    providers: [LivreService],
    controllers: [LivreController],
})
export class LivreModule { }


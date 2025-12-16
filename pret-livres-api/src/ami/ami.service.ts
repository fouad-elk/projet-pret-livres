// src/ami/ami.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ami } from './ami.entity';
import { Pret } from '../pret/pret.entity';
import { AmiCreateDto, AmiUpdateDto } from './dto';
import { ApiException } from '../common/exception/api-exception';

@Injectable()
export class AmiService {
  constructor(
    @InjectRepository(Ami) private readonly repo: Repository<Ami>,
    @InjectRepository(Pret) private readonly pretRepo: Repository<Pret>,
  ) {}

  create(dto: AmiCreateDto) {
    const ami = this.repo.create(dto);
    return this.repo.save(ami);
  }
  list() { return this.repo.find(); }
  async detail(id: string) {
    const found = await this.repo.findOne({ where: { id } });
   if (!found) throw ApiException.notFound('Ami introuvable');
    return found;
  }
  async update(id: string, dto: AmiUpdateDto) {
    const ami = await this.detail(id);
    Object.assign(ami, dto);
    return this.repo.save(ami);
  }
  async delete(id: string) {
    const ami = await this.detail(id);
    
    // Vérifier s'il existe des prêts associés à cet ami
    const pretsAssocies = await this.pretRepo.count({
      where: { ami: { id } }
    });
    
    if (pretsAssocies > 0) {
      throw ApiException.badRequest(
        `Impossible de supprimer cet ami car il est associé à ${pretsAssocies} prêt(s). ` +
        `Veuillez d'abord gérer les prêts associés ou conserver l'ami pour l'historique.`
      );
    }
    
    await this.repo.remove(ami);
    return { id };
  }
}

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Livre } from './livre.entity';
import { Pret } from '../pret/pret.entity';
import { LivreCreateDto, LivreUpdateDto } from './dto';
import { ApiException } from '../common/exception/api-exception';

@Injectable()
export class LivreService {
    constructor(
        @InjectRepository(Livre) private readonly repo: Repository<Livre>,
        @InjectRepository(Pret) private readonly pretRepo: Repository<Pret>,
    ) { }

    async create(dto: LivreCreateDto) {
        const livre = this.repo.create({ ...dto, disponible: true });
        return this.repo.save(livre);
    }

    list() {
        return this.repo.find();
    }

    async detail(id: string) {
        const found = await this.repo.findOne({ where: { id } });
        if (!found) throw ApiException.notFound('Livre introuvable');
        return found;
    }

    async update(id: string, dto: LivreUpdateDto) {
        const livre = await this.detail(id);
        Object.assign(livre, dto);
        return this.repo.save(livre);
    }

    async delete(id: string) {
        const livre = await this.detail(id);
        
        // Vérifier s'il existe des prêts associés à ce livre
        const pretsAssocies = await this.pretRepo.count({
            where: { livre: { id } }
        });
        
        if (pretsAssocies > 0) {
            throw ApiException.badRequest(
                `Impossible de supprimer ce livre car il est associé à ${pretsAssocies} prêt(s). ` +
                `Veuillez d'abord gérer les prêts associés ou conserver le livre pour l'historique.`
            );
        }
        
        await this.repo.remove(livre);
        return { id };
    }
}

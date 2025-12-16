import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Avis } from './avis.entity';
import { Livre } from '../livre/livre.entity';
import { AvisCreateDto, AvisUpdateDto } from './dto';
import { ApiException } from '../common/exception/api-exception';

@Injectable()
export class AvisService {
    constructor(
        @InjectRepository(Avis) private readonly repo: Repository<Avis>,
        @InjectRepository(Livre) private readonly livreRepo: Repository<Livre>,
    ) { }

    async creer(dto: AvisCreateDto) {
        const livre = await this.livreRepo.findOne({ where: { id: dto.livreId } });
        if (!livre) throw ApiException.notFound('Livre non trouvé');
        const avis = this.repo.create({ ...dto, livre });
        return this.repo.save(avis);
    }

    liste() {
        return this.repo.find({ order: { id: 'DESC' } });
    }

    async detail(id: string) {
        const avis = await this.repo.findOne({ where: { id } });
        if (!avis) throw ApiException.notFound('Avis non trouvé');
        return avis;
    }

    async modifier(id: string, dto: AvisUpdateDto, userName?: string, isAdmin: boolean = false) {
        const avis = await this.detail(id);

        // Vérifier si l'utilisateur est propriétaire de l'avis ou admin
        if (!isAdmin && userName && avis.nom_redacteur !== userName) {
            throw ApiException.forbidden('Vous ne pouvez modifier que vos propres avis');
        }

        Object.assign(avis, dto);
        return this.repo.save(avis);
    }

    async supprimer(id: string, userName?: string, isAdmin: boolean = false) {
        const avis = await this.detail(id);

        // Vérifier si l'utilisateur est propriétaire de l'avis ou admin
        if (!isAdmin && userName && avis.nom_redacteur !== userName) {
            throw ApiException.forbidden('Vous ne pouvez supprimer que vos propres avis');
        }

        await this.repo.remove(avis);
        return { id };
    }
}
// src/pret/pret.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull, LessThan } from 'typeorm';

import { Pret } from './pret.entity';
import { Livre } from '../livre/livre.entity';
import { Ami } from '../ami/ami.entity';
import { PretCreateDto, PretRetourDto, PretUpdateDto } from './dto';
import { ApiException } from '../common/exception/api-exception';
import { StatutPret } from '../common/enums';

@Injectable()
export class PretService {
  constructor(
    @InjectRepository(Pret) private readonly pretRepo: Repository<Pret>,
    @InjectRepository(Livre) private readonly livreRepo: Repository<Livre>,
    @InjectRepository(Ami) private readonly amiRepo: Repository<Ami>,
  ) {}

  // 🔥 NOUVELLE MÉTHODE : Calculer le statut automatiquement
  private calculerStatut(dateRetourPrevu: string | null, dateRetourEffectif: Date | null): StatutPret {
    // Si déjà rendu
    if (dateRetourEffectif) {
      return StatutPret.RENDU;
    }

    // Si pas de date de retour prévue, considérer comme EN_COURS
    if (!dateRetourPrevu) {
      return StatutPret.EN_COURS;
    }

    // Comparer avec aujourd'hui
    const today = new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
    const datePrevu = dateRetourPrevu;

    if (datePrevu < today) {
      return StatutPret.EN_RETARD;
    }

    return StatutPret.EN_COURS;
  }

  // 🔥 NOUVELLE MÉTHODE : Valider qu'on ne peut pas mettre EN_RETARD manuellement
  private validerStatutManuel(statut?: StatutPret): void {
    if (statut === StatutPret.EN_RETARD) {
      throw ApiException.badRequest(
        'Le statut EN_RETARD est automatique et ne peut pas être défini manuellement. Il est calculé en fonction de la date de retour prévue.'
      );
    }
  }

  // 🔥 NOUVELLE MÉTHODE : Valider que la date de retour n'est pas dans le passé
  private validerDateRetourPrevu(dateRetourPrevu?: string): void {
    if (!dateRetourPrevu) return;

    const today = new Date().toISOString().slice(0, 10);
    if (dateRetourPrevu < today) {
      throw ApiException.badRequest(
        `La date de retour prévue (${dateRetourPrevu}) ne peut pas être dans le passé. Date actuelle : ${today}`
      );
    }
  }

  // Créer un prêt (vérifie que le livre est dispo)
  async create(dto: PretCreateDto) {
    const livre = await this.livreRepo.findOne({ where: { id: dto.livreId } });
    if (!livre) throw ApiException.notFound('Livre introuvable');
    if (!livre.disponible) throw ApiException.badRequest('Livre indisponible');

    const ami = await this.amiRepo.findOne({ where: { id: dto.amiId } });
    if (!ami) throw ApiException.notFound('Ami introuvable');

    // 🔥 VALIDATION : Date de retour pas dans le passé
    this.validerDateRetourPrevu(dto.dateRetourPrevu);

    // 🔥 VALIDATION : Pas de statut EN_RETARD manuel
    this.validerStatutManuel(dto.statut);

    // 🔥 CALCUL AUTOMATIQUE : Si l'utilisateur a choisi EN_COURS ou RENDU, on le garde
    // Sinon on calcule automatiquement
    const statutFinal = dto.statut === StatutPret.EN_COURS || dto.statut === StatutPret.RENDU
      ? dto.statut
      : this.calculerStatut(dto.dateRetourPrevu ?? null, null);

    const pret = this.pretRepo.create({
      livre,
      ami,
      dateRetourPrevu: dto.dateRetourPrevu ?? null,
      dateRetourEffectif: null,
      statut: statutFinal,
    });

    const saved = await this.pretRepo.save(pret);

    // Marque le livre comme non disponible
    livre.disponible = false;
    await this.livreRepo.save(livre);

    return saved;
  }

  // Mettre à jour un prêt
  async update(id: string, dto: PretUpdateDto) {
    const pret = await this.detail(id);
    const ancienStatut = pret.statut;
    const ancienLivreId = pret.livre.id;
    
    if (dto.livreId && dto.livreId !== pret.livre.id) {
      const nouveauLivre = await this.livreRepo.findOne({ where: { id: dto.livreId } });
      if (!nouveauLivre) throw ApiException.notFound('Livre introuvable');
      
      // Rendre l'ancien livre disponible
      const ancienLivre = await this.livreRepo.findOne({ where: { id: ancienLivreId } });
      if (ancienLivre) {
        ancienLivre.disponible = true;
        await this.livreRepo.save(ancienLivre);
      }
      
      // Marquer le nouveau livre comme indisponible
      nouveauLivre.disponible = false;
      await this.livreRepo.save(nouveauLivre);
      
      pret.livre = nouveauLivre;
    }
    
    if (dto.amiId && dto.amiId !== pret.ami.id) {
      const ami = await this.amiRepo.findOne({ where: { id: dto.amiId } });
      if (!ami) throw ApiException.notFound('Ami introuvable');
      pret.ami = ami;
    }
    
    if (dto.dateRetourPrevu !== undefined) {
      // 🔥 VALIDATION : Date de retour pas dans le passé
      this.validerDateRetourPrevu(dto.dateRetourPrevu);
      pret.dateRetourPrevu = dto.dateRetourPrevu;
    }
    
    if (dto.statut !== undefined) {
      // 🔥 VALIDATION : Pas de statut EN_RETARD manuel
      this.validerStatutManuel(dto.statut);
      
      pret.statut = dto.statut;
      
      // Si le statut passe à RENDU, rendre le livre disponible
      if (dto.statut === StatutPret.RENDU && ancienStatut !== StatutPret.RENDU) {
        const livre = await this.livreRepo.findOne({ where: { id: pret.livre.id } });
        if (livre) {
          livre.disponible = true;
          pret.dateRetourEffectif = new Date();
          await this.livreRepo.save(livre);
        }
      }
      
      // Si le statut passe de RENDU à EN_COURS, rendre le livre indisponible
      if (ancienStatut === StatutPret.RENDU && dto.statut !== StatutPret.RENDU) {
        const livre = await this.livreRepo.findOne({ where: { id: pret.livre.id } });
        if (livre) {
          livre.disponible = false;
          pret.dateRetourEffectif = null;
          await this.livreRepo.save(livre);
        }
      }
    }
    
    // 🔥 RECALCUL AUTOMATIQUE : Après modification, recalculer le statut si nécessaire
    if (pret.statut !== StatutPret.RENDU) {
      const statutCalcule = this.calculerStatut(pret.dateRetourPrevu, pret.dateRetourEffectif);
      if (statutCalcule === StatutPret.EN_RETARD) {
        pret.statut = StatutPret.EN_RETARD;
      }
    }
    
    return await this.pretRepo.save(pret);
  }

  // Liste tous les prêts (les plus récents d'abord)
  listTous() {
    return this.pretRepo.find({ order: { datePret: 'DESC' } });
  }

  // Prêts actifs = pas encore rendus
  listActifs() {
    return this.pretRepo.find({
      where: { dateRetourEffectif: IsNull() },
      order: { datePret: 'DESC' },
    });
  }

  // Prêts en retard = pas rendus ET date prévue dépassée
  listRetards() {
    const today = new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
    return this.pretRepo.find({
      where: {
        dateRetourEffectif: IsNull(),
        dateRetourPrevu: LessThan(today),
      },
      order: { datePret: 'DESC' },
    });
  }

  // Détail d'un prêt
  async detail(id: string) {
    const pret = await this.pretRepo.findOne({ where: { id } });
    if (!pret) throw ApiException.notFound('Prêt introuvable');
    return pret;
  }

  // Marquer le retour du livre (remet le livre disponible)
  async retour(id: string, dto: PretRetourDto) {
    const pret = await this.detail(id);

    if (pret.dateRetourEffectif) throw ApiException.badRequest('Prêt déjà clôturé');

    pret.dateRetourEffectif = dto.dateRetour ? new Date(dto.dateRetour) : new Date();
    pret.statut = StatutPret.RENDU;
    await this.pretRepo.save(pret);

    const livre = await this.livreRepo.findOne({ where: { id: pret.livre.id } });
    if (livre) {
      livre.disponible = true;
      await this.livreRepo.save(livre);
    }

    return pret;
  }

  
  async delete(id: string) {
    const pret = await this.detail(id);
    
    // Rendre le livre disponible si le prêt n'était pas déjà rendu
    if (pret.statut !== StatutPret.RENDU) {
      const livre = await this.livreRepo.findOne({ where: { id: pret.livre.id } });
      if (livre) {
        livre.disponible = true;
        await this.livreRepo.save(livre);
      }
    }
    
    await this.pretRepo.remove(pret);
    return { id };
  }
}
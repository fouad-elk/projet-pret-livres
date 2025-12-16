import { Entity, PrimaryColumn, Column, ManyToOne, BeforeInsert } from 'typeorm';
import { Livre } from '../livre/livre.entity';
import { ulid } from 'ulid';
import { BaseEntity } from '../common/model';

@Entity('avis')
export class Avis extends BaseEntity {
  @PrimaryColumn() id: string;

  @ManyToOne(() => Livre, { eager: true, onDelete: 'CASCADE' })
  livre: Livre;

  @Column() note: number;
  @Column() commentaire: string;
  @Column() nom_redacteur: string;

  @BeforeInsert()
  genererId() {
    this.id = this.id || ulid();
  }
}
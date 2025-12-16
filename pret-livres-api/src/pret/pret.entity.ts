import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryColumn, BeforeInsert } from 'typeorm';
import { Livre } from '../livre/livre.entity';
import { Ami } from '../ami/ami.entity';
import { StatutPret } from '../common/enums';
import { ulid } from 'ulid';
import { BaseEntity } from '../common/model';

@Entity('pret')
export class Pret extends BaseEntity {
  @PrimaryColumn() id: string;

  @ManyToOne(() => Livre, { eager: true, onDelete: 'RESTRICT' })
  livre: Livre;

  @ManyToOne(() => Ami, { eager: true, onDelete: 'RESTRICT' })
  ami: Ami;

  @CreateDateColumn() datePret: Date;
  @Column({ type: 'date', nullable: true }) dateRetourPrevu: string | null;
  @Column({ type: 'timestamp', nullable: true }) dateRetourEffectif: Date | null;

  @Column({
    type: 'enum',
    enum: StatutPret,
    enumName: 'statut_pret',
    default: StatutPret.EN_COURS,
  })
  statut: StatutPret;

  @BeforeInsert()
  generateId() {
    this.id = this.id || ulid();
  }
}
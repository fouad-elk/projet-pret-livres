import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn } from 'typeorm';
import { ulid } from 'ulid';
import { Authentification } from './authentification.entity';
import { BaseEntity } from '../common/model';

@Entity()
export class Token extends BaseEntity {
  @PrimaryColumn('varchar', { length: 26, default: () => `'${ulid()}'` })
  token_id: string;

  @Column({ nullable: false })
  token: string;

  @Column({ nullable: false })
  refreshToken: string;

  @OneToOne(() => Authentification, { eager: true })
  @JoinColumn({ name: 'authentification_id' })
  authentification: Authentification;
}
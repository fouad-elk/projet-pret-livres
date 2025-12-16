import { Column, Entity, OneToOne, PrimaryColumn } from 'typeorm';
import { ulid } from 'ulid';
import { Token } from './token.entity';
import { BaseEntity } from '../common/model';
import { Exclude } from 'class-transformer';

@Entity('authentification')
export class Authentification extends BaseEntity {
  @PrimaryColumn('varchar', { length: 26, default: () => `'${ulid()}'` })
  authentification_id: string;

  @Column({ nullable: false, unique: true })
  username: string;

  @Exclude({ toPlainOnly: true })
  @Column({ nullable: true })
  password: string;

  @Column({ nullable: false, unique: true })
  email: string;

  @Column({ nullable: true })
  facebookHash: string;

  @Column({ nullable: true })
  googleHash: string;

  @Column({ default: false })
  isAdmin: boolean;

  @Column({ default: true })
  active: boolean;

  @OneToOne(() => Token, (token) => token.authentification)
  token: Token
}

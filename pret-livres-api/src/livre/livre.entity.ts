import { Entity, PrimaryColumn, Column, ManyToOne, BeforeInsert } from 'typeorm';
import { User } from '../user/user.entity';
import { GenreLivre } from '../common/enums';
import { ulid } from 'ulid';
import { BaseEntity } from '../common/model';

@Entity('livre')
export class Livre extends BaseEntity {
  @PrimaryColumn() id: string;

  @Column() titre: string;
  @Column() auteur: string;

  @Column({
    type: 'enum',
    enum: GenreLivre,
    enumName: 'genre_livre',
    default: GenreLivre.AUTRE,
  })
  genre: GenreLivre;

  @Column({ default: true }) disponible: boolean;

  @ManyToOne(() => User, { eager: true, nullable: true, onDelete: 'SET NULL' })
  owner: User | null;

  @BeforeInsert()
  generateId() {
    this.id = this.id || ulid();
  }
}
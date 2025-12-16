import { Entity, PrimaryColumn, Column, BeforeInsert } from 'typeorm';
import { ulid } from 'ulid';
import { BaseEntity } from '../common/model';

@Entity('ami')
export class Ami extends BaseEntity {
  @PrimaryColumn() id: string;

  @Column() nom: string;
  @Column() email: string;

  @BeforeInsert()
  generateId() {
    this.id = this.id || ulid();
  }
}
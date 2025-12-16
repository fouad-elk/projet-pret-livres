import { Column, Entity, PrimaryColumn, BeforeInsert } from 'typeorm';
import { ulid } from 'ulid';
import { BaseEntity } from '../common/model';
import { Exclude } from 'class-transformer';

@Entity('user')
export class User extends BaseEntity {
  @PrimaryColumn() id: string;

  @Column() name: string;

  @Exclude({ toPlainOnly: true })
  @Column({nullable: true }) password: string;

  @Column({ unique: true }) email: string;

  @Column({ default: false })
  isAdmin: boolean;

  @BeforeInsert()
  generateId() {
    this.id = this.id || ulid();
  }
}
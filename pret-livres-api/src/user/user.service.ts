import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { UserCreateDto, UserUpdateDto } from './dto';
import * as bcrypt from 'bcrypt';
import { ApiException } from '@common/exception/api-exception';


@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private readonly repo: Repository<User>) {}
async create(dto: UserCreateDto) {
  const exists = await this.repo.findOne({ where: { email: dto.email } });
  if (exists) throw ApiException.conflict('Email déjà utilisé');
  const hash = await bcrypt.hash(dto.password, 10);
  const user = this.repo.create({ ...dto, password: hash });
  return this.repo.save(user);
}
  
  list() {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async detail(id: string) {
    const user = await this.repo.findOne({ where: { id } });
  if (!user) throw ApiException.notFound('Utilisateur introuvable');
    return user;
  }

  
  async findByEmail(email: string): Promise<User | undefined> {
    const user = await this.repo.findOne({ where: { email } });
    return user === null ? undefined : user;
  }

  async update(id: string, dto: UserUpdateDto) {
    const user = await this.detail(id);
    if (dto.email && dto.email !== user.email) {
      const exists = await this.repo.findOne({ where: { email: dto.email } });
    if (exists) throw ApiException.conflict('Email déjà utilisé');
    }
    Object.assign(user, dto);
    return this.repo.save(user);
  }

  async delete(id: string) {
    const user = await this.detail(id);
    await this.repo.remove(user);
    return { id };
  }
}

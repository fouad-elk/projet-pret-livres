import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from '../user/user.service';
import { ApiException } from '../common/exception/api-exception';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Token } from './token.entity';
import { ulid } from 'ulid';

@Injectable()
export class AuthentificationService {
  constructor(
    private readonly users: UserService,
    private readonly jwt: JwtService,
    @InjectRepository(Token)
    private readonly tokenRepo: Repository<Token>,
  ) {}

  async validerUtilisateur(email: string, password: string) {
    const user = await this.users.findByEmail(email);
    if (!user) throw ApiException.unauthorized('Identifiants invalides');
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw ApiException.unauthorized('Identifiants invalides');
    return user;
  }

  async genererToken(user: { id: string; email: string; name?: string; isAdmin?: boolean }) {
    // Générer l'access token avec isAdmin depuis la DB
    const accessToken = this.jwt.sign({
      sub: user.id,
      email: user.email,
      isAdmin: user.isAdmin || false,
    });

    // Générer le refresh token
    const refreshToken = ulid();

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        isAdmin: user.isAdmin || false,
      },
    };
  }
}
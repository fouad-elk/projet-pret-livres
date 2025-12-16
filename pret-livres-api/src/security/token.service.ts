import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { Token } from './token.entity';
import { Authentification } from './authentification.entity';
import { ApiException } from '../common/exception/api-exception';
import { ulid } from 'ulid';
import { RefreshPayload } from './payload/refresh.payload';

@Injectable()
export class TokenService {
  private readonly logger = new Logger(TokenService.name);

  constructor(
    @InjectRepository(Token)
    private readonly repository: Repository<Token>,
    private readonly jwtService: JwtService,
  ) {}

  async getTokens(authentification: Authentification): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      // Supprime les anciens tokens pour cet utilisateur
      await this.repository.delete({ authentification });

      const payload = {
        sub: authentification.authentification_id,
        username: authentification.username,
        email: authentification.email,
        isAdmin: authentification.isAdmin,
      };

      // Génère le JWT et le refreshToken 
      const accessToken = await this.jwtService.signAsync(payload, {
        
      });
      const refreshToken = ulid();

      // Enregistre le nouveau token en base
      await this.repository.upsert(
        {
          token_id: ulid(),
          token: accessToken,
          refreshToken,
          authentification,
        },
        ['authentification'],
      );

      return { accessToken, refreshToken };
    } catch (e) {
      this.logger.error(e?.message || e);
      throw ApiException.unauthorized('Token invalide ou expiré');
    }
  }

  async refresh(payload: RefreshPayload): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const { refreshToken } = payload;
      const tokenEntity = await this.repository.findOne({
        where: { refreshToken },
        relations: { authentification: true }
      });
      if (!tokenEntity) {
        throw ApiException.unauthorized('Refresh token invalide ou expiré');
      }
      const authentification = tokenEntity.authentification;
      return this.getTokens(authentification);
    } catch (e) {
      this.logger.error(e?.message || e);
      throw ApiException.unauthorized('Token invalide ou expiré');
    }
  }

  async deleteFor(authentification: Authentification): Promise<void> {
    try {
      await this.repository.delete({ authentification: { authentification_id: authentification.authentification_id } });
    } catch (e) {
      this.logger.error(e?.message || e);
      throw ApiException.internal('Erreur lors de la suppression des tokens');
    }
  }

  async validateToken(token: string): Promise<any> {
    try {
      return this.jwtService.verify(token);
    } catch (e) {
      this.logger.error(e?.message || e);
      throw ApiException.unauthorized('Token invalide ou expiré');
    }
  }
}
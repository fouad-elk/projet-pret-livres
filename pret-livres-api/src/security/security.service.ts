import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Authentification } from './authentification.entity';
import { TokenService } from './token.service';
import { SignInPayload } from './payload/sign-in.payload';
import { SignUpPayload } from './payload/sign-up.payload';
import { RefreshPayload } from './payload/refresh.payload';
import { Builder } from 'builder-pattern';

import { encryptPassword, comparePassword } from './util/password.decoder';
import {
  UserNotFoundException,
  UserAlreadyExistException,
  SignupException,
  CredentialDeleteException,
} from './security.exception';
import { ulid } from 'ulid';

@Injectable()
export class SecurityService {
  private readonly logger = new Logger(SecurityService.name);

  constructor(
    @InjectRepository(Authentification)
    private readonly repository: Repository<Authentification>,
    private readonly tokenService: TokenService,
  ) {}

  /**
   * Récupère les détails d'un utilisateur par son ID
   */
  async detail(id: string): Promise<Authentification> {
    const result = await this.repository.findOneBy({ authentification_id: id });

    if (!result) {
      throw new UserNotFoundException();
    }

    return result;
  }

  /**
   * Connecte un utilisateur avec username/email et password
   */
  async signIn(payload: SignInPayload, isAdmin: boolean = false): Promise<any> {
    // ✅ Permettre la connexion avec username OU email
    const result = await this.repository.findOne({
      where: [
        { username: payload.username, isAdmin: isAdmin },
        { email: payload.username, isAdmin: isAdmin }, // ✅ Cherche aussi par email
      ],
    });

    if (!result) {
      throw new UserNotFoundException();
    }

    const ok = await comparePassword(payload.password, result.password);
    if (!ok) {
      throw new UserNotFoundException();
    }

    return this.tokenService.getTokens(result);
  }

  /**
   * Crée un nouveau compte utilisateur
   */
  async signUp(payload: SignUpPayload): Promise<Authentification | null> {
    const existing = await this.repository.findOneBy({ username: payload.username });

    if (existing) {
      throw new UserAlreadyExistException();
    }

    try {
      const hasFacebookHash = !!payload.facebookHash?.length;
      const hasGoogleHash = !!payload.googleHash?.length;

      const encryptedPassword =
        !hasFacebookHash && !hasGoogleHash
          ? await encryptPassword(payload.password)
          : '';

      return this.repository.save(
        Builder<Authentification>()
          .authentification_id(ulid())
          .username(payload.username)
          .password(encryptedPassword)
          .email(payload.email)
          .facebookHash(payload.facebookHash ?? '')
          .googleHash(payload.googleHash ?? '')
          .isAdmin(false) // ✅ REMIS À FALSE (état initial)
          .active(true)
          .build(),
      );
    } catch (e) {
      this.logger.error(e?.message || e);
      throw new SignupException();
    }
  }

  /**
   * Rafraîchit les tokens
   */
  async refresh(payload: RefreshPayload): Promise<any> {
    return this.tokenService.refresh(payload);
  }

  /**
   * Supprime un compte utilisateur
   */
  async delete(id: string): Promise<void> {
    try {
      const detail = await this.detail(id);
      await this.tokenService.deleteFor(detail);
      await this.repository.remove(detail);
    } catch (e) {
      this.logger.error(e?.message || e);
      throw new CredentialDeleteException();
    }
  }
}

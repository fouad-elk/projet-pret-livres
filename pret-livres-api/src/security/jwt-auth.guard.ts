import { CanActivate, ExecutionContext, Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { from, Observable, throwError } from 'rxjs';
import { NoTokenFoundedException, TokenExpiredException } from './security.exception';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from './decorators/public.metadata';
import { isNil } from 'lodash';
import { UserService } from '../user/user.service';
import { map, catchError } from 'rxjs/operators';

@Injectable()
export class JwtGuard implements CanActivate {
  private readonly logger = new Logger(JwtGuard.name);
  
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
    private readonly reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    // Vérifie si la route est publique
  const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    return isPublic ? true : this.validateToken(context.switchToHttp().getRequest());
  }

  private validateToken(request: any): Observable<boolean> {
  if (!isNil(request.headers['authorization'])) {
      try {
        const token = request.headers['authorization'].replace('Bearer ', '');
        this.logger.log(`🔑 Token reçu: ${token.substring(0, 20)}...`);
        
        const decoded = this.jwtService.verify(token);
        const id = decoded.sub;
        this.logger.log(`✅ Token valide, ID utilisateur: ${id}`);
        
  return from(this.userService.detail(id)).pipe(
 map((user) => {
            this.logger.log(`👤 Utilisateur trouvé: ${user.email}, isAdmin: ${user.isAdmin}`);
      request.user = user;
      return true;
          }),
        catchError((error) => {
        this.logger.error(`❌ Utilisateur non trouvé: ${error.message}`);
         return throwError(() => new TokenExpiredException());
        })
        );
   } catch (e) {
        this.logger.error(`❌ Erreur validation token: ${e.message}`);
        return throwError(() => new TokenExpiredException());
      }
    }
    this.logger.warn('⚠️ Pas de token dans les headers');
    return throwError(() => new NoTokenFoundedException());
  }
}
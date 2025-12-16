import { Injectable, CanActivate, ExecutionContext, Logger } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role, ROLES_KEY } from '../decorators/roles.decorator';
import { ApiException } from '../../common/exception/api-exception';

@Injectable()
export class RolesGuard implements CanActivate {
  private readonly logger = new Logger(RolesGuard.name);

  // Messages personnalisés par action
  private readonly actionMessages: Record<string, string> = {
    // Livres
    'POST:/livre/create': 'Droits administrateur requis pour ajouter des livres au catalogue.',
    'PATCH:/livre/update': 'Droits administrateur requis pour modifier les informations d\'un livre.',
    'DELETE:/livre/delete': 'Droits administrateur requis pour supprimer des livres.',
    
    // Amis
    'POST:/ami/create': 'Droits administrateur requis pour ajouter des amis dans le systeme.',
    'PATCH:/ami/update': 'Droits administrateur requis pour modifier les informations d\'un ami.',
    'DELETE:/ami/delete': 'Droits administrateur requis pour supprimer des amis.',
    
    // Prêts
    'PATCH:/pret/update': 'Droits administrateur requis pour modifier les details d\'un pret.',
    'DELETE:/pret/delete': 'Droits administrateur requis pour supprimer un pret.',
    
    // Avis
    'DELETE:/avis/delete': 'Droits administrateur requis pour supprimer des avis (moderation).',
  };

  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    
    if (!user) {
      throw ApiException.forbidden('Authentification requise pour acceder a cette ressource.');
    }

    const userRole = user.isAdmin ? Role.ADMIN : Role.USER;
    const hasRole = requiredRoles.some((role) => userRole === role);
    
    if (!hasRole) {
      const request = context.switchToHttp().getRequest();
      const method = request.method;
      const path = request.route?.path || request.url;
      
      // Construire la clé pour le message personnalisé
      const routeKey = `${method}:${path}`;
      const message = this.getCustomMessage(routeKey);
      
      this.logger.warn(`Accès refusé pour ${user.email} - Route: ${routeKey}`);
      
      throw ApiException.forbidden(message);
    }
    
    return true;
  }

  /**
   * Retourne un message personnalisé selon la route
   */
  private getCustomMessage(routeKey: string): string {
    // Chercher une correspondance exacte
    if (this.actionMessages[routeKey]) {
      return this.actionMessages[routeKey];
    }

    // Chercher une correspondance partielle (pour les routes avec :id)
    for (const [key, message] of Object.entries(this.actionMessages)) {
      const pattern = key.split(':')[1]; 
      if (routeKey.includes(pattern)) {
        return message;
      }
    }

    // Message par défaut
    return 'Droits insuffisants pour effectuer cette action. Acces reserve aux administrateurs.';
  }
}


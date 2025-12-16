import { Injectable, inject } from '@angular/core';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private tokenService = inject(TokenService);

  /**
   * Vérifie si l'utilisateur connecté est un administrateur
   * En décodant directement le JWT (source de vérité)
   */
  isAdmin(): boolean {
    try {
      const token = this.tokenService.token().token;
      
      if (!token) {
        return false;
      }

      // Décoder le JWT (partie payload)
      const payload = this.decodeToken(token);
      
      // Vérifier isAdmin dans le token JWT
      return payload?.isAdmin === true;
    } catch (error) {
      console.error('Erreur décodage token pour vérification admin:', error);
      return false;
    }
  }

  /**
   * Vérifie si l'utilisateur est authentifié
   */
  isAuthenticated(): boolean {
    return !this.tokenService.token().isEmpty;
  }

  /**
   * Récupère le rôle de l'utilisateur
   */
  getUserRole(): 'ADMIN' | 'USER' | null {
    if (!this.isAuthenticated()) {
      return null;
    }
    return this.isAdmin() ? 'ADMIN' : 'USER';
  }

  /**
   * Décode un JWT et retourne le payload
   */
  private decodeToken(token: string): any {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Token JWT invalide');
      }

      // Décoder la partie payload (base64url)
      const payload = parts[1];
      const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(decoded);
    } catch (error) {
      console.error('Erreur décodage JWT:', error);
      return null;
    }
  }

  /**
   * Récupère les informations utilisateur depuis le token
   */
  getUserInfo(): { id: string; email: string; isAdmin: boolean } | null {
    try {
      const token = this.tokenService.token().token;
      if (!token) return null;

      const payload = this.decodeToken(token);
      return {
        id: payload?.sub,
        email: payload?.email,
        isAdmin: payload?.isAdmin || false
      };
    } catch {
      return null;
    }
  }
}

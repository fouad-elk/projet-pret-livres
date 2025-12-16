import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map, catchError, of, tap } from 'rxjs';
import { ApiService } from '../../shared/api/service/api.service';
import { TokenService } from './token.service';
import { ApiURI } from '../../shared/routes/enum/api-uri.enum';

interface LoginCredentials {
  email: string;
  password: string;
}

interface SignupCredentials {
  name: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private api = inject(ApiService);
  private tokenService = inject(TokenService);
  private router = inject(Router);
  
  isAuthenticated(): boolean {
    return !this.tokenService.token().isEmpty;
  }
  
  login(credentials: LoginCredentials): Observable<boolean> {
    console.log('Tentative de connexion avec:', credentials.email);
    
    return this.api.post(ApiURI.LOGIN, credentials).pipe(
      tap(response => console.log('Réponse complète:', response)),
      map(response => {
        if (response.result && response.data) {
        const authData = response.data.data || response.data;
          
   console.log('Données d\'authentification:', authData);
          
if (authData.accessToken) {
          console.log('✅ Token trouvé:', authData.accessToken);
        
  // Stocker le token ET le refreshToken
     this.tokenService.setToken({
     token: authData.accessToken,
          refreshToken: authData.refreshToken || '', 
    isEmpty: false
            });
            
            if (authData.user) {
              localStorage.setItem('user_id', authData.user.id);
              localStorage.setItem('user_email', authData.user.email);
              localStorage.setItem('user_name', authData.user.name || authData.user.username || authData.user.email);
              localStorage.setItem('is_admin', String(authData.user.isAdmin || false));
              console.log('👤 Utilisateur stocké:', authData.user.email, 'isAdmin:', authData.user.isAdmin, 'name:', authData.user.name);
            }
     
      return true;
     } else {
       console.log('❌ Pas de accessToken dans authData:', authData);
          }
        }
        return false;
      }),
      catchError(error => {
        console.error('Erreur d\'authentification:', error);
        return of(false);
      })
    );
  }

//   Méthode signup
  signup(credentials: SignupCredentials): Observable<boolean> {
    console.log('Création de compte pour:', credentials.email);
    
    return this.api.post(ApiURI.USER_CREATE, credentials).pipe(
      tap(response => console.log('Réponse signup:', response)),
      map(response => {
   if (response.result && response.data) {
    console.log('✅ Compte créé avec succès');
    return true;
        }
        return false;
      }),
      catchError(error => {
console.error('Erreur création de compte:', error);
     return of(false);
      })
    );
  }
  
  logout(): void {
    this.tokenService.setToken({ token: '', refreshToken: '', isEmpty: true });
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_name');
    localStorage.removeItem('is_admin');
    this.router.navigate(['/account', 'signin']);
  }
}

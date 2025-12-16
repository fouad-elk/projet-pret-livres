import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, EMPTY, Observable, switchMap, throwError } from 'rxjs';
import { TokenService } from '../service/token.service';
import { ApiService } from '../../shared/api/service/api.service';
import { environment } from '../../../environments/environment';
import { ApiURI } from '../../shared/routes/enum/api-uri.enum';
import { AddTokenHeaderFn, HttpInterceptorHandlerFn, HttpInterceptorCommonErrorHandlerFn } from '../../shared/api/type/http-interceptor.type';

// Routes publiques qui ne nécessitent pas d'authentification
const baseURL = environment.apiURL.replace(/\/$/, ''); // ✅ Enlever le slash final
const publicRoutes = [
  'auth/login',
  'auth/refresh',
  'user/create',
  'user/create-admin',
  'livre/list',
  'livre/detail',
  'ami/list',
  'ami/detail',
  'pret/list',
  'pret/actifs',
  'pret/detail',
  'avis/list',
  'avis/detail'
];

// Fonction pour vérifier si une route est publique
const isPublicRoute = (url: string): boolean => {
  const urlPath = url.replace(baseURL + '/', '').split('?')[0];
  return publicRoutes.some(route => urlPath.startsWith(route));
};

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('🔒 Interceptor - URL de la requête:', req.url);
  
  // Si la route est publique, pas besoin de token
  if (!req.url.startsWith(baseURL) || isPublicRoute(req.url)) {
    console.log('✅ Route publique, pas de token nécessaire');
    return next(req);
  }
  
  // Pour les routes privées, on a besoin du token
  const tokenService = inject(TokenService);
  const router = inject(Router);
  
  // Si on a un token
  if (!tokenService.token().isEmpty) {
    console.log('🔑 Token présent, ajout dans l\'header');
    // Ajouter le token dans l'en-tête
    const authReq = setTokenInHeader(req, tokenService.token().token);
    
    // Envoyer la requête et gérer les erreurs potentielles
    return next(authReq).pipe(
      catchError((error: HttpErrorResponse) => handleError(error, req, next))
    );
  }
  
  console.log('❌ Pas de token, redirection');
  // Pas de token, redirection vers la page de connexion
  return redirectToLogin();
};

// Ajouter le token dans l'en-tête de la requête
const setTokenInHeader: AddTokenHeaderFn = (req: HttpRequest<any>, token: string): HttpRequest<any> => {
  return req.clone({
    headers: req.headers.set('Authorization', `Bearer ${token}`)
  });
};

// Rediriger vers la page de connexion
const redirectToLogin = (): Observable<any> => {
  const router = inject(Router);
  router.navigate(['/account', 'signin']).then();
  return EMPTY;
};

// Gérer les erreurs communes
const handleCommonError: HttpInterceptorCommonErrorHandlerFn = (error: HttpErrorResponse): Observable<any> => {
  return throwError(() => error);
};

// Gérer le refresh du token
const handleError: HttpInterceptorHandlerFn = (error: HttpErrorResponse, req: HttpRequest<any>, next: HttpHandlerFn): Observable<any> => {
  // ✅ UNIQUEMENT 401 (token expiré/invalide) → Essayer de refresh
  if (error.status === 401) {
    const tokenService = inject(TokenService);
    const apiService = inject(ApiService);
    
    if (!tokenService.token().isEmpty) {
      console.log('🔄 Token expiré, tentative de refresh...');
      return apiService.post(ApiURI.REFRESH_TOKEN, { refreshToken: tokenService.token().refreshToken }).pipe(
        switchMap(response => {
          if (response.result && response.data) {
            const newToken = {
              token: response.data.accessToken || response.data.token,
              refreshToken: response.data.refreshToken || tokenService.token().refreshToken,
              isEmpty: false
            };
            
            tokenService.setToken(newToken);
            console.log('✅ Token rafraîchi, nouvelle tentative de requête');
            
            return next(setTokenInHeader(req, newToken.token)).pipe(
              catchError(err => handleCommonError(err))
            );
          }
          
          return redirectToLogin();
        }),
        catchError(() => redirectToLogin())
      );
    }
    
    return redirectToLogin();
  }
  
  // ⚠️ 403 (Forbidden) → Pas autorisé, ne PAS essayer de refresh
  // Laisser l'erreur passer pour que le composant puisse afficher le message
  if (error.status === 403) {
    console.log('⚠️ Accès refusé (403) - Droits insuffisants');
    return handleCommonError(error);
  }
  
  return handleCommonError(error);
};

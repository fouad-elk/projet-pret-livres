import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../security/service/auth.service';

export function DashboardGuard(redirectRoute: string = '/login'): CanActivateFn {
  return () => {
    const authService = inject(AuthService);
    const router: Router = inject(Router);
    const canAccess: boolean = authService.isAuthenticated();

    return canAccess || router.createUrlTree([redirectRoute]);
  };
}
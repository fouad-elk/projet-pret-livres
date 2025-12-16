import { Injectable, inject } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { RoleService } from '../service/role.service';
import { AlertService } from '../../shared/services/alert.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  private roleService = inject(RoleService);
  private router = inject(Router);
  private alertService = inject(AlertService);

  canActivate(): boolean {
    if (this.roleService.isAdmin()) {
      return true;
    }
    
    this.alertService.showError(
      'Cette fonctionnalité est réservée aux administrateurs.',
      'Accès Refusé'
    );
    
    this.router.navigate(['/dashboard']);
    return false;
  }
}

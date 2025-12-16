import { Routes } from '@angular/router';
import { DashboardGuard } from '../dashboard/dashboard.guard';
import { AppNode, AppRoutes } from '../shared/routes/enum';  
export const routes: Routes = [
  { 
    path: '', 
    redirectTo: AppNode.PUBLIC, 
    pathMatch: 'full' 
  },
  { 
    path: AppNode.PUBLIC, 
    loadChildren: () => import('../security/security.routes').then(r => r.securityRoutes) 
  },
  { 
    path: AppNode.AUTHENTICATED, 
    canActivate: [DashboardGuard(AppRoutes.SIGN_IN)], 
    loadChildren: () => import('../dashboard/dashboard.routes').then(r => r.dashboardRoutes)
  },
  { 
    path: AppNode.FALL_BACK, 
    loadComponent: () => import('../shared/routes/global-fall-back-page/global-fall-back-page').then(c => c.GlobalFallBackPage) 
  }
];

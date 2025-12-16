import { Routes } from '@angular/router';
import { AppNode } from '../../../shared/routes/enum';
import { AdminGuard } from '../../../security/guard/admin.guard';

export const loanRoutes: Routes = [
  { 
    path: AppNode.LIST,
    loadComponent: () => import('./page/loan-list-page/loan-list-page').then(c => c.LoanListPage) 
  },
  { 
    path: AppNode.CREATE,
    loadComponent: () => import('./page/loan-create-page/loan-create-page').then(m => m.LoanCreatePage) 
  },
  { 
    path: AppNode.EDIT,
    loadComponent: () => import('./page/loan-edit-page/loan-edit-page').then(m => m.LoanEditPage),
    canActivate: [AdminGuard]
  },
  { 
    path: AppNode.DETAIL,
    loadComponent: () => import('./page/loan-detail-page/loan-detail-page').then(m => m.LoanDetailPage) 
  }
];

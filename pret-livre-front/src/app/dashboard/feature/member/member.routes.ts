import { Routes } from '@angular/router';
import { AppNode } from '../../../shared/routes/enum';
import { AdminGuard } from '../../../security/guard/admin.guard';

export const memberRoutes: Routes = [
  { 
    path: AppNode.LIST,
    loadComponent: () => import('./page/member-list-page/member-list-page').then(c => c.MemberListPage) 
  },
  { 
    path: AppNode.CREATE,
    loadComponent: () => import('./page/member-create-page/member-create-page').then(c => c.MemberCreatePage),
    canActivate: [AdminGuard]
  },
  { 
    path: AppNode.EDIT,
    loadComponent: () => import('./page/member-edit-page/member-edit-page').then(c => c.MemberEditPage),
    canActivate: [AdminGuard]
  },
  { 
    path: AppNode.DETAIL,
    loadComponent: () => import('./page/member-detail-page/member-detail-page').then(c => c.MemberDetailPage) 
  }
];

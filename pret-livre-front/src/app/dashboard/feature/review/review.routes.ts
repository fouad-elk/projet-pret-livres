import { Routes } from '@angular/router';
import { AppNode } from '../../../shared/routes/enum';

export const reviewRoutes: Routes = [
  {
    path: AppNode.LIST,
    loadComponent: () => import('./page/review-list-page/review-list-page').then(m => m.ReviewListPage)
  },
  {
    path: AppNode.CREATE,
    loadComponent: () => import('./page/review-create-page/review-create-page').then(m => m.ReviewCreatePage)
  },
  {
    path: AppNode.EDIT,
    loadComponent: () => import('./page/review-edit-page/review-edit-page').then(m => m.ReviewEditPage)
  },
  {
    path: AppNode.DETAIL,
    loadComponent: () => import('./page/review-detail-page/review-detail-page').then(m => m.ReviewDetailPage)
  }
];
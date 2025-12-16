import { Routes } from '@angular/router';
import { AppNode } from '../../../shared/routes/enum';
import { AdminGuard } from '../../../security/guard/admin.guard';

export const bookRoutes: Routes = [
  { 
    path: AppNode.LIST,
    loadComponent: () => import('./page/book-list-page/book-list-page').then(c => c.BookListPageComponent) 
  },
  { 
    path: AppNode.CREATE,
    loadComponent: () => import('./page/book-create-page/book-create-page').then(m => m.BookCreatePageComponent),
    canActivate: [AdminGuard]
  },
  { 
    path: AppNode.EDIT,
    loadComponent: () => import('./page/book-edit-page/book-edit-page').then(m => m.BookEditPageComponent),
    canActivate: [AdminGuard]
  },
  { 
    path: AppNode.DETAIL,
    loadComponent: () => import('./page/book-detail-page/book-detail-page').then(m => m.BookDetailPageComponent) 
  }
];

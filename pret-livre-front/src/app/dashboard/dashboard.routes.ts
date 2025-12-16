import { Routes } from '@angular/router';
import { authGuard } from '../security/guard/auth.guard';
import { AppNode } from '../shared/routes/enum';

export const dashboardRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./router/dashboard-router/dashboard-router').then(c => c.DashboardRouter),
    canActivate: [authGuard],  
    children: [
      {
        path: '',
        loadComponent: () => import('./home/page/dashboard-home-page/dashboard-home-page').then(c => c.DashboardHomePage),
      },
      {
        path: AppNode.MEMBER,        
        loadChildren: () => import('./feature/member/member.routes').then(r => r.memberRoutes)        
        
      },
      {
        path: AppNode.BOOK,
        loadChildren: () => import('./feature/book/book.routes').then(r => r.bookRoutes)
      },
      {
        path: AppNode.LOAN,  
        loadChildren: () => import('./feature/loan/loan.routes').then(r => r.loanRoutes)
      },

      
      {
        path: AppNode.REVIEW,
        loadChildren: () => import('./feature/review').then(m => m.reviewRoutes)
      },

      
    ]
  }
];
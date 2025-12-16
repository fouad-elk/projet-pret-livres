import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../security/service/auth.service';
import { AppRoutes } from '../../../shared/routes/enum';  // ← AJOUTER

@Component({
  selector: 'app-dashboard-router',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './dashboard-router.html',
  styleUrl: './dashboard-router.scss'
})
export class DashboardRouter {
  private auth = inject(AuthService);
  private router = inject(Router);
  
  routes = AppRoutes;  
  
  userEmail: string = localStorage.getItem('user_email') || 'Utilisateur';
  isSidebarOpen = true;
  
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  
  logout() {
    this.auth.logout();
  }
}
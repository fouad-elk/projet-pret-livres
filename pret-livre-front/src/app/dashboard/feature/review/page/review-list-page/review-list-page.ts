import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReviewService } from '../../service/review.service';
import { AppRoutes } from '../../../../../shared/routes/enum';
import { RoleService } from '../../../../../security/service/role.service';
import { AuthService } from '../../../../../security/service/auth.service';

@Component({
  selector: 'app-review-list-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './review-list-page.html',
  styleUrl: './review-list-page.scss'
})
export class ReviewListPage implements OnInit {
  private reviewService = inject(ReviewService);
  private router = inject(Router);
  private authService = inject(AuthService);
  roleService = inject(RoleService);

  reviews = this.reviewService.reviews;
  loading = this.reviewService.loading;
  error = this.reviewService.error;
  
  // Nom de l'utilisateur connecté pour vérifier la propriété des avis
  currentUserName = '';

  ngOnInit(): void {
    this.loadReviews();
    // Récupérer le nom de l'utilisateur connecté depuis le localStorage
    this.currentUserName = localStorage.getItem('user_name') || '';
    console.log('👤 Utilisateur connecté:', this.currentUserName);
  }

  loadReviews(): void {
    this.reviewService.list().subscribe();
  }

  createReview(): void {
    this.router.navigate([AppRoutes.REVIEW_CREATE]);
  }

  viewDetail(id: string): void {
    this.router.navigate([`${AppRoutes.REVIEW_DETAIL}/${id}`]);
  }

  editReview(id: string): void {
    this.router.navigate([`${AppRoutes.REVIEW_EDIT}/${id}`]);
  }

  deleteReview(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet avis ?')) {
      this.reviewService.delete(id).subscribe({
        next: (success) => {
          if (success) {
            alert('Avis supprimé avec succès');
            this.loadReviews();
          }
        },
        error: (err) => {
          console.error('Erreur lors de la suppression:', err);
          alert('Erreur lors de la suppression de l\'avis');
        }
      });
    }
  }

  getStars(rating: number): string {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  // Vérifier si l'avis appartient à l'utilisateur connecté
  isOwnReview(nomRedacteur: string): boolean {
    // Comparaison insensible à la casse et aux espaces
    const reviewAuthor = (nomRedacteur || '').trim().toLowerCase();
    const currentUser = (this.currentUserName || '').trim().toLowerCase();
    const isOwn = reviewAuthor === currentUser;
    console.log(`🔍 Vérif avis: "${nomRedacteur}" ("${reviewAuthor}") === "${this.currentUserName}" ("${currentUser}") → ${isOwn}`);
    return isOwn;
  }
}

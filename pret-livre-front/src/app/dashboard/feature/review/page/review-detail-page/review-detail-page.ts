import { Component, OnInit, inject, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReviewService, Review } from '../../service/review.service';
import { AppRoutes } from '../../../../../shared/routes/enum';
import { RoleService } from '../../../../../security/service/role.service';

@Component({
  selector: 'app-review-detail-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './review-detail-page.html',
  styleUrl: './review-detail-page.scss'
})
export class ReviewDetailPage implements OnInit {
  @Input() id!: string;

  private reviewService = inject(ReviewService);
  private router = inject(Router);
  roleService = inject(RoleService);

  review = signal<Review | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);
  
  // Nom de l'utilisateur connecté pour vérifier la propriété de l'avis
  currentUserName = '';

  ngOnInit(): void {
    this.loadReview();
    // Récupérer le nom de l'utilisateur connecté depuis le localStorage
    this.currentUserName = localStorage.getItem('user_name') || '';
    console.log('👤 [DETAIL] Utilisateur connecté:', this.currentUserName);
    console.log('👤 [DETAIL] Est admin?', this.roleService.isAdmin());
  }

  loadReview(): void {
    this.loading.set(true);
    this.error.set(null);

    this.reviewService.getReviewById(this.id).subscribe({
      next: (review) => {
        this.review.set(review);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        this.error.set('Impossible de charger les détails de l\'avis');
        this.loading.set(false);
      }
    });
  }

  onBack(): void {
    this.router.navigate([AppRoutes.REVIEW_LIST]);
  }

  onEdit(): void {
    this.router.navigate([`${AppRoutes.REVIEW_EDIT}/${this.id}`]);
  }

  onDelete(): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer cet avis ?`)) {
      this.reviewService.delete(this.id).subscribe({
        next: (success) => {
          if (success) {
            alert('Avis supprimé avec succès');
            this.router.navigate([AppRoutes.REVIEW_LIST]);
          }
        },
        error: (err) => {
          console.error(err);
          alert('Erreur lors de la suppression');
        }
      });
    }
  }

  getStars(rating: number): string {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  // Vérifier si l'avis appartient à l'utilisateur connecté
  isOwnReview(): boolean {
    const review = this.review();
    if (!review) {
      console.log('🔍 [DETAIL] Pas d\'avis chargé');
      return false;
    }
    // Comparaison insensible à la casse et aux espaces
    const reviewAuthor = (review.nom_redacteur || '').trim().toLowerCase();
    const currentUser = (this.currentUserName || '').trim().toLowerCase();
    const isOwn = reviewAuthor === currentUser;
    console.log(`🔍 [DETAIL] Vérif: "${review.nom_redacteur}" ("${reviewAuthor}") === "${this.currentUserName}" ("${currentUser}") → ${isOwn}`);
    return isOwn;
  }
}

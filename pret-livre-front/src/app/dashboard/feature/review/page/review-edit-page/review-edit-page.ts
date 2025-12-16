import { Component, OnInit, inject, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ReviewService, ReviewUpdateDto } from '../../service/review.service';
import { BookService } from '../../../book/service/book.service';
import { AppRoutes } from '../../../../../shared/routes/enum';

@Component({
  selector: 'app-review-edit-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './review-edit-page.html',
  styleUrl: './review-edit-page.scss'
})
export class ReviewEditPage implements OnInit {
  @Input() id!: string;

  private fb = inject(FormBuilder);
  private reviewService = inject(ReviewService);
  private bookService = inject(BookService);
  private router = inject(Router);

  reviewForm: FormGroup;
  books$ = this.bookService.books;
  ratings = [1, 2, 3, 4, 5];
  loading = signal(true);

  constructor() {
    this.reviewForm = this.fb.group({
      livreId: ['', Validators.required],
      note: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
      commentaire: ['', [Validators.required, Validators.minLength(10)]],
      nom_redacteur: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.bookService.list().subscribe();
    
    if (this.id) {
      this.loadReview();
    }
  }

  loadReview(): void {
    this.reviewService.getReviewById(this.id).subscribe({
      next: (review) => {
        if (review) {
          this.reviewForm.patchValue({
            livreId: review.livre?.id || '',
            note: review.note,
            commentaire: review.commentaire,
            nom_redacteur: review.nom_redacteur
          });
          this.loading.set(false);
        }
      },
      error: (err) => {
        console.error('Erreur lors du chargement:', err);
        alert('Erreur lors du chargement de l\'avis');
        this.router.navigate([AppRoutes.REVIEW_LIST]);
      }
    });
  }

  onSubmit(): void {
    if (this.reviewForm.valid) {
      const reviewData: ReviewUpdateDto = {
        livreId: this.reviewForm.value.livreId,
        note: this.reviewForm.value.note,
        commentaire: this.reviewForm.value.commentaire,
        nom_redacteur: this.reviewForm.value.nom_redacteur
      };

      this.reviewService.update(this.id, reviewData).subscribe({
        next: (result) => {
          if (result) {
            alert('Avis modifié avec succès !');
            this.router.navigate([AppRoutes.REVIEW_LIST]);
          }
        },
        error: (err) => {
          console.error('Erreur lors de la modification:', err);
          alert('Erreur lors de la modification de l\'avis');
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate([AppRoutes.REVIEW_LIST]);
  }

  getStars(rating: number): string {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}
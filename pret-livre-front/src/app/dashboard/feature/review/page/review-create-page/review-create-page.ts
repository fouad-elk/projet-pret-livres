import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ReviewService, ReviewCreateDto } from '../../service/review.service';
import { BookService } from '../../../book/service/book.service';
import { AppRoutes } from '../../../../../shared/routes/enum';

@Component({
  selector: 'app-review-create-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './review-create-page.html',
  styleUrl: './review-create-page.scss'
})
export class ReviewCreatePage implements OnInit {
  private fb = inject(FormBuilder);
  private reviewService = inject(ReviewService);
  private bookService = inject(BookService);
  private router = inject(Router);

  reviewForm: FormGroup;
  books$ = this.bookService.books;
  ratings = [1, 2, 3, 4, 5];
  currentUserName: string = '';

  constructor() {
    // Récupérer le nom de l'utilisateur connecté depuis le localStorage
    this.currentUserName = localStorage.getItem('user_name') || '';
    console.log('👤 [CREATE] Utilisateur connecté:', this.currentUserName);

    this.reviewForm = this.fb.group({
      livreId: ['', Validators.required],
      note: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
      commentaire: ['', [Validators.required, Validators.minLength(10)]],
      nom_redacteur: [this.currentUserName, Validators.required]
    });

  
    this.reviewForm.get('nom_redacteur')?.disable();
  }

  ngOnInit(): void {
    this.bookService.list().subscribe();
  }

  onSubmit(): void {
    if (this.reviewForm.valid) {
      
      const reviewData: ReviewCreateDto = {
        livreId: this.reviewForm.value.livreId,
        note: this.reviewForm.value.note,
        commentaire: this.reviewForm.value.commentaire,
        nom_redacteur: this.currentUserName 
      };

      console.log('📤 [CREATE] Envoi au backend:', reviewData);

      this.reviewService.create(reviewData).subscribe({
        next: (result) => {
          if (result) {
            alert('Avis créé avec succès !');
            this.router.navigate([AppRoutes.REVIEW_LIST]);
          }
        },
        error: (err) => {
          console.error('❌ Erreur lors de la création:', err);
          alert('Erreur lors de la création de l\'avis');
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

import { Injectable, inject, signal, computed, effect } from '@angular/core';
import { Observable, map, tap, catchError, of } from 'rxjs';
import { ApiService } from '../../../../shared/api/service/api.service';
import { ApiURI } from '../../../../shared/routes/enum';
import { Book } from '../../book/service/book.service';

export interface Review {
  id: string;
  livre: Book;
  note: number;
  commentaire: string;
  nom_redacteur: string;
}

export interface ReviewCreateDto {
  livreId: string;
  note: number;
  commentaire: string;
  nom_redacteur: string;
}

export interface ReviewUpdateDto {
  livreId?: string;
  note?: number;
  commentaire?: string;
  nom_redacteur?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private api = inject(ApiService);
  
  currentReview = signal<Review | null>(null);
  reviews = signal<Review[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  
  // Computed - Statistiques
  reviewsCount = computed(() => this.reviews().length);
  averageRating = computed(() => {
    const reviews = this.reviews();
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.note, 0);
    return Math.round((sum / reviews.length) * 10) / 10; // Arrondi à 1 décimale
  });
  
  // Effect - Logger
  private reviewChangeLogger = effect(() => {
    console.log(`⭐ Total avis: ${this.reviewsCount()}`);
    console.log(`📊 Note moyenne: ${this.averageRating()}/5`);
  });

  list(): Observable<Review[]> {
    this.loading.set(true);
    this.error.set(null);
    
    return this.api.get(ApiURI.REVIEW_LIST).pipe(
      map(response => {
        if (response.result && response.data) {
          const reviews = response.data.data || response.data || [];
          return reviews;
        }
        return [];
      }),
      tap(reviews => {
        this.reviews.set(reviews);
        this.loading.set(false);
      }),
      catchError(error => {
        console.error('Erreur lors du chargement:', error);
        this.error.set('Erreur lors du chargement des avis');
        this.loading.set(false);
        return of([]);
      })
    );
  }

  getReviewById(id: string): Observable<Review | null> {
    return this.api.get(`${ApiURI.REVIEW_DETAIL}/${id}`).pipe(
      map(response => {
        if (response.result && response.data) {
          return response.data.data || response.data;
        }
        return null;
      }),
      tap(review => {
        this.currentReview.set(review);
      })
    );
  }

  create(dto: ReviewCreateDto): Observable<Review | null> {
    return this.api.post(ApiURI.REVIEW_CREATE, dto).pipe(
      map(response => response.result ? (response.data.data || response.data) : null)
    );
  }

  update(id: string, dto: ReviewUpdateDto): Observable<Review | null> {
    return this.api.patch(`${ApiURI.REVIEW_UPDATE}/${id}`, dto).pipe(
      map(response => response.result ? (response.data.data || response.data) : null)
    );
  }

  delete(id: string): Observable<boolean> {
    return this.api.delete(`${ApiURI.REVIEW_DELETE}/${id}`).pipe(
      map(response => response.result)
    );
  }
}
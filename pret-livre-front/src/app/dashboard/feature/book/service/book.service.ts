import { Injectable, inject, signal, computed, effect } from '@angular/core';
import { Observable, map, tap, catchError, of } from 'rxjs';
import { ApiService } from '../../../../shared/api/service/api.service';
import { ApiURI } from '../../../../shared/routes/enum';

export enum GenreLivre {
  ROMAN = 'ROMAN',
  ESSAI = 'ESSAI',
  BD = 'BD',
  SF = 'SF',
  FANTASY = 'FANTASY',
  POLICIER = 'POLICIER',
  AUTRE = 'AUTRE'
}

export interface Book {
  id: string;
  titre: string;
  auteur: string;
  genre: GenreLivre;
  disponible: boolean;
  owner?: {
    id: string;
    nom: string;
    email: string;
  } | null;
}

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private api = inject(ApiService);
  
  currentBook = signal<Book | null>(null);
  books = signal<Book[]>([]);
  
  booksCount = computed(() => this.books().length);
  availableBooksCount = computed(() => 
    this.books().filter(b => b.disponible).length
  );
  borrowedBooksCount = computed(() => 
    this.books().filter(b => !b.disponible).length
  );
  
  booksByGenre = computed(() => {
    const byGenre: { [key: string]: number } = {};
    this.books().forEach(book => {
      byGenre[book.genre] = (byGenre[book.genre] || 0) + 1;
    });
    return byGenre;
  });
  
  private bookChangeLogger = effect(() => {
    console.log(`📚 Total livres: ${this.booksCount()}`);
    console.log(`✅ Disponibles: ${this.availableBooksCount()}`);
    console.log(`📖 Empruntés: ${this.borrowedBooksCount()}`);
  });

  list(): Observable<Book[]> {
    return this.api.get(ApiURI.BOOK_LIST).pipe(
      map(response => {
        if (response.result && response.data) {
          const books = response.data.data || response.data || [];
          return books;
        }
        return [];
      }),
      tap(books => {
        this.books.set(books);
      }),
      catchError(error => {
        console.error('Erreur lors du chargement:', error);
        return of([]);
      })
    );
  }

  getBookById(id: string): Observable<Book | null> {
    return this.api.get(`${ApiURI.BOOK_DETAIL}/${id}`).pipe(
      map(response => {
        if (response.result && response.data) {
          return response.data.data || response.data;
        }
        return null;
      }),
      tap(book => {
        this.currentBook.set(book);
      })
    );
  }

  create(book: Omit<Book, 'id'>): Observable<any> {
    return this.api.post(ApiURI.BOOK_CREATE, book);
  }

  update(id: string, book: Partial<Book>): Observable<any> {
    return this.api.patch(`${ApiURI.BOOK_UPDATE}/${id}`, book);
  }

  delete(id: string): Observable<boolean> {
    return this.api.delete(`${ApiURI.BOOK_DELETE}/${id}`).pipe(
      map(response => response.result)
    );
  }
}

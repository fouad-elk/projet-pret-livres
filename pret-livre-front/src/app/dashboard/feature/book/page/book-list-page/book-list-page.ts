import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BookService, Book } from '../../service/book.service';
import { RoleService } from '../../../../../security/service/role.service';

@Component({
  selector: 'app-book-list-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-list-page.html',
  styleUrls: ['./book-list-page.scss']
})
export class BookListPageComponent implements OnInit {
  private bookService = inject(BookService);
  private router = inject(Router);
  roleService = inject(RoleService);

  books = signal<Book[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading.set(true);
    this.error.set(null);

    this.bookService.list().subscribe({
      next: (books) => {
        this.books.set(books);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.error.set('Impossible de charger les livres');
        this.loading.set(false);
      }
    });
  }

  viewBook(id: string): void {
    this.router.navigate(['/dashboard/book/detail', id]);
  }

  editBook(id: string): void {
    this.router.navigate(['/dashboard/book/edit', id]);
  }

  deleteBook(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
      this.bookService.delete(id).subscribe({
        next: (success) => {
          if (success) {
            this.loadBooks();
          }
        },
        error: (err) => {
          console.error('Erreur lors de la suppression:', err);
          alert('Erreur lors de la suppression du livre');
        }
      });
    }
  }

  createBook(): void {
    this.router.navigate(['/dashboard/book/create']);
  }

  getGenreLabel(genre: string): string {
    const labels: { [key: string]: string } = {
      'ROMAN': 'Roman',
      'ESSAI': 'Essai',
      'BD': 'Bande Dessinée',
      'SF': 'Science-Fiction',
      'FANTASY': 'Fantasy',
      'POLICIER': 'Policier',
      'AUTRE': 'Autre'
    };
    return labels[genre] || genre;
  }
}

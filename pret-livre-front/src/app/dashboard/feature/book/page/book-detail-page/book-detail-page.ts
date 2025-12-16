import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { BookService, Book } from '../../service/book.service';
import { RoleService } from '../../../../../security/service/role.service';

@Component({
  selector: 'app-book-detail-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-detail-page.html',
  styleUrls: ['./book-detail-page.scss']
})
export class BookDetailPageComponent implements OnInit {
  private bookService = inject(BookService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  roleService = inject(RoleService);

  book = signal<Book | null>(null);
  loading = signal<boolean>(true);
  bookId: string = '';

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id') || '';
    if (this.bookId) {
      this.loadBook();
    }
  }

  loadBook(): void {
    this.bookService.getBookById(this.bookId).subscribe({
      next: (book) => {
        this.book.set(book);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erreur lors du chargement:', err);
        this.loading.set(false);
        alert('Erreur lors du chargement du livre');
        this.router.navigate(['/dashboard/book']);
      }
    });
  }

  onEdit(): void {
    this.router.navigate(['/dashboard/book/edit', this.bookId]);
  }

  onDelete(): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
      this.bookService.delete(this.bookId).subscribe({
        next: (success) => {
          if (success) {
            alert('Livre supprimé avec succès !');
            this.router.navigate(['/dashboard/book']);
          }
        },
        error: (err) => {
          console.error('Erreur lors de la suppression:', err);
          alert('Erreur lors de la suppression du livre');
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/dashboard/book']);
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

  getInitial(titre: string): string {
    return titre ? titre.charAt(0).toUpperCase() : '?';
  }
}

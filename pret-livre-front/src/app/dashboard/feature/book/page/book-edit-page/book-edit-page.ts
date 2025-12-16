import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { BookService, GenreLivre } from '../../service/book.service';
import { AlertDialogComponent, AlertType } from '../../../../../shared/components/alert-dialog/alert-dialog.component';

@Component({
  selector: 'app-book-edit-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AlertDialogComponent],
  templateUrl: './book-edit-page.html',
  styleUrls: ['./book-edit-page.scss']
})
export class BookEditPageComponent implements OnInit {
  private fb = inject(FormBuilder);
  private bookService = inject(BookService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // Alert dialog properties
  showAlert = false;
  alertType: AlertType = 'error';
  alertTitle = '';
  alertMessage = '';
  alertButtonText = 'OK';

  bookForm: FormGroup;
  genres = Object.values(GenreLivre);
  bookId: string = '';
  loading = true;

  constructor() {
    this.bookForm = this.fb.group({
      titre: ['', [Validators.required, Validators.minLength(2)]],
      auteur: ['', [Validators.required, Validators.minLength(2)]],
      genre: [GenreLivre.AUTRE, Validators.required],
      disponible: [true]
    });
  }

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id') || '';
    if (this.bookId) {
      this.loadBook();
    }
  }

  loadBook(): void {
    this.bookService.getBookById(this.bookId).subscribe({
      next: (book) => {
        if (book) {
          this.bookForm.patchValue({
            titre: book.titre,
            auteur: book.auteur,
            genre: book.genre,
            disponible: book.disponible
          });
          this.loading = false;
        }
      },
      error: (err) => {
        console.error('Erreur lors du chargement:', err);
        this.displayAlert('error', 'Erreur', 'Impossible de charger les informations du livre.', 'Retour');
        setTimeout(() => {
          this.router.navigate(['/dashboard/book']);
        }, 2000);
      }
    });
  }

  onSubmit(): void {
    if (this.bookForm.valid) {
      this.bookService.update(this.bookId, this.bookForm.value).subscribe({
        next: (response) => {
          console.log('Réponse complète:', response);
          
          // ✅ Vérifier si la requête a réussi
          if (response && response.result === true) {
            this.displayAlert('success', 'Succès !', 'Le livre a été modifié avec succès.', 'Super !');
            setTimeout(() => {
              this.router.navigate(['/dashboard/book']);
            }, 1500);
          } else if (response && response.result === false) {
            // ❌ Erreur retournée par l'API (403, 401, etc.)
            console.error('Erreur API:', response);
            
            let errorMessage = response.message || 'Erreur lors de la modification du livre';
            this.displayAlert('error', 'Accès refusé !', errorMessage, 'Compris');
          }
        },
        error: (err) => {
          // Erreur réseau ou autre erreur non gérée
          console.error('Erreur réseau:', err);
          this.displayAlert('error', 'Erreur de connexion', 'Impossible de se connecter au serveur.', 'OK');
        }
      });
    }
  }

  displayAlert(type: AlertType, title: string, message: string, buttonText: string = 'OK'): void {
    this.alertType = type;
    this.alertTitle = title;
    this.alertMessage = message;
    this.alertButtonText = buttonText;
    this.showAlert = true;
  }

  onAlertClosed(): void {
    this.showAlert = false;
  }

  onCancel(): void {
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
}

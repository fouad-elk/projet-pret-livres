import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BookService, GenreLivre } from '../../service/book.service';
import { AlertDialogComponent, AlertType } from '../../../../../shared/components/alert-dialog/alert-dialog.component';

@Component({
  selector: 'app-book-create-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AlertDialogComponent],
  templateUrl: './book-create-page.html',
  styleUrls: ['./book-create-page.scss']
})
export class BookCreatePageComponent {
  private fb = inject(FormBuilder);
  private bookService = inject(BookService);
  private router = inject(Router);

  bookForm: FormGroup;
  genres = Object.values(GenreLivre);

  // Alert dialog properties
  showAlert = false;
  alertType: AlertType = 'error';
  alertTitle = '';
  alertMessage = '';
  alertButtonText = 'OK';

  constructor() {
    this.bookForm = this.fb.group({
      titre: ['', [Validators.required, Validators.minLength(2)]],
      auteur: ['', [Validators.required, Validators.minLength(2)]],
      genre: [GenreLivre.AUTRE, Validators.required],
      disponible: [true]
    });
  }

  onSubmit(): void {
    if (this.bookForm.valid) {
      this.bookService.create(this.bookForm.value).subscribe({
        next: (response) => {
          console.log('Réponse complète:', response);
          
          // ✅ Vérifier si la requête a réussi
          if (response && response.result === true) {
            this.displayAlert('success', 'Succès !', 'Le livre a été créé avec succès.', 'Super !');
            setTimeout(() => {
              this.router.navigate(['/dashboard/book']);
            }, 1500);
          } else if (response && response.result === false) {
            // ❌ Erreur retournée par l'API (403, 401, etc.)
            console.error('Erreur API:', response);
            
            let errorMessage = response.message || 'Erreur lors de la création du livre';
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

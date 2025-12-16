import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LoanService, StatutPret } from '../../service/loan.service';
import { AppRoutes } from '../../../../../shared/routes/enum';
import { RoleService } from '../../../../../security/service/role.service';

@Component({
  selector: 'app-loan-list-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loan-list-page.html',
  styleUrl: './loan-list-page.scss'
})
export class LoanListPage implements OnInit {
  private loanService = inject(LoanService);
  private router = inject(Router);
  roleService = inject(RoleService);

  // Utiliser directement les signaux du service
  loans = this.loanService.loans;
  loading = this.loanService.loading;
  error = this.loanService.error;

  ngOnInit(): void {
    this.loadLoans();
  }

  loadLoans(): void {
    this.loanService.list().subscribe();
  }

  createLoan(): void {
    this.router.navigate([AppRoutes.LOAN_CREATE]);
  }

  viewDetail(id: string): void {
    this.router.navigate([`${AppRoutes.LOAN_DETAIL}/${id}`]);
  }

  editLoan(id: string): void {
    this.router.navigate([`${AppRoutes.LOAN_EDIT}/${id}`]);
  }

  deleteLoan(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce prêt ?')) {
      this.loanService.delete(id).subscribe({
        next: (success) => {
          if (success) {
            alert('Prêt supprimé avec succès');
            this.loadLoans();
          }
        },
        error: (err) => {
          console.error('Erreur lors de la suppression:', err);
          alert('Erreur lors de la suppression du prêt');
        }
      });
    }
  }

  getStatutLabel(statut: StatutPret): string {
    const labels: { [key: string]: string } = {
      'EN_COURS': 'En cours',
      'RENDU': 'Rendu',
      'EN_RETARD': 'En retard'
    };
    return labels[statut] || statut;
  }

  getStatutClass(statut: StatutPret): string {
    const classes: { [key: string]: string } = {
      'EN_COURS': 'badge-info',
      'RENDU': 'badge-success',
      'EN_RETARD': 'badge-danger'
    };
    return classes[statut] || '';
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR');
  }
}

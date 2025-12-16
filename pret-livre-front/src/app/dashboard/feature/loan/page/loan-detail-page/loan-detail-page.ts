import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { LoanService, Loan, StatutPret } from '../../service/loan.service';
import { AppRoutes } from '../../../../../shared/routes/enum';
import { RoleService } from '../../../../../security/service/role.service';

@Component({
  selector: 'app-loan-detail-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loan-detail-page.html',
  styleUrl: './loan-detail-page.scss'
})
export class LoanDetailPage implements OnInit {
  private loanService = inject(LoanService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  roleService = inject(RoleService);

  loan = signal<Loan | null>(null);
  loading = signal<boolean>(true);
  loanId: string = '';

  ngOnInit(): void {
    this.loanId = this.route.snapshot.paramMap.get('id') || '';
    if (this.loanId) {
      this.loadLoan();
    }
  }

  loadLoan(): void {
    this.loanService.getLoanById(this.loanId).subscribe({
      next: (loan) => {
        this.loan.set(loan);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erreur:', err);
        alert('Erreur lors du chargement du prêt');
        this.router.navigate([AppRoutes.LOAN_LIST]);
      }
    });
  }

  editLoan(): void {
    this.router.navigate([`${AppRoutes.LOAN_EDIT}/${this.loanId}`]);
  }

  deleteLoan(): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce prêt ?')) {
      this.loanService.delete(this.loanId).subscribe({
        next: (success) => {
          if (success) {
            alert('Prêt supprimé avec succès');
            this.router.navigate([AppRoutes.LOAN_LIST]);
          }
        },
        error: (err) => {
          console.error('Erreur lors de la suppression:', err);
          alert('Erreur lors de la suppression du prêt');
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate([AppRoutes.LOAN_LIST]);
  }

  formatDate(date: string | undefined): string 
  {  
    if (!date) return '-';  
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
}

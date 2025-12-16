import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { LoanService, StatutPret } from '../../service/loan.service';
import { BookService } from '../../../book/service/book.service';
import { MemberService } from '../../../member/service/member.service';
import { AppRoutes } from '../../../../../shared/routes/enum';

@Component({
  selector: 'app-loan-edit-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './loan-edit-page.html',
  styleUrl: './loan-edit-page.scss'
})
export class LoanEditPage implements OnInit {
  private fb = inject(FormBuilder);
  private loanService = inject(LoanService);
  private bookService = inject(BookService);
  private memberService = inject(MemberService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  loanForm: FormGroup;
  books$ = this.bookService.books;
  members$ = this.memberService.members;
  statuts = Object.values(StatutPret);
  loanId: string = '';
  loading = signal(true);
  errorMessage = signal<string>(''); // 🔥 AJOUTÉ

  constructor() {
    this.loanForm = this.fb.group({
      livreId: ['', Validators.required],
      amiId: ['', Validators.required],
      datePret: ['', Validators.required],
      dateRetourPrevu: ['', Validators.required],
      dateRetourEffectif: [''],
      statut: [StatutPret.EN_COURS, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loanId = this.route.snapshot.paramMap.get('id') || '';
    
    this.bookService.list().subscribe();
    this.memberService.list().subscribe();
    
    if (this.loanId) {
      this.loadLoan();
    }
  }

  loadLoan(): void {
    this.loanService.getLoanById(this.loanId).subscribe({
      next: (loan) => {
        if (loan) {
          this.loanForm.patchValue({
            livreId: loan.livre?.id || '',
            amiId: loan.ami?.id || '',
            datePret: loan.datePret ? loan.datePret.split('T')[0] : '',
            dateRetourPrevu: loan.dateRetourPrevu ? loan.dateRetourPrevu.split('T')[0] : '',
            dateRetourEffectif: loan.dateRetourEffectif ? loan.dateRetourEffectif.split('T')[0] : '',
            statut: loan.statut
          });
          this.loading.set(false);
        }
      },
      error: (err) => {
        console.error('Erreur lors du chargement:', err);
        this.errorMessage.set('Erreur lors du chargement du prêt');
      }
    });
  }

  onSubmit(): void {
    this.errorMessage.set(''); // 🔥 AJOUTÉ : Réinitialiser

    if (!this.loanForm.valid) {
      this.errorMessage.set('Veuillez remplir tous les champs requis');
      return;
    }

    // 🔥 AJOUTÉ : Vérifier si statut EN_RETARD
    if (this.loanForm.value.statut === StatutPret.EN_RETARD) {
      this.errorMessage.set('Le statut "En retard" est automatique. Choisissez "En cours" ou "Rendu".');
      return;
    }

    // 🔥 AJOUTÉ : Vérifier si date dans le passé
    const dateRetour = this.loanForm.value.dateRetourPrevu;
    const today = new Date().toISOString().slice(0, 10);
    
    if (dateRetour && dateRetour < today) {
      this.errorMessage.set(`La date de retour (${dateRetour}) ne peut pas être dans le passé.`);
      return;
    }

    const formValue = this.loanForm.value;
    
    const loan = {
      livre: this.books$().find(b => b.id === formValue.livreId)!,
      ami: this.members$().find(m => m.id === formValue.amiId)!,
      datePret: formValue.datePret,
      dateRetourPrevu: formValue.dateRetourPrevu,
      dateRetourEffectif: formValue.dateRetourEffectif || null,
      statut: formValue.statut
    };

    this.loanService.update(this.loanId, loan).subscribe({
      next: (result) => {
        if (result) {
          this.router.navigate([AppRoutes.LOAN_LIST]);
        }
      },
      error: (err) => {
        // 🔥 MODIFIÉ : Afficher le message d'erreur
        this.errorMessage.set(err.error?.message || 'Erreur lors de la modification du prêt');
      }
    });
  }

  onCancel(): void {
    this.router.navigate([AppRoutes.LOAN_LIST]);
  }

  getStatutLabel(statut: StatutPret): string {
    const labels: { [key: string]: string } = {
      'EN_COURS': 'En cours',
      'RENDU': 'Rendu',
      'EN_RETARD': 'En retard'
    };
    return labels[statut] || statut;
  }
}
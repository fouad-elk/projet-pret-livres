import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoanService, StatutPret, LoanCreateDto } from '../../service/loan.service';
import { BookService } from '../../../book/service/book.service';
import { MemberService } from '../../../member/service/member.service';
import { AppRoutes } from '../../../../../shared/routes/enum';

@Component({
  selector: 'app-loan-create-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './loan-create-page.html',
  styleUrl: './loan-create-page.scss'
})
export class LoanCreatePage implements OnInit {
  private fb = inject(FormBuilder);
  private loanService = inject(LoanService);
  private bookService = inject(BookService);
  private memberService = inject(MemberService);
  private router = inject(Router);

  loanForm: FormGroup;
  books$ = this.bookService.books;
  members$ = this.memberService.members;
  statuts = Object.values(StatutPret);

  constructor() {
    this.loanForm = this.fb.group({
      livreId: ['', Validators.required],
      amiId: ['', Validators.required],
      dateRetourPrevu: ['', Validators.required],
      statut: [StatutPret.EN_COURS, Validators.required]
    });
  }

  ngOnInit(): void {
    this.bookService.list().subscribe();
    this.memberService.list().subscribe();
  }

  onSubmit(): void {
    if (this.loanForm.valid) {
      const loanData: LoanCreateDto = {
        livreId: this.loanForm.value.livreId,
        amiId: this.loanForm.value.amiId,
        dateRetourPrevu: this.loanForm.value.dateRetourPrevu,
        statut: this.loanForm.value.statut
      };

      console.log('📤 Envoi au backend:', loanData);

      this.loanService.create(loanData).subscribe({
        next: (result) => {
          if (result) {
            alert('Prêt créé avec succès !');
            this.router.navigate([AppRoutes.LOAN_LIST]);
          }
        },
        error: (err) => {
          console.error('❌ Erreur lors de la création:', err);
          alert('Erreur lors de la création du prêt');
        }
      });
    }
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
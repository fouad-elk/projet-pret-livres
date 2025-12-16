import { Injectable, inject, signal, computed, effect } from '@angular/core';
import { Observable, map, tap, catchError, of } from 'rxjs';
import { ApiService } from '../../../../shared/api/service/api.service';
import { ApiURI } from '../../../../shared/routes/enum';
import { Member } from '../../member/service/member.service';
import { Book } from '../../book/service/book.service';

export enum StatutPret {
  EN_COURS = 'EN_COURS',
  RENDU = 'RENDU',
  EN_RETARD = 'EN_RETARD'
}

export interface Loan {
  id: string;
  livre: Book;
  ami: Member;
  datePret: string;
  dateRetourPrevu: string;
  dateRetourEffectif?: string | null;
  statut: StatutPret;
}


export interface LoanCreateDto {
  livreId: string;
  amiId: string;
  dateRetourPrevu: string;
  statut: StatutPret;
}

export interface LoanUpdateDto {
  livreId?: string;
  amiId?: string;
  dateRetourPrevu?: string;
  statut?: StatutPret;
}

@Injectable({
  providedIn: 'root'
})
export class LoanService {
  private api = inject(ApiService);
  
  currentLoan = signal<Loan | null>(null);
  loans = signal<Loan[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  
  // Computed - Statistiques
  loansCount = computed(() => this.loans().length);
  activeLoansCount = computed(() => 
    this.loans().filter(l => l.statut === StatutPret.EN_COURS).length
  );
  returnedLoansCount = computed(() => 
    this.loans().filter(l => l.statut === StatutPret.RENDU).length
  );
  lateLoansCount = computed(() => 
    this.loans().filter(l => l.statut === StatutPret.EN_RETARD).length
  );
  
  // Effect - Logger
  private loanChangeLogger = effect(() => {
    console.log(`📋 Total prêts: ${this.loansCount()}`);
    console.log(`🔄 En cours: ${this.activeLoansCount()}`);
    console.log(`✅ Rendus: ${this.returnedLoansCount()}`);
    console.log(`⚠️ En retard: ${this.lateLoansCount()}`);
  });

  list(): Observable<Loan[]> {
    this.loading.set(true);
    this.error.set(null);
    
    return this.api.get(ApiURI.LOAN_LIST).pipe(
      map(response => {
        if (response.result && response.data) {
          const loans = response.data.data || response.data || [];
          return loans;
        }
        return [];
      }),
      tap(loans => {
        this.loans.set(loans);
        this.loading.set(false);
      }),
      catchError(error => {
        console.error('Erreur lors du chargement:', error);
        this.error.set('Erreur lors du chargement des prêts');
        this.loading.set(false);
        return of([]);
      })
    );
  }

  getLoanById(id: string): Observable<Loan | null> {
    return this.api.get(`${ApiURI.LOAN_DETAIL}/${id}`).pipe(
      map(response => {
        if (response.result && response.data) {
          return response.data.data || response.data;
        }
        return null;
      }),
      tap(loan => {
        this.currentLoan.set(loan);
      })
    );
  }

  create(dto: LoanCreateDto): Observable<Loan | null> {
    return this.api.post(ApiURI.LOAN_CREATE, dto).pipe(
      map(response => response.result ? (response.data.data || response.data) : null)
    );
  }

  update(id: string, dto: LoanUpdateDto): Observable<Loan | null> {
    return this.api.patch(`${ApiURI.LOAN_UPDATE}/${id}`, dto).pipe(
      map(response => response.result ? (response.data.data || response.data) : null)
    );
  }

  delete(id: string): Observable<boolean> {
    return this.api.delete(`${ApiURI.LOAN_DELETE}/${id}`).pipe(
      map(response => response.result)
    );
  }
}
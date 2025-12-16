import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MemberService } from '../../../feature/member/service/member.service';
import { BookService } from '../../../feature/book/service/book.service';
import { LoanService } from '../../../feature/loan/service/loan.service';

@Component({
  selector: 'app-dashboard-home-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-home-page.html',
  styleUrl: './dashboard-home-page.scss'
})
export class DashboardHomePage implements OnInit {
  private memberService = inject(MemberService);
  private bookService = inject(BookService);
  private loanService = inject(LoanService);
  
  userName = signal('');
  userEmail = signal('');
  
  // Utiliser computed pour les statistiques
  booksCount = computed(() => this.bookService.booksCount());
  membersCount = computed(() => this.memberService.membersCount());
  activeLoansCount = computed(() => this.loanService.activeLoansCount());
  returnedLoansCount = computed(() => this.loanService.returnedLoansCount());
  
  stats = computed(() => [
    { icon: '📚', label: 'Livres', value: this.booksCount().toString(), color: '#4158D0' },
    { icon: '👥', label: 'Membres', value: this.membersCount().toString(), color: '#C850C0' },
    { icon: '📋', label: 'Prêts actifs', value: this.activeLoansCount().toString(), color: '#e9c46a' },
    { icon: '✅', label: 'Retours', value: this.returnedLoansCount().toString(), color: '#2ecc71' }
  ]);
  
  ngOnInit() {
    const email = localStorage.getItem('user_email') || 'Utilisateur';
    this.userEmail.set(email);
    this.userName.set(email.split('@')[0]);
    
    // Charger toutes les données
    this.loadStats();
  }
  
  loadStats() {
    this.bookService.list().subscribe();
    this.memberService.list().subscribe();
    this.loanService.list().subscribe();
  }
}
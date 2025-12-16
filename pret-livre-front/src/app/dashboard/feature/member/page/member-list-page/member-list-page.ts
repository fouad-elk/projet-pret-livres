import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MemberService, Member } from '../../service/member.service';
import { RoleService } from '../../../../../security/service/role.service';

@Component({
  selector: 'app-member-list-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './member-list-page.html',
  styleUrl: './member-list-page.scss'
})
export class MemberListPage implements OnInit {
  private memberService = inject(MemberService);
  roleService = inject(RoleService);
  
  // Utilisation de signaux
  membres = signal<Member[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit() {
    console.log('🚀 Component initialized!');
    this.loadMembres();
  }

  loadMembres() {
    this.loading.set(true);
    this.error.set(null);
    
    console.log('🔍 Appel de list()...');
    
    this.memberService.list().subscribe({
      next: (data) => {
        console.log('✅ Données reçues:', data);
        this.membres.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        this.error.set('Erreur lors du chargement des membres');
        this.loading.set(false);
      }
    });
  }

  deleteMembre(id: string) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce membre ?')) {
      this.memberService.delete(id).subscribe({
        next: (success) => {
          if (success) {
            this.loadMembres();
          }
        },
        error: (err) => console.error(err)
      });
    }
  }
}

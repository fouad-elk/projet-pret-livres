import { Component, OnInit, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MemberService, Member } from '../../service/member.service';
import { RoleService } from '../../../../../security/service/role.service';

@Component({
  selector: 'app-member-detail-page',
  standalone: true,
  imports: [CommonModule],  
  templateUrl: './member-detail-page.html',
  styleUrl: './member-detail-page.scss'
})
export class MemberDetailPage implements OnInit {
  @Input() id!: string;

  private memberService = inject(MemberService);
  private router = inject(Router);
  roleService = inject(RoleService);

  membre: Member | null = null;
  loading = true;
  error: string | null = null;

  ngOnInit() {
    this.loadMember();
  }

  loadMember() {
    this.loading = true;
    this.error = null;

    this.memberService.getMemberById(this.id).subscribe({
      next: (member) => {
        this.membre = member;
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        this.error = 'Impossible de charger les détails de l\'ami';
        this.loading = false;
      }
    });
  }

  onBack() {
    this.router.navigate(['/dashboard/member']);
  }

  onEdit() {
    this.router.navigate(['/dashboard/member/edit', this.id]);
  }

  onDelete() {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ${this.membre?.nom} ?`)) 
      {
      this.memberService.delete(this.id).subscribe({
        next: (success) => {
          if (success) {
            this.router.navigate(['/dashboard/member']);
          }
        },
        error: (err) => console.error(err)
      });
    }
  }
}

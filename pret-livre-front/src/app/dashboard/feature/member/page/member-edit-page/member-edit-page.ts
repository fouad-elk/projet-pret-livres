import { Component, OnInit, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MemberService } from '../../service/member.service';

@Component({
  selector: 'app-member-edit-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './member-edit-page.html',
  styleUrl: './member-edit-page.scss'
})
export class MemberEditPage implements OnInit {
  @Input() id!: string;

  private fb = inject(FormBuilder);
  private memberService = inject(MemberService);
  private router = inject(Router);

  memberForm!: FormGroup;
  loading = false;
  loadingData = true;
  error: string | null = null;

  ngOnInit() {
    this.memberForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]]
    });

    this.loadMember();
  }

  loadMember() {
    this.loadingData = true;
    this.memberService.getMemberById(this.id).subscribe({
      next: (member) => {
        if (member) {
          this.memberForm.patchValue({
            nom: member.nom,
            email: member.email
          });
        }
        this.loadingData = false;
      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        this.error = 'Impossible de charger les données de l\'ami';
        this.loadingData = false;
      }
    });
  }

  onSubmit() {
    if (this.memberForm.invalid) {
      this.memberForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = null;

    this.memberService.update(this.id, this.memberForm.value).subscribe({
      next: (member) => {
        if (member) {
          console.log('✅ Ami modifié:', member);
          this.router.navigate(['/dashboard/member']);
        } else {
          this.error = 'Erreur lors de la modification';
          this.loading = false;
        }
      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        this.error = 'Erreur lors de la modification de l\'ami';
        this.loading = false;
      }
    });
  }

  onCancel() {
    this.router.navigate(['/dashboard/member']);
  }

  get nom() {
    return this.memberForm.get('nom');
  }

  get email() {
    return this.memberForm.get('email');
  }
}
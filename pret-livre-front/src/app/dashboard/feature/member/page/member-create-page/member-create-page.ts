import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MemberService } from '../../service/member.service';

@Component({
  selector: 'app-member-create-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './member-create-page.html',
  styleUrl: './member-create-page.scss'
})
export class MemberCreatePage implements OnInit {
  private fb = inject(FormBuilder);
  private memberService = inject(MemberService);
  private router = inject(Router);

  memberForm!: FormGroup;
  loading = false;
  error: string | null = null;

  ngOnInit() {
    this.memberForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit() {
    if (this.memberForm.invalid) {
      this.memberForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = null;

    this.memberService.create(this.memberForm.value).subscribe({
      next: (member) => {
        if (member) {
          console.log('✅ Ami créé:', member);
          this.router.navigate(['/dashboard/member']);
        } else {
          this.error = 'Erreur lors de la création';
          this.loading = false;
        }
      },
      error: (err) => {
        console.error('❌ Erreur:', err);
        this.error = 'Erreur lors de la création de l\'ami';
        this.loading = false;
      }
    });
  }

  onCancel() {
    this.router.navigate(['/dashboard/member']);
  }

  // Helpers pour les erreurs de validation
  get nom() {
    return this.memberForm.get('nom');
  }

  get email() {
    return this.memberForm.get('email');
  }
}

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { AuthService } from '../../service/auth.service';
import { InputComponent } from '../../../shared/ui/form/component/input/input';
import { AUTH_ERRORS, getAuthError } from '../../MessageErreurConstant/auth-errors.constant';
import { logFormErrors } from '../../../shared/validation/util/form-validation.util';
import { Language } from '../../../shared/core/enum/language.enum';

@Component({
  standalone: true,
  selector: 'app-sign-up-page',
  templateUrl: './sign-up-page.html',
  styleUrls: ['./sign-up-page.scss'],
  imports: [CommonModule, ReactiveFormsModule, InputComponent, TranslatePipe]
})
export class SignUpPage {
  title = 'Créer un compte';
  subTitle = 'security-feature.sign-up-page.subtitle'; // ✅ Clé de traduction au lieu du texte
  isLoading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  
  Language = Language;

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private translate = inject(TranslateService);

  signupForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  });

  get(key: string): FormControl {
    return this.signupForm.get(key) as FormControl;
  }
  
  changeLanguage(lang: Language): void {
    this.translate.use(lang);
  }

  passwordsMatch(): boolean {
    const password = this.signupForm.get('password')?.value;
    const confirmPassword = this.signupForm.get('confirmPassword')?.value;
    return password === confirmPassword;
  }

  signUp(): void {
    if (this.signupForm.invalid) {
      logFormErrors(this.signupForm);
      this.signupForm.markAllAsTouched();
      return;
    }
    
    if (!this.passwordsMatch()) {
      this.errorMessage = AUTH_ERRORS.PASSWORD_MISMATCH.defaultMessage;
      return;
    }
    
    if (this.isLoading) {
      return;
    }
    
    this.isLoading = true;
    this.errorMessage = null;
    this.successMessage = null;

    const { name, email, password } = this.signupForm.getRawValue();
    
    this.auth.signup({ name, email, password }).subscribe({
      next: (success) => {
        this.isLoading = false;
        if (success) {
          this.successMessage = 'Compte créé avec succès ! Redirection...';
          this.signupForm.reset();
          setTimeout(() => {
            this.router.navigate(['/account/signin']);
          }, 2000);
        } else {
          this.errorMessage = AUTH_ERRORS.GENERIC_ERROR.defaultMessage;
        }
      },
      error: (err) => {
        this.isLoading = false;
        const authError = getAuthError(err);
        this.errorMessage = authError.defaultMessage;
        console.error('Signup error:', err);
      }
    });
  }

  goToSignIn(): void {
    this.router.navigate(['/account/signin']);
  }
}

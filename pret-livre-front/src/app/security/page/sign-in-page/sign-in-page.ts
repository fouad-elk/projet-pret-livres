import { Component, inject, OnInit, OnDestroy } from '@angular/core';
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
  selector: 'app-sign-in-page',
  templateUrl: './sign-in-page.html',
  styleUrls: ['./sign-in-page.scss'],
  imports: [CommonModule, ReactiveFormsModule, InputComponent, TranslatePipe]  
})
export class SignInPage implements OnInit, OnDestroy {
  title = 'Bibliothèque';
  subTitle = 'security-feature.sign-in-page.subtitle'; // ✅ Clé de traduction au lieu du texte
  isLoading = false;
  errorMessage: string | null = null;
  
  Language = Language;

  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private translate = inject(TranslateService);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]],
  });

  ngOnInit(): void {
    this.loginForm.reset({ email: '', password: '' });
    this.errorMessage = null;
    
    setTimeout(() => {
      this.loginForm.patchValue({ email: '', password: '' });
      this.loginForm.markAsUntouched();
      this.loginForm.markAsPristine();
    }, 100);
  }

  ngOnDestroy(): void {
 this.loginForm.reset();
  }

  get(key: string): FormControl {
    return this.loginForm.get(key) as FormControl;
  }

  changeLanguage(lang: Language): void {
  this.translate.use(lang);
  }

  signIn(): void {
    if (this.loginForm.invalid) {
      logFormErrors(this.loginForm);
    this.loginForm.markAllAsTouched();
      return;
    }
    
    if (this.isLoading) {
      return;
  }
 
    this.isLoading = true;
    this.errorMessage = null;

    const credentials = this.loginForm.getRawValue();
    
    this.auth.login(credentials).subscribe({
      next: (ok) => {
        this.isLoading = false;
   if (ok) {
          this.loginForm.reset();
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMessage = AUTH_ERRORS.INVALID_CREDENTIALS.defaultMessage;
}
      },
    error: (err) => {
        this.isLoading = false;
        const authError = getAuthError(err);
        this.errorMessage = authError.defaultMessage;
        console.error('Login error:', err);
      }
    });
  }

  goToSignUp(): void {
    this.router.navigate(['/account/signup']);
  }
}

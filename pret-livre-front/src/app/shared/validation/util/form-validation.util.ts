import { FormGroup, ValidationErrors } from '@angular/forms';
import { WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map, tap } from 'rxjs';
import { FormError, GetAllFormErrorsFn, HandleValueChangeFn } from '../types/form-error.type';

// !!!!!! YOU NEED TO CALL THIS IN CONSTRUCTOR COMPONENT !!!!!!!!! BECAUSE OF TAKEUNTILDESTROYED
// https://indepth.dev/posts/1518/takeuntildestroy-in-angular-v16
export const handleFormError: HandleValueChangeFn = (form: FormGroup, signal: WritableSignal<FormError[]>): void => {
  form.valueChanges
    .pipe(
      // that's mean kill this observer when component is destroyed
      takeUntilDestroyed(),
      // transform the value to FormError array
      map(() => getFormValidationErrors(form)),
      // send signal with new errors
      tap((errors: FormError[]) => signal.set(errors)))
    .subscribe();
};

// Adaptations of this code:
// https://gist.github.com/JohannesHoppe/e8d07d63fc345a5fdfdf4fc4989ef2e4
export const getFormValidationErrors: GetAllFormErrorsFn = (form: FormGroup): FormError[] => {
  const result: FormError[] = [];
  
  Object.keys(form.controls).forEach(key => {
    const controlErrors: ValidationErrors | null = form.get(key)!.errors;
    
    if (controlErrors) {
      Object.keys(controlErrors).forEach(keyError => {
        result.push({
          control: key,
          error: keyError,
          value: controlErrors[keyError]
        });
      });
    }
  });
  
  return result;
};

// Fonction pour obtenir un message d'erreur lisible
export const getErrorMessage = (error: FormError): string => {
  const errorMessages: Record<string, (control: string, value: any) => string> = {
    required: (control) => `Le champ "${control}" est obligatoire`,
    email: (control) => `Le champ "${control}" doit être une adresse email valide`,
    minlength: (control, value) => `Le champ "${control}" doit contenir au moins ${value.requiredLength} caractères`,
    maxlength: (control, value) => `Le champ "${control}" ne peut pas dépasser ${value.requiredLength} caractères`,
    min: (control, value) => `Le champ "${control}" doit être supérieur ou égal à ${value.min}`,
    max: (control, value) => `Le champ "${control}" doit être inférieur ou égal à ${value.max}`,
    pattern: (control) => `Le champ "${control}" a un format invalide`
  };

  const messageFn = errorMessages[error.error];
  return messageFn ? messageFn(error.control, error.value) : `Erreur de validation sur "${error.control}"`;
};

// Fonction pour afficher toutes les erreurs d'un formulaire dans la console
export const logFormErrors = (form: FormGroup): void => {
  const errors = getFormValidationErrors(form);
  
  if (errors.length === 0) {
    console.log('✅ Formulaire valide');
    return;
  }
  
  console.group('❌ Erreurs de validation du formulaire');
  errors.forEach(error => {
    console.log(`• ${getErrorMessage(error)}`);
  });
  console.groupEnd();
};
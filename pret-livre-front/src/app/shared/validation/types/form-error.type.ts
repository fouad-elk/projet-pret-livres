import { FormGroup } from '@angular/forms';
import { WritableSignal } from '@angular/core';

export interface FormError {
  control: string;
  error: string;
  value: any;
}

export type GetAllFormErrorsFn = (form: FormGroup) => FormError[];

export type HandleValueChangeFn = (form: FormGroup, signal: WritableSignal<FormError[]>) => void;
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './input.html',
  styleUrl: './input.scss'
})
export class InputComponent {
togglePasswordVisibility() {
throw new Error('Method not implemented.');
}  
  @Input({required: true}) title!: string;
  @Input({required: false}) placeholder: string = 'Entrez votre texte';
  @Input({required: false}) type: string = 'text';
  @Input({required: false}) autocomplete: string = 'off';
  @Input({required: true}) control!: FormControl; 
randomId: any;
showPassword: any;
}
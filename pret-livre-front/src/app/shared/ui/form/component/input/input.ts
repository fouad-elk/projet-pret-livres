import { Component, Input, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-input',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './input.html',
  styleUrls: ['./input.scss']
})
export class InputComponent implements OnInit {
  @Input() title: string = '';
  @Input() placeholder: string = '';
  @Input() type: string = 'text';
  @Input() control!: FormControl;
  
  randomId: string = '';
  showPassword: boolean = false;  

  
  ngOnInit(): void {
    this.randomId = `input-${Math.random().toString(36).substring(2, 11)}`;
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
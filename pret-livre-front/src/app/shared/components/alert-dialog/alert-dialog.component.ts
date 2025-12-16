import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AlertType = 'error' | 'warning' | 'success' | 'info';

@Component({
  selector: 'app-alert-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="alert-overlay" *ngIf="isVisible" (click)="onClose()">
      <div class="alert-dialog" (click)="$event.stopPropagation()" [ngClass]="'alert-' + type">
        <div class="alert-header">
          <div class="alert-icon">
            <span *ngIf="type === 'error'">🚫</span>
            <span *ngIf="type === 'warning'">⚠️</span>
            <span *ngIf="type === 'success'">✅</span>
            <span *ngIf="type === 'info'">ℹ️</span>
          </div>
          <h2 class="alert-title">{{ title }}</h2>
        </div>
        
        <div class="alert-content">
          <p class="alert-message">{{ message }}</p>
        </div>
        
        <div class="alert-footer">
          <button class="alert-button" (click)="onClose()">
            {{ buttonText }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .alert-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      animation: fadeIn 0.2s ease-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .alert-dialog {
      background: white;
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      max-width: 500px;
      width: 90%;
      overflow: hidden;
      animation: slideUp 0.3s ease-out;
    }

    @keyframes slideUp {
      from {
        transform: translateY(50px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .alert-header {
      padding: 24px 24px 16px;
      text-align: center;
      border-bottom: 1px solid #f0f0f0;
    }

    .alert-icon {
      font-size: 64px;
      margin-bottom: 16px;
      animation: bounce 0.5s ease-out;
    }

    @keyframes bounce {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.1);
      }
    }

    .alert-title {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
      color: #1a1a1a;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    }

    .alert-content {
      padding: 24px;
    }

    .alert-message {
      margin: 0;
      font-size: 16px;
      line-height: 1.6;
      color: #4a4a4a;
      text-align: center;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    }

    .alert-footer {
      padding: 16px 24px 24px;
      display: flex;
      justify-content: center;
    }

    .alert-button {
      padding: 12px 48px;
      font-size: 16px;
      font-weight: 600;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .alert-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
    }

    .alert-button:active {
      transform: translateY(0);
    }

    /* Styles par type d'alerte */
    .alert-error .alert-button {
      background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
      color: white;
    }

    .alert-error .alert-title {
      color: #e74c3c;
    }

    .alert-warning .alert-button {
      background: linear-gradient(135deg, #f39c12 0%, #e67e22 100%);
      color: white;
    }

    .alert-warning .alert-title {
      color: #f39c12;
    }

    .alert-success .alert-button {
      background: linear-gradient(135deg, #27ae60 0%, #229954 100%);
      color: white;
    }

    .alert-success .alert-title {
      color: #27ae60;
    }

    .alert-info .alert-button {
      background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
      color: white;
    }

    .alert-info .alert-title {
      color: #3498db;
    }

    /* Responsive */
    @media (max-width: 600px) {
      .alert-dialog {
        width: 95%;
        margin: 20px;
      }

      .alert-icon {
        font-size: 48px;
      }

      .alert-title {
        font-size: 20px;
      }

      .alert-message {
        font-size: 14px;
      }
    }
  `]
})
export class AlertDialogComponent {
  @Input() isVisible = false;
  @Input() type: AlertType = 'error';
  @Input() title = 'Attention';
  @Input() message = '';
  @Input() buttonText = 'OK';
  @Output() closed = new EventEmitter<void>();

  onClose(): void {
    this.isVisible = false;
    this.closed.emit();
  }
}

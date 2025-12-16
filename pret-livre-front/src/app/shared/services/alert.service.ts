import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface AlertConfig {
  type: 'error' | 'warning' | 'success' | 'info';
  title: string;
  message: string;
  buttonText?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  private alertSubject = new Subject<AlertConfig>();
  alert$ = this.alertSubject.asObservable();

  showError(message: string, title: string = 'Accès refusé'): void {
    this.alertSubject.next({
      type: 'error',
      title: title,
      message: message,
      buttonText: 'Compris'
    });
  }

  showWarning(message: string, title: string = 'Attention'): void {
    this.alertSubject.next({
      type: 'warning',
      title: title,
      message: message,
      buttonText: 'OK'
    });
  }

  showSuccess(message: string, title: string = 'Succès'): void {
    this.alertSubject.next({
      type: 'success',
      title: title,
      message: message,
      buttonText: 'Super !'
    });
  }

  showInfo(message: string, title: string = 'Information'): void {
    this.alertSubject.next({
      type: 'info',
      title: title,
      message: message,
      buttonText: 'OK'
    });
  }
}

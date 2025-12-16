import { Injectable, signal, effect } from '@angular/core';
import { environment } from '@env';
import { Token } from '../model/token.model';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  token = signal<Token>(this.getToken());
  private tokenSaveHandler = effect(() => this.handleTokenChange(this.token()));
  
  setToken(token: Token): void {
    if (token.token.trim().length > 0) {
      this.token.set({...token, isEmpty: false});
    } else {
      this.token.set(this.getEmpty());
    }
  }
  
  private handleTokenChange(token: Token): void {
    if (!token.isEmpty) {
      localStorage.setItem(environment.TOKEN_KEY, JSON.stringify(token));  
    } else {
      localStorage.removeItem(environment.TOKEN_KEY);  
    }
  }

  
  private getToken(): Token {
    const str = localStorage.getItem(environment.TOKEN_KEY); 
    if (!str) return this.getEmpty(); 
    
    try {
      return JSON.parse(str) as Token;
    } catch {
      return this.getEmpty();  
    }
  }
  
  private getEmpty(): Token {
    return {token: '', refreshToken: '', isEmpty: true}; 
  }
}
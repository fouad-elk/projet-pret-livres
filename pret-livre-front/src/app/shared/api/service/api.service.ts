import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from '@env';
import { ApiResponse } from  '@api';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseURL: string = environment.apiURL;
  private readonly http = inject(HttpClient);

  get(partURL: string): Observable<ApiResponse> {
    return this.handle(this.http.get(`${this.baseURL}${partURL}`));
  }

  post(partURL: string, payload: any): Observable<ApiResponse> {
    return this.handle(this.http.post(`${this.baseURL}${partURL}`, payload));
  }

  put(partURL: string, payload: any): Observable<ApiResponse> {
    return this.handle(this.http.put(`${this.baseURL}${partURL}`, payload));
  }

  patch(partURL: string, payload: any): Observable<ApiResponse> {
    return this.handle(this.http.patch(`${this.baseURL}${partURL}`, payload));
  }


  delete(partURL: string): Observable<ApiResponse> {
    return this.handle(this.http.delete(`${this.baseURL}${partURL}`));
  }

  private handle(obs: Observable<any>): Observable<ApiResponse> {
    return obs.pipe(
      map((response: any) => this.successHandler(response)),
      catchError((error: HttpErrorResponse) => of(this.errorHandler(error)))
    );
  }

  private errorHandler(httpError: HttpErrorResponse): ApiResponse {
    return {
      result: false,
      code: httpError.status.toString(),
      errorCode: httpError.error?.code,  
      data: null,
      paramError: (httpError.status === 400),
      message: httpError.error?.message || httpError.message || 'Une erreur est survenue'
    };
  }

  private successHandler(response: any): ApiResponse {
    // Si la réponse est déjà au format ApiResponse, on la retourne
    if (response && typeof response.result !== 'undefined') {
      return {
        ...response,
        paramError: response.paramError || false,
        message: response.message || 'Succès'
      };
    }
    
    
    return {
      result: true,
      code: '200',
      errorCode: 'OK',
      data: response,
      paramError: false,
      message: 'Succès'
    };
  }
}
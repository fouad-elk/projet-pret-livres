import { HttpErrorResponse, HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

export type AddTokenHeaderFn = (req: HttpRequest<any>, token: string) => HttpRequest<any>;
export type HttpInterceptorHandlerFn = (error: HttpErrorResponse, req: HttpRequest<any>, next: HttpHandlerFn) => Observable<any>;
export type HttpInterceptorCommonErrorHandlerFn = (error: HttpErrorResponse) => Observable<any>;
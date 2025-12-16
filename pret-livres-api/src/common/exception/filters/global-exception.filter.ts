import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiResponse, fail } from '../api-response';
import { ApiErrorCode } from '../api-error-code';
import { QueryFailedError } from 'typeorm';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<Request>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const resp = exception.getResponse() as any;

      if (status === HttpStatus.BAD_REQUEST && resp && resp.message) {
        const payload: ApiResponse = fail(
          ApiErrorCode.ECHEC_VALIDATION,
          'Validation échouée',
          resp.message,
          req.originalUrl,
        );
        return res.status(status).json(payload);
      }

      if (resp && typeof resp === 'object' && 'success' in resp) {
        return res.status(status).json({ ...resp, path: req.originalUrl });
      }

      const payload: ApiResponse = fail(
        this.mapStatusToCode(status),
        typeof resp === 'string' ? resp : (resp?.message ?? 'Erreur'),
        resp?.errors,
        req.originalUrl,
      );
      return res.status(status).json(payload);
    }

    if (exception instanceof QueryFailedError) {
      const payload: ApiResponse = fail(
        ApiErrorCode.CONTRAINTE_BD,
        'Erreur base de données',
        (exception as any).detail || (exception as any).message,
        req.originalUrl,
      );
      return res.status(HttpStatus.BAD_REQUEST).json(payload);
    }

    const payload: ApiResponse = fail(
      ApiErrorCode.ERREUR_INTERNE,
      'Erreur interne du serveur',
      { message: (exception as any)?.message || 'Unknown error' },
      req.originalUrl,
    );
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(payload);
  }

  private mapStatusToCode(status: number): ApiErrorCode {
    switch (status) {
      case HttpStatus.UNAUTHORIZED: return ApiErrorCode.NON_AUTORISE;
      case HttpStatus.FORBIDDEN:    return ApiErrorCode.INTERDIT;
      case HttpStatus.NOT_FOUND:    return ApiErrorCode.NON_TROUVE;
      case HttpStatus.CONFLICT:     return ApiErrorCode.CONFLIT;
      case HttpStatus.BAD_REQUEST:  return ApiErrorCode.REQUETE_INVALIDE;
      default:                      return ApiErrorCode.ERREUR_INTERNE;
    }
  }
}

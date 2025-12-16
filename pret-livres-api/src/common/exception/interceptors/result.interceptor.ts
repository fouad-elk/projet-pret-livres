import { CallHandler, ExecutionContext, Injectable, NestInterceptor, Logger } from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { ApiErrorCode } from '../api-error-code';
import { isNil } from 'lodash';

@Injectable()
export class ResultInterceptor implements NestInterceptor {
  private readonly logger = new Logger(ResultInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const path = ctx.getRequest().route.path;
    
    return next
      .handle()
      .pipe(
        map((response: any) => {
          return {
            code: this.map(path),
            data: response,
            success: true,
            timestamp: new Date().toISOString()
          };
        })
      );
  }

  map(path: string): ApiErrorCode {
    this.logger.log(`path ${path}`);
    
    const baseUrl = process.env.APP_BASE_URL || 'api';
    const part = path
      .replace(`/${baseUrl}`, '')
      .split('/')
      .filter(s => s.length > 0)
      .slice(0, 2)
      .map(s => s.toUpperCase());

    const code = ApiErrorCode[`${part.join('_')}_SUCCESS` as keyof typeof ApiErrorCode];
    return isNil(code) ? ApiErrorCode.OK : code;
  }
}
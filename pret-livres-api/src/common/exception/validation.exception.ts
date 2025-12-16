import { HttpException } from '@nestjs/common';
import { ValidationError } from 'class-validator';
import { ApiErrorCode } from './api-error-code'; // CORRIGE: enlève le "./"
import { isNil } from 'lodash';

export class ValidationException extends HttpException {
  constructor(errors: ValidationError[]) {
    super({
      code: ApiErrorCode.PAYLOAD_IS_NOT_VALID,
      data: errors.map((e) => validationErrorToApiCode(e)).flat(), 
      success: false
    }, 499);
  }
}

export const validationErrorToApiCode = (error: ValidationError): ApiErrorCode[] => {
  return Object.keys(error.constraints || {}).map((k: string) => {
    const code = ApiErrorCode[`${camelToSnake(error.property)}_${camelToSnake(k)}` as keyof typeof ApiErrorCode];
    return isNil(code) ? ApiErrorCode.PAYLOAD_PARAM_IS_MISSING : code;
  });
};

export const camelToSnake = (str: string): string => {
  return str.replace(/([A-Z])/g, " $1").split(' ').join('_').toUpperCase();
};
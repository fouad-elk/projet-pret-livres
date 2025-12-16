import { ApiException } from '../common/exception/api-exception';
import { ApiErrorCode } from '../common/exception/api-error-code';

export class NoTokenFoundedException extends ApiException {
  constructor() { super(ApiErrorCode.NO_TOKEN, 401); }
}

export class UserNotFoundException extends ApiException {
  constructor() { super(ApiErrorCode.USER_NOT_FOUND, 404); }
}

export class TokenExpiredException extends ApiException {
  constructor() { super(ApiErrorCode.TOKEN_EXPIRED, 401); }
}

export class SignupException extends ApiException {
  constructor() { super(ApiErrorCode.SIGNUP_ERROR, 400); }
}

export class CredentialDeleteException extends ApiException {
  constructor() { super(ApiErrorCode.CREDENTIAL_DELETE_ERROR, 400); }
}

export class UserAlreadyExistException extends ApiException {
  constructor() { super(ApiErrorCode.USER_ALREADY_EXIST, 409); }
}

export class TokenGenerationException extends ApiException {
  constructor() { super(ApiErrorCode.TOKEN_GEN_ERROR, 500); }
}

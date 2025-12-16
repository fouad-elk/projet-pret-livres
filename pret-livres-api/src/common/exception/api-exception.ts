import { HttpException, HttpStatus } from '@nestjs/common';
import { ApiResponse, fail } from './api-response';
import { ApiErrorCode } from './api-error-code';

const DEFAULT_MESSAGES: Record<string, string> = {
  [ApiErrorCode.NON_TROUVE]: 'Ressource introuvable',
  [ApiErrorCode.REQUETE_INVALIDE]: 'Requête invalide',
  [ApiErrorCode.CONFLIT]: 'Conflit de données',
  [ApiErrorCode.NON_AUTORISE]: 'Authentification requise',
  [ApiErrorCode.INTERDIT]: 'Accès interdit',
  [ApiErrorCode.CONTRAINTE_BD]: 'Erreur base de données',
  [ApiErrorCode.ERREUR_INTERNE]: 'Erreur interne du serveur',
  [ApiErrorCode.NO_TOKEN]: 'Aucun token fourni',
  [ApiErrorCode.USER_NOT_FOUND]: 'Utilisateur non trouvé',
  [ApiErrorCode.TOKEN_EXPIRED]: 'Token expiré',
  [ApiErrorCode.SIGNUP_ERROR]: "Erreur lors de l'inscription",
  [ApiErrorCode.CREDENTIAL_DELETE_ERROR]: 'Erreur lors de la suppression du compte',
  [ApiErrorCode.USER_ALREADY_EXIST]: 'Utilisateur déjà existant',
  [ApiErrorCode.TOKEN_GEN_ERROR]: 'Erreur lors de la génération du token',
};

export class ApiException extends HttpException {
  constructor(
    code: ApiErrorCode,
    status: HttpStatus,
    message?: string,
    errors?: any,
    path?: string,
  ) {
    const body: ApiResponse = fail(
      code,
      message ?? DEFAULT_MESSAGES[code] ?? code,
      errors,
      path,
    );
    super(body, status);
  }

  static notFound(message?: string) {
    return new ApiException(ApiErrorCode.NON_TROUVE, HttpStatus.NOT_FOUND, message);
  }
  static badRequest(message?: string, errors?: any) {
    return new ApiException(ApiErrorCode.REQUETE_INVALIDE, HttpStatus.BAD_REQUEST, message, errors);
  }
  static conflict(message?: string, errors?: any) {
    return new ApiException(ApiErrorCode.CONFLIT, HttpStatus.CONFLICT, message, errors);
  }
  static unauthorized(message?: string) {
    return new ApiException(ApiErrorCode.NON_AUTORISE, HttpStatus.UNAUTHORIZED, message);
  }
  static forbidden(message?: string) {
    return new ApiException(ApiErrorCode.INTERDIT, HttpStatus.FORBIDDEN, message);
  }
  static dbConstraint(message?: string, errors?: any) {
    return new ApiException(ApiErrorCode.CONTRAINTE_BD, HttpStatus.BAD_REQUEST, message, errors);
  }
  static internal(message?: string, errors?: any) {
    return new ApiException(ApiErrorCode.ERREUR_INTERNE, HttpStatus.INTERNAL_SERVER_ERROR, message, errors);
  }
}

export { ApiErrorCode };

export interface AuthError {
  code: string;
  messageKey: string;
  defaultMessage: string;
}

// ✅ Définir les clés possibles
type AuthErrorCode = 
  | 'INVALID_CREDENTIALS'
  | 'EMAIL_EXISTS'
  | 'NETWORK_ERROR'
  | 'SERVER_ERROR'
  | 'GENERIC_ERROR'
  | 'PASSWORD_MISMATCH'
  | 'WEAK_PASSWORD'
  | 'INVALID_EMAIL';

// ✅ Utiliser le type pour le Record
export const AUTH_ERRORS: Record<AuthErrorCode, AuthError> = {
  INVALID_CREDENTIALS: {
    code: 'INVALID_CREDENTIALS',
    messageKey: 'AUTH.ERRORS.INVALID_CREDENTIALS',
    defaultMessage: 'Identifiants incorrects. Veuillez vérifier votre e-mail et mot de passe.'
  },
  EMAIL_EXISTS: {
    code: 'EMAIL_EXISTS',
    messageKey: 'AUTH.ERRORS.EMAIL_EXISTS',
    defaultMessage: 'Cet email existe déjà'
  },
  NETWORK_ERROR: {
    code: 'NETWORK_ERROR',
    messageKey: 'AUTH.ERRORS.NETWORK_ERROR',
    defaultMessage: 'Erreur de connexion. Vérifiez votre connexion internet.'
  },
  SERVER_ERROR: {
    code: 'SERVER_ERROR',
    messageKey: 'AUTH.ERRORS.SERVER_ERROR',
    defaultMessage: 'Une erreur serveur est survenue. Veuillez réessayer.'
  },
  GENERIC_ERROR: {
    code: 'GENERIC_ERROR',
    messageKey: 'AUTH.ERRORS.GENERIC_ERROR',
    defaultMessage: 'Une erreur est survenue. Veuillez réessayer.'
  },
  PASSWORD_MISMATCH: {
    code: 'PASSWORD_MISMATCH',
    messageKey: 'AUTH.ERRORS.PASSWORD_MISMATCH',
    defaultMessage: 'Les mots de passe ne correspondent pas'
  },
  WEAK_PASSWORD: {
    code: 'WEAK_PASSWORD',
    messageKey: 'AUTH.ERRORS.WEAK_PASSWORD',
    defaultMessage: 'Le mot de passe doit contenir au moins 6 caractères'
  },
  INVALID_EMAIL: {
    code: 'INVALID_EMAIL',
    messageKey: 'AUTH.ERRORS.INVALID_EMAIL',
    defaultMessage: 'Format d\'email invalide'
  }
};


export function getAuthError(error: any): AuthError {
  if (error.status === 401) {
    return AUTH_ERRORS.INVALID_CREDENTIALS;
  }
  
  if (error.status === 409 || error.error?.message?.includes('existe déjà')) {
    return AUTH_ERRORS.EMAIL_EXISTS;
  }
  
  if (error.status === 0) {
    return AUTH_ERRORS.NETWORK_ERROR;
  }
  
  if (error.status >= 500) {
    return AUTH_ERRORS.SERVER_ERROR;
  }
  
  return AUTH_ERRORS.GENERIC_ERROR;
}

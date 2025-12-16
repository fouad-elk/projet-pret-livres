export enum AppNode {
  // Zones principales
  AUTHENTICATED = 'dashboard',
  PUBLIC = 'account',
  
  // Redirections
  REDIRECT_TO_PUBLIC = 'account/signin',
  REDIRECT_TO_AUTHENTICATED = 'dashboard',
  
  // modules métier
  MEMBER = 'member',
  BOOK = 'book',
  LOAN = 'loan',
  REVIEW = 'review',
  
  // Actions communes
  LIST = '',
  CREATE = 'create',
  EDIT = 'edit/:id',
  DETAIL = 'detail/:id',
  
  // Auth
  SIGN_IN = 'signin',
  
  // Fallback
  FALL_BACK = '**'
}
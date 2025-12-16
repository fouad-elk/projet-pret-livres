export enum ApiURI {
// Auth (Système actuel avec table User)
LOGIN = 'auth/login',        
REFRESH_TOKEN = 'auth/refresh', 

  
// User (Système actuel)
USER_CREATE = 'user/create',



  
  // Members (Ami) - CRUD complet
  MEMBER_LIST = 'ami/list',
  MEMBER_DETAIL = 'ami/detail',
  MEMBER_CREATE = 'ami/create',
  MEMBER_UPDATE = 'ami/update',
  MEMBER_DELETE = 'ami/delete',
  
  // Books (Livre) - CRUD complet
  BOOK_LIST = 'livre/list',
  BOOK_DETAIL = 'livre/detail',
  BOOK_CREATE = 'livre/create',
  BOOK_UPDATE = 'livre/update',
  BOOK_DELETE = 'livre/delete',
  
  // Loans (Pret) - CRUD complet 
  LOAN_LIST = 'pret/list',
  LOAN_DETAIL = 'pret/detail',
  LOAN_CREATE = 'pret/create',
  LOAN_UPDATE = 'pret/update',
  LOAN_DELETE = 'pret/delete',
  
  // Reviews (Avis) - CRUD complet 
  REVIEW_LIST = 'avis/list',
  REVIEW_DETAIL = 'avis/detail',
  REVIEW_CREATE = 'avis/create',
  REVIEW_UPDATE = 'avis/update',
  REVIEW_DELETE = 'avis/delete'
}

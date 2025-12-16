import { AppNode } from './node.enum';

export enum AppRoutes {
  // Public
  PUBLIC = `/${AppNode.PUBLIC}`,
  SIGN_IN = `/${AppNode.PUBLIC}/${AppNode.SIGN_IN}`,
  
  // Authenticated (Dashboard)
  DASHBOARD = `/${AppNode.AUTHENTICATED}`,
  
  // Members (Amis)
  MEMBER_LIST = `/${AppNode.AUTHENTICATED}/${AppNode.MEMBER}`,
  MEMBER_CREATE = `/${AppNode.AUTHENTICATED}/${AppNode.MEMBER}/${AppNode.CREATE}`,
  MEMBER_EDIT = `/${AppNode.AUTHENTICATED}/${AppNode.MEMBER}/edit`,
  MEMBER_DETAIL = `/${AppNode.AUTHENTICATED}/${AppNode.MEMBER}/detail`,
  
  // Books (Livres)
  BOOK_LIST = `/${AppNode.AUTHENTICATED}/${AppNode.BOOK}`,
  BOOK_CREATE = `/${AppNode.AUTHENTICATED}/${AppNode.BOOK}/${AppNode.CREATE}`,
  BOOK_EDIT = `/${AppNode.AUTHENTICATED}/${AppNode.BOOK}/edit`,
  BOOK_DETAIL = `/${AppNode.AUTHENTICATED}/${AppNode.BOOK}/detail`,
  
  // Loans (Prêts)
  LOAN_LIST = `/${AppNode.AUTHENTICATED}/${AppNode.LOAN}`,
  LOAN_CREATE = `/${AppNode.AUTHENTICATED}/${AppNode.LOAN}/${AppNode.CREATE}`,
  LOAN_EDIT = `/${AppNode.AUTHENTICATED}/${AppNode.LOAN}/edit`,
  LOAN_DETAIL = `/${AppNode.AUTHENTICATED}/${AppNode.LOAN}/detail`,
  
  // Reviews (Avis)
  REVIEW_LIST = `/${AppNode.AUTHENTICATED}/${AppNode.REVIEW}`,
  REVIEW_CREATE = `/${AppNode.AUTHENTICATED}/${AppNode.REVIEW}/${AppNode.CREATE}`,
  REVIEW_EDIT = `/${AppNode.AUTHENTICATED}/${AppNode.REVIEW}/edit`,
  REVIEW_DETAIL = `/${AppNode.AUTHENTICATED}/${AppNode.REVIEW}/detail`
}
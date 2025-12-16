export interface ApiResponse {
  message: string;
  result: boolean;
  code: string;
  errorCode?: string;
  data: any;
  paramError?: boolean;
}
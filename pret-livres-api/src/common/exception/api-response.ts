// src/common/api-response.ts
export type ApiResponse<T = unknown> = {
  success: boolean;           // true/false
  code: string;               // ex: "OK", "NOT_FOUND", "VALIDATION_FAILED", ...
  message?: string;           // message lisible
  data?: T;                   // payload en cas de succès
  errors?: any;               // détails d'erreur (ex: validation)
  timestamp: string;          // ISO
  path?: string;              // URL
  meta?: any;                 // pagination, etc.
};

export const ok = <T>(data: T, code = 'OK', message?: string, meta?: any): ApiResponse<T> => ({
  success: true,
  code,
  message,
  data,
  meta,
  timestamp: new Date().toISOString(),
});

export const fail = (code: string, message?: string, errors?: any, path?: string): ApiResponse => ({
  success: false,
  code,
  message,
  errors,
  path,
  timestamp: new Date().toISOString(),
});


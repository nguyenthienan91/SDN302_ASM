// API Configuration
// export const API_ROOT = 'http://localhost:8017'
export const API_ROOT = import.meta.env.VITE_API_URL

// HTTP Status Codes
export const HTTP_STATUS = {
  UNAUTHORIZED: 401,
  GONE: 410,
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const

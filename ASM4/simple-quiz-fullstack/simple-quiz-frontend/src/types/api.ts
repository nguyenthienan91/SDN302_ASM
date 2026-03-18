// API request types
export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  password: string
  admin?: boolean
}

// API response types
export interface ApiResponse<T = unknown> {
  data: T
  message?: string
  success?: boolean
}

export interface RefreshTokenResponse {
  accessToken: string
}

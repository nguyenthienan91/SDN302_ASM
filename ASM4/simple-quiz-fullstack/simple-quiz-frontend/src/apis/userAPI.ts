import authorizeAxiosInstance from '~/utils/authorizeAxios'
import type { LoginRequest, RegisterRequest } from '~/types/api'

// POST /v1/users/signup
export const signupAPI = async (data: RegisterRequest) => {
  const response = await authorizeAxiosInstance.post('/v1/users/signup', data)
  return response.data
}

// POST /v1/users/login
export const loginAPI = async (data: LoginRequest) => {
  const response = await authorizeAxiosInstance.post('/v1/users/login', data)

  // Store the accessToken so the request interceptor can attach it
  if (response.data.accessToken) {
    localStorage.setItem('accessToken', response.data.accessToken)
  }

  return response.data
}

// GET /v1/users/logout
export const logoutAPI = async () => {
  const response = await authorizeAxiosInstance.get('/v1/users/logout')
  localStorage.removeItem('accessToken')
  return response.data
}

// GET /v1/users (Admin only)
export const getAllUsersAPI = async () => {
  const response = await authorizeAxiosInstance.get('/v1/users')
  return response.data
}

// GET /v1/users/:userId (Admin only)
export const getUserByIdAPI = async (userId: string) => {
  const response = await authorizeAxiosInstance.get(`/v1/users/${userId}`)
  return response.data
}

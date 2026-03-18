import axios from 'axios'
import type {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios'
import { toast } from 'react-toastify'
import { API_ROOT, HTTP_STATUS } from '~/utils/constants'

// Create Axios instance with default configuration
const authorizeAxiosInstance = axios.create({
  baseURL: API_ROOT,
  timeout: 1000 * 60 * 10, // 10 minutes
})

/**
 * Request Interceptor
 * Attaches the JWT token from localStorage to every request
 */
authorizeAxiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error: AxiosError) => {
    return Promise.reject(error)
  },
)

/**
 * Response Interceptor
 * Centralized error handling with toast notifications
 */
authorizeAxiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  (error: AxiosError) => {
    const status = error.response?.status

    // Unauthorized - clear token and redirect to login
    if (status === HTTP_STATUS.UNAUTHORIZED) {
      localStorage.removeItem('accessToken')
      // Dynamically import store to avoid circular dependency
      import('~/redux/store').then(({ store }) => {
        import('~/redux/user/userSlice').then(({ clearCurrentUser }) => {
          store.dispatch(clearCurrentUser())
        })
      })
      toast.error('Session expired. Please sign in again.', {
        theme: 'colored',
      })
      window.location.href = '/login'
      return Promise.reject(error)
    }

    // Forbidden
    if (status === HTTP_STATUS.FORBIDDEN) {
      toast.error('You are not authorized to perform this action.', {
        theme: 'colored',
      })
      return Promise.reject(error)
    }

    // General error message handling
    const errorMessage =
      (error.response?.data as { message?: string })?.message ||
      error.message ||
      'An unexpected error occurred'

    toast.error(errorMessage, { theme: 'colored' })

    return Promise.reject(error)
  },
)

export default authorizeAxiosInstance

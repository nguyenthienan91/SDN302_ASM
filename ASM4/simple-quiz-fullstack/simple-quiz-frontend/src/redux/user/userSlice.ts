import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
import authorizeAxiosInstance from '~/utils/authorizeAxios'
import { API_ROOT } from '~/utils/constants'
import type {
  UserState,
  LoginResponse,
  LogoutResponse,
  User,
} from '~/types/redux'
import type { LoginRequest, RegisterRequest } from '~/types/api'
import type { RootState } from '~/redux/store'

// Initial state for user slice
const initialState: UserState = {
  currentUser: null,
}

// Login thunk - stores accessToken in localStorage for axios interceptor
export const loginUserAPI = createAsyncThunk<LoginResponse, LoginRequest>(
  'user/loginUserAPI',
  async (data) => {
    const response = await authorizeAxiosInstance.post<LoginResponse>(
      `${API_ROOT}/v1/users/login`,
      data,
    )

    // Store token so the axios request interceptor can attach it
    if (response.data.accessToken) {
      localStorage.setItem('accessToken', response.data.accessToken)
    }

    return response.data
  },
)

// Signup thunk
export const signupUserAPI = createAsyncThunk<
  { success: boolean; message: string; user: User },
  RegisterRequest
>('user/signupUserAPI', async (data) => {
  const response = await authorizeAxiosInstance.post(
    `${API_ROOT}/v1/users/signup`,
    data,
  )
  return response.data
})

// Logout thunk - clears token from localStorage
export const logoutUserAPI = createAsyncThunk<
  LogoutResponse,
  boolean | undefined
>('user/logoutUserAPI', async (showSuccessMessage = true) => {
  const response = await authorizeAxiosInstance.get<LogoutResponse>(
    `${API_ROOT}/v1/users/logout`,
  )

  // Clear token from localStorage
  localStorage.removeItem('accessToken')

  if (showSuccessMessage) {
    toast.success('Logged out successfully!', { theme: 'colored' })
  }

  return response.data
})

// User slice
export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Clear user state (e.g. when session expires in axios interceptor)
    clearCurrentUser: (state) => {
      state.currentUser = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(
        loginUserAPI.fulfilled,
        (state, action: PayloadAction<LoginResponse>) => {
          state.currentUser = action.payload.user
        },
      )
      .addCase(logoutUserAPI.fulfilled, (state) => {
        state.currentUser = null
      })
  },
})

// Actions
export const { clearCurrentUser } = userSlice.actions

// Selectors
export const selectCurrentUser = (state: RootState) => state.user.currentUser

// Reducer export
export const userReducer = userSlice.reducer

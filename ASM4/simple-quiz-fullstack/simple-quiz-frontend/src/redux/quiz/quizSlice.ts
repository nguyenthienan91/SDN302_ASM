import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import authorizeAxiosInstance from '~/utils/authorizeAxios'
import type { Quiz, QuizState } from '~/types/redux'
import type { RootState } from '~/redux/store'

const initialState: QuizState = {
  quizzes: [],
  currentQuiz: null,
  loading: false,
}

// GET /v1/quizzes
export const fetchAllQuizzesAPI = createAsyncThunk<Quiz[], void>(
  'quiz/fetchAllQuizzes',
  async () => {
    const response = await authorizeAxiosInstance.get('/v1/quizzes')
    return response.data
  },
)

// GET /v1/quizzes/:quizId
export const fetchQuizByIdAPI = createAsyncThunk<Quiz, string>(
  'quiz/fetchQuizById',
  async (quizId) => {
    const response = await authorizeAxiosInstance.get(`/v1/quizzes/${quizId}`)
    return response.data
  },
)

// GET /v1/quizzes/:quizId/populate (with optional query/keyword filters)
export const fetchQuizQuestionsFilteredAPI = createAsyncThunk<
  Quiz,
  { quizId: string; q?: string; keyword?: string }
>('quiz/fetchQuizQuestionsFiltered', async ({ quizId, q, keyword }) => {
  const params = new URLSearchParams()
  if (q) params.append('q', q)
  if (keyword) params.append('keyword', keyword)
  const response = await authorizeAxiosInstance.get(
    `/v1/quizzes/${quizId}/populate?${params.toString()}`,
  )
  return response.data
})

// POST /v1/quizzes (Admin)
export const createQuizAPI = createAsyncThunk<
  Quiz,
  { title: string; description?: string; questions?: string[] }
>('quiz/createQuiz', async (data) => {
  const response = await authorizeAxiosInstance.post('/v1/quizzes', data)
  return response.data
})

// PUT /v1/quizzes/:quizId (Admin)
export const updateQuizAPI = createAsyncThunk<
  Quiz,
  {
    quizId: string
    data: { title?: string; description?: string; questions?: string[] }
  }
>('quiz/updateQuiz', async ({ quizId, data }) => {
  const response = await authorizeAxiosInstance.put(
    `/v1/quizzes/${quizId}`,
    data,
  )
  return response.data
})

// DELETE /v1/quizzes/:quizId (Admin)
export const deleteQuizAPI = createAsyncThunk<string, string>(
  'quiz/deleteQuiz',
  async (quizId) => {
    await authorizeAxiosInstance.delete(`/v1/quizzes/${quizId}`)
    return quizId
  },
)

// POST /v1/quizzes/:quizId/questions (Admin) - create questions and add to quiz
export const createQuestionsAndAddToQuizAPI = createAsyncThunk<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  any,
  {
    quizId: string
    data: {
      text: string
      options: string[]
      keywords?: string[]
      correctAnswerIndex: number
    }[]
  }
>('quiz/createQuestionsAndAddToQuiz', async ({ quizId, data }) => {
  const response = await authorizeAxiosInstance.post(
    `/v1/quizzes/${quizId}/questions`,
    data,
  )
  return response.data
})

export const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    clearCurrentQuiz: (state) => {
      state.currentQuiz = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all quizzes
      .addCase(fetchAllQuizzesAPI.pending, (state) => {
        state.loading = true
      })
      .addCase(
        fetchAllQuizzesAPI.fulfilled,
        (state, action: PayloadAction<Quiz[]>) => {
          state.loading = false
          state.quizzes = action.payload
        },
      )
      .addCase(fetchAllQuizzesAPI.rejected, (state) => {
        state.loading = false
      })
      // Fetch quiz by ID
      .addCase(
        fetchQuizByIdAPI.fulfilled,
        (state, action: PayloadAction<Quiz>) => {
          state.currentQuiz = action.payload
        },
      )
      // Fetch filtered quiz
      .addCase(
        fetchQuizQuestionsFilteredAPI.fulfilled,
        (state, action: PayloadAction<Quiz>) => {
          state.currentQuiz = action.payload
        },
      )
      // Create quiz
      .addCase(
        createQuizAPI.fulfilled,
        (state, action: PayloadAction<Quiz>) => {
          state.quizzes.unshift(action.payload)
        },
      )
      // Update quiz
      .addCase(
        updateQuizAPI.fulfilled,
        (state, action: PayloadAction<Quiz>) => {
          const index = state.quizzes.findIndex(
            (q) => q._id === action.payload._id,
          )
          if (index !== -1) {
            state.quizzes[index] = action.payload
          }
        },
      )
      // Delete quiz
      .addCase(
        deleteQuizAPI.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.quizzes = state.quizzes.filter((q) => q._id !== action.payload)
        },
      )
  },
})

export const { clearCurrentQuiz } = quizSlice.actions

// Selectors
export const selectQuizzes = (state: RootState) => state.quiz.quizzes
export const selectCurrentQuiz = (state: RootState) => state.quiz.currentQuiz
export const selectQuizLoading = (state: RootState) => state.quiz.loading

export const quizReducer = quizSlice.reducer

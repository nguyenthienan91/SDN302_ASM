import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import authorizeAxiosInstance from '~/utils/authorizeAxios'
import type { Question, QuestionState } from '~/types/redux'
import type { RootState } from '~/redux/store'

const initialState: QuestionState = {
  questions: [],
  loading: false,
}

// GET /v1/question
export const fetchAllQuestionsAPI = createAsyncThunk<Question[], void>(
  'question/fetchAllQuestions',
  async () => {
    const response = await authorizeAxiosInstance.get('/v1/question')
    // Backend wraps in { success, data }
    return response.data.data
  },
)

// POST /v1/question
export const createQuestionAPI = createAsyncThunk<
  Question,
  {
    text: string
    options: string[]
    keywords?: string[]
    correctAnswerIndex: number
  }
>('question/createQuestion', async (data) => {
  const response = await authorizeAxiosInstance.post('/v1/question', data)
  return response.data
})

// PUT /v1/question/:questionId
export const updateQuestionAPI = createAsyncThunk<
  Question,
  {
    questionId: string
    data: {
      text?: string
      options?: string[]
      keywords?: string[]
      correctAnswerIndex?: number
    }
  }
>('question/updateQuestion', async ({ questionId, data }) => {
  const response = await authorizeAxiosInstance.put(
    `/v1/question/${questionId}`,
    data,
  )
  return response.data
})

// DELETE /v1/question/:questionId
export const deleteQuestionAPI = createAsyncThunk<string, string>(
  'question/deleteQuestion',
  async (questionId) => {
    await authorizeAxiosInstance.delete(`/v1/question/${questionId}`)
    return questionId
  },
)

export const questionSlice = createSlice({
  name: 'question',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch all questions
      .addCase(fetchAllQuestionsAPI.pending, (state) => {
        state.loading = true
      })
      .addCase(
        fetchAllQuestionsAPI.fulfilled,
        (state, action: PayloadAction<Question[]>) => {
          state.loading = false
          state.questions = action.payload
        },
      )
      .addCase(fetchAllQuestionsAPI.rejected, (state) => {
        state.loading = false
      })
      // Create question
      .addCase(
        createQuestionAPI.fulfilled,
        (state, action: PayloadAction<Question>) => {
          state.questions.unshift(action.payload)
        },
      )
      // Update question
      .addCase(
        updateQuestionAPI.fulfilled,
        (state, action: PayloadAction<Question>) => {
          const index = state.questions.findIndex(
            (q) => q._id === action.payload._id,
          )
          if (index !== -1) {
            state.questions[index] = action.payload
          }
        },
      )
      // Delete question
      .addCase(
        deleteQuestionAPI.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.questions = state.questions.filter(
            (q) => q._id !== action.payload,
          )
        },
      )
  },
})

// Selectors
export const selectQuestions = (state: RootState) => state.question.questions
export const selectQuestionLoading = (state: RootState) =>
  state.question.loading

export const questionReducer = questionSlice.reducer

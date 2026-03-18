import authorizeAxiosInstance from '~/utils/authorizeAxios'

// GET /v1/question
export const getAllQuestionsAPI = async () => {
  const response = await authorizeAxiosInstance.get('/v1/question')
  return response.data
}

// GET /v1/question/:questionId
export const getQuestionByIdAPI = async (questionId: string) => {
  const response = await authorizeAxiosInstance.get(
    `/v1/question/${questionId}`,
  )
  return response.data
}

// POST /v1/question
export const createQuestionAPI = async (data: Record<string, unknown>) => {
  const response = await authorizeAxiosInstance.post('/v1/question', data)
  return response.data
}

// POST /v1/question/bulk
export const createManyQuestionsAPI = async (
  data: Record<string, unknown>[],
) => {
  const response = await authorizeAxiosInstance.post('/v1/question/bulk', data)
  return response.data
}

// PUT /v1/question/:questionId
export const updateQuestionAPI = async (
  questionId: string,
  data: Record<string, unknown>,
) => {
  const response = await authorizeAxiosInstance.put(
    `/v1/question/${questionId}`,
    data,
  )
  return response.data
}

// DELETE /v1/question/:questionId
export const deleteQuestionAPI = async (questionId: string) => {
  const response = await authorizeAxiosInstance.delete(
    `/v1/question/${questionId}`,
  )
  return response.data
}

import authorizeAxiosInstance from '~/utils/authorizeAxios'

// GET /v1/quizzes
export const getAllQuizzesAPI = async () => {
  const response = await authorizeAxiosInstance.get('/v1/quizzes')
  return response.data
}

// GET /v1/quizzes/:quizId
export const getQuizByIdAPI = async (quizId: string) => {
  const response = await authorizeAxiosInstance.get(`/v1/quizzes/${quizId}`)
  return response.data
}

// GET /v1/quizzes/:quizId/populate
export const getQuizQuestionsFilteredAPI = async (quizId: string) => {
  const response = await authorizeAxiosInstance.get(
    `/v1/quizzes/${quizId}/populate`,
  )
  return response.data
}

// POST /v1/quizzes (Admin only)
export const createQuizAPI = async (data: Record<string, unknown>) => {
  const response = await authorizeAxiosInstance.post('/v1/quizzes', data)
  return response.data
}

// PUT /v1/quizzes/:quizId (Admin only)
export const updateQuizAPI = async (
  quizId: string,
  data: Record<string, unknown>,
) => {
  const response = await authorizeAxiosInstance.put(
    `/v1/quizzes/${quizId}`,
    data,
  )
  return response.data
}

// DELETE /v1/quizzes/:quizId (Admin only)
export const deleteQuizAPI = async (quizId: string) => {
  const response = await authorizeAxiosInstance.delete(`/v1/quizzes/${quizId}`)
  return response.data
}

// POST /v1/quizzes/:quizId/question (Admin only)
export const createQuestionAndAddToQuizAPI = async (
  quizId: string,
  data: Record<string, unknown>,
) => {
  const response = await authorizeAxiosInstance.post(
    `/v1/quizzes/${quizId}/question`,
    data,
  )
  return response.data
}

// POST /v1/quizzes/:quizId/questions (Admin only)
export const createManyQuestionsAndAddToQuizAPI = async (
  quizId: string,
  data: Record<string, unknown>[],
) => {
  const response = await authorizeAxiosInstance.post(
    `/v1/quizzes/${quizId}/questions`,
    data,
  )
  return response.data
}

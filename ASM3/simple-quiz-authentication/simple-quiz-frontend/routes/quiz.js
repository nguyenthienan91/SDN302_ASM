import express from 'express'
import axios from 'axios'
import https from 'https'

const router = express.Router()

const API_BASE = 'https://localhost:8017'
const axiosInstance = axios.create({
  baseURL: API_BASE,
  httpsAgent: new https.Agent({ rejectUnauthorized: false }),
})

// LIST
router.get('/', async (req, res) => {
  const { data } = await axiosInstance.get('/v1/quizzes')
  res.renderWithLayout('quiz/list.ejs', { quizzes: data }, { title: 'Quizzes' })
})

// CREATE form
router.get('/create', (req, res) => {
  res.renderWithLayout('quiz/create.ejs', {}, { title: 'Create Quiz' })
})

// CREATE submit
router.post('/create', async (req, res) => {
  // 1) Tạo quiz trước (không có questions)
  const quizPayload = {
    title: req.body.title,
    description: req.body.description,
    questions: [],
  }

  const { data: createdQuiz } = await axiosInstance.post(
    '/v1/quizzes',
    quizPayload,
  )

  // 2) Nếu có questions trong form, gọi API createManyQuestionsAndAddToQuiz
  if (req.body.questions && Object.keys(req.body.questions).length > 0) {
    // Parse questions từ form data
    const questionsArray = Object.values(req.body.questions).map((q) => ({
      text: q.text,
      options:
        typeof q.options === 'string'
          ? q.options
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : q.options || [],
      keywords:
        typeof q.keywords === 'string'
          ? q.keywords
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : q.keywords || [],
      correctAnswerIndex: parseInt(q.correctAnswerIndex, 10) || 0,
    }))

    if (questionsArray.length > 0) {
      await axiosInstance.post(`/v1/quizzes/${createdQuiz._id}/questions`, {
        questions: questionsArray,
      })
    }
  }

  res.redirect('/quizzes')
})

// DETAILS
router.get('/:id', async (req, res) => {
  const { data } = await axiosInstance.get(`/v1/quizzes/${req.params.id}`)
  res.renderWithLayout(
    'quiz/details.ejs',
    { quiz: data },
    { title: 'Quiz Details' },
  )
})

// EDIT form
router.get('/:id/edit', async (req, res) => {
  const { data } = await axiosInstance.get(`/v1/quizzes/${req.params.id}`)
  res.renderWithLayout('quiz/edit.ejs', { quiz: data }, { title: 'Edit Quiz' })
})

// EDIT submit
router.put('/:id', async (req, res) => {
  // 1) Lấy danh sách existing question IDs
  const existingQuestions = req.body.existingQuestions || []
  const questionsArray = Array.isArray(existingQuestions)
    ? existingQuestions
    : [existingQuestions]

  // 2) Update quiz info (giữ lại existing questions)
  const payload = {
    title: req.body.title,
    description: req.body.description,
    questions: questionsArray.filter(Boolean),
  }
  await axiosInstance.put(`/v1/quizzes/${req.params.id}`, payload)

  // 3) Nếu có new questions, gọi API createManyQuestionsAndAddToQuiz
  if (req.body.newQuestions && Object.keys(req.body.newQuestions).length > 0) {
    const newQuestionsArray = Object.values(req.body.newQuestions).map((q) => ({
      text: q.text,
      options:
        typeof q.options === 'string'
          ? q.options
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : q.options || [],
      keywords:
        typeof q.keywords === 'string'
          ? q.keywords
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : q.keywords || [],
      correctAnswerIndex: parseInt(q.correctAnswerIndex, 10) || 0,
    }))

    if (newQuestionsArray.length > 0) {
      await axiosInstance.post(`/v1/quizzes/${req.params.id}/questions`, {
        questions: newQuestionsArray,
      })
    }
  }

  res.redirect(`/quizzes/${req.params.id}`)
})

// DELETE
router.delete('/:id', async (req, res) => {
  await axiosInstance.delete(`/v1/quizzes/${req.params.id}`)
  res.redirect('/quizzes')
})

export default router

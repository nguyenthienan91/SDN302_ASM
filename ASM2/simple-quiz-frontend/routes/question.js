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
  const { data } = await axiosInstance.get('/v1/question')
  res.renderWithLayout(
    'questions/list.ejs',
    { questions: data.data },
    { title: 'Questions' },
  )
})

// CREATE form
router.get('/create', (req, res) => {
  res.renderWithLayout('questions/create.ejs', {}, { title: 'Create Question' })
})

// CREATE submit
router.post('/create', async (req, res) => {
  const payload = {
    ...req.body,
    options:
      typeof req.body.options === 'string'
        ? req.body.options
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : req.body.options,
    keywords:
      typeof req.body.keywords === 'string'
        ? req.body.keywords
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : req.body.keywords,
    correctAnswerIndex: Number(req.body.correctAnswerIndex),
  }

  await axiosInstance.post('/v1/question', payload)
  res.redirect('/questions')
})

// DETAILS
router.get('/:id', async (req, res) => {
  const { data } = await axiosInstance.get(`/v1/question/${req.params.id}`)
  res.renderWithLayout(
    'questions/details.ejs',
    { question: data },
    { title: 'Question Details' },
  )
})

// EDIT form
router.get('/:id/edit', async (req, res) => {
  const { data } = await axiosInstance.get(`/v1/question/${req.params.id}`)
  res.renderWithLayout(
    'questions/edit.ejs',
    { question: data },
    { title: 'Edit Question' },
  )
})

// EDIT submit
router.put('/:id', async (req, res) => {
  const payload = {
    ...req.body,
    options:
      typeof req.body.options === 'string'
        ? req.body.options
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : req.body.options,
    keywords:
      typeof req.body.keywords === 'string'
        ? req.body.keywords
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : req.body.keywords,
    correctAnswerIndex: Number(req.body.correctAnswerIndex),
  }

  await axiosInstance.put(`/v1/question/${req.params.id}`, payload)
  res.redirect(`/questions/${req.params.id}`)
})

// DELETE
router.delete('/:id', async (req, res) => {
  await axiosInstance.delete(`/v1/question/${req.params.id}`)
  res.redirect('/questions')
})

export default router

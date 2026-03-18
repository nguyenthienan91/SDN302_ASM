import express from 'express'
import {
  createManyQuestion,
  createQuestion,
  deleteQuestion,
  getAllQuestions,
  getQuestionById,
  updateQuestion,
} from '../../controllers/questionController.js'
import { verifyUser, verifyAuthor } from '../../authenticate.js'

const Router = express.Router()

// GET routes - accessible to all
Router.get('/', getAllQuestions)
Router.get('/:questionId', getQuestionById)

// POST routes - authenticated users can create questions
Router.post('/', verifyUser, createQuestion)
Router.post('/bulk', verifyUser, createManyQuestion)

// PUT and DELETE routes - only author can update/delete their questions
Router.put('/:questionId', verifyUser, verifyAuthor, updateQuestion)
Router.delete('/:questionId', verifyUser, verifyAuthor, deleteQuestion)

export const questionRoute = Router

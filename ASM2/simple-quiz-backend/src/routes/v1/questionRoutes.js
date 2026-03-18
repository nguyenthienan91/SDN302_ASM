import express from 'express'
import {
  createManyQuestion,
  createQuestion,
  deleteQuestion,
  getAllQuestions,
  getQuestionById,
  updateQuestion,
} from '../../controllers/questionController.js'

const Router = express.Router()

Router.get('/', getAllQuestions)
Router.post('/', createQuestion)
Router.post('/bulk', createManyQuestion)
Router.get('/:questionId', getQuestionById)
Router.put('/:questionId', updateQuestion)
Router.delete('/:questionId', deleteQuestion)

export const questionRoute = Router

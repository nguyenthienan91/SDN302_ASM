import express from 'express'
import {
  createManyQuestionsAndAddToQuiz,
  createQuestionAndAddToQuiz,
  createQuiz,
  deleteQuiz,
  getAllQuizzes,
  getQuizById,
  getQuizQuestionsFiltered,
  updateQuiz,
} from '../../controllers/quizController.js'
import { verifyUser, verifyAdmin } from '../../authenticate.js'

const Router = express.Router()

// GET routes - accessible to all authenticated users
Router.get('/', getAllQuizzes)
Router.get('/:quizId', getQuizById)
Router.get('/:quizId/populate', getQuizQuestionsFiltered)

// POST, PUT, DELETE routes - Admin only
Router.post('/', verifyUser, verifyAdmin, createQuiz)
Router.put('/:quizId', verifyUser, verifyAdmin, updateQuiz)
Router.delete('/:quizId', verifyUser, verifyAdmin, deleteQuiz)
Router.post(
  '/:quizId/question',
  verifyUser,
  verifyAdmin,
  createQuestionAndAddToQuiz,
)
Router.post(
  '/:quizId/questions',
  verifyUser,
  verifyAdmin,
  createManyQuestionsAndAddToQuiz,
)

export const quizRoute = Router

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

const Router = express.Router()

Router.get('/', getAllQuizzes)
Router.post('/', createQuiz)
Router.get('/:quizId', getQuizById)
Router.put('/:quizId', updateQuiz)
Router.delete('/:quizId', deleteQuiz)
Router.get('/:quizId/populate', getQuizQuestionsFiltered)
Router.post('/:quizId/question', createQuestionAndAddToQuiz)
Router.post('/:quizId/questions', createManyQuestionsAndAddToQuiz)

export const quizRoute = Router

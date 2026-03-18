import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { questionRoute } from './questionRoutes.js'
import { quizRoute } from './quizRoutes.js'
import { userRoute } from './userRoutes.js'

const Router = express.Router()

// Check APIs V1 status
Router.get('/status', (req, res) => {
  res.status(StatusCodes.OK).json({ message: 'APIs V1 are ready to use.' })
})

// User APIs
Router.use('/users', userRoute)

// Question APIs
Router.use('/question', questionRoute)

// Quiz APIs
Router.use('/quizzes', quizRoute)

export const APIs_V1 = Router

import express from 'express'
import {
  signup,
  login,
  logout,
  getAllUsers,
  getUserById,
} from '../../controllers/userController.js'
import { verifyUser, verifyAdmin } from '../../authenticate.js'

const Router = express.Router()

// Public routes
Router.post('/signup', signup)
Router.post('/login', login)
Router.get('/logout', logout)

// Protected routes - Admin only
Router.get('/', verifyUser, verifyAdmin, getAllUsers)
Router.get('/:userId', verifyUser, verifyAdmin, getUserById)

export const userRoute = Router

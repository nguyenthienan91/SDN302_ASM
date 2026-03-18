import express from 'express'
const router = express.Router()

// GET /auth/login - Login page
router.get('/login', (req, res) => {
  res.renderWithLayout('auth/login.ejs', {}, { title: 'Login' })
})

// GET /auth/register - Register page
router.get('/register', (req, res) => {
  res.renderWithLayout('auth/register.ejs', {}, { title: 'Register' })
})

export default router

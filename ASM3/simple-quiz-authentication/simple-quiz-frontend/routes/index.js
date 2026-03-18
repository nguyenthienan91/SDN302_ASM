import express from 'express'
const router = express.Router()

router.get('/', (req, res) => {
  // Sử dụng HBS layout + EJS content
  res.renderWithLayout('pages/index.ejs', {}, { title: 'Home' })
})

export default router

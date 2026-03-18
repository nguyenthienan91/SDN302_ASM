// app.js
import express from 'express'
import path from 'path'
import bodyParser from 'body-parser'
import methodOverride from 'method-override'
import exphbs from 'express-handlebars'
import ejs from 'ejs'
import { fileURLToPath } from 'url'

// routes
import indexRoute from './routes/index.js'
import questionRoute from './routes/question.js'
import quizRoute from './routes/quiz.js'
import authRoute from './routes/auth.js'

// fix __dirname cho ES Module
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

// static
app.use(express.static(path.join(__dirname, 'public')))

// parse form + json
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())

// PUT/DELETE via ?_method=PUT
app.use(methodOverride('_method'))

// Handlebars - Layout engine
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials'),
    defaultLayout: 'main',
  }),
)

app.set('view engine', 'hbs')
app.set('views', path.join(__dirname, 'views'))

// EJS - Content engine
app.engine('ejs', ejs.__express)

/**
 * Custom render function to combine HBS layout + EJS content
 * - HBS handles: layout (main.hbs), header, footer
 * - EJS handles: page content with dynamic data
 */
app.use((req, res, next) => {
  // Save original render
  const originalRender = res.render.bind(res)

  // Override render method
  res.renderWithLayout = function (ejsView, data = {}, options = {}) {
    const ejsPath = path.join(__dirname, 'views', ejsView)

    // Render EJS content first
    ejs.renderFile(ejsPath, data, (err, ejsContent) => {
      if (err) {
        console.error('EJS render error:', err)
        return next(err)
      }

      // Then render HBS layout with EJS content as body
      originalRender('layouts/main', {
        body: ejsContent,
        title: options.title || data.title || '',
        layout: false, // Don't use default layout wrapper
      })
    })
  }

  next()
})

// routes UI
app.use('/', indexRoute)
app.use('/', authRoute)
app.use('/questions', questionRoute)
app.use('/quizzes', quizRoute)

const PORT = 5173
app.listen(PORT, () => {
  console.log(`UI running at http://localhost:${PORT}`)
})

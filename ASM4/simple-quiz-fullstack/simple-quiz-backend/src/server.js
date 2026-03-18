import express from 'express'
import cors from 'cors'
import { APIs_V1 } from './routes/v1/index.js'
import { CLOSE_DB, CONNECT_DB } from './config/mongodb.js'
import { env } from './config/environment.js'
import ExitHook from 'async-exit-hook'
import passport from './authenticate.js'

const START_SERVER = async () => {
  const app = express()

  // CORS — allow frontend origin
  app.use(
    cors({
      // origin: 'http://localhost:5173',
      origin: '*',
      credentials: true,
    }),
  )

  // Fix cache from disk của Express
  app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store')
    next()
  })

  // Enable req.body json data
  app.use(express.json())

  // Initialize passport
  app.use(passport.initialize())

  // use API V1
  app.use('/v1', APIs_V1)

  // Error handling middleware
  app.use((err, req, res, next) => {
    const status = err.status || 500
    res.status(status).json({
      success: false,
      message: err.message || 'Internal Server Error',
    })
  })

  const PORT = process.env.PORT || env.LOCAL_DEV_APP_PORT
  // Local dev with HTTP (no self-signed cert issues)
  app.listen(PORT, env.LOCAL_DEV_APP_HOST, () => {
    console.log(
      // `3. Local DEV: Hello ${env.AUTHOR}, Back-end Server is running successfully at http://${env.LOCAL_DEV_APP_HOST}:${PORT}`,
      `Server is running on port ${PORT}`,
    )
  })
}

// Thực hiện các tác vụ clean up trước khi dừng server
ExitHook((callback) => {
  console.log('4. Server is shutting down...')
  CLOSE_DB()
  console.log('5. Disconnected from MongoDB.')
  callback()
})

// Chỉ khi kết nối đến db thành công thì mới start server back-end lên
// Immediately-invoked / Anonymous Asnyc Function (IIFE)
;(async () => {
  try {
    console.log('1. Connecting to MongoDB CLoud Atlas...')
    await CONNECT_DB()
    console.log('2. Connected to MongoDB CLoud Atlas!')

    START_SERVER()
  } catch (error) {
    console.error('Error connecting to MongoDB:', error)
    process.exit(0)
  }
})()

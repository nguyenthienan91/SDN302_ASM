import express from 'express'
import https from 'https'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { APIs_V1 } from './routes/v1/index.js'
import { CLOSE_DB, CONNECT_DB } from './config/mongodb.js'
import { env } from './config/environment.js'
import ExitHook from 'async-exit-hook'
import passport from './authenticate.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const START_SERVER = async () => {
  const app = express()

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

  // HTTPS options with self-signed certificate
  const httpsOptions = {
    key: fs.readFileSync(path.join(__dirname, '../certs/key.pem')),
    cert: fs.readFileSync(path.join(__dirname, '../certs/cert.pem')),
  }

  // Môi trường local dev với HTTPS
  https
    .createServer(httpsOptions, app)
    .listen(env.LOCAL_DEV_APP_PORT, env.LOCAL_DEV_APP_HOST, () => {
      console.log(
        `3. Local DEV: Hello ${env.AUTHOR}, Back-end Server is running successfully at https://${env.LOCAL_DEV_APP_HOST}:${env.LOCAL_DEV_APP_PORT}`,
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

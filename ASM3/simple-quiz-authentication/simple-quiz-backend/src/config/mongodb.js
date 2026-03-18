import mongoose from 'mongoose'
import { env } from './environment.js'

export const CONNECT_DB = async () => {
  await mongoose.connect(env.MONGODB_URI, {
    dbName: env.DATABASE_NAME,
    serverSelectionTimeoutMS: 30000,
  })
  console.log('MongoDB connected via Mongoose')
}

export const CLOSE_DB = async () => {
  await mongoose.disconnect()
}

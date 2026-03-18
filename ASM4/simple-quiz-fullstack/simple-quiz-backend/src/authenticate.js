import passport from 'passport'
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt'
import jwt from 'jsonwebtoken'
import User from './models/User.js'
import Question from './models/Question.js'
import { env } from './config/environment.js'

// JWT options
const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: env.JWT_SECRET,
}

// Configure JWT strategy
passport.use(
  new JwtStrategy(jwtOptions, async (jwtPayload, done) => {
    try {
      const user = await User.findById(jwtPayload._id)
      if (user) {
        return done(null, user)
      } else {
        return done(null, false)
      }
    } catch (err) {
      return done(err, false)
    }
  }),
)

// Generate JWT token
export const getToken = (user) => {
  return jwt.sign(user, env.JWT_SECRET, { expiresIn: '1d' })
}

// Verify user using JWT
export const verifyUser = passport.authenticate('jwt', { session: false })

// Verify if user is admin
export const verifyAdmin = (req, res, next) => {
  if (req.user && req.user.admin === true) {
    return next()
  } else {
    const err = new Error('You are not authorized to perform this operation!')
    err.status = 403
    return next(err)
  }
}

// Verify if user is the author of a question (admins can bypass)
export const verifyAuthor = async (req, res, next) => {
  try {
    // Admins can perform any operation
    if (req.user && req.user.admin === true) {
      return next()
    }

    const questionId = req.params.questionId
    if (!questionId) {
      return next()
    }

    const question = await Question.findById(questionId)
    if (!question) {
      const err = new Error('Question not found')
      err.status = 404
      return next(err)
    }

    // Handle questions without an author
    if (!question.author) {
      const err = new Error(
        'This question has no author and cannot be modified',
      )
      err.status = 403
      return next(err)
    }

    // Compare the author's ObjectId with the current user's ObjectId
    if (question.author.toString() === req.user._id.toString()) {
      return next()
    } else {
      const err = new Error('You are not the author of this question')
      err.status = 403
      return next(err)
    }
  } catch (error) {
    return next(error)
  }
}

export default passport

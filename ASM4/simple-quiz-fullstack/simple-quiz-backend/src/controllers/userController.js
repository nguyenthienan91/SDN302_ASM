import { StatusCodes } from 'http-status-codes'
import User from '../models/User.js'
import { getToken } from '../authenticate.js'

// POST /users/signup - Register a new user
export const signup = async (req, res) => {
  try {
    const { username, password, admin } = req.body

    // Validate input
    if (!username || !password) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: 'Username and password are required',
      })
    }

    // Check if user already exists
    const existingUser = await User.findOne({ username })
    if (existingUser) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: 'Username already exists',
      })
    }

    // Create new user
    const user = new User({
      username,
      password,
      admin: admin || false,
    })

    const savedUser = await user.save()

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: 'Registration Successful!',
      user: {
        _id: savedUser._id,
        username: savedUser.username,
        admin: savedUser.admin,
      },
    })
  } catch (err) {
    res.status(StatusCodes.BAD_REQUEST).json({
      success: false,
      message: err.message,
    })
  }
}

// POST /users/login - Login user
export const login = async (req, res) => {
  try {
    const { username, password } = req.body

    // Validate input
    if (!username || !password) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: 'Username and password are required',
      })
    }

    // Find user by username
    const user = await User.findOne({ username })
    if (!user) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        success: false,
        message: 'Invalid username or password',
      })
    }

    // Compare password
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        success: false,
        message: 'Invalid username or password',
      })
    }

    // Generate JWT token
    const token = getToken({ _id: user._id })

    res.status(StatusCodes.OK).json({
      success: true,
      message: 'Login Successful!',
      accessToken: token,
      user: {
        _id: user._id,
        username: user.username,
        admin: user.admin,
      },
    })
  } catch (err) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: err.message,
    })
  }
}

// GET /users/logout - Logout user
export const logout = (req, res) => {
  res.status(StatusCodes.OK).json({
    success: true,
    message: 'You are successfully logged out!',
  })
}

// GET /users - Get all users (Admin only)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password')
    res.status(StatusCodes.OK).json({
      success: true,
      data: users,
    })
  } catch (err) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: err.message,
    })
  }
}

// GET /users/:userId - Get user by ID
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select('-password')
    if (!user) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: 'User not found',
      })
    }
    res.status(StatusCodes.OK).json({
      success: true,
      data: user,
    })
  } catch (err) {
    res.status(StatusCodes.BAD_REQUEST).json({
      success: false,
      message: 'Invalid userId',
    })
  }
}

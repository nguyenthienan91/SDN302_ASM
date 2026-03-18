import { StatusCodes } from 'http-status-codes'
import Question from '../models/Question.js'

export const getAllQuestions = async (req, res) => {
  try {
    const data = await Question.find()
      .populate('author', 'username admin')
      .sort({ createdAt: -1 })
    res.json({
      success: true,
      data: data,
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const getQuestionById = async (req, res) => {
  try {
    const q = await Question.findById(req.params.questionId).populate(
      'author',
      'username admin',
    )
    if (!q) return res.status(404).json({ message: 'Question not found' })
    res.json(q)
  } catch {
    res.status(400).json({ message: 'Invalid questionId' })
  }
}

export const createQuestion = async (req, res) => {
  try {
    const q = await Question.create({
      text: req.body.text,
      author: req.user._id, // Set author from authenticated user
      options: req.body.options,
      keywords: req.body.keywords,
      correctAnswerIndex: req.body.correctAnswerIndex,
    })
    const populated = await Question.findById(q._id).populate(
      'author',
      'username admin',
    )
    res.status(201).json(populated)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

export const createManyQuestion = async (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({
        message: 'Body must be an array of questions',
      })
    }
    // Add author to each question
    const questionsWithAuthor = req.body.map((question) => ({
      ...question,
      author: req.user._id,
    }))
    const q = await Question.insertMany(questionsWithAuthor)
    res.status(201).json(q)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

export const updateQuestion = async (req, res) => {
  try {
    const q = await Question.findByIdAndUpdate(
      req.params.questionId,
      {
        text: req.body.text,
        options: req.body.options,
        keywords: req.body.keywords,
        correctAnswerIndex: req.body.correctAnswerIndex,
      },
      { new: true, runValidators: true },
    ).populate('author', 'username admin')
    if (!q) return res.status(404).json({ message: 'Question not found' })
    res.json(q)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

export const deleteQuestion = async (req, res) => {
  try {
    const q = await Question.findByIdAndDelete(req.params.questionId)
    if (!q) return res.status(404).json({ message: 'Question not found' })
    res.json({ message: 'Question deleted' })
  } catch {
    res.status(400).json({ message: 'Invalid questionId' })
  }
}

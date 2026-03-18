import mongoose from 'mongoose'
import Question from '../models/Question.js'
import Quiz from '../models/Quiz.js'

// GET /quizzes
export const getAllQuizzes = async (req, res) => {
  try {
    const data = await Quiz.find()
      .populate('questions') // show full question objects
      .sort({ createdAt: -1 })
    res.json(data)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /quizzes/:quizId
export const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.quizId).populate('questions')
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' })
    res.json(quiz)
  } catch {
    res.status(400).json({ message: 'Invalid quizId' })
  }
}

// POST /quizzes
// body: { title, description, questions: [questionId, ...] }
export const createQuiz = async (req, res) => {
  try {
    const { title, description, questions = [] } = req.body

    // validate question IDs exist (optional nhưng tốt)
    if (questions.length) {
      const count = await Question.countDocuments({ _id: { $in: questions } })
      if (count !== questions.length) {
        return res
          .status(400)
          .json({ message: 'Some question IDs are invalid' })
      }
    }

    const quiz = await Quiz.create({ title, description, questions })
    const populated = await Quiz.findById(quiz._id).populate('questions')
    res.status(201).json(populated)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

// PUT /quizzes/:quizId
export const updateQuiz = async (req, res) => {
  try {
    const { title, description, questions } = req.body

    // nếu có update questions thì validate
    if (Array.isArray(questions)) {
      const count = await Question.countDocuments({ _id: { $in: questions } })
      if (count !== questions.length) {
        return res
          .status(400)
          .json({ message: 'Some question IDs are invalid' })
      }
    }

    const quiz = await Quiz.findByIdAndUpdate(
      req.params.quizId,
      {
        title,
        description,
        ...(Array.isArray(questions) ? { questions } : {}),
      },
      { new: true, runValidators: true },
    ).populate('questions')

    if (!quiz) return res.status(404).json({ message: 'Quiz not found' })
    res.json(quiz)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

// DELETE /quizzes/:quizId
export const deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndDelete(req.params.quizId)
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' })
    res.json({ message: 'Quiz deleted' })
  } catch {
    res.status(400).json({ message: 'Invalid quizId' })
  }
}

export const getQuizQuestionsFiltered = async (req, res) => {
  try {
    const { quizId } = req.params
    const { q, keyword } = req.query
    // Nếu không truyền gì thì populate full questions

    let match = {}

    // Lọc theo text chứa chuỗi q (không phân biệt hoa thường)
    if (typeof q === 'string' && q.trim() !== '') {
      const escaped = q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') // escape regex
      match.text = { $regex: escaped, $options: 'i' }
    }

    // Lọc theo keywords chứa đúng phần tử keyword
    if (typeof keyword === 'string' && keyword.trim() !== '') {
      match.$or = match.$or || []
      match.$or.push({ keywords: keyword.trim() })
    }

    // Nếu vừa có q vừa có keyword:
    // - match.text là 1 điều kiện
    // - match.$or thêm điều kiện keywords
    // => để hợp logic hơn, ta gộp lại bằng $and
    if (match.text && match.$or) {
      match = {
        $and: [{ text: match.text }, { $or: match.$or }],
      }
    }

    const quiz = await Quiz.findById(quizId).populate({
      path: 'questions',
      match,
    })

    if (!quiz)
      return res.status(404).json({
        message: 'Quiz not found',
      })
    return res.json(quiz)
  } catch (error) {
    return res.status(400).json({ message: error.message })
  }
}

// export const addQuestionToQuiz = async (req, res) => {
//   try {
//     const { quizId, questionId } = req.params

//     // kiểm tra ObjectId format
//     if (
//       !mongoose.Types.ObjectId.isValid(quizId) ||
//       !mongoose.Types.ObjectId.isValid(questionId)
//     ) {
//       return res.status(400).json({ message: 'Invalid quizId or questionId' })
//     }

//     // kiểm tra quizz đã tồn tại
//     const quiz = Quiz.findById(quizId)
//     if (!quiz) {
//       return res.status(404).json({ message: 'Question not found' })
//     }

//     //thêm question vào quiz (ko trùng)
//     const updateQuiz = await Quiz.findByIdAndUpdate(
//       quizId,
//       {
//         $addToSet: { questions: questionId },
//       },
//       { new: true }
//     ).populate('questions')

//     return res.json({
//       message: 'Added question to quiz',
//       quizId,
//       addedQuestionId: questionId,
//     })
//   } catch (error) {
//     return res.status(400).json({ message: error.message })
//   }
// }
export const createQuestionAndAddToQuiz = async (req, res) => {
  try {
    const { quizId } = req.params

    if (!mongoose.Types.ObjectId.isValid(quizId)) {
      return res.status(400).json({ message: 'Invalid quizId' })
    }

    const quiz = await Quiz.findById(quizId)
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' })

    // 1) tạo question mới với author từ user đã authenticate
    const newQuestion = await Question.create({
      text: req.body.text,
      author: req.user._id, // Set author from authenticated user
      options: req.body.options,
      keywords: req.body.keywords,
      correctAnswerIndex: req.body.correctAnswerIndex,
    })

    // 2) add vào quiz (không trùng)
    const updatedQuiz = await Quiz.findByIdAndUpdate(
      quizId,
      { $addToSet: { questions: newQuestion._id } },
      { new: true },
    ).populate('questions')

    return res.status(201).json({
      message: 'Question created and added to quiz',
      addedQuestion: newQuestion,
    })
  } catch (error) {
    return res.status(400).json({ message: error.message })
  }
}

export const createManyQuestionsAndAddToQuiz = async (req, res) => {
  try {
    const { quizId } = req.params
    const questions = Array.isArray(req.body) ? req.body : req.body.questions

    // validate quizId
    if (!mongoose.Types.ObjectId.isValid(quizId)) {
      return res.status(400).json({ message: 'Invalid quizId' })
    }

    // validate body
    if (!Array.isArray(questions) || questions.length === 0) {
      return res
        .status(400)
        .json({ message: 'questions must be a non-empty array' })
    }

    // check quiz tồn tại
    const quiz = await Quiz.findById(quizId)
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' })
    }

    // 1️⃣ tạo nhiều question với author từ user đã authenticate
    const questionsWithAuthor = questions.map((q) => ({
      ...q,
      author: req.user._id,
    }))
    const createdQuestions = await Question.insertMany(questionsWithAuthor)

    // lấy danh sách id
    const questionIds = createdQuestions.map((q) => q._id)

    // 2️⃣ add tất cả vào quiz (không trùng)
    const updatedQuiz = await Quiz.findByIdAndUpdate(
      quizId,
      {
        $addToSet: { questions: { $each: questionIds } },
      },
      { new: true },
    ).populate('questions')

    return res.status(201).json({
      message: 'Questions created and added to quiz',
      addedQuestionsCount: createdQuestions.length,
      questionsAdded: questions,
    })
  } catch (error) {
    return res.status(400).json({ message: error.message })
  }
}

import mongoose from 'mongoose'

const quizSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },

    // NEW theo đề: mảng question IDs
    questions: [
      { type: mongoose.Schema.Types.ObjectId, ref: 'Question' }
    ]
  },
  { timestamps: true }
)

export default mongoose.model('Quiz', quizSchema)

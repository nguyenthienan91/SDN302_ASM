import mongoose from 'mongoose'

const questionSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: (v) => Array.isArray(v) && v.length >= 2,
        message: 'options must have at least 2 items',
      },
    },
    keywords: { type: [String], default: [] },
    correctAnswerIndex: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
)

// đảm bảo correctAnswerIndex nằm trong range options
questionSchema.pre('save', function () {
  if (this.correctAnswerIndex >= this.options.length) {
    throw new Error('correctAnswerIndex must be within options range')
  }
})

export default mongoose.model('Question', questionSchema)

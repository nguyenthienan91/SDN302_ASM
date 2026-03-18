export interface User {
  _id: string
  username: string
  admin: boolean
}

export interface UserState {
  currentUser: User | null
}

export interface LoginResponse {
  success: boolean
  message: string
  accessToken: string
  user: User
}

export interface LogoutResponse {
  success: boolean
  message: string
}

// Question types matching backend Question model
export interface Question {
  _id: string
  text: string
  author: string | User
  options: string[]
  keywords: string[]
  correctAnswerIndex: number
  createdAt?: string
  updatedAt?: string
}

// Quiz types matching backend Quiz model
export interface Quiz {
  _id: string
  title: string
  description: string
  questions: Question[] | string[]
  createdAt?: string
  updatedAt?: string
}

export interface QuizState {
  quizzes: Quiz[]
  currentQuiz: Quiz | null
  loading: boolean
}

export interface QuestionState {
  questions: Question[]
  loading: boolean
}

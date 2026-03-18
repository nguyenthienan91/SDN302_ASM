import { useEffect, useState, useCallback } from 'react'
import { Button, Space, Table, Tag, Spin, Radio } from 'antd'
import type { TableProps, RadioChangeEvent } from 'antd'
import { useAppDispatch, useAppSelector } from '~/redux/hooks'
import {
  fetchAllQuizzesAPI,
  fetchQuizQuestionsFilteredAPI,
  selectQuizzes,
  selectCurrentQuiz,
  selectQuizLoading,
  clearCurrentQuiz,
} from '~/redux/quiz/quizSlice'
import type { Quiz as QuizType, Question } from '~/types/redux'

const Quiz = () => {
  const dispatch = useAppDispatch()
  const quizzes = useAppSelector(selectQuizzes)
  const currentQuiz = useAppSelector(selectCurrentQuiz)
  const loading = useAppSelector(selectQuizLoading)

  // Quiz-taking state
  const [taking, setTaking] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    dispatch(fetchAllQuizzesAPI())
  }, [dispatch])

  const handleStartQuiz = useCallback(
    (quizId: string) => {
      dispatch(fetchQuizQuestionsFilteredAPI({ quizId })).then(() => {
        setTaking(true)
        setCurrentQuestionIndex(0)
        setSelectedAnswer(null)
        setScore(0)
        setCompleted(false)
      })
    },
    [dispatch],
  )

  const handleSubmitAnswer = useCallback(() => {
    if (selectedAnswer === null || !currentQuiz) return

    const questions = currentQuiz.questions as Question[]
    const currentQuestion = questions[currentQuestionIndex]

    const newScore =
      selectedAnswer === currentQuestion.correctAnswerIndex ? score + 1 : score

    if (currentQuestionIndex + 1 < questions.length) {
      setScore(newScore)
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedAnswer(null)
    } else {
      setScore(newScore)
      setCompleted(true)
    }
  }, [selectedAnswer, currentQuiz, currentQuestionIndex, score])

  const handleRestartQuiz = useCallback(() => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setCompleted(false)
  }, [])

  const handleBackToList = useCallback(() => {
    setTaking(false)
    setCompleted(false)
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    dispatch(clearCurrentQuiz())
  }, [dispatch])

  // --- Quiz Completed View ---
  if (taking && completed) {
    return (
      <div className="p-6 flex flex-col items-center justify-center mt-20">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Quiz Completed
        </h1>
        <p className="text-lg text-gray-600 mb-6">Your score: {score}</p>
        <Space>
          <Button type="primary" size="large" onClick={handleRestartQuiz}>
            Restart Quiz
          </Button>
          <Button size="large" onClick={handleBackToList}>
            Back to List
          </Button>
        </Space>
      </div>
    )
  }

  // --- Quiz Taking View ---
  if (taking && currentQuiz) {
    const questions = currentQuiz.questions as Question[]
    const currentQuestion = questions[currentQuestionIndex]

    if (!currentQuestion) {
      return (
        <div className="p-6">
          <p>No questions available for this quiz.</p>
          <Button onClick={handleBackToList}>Back to List</Button>
        </div>
      )
    }

    return (
      <div className="p-6 flex flex-col items-center justify-center mt-10">
        <h1 className="text-3xl font-bold italic text-gray-800 mb-4">Quiz</h1>
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          {currentQuestion.text}
        </h2>
        <Radio.Group
          onChange={(e: RadioChangeEvent) => setSelectedAnswer(e.target.value)}
          value={selectedAnswer}
          className="mb-6"
        >
          <Space direction="vertical" size="middle">
            {currentQuestion.options.map((option, index) => (
              <Radio key={index} value={index} className="text-base">
                {option}
              </Radio>
            ))}
          </Space>
        </Radio.Group>
        <div className="mt-4">
          <Button
            type="primary"
            size="large"
            onClick={handleSubmitAnswer}
            disabled={selectedAnswer === null}
          >
            Submit Answer
          </Button>
        </div>
      </div>
    )
  }

  // --- Quiz List View ---
  const columns: TableProps<QuizType>['columns'] = [
    {
      title: 'Quiz Name',
      dataIndex: 'title',
      key: 'title',
      render: (text) => <span className="font-medium">{text}</span>,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Questions',
      key: 'questions',
      render: (_, record) => {
        const count = Array.isArray(record.questions)
          ? record.questions.length
          : 0
        return <Tag color="blue">{count} questions</Tag>
      },
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button type="primary" onClick={() => handleStartQuiz(record._id)}>
            Start Quiz
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b-4 border-blue-500 pb-2 inline-block">
        List Of Quizzes
      </h1>
      <Spin spinning={loading}>
        <Table<QuizType> columns={columns} dataSource={quizzes} rowKey="_id" />
      </Spin>
    </div>
  )
}

export default Quiz

import { useEffect, useState } from 'react'
import {
  Button,
  Space,
  Table,
  Tag,
  Spin,
  Popconfirm,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
} from 'antd'
import type { TableProps } from 'antd'
import { toast } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '~/redux/hooks'
import {
  fetchAllQuizzesAPI,
  createQuizAPI,
  updateQuizAPI,
  deleteQuizAPI,
  createQuestionsAndAddToQuizAPI,
  selectQuizzes,
  selectQuizLoading,
} from '~/redux/quiz/quizSlice'
import {
  fetchAllQuestionsAPI,
  selectQuestions,
} from '~/redux/question/questionSlice'
import type { Quiz, Question } from '~/types/redux'

const ManageArticles = () => {
  const dispatch = useAppDispatch()
  const quizzes = useAppSelector(selectQuizzes)
  const allQuestions = useAppSelector(selectQuestions)
  const loading = useAppSelector(selectQuizLoading)

  // Quiz add/edit modal
  const [modalOpen, setModalOpen] = useState(false)
  const [editingQuiz, setEditingQuiz] = useState<Quiz | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [form] = Form.useForm()

  // Add question to quiz modal
  const [questionModalOpen, setQuestionModalOpen] = useState(false)
  const [targetQuizId, setTargetQuizId] = useState<string | null>(null)
  const [questionSubmitting, setQuestionSubmitting] = useState(false)
  const [questionForm] = Form.useForm()

  useEffect(() => {
    dispatch(fetchAllQuizzesAPI())
    dispatch(fetchAllQuestionsAPI())
  }, [dispatch])

  // --- Quiz modal handlers ---
  const openAddModal = () => {
    setEditingQuiz(null)
    form.resetFields()
    form.setFieldsValue({
      title: '',
      description: '',
      questions: [],
    })
    setModalOpen(true)
  }

  const openEditModal = (quiz: Quiz) => {
    setEditingQuiz(quiz)
    const questionIds = Array.isArray(quiz.questions)
      ? quiz.questions.map((q) =>
          typeof q === 'string' ? q : (q as Question)._id,
        )
      : []
    form.setFieldsValue({
      title: quiz.title,
      description: quiz.description ?? '',
      questions: questionIds,
    })
    setModalOpen(true)
  }

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields()
      setSubmitting(true)

      const payload = {
        title: values.title,
        description: values.description ?? '',
        questions: values.questions ?? [],
      }

      if (editingQuiz) {
        const result = await dispatch(
          updateQuizAPI({ quizId: editingQuiz._id, data: payload }),
        )
        if (updateQuizAPI.fulfilled.match(result)) {
          toast.success('Quiz updated!', { theme: 'colored' })
          setModalOpen(false)
        } else {
          toast.error('Failed to update quiz', { theme: 'colored' })
        }
      } else {
        const result = await dispatch(createQuizAPI(payload))
        if (createQuizAPI.fulfilled.match(result)) {
          toast.success('Quiz created!', { theme: 'colored' })
          setModalOpen(false)
        } else {
          toast.error('Failed to create quiz', { theme: 'colored' })
        }
      }
    } catch {
      // validation failed
    } finally {
      setSubmitting(false)
    }
  }

  // --- Add question to quiz modal handlers ---
  const openAddQuestionModal = (quizId: string) => {
    setTargetQuizId(quizId)
    questionForm.resetFields()
    questionForm.setFieldsValue({
      text: '',
      option0: '',
      option1: '',
      option2: '',
      option3: '',
      keywords: [],
      correctAnswerIndex: 0,
    })
    setQuestionModalOpen(true)
  }

  const handleAddQuestionOk = async () => {
    if (!targetQuizId) return
    try {
      const values = await questionForm.validateFields()
      setQuestionSubmitting(true)

      const questionsPayload = (values.questions || []).map(
        (q: {
          text: string
          option0: string
          option1: string
          option2: string
          option3: string
          keywords?: string[]
          correctAnswerIndex: number
        }) => ({
          text: q.text,
          options: [q.option0, q.option1, q.option2, q.option3],
          keywords: q.keywords ?? [],
          correctAnswerIndex: q.correctAnswerIndex,
        }),
      )

      if (questionsPayload.length === 0) return

      const result = await dispatch(
        createQuestionsAndAddToQuizAPI({
          quizId: targetQuizId,
          data: questionsPayload,
        }),
      )
      if (createQuestionsAndAddToQuizAPI.fulfilled.match(result)) {
        toast.success('Question created and added to quiz!', {
          theme: 'colored',
        })
        setQuestionModalOpen(false)
        // Refresh quizzes and questions lists
        dispatch(fetchAllQuizzesAPI())
        dispatch(fetchAllQuestionsAPI())
      } else {
        toast.error('Failed to add question to quiz', { theme: 'colored' })
      }
    } catch {
      // validation failed
    } finally {
      setQuestionSubmitting(false)
    }
  }

  const handleDelete = async (quizId: string) => {
    const result = await dispatch(deleteQuizAPI(quizId))
    if (deleteQuizAPI.fulfilled.match(result)) {
      toast.success('Quiz deleted!', { theme: 'colored' })
    }
  }

  const columns: TableProps<Quiz>['columns'] = [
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
          <Button type="primary" onClick={() => openEditModal(record)}>
            Edit
          </Button>
          <Button onClick={() => openAddQuestionModal(record._id)}>
            Add Question
          </Button>
          <Popconfirm
            title="Delete this quiz?"
            onConfirm={() => handleDelete(record._id)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800 border-b-4 border-blue-500 pb-2 inline-block">
          Manage Quizzes
        </h1>
        <Button type="primary" size="large" onClick={openAddModal}>
          + Add Quiz
        </Button>
      </div>
      <Spin spinning={loading}>
        <Table<Quiz> columns={columns} dataSource={quizzes} rowKey="_id" />
      </Spin>

      <Modal
        title={editingQuiz ? 'Edit Quiz' : 'Add Quiz'}
        open={modalOpen}
        onOk={handleModalOk}
        onCancel={() => setModalOpen(false)}
        confirmLoading={submitting}
        okText={editingQuiz ? 'Update Quiz' : 'Add Quiz'}
        destroyOnClose
      >
        <Form
          form={form}
          layout="horizontal"
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 18 }}
        >
          <Form.Item
            label="Title:"
            name="title"
            rules={[{ required: true, message: 'Please enter quiz title' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item label="Description:" name="description">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item label="Questions:" name="questions">
            <Select
              mode="multiple"
              placeholder="Select questions for this quiz"
              style={{ width: '100%' }}
              optionFilterProp="label"
              options={allQuestions.map((q) => ({
                value: q._id,
                label: q.text,
              }))}
            />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="Add Questions to Quiz"
        open={questionModalOpen}
        onOk={handleAddQuestionOk}
        onCancel={() => setQuestionModalOpen(false)}
        confirmLoading={questionSubmitting}
        okText="Add All Questions"
        destroyOnClose
        width={700}
      >
        <Form form={questionForm} layout="vertical">
          <Form.List name="questions" initialValue={[{}]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map((field, index) => (
                  <div
                    key={field.key}
                    style={{
                      border: '1px solid #d9d9d9',
                      borderRadius: 8,
                      padding: 16,
                      marginBottom: 16,
                      position: 'relative',
                    }}
                  >
                    <div style={{ fontWeight: 600, marginBottom: 12 }}>
                      Question {index + 1}
                      {fields.length > 1 && (
                        <Button
                          type="link"
                          danger
                          size="small"
                          onClick={() => remove(field.name)}
                          style={{ float: 'right' }}
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                    <Form.Item
                      label="Question Text"
                      name={[field.name, 'text']}
                      rules={[{ required: true, message: 'Required' }]}
                    >
                      <Input />
                    </Form.Item>
                    <div style={{ marginBottom: 8, fontWeight: 500 }}>
                      Options:
                    </div>
                    {[0, 1, 2, 3].map((i) => (
                      <Form.Item
                        key={i}
                        name={[field.name, `option${i}`]}
                        rules={[
                          {
                            required: true,
                            message: `Option ${String.fromCharCode(65 + i)} is required`,
                          },
                        ]}
                        style={{ marginBottom: 8 }}
                      >
                        <Input
                          placeholder={`Option ${String.fromCharCode(65 + i)}`}
                        />
                      </Form.Item>
                    ))}
                    <Form.Item label="Keywords" name={[field.name, 'keywords']}>
                      <Select
                        mode="tags"
                        placeholder="Type and press Enter"
                        style={{ width: '100%' }}
                        tokenSeparators={[',']}
                      />
                    </Form.Item>
                    <Form.Item
                      label="Correct Answer Index"
                      name={[field.name, 'correctAnswerIndex']}
                      initialValue={0}
                      rules={[{ required: true, message: 'Required' }]}
                    >
                      <InputNumber min={0} max={3} style={{ width: '100%' }} />
                    </Form.Item>
                  </div>
                ))}
                <Button type="dashed" onClick={() => add()} block>
                  + Add Another Question
                </Button>
              </>
            )}
          </Form.List>
        </Form>
      </Modal>
    </div>
  )
}

export default ManageArticles

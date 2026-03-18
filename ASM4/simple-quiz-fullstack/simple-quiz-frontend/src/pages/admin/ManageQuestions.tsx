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
  fetchAllQuestionsAPI,
  createQuestionAPI,
  updateQuestionAPI,
  deleteQuestionAPI,
  selectQuestions,
  selectQuestionLoading,
} from '~/redux/question/questionSlice'
import type { Question } from '~/types/redux'

const ManageQuestions = () => {
  const dispatch = useAppDispatch()
  const questions = useAppSelector(selectQuestions)
  const loading = useAppSelector(selectQuestionLoading)

  const [modalOpen, setModalOpen] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [form] = Form.useForm()

  useEffect(() => {
    dispatch(fetchAllQuestionsAPI())
  }, [dispatch])

  const openAddModal = () => {
    setEditingQuestion(null)
    form.resetFields()
    form.setFieldsValue({
      text: '',
      option0: '',
      option1: '',
      option2: '',
      option3: '',
      keywords: [],
      correctAnswerIndex: 0,
    })
    setModalOpen(true)
  }

  const openEditModal = (question: Question) => {
    setEditingQuestion(question)
    form.setFieldsValue({
      text: question.text,
      option0: question.options[0] ?? '',
      option1: question.options[1] ?? '',
      option2: question.options[2] ?? '',
      option3: question.options[3] ?? '',
      keywords: question.keywords ?? [],
      correctAnswerIndex: question.correctAnswerIndex,
    })
    setModalOpen(true)
  }

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields()
      setSubmitting(true)

      const payload = {
        text: values.text,
        options: [
          values.option0,
          values.option1,
          values.option2,
          values.option3,
        ],
        keywords: values.keywords ?? [],
        correctAnswerIndex: values.correctAnswerIndex,
      }

      if (editingQuestion) {
        const result = await dispatch(
          updateQuestionAPI({ questionId: editingQuestion._id, data: payload }),
        )
        if (updateQuestionAPI.fulfilled.match(result)) {
          toast.success('Question updated!', { theme: 'colored' })
          setModalOpen(false)
        } else {
          toast.error('Failed to update question', { theme: 'colored' })
        }
      } else {
        const result = await dispatch(createQuestionAPI(payload))
        if (createQuestionAPI.fulfilled.match(result)) {
          toast.success('Question added!', { theme: 'colored' })
          setModalOpen(false)
        } else {
          toast.error('Failed to add question', { theme: 'colored' })
        }
      }
    } catch {
      // validation failed
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (questionId: string) => {
    const result = await dispatch(deleteQuestionAPI(questionId))
    if (deleteQuestionAPI.fulfilled.match(result)) {
      toast.success('Question deleted!', { theme: 'colored' })
    }
  }

  const columns: TableProps<Question>['columns'] = [
    {
      title: 'Question',
      dataIndex: 'text',
      key: 'text',
      render: (text) => <span className="font-medium">{text}</span>,
    },
    {
      title: 'Options',
      dataIndex: 'options',
      key: 'options',
      render: (options: string[], record) => (
        <div className="flex flex-col gap-1">
          {options.map((opt, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="font-semibold text-gray-500 w-5">
                {String.fromCharCode(65 + idx)}.
              </span>
              <span
                className={
                  idx === record.correctAnswerIndex
                    ? 'text-green-600 font-semibold'
                    : ''
                }
              >
                {opt}
              </span>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Keywords',
      dataIndex: 'keywords',
      key: 'keywords',
      render: (keywords: string[]) => (
        <>
          {keywords.map((kw) => (
            <Tag color="green" key={kw}>
              {kw}
            </Tag>
          ))}
        </>
      ),
    },
    {
      title: 'Correct Answer',
      dataIndex: 'correctAnswerIndex',
      key: 'correctAnswerIndex',
      render: (index: number, record) => (
        <Tag color="gold">{record.options[index] ?? index}</Tag>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button type="primary" onClick={() => openEditModal(record)}>
            Edit
          </Button>
          <Popconfirm
            title="Delete this question?"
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
          Manage Questions
        </h1>
        <Button type="primary" size="large" onClick={openAddModal}>
          + Add Question
        </Button>
      </div>
      <Spin spinning={loading}>
        <Table<Question>
          columns={columns}
          dataSource={questions}
          rowKey="_id"
        />
      </Spin>

      <Modal
        title={editingQuestion ? 'Edit Question' : 'Add Question'}
        open={modalOpen}
        onOk={handleModalOk}
        onCancel={() => setModalOpen(false)}
        confirmLoading={submitting}
        okText={editingQuestion ? 'Update Question' : 'Add Question'}
        destroyOnClose
      >
        <Form
          form={form}
          layout="horizontal"
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 18 }}
        >
          <Form.Item
            label="Question Text:"
            name="text"
            rules={[{ required: true, message: 'Please enter question text' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item label="Options:" required>
            <Form.Item
              name="option0"
              noStyle
              rules={[{ required: true, message: 'Option is required' }]}
            >
              <Input style={{ marginBottom: 8 }} />
            </Form.Item>
            <Form.Item
              name="option1"
              noStyle
              rules={[{ required: true, message: 'Option is required' }]}
            >
              <Input style={{ marginBottom: 8 }} />
            </Form.Item>
            <Form.Item
              name="option2"
              noStyle
              rules={[{ required: true, message: 'Option is required' }]}
            >
              <Input style={{ marginBottom: 8 }} />
            </Form.Item>
            <Form.Item
              name="option3"
              noStyle
              rules={[{ required: true, message: 'Option is required' }]}
            >
              <Input />
            </Form.Item>
          </Form.Item>
          <Form.Item label="Keywords:" name="keywords">
            <Select
              mode="tags"
              placeholder="Type and press Enter to add keywords"
              style={{ width: '100%' }}
              tokenSeparators={[',']}
            />
          </Form.Item>
          <Form.Item
            label="Correct Answer Index:"
            name="correctAnswerIndex"
            rules={[
              { required: true, message: 'Please enter correct answer index' },
            ]}
          >
            <InputNumber min={0} max={3} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default ManageQuestions

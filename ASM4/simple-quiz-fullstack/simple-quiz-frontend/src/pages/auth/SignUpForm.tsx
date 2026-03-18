import React from 'react'
import { Button, Form, Input, Switch } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAppDispatch } from '~/redux/hooks'
import { signupUserAPI } from '~/redux/user/userSlice'
import type { SignUpFormData } from '../../types/auth'

const SignUpForm: React.FC = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const onFinish = async (values: SignUpFormData) => {
    const result = await dispatch(
      signupUserAPI({
        username: values.username || '',
        password: values.password || '',
        admin: values.isAdmin || false,
      }),
    )

    if (signupUserAPI.fulfilled.match(result)) {
      toast.success('Registration successful! Please sign in.', {
        theme: 'colored',
      })
      navigate('/login')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#461A42] via-[#6B3065] to-[#FF2D7B] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 sm:p-10">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2">
            <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="6" fill="#FF2D7B" />
              <path d="M8 24L12 8H16L12 24H8Z" fill="white" />
              <path d="M16 24L20 8H24L20 24H16Z" fill="white" />
            </svg>
            <span className="text-xl font-bold text-[#461A42] tracking-wide">
              WAYGROUND
            </span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-[#461A42] text-2xl sm:text-3xl font-bold">
            Create Account
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Join Wayground and start learning today
          </p>
        </div>

        <Form
          name="signup"
          layout="vertical"
          size="large"
          initialValues={{ isAdmin: false }}
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item<SignUpFormData>
            name="username"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="Username"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item<SignUpFormData>
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="Password"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item<SignUpFormData>
            name="isAdmin"
            label={
              <span className="text-gray-600 font-medium">
                Register as Admin
              </span>
            }
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              className="h-12 rounded-lg bg-[#FF2D7B] hover:bg-[#e0256b] border-none text-base font-semibold"
            >
              Sign Up
            </Button>
          </Form.Item>
        </Form>

        <div className="text-center mt-4">
          <span className="text-gray-400 text-sm">
            Already have an account?{' '}
          </span>
          <Link
            to="/login"
            className="text-[#FF2D7B] hover:text-[#e0256b] text-sm font-semibold"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  )
}

export default SignUpForm

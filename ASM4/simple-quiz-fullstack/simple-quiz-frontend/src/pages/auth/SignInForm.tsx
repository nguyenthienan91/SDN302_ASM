import React from 'react'
import { Button, Checkbox, Form, Input } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAppDispatch } from '~/redux/hooks'
import { loginUserAPI } from '~/redux/user/userSlice'
import type { SignInFormData } from '../../types/auth'

const SignInForm: React.FC = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const onFinish = async (values: SignInFormData) => {
    const result = await dispatch(
      loginUserAPI({
        username: values.username || '',
        password: values.password || '',
      }),
    )

    if (loginUserAPI.fulfilled.match(result)) {
      toast.success('Login successful!', { theme: 'colored' })
      navigate('/')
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
            Welcome Back
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Sign in to your account to continue
          </p>
        </div>

        <Form
          name="signin"
          layout="vertical"
          size="large"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item<SignInFormData>
            name="username"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="Username"
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item<SignInFormData>
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="Password"
              className="rounded-lg"
            />
          </Form.Item>

          <div className="flex items-center justify-between mb-6">
            <Form.Item<SignInFormData>
              name="remember"
              valuePropName="checked"
              className="mb-0"
            >
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
            <a className="text-[#FF2D7B] hover:text-[#e0256b] text-sm font-medium">
              Forgot password?
            </a>
          </div>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              className="h-12 rounded-lg bg-[#FF2D7B] hover:bg-[#e0256b] border-none text-base font-semibold"
            >
              Sign In
            </Button>
          </Form.Item>
        </Form>

        <div className="text-center mt-4">
          <span className="text-gray-400 text-sm">Don't have an account? </span>
          <Link
            to="/signup"
            className="text-[#FF2D7B] hover:text-[#e0256b] text-sm font-semibold"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  )
}

export default SignInForm

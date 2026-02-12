
"use client"

import { Button, Form, Input, message } from "antd"
import Link from "next/link"


function SignInPage() {

  const onSubmit = (values: any) => {
    try {
      console.log(values)
    } catch (error: any) {
      message.error(error.message)
    }
  }

  return (
    <div className="flex items-center justify-center auth-parent h-screen">
      <Form
        className="bg-white p-5 flex flex-col gap-5 w-[400px]"
        layout="vertical"
        onFinish={onSubmit}
      >
        <div>
          <h1 className="text-xl font-bold uppercase">Sign In</h1>
          <div className="flex gap-5 text-sm">
            Don't have an account? <Link href="/auth/sign-up">Sign Up</Link>
          </div>
        </div>

        <hr />

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Please input your email!" },
            { type: "email", message: "Please input a valid email" },
          ]}
        >
          <Input placeholder="Email" />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true, message: "Please input your password!" },
          ]}
        >
          <Input.Password placeholder="Password" />
        </Form.Item>

        <Button type="primary" htmlType="submit">Sign In</Button>

        <div className="flex justify-end text-sm">
          <Link href="/auth/forgot-password">Forgot Password</Link>
        </div>

      </Form>
    </div>
  )
}

export default SignInPage
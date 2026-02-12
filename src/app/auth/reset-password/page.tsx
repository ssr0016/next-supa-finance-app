


"use client"

import { Button, Form, Input, message } from "antd"
import Link from "next/link"



function ResetPasswordPage() {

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
          <h1 className="text-xl font-bold uppercase">Reset Password</h1>
        </div>

        <hr />

        <Form.Item
          label="New Password"
          name="password"
          rules={[
            { required: true, message: "Please input your password!" },
          ]}
        >
          <Input type="password" placeholder="New Password" />
        </Form.Item>

        <Form.Item
          label="Confirm Password"
          name="confirmPassword"
          rules={[
            { required: true, message: "Please input your confirm password!" },
          ]}
        >
          <Input type="password" placeholder="Confirm Password" />
        </Form.Item>

        <Button type="primary" htmlType="submit">Reset Password</Button>

        <div className="flex justify-end">
          <Link href="/auth/sign-in">Sign In</Link>
        </div>
      </Form>
    </div>
  )
}

export default ResetPasswordPage
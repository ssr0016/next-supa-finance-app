"use client";

import { Button, Form, Input, message } from "antd";

function ForgotPasswordPage() {
  const onSubmit = (values: any) => {
    try {
      console.log(values);
    } catch (error: any) {
      message.error(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center auth-parent h-screen">
      <Form
        className="bg-white p-5 flex flex-col gap-5 w-[400px]"
        layout="vertical"
        onFinish={onSubmit}
      >
        <div>
          <h1 className="text-xl font-bold uppercase">Forgot Password</h1>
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
          <Input placeholder="Enter your email to get the reset password link" />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Send Reset Link
        </Button>
      </Form>
    </div>
  );
}

export default ForgotPasswordPage;

import { Button, Checkbox, Col, Form, Input, message, Row, Select } from "antd";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { addStudentOrAdmin } from "../../../services/users/user.services";
import { classData, subRoleData } from "../constant";
import { createUserWithProfile } from "../../../services/auth/auth.services";

function CreateUserForm() {
  const formRef = useRef();
  const [role, setRole] = useState("");
  const [subRole, setSubRole] = useState("");
  const sendEmail = async (
    userEmail,
    userName,
    user_password,
    verificationLink,
    user_email
  ) => {
    const templateParams = {
      to_name: userName,
      from_name: "fakhre",
      to_mail: userEmail,
      user_password: user_password,
      message: verificationLink,
      user_email: userEmail,
    };
    console.log("templateParams", templateParams);
    try {
      await emailjs.send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
        }
      );
      console.log("Verification email sent successfully!");
    } catch (error) {
      console.error("Failed to send email:", error);
    }
  };

  const onFinish = async (values) => {
    if (!values.name || !values.email || !values.password || !values.role) {
      console.error("Some fields are missing. Please fill all the fields.");
      return;
    }
    if (values.role === "staff" && !values.subRole) {
      message.error("Please select a sub-role for staff!");
      return;
    }
    if (values.role === "student" && (!values.regNumber || !values.class)) {
      message.error("Roll Number and Class are required for students!");
      return;
    }
    try {
      const verificationLink = `http://localhost:3000/verifiction/${values.email}`;
      await createUserWithProfile(values);
      await sendEmail(
        values.email,
        values.name,
        values.password,
        verificationLink
      );
      message.success(
        "User created successfully! A verification email has been sent."
      );
    } catch (error) {
      console.error("Error creating user:", error);
      message.error("Error adding user. Please try again.");
    }
  };

  const handleChange = (value) => {
    console.log(`selected ${value}`);
  };

  // Ensure roll number and class are entered for students

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div>
      <Form
        ref={formRef}
        className="Student-create-form"
        name="basic"
        initialValues={{
          remember: true,
        }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
        layout="vertical"
      >
        <Row gutter={[16, 16]}>
          <Col span={24} md={12}>
            <Form.Item
              label="Name"
              name="name"
              rules={[{ required: true, message: "Please input name!" }]}
            >
              <Input size="large" placeholder="Enter Name ...." />
            </Form.Item>
            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: "Please input Email!" }]}
            >
              <Input size="large" placeholder="Enter Email ...." />
            </Form.Item>
          </Col>
          <Col span={24} md={12}>
            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: "Please input password!" }]}
            >
              <Input.Password size="large" placeholder="Enter Password ..." />
            </Form.Item>
            <Form.Item
              label="Role"
              name="role"
              rules={[{ required: true, message: "Please select a role!" }]}
            >
              <Select
                placeholder="Select Role"
                size="large"
                onChange={(value) => setRole(value)}
              >
                <Select.Option value="student">Student</Select.Option>
                <Select.Option value="staff">Staff</Select.Option>
                <Select.Option value="admin">Admin</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>
        {role === "student" && (
          <Row gutter={[16, 16]}>
            <Col span={24} md={12}>
              <Form.Item
                label="Registration Number"
                name="regNumber"
                rules={[
                  { required: true, message: "Please enter roll number!" },
                ]}
              >
                <Input size="large" placeholder="Enter Roll Number ..." />
              </Form.Item>
            </Col>
            <Col span={24} md={12}>
              <Form.Item
                label="Class"
                name="class"
                placeholder="select class"
                rules={[
                  {
                    required: true,
                    message: "Please select class!",
                  },
                ]}
              >
                <Select
                  size="large"
                  onChange={handleChange}
                  options={classData}
                />
              </Form.Item>
            </Col>
          </Row>
        )}
        {role === "staff" && (
          <Row gutter={[16, 16]}>
            <Col span={24} md={12}>
              <Form.Item
                label="Sub Role"
                name="subRole"
                placeholder="select Sub Role"
                rules={[
                  {
                    required: true,
                    message: "Please select Sub Role!",
                  },
                ]}
              >
                <Select
                  size="large"
                  onChange={(value) => setSubRole(value)}
                  options={subRoleData}
                />
              </Form.Item>
            </Col>
          </Row>
        )}
        <Row>
          <Col span={24} md={6}>
            <Form.Item name="remember" valuePropName="checked" label={null}>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
          </Col>
          <Col span={24} md={6}>
            <Form.Item label={null}>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>
  );
}

export default CreateUserForm;

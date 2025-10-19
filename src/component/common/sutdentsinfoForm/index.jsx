import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getUserDetail,
  getUserId,
  updateUserProfile,
} from "../../../Redux/Users/userSlice";
import { Button, Col, Input, Row, Select, Upload } from "antd";
import Form from "antd/es/form/Form";
import { userDataUpdate } from "../../../services/users/user.services";
import {  uploadImageToCloudinary } from "../../../services/users/cloudinary";
import { classData } from "../constant";
function StudentsInfoForm() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const user = useSelector(getUserDetail);
  const userId = useSelector(getUserId);
  const [imageUrl, setImageUrl] = useState("");

  const handleFileChange = async ({ file }) => {
    if (file && file.originFileObj) {
      const url = await uploadImageToCloudinary(file.originFileObj);
      setImageUrl(url);
    }
  };
 
  const initialValues = {
    name: user?.name || "",
    email: user?.email || "",
    father: user?.father || "",
    contact: user?.contact || "",
    address: user?.address || "",
    gender: user?.gender || "",
    class: user?.class || "",
    age: user?.age || "",
    role: user.role || "",
    regNumber: user.regNumber || "",
    imageUrl:user?.profileImage ||"",
  };

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const updatedValues = {
        ...values,
        profileImage: imageUrl,
      };
      dispatch(updateUserProfile(updatedValues));

      await userDataUpdate(updatedValues, userId);

      console.log("Profile updated:", updatedValues);
    } catch (error) {
      console.error("Error updating profile:", error);
    }

    setLoading(false);
  };

  const handleChange = (value) => {
    console.log(`selected ${value}`);
  };

  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };


  return (
    <div>
      <Form
        name="basic"
        initialValues={initialValues}
        autoComplete="off"
        layout="vertical"
        onFinish={handleSubmit}
      >
        <Row
          gutter={[16, 16]}
          style={{ display: "flex", alignItems: "center" }}
        >
          <Col span={24} md={8}>
            <Form.Item label="Profile Picture" name="profileImage">
              <Upload
                listType="picture-card"
                maxCount={1}
                beforeUpload={() => false} // disable auto upload
                onChange={handleFileChange}
              >
                {imageUrl ? (
                  <img src={imageUrl} alt="profile" style={{ width: "100%" }} />
                ) : (
                  "+ Upload"
                )}
              </Upload>
              {/* <Upload
                listType="picture-card"
                maxCount={1}
                beforeUpload={() => false} // prevent auto upload
              >
                {imageUrl ? (
                  <img src={imageUrl} alt="avatar" style={{ width: "100%" }} />
                ) : (
                  <div>
                    <PlusOutlined />
                    <div>Upload</div>
                  </div>
                )}
              </Upload> */}
            </Form.Item>

            {/* <Form.Item valuePropName="fileList" getValueFromEvent={normFile}>
            <Upload  action="/upload.do" listType="picture-card">
              <button style={{ border: 0, background: "none" }} type="button">
                <PlusOutlined />
                <div style={{ marginTop: 8 }}>Upload</div>
              </button>
            </Upload>
          </Form.Item> */}
          </Col>
          <Col span={24} md={12}>
            <Form.Item
              label="Name"
              name="name"
              rules={[
                {
                  required: true,
                  message: "Please input name!",
                },
              ]}
            >
              <Input size="large" placeholder="Enter Name ...." />
            </Form.Item>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                {
                  required: true,
                  message: "Please input Email!",
                },
              ]}
            >
              <Input size="large" placeholder="Enter Email ...." />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={[16, 16]}>
          <Col span={24} md={12}>
            <Form.Item
              label="Father"
              name="father"
              rules={[
                {
                  required: true,
                  message: "Please input father name!",
                },
              ]}
            >
              <Input size="large" placeholder="Enter Father Name ...." />
            </Form.Item>
          </Col>
          <Col span={24} md={12}>
            <Form.Item
              label="Contact Number"
              name="contact"
              rules={[
                {
                  required: true,
                  message: "Please input Contact Number!",
                },
              ]}
            >
              <Input size="large" placeholder="Enter Contact Number ...." />
            </Form.Item>
          </Col>
          <Col span={24} md={12}>
            <Form.Item
              label="Address"
              name="address"
              rules={[
                {
                  required: true,
                  message: "Please input Address!",
                },
              ]}
            >
              <Input size="large" placeholder="Enter Address ...." />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Gender"
              name="gender"
              placeholder="select Gender"
              rules={[
                {
                  required: true,
                  message: "Please select Gender!",
                },
              ]}
            >
              <Select
                size="large"
                onChange={handleChange}
                options={[
                  { value: "Male", label: "Male" },
                  { value: "Female", label: "Female" },
                ]}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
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
          <Col span={12}>
            <Form.Item
              label="Age"
              name="age"
              rules={[
                {
                  required: true,
                  message: "Please input Age!",
                },
              ]}
            >
              <Input size="large" placeholder="Enter Age ...." />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Registration Number" name="regNumber">
              <Input disabled size="large" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Role" name="role">
              <Input size="large" disabled />
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={6} md={4}>
            <Button type="primary" htmlType="submit" loading={loading}>
              Submit
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
}

export default StudentsInfoForm;

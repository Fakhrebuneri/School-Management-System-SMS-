import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Col, Input, Row, Select, Upload } from "antd";
import Form from "antd/es/form/Form";
import {
  getUserDetail,
  getUserId,
  getUserSubRole,
  updateUserProfile,
} from "../../../Redux/Users/userSlice";
import { userDataUpdate } from "../../../services/users/user.services";
import { uploadImageToCloudinary } from "../../../services/users/cloudinary";

function StaffInfoForm() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const user = useSelector(getUserDetail);
  const userId = useSelector(getUserId);
  const userSubRole = useSelector(getUserSubRole);
  const [selectedFile, setSelectedFile]= useState("")

  const handleFileChange = async (info) => {
    try {
      const latestFile = info.file.originFileObj || info.file; // fallback if originFileObj missing

      if (latestFile instanceof File) {
        setSelectedFile(latestFile)
        console.log("📂 File ready to upload:", latestFile);
      }
    } catch (err) {
      console.error("⚠️ Upload error:", err);
    }
  };

  const initialValues = {
    name: user?.name || "",
    email: user?.email || "",
    father: user?.father || "",
    contact: user?.contact || "",
    address: user?.address || "",
    gender: user?.gender || "",
    field: user?.field || "",
    age: user?.age || "",
    role: user?.role || "",
    subRole: user?.subRole || "",
  };

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      let imageUrl = ""
      if(selectedFile){
      imageUrl = await uploadImageToCloudinary(selectedFile)
      }
      const submitData = {
        ...values,
        profileImage: imageUrl,
      };
      dispatch(updateUserProfile(submitData));

      await userDataUpdate(submitData, userId);

      console.log("Profile updated:", submitData);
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

  const classData = [
    { value: "M Math", label: "M Math" },
    { value: "History", label: "History" },
    { value: "English", label: "English" },
    { value: "Physics", label: "Physics" },
    { value: "Biology", label: "Biology" },
    { value: "Chemistry", label: "Chemistry" },
    { value: "Urdu", label: "Urdu" },
    { value: "Pushto", label: "Pushto" },
    { value: "IT", label: "IT" },
  ];

  return (
    <div>
      <Form
        name="basic"
        initialValues={initialValues}
        autoComplete="off"
        layout="vertical"
        onFinish={handleSubmit}
      >
        <Row gutter={16} style={{ display: "flex", alignItems: "center" }}>
          <Form.Item>
            <Upload
              beforeUpload={() => false} // prevents AntD from auto uploading
              onChange={handleFileChange}
              accept="image/*"
              listType="picture-card"
              maxCount={1}
            >
              {selectedFile ? (
                <img src={selectedFile} alt="profile" style={{ width: "100%" }} />
              ) : (
                "+ Upload"
              )}
            </Upload>
          </Form.Item>
          <Col span={24} md={8}>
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
              label="Father Name"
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
          <Col md={6} span={12}>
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
          {userSubRole === "teacher" ? (
            <Col md={6} span={12}>
              <Form.Item
                label="Field"
                name="field"
                placeholder="select field"
                rules={[
                  {
                    required: true,
                    message: "Please select field!",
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
          ) : null}

          <Col span={24} md={6}>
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
          <Col span={24} md={6}>
            <Form.Item label="Role" name="role">
              <Select size="large" disabled></Select>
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

export default StaffInfoForm;

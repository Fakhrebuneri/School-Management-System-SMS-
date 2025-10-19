import React, { useState, useEffect } from "react";
import { Form, Input, Button, DatePicker, Select, message, Col, Row } from "antd";
import { addDoc, collection } from "firebase/firestore";

import { useSelector } from "react-redux";
import { getUserDetail, getUserId } from "../../../Redux/Users/userSlice";
import dayjs from "dayjs";
import './index.css'
import { fetchUser } from "../../../services/users/user.services";
import { db } from "../../../services/firebase/firebaseconfig";

function AssignTaskForm() {
  const [userData, setUserData] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedSubRole, setSelectedSubRole] = useState(null);
  const [selectedClass, setSelectedClass] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  // Get logged-in user details from Redux
  const loggedInUser = useSelector(getUserDetail); // Get user object
  const loggedInUserId = useSelector(getUserId); // Get only user ID

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUser();
        setUserData(data);
      } catch (error) {
        message.error("Failed to load user data");
      }
    };
    loadUsers();
  }, []);

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setSelectedSubRole(null);
    setSelectedClass(null);
    setFilteredUsers([]);
    form.setFieldsValue({ subRole: undefined, class: undefined, userId: undefined });
  };

  const handleSubRoleChange = (subRole) => {
    setSelectedSubRole(subRole);
    const filtered = userData.filter((user) => user.role === "staff" && user.subRole === subRole);
    setFilteredUsers(filtered);
    form.setFieldsValue({ userId: undefined });
  };

  const handleClassChange = (className) => {
    setSelectedClass(className);
    const filtered = userData.filter((user) => user.role === "student" && user.class === className);
    setFilteredUsers(filtered);
    form.setFieldsValue({ userId: undefined });
  };

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const { title, description, dueDate, userId } = values;
      const selectedUser = userData.find((user) => user.id === userId);
      const assignedUserName = selectedUser ? selectedUser.name : "Unknown";

      const formattedDate = dayjs(dueDate).format("DD/MM/YYYY");
      const assignedOnDate = dayjs().format("DD/MM/YYYY");
      await addDoc(collection(db, "tasks"), {
        title,
        description,
        assignedOn: assignedOnDate, 
        dueDate: formattedDate,
        assignedTo: userId, 
        assignedToName: selectedUser.name,
        assignedBy: loggedInUserId, 
        assignedByName: loggedInUser?.name || "Unknown",
        status: "Assigned",
  
      });

      message.success("Task assigned successfully!");
    } catch (error) {
      console.error("Error assigning task:", error);
      message.error("Failed to assign task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="assign-task-main-container">
    <Form  form={form} name="assign-task" onFinish={onFinish} layout="vertical"  initialValues={{
      assignedByName: loggedInUser?.name, 
    }}>
      <Row gutter={[16,16]}>
        {/* Logged-in User Name (Disabled) */}
        <Col span={24} md={12}>
          <Form.Item label="Assigned By" name="assignedByName">
            <Input size="large" value={loggedInUser} disabled />
          </Form.Item>
        </Col>
     
      
        <Col span={24} md={12}>
          <Form.Item
            name="title"
            label="Task Title"
            rules={[{ required: true, message: "Please enter the task title!" }]}
          >
            <Input size="large" placeholder="Enter task title" />
          </Form.Item>
        </Col>
   
        </Row>
      
      <Row gutter={[16, 16]}>
        <Col span={24} md={12}>
          <Form.Item
            name="description"
            label="Task Description"
            rules={[{ required: true, message: "Please enter the task description!" }]}
          >
            <Input.TextArea placeholder="Enter task description" />
          </Form.Item>
        </Col>
     

     
        <Col span={24} md={8}>
          <Form.Item
            name="dueDate"
            label="Due Date"
            rules={[{ required: true, message: "Please select the due date!" }]}
          >
            <DatePicker size="large" style={{ width: "100%" }} />
          </Form.Item>
        </Col>

    
        <Col span={24} md={8}>
          <Form.Item
            name="role"
            label="Select Role"
            rules={[{ required: true, message: "Please select a role!" }]}
          >
            <Select size="large" placeholder="Select a role" onChange={handleRoleChange}>
              <Select.Option value="student">Student</Select.Option>
              <Select.Option value="staff">Staff</Select.Option>
            </Select>
          </Form.Item>
        </Col>

        {/* Subrole Selection for Staff */}
        {selectedRole === "staff" && (
          <Col span={24} md={8}>
            <Form.Item
              name="subRole"
              label="Select SubRole"
              rules={[{ required: true, message: "Please select a subRole!" }]}
            >
              <Select size="large" placeholder="Select a subRole" onChange={handleSubRoleChange}>
                <Select.Option value="teacher">Teacher</Select.Option>
                <Select.Option value="security">Security</Select.Option>
                <Select.Option value="librarian">Librarian</Select.Option>
                <Select.Option value="accountant">Accountant</Select.Option>
                <Select.Option value="office_boy">Office Boy</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        )}

        {/* Class Selection for Students */}
        {selectedRole === "student" && (
          <Col span={24} md={8}>
            <Form.Item
              name="class"
              label="Select Class"
              rules={[{ required: true, message: "Please select a class!" }]}
            >
              <Select size="large" placeholder="Select a class" onChange={handleClassChange}>
                {["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th"].map((cls) => (
                  <Select.Option key={cls} value={cls}>Class {cls}</Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        )}

        {/* User Selection */}
        <Col span={24} md={8}>
          <Form.Item
            name="userId"
            label="Assign to User"
            rules={[{ required: true, message: "Please select a user!" }]}
          >
            <Select size="large" placeholder="Select a user" disabled={!filteredUsers.length}>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <Select.Option key={user.id} value={user.id}>
                    {user.name}
                  </Select.Option>
                ))
              ) : (
                <Select.Option key="no-user" value={null} disabled>
                  No users available
                </Select.Option>
              )}
            </Select>
          </Form.Item>
        </Col>
      
        </Row>
    <Row>
        <Col span={24} md={8}>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading}>
              Assign Task
            </Button>
          </Form.Item>
        </Col>
      </Row>
    </Form>
    </div>
  );
}

export default AssignTaskForm;

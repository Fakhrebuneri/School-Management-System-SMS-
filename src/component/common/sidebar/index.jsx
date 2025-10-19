import React from "react";
import { Menu } from "antd";
import { Link } from "react-router-dom";
import {
  MdDashboard,
  MdPeopleAlt,
  MdAssignmentAdd,
  MdAssignmentInd,
  MdAssignment,
} from "react-icons/md";
import { BiTask } from "react-icons/bi";
import "./index.css";
import { useSelector } from "react-redux";
import { getUserRole, getUserSubRole } from "../../../Redux/Users/userSlice";
import { FaUserGraduate, FaUserPlus } from "react-icons/fa";
import { AiOutlineFileDone } from "react-icons/ai";

const SideBarApp = ({ collapsed }) => {
  const userRole = useSelector(getUserRole);
  const userSubRole = useSelector(getUserSubRole);
  return (
    <Menu
      className="side-bar-menu-container"
      mode="inline"
      defaultSelectedKeys={["1"]}
      inlineCollapsed={collapsed}
    >
      <Menu.Item key="1" icon={<MdDashboard />}>
        <Link to="dashboard">Dashboard</Link>
      </Menu.Item>

      {userRole && userRole === "admin" && (
        <Menu.Item key="2" icon={<FaUserPlus />}>
          <Link to="createsstudent">Create User</Link>
        </Menu.Item>
      )}

      <Menu.Item key="3" icon={<FaUserGraduate />}>
        <Link to="teachers">Teachers</Link>
      </Menu.Item>
      <Menu.Item key="4" icon={<MdPeopleAlt />}>
        <Link to="studentlist">Students</Link>
      </Menu.Item>
      <Menu.SubMenu key="sub1" icon={<BiTask />} title="Task">
        {(userRole === "admin" ||
          userSubRole === "teacher" ||
          userSubRole === "accountant" ||
          userSubRole === "librarian") && (
          <Menu.Item key="8">
            <Link to="assigntask" className="sub-menu-item-container">
              <MdAssignmentAdd /> Assign Task
            </Link>
          </Menu.Item>
        )}

        {userRole === "admin" ? (
          <Menu.Item key="9">
            <Link to="mytask" className="sub-menu-item-container">
              {" "}
              <MdAssignment /> All Tasks
            </Link>
          </Menu.Item>
        ) : (
          <Menu.Item key="10">
            <Link to="mytask" className="sub-menu-item-container">
              <AiOutlineFileDone /> My Tasks
            </Link>
          </Menu.Item>
        )}
        {(userRole === "admin" ||
          userSubRole === "teacher" ||
          userSubRole === "accountant" ||
          userSubRole === "librarian") && (
          <Menu.Item key="10">
            <Link to="assignedtask" className="sub-menu-item-container">
              <MdAssignmentInd /> Assigned Tasks
            </Link>
          </Menu.Item>
        )}
      </Menu.SubMenu>
    </Menu>
  );
};

export default SideBarApp;

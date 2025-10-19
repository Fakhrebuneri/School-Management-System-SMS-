import { Avatar, Button, Dropdown, Input } from "antd";
import React from "react";
import "./index.css";
import {
  AudioOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { RiLogoutCircleRLine, RiMessage2Fill } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearUser, getUserDetail } from "../../../Redux/Users/userSlice";
import Search from "antd/es/transfer/search";
import { IoMdNotifications } from "react-icons/io";
import { AiOutlineMenu } from "react-icons/ai";

function AppNavbar({ isMobile, openDrawer }) {
  const user = useSelector(getUserDetail);
  const dispatch = useDispatch();
  const userName = user?.name || "Guest";
  console.log("user name", userName);
  const userInitials =
    userName.length > 1
      ? userName.slice(0, 2).toUpperCase()
      : userName.toUpperCase();
  const handleLogOut = () => {
    dispatch(clearUser());
  };

  const items = [
    {
      key: "1",
      label: "My Account",
      disabled: true,
    },
    {
      type: "divider",
    },
    {
      key: "2",
      label: (
        <Link to="profile">
          <CgProfile /> Profile
        </Link>
      ),
    },
    {
      key: "3",
      label: "Settings",
      icon: <SettingOutlined />,
    },
    {
      key: "4",
      label: (
        <Link onClick={handleLogOut} to={"/"}>
          <RiLogoutCircleRLine /> Log Out
        </Link>
      ),
    },
  ];
  const suffix = (
    <AudioOutlined
      style={{
        fontSize: 18,
        color: "#1677ff",
      }}
    />
  );
  return (
    <div className="app-nav-main-container">
      {isMobile && (
        <Button
          icon={<AiOutlineMenu />}
          onClick={openDrawer}
          className="mobile-menu-btn"
        />
      )}
      <div className="app-nav-user-info-container">
        <span>Welcome {userName || "Guest"}</span>
      </div>
      <div className="right-side-nav-container">
        {/* <Search
          placeholder="input search text"
          enterButton="Search"
          size="large"
          suffix={suffix}
          className="nav-bar-search"
       
        /> */}
        <RiMessage2Fill className="navbar-icon" />
        <IoMdNotifications className="navbar-icon" />
        <Dropdown menu={{ items }} className="nav-drop-down">
          <a onClick={(e) => e.preventDefault()}>
            <Avatar className="navbar-avtar">{userInitials}</Avatar>
          </a>
        </Dropdown>
      </div>
    </div>
  );
}

export default AppNavbar;

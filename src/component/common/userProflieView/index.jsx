import { Avatar, Divider, Modal } from "antd";
import React, { useState } from "react";
import imagepro from "../../../assest/pexels-fwstudio-33348-129731.jpg";
import "./index.css";
import { RiEditFill } from "react-icons/ri";
import StudentsInfoForm from "../sutdentsinfoForm";
import { useSelector } from "react-redux";
import StaffInfoForm from "../../common/staffinfoForm";
import { getUserDetail, getUserRole, getUserSubRole } from "../../../Redux/Users/userSlice";
const UserProfileView = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const userRole = useSelector(getUserRole);
  const user = useSelector(getUserDetail);
  const userSubRole = useSelector(getUserSubRole);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <div className="user-profile-main-container">
      <Divider orientation="left" style={{ borderColor: "#7cb305" }}>
        My Profile
      </Divider>
      <div className="user-profile-card-top">
        <Avatar size={60} src={user?.profileImage ? user?.profileImage : imagepro}/> 
        {/* <div className="u-p-t-card-img-container">
          <img className="u-p-t-card-img" src={user?.profileImage ? user?.profileImage : imagepro} alt="img" />
        </div> */}
        <div className="u-p-t-card-text-container">
          <span className="u-p-tcard-user-name">{user?.name || ""}</span>
          <span className="u-p-t-card-user-role">{user.role || ""}</span>
          <span className="u-p-t-card-user-address">{user?.address || ""}</span>
        </div>
      </div>

      <div className="personal-info-card-main-container">
        <div className="personal-info-card-title-container">
          <span className="personal-info-card-title">Personal Informtion</span>
          <span onClick={showModal} className="personal-info-card-edit-btn">
            Edit <RiEditFill />
          </span>
          <Modal
            title="Edit Profile"
            open={isModalOpen}
            footer={false}
            onOk={handleOk}
            onCancel={handleCancel}
            width={800}
          >
            {userRole === "student" && <StudentsInfoForm />}
            {(userRole === "admin" || userRole === "staff") && (
              <StaffInfoForm />
            )}
          </Modal>
        </div>
        <div className="db-card-mid-line-container"></div>
        <div className="personal-info-container">
          <div className="personal-info-text-container">
            <span className="personal-info-title">Name</span>
            <span className="personal-info-card-desc-text">
              {user?.name || ""}
            </span>
          </div>
          <div className="personal-info-text-container">
            <span className="personal-info-title">Fahter Name</span>
            <span className="personal-info-card-desc-text">
              {user?.father || ""}
            </span>
          </div>

          {userRole === "student" ? (
            <div className="personal-info-text-container">
              <span className="personal-info-title">Class</span>
              <span className="personal-info-card-desc-text">
                {user?.class || ""}
              </span>
            </div>
          ) : userSubRole === "teacher" ? (
            <div className="personal-info-text-container">
              <span className="personal-info-title">Field</span>
              <span className="personal-info-card-desc-text">
                {user?.field || ""}
              </span>
            </div>
          ) : null}

          <div className="personal-info-text-container">
            <span className="personal-info-title">Date of Birth</span>
            <span className="personal-info-card-desc-text">19/20/2004</span>
          </div>
          <div className="personal-info-text-container">
            <span className="personal-info-title">Age</span>
            <span className="personal-info-card-desc-text">
              {user?.age || ""}
            </span>
          </div>

          <div className="personal-info-text-container">
            <span className="personal-info-title">Gender</span>
            <span className="personal-info-card-desc-text">
              {" "}
              {user?.gender || ""}
            </span>
          </div>
          {userRole === "student" ? (
            <div className="personal-info-text-container">
              <span className="personal-info-title">Registration Number</span>
              <span className="personal-info-card-desc-text">
                {user?.regNumber || "N/A"}
              </span>
            </div>
          ) : userRole === "admin" || userRole === "staff" ? (
            <div className="personal-info-text-container">
              <span className="personal-info-title">Staff ID</span>
              <span className="personal-info-card-desc-text">
                {user?.staffId || "N/A"}
              </span>
            </div>
          ) : null}

          <div className="personal-info-text-container">
            <span className="personal-info-title">Email</span>
            <span className="personal-info-card-desc-text">
              {" "}
              {user?.email || ""}
            </span>
          </div>
          <div className="personal-info-text-container">
            <span className="personal-info-title">Contact Number</span>
            <span className="personal-info-card-desc-text">
              {user?.contact || ""}
            </span>
          </div>
          <div className="personal-info-text-container">
            <span className="personal-info-title">Address</span>
            <span className="personal-info-card-desc-text">
              {user?.address || ""}
            </span>
          </div>
          {userRole ==="staff"?(
            <div className="personal-info-text-container">
              <span className="personal-info-title">Sub Role</span>
              <span className="personal-info-card-desc-text">
                {user?.subRole || ""}
              </span>
            </div>
          ):null}
          <div className="personal-info-text-container">
            <span className="personal-info-title">Role</span>
            <span className="personal-info-card-desc-text">
              {user.role || ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileView;

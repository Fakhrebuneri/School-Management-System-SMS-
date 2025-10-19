import { Card, Col, Row } from "antd";
import React, { useEffect, useState } from "react";
import "./index.css";
import ClassWiseAnalysis from "../../component/charts/classwiseAnalysisChart";
import StudentGenderChart from "../../component/charts/studentsgenderchart";
import StudentProgressChart from "../../component/charts/studentsprogresschart";
import StudentAddressChart from "../../component/charts/studentAddressChart";
import SchoolSectionChart from "../../component/charts/schoolSectionChart";
import { IoSpeedometerSharp } from "react-icons/io5";
import NewDashboardChart from "../../component/charts/newdashboardChart";
import TeachersCityChart from "../../component/charts/teaacherCityChart";
import TeachersGenderChart from "../../component/charts/teachergenderChart";
import DashboardCard from "../../component/common/dashboardCard";
import {
  FaBook,
  FaBookOpen,
  FaChalkboardTeacher,
  FaUserGraduate,
} from "react-icons/fa";
import {fetchStudents} from "../../services/students/students.services"
import { fetchAllStaff } from "../../services/staff/staff.services";
function AdminDashboard() {
  const [student, setStudent] = useState("");
  const [staff,setStaff] = useState("")

useEffect(()=>{
studentData()
staffData()
},[])
  const cardsData = [
    {
      icon: FaUserGraduate,
      title: "Student",
      number: student?.length,
      total: student?.length,
      bgColor: "var(--sidebar-background-color)",
    },
    {
      icon: FaChalkboardTeacher,
      title: "Staff",
      number: staff?.length,
      total: staff?.length,
      bgColor: "var(--blue-linear-gradient)",
    },
    {
      icon: FaBookOpen,
      title: "Course",
      number: 21,
      total: 300,
      bgColor: "var(--green-linear-gradient)",
    },
    {
      icon: FaBook,
      title: "Resources",
      number: 400,
      total: 300,
      bgColor: "var(--red-linear-gradient)",
    },
  ];
  const studentData = async ()=>{
   try {
       const response = await  fetchStudents()
       setStudent(response)
       console.log(response)
   } catch (error) {
    console.error(error)
   }
  }
  
  const staffData = async ()=>{
    try {
       const response =await fetchAllStaff();
       setStaff(response)
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <div>
      <span className="admin-dashboard-title-container">
        <IoSpeedometerSharp />
        Dashboard
      </span>

      <div>
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <div className="dashboard-cards-main-container">
              {cardsData.map((card, index) => (
                <DashboardCard key={index} {...card} />
              ))}
            </div>
          </Col>
          <Col span={24} lg={12}>
            <NewDashboardChart />
          </Col>

          <Col span={24} lg={12}>
            <TeachersCityChart />
          </Col>
          <Col span={24}>
            <TeachersGenderChart />
          </Col>

          <Col span={24}>
            <Card title="Class Wise Analysis">
              <ClassWiseAnalysis />
            </Card>
          </Col>
          <Col span={24} md={8}>
            <Card title="Student Gender Distribution">
              <StudentGenderChart />
            </Card>
          </Col>
          <Col span={24} md={8}>
            <Card title="School Section">
              <SchoolSectionChart />
            </Card>
          </Col>
          <Col span={24} md={8}>
            <Card title="Student Address">
              <StudentAddressChart />
            </Card>
          </Col>
          <Col span={24}>
            <Card title="Student Progress">
              <StudentProgressChart />
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}

export default AdminDashboard;

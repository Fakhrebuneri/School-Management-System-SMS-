import React, { useEffect, useState } from "react";
import { Button, Table, message } from "antd";
import { getDocs, collection, where, query } from "firebase/firestore";
import { useSelector } from "react-redux";
import CustomModalTask from "../../common/customModaltask";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import "./index.css";
import { getUserId, getUserRole, getUserSubRole } from "../../../Redux/Users/userSlice";
import { db } from "../../../services/firebase/firebaseconfig";


const MyTaskTable = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTasks, setSelectedTasks] = useState([]);
  const userRole = useSelector(getUserRole);
  const userId = useSelector(getUserId);
  const userSubRole =  useSelector(getUserSubRole);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const tasksRef = collection(db, "tasks");
      let querySnapshot;
      if (userRole === "admin" ) {
        querySnapshot = await getDocs(tasksRef);
      } else if (userRole === "student"|| userSubRole ==="teacher" || userSubRole === "accountant" || userSubRole ==="librarian" || userSubRole ==="security" || userSubRole ==="office_boy") {
        const q = query(tasksRef, where("userId", "==", userId));
        querySnapshot = await getDocs(q);
      }
      const tasksData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTasks(tasksData);
      setLoading(false);
    } catch (error) {
      message.error("Failed to load tasks");
    }
  };

  useEffect(() => {
    loadTasks();
  }, [userRole, userId]);

  const actionOnUpdateTask = () => {
    loadTasks();
  };

  const dataWithUserName = tasks.map((task) => {
    return {
      ...task,
    };
  });

  const columns = [
    {
      title: "Assign To",
      dataIndex: "assignedToName",
      key: "assignedToName",
    },
    {
      title: "Task",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Date Assigned",
      dataIndex: "dueDate",
      key: "dueDate",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
    },
    {
      title: "Marks",
      dataIndex: "marks",
      key: "marks",
    },
    {
      title: "Action",
      key: "action",
      render: (record) => (
        <Button
          className="open-modal-btn"
          onClick={() => {
            if (userRole === "admin" || userSubRole ==="teacher" || userSubRole === "accountant" || userSubRole ==="librarian") {
              setSelectedTasks([record]);
            } else if (userRole === "student" || userSubRole ==="security" || userSubRole ==="office_boy") {
              setSelectedTasks([record]);
            }
            setIsModalOpen(true);
          }}
        >
          <MdOutlineRemoveRedEye />
        </Button>
      ),
    },
  ];

  return (
    <div>
      <Table
        className="custom-table"
        columns={columns}
        dataSource={dataWithUserName}
        loading={loading}
        pagination={{ pageSize: 5 }}
      />
      <CustomModalTask
        isOpen={isModalOpen}
        setIsOpen={setIsModalOpen}
        tasks={selectedTasks}
        userRole={userRole}
        onUpdate={actionOnUpdateTask}
      />
    </div>
  );
};

export default MyTaskTable;

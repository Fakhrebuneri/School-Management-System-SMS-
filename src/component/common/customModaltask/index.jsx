import { Button, Input, Modal, message } from "antd";
import TextArea from "antd/es/input/TextArea";
import React, { useState } from "react";
import { doc,  updateDoc } from "firebase/firestore";
import "./index.css";
import { db } from "../../../services/firebase/firebaseconfig";

function CustomModalTask({ isOpen, setIsOpen, tasks, userRole, onUpdate }) {
  const [loading, setLoading] = useState(false);
  const [studentResponse, setStudentResponse] = useState("");
  const [getmarks, setGetMarks] = useState("");

  const handleStudentSubmit = async (taskId) => {
    setLoading(true);
    try {
      const taskRef = doc(db, "tasks", taskId);
      await updateDoc(taskRef, {
        submitTask: studentResponse,
        status: "Completed",
      });
      message.success("Task submitted successfully!");
      setIsOpen(false);
    } catch (error) {
      console.error("Error submitting task:", error);
      message.error("Failed to submit task");
    } finally {
      setLoading(false);
    }
  };

  const handleMarkTask = async (taskId) => {
    setLoading(true);
    try {
      const taskRef = doc(db, "tasks", taskId);

      await updateDoc(taskRef, {
        marks: getmarks,
      });

      message.success("Marks updated successfully!");
      setIsOpen(false);
    } catch (error) {
      console.error("Error updating marks:", error);
      message.error("Failed to update marks");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={userRole === "admin" ? "Task" : "Your Task"}
      open={isOpen}
      onCancel={() =>{ setIsOpen(false);
        onUpdate()
      }

      }
      footer={null}
      closable={!loading}
    >
      {userRole === "admin" ? (
        <div className="modal-card-main-container">
          <div className="modal-card-title-container">
            {tasks.length === 0 ? (
              <p>No tasks assigned yet</p>
            ) : (
              tasks.map((task) => (
                <div key={task.id} className="task-item">
                  <span>
                    <strong>Student Name:</strong> {task.studentName}
                  </span>
                  <span>
                    <strong>Task Title: </strong> {task.title}
                  </span>
                  <span className="modal-card-title">
                    <strong>Description:</strong> {task.description}
                  </span>
                  <div>
                    <span>
                      <strong>Submit Task:</strong>{" "}
                      {task.submitTask ? task.submitTask : "No response yet"}
                    </span>

                    <Input
                      value={task.marks ? task.marks : getmarks}
                      onChange={(e) => {
                        if (!task.marks) setGetMarks(e.target.value);
                      }}
                      placeholder="Enter Marks"
                    />
                  </div>

                  <div className="modal-submit-btn-container">
                    <Button
                      className="modal-submit-btn"
                      onClick={() => {handleMarkTask(task.id)}}
                      type="primary"
                      loading={loading}
                    >
                      Submit Marks
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="modal-card-main-container">
          <div className="modal-card-title-container">
            {tasks.length === 0 ? (
              <p>No tasks assigned yet</p>
            ) : (
              tasks.map((task) => (
                <div key={task.id} className="task-item-student">
                  <div className="student-modle-show-task-title">
                    <span className="student-task-title">
                      {" "}
                      <strong>Task Title: </strong> {task.title}
                    </span>
                    <span className="modal-task-description">
                      <strong>Task Description: </strong> {task.description}
                    </span>
                  </div>

                  <TextArea
                    rows={4}
                    placeholder="Your response here"
                    value={task.submitTask ? task.submitTask : studentResponse}
                    onChange={(e) => {
                      if (!task.submitTask) setStudentResponse(e.target.value);
                    }}
                  />

                  <div className="modal-submit-btn-container">
                    <Button
                      className="modal-submit-btn"
                      type="primary"
                      onClick={() => handleStudentSubmit(task.id)}
                      loading={loading}
                    >
                      Submit Task
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}

export default CustomModalTask;

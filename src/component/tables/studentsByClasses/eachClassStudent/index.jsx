import { message, Table } from 'antd';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchStudents } from '../../../../services/students/students.services';


const EachClassStudentPage = () => {
  const { className } = useParams(); 
  const [studentsData, setStudentsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const allStudents = await fetchStudents();
        const filteredStudents = allStudents.filter(student => student.class === className);
        setStudentsData(filteredStudents);
      } catch (error) {
        message.error('Failed to load student data');
      } finally {
        setLoading(false);
      }
    };

    if (className) {
      getData();
    }
  }, [className]);

  const columns = [
    { title: 'Name', dataIndex: 'name', render: (text) => text || 'N/A' },
    { title: 'Father ', dataIndex: 'father', render: (text) => text || 'N/A' },
    { title: 'Email', dataIndex: 'email', render: (text) => text || 'N/A' },
    { title: 'Phone Number', dataIndex: 'phone', render: (text) => text || 'N/A' },
   
  ];

  return (
    <div>
      <h2>Students in Class: {className}</h2>
      <Table
        className="custom-table"
        columns={columns}
        dataSource={studentsData}
        loading={loading}
        rowKey="id"
      />
    </div>
  );
}

export default EachClassStudentPage;

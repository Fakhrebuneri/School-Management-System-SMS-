import { message, Table, Button } from 'antd';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdOutlineRemoveRedEye } from 'react-icons/md';
import { fetchStudentsByClass } from '../../../services/students/students.services';


const StudentByClasses = () => {
    const [studentsData, setStudentsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
      const getData = async () => {
        try {
          const data = await fetchStudentsByClass();
          setStudentsData(data);
        } catch (error) {
          message.error('Failed to load student data');
        } finally {
          setLoading(false);
        }
      };

      getData();
    }, []);

    const columns = [
      {
        title: 'Class',
        dataIndex: 'className',
        render: (text) => text || 'N/A',
      },
      {
        title: 'Total Students',
        dataIndex: 'totalStudents',
        render: (text) => text || 'N/A',
      },
      {
        title: 'Action',
        key: 'action',
        render: (_, record) => (
          <Button 
          
            onClick={() => navigate(`/students/${record.className}`)} // Navigate to new page
          >
             <MdOutlineRemoveRedEye  color='blue'/>
          </Button>
        ),
      },
    ];
  
    return (
      <div>
        <Table
          className="custom-table"
          columns={columns}
          dataSource={studentsData}
          loading={loading}
          rowKey="className"
        />
      </div>
    );
}

export default StudentByClasses;

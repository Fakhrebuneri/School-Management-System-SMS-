import { message, Table } from 'antd';
import React, { useEffect, useState } from 'react';
import { fetchStudents } from '../../../services/firebaseService'; 


function ListStudent() {
  const [studentsData, setStudentsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const studentsData = await fetchStudents(); 
        setStudentsData(studentsData); 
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
      title: 'Name',
      dataIndex: 'name',
      render: (text) => (text ? text : 'N/A'),  
    },
    {
      title: 'Email',
      dataIndex: 'email',
      render: (text) => (text ? text : 'N/A'), 
    },
    {
      title: 'Phone Number',
      dataIndex: 'phone', 
      render: (text) => (text ? text : 'N/A'), 
    },
    {
      title: 'Address',
      dataIndex: 'address',
      render: (text) => (text ? text : 'N/A'), 
    },
    
  ];


  const onChange = (pagination, filters, sorter, extra) => {
    console.log('params', pagination, filters, sorter, extra);
  };

  return (
    <div>
      <Table
       className="custom-table"
        columns={columns}
        dataSource={studentsData}
        loading={loading} 
        onChange={onChange}
        rowKey="key" 
      />
    </div>
  );
}

export default ListStudent;

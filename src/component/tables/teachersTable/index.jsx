import { message, Table } from 'antd';
import React, { useEffect, useState } from 'react';
import { fetchTeacher } from '../../../services/staff/staff.services';



function OurTeacher() {
  const [teacherData, setTeacherData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const teacherData = await fetchTeacher(); 
        setTeacherData(teacherData); 
      } catch (error) {
        message.error('Failed to load teachers data');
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
        dataSource={teacherData}
        loading={loading} 
        onChange={onChange}
        rowKey="key" 
      />
    </div>
  );
}

export default OurTeacher;

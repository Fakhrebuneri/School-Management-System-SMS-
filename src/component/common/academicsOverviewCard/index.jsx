import React from 'react'
import { FaArrowCircleRight, FaBook, FaBookOpen, FaChalkboardTeacher, FaUserGraduate } from 'react-icons/fa';
import './index.css'
function AcademicsOverviewCard() {

    const AcdemicsCardData=[
        {
          id:1,
          name:"students",
          count:"1022",
          icon:<FaUserGraduate/>,
        },{
          id:2,
          name:"teacher",
          count:"1022",
          icon:<FaChalkboardTeacher/>,
        },{
          id:3,
          name:"Course",
          count:"1022",
          icon:<FaBookOpen/>,
        },{
          id:4,
          name:"Resource",
          count:"1022",
          icon:<FaBook/>,
        }
    ]
  return (
    <div className='acdemic-card-main-container'>
        {AcdemicsCardData.map((item)=>(
        <div className='acdemic-card-container' key={item.id}>
            <div className='acdemic-card-top-container' >
                <span className='acdemic-card-title'>{item.name}</span>
                <span className='acdemic-card-icon-container'>{item.icon}</span>
            </div>
            <div className='acdemic-card-buttom-container'>
                <span className='acdemic-card-count'>{item.count}</span>
                <span className='acdemic-card-btn-icon-container'><FaArrowCircleRight  /></span>
            </div>
        </div>
        ))} 
    </div>
  )
}

export default AcademicsOverviewCard;

import "./index.css";


const DashboardCard = ({icon: Icon, title, number, total, bgColor }) => {
  return (
    <>
    <div className="dashboard-card-container">
      <div className="dashboard-card-top-container">
        <div
          className="dashboard-card-icon-container"
          style={{ background: bgColor }}
        >
          <Icon className="dashboard-card-icon" />
        </div>
        <div className="dashbaord-card-top-text-container">
          <span className="db-card-title">{title}</span>
          <span className="db-card-number">{number}</span>
        </div>
      </div>
      <div className="db-card-mid-line-container"></div>
      <span className="db-buttom-text-container">
        <span className="db-buttom-number">{total}</span> total
      </span>
    </div>
  {/* <div className="dashboard-cards-main-container">
    
      <div className="dashboard-card-container">
        <div className="dashboard-card-top-container">
          <div className="dashboard-card-icon-container">
            <FaUserGraduate className="dashboard-card-icon" />
          </div>
          <div className="dashbaord-card-top-text-container">
            <span className="db-card-title">Student</span>
            <span className="db-card-number">261</span>
          </div>
        </div>
        <div className="db-card-mid-line-container"></div>
        <span className="db-buttom-text-container">
          <span className="db-buttom-number">300</span> total
        </span>
      </div>

      <div className="dashboard-card-container">
        <div className="dashboard-card-top-container">
          <div className="dashboard-card-icon-container" style={{background:" linear-gradient(195deg, rgb(73, 163, 241), rgb(26, 115, 232))"}}>
            <FaChalkboardTeacher className="dashboard-card-icon" />
          </div>
          <div className="dashbaord-card-top-text-container">
            <span className="db-card-title">Teacher</span>
            <span className="db-card-number">261</span>
          </div>
        </div>
        <div className="db-card-mid-line-container"></div>
        <span className="db-buttom-text-container">
          <span className="db-buttom-number">300</span> total
        </span>
      </div>

 


      <div className="dashboard-card-container">
        <div className="dashboard-card-top-container">
          <div className="dashboard-card-icon-container" style={{background:' linear-gradient(195deg, rgb(102, 187, 106), rgb(67, 160, 71))'}}>
            <FaBookOpen className="dashboard-card-icon" />
          </div>
          <div className="dashbaord-card-top-text-container">
            <span className="db-card-title">Course</span>
            <span className="db-card-number">21</span>
          </div>
        </div>
        <div className="db-card-mid-line-container"></div>
        <span className="db-buttom-text-container">
          <span className="db-buttom-number">300</span> total
        </span>
      </div>



      <div className="dashboard-card-container">
        <div className="dashboard-card-top-container">
          <div className="dashboard-card-icon-container" style={{background:'linear-gradient(195deg, rgb(236, 64, 122), rgb(216, 27, 96))'}}> 
            <FaBook className="dashboard-card-icon" />
          </div>
          <div className="dashbaord-card-top-text-container">
            <span className="db-card-title">Resource</span>
            <span className="db-card-number">400</span>
          </div>
        </div>
        <div className="db-card-mid-line-container"></div>
        <span className="db-buttom-text-container">
          <span className="db-buttom-number">300</span> total
        </span>
      </div>
    </div> */}
    </>
  );
};

export default DashboardCard;

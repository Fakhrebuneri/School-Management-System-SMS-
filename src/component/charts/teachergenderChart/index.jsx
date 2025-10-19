import { ResponsiveBar } from "@nivo/bar";
import React from "react";
import "./index.css";
import { LuClock4 } from "react-icons/lu";

const TeachersGenderChart = () => {
    const data = [
        { "gender": "Male", "teacher": 30 },
        { "gender": "Female", "teacher": 20 },
      
    ];
  return (
    <div className="new-db-chart-main-container">
      <div className="new-db-chart-card-main-container">
        <div
          className="new-db-card-chart-container"
          style={{
            background:
             "linear-gradient(195deg, rgb(66, 66, 74), rgb(25, 25, 25)",
          }}
        >
          <ResponsiveBar
            data={data}
            keys={['teacher']} 
            indexBy="gender" 
            margin={{ top: 10, right: 10, bottom: 20, left: 10 }}
            padding={0.3}
            valueScale={{ type: 'linear' }}
            indexScale={{ type: 'band', round: true }}
            colors={['#fff']} 
            axisTop={null}
            axisRight={null}
            axisLeft={null}
            axisBottom={{
                tickSize: 5,
                tickPadding: 1,
                tickRotation: 0,
                legendPosition: 'middle',
                legendOffset: 32,
                tickColor: '#fff',  
                tickTextColor: '#ffff',
                legendTextColor: 'orange',  
            }}
            labelSkipWidth={12}
            labelSkipHeight={12}
            labelTextColor={{
                from: "color",
                modifiers: [["darker", 1.6]],
              }}
            legends={[]}
          />
        </div>
        <div className="new-db-chart-buttom-container">
          <div className="new-db-chart-buttom-top-container">
            <span className="new-db-title">Teacher</span>
            <span className="new-db-desc-text">
              Lorem ipsum dolor sit amet.
            </span>
          </div>
          <div className="db-card-mid-line-container"></div>
          <span className="new-db-buttom-text">
            {" "}
            <LuClock4 />
            Lorem ipsum dolor sit amet.
          </span>
        </div>
      </div>
    </div>
  );
};

export default TeachersGenderChart;

import { ResponsiveLine } from "@nivo/line";
import React from "react";
import "./index.css";
import { LuClock4 } from "react-icons/lu";

const NewDashboardChart = () => {
  const data = [
    {
      id: "Student Progress",
      color: "hsl(200, 70%, 50%)",
      data: [
        { x: "M", y: 10 },
        { x: "T", y: 20 },
        { x: "W", y: 10 },
        { x: "t", y: 10 },
        { x: "F", y: 30 },
        { x: "S", y: 20 },
        { x: "s", y: 0 },
      ],
    },
  ];
  return (
    <div className="new-db-chart-main-container">
      <div className="new-db-chart-card-main-container">
        <div className="new-db-card-chart-container">
          <ResponsiveLine
            data={data}
            margin={{ top: 10, right: 10, bottom: 30, left: 30 }}
            xScale={{ type: "point" }}
            yScale={{
              type: "linear",
              min: 0,
              max: 40,
              stacked: false,
            }}
            enableGridX={false}
            pointSize={10}
            pointColor={{ theme: "background" }}
            pointBorderWidth={2}
            pointBorderColor={{ from: "serieColor" }}
            pointLabel="data.yFormatted"
            pointLabelYOffset={-12}
            enableTouchCrosshair={true}
            useMesh={true}
            legends={[]}
            curve="monotoneX"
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

export default NewDashboardChart;

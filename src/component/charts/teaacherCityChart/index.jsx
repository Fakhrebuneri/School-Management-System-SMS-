import { ResponsiveBar } from '@nivo/bar';
import React from 'react'
import './index.css'
import { LuClock4 } from 'react-icons/lu';

const TeachersCityChart = () => {
    const data = [
        { address: "City A", teacher: 12 },
        { address: "City B", teacher: 10 },
        { address: "City C", teacher: 5 },
        { address: "City D", teacher: 6 },
      ];
  return (
    <div className='new-db-chart-main-container'>
        <div  className="new-db-chart-card-main-container" >
                    <div  className="new-db-card-chart-container" style={{background: "linear-gradient(195deg, rgb(102, 187, 106), rgb(67, 160, 71))"}}>
                      <ResponsiveBar
                                    data={data}
                                    keys={['teacher']} 
                                    indexBy="address" 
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
                    <div  className="new-db-chart-buttom-container">
                      <div  className="new-db-chart-buttom-top-container">
                      <span className="new-db-title">Teacher</span>
                      <span  className="new-db-desc-text">Lorem ipsum dolor sit amet.</span>
                      </div>
                      <div className="db-card-mid-line-container"></div>
                      <span  className="new-db-buttom-text"> <LuClock4 />Lorem ipsum dolor sit amet.</span>
                    </div>
                  </div>
    </div>
  )
}

export default TeachersCityChart;

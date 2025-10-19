import React from 'react';
import { ResponsiveLine } from '@nivo/line';

function StudentProgressChart() {
   
    const data = [
        {
            id: 'Student Progress',
            color: 'hsl(200, 70%, 50%)', 
            data: [
                { x: 'Week 1', y: 50 },  
                { x: 'Week 2', y: 60 },
                { x: 'Week 3', y: 70 },
                { x: 'Week 4', y: 80 },
                { x: 'Week 5', y: 90 },
                { x: 'Week 6', y: 100 } 
            ]
        }
    ];

    return (
        <div style={{ textAlign: 'center', height: '400px' }}>
         
            <h2>Student Progress Over Time</h2>
            <p><strong>Progress Timeline:</strong></p>
            <p><strong>Week 1:</strong> 50% | <strong>Week 2:</strong> 60% | <strong>Week 3:</strong> 70% | <strong>Week 4:</strong> 80% | <strong>Week 5:</strong> 90% | <strong>Week 6:</strong> 100%</p>

       
            <div style={{ height: '300px' }}>
                <ResponsiveLine
                    data={data}
                    margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
                    xScale={{ type: 'point' }} 
                    yScale={{
                        type: 'linear',
                        min: 0,
                        max: 100,
                        stacked: false,
                    }}
                    axisTop={null}
                    axisRight={null}
                    axisBottom={{
                        tickSize: 5,
                        tickPadding: 5,
                        tickRotation: 0,
                        legend: 'Week',
                        legendPosition: 'middle',
                        legendOffset: 36,
                    }}
                    axisLeft={{
                        tickSize: 5,
                        tickPadding: 5,
                        tickRotation: 0,
                        legend: 'Progress (%)',
                        legendPosition: 'middle',
                        legendOffset: -40,
                    }}
                    pointSize={10}
                    pointColor={{ theme: 'background' }}
                    pointBorderWidth={2}
                    pointBorderColor={{ from: 'serieColor' }}
                    pointLabel="data.yFormatted"
                    pointLabelYOffset={-12}
                    enableTouchCrosshair={true}
                    useMesh={true}
                    legends={[]}
                />
            </div>
        </div>
    );
}

export default StudentProgressChart;

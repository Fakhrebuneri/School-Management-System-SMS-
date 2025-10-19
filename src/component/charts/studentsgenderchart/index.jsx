import React from 'react';
import { ResponsivePie } from '@nivo/pie';

function StudentGenderChart() {
    const data = [
        { id: 'Male', label: 'Male', value: 60 },
        { id: 'Female', label: 'Female', value: 40 }
    ];

    return (
        <div style={{ textAlign: 'center' }}>
            {/* Pie Chart below the data */}
            <div style={{ height: '400px' }}>
                <ResponsivePie
                    data={data}
                    margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
                    innerRadius={0.4} // Makes the chart a donut chart
                    padAngle={0.7}
                    cornerRadius={3}
                    activeOuterRadiusOffset={8}
                    borderWidth={1}
                    borderColor={{
                        from: 'color',
                        modifiers: [['darker', 0.2]]
                    }}
                    arcLinkLabelsSkipAngle={10}
                    arcLinkLabelsTextColor="#333333"
                    arcLinkLabelsThickness={2}
                    arcLinkLabelsColor={{ from: 'color' }}
                    arcLabelsSkipAngle={10}
                    arcLabelsTextColor={{
                        from: 'color',
                        modifiers: [['darker', 2]]
                    }}
                    colors={['#3498db', '#e74c3c']}  // Blue for Male, Red for Female
                />
            </div>
        </div>
    );
}

export default StudentGenderChart;

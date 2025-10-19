import React from 'react';
import { ResponsiveBar } from '@nivo/bar';

const ClassWiseAnalysis = () => {
    const data = [
        {
            "class": "Class 1",
            "male": 30,
            "female": 40,
        },
        {
            "class": "Class 2",
            "male": 50,
            "female": 60,
        },
        {
            "class": "Class 3",
            "male": 40,
            "female": 50,
        },
        {
            "class": "Class 4",
            "male": 60,
            "female": 70,
        }
    ];

    return (
        <div style={{ height: '400px' }}>
            <ResponsiveBar
                data={data}
                keys={['male', 'female']}  // Separate bars for male and female
                indexBy="class"  // Index by class names
                margin={{ top: 20, right: 50, bottom: 70, left: 60 }}
                padding={0.3}
                valueScale={{ type: 'linear' }}
                indexScale={{ type: 'band', round: true }}
                colors={['#3498db', '#e74c3c']}  // Blue for Male, Red for Female
                axisTop={null}
                axisRight={null}
                axisBottom={{
                    tickSize: 5,
                    tickPadding: 5,
                    tickRotation: 0,
                    legend: 'Class',
                    legendPosition: 'middle',
                    legendOffset: 32,
                }}
                axisLeft={{
                    tickSize: 5,
                    tickPadding: 5,
                    tickRotation: 0,
                    legend: 'Count',
                    legendPosition: 'middle',
                    legendOffset: -40,
                }}
                labelTextColor={{
                    from: 'color',
                    modifiers: [
                        ['darker', 1.6]
                    ]
                }}
                groupMode="grouped"  // Group the male and female bars side by side
                legends={[
                    {
                        dataFrom: 'keys',
                        anchor: 'bottom-right',
                        direction: 'column',
                        justify: false,
                        translateX: 120,
                        translateY: 0,
                        itemsSpacing: 2,
                        itemWidth: 100,
                        itemHeight: 20,
                        itemDirection: 'left-to-right',
                        itemOpacity: 0.85,
                        symbolSize: 20,
                    }
                ]}
            />
        </div>
    );
}

export default ClassWiseAnalysis;

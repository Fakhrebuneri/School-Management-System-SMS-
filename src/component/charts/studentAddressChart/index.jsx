import React from 'react';
import { ResponsiveBar } from '@nivo/bar';

const StudentAddressChart = () => {
    const data = [
        { "address": "City A", "students": 120 },
        { "address": "City B", "students": 80 },
        { "address": "City C", "students": 45 },
        { "address": "City D", "students": 60 }
    ];

    return (
        <div style={{ height: '400px' }}>
            <ResponsiveBar
                data={data}
                keys={['students']} 
                indexBy="address" 
                margin={{ top: 20, right: 50, bottom: 50, left: 60 }}
                padding={0.3}
                valueScale={{ type: 'linear' }}
                indexScale={{ type: 'band', round: true }}
                colors={{ scheme: 'nivo' }}  
                axisTop={null}
                axisRight={null}
                axisBottom={{
                    tickSize: 5,
                    tickPadding: 5,
                    tickRotation: 0,
                    legend: 'City/Address',
                    legendPosition: 'middle',
                    legendOffset: 32,
                }}
                axisLeft={{
                    tickSize: 5,
                    tickPadding: 5,
                    tickRotation: 0,
                    legend: 'Number of Students',
                    legendPosition: 'middle',
                    legendOffset: -40,
                }}
                labelSkipWidth={12}
                labelSkipHeight={12}
                labelTextColor={{
                    from: 'color',
                    modifiers: [
                        ['darker', 1.6]
                    ]
                }}
                legends={[]}
            />
        </div>
    );
};

export default StudentAddressChart;

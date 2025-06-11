import { Radar, RadarChart, PolarGrid, Legend, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const radarColors = [
  { stroke: '#8884d8', fill: '#8884d8' },
  { stroke: '#82ca9d', fill: '#82ca9d' },
  { stroke: '#ff7300', fill: '#ff7300' },
  { stroke: '#ffcc00', fill: '#ffcc00' },
  { stroke: '#00c4b4', fill: '#00c4b4' },
];

function DomainRadarChart ({ dataResults }) {
  return (
    <div>
      <ResponsiveContainer width="100%" height={400}>
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={dataResults}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis angle={30} domain={[0, 1]} />

          {
            dataResults && dataResults.map((data, index) => (
              <Radar key={index} name={data.subject} dataKey="A"
              stroke={radarColors[index % radarColors.length].stroke}
              fill={radarColors[index % radarColors.length].fill}
              fillOpacity={0.6} />
            ))
          }
          <Legend />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );

}

export default DomainRadarChart;
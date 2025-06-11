import { formatUnit } from '../utils/Tools';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const colors = ['#8884d8', '#82ca9d']; // 為每個 name 指定顏色


const CustomTooltip = ({ active, payload, label }) => {

  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 border rounded shadow">
        <p className="font-bold">{label}</p>
        {payload.map((entry) => (
          <p key={entry.name} style={{ color: entry.fill }}>
            size: {formatUnit(entry.value)}
          </p>
        ))}
      </div>
    )
  }
};

function ImageSizeBarChart({ sizeData }) {
  return (
    <div>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          width={500}
          height={300}
          data={sizeData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip content={<CustomTooltip />}/>
          {/* <Legend /> */}

          <Bar dataKey="img">
            {sizeData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ImageSizeBarChart;
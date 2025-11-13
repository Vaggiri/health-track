import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts';

export default function Gauge({ value, color }) {
  return (
    <ResponsiveContainer width="100%" height={135}>
      <RadialBarChart
        width={120}
        height={120}
        innerRadius="80%"
        outerRadius="100%"
        data={[{ value: value * 100 }]}
        startAngle={180}
        endAngle={0}
      >
        <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
        <RadialBar
          minAngle={15}
          background
          clockWise
          dataKey="value"
          fill={color}
          cornerRadius={8}
        />
      </RadialBarChart>
    </ResponsiveContainer>
  );
}
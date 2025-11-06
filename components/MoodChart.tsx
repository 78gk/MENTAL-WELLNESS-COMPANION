
import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import type { MoodEntry } from '../types';

interface MoodChartProps {
  data: MoodEntry[];
}

const moodLabels: { [key: number]: string } = {
  1: 'Awful',
  2: 'Bad',
  3: 'Okay',
  4: 'Good',
  5: 'Great',
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const moodValue = payload[0].value;
    return (
      <div className="p-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md shadow-lg">
        <p className="label text-sm font-semibold">{`${label}`}</p>
        <p className="intro text-sm text-sky-500 dark:text-sky-400">{`Mood: ${moodLabels[moodValue]}`}</p>
      </div>
    );
  }
  return null;
};

export default function MoodChart({ data }: MoodChartProps): React.ReactElement {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 20,
          left: -20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 116, 139, 0.2)" />
        <XAxis 
          dataKey="name" 
          fontSize={12} 
          tick={{ fill: 'rgb(100 116 139)' }} 
          stroke="rgb(100 116 139)"
        />
        <YAxis 
          domain={[0.5, 5.5]} 
          ticks={[1, 2, 3, 4, 5]} 
          tickFormatter={(tick) => moodLabels[tick]} 
          fontSize={12} 
          tick={{ fill: 'rgb(100 116 139)' }} 
          stroke="rgb(100 116 139)"
        />
        <Tooltip content={<CustomTooltip />} />
        <Line 
          type="monotone" 
          dataKey="mood" 
          stroke="#0ea5e9" // sky-500
          strokeWidth={2} 
          activeDot={{ r: 8 }} 
          dot={{ strokeWidth: 1, r: 4, fill: '#0ea5e9' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

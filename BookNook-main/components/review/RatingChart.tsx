
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { Review } from '../../types';
import { useTheme } from '../../hooks/useTheme';

interface RatingChartProps {
  reviews: Review[];
}

const RatingChart: React.FC<RatingChartProps> = ({ reviews }) => {
    const { theme } = useTheme();

    const data = [
        { name: '1 ★', count: 0 },
        { name: '2 ★', count: 0 },
        { name: '3 ★', count: 0 },
        { name: '4 ★', count: 0 },
        { name: '5 ★', count: 0 },
    ];

    reviews.forEach(review => {
        if (review.rating >= 1 && review.rating <= 5) {
            data[review.rating - 1].count++;
        }
    });

    const colors = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#22c55e'].reverse();
    const tickColor = theme === 'dark' ? '#94a3b8' : '#64748b';


  return (
    <div style={{ width: '100%', height: 150 }}>
      <ResponsiveContainer>
        <BarChart data={data.slice().reverse()} layout="vertical" margin={{ top: 5, right: 0, left: -25, bottom: 5 }}>
          <XAxis type="number" hide />
          <YAxis 
            type="category" 
            dataKey="name" 
            tickLine={false} 
            axisLine={false} 
            tick={{ fill: tickColor, fontSize: 14 }} 
          />
          <Tooltip 
            cursor={{fill: theme === 'dark' ? 'rgba(100,116,139,0.1)' : 'rgba(226,232,240,0.4)'}} 
            contentStyle={{
                backgroundColor: theme === 'dark' ? 'rgb(30 41 59 / 0.8)' : 'rgb(255 255 255 / 0.8)',
                backdropFilter: 'blur(4px)',
                border: `1px solid ${theme === 'dark' ? 'rgb(71 85 105)' : 'rgb(203 213 225)'}`,
                borderRadius: '0.75rem',
            }}
            labelStyle={{ color: tickColor }}
          />
          <Bar dataKey="count" barSize={12} radius={[0, 8, 8, 0]}>
             {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index]} />
             ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RatingChart;
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { scheduleData } from '../data/scheduleData';

const MonthlyChart = () => {
  // 데이터 가공: 월별 Activity 개수 집계
  const processData = () => {
    const counts = {};
    scheduleData.data.forEach(task => {
      if (task.type === 'project') return;
      const month = task.start_date.substring(0, 7); // "YYYY-MM"
      counts[month] = (counts[month] || 0) + 1;
    });

    return Object.keys(counts).sort().map(month => ({
      month,
      count: counts[month]
    }));
  };

  const data = processData();

  return (
    <div className="monthly-chart-container" style={{ width: '100%', height: '100%', minHeight: '400px' }}>
      <h3 style={{ marginBottom: '1.5rem', fontSize: '1rem', color: 'var(--color-primary)' }}>📅 월별 Activity 분포 현황</h3>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="month" 
            fontSize={10} 
            tickFormatter={(val) => val.split('-')[1] + '월'}
            stroke="#64748b"
          />
          <YAxis fontSize={10} stroke="#64748b" />
          <Tooltip 
            cursor={{fill: 'rgba(59, 130, 246, 0.05)'}}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Bar dataKey="count" name="Activity 수" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#1e3a8a' : '#3b82f6'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyChart;

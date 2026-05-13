import React from 'react';
import { scheduleData } from '../data/scheduleData';

const KPICards = () => {
  // 진도율 자동 계산
  const today = new Date();
  const start = new Date("2025-03-01");
  const end = new Date("2027-08-31");
  
  // Calculate planned elapsed based on time
  const elapsedRatio = Math.max(0, Math.min(1, (today - start) / (end - start)));
  const plannedProgress = (elapsedRatio * 100).toFixed(1);

  // Calculate actual progress from saved data or scheduleData
  const savedProgress = JSON.parse(localStorage.getItem("gantt_progress") || "{}");
  
  // Use parent nodes or children to calculate overall actual progress
  const childTasks = scheduleData.data.filter(t => t.type !== 'project');
  let totalProgress = 0;
  childTasks.forEach(t => {
    totalProgress += savedProgress[t.id] !== undefined ? savedProgress[t.id] : (t.progress || 0);
  });
  
  const actualProgress = childTasks.length > 0 ? ((totalProgress / childTasks.length) * 100).toFixed(1) : 0;
  
  // Delay status
  const delayDiff = (actualProgress - plannedProgress).toFixed(1);
  const statusStr = delayDiff >= 0 ? "정상" : `${delayDiff}% 지연`;

  // Remaining days
  const remainingMs = end - today;
  const remainingDays = Math.max(0, Math.ceil(remainingMs / (1000 * 60 * 60 * 24)));

  const kpiData = [
    { label: "총 공사기간", value: "900일", sub: "30개월", icon: "🗓️" },
    { label: "전체 진도율", value: `${actualProgress}%`, sub: statusStr, icon: "📊" },
    { label: "잔여일수", value: `${remainingDays}일`, sub: "2027.08 준공", icon: "⏳" },
    { label: "총 공사비", value: "450억", sub: `집행 ${Math.max(0, Math.round(actualProgress * 0.9))}%`, icon: "💰" }
  ];

  return (
    <div className="kpi-container">
      {kpiData.map((kpi, idx) => (
        <div key={idx} className="kpi-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="kpi-label">{kpi.label}</span>
            <span style={{ fontSize: '1rem' }}>{kpi.icon}</span>
          </div>
          <div className="kpi-main">
            <span className="kpi-value">{kpi.value}</span>
            <span className="kpi-sub" style={{ 
              color: kpi.sub.includes('지연') ? '#ef4444' : '#10b981',
              backgroundColor: kpi.sub.includes('지연') ? '#fef2f2' : '#ecfdf5'
            }}>
              {kpi.sub}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPICards;

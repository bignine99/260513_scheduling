import React, { useState } from 'react';
import { categoryMap, validatePeriod } from '../utils/categoryMap';

const ControlBar = ({ onGenerate }) => {
  const [filter, setFilter] = useState("전체");
  const [viewLevel, setViewLevel] = useState("month");
  const [periodStart, setPeriodStart] = useState("2025-03-01");
  const [periodEnd, setPeriodEnd] = useState("2027-08-31");
  
  const filters = Object.keys(categoryMap);

  const handleGenerate = () => {
    // 날짜 유효성 검사 및 자동 교정
    const validated = validatePeriod(periodStart, periodEnd);
    setPeriodStart(validated.start);
    setPeriodEnd(validated.end);
    
    // 실제 데이터 카테고리 명칭으로 변환하여 전달
    const mappedFilter = categoryMap[filter];
    
    onGenerate({ 
      filter: mappedFilter, 
      viewLevel, 
      periodStart: validated.start, 
      periodEnd: validated.end 
    });
  };

  return (
    <div className="control-bar">
      <div className="filter-group">
        {filters.map(f => (
          <button 
            key={f} 
            className={`filter-tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      
      <div className="setting-group">
        <select 
          className="control-select" 
          value={viewLevel}
          onChange={(e) => setViewLevel(e.target.value)}
        >
          <option value="month">월 단위 (Month)</option>
          <option value="quarter">분기 단위 (Quarter)</option>
          <option value="year">년 단위 (Year)</option>
        </select>
        
        <div className="period-group">
          <input 
            type="date" 
            className="date-input" 
            value={periodStart} 
            onChange={(e) => setPeriodStart(e.target.value)}
          />
          <span>~</span>
          <input 
            type="date" 
            className="date-input" 
            value={periodEnd} 
            onChange={(e) => setPeriodEnd(e.target.value)}
          />
        </div>
        
        <button 
          className="generate-btn" 
          onClick={handleGenerate}
        >
          공정표 생성
        </button>
        <button 
          className="generate-btn" 
          style={{ background: '#3b82f6' }}
          onClick={() => window.gantt && window.gantt.exportToPDF()}
        >
          PDF 출력
        </button>
      </div>
    </div>
  );
};

export default ControlBar;

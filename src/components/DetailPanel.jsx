import React from 'react';

const DetailPanel = ({ task, onClose, onSave }) => {
  if (!task) return null;

  const [progress, setProgress] = React.useState(Math.round((task.progress || 0) * 100));

  return (
    <div className="detail-panel">
      <div className="detail-header">
        <h3>Task 상세 정보</h3>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      
      <div className="detail-body">
        <div className="info-item">
          <label>공종/작업명</label>
          <div className="info-value">{task.text}</div>
        </div>
        
        <div className="info-item">
          <label>카테고리</label>
          <div className="info-value">{task.category}</div>
        </div>
        
        <div className="info-item">
          <label>기간</label>
          <div className="info-value">{task.start_date} ~ ({task.duration}일)</div>
        </div>
        
        <div className="info-item">
          <label>Critical Path</label>
          <div className="info-value">{task.isCritical ? "🔴 YES" : "⚪ NO"}</div>
        </div>
        
        <hr />
        
        <div className="input-group">
          <label>실시간 진도율 (Planned vs Actual)</label>
          <div className="slider-container">
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={progress} 
              onChange={(e) => setProgress(e.target.value)}
              className="progress-slider"
            />
            <span className="progress-badge">{progress}%</span>
          </div>
        </div>
        
        <button className="save-btn" onClick={() => onSave(task.id, progress)}>
          데이터 업데이트 및 저장
        </button>
      </div>
    </div>
  );
};

export default DetailPanel;

import React, { useState } from 'react';
import Header from './components/Header';
import KPICards from './components/KPICards';
import ControlBar from './components/ControlBar';
import GanttChart from './components/GanttChart';
import MonthlyChart from './components/MonthlyChart';
import DetailPanel from './components/DetailPanel';
import HeroPage from './components/HeroPage';

function App() {
  const [currentView, setCurrentView] = useState('hero');
  const [activeTab, setActiveTab] = useState('gantt');
  const [selectedTask, setSelectedTask] = useState(null);
  
  // Submit 기반 필터 상태 (공정표 생성 버튼 클릭 시만 업데이트)
  const [ganttParams, setGanttParams] = useState({
    filter: "전체",
    viewLevel: "month",
    periodStart: "2025-03-01",
    periodEnd: "2027-08-31"
  });

  const handleGenerate = (params) => {
    // 사용자가 선택한 옵션을 실제 렌더링 상태로 Commit
    setGanttParams(params);
    console.log("Committing Gantt Params:", params);
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
  };

  const handleSaveProgress = (taskId, progress) => {
    // LocalStorage 저장 로직
    const saved = JSON.parse(localStorage.getItem("gantt_progress") || "{}");
    saved[taskId] = progress / 100;
    localStorage.setItem("gantt_progress", JSON.stringify(saved));
    
    alert(`Task ${taskId}의 진도율이 ${progress}%로 저장되었습니다. 페이지를 새로고침하면 반영됩니다.`);
    setSelectedTask(null);
  };

  if (currentView === 'hero') {
    return <HeroPage onEnter={() => setCurrentView('dashboard')} />;
  }

  return (
    <div className="app-container">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} onGoHome={() => setCurrentView('hero')} />
      
      <main className="dashboard-content">
        <KPICards />
        <ControlBar onGenerate={handleGenerate} />
        
        <div className="main-display-area">
          {activeTab === 'gantt' ? (
            <GanttChart 
              activeFilter={ganttParams.filter}
              viewLevel={ganttParams.viewLevel}
              periodStart={ganttParams.periodStart}
              periodEnd={ganttParams.periodEnd}
              onTaskClick={handleTaskClick}
            />
          ) : (
            <div className="stats-container" style={{ height: '100%', background: 'white', borderRadius: '12px', padding: '2rem', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-md)' }}>
              <MonthlyChart />
            </div>
          )}
        </div>
      </main>

      <DetailPanel 
        task={selectedTask} 
        onClose={() => setSelectedTask(null)} 
        onSave={handleSaveProgress}
      />
    </div>
  );
}

export default App;

import React from 'react';

const Header = ({ activeTab, setActiveTab, onGoHome }) => {
  return (
    <header className="main-header">
      <div className="header-left">
        <h1 style={{ cursor: 'pointer' }} onClick={onGoHome} title="히어로 페이지로 이동">
          🏗️ 인천소방학교 이전 신축공사 - 공정관리 대시보드
        </h1>
      </div>
      <div className="header-right">
        <nav className="tab-menu">
          <button 
            className={`tab-btn ${activeTab === 'gantt' ? 'active' : ''}`}
            onClick={() => setActiveTab('gantt')}
          >
            📊 GANTT CHART
          </button>
          <button 
            className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            📈 월별 현황
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;

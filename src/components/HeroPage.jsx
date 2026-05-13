import React from 'react';
import InteractiveShader from './InteractiveShader';

const HeroPage = ({ onEnter }) => {
  return (
    <div className="hero-container">
      <InteractiveShader 
        cellDensity={8.0}
        animationSpeed={0.2}
        warpFactor={0.6}
        mouseInfluence={0.15}
      />
      
      <div className="hero-overlay">
        <div className="hero-content">
          <div className="hero-badge">SaaS GANTT DASHBOARD</div>
          <h1 className="hero-title">
            인천소방학교 이전 신축공사<br/>
            <span className="hero-highlight">스마트 공정관리 대시보드</span>
          </h1>
          <p className="hero-description">
            복잡한 건설 공정을 한눈에. 30개월, 450억 규모의 대형 프로젝트를 위한<br/>
            엔터프라이즈급 데이터 시각화 및 정밀 진도 관리 솔루션입니다.
          </p>
          
          <div className="hero-features">
            <div className="feature-item">📊 164+ 정밀 Activity</div>
            <div className="feature-item">🔴 Critical Path 추적</div>
            <div className="feature-item">💾 진도율 영구 저장</div>
            <div className="feature-item">📑 PDF 리포트 출력</div>
          </div>

          <button className="enter-btn" onClick={onEnter}>
            대시보드 시작하기 <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroPage;

import React, { useEffect, useRef } from 'react';
import { scheduleData } from '../data/scheduleData';

const GanttChart = ({ activeFilter, viewLevel, periodStart, periodEnd, onTaskClick }) => {
  const ganttContainer = useRef(null);

  useEffect(() => {
    if (window.gantt) {
      const gantt = window.gantt;

      // 1. Config & Essential Plugins
      gantt.config.date_format = "%Y-%m-%d";
      gantt.plugins({
        marker: true,
        tooltip: true
      });

      // 2. Clean Look & Flat Design - Task 5.1
      gantt.config.row_height = 28;
      gantt.config.task_height = 18;
      gantt.templates.task_text = () => ""; // 텍스트 숨김 (Clean Look)
      
      // Critical Path & Category Styling
      const categoryColorMap = {
        "🏗️ 준비·가설공사": "cat-setup",
        "⛏️ 토공사·흙막이": "cat-earth",
        "🧱 기초공사": "cat-foundation",
        "🏢 지하 골조공사": "cat-sub-structure",
        "🏙️ 지상 골조공사": "cat-super-structure",
        "🎨 외벽·창호·방수": "cat-exterior",
        "🏠 내부마감공사": "cat-interior",
        "⚙️ MEP 설비공사": "cat-mep",
        "🌊 특수훈련시설 설비": "cat-special",
        "🌳 외부공사·조경": "cat-landscaping",
        "✅ 시운전·준공검사": "cat-commissioning"
      };

      gantt.templates.task_class = (start, end, task) => {
        if (task.isCritical) return "critical-task";
        const catClass = categoryColorMap[task.category];
        return catClass ? catClass : "normal-task";
      };

      // 3. Scale Configuration based on viewLevel - Task 5.2
      if (viewLevel === 'month') {
        gantt.config.scales = [
          { unit: "month", step: 1, format: "%Y년 %M" },
          { unit: "day", step: 1, format: "%d" }
        ];
      } else if (viewLevel === 'quarter') {
        gantt.config.scales = [
          { unit: "year", step: 1, format: "%Y년" },
          { unit: "quarter", step: 1, format: "%Q분기" }
        ];
      } else {
        gantt.config.scales = [
          { unit: "year", step: 1, format: "%Y년" }
        ];
      }

      // 4. Grid Columns Optimization - Task 5.2
      gantt.config.columns = [
        { name: "text", label: "공종/작업명", width: 280, tree: true, template: (task) => {
          return `<span style="font-weight: ${task.type === 'project' ? '700' : '400'}">${task.text}</span>`;
        }},
        { name: "start_date", label: "시작일", align: "center", width: 90 },
        { name: "progress", label: "진도(%)", align: "center", width: 70, template: (obj) => {
          const p = Math.round(obj.progress * 100);
          return `<span style="color: var(--color-primary); font-weight: 700;">${p}%</span>`;
        }}
      ];

      // 5. Interactive Features - Task 6.1
      gantt.config.autosize = "y"; // 세로 여백 자동 제거
      gantt.config.scroll_size = 10;
      
      // Today Marker
      gantt.clearAll();
      gantt.addMarker({
        start_date: new Date(),
        css: "today-line",
        text: "TODAY"
      });

      // 6. Filtering Logic (Submit 방식 대응)
      gantt.attachEvent("onBeforeTaskDisplay", (id, task) => {
        // 필터링 처리
        const matchesFilter = activeFilter === "전체" || task.category.includes(activeFilter);
        
        // 기간 필터링
        const tStart = new Date(task.start_date);
        const pStart = new Date(periodStart);
        const pEnd = new Date(periodEnd);
        const matchesPeriod = tStart >= pStart && tStart <= pEnd;

        return matchesFilter && matchesPeriod;
      }, {id: "filter_event"});

      // Initialize
      gantt.init(ganttContainer.current);
      gantt.clearAll();

      // Load Saved Progress from LocalStorage
      const savedProgress = JSON.parse(localStorage.getItem("gantt_progress") || "{}");
      const processedData = {
        ...scheduleData,
        data: scheduleData.data.map(task => ({
          ...task,
          progress: savedProgress[task.id] !== undefined ? savedProgress[task.id] : task.progress
        }))
      };

      gantt.parse(processedData);

      // Task Click Event
      gantt.attachEvent("onTaskClick", (id) => {
        const task = gantt.getTask(id);
        if (onTaskClick) onTaskClick(task);
        return true;
      }, {id: "click_event"});

      return () => {
        gantt.detachEvent("filter_event");
        gantt.detachEvent("click_event");
      };
    }
  }, [activeFilter, viewLevel, periodStart, periodEnd, onTaskClick]);

  return (
    <div className="gantt-wrapper">
      <div 
        ref={ganttContainer} 
        style={{ width: '100%', minHeight: '500px' }}
      ></div>
    </div>
  );
};

export default GanttChart;

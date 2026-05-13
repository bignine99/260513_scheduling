import json
import os
from datetime import datetime, timedelta
import random
import calendar

def generate_schedule():
    start_date = datetime(2025, 3, 1)
    end_date = datetime(2027, 8, 31)
    total_months = 30

    # 1. Parent Categories (WBS Level 1)
    # Using 11 categories as per the expanded PRD/Lecture Plan
    categories = [
        {"id": 1, "text": "🏗️ 준비·가설공사", "ratio": 0.03, "start_m": 1, "end_m": 1},
        {"id": 2, "text": "⛏️ 토공사·흙막이", "ratio": 0.06, "start_m": 1, "end_m": 2},
        {"id": 3, "text": "🧱 기초공사", "ratio": 0.07, "start_m": 2, "end_m": 4},
        {"id": 4, "text": "🏢 지하 골조공사", "ratio": 0.10, "start_m": 4, "end_m": 7},
        {"id": 5, "text": "🏙️ 지상 골조공사", "ratio": 0.22, "start_m": 7, "end_m": 14},
        {"id": 6, "text": "🎨 외벽·창호·방수", "ratio": 0.07, "start_m": 12, "end_m": 17},
        {"id": 7, "text": "🏠 내부마감공사", "ratio": 0.25, "start_m": 14, "end_m": 22},
        {"id": 8, "text": "⚙️ MEP 설비공사", "ratio": 0.18, "start_m": 7, "end_m": 25},
        {"id": 9, "text": "🌊 특수훈련시설 설비", "ratio": 0.05, "start_m": 20, "end_m": 26},
        {"id": 10, "text": "🌳 외부공사·조경", "ratio": 0.05, "start_m": 24, "end_m": 28},
        {"id": 11, "text": "✅ 시운전·준공검사", "ratio": 0.05, "start_m": 27, "end_m": 30}
    ]

    tasks = []
    links = []
    
    # Add parent tasks
    for cat in categories:
        tasks.append({
            "id": cat["id"],
            "text": cat["text"],
            "start_date": "", # Will be updated dynamically
            "duration": 0,
            "parent": 0,
            "type": "project",
            "open": True,
            "category": cat["text"],
            "progress": 0
        })

    # 2. Generate child activities (Level 4/5)
    # Goal: 30 months * 5+ activities = 150+ activities
    current_id = 100
    
    activity_pool = {
        "🏗️ 준비·가설공사": ["가설 울타리 설치", "가설 사무소 축조", "임시 동력 인입", "가설 용수 설치", "현장 측량"],
        "⛏️ 토공사·흙막이": ["표토 제거 및 정리", "터파기 (1단계)", "CIP 공사", "Strut 설치", "터파기 (최종)", "반출 및 되메우기"],
        "🧱 기초공사": ["버림 콘크리트 타설", "기초 철근 배근", "기초 거푸집 설치", "기초 콘크리트 타설", "기초 방수 처리"],
        "🏢 지하 골조공사": ["지하 1층 기둥/벽체 철근", "지하 1층 보/슬래브 거푸집", "지하 1층 콘크리트 타설", "지하층 거푸집 해체"],
        "🏙️ 지상 골조공사": ["1층 골조공사", "2층 골조공사", "3층 골조공사", "4층 골조공사", "5층 골조공사", "지붕층 골조공사", "철골 부재 반입", "철골 세우기"],
        "🎨 외벽·창호·방수": ["외벽 석재 마감", "창호 프레임 설치", "유리 끼우기", "지붕 방수 공사", "실란트 작업"],
        "🏠 내부마감공사": ["조적 공사", "미장 공사", "천정 틀 설치", "바닥재 시공", "도배 및 도장", "가구 설치"],
        "⚙️ MEP 설비공사": ["배관 입상관 설치", "덕트 설치", "배선 공사", "전기실 장비 반입", "조명 기구 설치", "위생 기구 설치"],
        "🌊 특수훈련시설 설비": ["수난구조 탱크 시공", "구급훈련 시뮬레이터 설치", "훈련탑 특수 장치 설치"],
        "🌳 외부공사·조경": ["보도블록 포장", "교목 식재", "관목 및 지피식물 식재", "포장공사 및 차선도색"],
        "✅ 시운전·준공검사": ["기계설비 시운전", "전기설비 검사", "소방 준공검사", "예비 준공검사", "입주 사전점검"]
    }

    # Assign tasks to months
    month_tasks = [[] for _ in range(total_months)]
    
    for cat in categories:
        duration_m = cat["end_m"] - cat["start_m"] + 1
        pool = activity_pool.get(cat["text"], ["일반 작업"])
        
        for i in range(len(pool)):
            # Distribute items from pool across the month range
            m_idx = cat["start_m"] - 1 + (i % duration_m)
            month_tasks[m_idx].append({
                "text": pool[i],
                "cat_id": cat["id"],
                "category": cat["text"]
            })

    # Ensure at least 5 tasks per month
    for m in range(total_months):
        while len(month_tasks[m]) < 5:
            # Pick a random category that is active this month
            active_cats = [c for c in categories if c["start_m"] <= (m+1) <= c["end_m"]]
            if not active_cats: continue
            target_cat = random.choice(active_cats)
            pool = activity_pool.get(target_cat["text"], ["일반 작업"])
            base_name = random.choice(pool)
            month_tasks[m].append({
                "text": f"{base_name} (보정 {len(month_tasks[m])})",
                "cat_id": target_cat["id"],
                "category": target_cat["text"]
            })

    # Convert to DHTMLX tasks
    last_task_id_by_cat = {}
    
    for m in range(total_months):
        m_start = start_date + timedelta(days=m*30) # Simplified month offset
        
        for i, t_info in enumerate(month_tasks[m]):
            t_start = m_start + timedelta(days=i*5)
            t_duration = random.randint(10, 25)
            is_critical = random.random() < 0.15
            
            task = {
                "id": current_id,
                "text": f"[{t_info['category']}] {t_info['text']}",
                "start_date": t_start.strftime("%Y-%m-%d"),
                "duration": t_duration,
                "parent": t_info["cat_id"],
                "isCritical": is_critical,
                "category": t_info["category"],
                "progress": 0
            }
            tasks.append(task)
            
            # Create link to previous task in same category if exists
            if t_info["cat_id"] in last_task_id_by_cat:
                links.append({
                    "id": len(links) + 1,
                    "source": last_task_id_by_cat[t_info["cat_id"]],
                    "target": current_id,
                    "type": "0" # FS
                })
            
            last_task_id_by_cat[t_info["cat_id"]] = current_id
            current_id += 1

    # 3. Update Parent Data
    for p in [t for t in tasks if t.get("type") == "project"]:
        children = [t for t in tasks if t.get("parent") == p["id"]]
        if children:
            child_starts = [datetime.strptime(c["start_date"], "%Y-%m-%d") for c in children]
            child_ends = [datetime.strptime(c["start_date"], "%Y-%m-%d") + timedelta(days=c["duration"]) for c in children]
            
            p_start = min(child_starts)
            p_end = max(child_ends)
            
            p["start_date"] = p_start.strftime("%Y-%m-%d")
            p["duration"] = (p_end - p_start).days
            p["progress"] = sum(c["progress"] for c in children) / len(children)

    # Output
    data = {"data": tasks, "links": links}
    
    os.makedirs("src/data", exist_ok=True)
    
    # Save as JSON
    with open("src/data/scheduleData.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        
    # Save as JS for direct import
    with open("src/data/scheduleData.js", "w", encoding="utf-8") as f:
        f.write(f"export const scheduleData = {json.dumps(data, ensure_ascii=False, indent=2)};")

    print(f"Generated {len(tasks)} tasks and {len(links)} links.")

if __name__ == "__main__":
    generate_schedule()

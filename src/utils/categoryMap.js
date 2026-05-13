// UI 필터 텍스트와 실제 데이터 카테고리 명칭(이모지 포함) 매핑
export const categoryMap = {
  "전체": "전체",
  "준비·가설": "🏗️ 준비·가설공사",
  "토공사": "⛏️ 토공사·흙막이",
  "기초": "🧱 기초공사",
  "지하골조": "🏢 지하 골조공사",
  "지상골조": "🏙️ 지상 골조공사",
  "외벽·창호": "🎨 외벽·창호·방수",
  "내부마감": "🏠 내부마감공사",
  "MEP": "⚙️ MEP 설비공사",
  "특수시설": "🌊 특수훈련시설 설비",
  "외부공사": "🌳 외부공사·조경",
  "시운전": "✅ 시운전·준공검사"
};

// 날짜 범위 방어 로직: 시작일이 종료일보다 늦을 경우 자동으로 Swap
export const validatePeriod = (start, end) => {
  const dStart = new Date(start);
  const dEnd = new Date(end);
  
  if (dStart > dEnd) {
    return { start: end, end: start };
  }
  return { start, end };
};

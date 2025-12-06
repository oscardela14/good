// 운세 계산 유틸리티

// 간지 배열
const gan = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
const ji = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];

// 오행
const ohaeng = {
  '갑': '목', '을': '목', '병': '화', '정': '화', '무': '토', '기': '토',
  '경': '금', '신': '금', '임': '수', '계': '수'
};

// 운세 카테고리
const fortuneCategories = ['사업운', '연애운', '건강운', '재물운', '인간관계', '학업운'];

// 카테고리별 상세 운세 메시지
const detailedFortuneMessages = {
  '사업운': {
    excellent: [
      {
        main: '사업과 업무에서 큰 성과를 거둘 수 있는 최고의 시기입니다.',
        detail: '새로운 프로젝트나 사업을 시작하기에 매우 좋은 때입니다. 중요한 결정이나 계약을 진행하면 성공할 가능성이 높습니다. 상사나 동료들의 지지도 받을 수 있어 협업이 원활할 것입니다.',
        advice: '적극적으로 행동하고 기회를 놓치지 마세요. 새로운 아이디어나 제안을 내놓으면 긍정적인 반응을 얻을 수 있습니다.',
        lucky: { time: '오전 9시~11시', color: '금색, 노란색', number: [3, 8, 9], direction: '동쪽' },
        warning: '너무 성급하게 결정하지 말고, 중요한 문서는 꼼꼼히 확인하세요.'
      }
    ],
    good: [
      {
        main: '업무와 사업에서 안정적인 발전이 예상됩니다.',
        detail: '현재 진행 중인 일들이 순조롭게 진행될 것입니다. 작은 성과들이 쌓여 큰 결과로 이어질 수 있습니다. 팀워크가 좋아 협업이 원활할 때입니다.',
        advice: '꾸준한 노력과 인내심을 유지하세요. 새로운 기술이나 지식을 습득하면 더 큰 도움이 될 것입니다.',
        lucky: { time: '오전 10시~12시', color: '파란색, 초록색', number: [2, 6, 7], direction: '남동쪽' },
        warning: '무리한 확장이나 과도한 투자는 피하는 것이 좋습니다.'
      }
    ],
    normal: [
      {
        main: '업무에서 특별한 변화는 없지만 안정적으로 진행됩니다.',
        detail: '현재 상황을 유지하면서 차근차근 일을 진행하는 것이 좋습니다. 급하게 서두르기보다는 기존 업무에 집중하세요.',
        advice: '새로운 도전보다는 현재 일에 충실하는 것이 현명합니다. 작은 개선을 통해 점진적으로 발전하세요.',
        lucky: { time: '오후 2시~4시', color: '회색, 베이지색', number: [1, 5, 0], direction: '중앙' },
        warning: '중요한 결정은 신중하게 검토한 후 내리세요.'
      }
    ],
    bad: [
      {
        main: '업무에서 신중함이 필요한 시기입니다.',
        detail: '서두르거나 성급한 결정은 피하는 것이 좋습니다. 현재 상황을 정확히 파악하고 신중하게 접근해야 합니다.',
        advice: '인내심을 갖고 기다리는 것이 현명합니다. 주변의 조언을 귀담아 듣고, 중요한 일은 충분히 검토한 후 진행하세요.',
        lucky: { time: '오후 3시~5시', color: '검은색, 남색', number: [4, 5], direction: '서쪽' },
        warning: '새로운 사업이나 큰 투자는 보류하는 것이 좋습니다. 계약이나 중요한 문서는 꼼꼼히 확인하세요.'
      }
    ]
  },
  '연애운': {
    excellent: [
      {
        main: '연애와 로맨스에서 매우 좋은 기운이 흐르고 있습니다.',
        detail: '새로운 인연을 만나거나 기존 관계가 더 깊어질 수 있는 시기입니다. 솔직한 마음을 전하면 긍정적인 반응을 얻을 수 있습니다.',
        advice: '적극적으로 마음을 표현하고, 상대방의 감정을 배려하는 것이 중요합니다. 소통을 늘리면 관계가 더욱 발전할 것입니다.',
        lucky: { time: '오후 6시~8시', color: '분홍색, 빨간색', number: [2, 6, 9], direction: '남쪽' },
        warning: '너무 성급하게 나아가면 오히려 역효과가 날 수 있으니 자연스럽게 접근하세요.'
      }
    ],
    good: [
      {
        main: '연애와 인간관계에서 안정적인 흐름이 예상됩니다.',
        detail: '현재 관계가 순조롭게 발전하고 있습니다. 서로에 대한 이해가 깊어지며 신뢰가 쌓이는 시기입니다.',
        advice: '작은 배려와 관심이 큰 변화를 만들어낼 수 있습니다. 함께하는 시간을 늘리고 대화를 나누세요.',
        lucky: { time: '오후 7시~9시', color: '연분홍색, 보라색', number: [3, 7, 8], direction: '남서쪽' },
        warning: '오해나 작은 갈등이 생길 수 있으니 소통에 신경 쓰세요.'
      }
    ],
    normal: [
      {
        main: '연애와 인간관계에서 무난한 시기입니다.',
        detail: '특별한 변화는 없지만 안정적인 관계를 유지할 수 있습니다. 현재 상태를 지키면서 서서히 발전시키는 것이 좋습니다.',
        advice: '급하게 변화를 추구하기보다는 자연스러운 흐름을 따르세요. 작은 관심과 배려가 도움이 됩니다.',
        lucky: { time: '오후 5시~7시', color: '베이지색, 크림색', number: [1, 4, 5], direction: '중앙' },
        warning: '과도한 기대나 요구는 관계에 부담을 줄 수 있습니다.'
      }
    ],
    bad: [
      {
        main: '연애와 인간관계에서 신중함이 필요한 시기입니다.',
        detail: '오해나 갈등이 생길 수 있으니 소통에 더욱 신경 써야 합니다. 성급한 판단이나 결정은 피하는 것이 좋습니다.',
        advice: '인내심을 갖고 상대방의 입장을 이해하려고 노력하세요. 시간을 두고 천천히 관계를 발전시키는 것이 현명합니다.',
        lucky: { time: '오전 11시~1시', color: '회색, 남색', number: [4, 8], direction: '북쪽' },
        warning: '감정적인 말이나 행동은 삼가고, 차분하게 대화를 나누세요.'
      }
    ]
  },
  '건강운': {
    excellent: [
      {
        main: '건강 상태가 매우 좋고 활력이 넘치는 시기입니다.',
        detail: '몸과 마음이 모두 안정적이며 에너지가 충만합니다. 새로운 운동이나 건강 관리 프로그램을 시작하기에 좋은 때입니다.',
        advice: '규칙적인 생활 패턴을 유지하고, 적절한 운동과 휴식을 병행하세요. 긍정적인 마음가짐이 건강에 도움이 됩니다.',
        lucky: { time: '오전 6시~8시', color: '초록색, 하늘색', number: [1, 5, 9], direction: '동쪽' },
        warning: '과도한 활동이나 무리한 운동은 피하세요.'
      }
    ],
    good: [
      {
        main: '건강 상태가 안정적이고 전반적으로 양호합니다.',
        detail: '몸의 컨디션이 좋아 일상생활을 원활하게 할 수 있습니다. 작은 건강 관리로 더욱 좋은 상태를 유지할 수 있습니다.',
        advice: '균형 잡힌 식사와 적절한 운동을 지속하세요. 스트레스 관리를 통해 건강을 더욱 개선할 수 있습니다.',
        lucky: { time: '오전 7시~9시', color: '연두색, 민트색', number: [2, 6, 7], direction: '남동쪽' },
        warning: '작은 증상이라도 무시하지 말고 적절히 관리하세요.'
      }
    ],
    normal: [
      {
        main: '건강 상태가 무난하지만 주의가 필요합니다.',
        detail: '특별한 문제는 없지만 컨디션 관리에 신경 써야 합니다. 피로나 스트레스가 쌓이지 않도록 주의하세요.',
        advice: '충분한 휴식과 규칙적인 생활 패턴을 유지하세요. 무리한 활동은 피하고 몸의 신호를 잘 들어보세요.',
        lucky: { time: '오후 1시~3시', color: '베이지색, 회색', number: [3, 4, 8], direction: '중앙' },
        warning: '과로나 스트레스가 건강에 영향을 줄 수 있으니 적절히 휴식을 취하세요.'
      }
    ],
    bad: [
      {
        main: '건강 관리에 더욱 신경 써야 할 시기입니다.',
        detail: '몸의 컨디션이 좋지 않거나 피로가 누적될 수 있습니다. 충분한 휴식과 건강 관리가 필요합니다.',
        advice: '무리한 활동은 피하고, 충분한 수면과 휴식을 취하세요. 필요하다면 전문가의 조언을 구하는 것도 좋습니다.',
        lucky: { time: '오전 9시~11시', color: '흰색, 연한 파란색', number: [1, 5], direction: '서쪽' },
        warning: '건강 증상을 무시하지 말고, 적절한 치료와 휴식이 필요합니다.'
      }
    ]
  },
  '재물운': {
    excellent: [
      {
        main: '재물과 금전에서 매우 좋은 기운이 흐르고 있습니다.',
        detail: '예상치 못한 수입이나 좋은 재물 기회가 찾아올 수 있습니다. 투자나 재무 계획을 세우기에 좋은 시기입니다.',
        advice: '적극적으로 재무 계획을 세우고 실행하세요. 하지만 신중한 판단도 함께 필요합니다.',
        lucky: { time: '오전 11시~1시', color: '금색, 노란색', number: [6, 8, 9], direction: '서남쪽' },
        warning: '과도한 투기나 무리한 투자는 피하세요.'
      }
    ],
    good: [
      {
        main: '재물과 금전에서 안정적인 흐름이 예상됩니다.',
        detail: '꾸준한 수입과 합리적인 지출로 재무 상태가 안정적입니다. 작은 저축이나 투자가 좋은 결과를 가져올 수 있습니다.',
        advice: '계획적인 재무 관리가 중요합니다. 불필요한 지출을 줄이고 저축을 늘리세요.',
        lucky: { time: '오후 2시~4시', color: '초록색, 파란색', number: [2, 5, 7], direction: '동남쪽' },
        warning: '충동적인 구매나 과도한 지출은 피하세요.'
      }
    ],
    normal: [
      {
        main: '재물과 금전에서 무난한 시기입니다.',
        detail: '특별한 변화는 없지만 현재 상태를 유지할 수 있습니다. 계획적인 관리가 필요합니다.',
        advice: '현재 재무 상태를 점검하고 합리적인 계획을 세우세요. 작은 저축부터 시작하는 것도 좋습니다.',
        lucky: { time: '오전 10시~12시', color: '회색, 베이지색', number: [1, 3, 4], direction: '중앙' },
        warning: '불필요한 지출을 줄이고 신중한 재무 결정이 필요합니다.'
      }
    ],
    bad: [
      {
        main: '재물과 금전에서 신중함이 필요한 시기입니다.',
        detail: '예상치 못한 지출이나 재무적 어려움이 있을 수 있습니다. 신중한 재무 관리가 필요합니다.',
        advice: '불필요한 지출을 최소화하고, 중요한 결정은 신중하게 검토하세요. 급하게 투자하거나 대출을 받는 것은 피하세요.',
        lucky: { time: '오후 3시~5시', color: '검은색, 남색', number: [4, 5], direction: '북쪽' },
        warning: '과도한 투자나 위험한 재무 결정은 피하는 것이 좋습니다.'
      }
    ]
  },
  '인간관계': {
    excellent: [
      {
        main: '인간관계와 소통에서 매우 좋은 기운이 흐르고 있습니다.',
        detail: '새로운 인연을 만나거나 기존 관계가 더욱 깊어질 수 있습니다. 협력과 소통이 원활하여 좋은 결과를 얻을 수 있습니다.',
        advice: '적극적으로 사람들과 소통하고, 협력하는 자세가 중요합니다. 새로운 네트워킹 기회를 활용하세요.',
        lucky: { time: '오후 1시~3시', color: '주황색, 노란색', number: [3, 6, 9], direction: '남쪽' },
        warning: '너무 직설적인 표현은 피하고, 상대방의 감정을 배려하세요.'
      }
    ],
    good: [
      {
        main: '인간관계와 소통에서 안정적인 흐름이 예상됩니다.',
        detail: '주변 사람들과의 관계가 원활하고 협력이 잘 이루어집니다. 신뢰가 쌓이며 좋은 인연을 유지할 수 있습니다.',
        advice: '소통을 늘리고 상대방의 입장을 이해하려고 노력하세요. 작은 배려가 큰 도움이 됩니다.',
        lucky: { time: '오후 2시~4시', color: '파란색, 초록색', number: [2, 5, 8], direction: '동남쪽' },
        warning: '오해가 생기지 않도록 명확한 소통이 필요합니다.'
      }
    ],
    normal: [
      {
        main: '인간관계와 소통에서 무난한 시기입니다.',
        detail: '특별한 변화는 없지만 현재 관계를 유지할 수 있습니다. 자연스러운 소통을 유지하세요.',
        advice: '급하게 관계를 발전시키기보다는 자연스러운 흐름을 따르세요. 작은 관심과 배려가 도움이 됩니다.',
        lucky: { time: '오전 11시~1시', color: '베이지색, 크림색', number: [1, 4, 7], direction: '중앙' },
        warning: '과도한 기대나 요구는 관계에 부담을 줄 수 있습니다.'
      }
    ],
    bad: [
      {
        main: '인간관계와 소통에서 신중함이 필요한 시기입니다.',
        detail: '오해나 갈등이 생길 수 있으니 소통에 더욱 신경 써야 합니다. 성급한 판단은 피하는 것이 좋습니다.',
        advice: '인내심을 갖고 상대방의 입장을 이해하려고 노력하세요. 차분하고 명확한 소통이 중요합니다.',
        lucky: { time: '오전 9시~11시', color: '회색, 남색', number: [4, 8], direction: '북쪽' },
        warning: '감정적인 말이나 행동은 삼가고, 신중하게 대화를 나누세요.'
      }
    ]
  },
  '학업운': {
    excellent: [
      {
        main: '학업과 공부에서 매우 좋은 기운이 흐르고 있습니다.',
        detail: '집중력과 이해력이 뛰어나 학습 효과가 높은 시기입니다. 새로운 지식을 습득하거나 시험을 보기에 최적의 때입니다.',
        advice: '적극적으로 학습에 임하고, 새로운 분야에 도전해보세요. 계획적인 공부가 큰 성과를 가져올 것입니다.',
        lucky: { time: '오전 6시~9시', color: '파란색, 하늘색', number: [1, 5, 9], direction: '동쪽' },
        warning: '과도한 공부로 몸을 혹사시키지 말고 적절한 휴식도 필요합니다.'
      }
    ],
    good: [
      {
        main: '학업과 공부에서 안정적인 발전이 예상됩니다.',
        detail: '꾸준한 노력으로 좋은 결과를 얻을 수 있습니다. 이해력이 좋아 새로운 내용을 습득하기에 적합한 시기입니다.',
        advice: '계획적인 학습과 복습이 중요합니다. 작은 목표를 세우고 하나씩 달성해나가세요.',
        lucky: { time: '오전 7시~10시', color: '초록색, 연두색', number: [2, 6, 7], direction: '남동쪽' },
        warning: '집중력이 떨어질 수 있으니 적절한 휴식과 함께 공부하세요.'
      }
    ],
    normal: [
      {
        main: '학업과 공부에서 무난한 시기입니다.',
        detail: '특별한 변화는 없지만 꾸준한 노력으로 발전할 수 있습니다. 현재 학습 패턴을 유지하면서 점진적으로 개선하세요.',
        advice: '급하게 결과를 내려고 하지 말고, 차근차근 학습하세요. 작은 성취감을 느끼며 동기를 유지하는 것이 중요합니다.',
        lucky: { time: '오후 1시~3시', color: '베이지색, 회색', number: [3, 4, 8], direction: '중앙' },
        warning: '집중력이 떨어질 수 있으니 학습 환경을 개선하고 적절한 휴식을 취하세요.'
      }
    ],
    bad: [
      {
        main: '학업과 공부에서 더욱 노력이 필요한 시기입니다.',
        detail: '집중력이 떨어지거나 학습 효과가 낮을 수 있습니다. 인내심을 갖고 꾸준히 노력해야 합니다.',
        advice: '학습 방법을 개선하고, 작은 목표를 세워 하나씩 달성해나가세요. 주변의 도움을 받는 것도 좋은 방법입니다.',
        lucky: { time: '오전 9시~11시', color: '흰색, 연한 파란색', number: [1, 5], direction: '서쪽' },
        warning: '포기하거나 낙담하지 말고, 꾸준한 노력이 결국 좋은 결과를 가져올 것입니다.'
      }
    ]
  }
};

// 시간을 12지로 변환
function getHourJi(hour) {
  // 자시(23-1), 축시(1-3), 인시(3-5), 묘시(5-7), 진시(7-9), 사시(9-11)
  // 오시(11-13), 미시(13-15), 신시(15-17), 유시(17-19), 술시(19-21), 해시(21-23)
  const hourMap = [
    { hour: 23, ji: 0 }, { hour: 0, ji: 0 }, // 자시
    { hour: 1, ji: 1 }, { hour: 2, ji: 1 }, // 축시
    { hour: 3, ji: 2 }, { hour: 4, ji: 2 }, // 인시
    { hour: 5, ji: 3 }, { hour: 6, ji: 3 }, // 묘시
    { hour: 7, ji: 4 }, { hour: 8, ji: 4 }, // 진시
    { hour: 9, ji: 5 }, { hour: 10, ji: 5 }, // 사시
    { hour: 11, ji: 6 }, { hour: 12, ji: 6 }, // 오시
    { hour: 13, ji: 7 }, { hour: 14, ji: 7 }, // 미시
    { hour: 15, ji: 8 }, { hour: 16, ji: 8 }, // 신시
    { hour: 17, ji: 9 }, { hour: 18, ji: 9 }, // 유시
    { hour: 19, ji: 10 }, { hour: 20, ji: 10 }, // 술시
    { hour: 21, ji: 11 }, { hour: 22, ji: 11 } // 해시
  ]
  
  const found = hourMap.find(h => h.hour === hour)
  return found ? found.ji : Math.floor(hour / 2) % 12
}

// 시간 간지 계산
function calculateHourGan(year, month, day, hour) {
  // 일간(日干) 계산 (간단한 방법)
  const baseDate = new Date(1900, 0, 1)
  const targetDate = new Date(year, month - 1, day)
  const daysDiff = Math.floor((targetDate - baseDate) / (1000 * 60 * 60 * 24))
  
  // 1900년 1월 1일이 경술일(경=6, 술=10)이라고 가정
  const baseGan = 6
  const dayGan = (baseGan + daysDiff) % 10
  
  // 시간 계산 공식: 일간을 기준으로 계산
  // 일간이 갑(0)이면 자시는 갑자, 일간이 을(1)이면 자시는 병자...
  const hourJi = getHourJi(hour)
  const hourGanIndex = (dayGan * 2 + Math.floor(hourJi / 2)) % 10
  
  return {
    hourGan: gan[hourGanIndex],
    hourJi: ji[hourJi],
    hourOhaeng: ohaeng[gan[hourGanIndex]] || '토'
  }
}

// 일간(日干) 계산
function calculateDayGan(year, month, day) {
  // 1900년 1월 1일을 기준으로 계산 (간단한 방법)
  const baseDate = new Date(1900, 0, 1);
  const targetDate = new Date(year, month - 1, day);
  const daysDiff = Math.floor((targetDate - baseDate) / (1000 * 60 * 60 * 24));
  
  // 1900년 1월 1일이 경술일(경=6, 술=10)이라고 가정
  const baseGan = 6;
  const baseJi = 10;
  
  const dayGan = (baseGan + daysDiff) % 10;
  const dayJi = (baseJi + daysDiff) % 12;
  
  return {
    dayGan: gan[dayGan],
    dayJi: ji[dayJi],
    dayOhaeng: ohaeng[gan[dayGan]] || '토'
  };
}

// 월간(月干) 계산
function calculateMonthGan(year, month) {
  // 월간은 년간과 월에 따라 결정됨
  const yearGanIndex = (year - 4) % 10;
  
  // 월간 계산 공식 (간단한 방법)
  const monthGanIndex = (yearGanIndex * 2 + month) % 10;
  
  // 월지 계산
  const monthJiIndex = (month + 1) % 12;
  
  return {
    monthGan: gan[monthGanIndex],
    monthJi: ji[monthJiIndex],
    monthOhaeng: ohaeng[gan[monthGanIndex]] || '토'
  };
}

// 생년월일로 간지 계산
export function calculateGanji(year, month, day, hour = null) {
  // 연주 계산
  const ganIndex = (year - 4) % 10;
  const jiIndex = (year - 4) % 12;
  
  const result = {
    yearGan: gan[ganIndex],
    yearJi: ji[jiIndex],
    ohaeng: ohaeng[gan[ganIndex]] || '토'
  };
  
  // 월주 계산
  const monthGanji = calculateMonthGan(year, month);
  result.monthGan = monthGanji.monthGan;
  result.monthJi = monthGanji.monthJi;
  result.monthOhaeng = monthGanji.monthOhaeng;
  
  // 일주 계산
  const dayGanji = calculateDayGan(year, month, day);
  result.dayGan = dayGanji.dayGan;
  result.dayJi = dayGanji.dayJi;
  result.dayOhaeng = dayGanji.dayOhaeng;
  
  // 시간 정보가 있으면 시주 추가
  if (hour !== null) {
    const hourGanji = calculateHourGan(year, month, day, hour)
    result.hourGan = hourGanji.hourGan
    result.hourJi = hourGanji.hourJi
    result.hourOhaeng = hourGanji.hourOhaeng
  }
  
  return result;
}

// 생년월일 기반 운세 점수 계산 (0-100)
export function calculateFortuneScore(birthDate, category, fortuneType, birthHour = null) {
  if (!birthDate) return 50;
  
  const date = new Date(birthDate);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const today = new Date();
  
  // 생년월일과 현재 날짜를 조합하여 일관된 점수 생성
  let seed = year * 10000 + month * 100 + day;
  
  // 시간 정보가 있으면 시드에 추가 (더 정확한 계산)
  if (birthHour !== null) {
    seed = seed * 100 + birthHour;
  }
  
  const categorySeed = category.charCodeAt(0) + category.charCodeAt(1);
  const typeSeed = fortuneType === 'today' ? today.getDate() : 
                   fortuneType === 'week' ? Math.floor(today.getDate() / 7) :
                   fortuneType === 'month' ? today.getMonth() : today.getFullYear();
  
  // 의사 랜덤 생성 (같은 입력에 대해 같은 결과)
  const hash = (seed + categorySeed + typeSeed) % 100;
  const baseScore = 40 + (hash % 40); // 40-80 범위
  
  // 카테고리별 보정
  const categoryBonus = {
    '사업운': 5,
    '연애운': 3,
    '건강운': 2,
    '재물운': 4,
    '인간관계': 3,
    '학업운': 2
  };
  
  // 시간 정보가 있으면 보정 적용 (더 정확한 운세)
  let timeBonus = 0;
  if (birthHour !== null) {
    // 시간대별 특성 반영 (예: 자시는 재물운, 오시는 사업운 등)
    const hourBonus = {
      '사업운': [7, 8, 9, 10, 11, 12], // 오전 시간대
      '연애운': [18, 19, 20, 21, 22, 23], // 저녁 시간대
      '건강운': [3, 4, 5, 6], // 새벽 시간대
      '재물운': [23, 0, 1, 2], // 밤 시간대
      '인간관계': [12, 13, 14, 15, 16, 17], // 오후 시간대
      '학업운': [6, 7, 8, 9, 10, 11] // 아침 시간대
    };
    
    if (hourBonus[category] && hourBonus[category].includes(birthHour)) {
      timeBonus = 3;
    }
  }
  
  const finalScore = Math.min(100, baseScore + (categoryBonus[category] || 0) + timeBonus);
  return finalScore;
}

// 점수를 등급으로 변환
export function getFortuneGrade(score) {
  if (score >= 80) return { grade: 'excellent', label: '대길', color: '#10b981', emoji: '🌟' };
  if (score >= 65) return { grade: 'good', label: '길', color: '#3b82f6', emoji: '✨' };
  if (score >= 50) return { grade: 'normal', label: '평', color: '#f59e0b', emoji: '⭐' };
  return { grade: 'bad', label: '흉', color: '#ef4444', emoji: '⚠️' };
}

// 운세 메시지 생성
export function generateFortuneMessage(score, category, fortuneType) {
  const grade = getFortuneGrade(score);
  const categoryMessages = detailedFortuneMessages[category];
  
  if (!categoryMessages || !categoryMessages[grade.grade]) {
    return '운세 정보를 불러오는 중입니다.';
  }
  
  const messages = categoryMessages[grade.grade];
  const messageIndex = score % messages.length;
  const selectedMessage = messages[messageIndex];
  
  const typeMessages = {
    'today': '오늘',
    'week': '이번 주',
    'month': '이번 달',
    'year': '올해'
  };
  
  return {
    main: `${typeMessages[fortuneType]} ${selectedMessage.main}`,
    detail: selectedMessage.detail,
    advice: selectedMessage.advice,
    lucky: selectedMessage.lucky,
    warning: selectedMessage.warning
  };
}

// 오행 상생상극 분석
function analyzeOhaeng(yearOhaeng, hourOhaeng) {
  const ohaengOrder = ['목', '화', '토', '금', '수'];
  const ohaengNames = {
    '목': '나무',
    '화': '불',
    '토': '흙',
    '금': '쇠',
    '수': '물'
  };
  
  if (!yearOhaeng || !hourOhaeng) {
    return null;
  }
  
  const yearIndex = ohaengOrder.indexOf(yearOhaeng);
  const hourIndex = ohaengOrder.indexOf(hourOhaeng);
  
  if (yearIndex === -1 || hourIndex === -1) {
    return null;
  }
  
  // 상생 관계 (목→화→토→금→수→목)
  const nextIndex = (yearIndex + 1) % 5;
  const isSangsaeng = nextIndex === hourIndex;
  
  // 상극 관계 (목→토→수→화→금→목)
  const conflictIndex = (yearIndex + 2) % 5;
  const isSanggeuk = conflictIndex === hourIndex;
  
  let relationship = '';
  let meaning = '';
  let color = '#666';
  
  if (isSangsaeng) {
    relationship = '상생 (相生)';
    meaning = `${ohaengNames[yearOhaeng]}이 ${ohaengNames[hourOhaeng]}을 도와주는 관계로, 서로 조화롭고 도움이 되는 기운입니다.`;
    color = '#10b981';
  } else if (isSanggeuk) {
    relationship = '상극 (相剋)';
    meaning = `${ohaengNames[yearOhaeng]}이 ${ohaengNames[hourOhaeng]}을 누르는 관계로, 주의가 필요하지만 극복하면 더 큰 힘을 얻을 수 있습니다.`;
    color = '#ef4444';
  } else {
    relationship = '평상 (平常)';
    meaning = '특별한 상생상극 관계는 아니지만, 안정적인 기운이 흐르고 있습니다.';
    color = '#f59e0b';
  }
  
  return {
    relationship,
    meaning,
    color,
    yearOhaeng: ohaengNames[yearOhaeng],
    hourOhaeng: ohaengNames[hourOhaeng]
  };
}

// 전체 운세 요약 생성
function generateOverallSummary(overallScore, ganji, fortunes) {
  const summaries = {
    excellent: [
      '전반적으로 매우 좋은 기운이 흐르고 있습니다. 모든 면에서 긍정적인 변화와 기회가 찾아올 것입니다.',
      '운세가 매우 좋아 새로운 시작이나 중요한 결정을 내리기에 최적의 시기입니다.',
      '주변의 도움과 좋은 기회가 함께 찾아와 큰 성과를 거둘 수 있는 시기입니다.'
    ],
    good: [
      '전반적으로 안정적이고 긍정적인 기운이 흐르고 있습니다. 꾸준한 노력으로 좋은 결과를 얻을 수 있습니다.',
      '운세가 좋아 계획한 일들을 순조롭게 진행할 수 있는 시기입니다.',
      '작은 성취들이 쌓여 큰 발전으로 이어질 수 있는 좋은 때입니다.'
    ],
    normal: [
      '전반적으로 무난한 시기입니다. 특별한 변화보다는 현재 상태를 유지하면서 점진적으로 발전하세요.',
      '운세가 평범하지만 안정적입니다. 급하게 서두르기보다는 차근차근 진행하는 것이 좋습니다.',
      '현재 상황을 유지하면서 작은 개선을 통해 발전할 수 있는 시기입니다.'
    ],
    bad: [
      '전반적으로 신중함이 필요한 시기입니다. 중요한 결정은 충분히 검토한 후 내리세요.',
      '운세가 좋지 않아 주의가 필요합니다. 인내심을 갖고 기다리는 것이 현명합니다.',
      '어려움이 있을 수 있지만, 신중하게 대처하면 극복할 수 있는 시기입니다.'
    ]
  };
  
  const grade = getFortuneGrade(overallScore);
  const gradeSummaries = summaries[grade.grade];
  const summaryIndex = overallScore % gradeSummaries.length;
  
  return gradeSummaries[summaryIndex];
}

// 전체 운세 계산
export function calculateFullFortune(birthDate, fortuneType, birthHour = null) {
  if (!birthDate) return null;
  
  const date = new Date(birthDate);
  const ganji = calculateGanji(date.getFullYear(), date.getMonth() + 1, date.getDate(), birthHour);
  
  const fortunes = fortuneCategories.map(category => {
    const score = calculateFortuneScore(birthDate, category, fortuneType, birthHour);
    const grade = getFortuneGrade(score);
    const messageData = generateFortuneMessage(score, category, fortuneType);
    
    return {
      category,
      score,
      grade: grade.grade,
      label: grade.label,
      color: grade.color,
      emoji: grade.emoji,
      message: messageData.main || messageData,
      detail: messageData.detail,
      advice: messageData.advice,
      lucky: messageData.lucky,
      warning: messageData.warning
    };
  });
  
  // 전체 운세 점수 (평균)
  const overallScore = Math.round(
    fortunes.reduce((sum, f) => sum + f.score, 0) / fortunes.length
  );
  const overallGrade = getFortuneGrade(overallScore);
  
  // 오행 분석
  const ohaengAnalysis = analyzeOhaeng(ganji.ohaeng, ganji.hourOhaeng);
  
  // 전체 운세 요약
  const overallSummary = generateOverallSummary(overallScore, ganji, fortunes);
  
  return {
    ganji,
    overallScore,
    overallGrade: overallGrade.grade,
    overallLabel: overallGrade.label,
    overallColor: overallGrade.color,
    overallEmoji: overallGrade.emoji,
    overallSummary,
    ohaengAnalysis,
    fortunes
  };
}


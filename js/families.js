/*
 * 이산가족 현황 (통일부 통계를 인용한 보도 기준)
 * --------------------------------------------------------------
 * applicants : 1988년 이후 정부에 상봉을 신청한 사람 누계 / 생존 / 사망 — 2026년 10월 말 기준
 * aliveByAge : 생존자 연령 분포 — 2026년 8월 말 기준(생존자 32,948명). 60~69세·59세 이하 비율은 인원수로 계산
 * facts      : 2000년 이후 ~ 2018년 8월까지 정부 차원 상봉 실적 (1985년 고향방문단·민간 상봉 제외)
 * 이산가족정보통합시스템 원문은 직접 확인하지 못했으므로 게시 전 한 번 더 확인하세요.
 */
window.WAR_FAMILIES = {
  asOfLabel: '신청자·생존자·사망자는 2026년 10월 말, 나이 분포는 2026년 8월 말',
  applicants: { total: 135295, alive: 33029, deceased: 102266 },
  ageAsOf: '2026년 8월 말',
  aliveByAge: [
    { label: '90세 이상', count: 11007, pct: 33.4 },
    { label: '80~89세', count: 10945, pct: 33.2 },
    { label: '70~79세', count: 5707, pct: 17.3 },
    { label: '60~69세', count: 3385, pct: 10.3 },
    { label: '59세 이하', count: 1904, pct: 5.8 }
  ],
  facts: [
    { value: '21차례', label: '정부 차원 대면 상봉 (2000~2018)' },
    { value: '20,604명', label: '대면 상봉으로 가족을 만난 사람 (4,290가족)' },
    { value: '3,748명', label: '화상 상봉 참가자 (557가족, 7차례)' },
    { value: '2018. 8.', label: '마지막 대면 상봉 (제21차 금강산) — 이후 중단' }
  ],
  notes: '<br>상봉 실적은 2000년 이후 정부 차원 누계입니다.<br>',
  sources: [
    { title: '메디팜헬스뉴스 (2026. 11. 9., 통일부 10월 말 통계)', url: 'https://www.medipharmhealth.co.kr/news/article.html?no=121131' },
    { title: '신아일보 [2026 국감] 이산가족 생존자 3명 중 2명 80세 이상 (2026. 9. 22.)', url: 'https://www.shinailbo.co.kr/news/articleView.html?idxno=5065045' },
    { title: 'e-나라지표 이산가족 교류 현황 (통일부)', url: 'https://www.index.go.kr/unify/idx-info.do?idxCd=1696' },
    { title: '통일부 이산가족정보통합시스템', url: 'https://reunion.unikorea.go.kr/' }
  ]
};

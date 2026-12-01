/*
 * 단계별 누적 인명 피해 (1950. 6. 25.부터 그 단계 시점까지)
 * --------------------------------------------------------------
 * 값: 사망·부상·실종·포로를 합친 인명 피해. metric이 'deaths'인 값은 사망자만 셈.
 * null = 그 시점의 누계를 제시한 출처를 찾지 못함 → 화면에 '집계 없음'으로 표시.
 * labels: 행 이름을 바꿀 때 사용 (예: 유엔군 중 미군만 집계된 경우).
 * 숫자는 출처가 밝힌 그대로이며, 보간하거나 추정해 채우지 않았습니다.
 * 게시 전 원자료로 한 번 더 확인하세요.
 */
window.WAR_LOSSES = {
  stages: [
    { index: 0, north: {}, south: {}, sources: [] },
    {
      index: 1,
      north: {},
      south: { rokArmy: 44000 },
      approx: true,
      note: '국군 약 4만 4천 명은 개전 첫 주(6월 말~7월 초)의 전사·포로·실종 추정치로, 부상자는 빠져 있습니다. 6월 28일 당일 기준 수치는 아닙니다.',
      sources: [
        { title: 'Appleman, South to the Naktong, North to the Yalu, 3장 (미 육군 군사연구소)', url: 'https://www.koreanwaronline.com/history/Appleman/Chapter3.htm' }
      ]
    },
    { index: 2, north: {}, south: {}, sources: [] },
    { index: 3, north: {}, south: {}, sources: [] },
    {
      index: 4,
      north: {},
      south: { unArmy: 19165 },
      labels: { unArmy: '미군' },
      note: '미군만 집계했습니다(전사 4,280 · 부상 12,377 · 포로 401 · 실종 2,107). 미 육군의 다른 간행물은 전사 4,599 · 부상 12,058로 다르게 적고 있습니다.',
      sources: [
        { title: 'Appleman, South to the Naktong, North to the Yalu, 27장 (미 육군 군사연구소)', url: 'https://www.koreanwaronline.com/history/Appleman/Chapter27.htm' }
      ]
    },
    { index: 5, north: {}, south: {}, sources: [] },
    { index: 6, north: {}, south: {}, sources: [] },
    { index: 7, north: {}, south: {}, sources: [] },
    { index: 8, north: {}, south: {}, sources: [] },
    { index: 9, north: {}, south: {}, sources: [] },
    { index: 10, north: {}, south: {}, sources: [] },
    {
      index: 11,
      north: {},
      south: { unArmy: 75428 },
      labels: { unArmy: '미군' },
      approx: true,
      note: '미 국방부가 1951년 7월 초에 발표한 미군 누계입니다(사망 12,670 · 부상 51,919 · 실종 10,680 · 포로 159). 발표 집계는 실제보다 늦게 반영되는 경향이 있습니다.',
      sources: [
        { title: 'TIME, U.S. War Casualties (1951. 7. 9.)', url: 'https://time.com/archive/6608424/national-affairs-u-s-war-casualties-2/' }
      ]
    },
    {
      index: 12,
      north: { nkArmy: 801000, cnArmy: 972600, suArmy: 315, nkCivil: 1200000 },
      south: { rokArmy: 621998, unArmy: 154032, skCivil: 990968 },
      metric: { suArmy: 'deaths' },
      approx: true,
      /* 출처 간 차이 상세
       * - 국군 621,998 (군사편찬연구소 통계자료집 2023; 구판 '통계로 본 6·25전쟁'은 621,479)
       * - 유엔군 154,032 중 미군 136,884
       * - 북한군 801,000은 통계자료집의 미군 자료. 같은 자료집에 607,396(한국전란 4년지), 640,000(군사정전위 편람)도 실림
       * - 중국군 972,600은 한국 측 추정, 질병 등 비전투손실 603,000 포함.
       *   중국 공식: 전사 183,108 / 1953년 발표 전체 피해 36.6만. 미 측 Finley 추계 약 123만
       * - 소련군 315는 사망자만(전사 282, 부상 후 사망 12, 병사 21). 다른 자료는 299
       * - 남측 민간인 990,968 (내무부 1955): 사망 244,663, 학살 128,936, 납치·행방불명 포함
       * - 북측 민간인 약 120만: 라주바예프 보고서(군사편찬연구소 편찬), 폭격 사망 28.2만, 월남·행방불명 79.6만 포함
       *   (북한30년사는 200만여 명)
       */
      note: '출처마다 수치 차이가 큽니다. 중국군은 한국 측 추정(비전투손실 포함)으로, 중국 공식 발표는 전사 183,108명입니다. 소련군은 사망자만 셌습니다. 민간인 피해에는 사망·학살뿐 아니라 납치·행방불명(남측), 월남·행방불명(북측)이 포함됩니다.',
      sources: [
        { title: '국가기록원 6·25전쟁 인명피해 (군사편찬연구소 통계자료집 2023 · 내무부 통계연감 1955)', url: 'https://theme.archives.go.kr/next/625/damageStatistic.do' },
        { title: 'Wilson Center, New Evidence on North Korean War Losses (2001)', url: 'https://wilsoncenter.org/article/new-evidence-north-korean-war-losses' },
        { title: 'Соколов, СССР и Россия на бойне: Корея', url: 'https://military.wikireading.ru/10281' },
        { title: '한국민족문화대백과사전, 한국전쟁', url: 'https://encykorea.aks.ac.kr/Article/E0042143' }
      ]
    }
  ]
};

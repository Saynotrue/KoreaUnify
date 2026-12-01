/*
 * 단계별 누적 인명 피해 (1950. 6. 25.부터 그 단계 시점까지)
 * --------------------------------------------------------------
 * 칸 형식: { value, asOf, metric, unitNote, approx, note, source }
 *   value   : 사망·부상·실종·포로를 합친 인명 피해 (metric: 'deaths'면 사망자만)
 *   asOf    : 그 수치의 기준일. 단계 날짜와 다르면 화면에 'OOOO 기준'으로 표시
 *             단계 날짜와 같거나 그보다 앞선 날짜 중 가장 가까운 누계를 씀 (보간·추정해 채우지 않음)
 *   unitNote: '미군만'이면 화면에 '유엔군' 대신 '미군'으로 표시
 * 칸이 없으면 화면에 '—' (그 시점까지의 누계를 밝힌 자료를 찾지 못함)
 * 같은 칸이라도 단계마다 출처 계열이 달라 정의가 바뀔 수 있음 (각 단계 note 참고)
 * 게시 전 원자료로 한 번 더 확인하세요.
 */
(() => {
  const SRC = {
    appleman15: { title: 'Appleman, South to the Naktong, North to the Yalu, 15장 (미 육군 군사연구소)', url: 'https://www.koreanwar.org/kwp2/cmh/south_to_the_naktong.pdf' },
    appleman3: { title: 'Appleman, South to the Naktong, North to the Yalu, 3장', url: 'https://www.koreanwar.org/kwp2/cmh/south_to_the_naktong.pdf' },
    appleman27: { title: 'Appleman, South to the Naktong, North to the Yalu, 27장', url: 'https://www.koreanwaronline.com/history/Appleman/Chapter27.htm' },
    time501211: { title: 'TIME, U.S. War Casualties (1950. 12. 11.)', url: 'https://time.com/archive/6616345/national-affairs-u-s-war-casualties-6/' },
    time510101: { title: 'TIME, Casualties: The Price (1951. 1. 1.)', url: 'https://time.com/archive/6616439/casualties-the-price/' },
    time510305a: { title: 'TIME, Korean War Casualties (1951. 3. 5.)', url: 'https://content.time.com/time/subscriber/article/0,33009,805713,00.html' },
    time510305b: { title: 'TIME, The Allies: U.N. Casualties (1951. 3. 5.)', url: 'https://time.com/archive/6608074/the-allies-u-n-casualties/' },
    cn1: { title: '中国人民解放军全史, 抗美援朝 제1차 전역 (위키백과 인용)', url: 'https://zh.wikipedia.org/zh-cn/抗美援朝第一次战役' },
    cn2: { title: '中国人民解放军全史, 抗美援朝 제2차 전역 (위키백과 인용)', url: 'https://zh.wikipedia.org/zh-cn/抗美援朝第二次战役' },
    frus297: { title: 'FRUS 1951 Vol. VII, Doc. 297 (1951. 5. 25.)', url: 'https://history.state.gov/historicaldocuments/frus1951v07p1/d297' },
    frus135: { title: 'FRUS 1951 Vol. VII, Doc. 135 (NIE-32, 1951. 7. 10.)', url: 'https://history.state.gov/historicaldocuments/frus1951v07p2/d135' },
    mossman: { title: 'Mossman, Ebb and Flow (미 육군 군사연구소, 1990), 26장', url: 'https://www.koreanwar.org/kwp2/cmh/ebb_and_flow.pdf' },
    archives: { title: '국가기록원 6·25전쟁 인명피해 (군사편찬연구소 통계자료집 2023 · 내무부 통계연감 1955)', url: 'https://theme.archives.go.kr/next/625/damageStatistic.do' },
    history: { title: '국사편찬위원회 우리역사넷, 6·25전쟁 1950', url: 'https://contents.history.go.kr/mobile/kc/view.do?levelId=kc_i501100&code=kc_age_50' },
    krivosheev: { title: 'Krivosheev 편, Россия и СССР в войнах XX века (2001)', url: 'https://en.wikipedia.org/wiki/Korean_War' }
  };
  // 자주 반복되는 칸
  const NK_0805 = { value: 58000, asOf: '1950-08-05', approx: true, source: SRC.appleman15 };
  const ROK_0805 = { value: 70000, asOf: '1950-08-05', approx: true, source: SRC.appleman15 };
  const US_0915 = { value: 19165, asOf: '1950-09-15', unitNote: '미군만', source: SRC.appleman27 };

  window.WAR_LOSSES = {
    stages: [
      { index: 0, asOf: '1950-06-25', north: {}, south: {} },
      { index: 1, asOf: '1950-06-28', north: {}, south: {},
        note: '개전 사흘째까지의 누계를 밝힌 자료는 찾지 못했습니다. 개전 첫 주(6월 말) 국군 손실은 다음 카드에 있습니다.' },
      { index: 2, asOf: '1950-07-20', approx: true,
        north: {},
        south: { rokArmy: { value: 44000, asOf: '1950-06-30', approx: true, source: SRC.appleman3 } },
        note: '국군 약 4만 4천 명은 개전 첫 주에 사라진 병력(전사·포로·실종)으로, 부상자는 빠져 있습니다(병력 9만 8천 명 중 6월 말 한강 이남에서 확인된 인원은 5만 4천 명).' },
      { index: 3, asOf: '1950-09-14', approx: true,
        north: { nkArmy: NK_0805 },
        south: { rokArmy: ROK_0805, unArmy: { value: 6003, asOf: '1950-07-31', unitNote: '미군만', source: SRC.appleman15 } },
        note: '북한군 5만 8천 명은 포로 신문 연구로 추정한 개전 후 5~6주간 사상자이고, 국군 7만 명도 같은 시기의 추정치입니다. 미군은 7월 말까지 미 육군 사상자(전사 1,884 · 부상 2,695 · 실종 523 · 포로 901)입니다.' },
      { index: 4, asOf: '1950-09-15', approx: true,
        north: { nkArmy: NK_0805 },
        south: { rokArmy: ROK_0805, unArmy: US_0915 },
        note: '미군은 9월 15일까지의 전투 사상자입니다(전사 4,280 · 부상 12,377 · 포로 401 · 실종 2,107). 북한군·국군은 8월 초까지의 추정치로, 낙동강 전투 기간 손실은 빠져 있습니다.' },
      { index: 5, asOf: '1950-09-28', approx: true,
        north: { nkArmy: NK_0805 }, south: { rokArmy: ROK_0805, unArmy: US_0915 },
        note: '이 시기 미 국방부 발표치(9월 22일, 17,220명)는 통보가 늦어 실제 집계보다 작아서, 더 정확한 9월 15일 집계를 넣었습니다.' },
      { index: 6, asOf: '1950-10-26', approx: true,
        north: { nkArmy: NK_0805 }, south: { rokArmy: ROK_0805, unArmy: US_0915 },
        note: '북한군·국군은 8월 초 이후, 미군은 9월 중순 이후의 누계를 밝힌 자료를 찾지 못해 가장 가까운 앞선 시점의 수치를 그대로 두었습니다. 중국군 첫 전투는 진행 중이었습니다.' },
      { index: 7, asOf: '1950-12-15', approx: true,
        north: { nkArmy: NK_0805, cnArmy: { value: 10000, asOf: '1950-11-05', approx: true, source: SRC.cn1 } },
        south: { rokArmy: ROK_0805, unArmy: { value: 31028, asOf: '1950-11-26', unitNote: '미군만', approx: true, source: SRC.time501211 } },
        note: '중국군은 중국 측이 밝힌 제1차 전역(10.25~11.5) 전투 사상자 ‘1만여 명’입니다. 미군은 미 국방부가 발표한 개전 22주 누계로, 장진호·청천강 전투 손실은 아직 반영되지 않았습니다.' },
      { index: 8, asOf: '1950-12-24', approx: true,
        north: { nkArmy: NK_0805, cnArmy: { value: 40700, asOf: '1950-12-24', approx: true, source: SRC.cn2 } },
        south: { rokArmy: ROK_0805, unArmy: { value: 36421, asOf: '1950-12-10', unitNote: '미군만', approx: true, source: SRC.time510101 } },
        note: '중국군은 중국 측이 밝힌 제1·2차 전역 전투 사상자를 더한 값으로, 동상 등 전투 외 손실 약 5만 명은 빠져 있습니다. 미군은 미 국방부 공식 누계(사망 6,180 · 부상 24,930 · 실종 4,546)입니다.' },
      { index: 9, asOf: '1951-01-04', approx: true,
        north: { nkArmy: NK_0805, cnArmy: { value: 40700, asOf: '1950-12-24', approx: true, source: SRC.cn2 } },
        south: { rokArmy: ROK_0805, unArmy: { value: 36421, asOf: '1950-12-10', unitNote: '미군만', approx: true, source: SRC.time510101 } },
        note: '이 날짜에 가장 가까운 앞선 누계입니다. 다음 미 국방부 발표(1951년 1월 10일 기준)는 42,713명이었습니다.' },
      { index: 10, asOf: '1951-03-15', approx: true,
        north: { nkArmy: { value: 418000, asOf: '1951-03-05', approx: true, source: SRC.time510305a },
                 cnArmy: { value: 206000, asOf: '1951-03-05', approx: true, source: SRC.time510305a } },
        south: { rokArmy: { value: 100000, asOf: '1951-03-05', approx: true, source: SRC.time510305b },
                 unArmy: { value: 51678, asOf: '1951-03-05', approx: true, source: SRC.time510305b } },
        note: '여기부터 북한군·중국군은 미 국방부의 추정치(사망·부상·포로)라, 중국 측 자체 집계(전투 사상만)를 쓴 앞 카드보다 크게 늘어납니다. 유엔군은 미군 49,132명과 영국·터키·호주·프랑스 등 10개국 2,546명을 더한 값입니다.' },
      { index: 11, asOf: '1951-07-10', approx: true,
        north: { nkArmy: { value: 562146, asOf: '1951-05-16', approx: true, source: SRC.frus297 },
                 cnArmy: { value: 577000, asOf: '1951-06-16', approx: true, source: SRC.frus135 } },
        south: { rokArmy: { value: 212500, asOf: '1951-07-10', approx: true, source: SRC.mossman },
                 unArmy: { value: 81500, asOf: '1951-07-10', approx: true, source: SRC.mossman } },
        note: '북한군·중국군은 미국 측 추정치로 질병 등 전투 외 손실과 포로가 포함됩니다(중국 측이 밝힌 제1~5차 전역 전투 사상 합계는 약 18만 7천 명). 유엔군은 미군 약 7만 7천 명과 기타 유엔군 약 4,500명입니다.' },
      { index: 12, asOf: '1953-07-27', approx: true,
        north: { nkArmy: { value: 801000, asOf: '1953-07-27', approx: true, source: SRC.archives },
                 cnArmy: { value: 972600, asOf: '1953-07-27', approx: true, source: SRC.archives },
                 suArmy: { value: 299, asOf: '1953-07-27', metric: 'deaths', source: SRC.krivosheev },
                 nkCivil: { value: 1078000, asOf: '1953-07-27', approx: true, source: SRC.history } },
        south: { rokArmy: { value: 621998, asOf: '1953-07-27', source: SRC.archives },
                 unArmy: { value: 154032, asOf: '1953-07-27', source: SRC.archives },
                 skCivil: { value: 990968, asOf: '1953-07-27', source: SRC.archives } },
        /* 출처 간 차이 상세
         * - 국군 621,998 (사망 138,418 · 부상 450,742 · 실종/포로 32,838). 구판 '통계로 본 6·25전쟁'은 621,479
         * - 유엔군 154,032 중 미군 136,884
         * - 북한군 801,000은 통계자료집의 미군 자료. 607,396(한국전란 4년지), 640,000(군사정전위 편람)도 있음
         * - 중국군 972,600은 한국 측 추정(전투 36.96만 + 비전투 60.3만). 중국 공식: 전사 183,108
         * - 소련군 사망 299(Krivosheev). 다른 자료는 315
         * - 북측 민간인 약 107만 8천(국사편찬위원회). 다른 추정: 약 120만(라주바예프 보고서), 200만여(북한30년사)
         * - 남측 민간인 990,968(내무부 1955): 사망 244,663 · 학살 128,936 · 부상 229,625 · 납치 84,532 · 행방불명 303,212
         */
        note: '출처마다 수치 차이가 큽니다. 중국군은 질병 등 전투 외 손실 60만여 명이 포함된 한국 측 추정이고, 중국 공식 발표는 전사 183,108명입니다. 소련군은 사망자만 셌습니다. 남측 민간인에는 학살·납치·행방불명이 포함됩니다.' }
    ]
  };
})();

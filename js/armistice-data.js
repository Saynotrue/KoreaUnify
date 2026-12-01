/*
 * 정전 이후 연표 데이터 (2026. 12. 조사)
 * type: agreement(합의) · exchange(교류) · reunion(상봉) · conflict(충돌)
 * reunion.families: 카드에 보이는 상봉 규모 설명 (기준이 사건마다 달라 글로 적음)
 * 출처 링크는 게시 전에 한 번씩 열리는지 확인할 것
 */
window.ARMISTICE = {
  asOf: '2026-12',
  events: [
    { date: '1953-07-27', title: '정전협정 조인', type: 'agreement', summary: '판문점에서 유엔군과 북한군·중국군 대표가<br>정전협정에 서명하면서 전투가 멈췄습니다. 전쟁이 끝난 것이 아니라 잠시 멈춘 것이어서,<br>지금도 정전 상태입니다.', source: { label: '한국민족문화대백과 「휴전회담」', url: 'https://encykorea.aks.ac.kr/Article/E0065859' } },
    { date: '1968-01-21', title: '1·21 사태', type: 'conflict', summary: '북한 무장공비 31명이 청와대를 습격하려고<br>서울까지 몰래 들어왔다가 저지되었습니다. 이 사건 뒤 남북의 군사적 긴장이 크게 높아졌습니다.', source: { label: '한국민족문화대백과 「1·21사태」', url: 'http://encykorea.aks.ac.kr/Contents/Item/E0047307' } },
    { date: '1971-09-20', title: '남북적십자 예비회담', type: 'exchange', summary: '헤어진 가족을 찾기 위해 남북 적십자사가<br>판문점에서 처음 마주 앉았습니다. 분단 뒤 남북이 처음으로 공식 대화를 시작한 것입니다.', source: { label: '한국민족문화대백과 「남북적십자회담」', url: 'https://encykorea.aks.ac.kr/Article/E0011932' } },
    { date: '1972-07-04', title: '7·4 남북공동성명', type: 'agreement', summary: '남북이 처음으로 함께 발표한 합의로,<br>‘자주·평화·민족대단결’이라는 통일 3원칙을 담았습니다. 그러나 이듬해 대화가 끊겼습니다.', source: { label: '한국민족문화대백과 「7·4남북공동성명」', url: 'https://encykorea.aks.ac.kr/Article/E0058478' } },
    { date: '1976-08-18', title: '판문점 도끼 사건', type: 'conflict', summary: '판문점 공동경비구역에서 나뭇가지를 자르던 유엔군을<br>북한군이 도끼로 공격해 미군 장교 2명이 숨졌습니다. 이후 판문점 안에도 군사분계선이 그어졌습니다.', source: { label: '한국민족문화대백과 「판문점 도끼만행사건」', url: 'https://encykorea.aks.ac.kr/Article/E0059772' } },
    { date: '1983-06-30', title: 'KBS 이산가족찾기', type: 'reunion', summary: '138일 동안 453시간 45분의 생방송으로<br>5만 3천여 건의 사연이 소개되었습니다. 남한 안에서 헤어졌던 가족 10,189건이 다시 만났습니다.', reunion: { label: '남한 안 이산가족 상봉', families: '10,189건' }, source: { label: '국가기록원 「이달의 기록」', url: 'https://theme.archives.go.kr/next/pages/new_newsletter/2015/06/sub1.html' } },
    { date: '1985-09-20', title: '첫 고향방문단 상봉', type: 'reunion', summary: '분단 뒤 처음으로 남북 고향방문단이 서울과 평양을 오가며<br>3박 4일 동안 가족을 만났습니다.', reunion: { label: '남북 이산가족 고향방문단', families: '남측 35명 · 북측 30명' }, source: { label: '한국민족문화대백과 「남북이산가족 고향방문」', url: 'https://encykorea.aks.ac.kr/Article/E0011931' } },
    { date: '1991-09-17', title: '남북 유엔 동시가입', type: 'agreement', summary: '제46차 유엔총회에서 남과 북이 함께 유엔 회원국이 되었습니다.', source: { label: '한국민족문화대백과 「남북한 동시 유엔 가입」', url: 'https://encykorea.aks.ac.kr/Article/E0067907' } },
    { date: '1991-12-13', title: '남북기본합의서', type: 'agreement', summary: '서로 화해하고, 침략하지 않고,<br>교류·협력하자는 약속에 서명했습니다. 이 합의서는 1992년 2월에 효력이 생겼습니다.', source: { label: '한국민족문화대백과 「남북기본합의서」', url: 'https://encykorea.aks.ac.kr/Article/E0066313' } },
    { date: '1991-12-31', title: '한반도 비핵화 공동선언', type: 'agreement', summary: '핵무기를 만들거나 갖지 않고 핵에너지를<br>평화적으로만 쓰자고 약속했습니다. 그러나 북한이 핵 개발을 이어 가면서 지켜지지 않았습니다.', source: { label: '한국민족문화대백과', url: 'https://encykorea.aks.ac.kr/Article/E0011928' } },
    { date: '1998-06-16', title: '정주영 소떼 방북', type: 'exchange', summary: '현대그룹 정주영 명예회장이 소 500마리를 트럭에 싣고 판문점을 넘어 북한을 방문했습니다. 이후 금강산 관광 같은 남북 경제협력의 길이 열렸습니다.', source: { label: '한국민족문화대백과 「정주영 소떼 방북사건」', url: 'https://encykorea.aks.ac.kr/Article/E0070701' } },
    { date: '1998-11-18', title: '금강산 관광 시작', type: 'exchange', summary: '관광선 ‘금강호’가 동해항을 떠나면서<br>남한 사람이 금강산을 관광할 수 있게 되었습니다. 2003년부터는 육로 관광도 시작되었습니다.', source: { label: '국가기록원 「금강산관광」', url: 'https://theme.archives.go.kr/next/govpo/detail.do?policySeq=609' } },
    { date: '2000-06-15', title: '6·15 남북공동선언', type: 'agreement', summary: '분단 뒤 처음 열린 남북정상회담에서 김대중 대통령과<br>김정일 국방위원장이 공동선언을 발표했습니다. 이산가족 상봉과 경제협력 확대에 합의했습니다.', source: { label: '한국민족문화대백과 「6·15남북공동선언」', url: 'https://encykorea.aks.ac.kr/Article/E0070107' } },
    { date: '2000-08-15', title: '제1차 이산가족 상봉', type: 'reunion', summary: '남북 방문단이 서울과 평양을 동시에 방문해<br>헤어진 가족을 만났습니다. 이때부터 정기적인 상봉이 이어졌습니다.', reunion: { label: '제1차 방문단 교환', families: '남북 각 100명' }, source: { label: '통일뉴스', url: 'https://www.tongilnews.com/news/articleView.html?idxno=4308' } },
    { date: '2003-06-30', title: '개성공단 착공', type: 'exchange', summary: '북한 개성에 남한 기업이 공장을 짓고<br>북한 노동자가 일하는 공단의 착공식이 열렸습니다. 2004년 12월 첫 제품 ‘통일냄비’가 나왔습니다.', source: { label: '국가기록원 「개성공단」', url: 'https://theme.archives.go.kr/next/govpo/detail.do?policySeq=610' } },
    { date: '2007-10-04', title: '10·4 남북정상선언', type: 'agreement', summary: '두 번째 정상회담에서 노무현 대통령과 김정일 국방위원장이 평화 정착과 경제협력 확대를 약속했습니다. 이산가족 면회소 상시 운영도 담겼습니다.', source: { label: '한국민족문화대백과 「10·4 남북정상선언」', url: 'https://encykorea.aks.ac.kr/Article/E0070192' } },
    { date: '2008-07-11', title: '금강산 관광객 피격', type: 'conflict', summary: '금강산 관광객이 새벽 해변을 산책하다<br>북한군 초병의 총에 맞아 숨졌습니다. 다음 날부터 관광이 중단되었고 지금까지 재개되지 않았습니다.', source: { label: '경향신문 (2008. 7. 12.)', url: 'https://www.khan.co.kr/article/200807121506242' } },
    { date: '2010-03-26', title: '천안함 피격', type: 'conflict', summary: '서해 백령도 근처에서 해군 초계함 천안함이<br>북한의 공격으로 침몰해 장병 46명이 숨졌습니다. 이후 남북 교류가 크게 줄었습니다.', source: { label: '위키백과 「천안함 피격 사건」', url: 'https://ko.wikipedia.org/wiki/천안함_피격_사건' } },
    { date: '2010-11-23', title: '연평도 포격', type: 'conflict', summary: '북한이 연평도에 포탄을 쏘아<br>해병대원 2명과 민간인 2명이 숨졌습니다. 정전 이후 처음으로 민간인 마을이 직접 공격받았습니다.', source: { label: '위키백과 「연평도 포격전」', url: 'https://ko.wikipedia.org/wiki/연평도_포격전' } },
    { date: '2016-02-10', title: '개성공단 전면 중단', type: 'conflict', summary: '북한의 4차 핵실험과 장거리 미사일 발사에 대응해<br>정부가 개성공단 가동을 전면 중단했습니다. 북한은 다음 날 공단을 폐쇄했습니다.', source: { label: '서울신문 (2016. 2. 10.)', url: 'https://seoul.co.kr/news/2016/02/10/20160210500261' } },
    { date: '2018-04-27', title: '판문점 선언', type: 'agreement', summary: '문재인 대통령과 김정은 국무위원장이 판문점에서<br>한반도 비핵화와 군사적 긴장 완화,<br>이산가족 상봉 재개 등에 합의했습니다.', source: { label: '한국민족문화대백과 「판문점선언」', url: 'https://encykorea.aks.ac.kr/Article/E0080601' } },
    { date: '2018-08-20', title: '제21차 이산가족 상봉', type: 'reunion', summary: '금강산에서 두 차례에 나눠 상봉이 열렸습니다. 지금까지 마지막 대면 상봉입니다.', reunion: { label: '제21차 상봉 (방문단 기준)', families: '남측 89명 · 북측 83명' }, source: { label: 'YTN (2018. 8. 20.)', url: 'https://www.ytn.co.kr/_ln/0101_201808201835073914' } },
    { date: '2018-09-19', title: '평양공동선언·군사합의', type: 'agreement', summary: '평양 정상회담에서 공동선언과 함께<br>‘9·19 군사합의’를 맺었습니다. 휴전선 근처 훈련 중지, 감시초소 시범 철수 등으로<br>우발적 충돌을 막자는 약속입니다.', source: { label: '한국민족문화대백과 「9·19남북군사합의」', url: 'https://encykorea.aks.ac.kr/Article/E0080605' } },
    { date: '2020-06-16', title: '남북연락사무소 폭파', type: 'conflict', summary: '북한이 개성의 남북공동연락사무소 건물을 폭파했습니다. 판문점 선언으로 세운 남북 소통 창구가 사라졌습니다.', source: { label: '머니투데이 (2020. 6. 17.)', url: 'https://www.mt.co.kr/politics/2020/06/17/2020061617527624532' } },
    { date: '2023-12-30', title: '‘적대적 두 국가’ 선언', type: 'conflict', summary: '김정은 위원장이 노동당 전원회의에서 남북은<br>‘적대적인 두 국가 관계’라고 발언했습니다. 통일은 이룰 수 없다며 대남 정책을 바꿨습니다.', source: { label: '뉴시스 (2023. 12. 31.)', url: 'https://www.newsis.com/view/NISX20231231_0002576702' } },
    { date: '2024-06-04', title: '9·19 군사합의 효력 정지', type: 'conflict', summary: '북한의 오물풍선 살포 등에 대응해<br>정부가 9·19 군사합의의 효력을 모두 정지했습니다.', source: { label: '정책브리핑', url: 'https://www.korea.kr/briefing/policyBriefingView.do?newsId=156634219' } },
    { date: '2024-10-15', title: '남북 연결도로 폭파', type: 'conflict', summary: '북한이 경의선·동해선 남북 연결도로를 폭파했습니다. 남북을 잇던 육로가 끊겼습니다.', source: { label: '서울신문 (2024. 10. 15.)', url: 'https://www.seoul.co.kr/news/politics/diplomacy/2024/10/15/20241015500074' } },
    { date: '2025-06-11', title: '대북 확성기 방송 중지', type: 'exchange', summary: '전방의 대북 확성기 방송이 1년 만에 중지되었고,<br>다음 날 북한의 대남 소음 방송도 멈췄습니다. 8월에는 고정식 확성기가 철거되었습니다.', source: { label: '경향신문 (2025. 6. 11.)', url: 'https://www.khan.co.kr/article/202506111558001' } },
    { date: '2026-03', title: '북한 헌법에서 ‘통일’ 삭제', type: 'conflict', summary: '북한이 헌법을 고쳐 ‘조국통일’ 문구를 없애고<br>‘남쪽으로 대한민국과 접한다’는 영토 조항을 넣었습니다. 통일부는 5월 6일 전문을 공개했습니다.', source: { label: 'RFA 자유아시아방송 (2026. 5. 6.)', url: 'https://www.rfa.org/korean/in-focus/2026/05/06/north-korea-territory-unification-removed/' } }
  ],
  // 해마다 상봉 규모 (통일부 「남북 이산가족 상봉 추이」, e-나라지표 통계표, 2026. 3. 16. 갱신)
  // face: 대면 상봉(방남+방북) 가족 수·인원, video: 화상 상봉. 상봉이 없던 해는 적지 않음
  yearly: [
    { year: 2000, face: { families: 403, people: 2394 } },
    { year: 2001, face: { families: 200, people: 1242 } },
    { year: 2002, face: { families: 398, people: 1724 } },
    { year: 2003, face: { families: 598, people: 2691 } },
    { year: 2004, face: { families: 400, people: 1926 } },
    { year: 2005, face: { families: 397, people: 1811 }, video: { families: 199, people: 1323 } },
    { year: 2006, face: { families: 594, people: 2683 }, video: { families: 80, people: 553 } },
    { year: 2007, face: { families: 388, people: 1741 }, video: { families: 278, people: 1872 } },
    { year: 2009, face: { families: 195, people: 888 } },
    { year: 2010, face: { families: 191, people: 886 } },
    { year: 2014, face: { families: 170, people: 813 } },
    { year: 2015, face: { families: 186, people: 972 } },
    { year: 2018, face: { families: 170, people: 833 } }
  ],
  reunionNote: '2000~2018년 대면 상봉 21회로 4,290가족 20,604명이 만났고, 2005~2007년 화상 상봉 7회로 557가족 3,748명이 서로의 얼굴을 보았습니다.',
  sources: [
    { label: '통일부 「남북 이산가족 상봉 추이」 (e-나라지표, 2026. 3. 16. 갱신)', url: 'https://www.index.go.kr/unify/idx-info.do?idxCd=1696' }
  ]
};

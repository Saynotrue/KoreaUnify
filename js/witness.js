/*
 * 단계별 증언 (카드 안에 인용으로 표시)
 * --------------------------------------------------------------
 * quote      : 출처에 실린 문장 그대로. '…'는 원문 중간을 생략한 곳.
 * translated : 영어 원문을 직접 번역한 경우 true (original에 원문 보관)
 * who        : 민간인·무명 참전용사는 이름 대신 역할로만 표기
 * 게시 전 링크를 열어 문구를 한 번 더 확인하세요.
 */
window.WAR_WITNESS = {
  stages: [
    {
      index: 0,
      quote: '‘금일 새벽에 적이 전면적으로 침공해 왔는데, 개성은 일대 혼란 상태로 이미 적에게 점령당한 거 같다’라는 것이었습니다. … 전화를 받던 그 순간, 가슴이 철렁했지요.',
      who: '백선엽, 당시 국군 제1사단장',
      source: { title: '한미우호협회, 6·25 전쟁영웅 백선엽 장군에게 듣는다', url: 'https://www.kafs.or.kr/file/?bmode=view&idx=3874705' }
    },
    {
      index: 1,
      quote: '지프차에서 도강을 기다리고 있는데, 갑자기 하늘이 노랗게 오렌지 색깔의 큰 화염으로 밝아지고 굉장히 큰 폭발소리가 들리면서 우리가 탄 지프가 4~5미터나 공중으로 올라 날라갔다',
      who: '한강 인도교 근처에 있던 외신 종군 특파원',
      source: { title: '노컷뉴스, 한강다리 폭파…1950년 6월 28일의 비극', url: 'https://m.nocutnews.co.kr/news/amp/4046156' }
    },
    {
      index: 2,
      quote: '우리는 갈 준비가 되어 있지 않았습니다.<br>이건 그냥 갑자기 벌어진 일이었습니다.',
      original: 'We were not prepared to go. This was something that just happened.',
      translated: true,
      who: '미 육군 스미스 특수임무부대 참전용사',
      source: { title: 'U.S. Army, Task Force Smith veterans reflect on war experiences', url: 'https://www.army.mil/article/41994/' }
    },
    {
      index: 3,
      quote: '어머니, 저는 사람을 죽였습니다. … <br>아무리 적이지만 그들도 사람이라고 생각하니, <Br>더욱이 같은 언어와 같은 피를 나눈 동족이라고 생각하니 가슴이 답답하고 무겁습니다.',
      who: '학도병 이우근, 포항여중 전투에서 전사한 뒤<br>수첩에서 발견된 부치지 못한 편지',
      source: { title: '내 손안에 서울, 싸움터엔 죄인이 한 사람도 없네', url: 'https://mediahub.seoul.go.kr/archives/880965' }
    },
    {
      index: 4,
      quote: '일본으로 훈련을 간다고 해서 그런 줄만 알았는데 며칠 뒤 배가 인천 월미도 앞바다에 있는 겁니다. 그제야 소대장이 인천상륙작전에 참전한다는 얘기를 했습니다.',
      who: '당시 18세 해병대원',
      source: { title: '조선일보(다음 뉴스), 2024. 9. 12.', url: 'https://v.daum.net/v/20240912005024775' }
    },
    {
      index: 5,
      quote: '인민군의 잔인한 행동은 당해보지 않은 사람은 모른다 … 눈물이 안 나올 수 없이 비참한 광경이었다',
      who: '서울 탈환 작전(연희고지 전투)에 참전한 당시 19세 해병',
      source: { title: '경기일보, 인천상륙작전 당시 영웅들의 기억', url: 'https://www.kyeonggi.com/article/20260108580423' }
    },
    {
      index: 6,
      quote: '제7연대 제1대대 장병들은 모두 만주땅을 바라보면서 감개무량해했다. 제1대대장 김용배 중령의 지시로 나는 남북통일을 축원하며 이승만 대통령에게 보내는 압록강 물을 수통에 떴다.',
      who: '이대용, 당시 국군 6사단 7연대 중대장',
      source: { title: '서울신문 1991. 6. 26., 내가 겪은 6·25', url: 'https://www.seoul.co.kr/news/1991/06/26/19910626005002' }
    },
    {
      index: 7,
      quote: '엄청난 수의 적군이 파도처럼 몰려왔고<br>조준할 필요도 없이 그냥 총을 쏴야만 했다.',
      who: '장진호 전투에 참전한 미 해병 (한국어 보도)',
      source: { title: '서울신문 월요인터뷰, 2026. 7. 6.', url: 'https://seoul.co.kr/news/plan/monday-interview/2026/07/06/20260706016001' }
    },
    {
      index: 8,
      quote: '만약 나에게 캔디바라도 있었더라면 아이들에게라도 나눠줬을 텐데, 우리에겐 아무것도 없었습니다.',
      who: '메러디스 빅토리호 3등 기관사 (한국어 보도)',
      source: { title: '오마이스타, 70년 만에 밝혀진 메러디스 빅토리호 수송 작전 실체', url: 'https://star.ohmynews.com/NWS_Web/OhmyStar/at_pg.aspx?CNTN_CD=A0002770324' }
    },
    {
      index: 9,
      quote: '나무건, 전선주건 돌이건 있으면 ‘아무개야 어디로 와라’고 죄다 써 붙이는 거야. 쫙 붙여놨지',
      who: '1·4 후퇴 때 가족과 피란한 고양 주민 (1930년생)',
      source: { title: '고양신문, 한겨울 죽은 아이 피난길에 그냥 버리더라고', url: 'https://www.mygoyang.com/news/articleView.html?idxno=35175' }
    },
    {
      index: 10,
      quote: '우리가 마주한 것은 폐허가 된 도시였다.<br>곳곳에서 지뢰가 터지고 있었다.',
      original: 'What we found was a city in ruins. Land mines were exploding here and there.',
      translated: true,
      who: '백선엽, 당시 국군 제1사단장',
      source: { title: 'Korea JoongAng Daily, Recapturing Seoul for the final time', url: 'https://www.koreajoongangdaily.com/lifestyle/stalemate-at-the-38th-parallelrecapturing-seoul-for-the-final-time/10071772' }
    },
    {
      index: 11,
      quote: '일진일퇴의 격전때문에 백마고지 능선에 걸친<br>시체가 마치 빨래를 널어놓은 것 같았다',
      who: '1952년 백마고지 전투에 참전한 국군 소대장',
      source: { title: '서울신문 2010. 4. 12., 27만발 포탄 비에 산등성이 하얗게 벗겨진 백마고지', url: 'https://m.seoul.co.kr/news/2010/04/12/20100412800058' }
    },
    {
      index: 12,
      quote: '정전이 의미하는 것은, 이제 나라가 완전한 폐허가 되어 잿더미 속에 놓였고, 여전히 분단된 땅이라는 것이었습니다.',
      original: 'What the armistice meant was that the country now lay in utter ruins, under ash, a land still divided.',
      translated: true,
      who: '당시 21세 국군 전방 지휘관',
      source: { title: 'National Security Archive, CNN Cold War 인터뷰 녹취', url: 'https://nsarchive2.gwu.edu/coldwar/interviews/episode-5/hong3.html' }
    }
  ]
};

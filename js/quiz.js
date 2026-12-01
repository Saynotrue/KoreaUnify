/*
 * 마무리 퀴즈 (전쟁 기록 페이지 맨 아래)
 * --------------------------------------------------------------
 * 문제는 모두 이 사이트 본문(data.js, families.js)에 실린 내용에서만 냈습니다.
 * step: 해설의 '이 장면 다시 보기'가 이동할 카드 번호(0부터). 없으면 버튼 없음.
 * link: 다른 페이지로 가는 해설 링크.
 */
(() => {
  'use strict';
  const QUIZ = [
    { q: '전쟁 동안 서울의 주인은 몇 번 바뀌었을까요?',
      options: ['2번', '3번', '4번', '5번'], answer: 2,
      explain: '1950년 6월 28일 함락 → 9월 28일 수복 → 1951년 1월 4일 다시 함락(1·4 후퇴) → 3월 15일 재수복. 모두 네 번입니다.',
      step: 9 },
    { q: '1953년 정전협정에 서명하지 않은 쪽은 어디일까요?',
      options: ['유엔군 사령관', '북한군 최고사령관', '중국인민지원군 사령원', '대한민국'], answer: 3,
      explain: '정전협정에는 유엔군 사령관, 북한군 최고사령관, 중국인민지원군 사령원이 서명했고 대한민국은 서명하지 않았습니다.',
      step: 12 },
    { q: '흥남 철수 때 화물선 메러디스 빅토리호 한 척에 탄 피란민은 몇 명쯤일까요?',
      options: ['약 1,400명', '약 4,000명', '약 1만 4천 명', '약 10만 명'], answer: 2,
      explain: '메러디스 빅토리호 한 척에만 1만 4천여 명이 탔습니다. 약 10만 명은 흥남 철수 전체 때 배에 오른 피란민 수입니다.',
      step: 8 },
    { q: '10월 1일 ‘국군의 날’은 어떤 일에서 비롯되었을까요?',
      options: ['서울을 되찾은 날', '국군이 처음으로 38선을 넘은 날', '인천상륙작전을 시작한 날', '평양을 점령한 날'], answer: 1,
      explain: '1950년 10월 1일 국군이 동해안에서 처음으로 38선을 넘었고, 이날이 지금의 국군의 날이 되었습니다.',
      step: 5 },
    { q: '정부에 이산가족 상봉을 신청한 사람 가운데 이미 세상을 떠난 사람은 얼마나 될까요?',
      options: ['약 4분의 1', '약 절반', '약 4분의 3', '거의 모두'], answer: 2,
      explain: '2026년 10월 말 기준 신청자 135,295명 가운데 102,266명(약 75.6%)이 세상을 떠났습니다. 정부 차원의 상봉은 2018년 이후 멈춰 있습니다.',
      link: { href: 'families.html#fam-map', label: '이산가족 이야기 보기' } }
  ];

  const root = document.getElementById('quiz-body');
  if (!root) return;
  let idx = 0, score = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function render() {
    if (idx >= QUIZ.length) return renderResult();
    const item = QUIZ[idx];
    root.innerHTML = `
      <div class="quiz-card" role="group" aria-labelledby="quiz-q">
        <p class="quiz-progress"><span>${idx + 1}</span> / ${QUIZ.length}
          <i class="quiz-bar"><b style="width:${(idx / QUIZ.length) * 100}%"></b></i></p>
        <h3 id="quiz-q" class="quiz-q">${item.q}</h3>
        <div class="quiz-options">
          ${item.options.map((o, k) => `<button type="button" class="quiz-opt" data-k="${k}"><span class="mark">${'ABCD'[k]}</span>${o}</button>`).join('')}
        </div>
        <div class="quiz-feedback" aria-live="polite" hidden></div>
      </div>`;
    root.querySelectorAll('.quiz-opt').forEach(b => b.addEventListener('click', () => choose(+b.dataset.k)));
  }

  function choose(k) {
    const item = QUIZ[idx];
    const right = k === item.answer;
    if (right) score++;
    root.querySelectorAll('.quiz-opt').forEach(b => {
      const kk = +b.dataset.k;
      b.disabled = true;
      b.classList.toggle('is-answer', kk === item.answer);
      b.classList.toggle('is-wrong', kk === k && !right);
    });
    const fb = root.querySelector('.quiz-feedback');
    fb.hidden = false;
    fb.innerHTML = `
      <p class="quiz-verdict ${right ? 'ok' : 'no'}">${right ? '정답입니다' : '아쉬워요'}</p>
      <p class="quiz-explain">${item.explain}</p>
      <div class="quiz-actions">
        ${item.step != null ? `<button type="button" class="quiz-link" data-step="${item.step}">이 장면 다시 보기</button>` : ''}
        ${item.link ? `<a class="quiz-link" href="${item.link.href}">${item.link.label}</a>` : ''}
        <button type="button" class="quiz-next">${idx === QUIZ.length - 1 ? '결과 보기' : '다음 문제'} →</button>
      </div>`;
    fb.querySelector('.quiz-next').addEventListener('click', () => { idx++; render(); root.querySelector('button').focus({ preventScroll: true }); });
    const back = fb.querySelector('[data-step]');
    if (back) back.addEventListener('click', () => {
      // 타임라인의 같은 단계 점을 눌러 기존 스크롤 이동 로직을 그대로 사용
      const dot = document.querySelector(`.tl-dot[data-index="${back.dataset.step}"]`);
      if (dot) dot.click();
    });
  }

  function renderResult() {
    const msg = score === QUIZ.length ? '모두 맞혔어요!'
      : score >= QUIZ.length - 2 ? '거의 다 맞혔어요.'
      : '본문을 한 번 더 읽어 보면 좋겠어요.';
    root.innerHTML = `
      <div class="quiz-card quiz-result">
        <p class="quiz-score"><strong>${score}</strong> / ${QUIZ.length}</p>
        <p class="quiz-msg">${msg}</p>
        <div class="quiz-actions">
          <button type="button" class="quiz-next quiz-retry">다시 풀기</button>
          <a class="quiz-link" href="families.html">이산가족 이야기 보기 →</a>
        </div>
      </div>`;
    root.querySelector('.quiz-retry').addEventListener('click', () => { idx = 0; score = 0; render(); });
  }

  render();
})();

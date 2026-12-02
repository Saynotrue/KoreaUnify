/*
 * 첫 화면 제목 애니메이션
 * - 위(북) '6·25 전쟁' : 붓으로 획을 하나씩 긋듯이 써 내려가는 효과 (획 순서대로 붓이 지나간 자리만 글자가 드러남)
 * - 아래(남) '1,129일의 기록' : 한글 자판으로 치는 것처럼 타이핑 (ㄱ → 기 → 길 → 기로 → 기록, 깜빡이는 커서)
 * 동작 줄이기 설정이면 애니메이션 없이 바로 보여 줌. 스크립트가 실패해도 글자는 그대로 보임
 */
(() => {
  'use strict';
  const north = document.querySelector('.hero .h1-north');
  const south = document.querySelector('.hero .h1-south');
  if (!north || !south) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const BRUSH_START = 350;   // 붓글씨 시작 (ms)
  const KEY_STEP = 95;       // 타이핑 한 타 간격

  // ---- 붓글씨: 획마다 붓이 지나가는 길을 그리고, 그 선을 글자 모양으로 잘라 보여 줌 ----
  // (데이터: js/hero-brush-data.js. 데이터가 없으면 글꼴 글자 그대로 둠)
  const northText = north.textContent;
  const B = window.HERO_BRUSH;
  let brushEnd = BRUSH_START;
  const brushAnims = [];
  if (B) {
    const NS = 'http://www.w3.org/2000/svg';
    const TRACK = -60;        // 글꼴 CSS의 자간(-.06em)과 맞춤
    const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
    let x = 0;
    const svg = el('svg', { class: 'brush-svg', 'aria-hidden': 'true' });
    const defs = el('defs', {});
    svg.append(defs);
    // 붓이 지나가는 앞머리를 살짝 번지게 (글자 바깥 윤곽은 잘라 내므로 선명하게 유지)
    // (영역을 글자 좌표로 넉넉히 잡음: 획 크기 기준이면 수평·수직 직선 획은 높이·너비가 0이라 거의 다 잘려 버림)
    const soft = el('filter', { id: 'brush-soft', filterUnits: 'userSpaceOnUse', x: -300, y: -300, width: 1600, height: 1600 });
    soft.append(el('feGaussianBlur', { stdDeviation: 7 }));
    defs.append(soft);
    let t = BRUSH_START;
    B.glyphs.forEach((g, gi) => {
      if (g.d) {
        const id = 'brush-clip-' + gi;
        const cp = el('clipPath', { id });
        cp.append(el('path', { d: g.d }));
        defs.append(cp);
        const grp = el('g', { transform: `translate(${x} 0)` });
        const ink = el('g', { 'clip-path': `url(#${id})` });
        grp.append(ink);
        // 붓 길을 다 지나도 미처 덮지 못한 가장자리는 마지막에 글자 전체를 살짝 채워 마무리
        const fill = el('path', { d: g.d, class: 'brush-fill' });
        grp.append(fill);
        g.strokes.forEach(([d, w]) => {
          const p = el('path', { d, class: 'brush-stroke', 'stroke-width': w, pathLength: 1, filter: 'url(#brush-soft)' });
          ink.append(p);
          brushAnims.push({ p, d, at: 0 });
        });
        brushAnims.push({ fill, glyph: gi });
        svg.append(grp);
      }
      x += g.adv + TRACK;
    });
    const width = x - TRACK;
    svg.setAttribute('viewBox', `0 0 ${width} ${B.em}`);
    svg.style.width = `${width / B.em}em`;
    // 화면 읽기용 글자는 남기고, 보이는 것은 SVG로
    north.textContent = '';
    const sr = document.createElement('span');
    sr.className = 'visually-hidden';
    sr.textContent = northText;
    north.append(svg, sr);

    // 획 길이에 맞춰 시간 배분 (긴 획은 오래, 획 사이·글자 사이에 붓을 떼는 짧은 멈춤)
    const measure = el('path', {});
    svg.append(measure);
    brushAnims.forEach(a => {
      if (a.p) {
        measure.setAttribute('d', a.d);
        const len = measure.getTotalLength();
        a.at = t;
        a.dur = Math.max(170, 65 + len / 10);   // 숫자를 키우면 빨라짐 (짧은 획도 최소 0.17초는 보이게)
        t += a.dur + 30;           // 획 사이 붓을 떼는 멈춤
      } else {
        a.at = t - 60;
        t += 60;                   // 글자 사이 멈춤
      }
    });
    measure.remove();
    brushEnd = t;
  }
  const typeStart = brushEnd + 150;
  // 소개 문장과 스크롤 안내는 타이핑이 시작된 뒤에 떠오르게
  const lead = south.parentElement.querySelector('.lead');
  const cue = south.parentElement.querySelector('.scroll-cue');
  if (lead) lead.style.animationDelay = `${typeStart + 900}ms`;
  if (cue) cue.style.animationDelay = `${typeStart + 1500}ms`;

  // ---- 타이핑: 두벌식 자판으로 친다고 보고 화면에 보이는 글자를 한 타씩 만듦 ----
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
  const JONG = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
  const SPLIT_JUNG = { 'ㅘ': 'ㅗㅏ', 'ㅙ': 'ㅗㅐ', 'ㅚ': 'ㅗㅣ', 'ㅝ': 'ㅜㅓ', 'ㅞ': 'ㅜㅔ', 'ㅟ': 'ㅜㅣ', 'ㅢ': 'ㅡㅣ' };
  const JOIN_JUNG = Object.fromEntries(Object.entries(SPLIT_JUNG).map(([k, v]) => [v, k]));
  const isCons = k => CHO.includes(k);
  const isVowel = k => JUNG.includes(k);
  const syl = (c, j, t = '') => String.fromCharCode(0xAC00 + (CHO.indexOf(c) * 21 + JUNG.indexOf(j)) * 28 + (t ? JONG.indexOf(t) : 0));

  // 목표 글자 → 누르는 키 순서
  const keys = [];
  for (const ch of south.textContent) {
    const code = ch.charCodeAt(0) - 0xAC00;
    if (code < 0 || code > 11171) { keys.push(ch); continue; }
    const t = code % 28, j = ((code - t) / 28) % 21, c = Math.floor(code / 28 / 21);
    keys.push(CHO[c], ...(SPLIT_JUNG[JUNG[j]] || JUNG[j]));
    if (t) keys.push(JONG[t]);
  }
  // 키를 하나씩 넣으며 화면에 보일 글자 만들기 (받침이 다음 글자 첫소리로 넘어가는 것까지)
  const frames = [];
  let done = '', cur = null;
  const render = () => !cur ? '' : !cur.j ? (cur.c || '') : !cur.c ? cur.j : syl(cur.c, cur.j, cur.t);
  for (const k of keys) {
    if (isCons(k)) {
      if (cur && cur.c && cur.j && !cur.t && JONG.includes(k)) cur.t = k;
      else { done += render(); cur = { c: k }; }
    } else if (isVowel(k)) {
      if (cur && cur.c && !cur.j) cur.j = k;
      else if (cur && cur.j && !cur.t && JOIN_JUNG[cur.j + k]) cur.j = JOIN_JUNG[cur.j + k];
      else if (cur && cur.t) { done += syl(cur.c, cur.j); cur = { c: cur.t, j: k }; }
      else { done += render(); cur = { j: k }; }
    } else { done += render() + k; cur = null; }
    frames.push(done + render());
  }

  // 자리 잡기: 최종 글자를 투명하게 깔아 두고 그 위에 치는 글자를 왼쪽부터 채움 (가운데 정렬이 흔들리지 않게)
  const finalText = south.textContent;
  south.textContent = '';
  const box = document.createElement('span');
  box.className = 'type-box';
  box.innerHTML = '<span class="type-ghost"></span><span class="type-live"></span>';
  box.firstChild.textContent = finalText;
  const live = box.lastChild;
  const caret = document.createElement('i');
  caret.className = 'type-caret';
  south.append(box);
  live.append(caret);
  south.classList.add('is-typing');

  const typeTo = text => { live.textContent = text; live.append(caret); };

  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    north.classList.add('is-brushing');
    // 다 쓰고 나면 SVG를 원래 글자(KP 붓글 글꼴)로 바꿔서 드래그·복사가 되게 함 (모양은 같아서 바뀌는 티가 안 남)
    if (B) setTimeout(() => { north.textContent = northText; }, brushEnd + 560);
    // 38도선: 붓글씨 시작과 함께 긋기 시작해서, 타이핑이 끝나는 순간 오른쪽 끝에 닿도록
    const typeEnd = typeStart + 120 + (frames.length - 1) * KEY_STEP;
    const line = document.querySelector('.hero-line line');
    const lineLabel = document.querySelector('.hero-line-label');
    if (line && line.animate) {
      line.style.animation = 'none';
      line.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        { duration: typeEnd - BRUSH_START, delay: BRUSH_START, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'both' });
    }
    if (lineLabel && lineLabel.animate) {
      lineLabel.style.animation = 'none';
      lineLabel.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
        { duration: 700, delay: typeEnd, easing: 'ease-out', fill: 'both' });
    }
    brushAnims.forEach(a => {
      if (a.p) {
        // 획이 시작되기 전에는 숨겨 둠 (둥근 붓끝 때문에 출발점에 점이 미리 찍혀 보이던 문제)
        a.p.animate([{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }],
          { duration: a.dur, delay: a.at, easing: 'cubic-bezier(.37,0,.25,1)', fill: 'forwards' });
      } else {
        a.fill.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: a.at, easing: 'ease-out', fill: 'both' });
      }
    });
    setTimeout(() => {
      south.classList.add('type-on');
      frames.forEach((f, i) => {
        // 사람이 치는 것처럼 간격을 조금씩 다르게
        const jitter = (i * 37) % 40 - 20;
        setTimeout(() => typeTo(f), i * KEY_STEP + jitter + 120);
      });
      setTimeout(() => south.classList.add('type-done'), frames.length * KEY_STEP + 1400);
    }, typeStart);
  };
  // 글꼴이 다 받아진 뒤 시작 (늦어도 1.2초 뒤에는 시작)
  if (document.fonts && document.fonts.load) {
    Promise.all([
      document.fonts.load("1em 'Seoul Namsan'", finalText)
    ]).then(start, start);
  }
  setTimeout(start, 1200);
})();

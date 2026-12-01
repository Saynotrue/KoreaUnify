/*
 * 정전 이후 연표 페이지: armistice-data.js(ARMISTICE) 데이터로 화면을 그림
 * 1) 한눈에 보는 띠 (1953~지금, 사건마다 점 — 누르면 해당 사건으로 이동)
 * 2) 세로 연표 (스크롤하면 가운데 선이 차오르고 사건 카드가 떠오름, 종류별 거르기)
 * 3) 해마다 상봉 인원 막대그래프 (대면 + 화상)
 */
(() => {
  'use strict';
  const D = window.ARMISTICE;
  if (!D) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TYPES = {
    agreement: '합의',
    exchange: '교류',
    reunion: '상봉',
    conflict: '충돌'
  };
  const START = 1953;
  const END = Number((D.asOf || '2026').slice(0, 4));
  const fmt = n => n.toLocaleString('ko-KR');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const yearOf = e => Number(e.date.slice(0, 4));
  const dateLabel = d => {
    const [y, m, day] = d.split('-').map(Number);
    return `${y}. ${m ? m + '.' : ''}${day ? ' ' + day + '.' : ''}`;
  };
  // 문장마다 줄을 바꾸고, '자주·평화'처럼 가운뎃점으로 이은 말은 중간에서 꺾이지 않게 함
  // 데이터 글에 직접 넣은 <br>이나 \n도 줄바꿈으로 살림 (다른 태그는 글자 그대로 보이게 막음)
  const prose = t => esc(t)
    .replace(/&lt;br\s*\/?&gt;|\n/gi, '<br>')
    .replace(/·/g, '·\u2060')
    .replace(/\.\s+(?=\S)/g, '.<br>');
  const events = D.events.slice().sort((a, b) => a.date.localeCompare(b.date));

  // ---- 제목의 '정전 N년' ----
  const yearsEl = document.getElementById('ar-years');
  if (yearsEl) yearsEl.textContent = END - START;

  // ---- 1) 한눈에 보는 띠 ----
  const ov = document.getElementById('ar-overview');
  if (ov) {
    const pos = e => {
      const [y, m = 6] = e.date.split('-').map(Number);
      return ((y + (m - 1) / 12 - START) / (END + 1 - START)) * 100;
    };
    const ticks = [];
    for (let y = 1960; y <= END; y += 10) ticks.push(y);
    ov.innerHTML = `
      <div class="ov-track">
        ${ticks.map(y => `<span class="ov-tick" style="left:${((y - START) / (END + 1 - START)) * 100}%">${y}</span>`).join('')}
        ${events.map((e, i) => `<a class="ov-dot t-${e.type}" href="#ev-${i}" style="left:${pos(e)}%; --i:${i}"
            title="${esc(dateLabel(e.date) + ' ' + e.title)}"><span class="visually-hidden">${esc(dateLabel(e.date) + ' ' + e.title)}</span></a>`).join('')}
      </div>
      <ul class="ov-legend">${Object.entries(TYPES).map(([k, v]) => `<li><i class="t-${k}"></i>${v}</li>`).join('')}</ul>`;
  }

  // ---- 2) 거르기 버튼 ----
  const filter = document.getElementById('ar-filter');
  const list = document.getElementById('ar-list');
  if (filter) {
    filter.innerHTML = [['all', '전체'], ...Object.entries(TYPES)].map(([k, v]) =>
      `<button type="button" data-type="${k}" class="t-${k}" aria-pressed="${k === 'all'}">${k !== 'all' ? '<i></i>' : ''}${v}</button>`).join('');
    filter.addEventListener('click', ev => {
      const btn = ev.target.closest('button');
      if (!btn) return;
      const type = btn.dataset.type;
      filter.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      list.querySelectorAll('.ar-event').forEach(li => {
        li.classList.toggle('is-dim', type !== 'all' && li.dataset.type !== type);
      });
    });
  }

  // ---- 2) 세로 연표 ----
  if (list) {
    let lastDecade = null;
    list.innerHTML = '<li class="ar-spine" aria-hidden="true"><i></i></li>' + events.map((e, i) => {
      const decade = Math.floor(yearOf(e) / 10) * 10;
      const mark = decade !== lastDecade ? `<li class="ar-decade" aria-hidden="true"><span>${decade}년대</span></li>` : '';
      lastDecade = decade;
      const r = e.reunion;
      return `${mark}
        <li class="ar-event t-${e.type} ${i % 2 ? 'side-r' : 'side-l'}" id="ev-${i}" data-type="${e.type}">
          <span class="ar-dot" aria-hidden="true"></span>
          <article class="ar-card">
            <p class="ar-meta"><time datetime="${e.date}">${dateLabel(e.date)}</time><span class="ar-tag">${TYPES[e.type] || ''}</span></p>
            <h3>${esc(e.title)}</h3>
            <p>${prose(e.summary)}</p>
            ${r ? `<p class="ar-reunion-badge"><strong>${esc(r.label)}</strong>${r.families ? `<span>${esc(r.families)}</span>` : ''}</p>` : ''}
            ${e.source ? `<p class="ar-src">출처: <a href="${esc(e.source.url)}" target="_blank" rel="noopener">${esc(e.source.label)}</a></p>` : ''}
          </article>
        </li>`;
    }).join('');

    // 카드 떠오르기 (화면에서 벗어나면 초기화해서 다시 볼 때도 재생)
    const cards = list.querySelectorAll('.ar-event, .ar-decade');
    if (reduceMotion) cards.forEach(el => el.classList.add('is-in'));
    else {
      const io = new IntersectionObserver(entries => entries.forEach(en => {
        en.target.classList.toggle('is-in', en.isIntersecting);
      }), { rootMargin: '0px 0px -12% 0px' });
      cards.forEach(el => io.observe(el));
    }

    // 가운데 선이 스크롤만큼 차오름
    const fill = list.querySelector('.ar-spine i');
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      fill.style.transform = `scaleY(${p})`;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
  }

  // 띠의 점을 누르면 그 사건으로 부드럽게 이동하고 잠깐 강조
  document.addEventListener('click', ev => {
    const a = ev.target.closest('.ov-dot');
    if (!a) return;
    ev.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    target.classList.remove('is-dim');
    const top = target.getBoundingClientRect().top + scrollY - innerHeight * 0.3;
    scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    target.classList.remove('is-flash'); void target.offsetWidth; target.classList.add('is-flash');
  });

  // ---- 3) 해마다 상봉 규모 (대면 + 화상 인원, 쌓은 막대) ----
  const chart = document.getElementById('ar-chart');
  const Y = D.yearly || [];
  if (chart && Y.length) {
    const byYear = {};
    Y.forEach(x => { byYear[x.year] = x; });
    const first = Y[0].year;
    const lastYear = Y[Y.length - 1].year;
    const total = x => (x.face ? x.face.people : 0) + (x.video ? x.video.people : 0);
    const max = Math.max(...Y.map(total));
    const years = [];
    for (let y = first; y <= END; y++) years.push(y);
    const tip = (y, x) => [
      x.face ? `대면 ${fmt(x.face.families)}가족 ${fmt(x.face.people)}명` : '',
      x.video ? `화상 ${fmt(x.video.families)}가족 ${fmt(x.video.people)}명` : ''
    ].filter(Boolean).join(' · ');
    chart.innerHTML = `
      <div class="rc-head">
        <p class="rc-axis">해마다 상봉한 사람 수 (명)</p>
        <ul class="rc-legend"><li><i class="face"></i>대면 상봉</li><li><i class="video"></i>화상 상봉</li></ul>
      </div>
      <div class="rc-bars" role="img" aria-label="연도별 상봉 인원. ${Y.map(x => `${x.year}년 ${fmt(total(x))}명`).join(', ')}. ${lastYear}년 이후 대면 상봉 없음">
        ${years.map(y => {
          const x = byYear[y];
          const t = x ? total(x) : 0;
          const vh = x && x.video ? (x.video.people / t) * 100 : 0;
          return `<div class="rc-col${x ? '' : ' empty'}" style="--h:${(t / max) * 100}%">
            ${x ? `<span class="rc-val">${fmt(t)}</span>` : ''}
            <i>${vh ? `<b style="height:${vh}%"></b>` : ''}</i>
            ${(y % 5 === 0 || y === first) ? `<span class="rc-year">${y}</span>` : ''}
            ${x ? `<span class="rc-tip">${y}년 · ${tip(y, x)}</span>` : ''}
          </div>`;
        }).join('')}
        <div class="rc-gap" style="--from:${((lastYear + 1 - first) / years.length) * 100}%">
          <span>${END - lastYear}년째<br>대면 상봉 없음</span>
        </div>
      </div>
      <p class="rc-note">${prose(D.reunionNote || '')}</p>`;
    const io = new IntersectionObserver(en => en.forEach(x => chart.classList.toggle('is-in', x.isIntersecting)), { threshold: 0.3 });
    reduceMotion ? chart.classList.add('is-in') : io.observe(chart);
  }
  const src = document.getElementById('ar-source');
  if (src && D.sources) src.innerHTML = '출처: ' + D.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(' · ');
})();

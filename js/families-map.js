/* 이산가족 페이지 위쪽: 큰 지도 + 점을 누르면 지도 위에 이야기 카드 (family-cases.js 데이터) */
(() => {
  'use strict';
  const CASES = (window.WAR_FAMILY_CASES && window.WAR_FAMILY_CASES.cases) || [];
  const WORLD_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json';
  const mobileMQ = window.matchMedia('(max-width: 860px)');
  const svg = d3.select('#cases-map');
  const panel = document.getElementById('case-panel');
  const hint = document.getElementById('cases-hint');
  const statusEl = document.getElementById('cases-status');
  let world, markers, current = -1;

  d3.json(WORLD_URL).then(w => { world = w; draw(); mobileMQ.addEventListener('change', draw); })
    .catch(err => {
      console.error(err);
      statusEl.textContent = '지도를 불러오지 못했습니다. 인터넷 연결을 확인한 뒤 새로고침해 주세요.';
      statusEl.hidden = false;
    });

  function draw() {
    // 데스크톱: 가로로 넓은 지도, 한반도는 왼쪽에 두고 오른쪽 바다에 이야기 카드가 뜸
    // 모바일: 세로 지도, 카드는 지도 아래
    const mobile = mobileMQ.matches;
    // 모바일 지도는 세로를 조금 줄여서, 아래에서 올라오는 사연 시트와 함께 한 화면에 들어오게 함
    const W = mobile ? 600 : 1100, H = mobile ? 690 : 760;
    const box = mobile ? [[60, 14], [W - 60, H - 14]] : [[40, 30], [600, H - 30]];
    svg.selectAll('*').remove();
    svg.attr('viewBox', `0 0 ${W} ${H}`);

    const objs = world.objects.countries;
    const isKorea = g => g.id === '410' || g.id === '408';
    const korea = topojson.merge(world, objs.geometries.filter(isKorea));
    const north = topojson.feature(world, objs.geometries.find(g => g.id === '408'));
    const south = topojson.feature(world, objs.geometries.find(g => g.id === '410'));
    const neighbors = topojson.feature(world, {
      type: 'GeometryCollection',
      geometries: objs.geometries.filter(g => ['156', '643', '392'].includes(g.id))
    });
    const mdl = topojson.mesh(world, objs, (a, b) => a !== b && isKorea(a) && isKorea(b));

    const projection = d3.geoMercator().fitExtent(box, korea);
    const path = d3.geoPath(projection);

    svg.append('rect').attr('class', 'sea').attr('width', W).attr('height', H);
    svg.append('path').attr('class', 'neighbors').attr('d', path(neighbors));
    svg.append('path').attr('class', 'cases-north').attr('d', path(north));
    svg.append('path').attr('class', 'cases-south').attr('d', path(south));
    svg.append('path').attr('class', 'coast').attr('d', path(korea));
    svg.append('path').attr('class', 'mdl').attr('d', path(mdl));

    markers = svg.append('g').attr('class', 'case-markers')
      .selectAll('g').data(CASES).join('g')
      .attr('class', d => `case-marker ${d.side}`)
      .each(d => { [d._x, d._y] = projection(d.lonlat); })
      .attr('transform', d => `translate(${d._x},${d._y})`)
      .attr('tabindex', 0)
      .attr('role', 'button')
      .attr('aria-label', d => `${d.place}: ${d.title}`)
      .on('keydown', (e, d) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(CASES.indexOf(d)); }
      });
    const L = d => Object.assign({ anchor: 'start', x: 12, y: 5 }, d.label);
    // 위치는 바깥 g(transform 속성), 등장 애니메이션은 안쪽 .pin(CSS)에서 — 서로 덮어쓰지 않도록 분리
    const pins = markers.append('g').attr('class', 'pin').style('--i', (d, k) => k);
    // 점이 몰린 곳(서울·인천·강화 등)은 지명을 바다 쪽으로 빼고 가는 선으로 이음
    pins.filter(d => L(d).line).append('line').attr('class', 'leader')
      .attr('x1', 0).attr('y1', 0)
      .attr('x2', d => L(d).x + 4).attr('y2', d => L(d).y - 5);
    pins.append('circle').attr('class', 'hit').attr('r', 11);        // 누르기 쉽게 넓은 투명 영역
    pins.append('circle').attr('class', 'ring').attr('r', 12);
    pins.append('circle').attr('class', 'dot').attr('r', 6);
    pins.append('text')
      .attr('x', d => L(d).x)
      .attr('y', d => L(d).y)
      .attr('text-anchor', d => L(d).anchor)
      .text(d => d.place);
    if (current >= 0) markers.classed('active', (d, k) => k === current);

    // 누르기: 지명 글자·연결선을 누르면 그 지역, 그 밖에는 누른 곳에서 가장 가까운 점(손가락 반경 안)을 고름.
    // 점들이 몰린 곳(서울·여의도·인천 등)에서 겹친 원 때문에 엉뚱한 지역이 열리던 문제를 막음
    svg.on('click', e => {
      const label = e.target.closest && e.target.closest('.case-marker text, .case-marker .leader');
      if (label) { select(CASES.indexOf(d3.select(label.closest('.case-marker')).datum())); return; }
      const [px, py] = d3.pointer(e, svg.node());
      const scale = svg.node().getBoundingClientRect().width / W;     // 화면 px ↔ 지도 좌표
      const reach = 24 / scale;                                       // 손가락 반경 약 24px
      let best = -1, bestD = Infinity;
      CASES.forEach((d, k) => { const dist = Math.hypot(d._x - px, d._y - py); if (dist < bestD) { bestD = dist; best = k; } });
      if (best >= 0 && bestD <= reach) select(best); else close();
    });
  }

  let switchToken = 0;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function caseHTML(c) {
    return `
      <div class="case-body">
        <p class="case-place"><span class="tag ${c.side}">${c.side === 'north' ? '북녘' : '남녘'}</span>${c.place}<span class="case-year">${c.year || ''}</span></p>
        <h2 class="case-title">${c.title}</h2>
        <p class="case-summary">${c.summary}</p>
        ${c.quote ? `<blockquote class="case-quote">${c.quote}</blockquote>` : ''}
        <p class="case-who">${c.who || ''}</p>
        ${c.source && c.source.url ? `<p class="case-src">출처: <a href="${c.source.url}" target="_blank" rel="noopener">${c.source.title}</a></p>` : ''}
        ${photoHTML(c.photo)}
      </div>`;
  }

  function select(i) {
    if (i < 0 || i >= CASES.length || i === current && !panel.hidden) return;
    current = i;
    const c = CASES[i];
    if (markers) markers.classed('active', (d, k) => k === i);
    hint.hidden = true;

    const render = () => {
      panel.innerHTML = `<button type="button" class="case-close" aria-label="닫기">×</button>${caseHTML(c)}`;
      panel.querySelector('.case-close').addEventListener('click', close);
      panel.scrollTop = 0;
    };

    // 모바일: 지도를 메뉴바 바로 아래에 붙여서, 시트가 올라와도 지도 전체가 보이도록
    if (mobileMQ.matches) {
      const stage = document.querySelector('.cases-stage');
      const navH = document.querySelector('.site-nav').offsetHeight;
      const top = window.scrollY + stage.getBoundingClientRect().top - navH - 6;
      if (Math.abs(window.scrollY - top) > 4) window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    }

    if (panel.hidden) {
      // 처음 열 때: 상자가 떠오르고 내용이 차례로 나타남
      panel.hidden = false;
      render();
    } else {
      // 다른 지역으로 바꿀 때: 지금 사연은 왼쪽으로 밀리며 사라지고, 새 사연이 차례로 떠오름
      const token = ++switchToken;
      const old = panel.querySelector('.case-body');
      if (!old || reduceMotion) { render(); }
      else {
        old.animate(
          [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(-18px)' }],
          { duration: 180, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }
        ).finished.then(() => { if (token === switchToken) render(); });
      }
    }
  }

  // 사진: 출처 기사에 실린 사진
  function photoHTML(ph) {
    if (!ph || !ph.src) return '';
    // 사진 출처는 따로 표시하지 않음 (카드의 '출처' 기사 링크에 같은 사진이 실려 있음)
    return `
      <figure class="case-photo">
        <img src="${ph.src}" alt="${ph.caption || ''}" loading="lazy" onerror="this.closest('figure').remove()">
        ${ph.caption ? `<figcaption>${ph.caption}</figcaption>` : ''}
      </figure>`;
  }

  function close() {
    current = -1;
    panel.hidden = true;
    hint.hidden = false;
    if (markers) markers.classed('active', false);
  }

  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) close(); });
  // 모바일에서는 사연 카드가 화면 아래에서 올라오는 시트라서, 지도 구역을 벗어나면 닫음
  new IntersectionObserver(entries => {
    entries.forEach(en => { if (!en.isIntersecting && mobileMQ.matches && !panel.hidden) close(); });
  }, { threshold: 0.15 }).observe(document.getElementById('fam-map'));
})();

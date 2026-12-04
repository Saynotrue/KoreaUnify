(() => {
  'use strict';

  const STAGES = window.WAR_STAGES;
  const CITIES = window.WAR_CITIES;
  const W = 600, H = 800;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = reduceMotion ? 0 : 1400;          // 전선 이동 시간(ms)
  const ease = d3.easeCubicInOut;
  const WORLD_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json';

  const svg = d3.select('#map');
  const statusEl = document.getElementById('map-status');
  const dateEl = document.getElementById('map-date');
  // 범례에 나중에 합류한 군대('·중국군', '·유엔군')는 따로 감싸 두고,
  // 참전 단계부터 보이게 + 그 단계에서만 색으로 강조함
  const legendEl = document.querySelector('.legend');
  const JOINS = [
    { key: 'cn', text: '·중국군', at: STAGES.findIndex(st => st.label === '중국군 참전') },
    { key: 'unj', text: '·유엔군', at: STAGES.findIndex(st => st.label === '서울 함락') }
  ];
  if (legendEl) legendEl.querySelectorAll('li').forEach(li => {
    const sw = li.querySelector('.sw');
    const j = JOINS.find(j => li.textContent.includes(j.text));
    if (!sw || !j) return;
    const label = document.createElement('span');   // 줄 안에서 글자가 한 덩어리로 붙어 있게 감쌈
    label.innerHTML = li.textContent.trim().replace(j.text, `<span class="join ${j.key}">${j.text}</span>`);
    li.replaceChildren(sw, label);
  });

  let projection, camera, cityNodes;
  const layers = {};
  let current = -1;
  let curFront = STAGES[0].front.map(p => p.slice());
  let curCam = { x: W / 2, y: H / 2, k: 1 };
  const smooth = d3.line().curve(d3.curveCatmullRom.alpha(0.5));

  buildSteps();
  buildTimeline();
  setupCounters();
  initMap().catch(err => {
    console.error(err);
    statusEl.textContent = '지도를 불러오지 못했습니다. 인터넷 연결을 확인한 뒤 새로고침해 주세요.';
    statusEl.hidden = false;
  });

  /* ---------------- 지도 ---------------- */
  async function initMap() {
    const world = await d3.json(WORLD_URL);
    const objs = world.objects.countries;
    const isKorea = g => g.id === '410' || g.id === '408';   // 410 = 남한, 408 = 북한
    const korea = topojson.merge(world, objs.geometries.filter(isKorea));
    const northKorea = topojson.feature(world, objs.geometries.find(g => g.id === '408'));
    const southKorea = topojson.feature(world, objs.geometries.find(g => g.id === '410'));
    const neighbors = topojson.feature(world, {
      type: 'GeometryCollection',
      geometries: objs.geometries.filter(g => ['156', '643', '392'].includes(g.id)) // 중국·러시아·일본
    });
    const mdl = topojson.mesh(world, objs, (a, b) => a !== b && isKorea(a) && isKorea(b));

    projection = d3.geoMercator().fitExtent([[36, 36], [W - 36, H - 36]], korea);
    const path = d3.geoPath(projection);

    const defs = svg.append('defs');
    defs.append('clipPath').attr('id', 'land-clip').append('path').attr('d', path(korea));
    defs.append('pattern')
      .attr('id', 'hatch').attr('width', 7).attr('height', 7)
      .attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)')
      .append('line').attr('class', 'hatch-line').attr('x1', 0).attr('y1', 0).attr('x2', 0).attr('y2', 7);
    defs.append('pattern')
      .attr('id', 'hatch-south').attr('width', 7).attr('height', 7)
      .attr('patternUnits', 'userSpaceOnUse').attr('patternTransform', 'rotate(45)')
      .append('line').attr('class', 'hatch-line-south').attr('x1', 0).attr('y1', 0).attr('x2', 0).attr('y2', 7);

    svg.append('rect').attr('class', 'sea').attr('width', W).attr('height', H);
    camera = svg.append('g').attr('class', 'camera');

    camera.append('path').attr('class', 'neighbors').attr('d', path(neighbors));
    camera.append('path').attr('class', 'land').attr('d', path(korea));

    const occ = camera.append('g').attr('clip-path', 'url(#land-clip)');
    layers.south = occ.append('path').attr('class', 'territory-south');
    layers.southHatch = occ.append('path').attr('class', 'territory-south-hatch');
    layers.exactSouth = occ.append('path').attr('class', 'territory-south').attr('d', path(southKorea)).style('opacity', 0);
    layers.terr = occ.append('path').attr('class', 'territory');
    layers.hatch = occ.append('path').attr('class', 'territory-hatch');
    layers.exact = occ.append('path').attr('class', 'territory').attr('d', path(northKorea)).style('opacity', 0);
    layers.front = occ.append('path').attr('class', 'front');

    camera.append('path').attr('class', 'coast').attr('d', path(korea));

    // 38도선 기준선
    const [x0, y38] = projection([122, 38]);
    const [x1] = projection([134, 38]);
    camera.append('line').attr('class', 'parallel').attr('x1', x0).attr('x2', x1).attr('y1', y38).attr('y2', y38);
    const lbl = projection([129.15, 38]);
    camera.append('text').attr('class', 'parallel-label').attr('x', lbl[0]).attr('y', lbl[1] - 6).text('38°N');

    layers.mdl = camera.append('path').attr('class', 'mdl').attr('d', path(mdl)).style('opacity', 0);
    layers.arrows = camera.append('g').attr('class', 'arrows');

    cityNodes = camera.append('g').attr('class', 'cities')
      .selectAll('g').data(CITIES).join('g')
      .attr('class', d => 'city' + (d.major ? ' major' : ''))
      .each(d => { d.p = projection(d.at); });
    cityNodes.append('circle').attr('class', 'pulse').attr('r', 5);
    cityNodes.append('circle').attr('class', 'dot').attr('r', 3.2);
    cityNodes.append('text')
      .attr('x', d => d.anchor === 'end' ? -7 : 7)
      .attr('y', d => d.dy ?? 4)
      .attr('text-anchor', d => d.anchor || 'start')
      .text(d => d.name);

    renderFront(curFront);
    renderCamera(curCam);
    goTo(0);
    setupObserver();
  }

  function renderFront(front) {
    const line = smooth(front.map(projection));
    const first = front[0], last = front[front.length - 1];
    const cap = [[134, last[1]], [134, 45], [122, 45], [122, first[1]]].map(projection);
    const d = line + cap.map(p => `L${p[0]},${p[1]}`).join('') + 'Z';
    layers.terr.attr('d', d);
    // 전선 아래쪽(남쪽) = 국군·유엔군 지역
    const capS = [[134, last[1]], [134, 30], [122, 30], [122, first[1]]].map(projection);
    const dS = line + capS.map(p => `L${p[0]},${p[1]}`).join('') + 'Z';
    layers.south.attr('d', dS);
    layers.southHatch.attr('d', dS);
    layers.hatch.attr('d', d);
    layers.front.attr('d', line);
  }

  function renderCamera(c) {
    camera.attr('transform', `translate(${W / 2},${H / 2}) scale(${c.k}) translate(${-c.x},${-c.y})`);
    // 지명은 확대해도 같은 크기로 보이도록 반대로 축소
    cityNodes.attr('transform', d => `translate(${d.p[0]},${d.p[1]}) scale(${1 / c.k})`);
  }

  function goTo(i) {
    if (i === current || !projection) return;
    current = i;
    const s = STAGES[i];

    updateDate(s);
    updateTimeline(i);
    // 범례: 중국군 참전 단계부터 '·중국군'을 붙이고 빨간 글씨로 강조
    JOINS.forEach(j => {
      legendEl?.classList.toggle('with-' + j.key, j.at >= 0 && i >= j.at);
      legendEl?.classList.toggle(j.key + '-new', i === j.at);   // 참전 단계에서만 강조
    });
    document.querySelectorAll('.step').forEach(el => el.classList.toggle('active', +el.dataset.index === i));

    // 1) 전선 변형
    const from = curFront.map(p => p.slice());
    const to = s.front;
    svg.transition('front').duration(T).ease(ease).tween('front', () => t => {
      curFront = from.map((p, j) => [p[0] + (to[j][0] - p[0]) * t, p[1] + (to[j][1] - p[1]) * t]);
      renderFront(curFront);
    });

    // 2) 카메라 이동(확대)
    let target = { x: W / 2, y: H / 2, k: 1 };
    if (s.focus) {
      const [fx, fy] = projection(s.focus.center);
      target = { x: fx, y: fy, k: s.focus.k };
    }
    const iz = d3.interpolate({ ...curCam }, target);
    svg.transition('camera').duration(T * 1.15).ease(ease).tween('camera', () => t => {
      curCam = iz(t);
      renderCamera(curCam);
    });

    // 3) 정전 단계: 실제 군사분계선 표시
    const arm = !!s.armistice;
    layers.exact.transition().duration(T).style('opacity', arm ? 1 : 0);
    layers.exactSouth.transition().duration(T).style('opacity', arm ? 1 : 0);
    layers.south.transition().duration(T).style('opacity', arm ? 0 : 1);
    layers.southHatch.transition().duration(T).style('opacity', arm ? 0.35 : 1);
    layers.terr.transition().duration(T).style('opacity', arm ? 0 : 1);
    layers.hatch.transition().duration(T).style('opacity', arm ? 0.35 : 1);
    layers.front.transition().duration(T).style('opacity', arm ? 0 : 1);
    layers.mdl.transition().delay(arm ? T * 0.5 : 0).duration(T).style('opacity', arm ? 1 : 0);

    // 4) 지명 강조
    const on = new Set(s.cities || []);
    cityNodes.classed('on', d => on.has(d.name));

    // 5) 화살표
    drawArrows(s.arrows || []);
  }

  function arrowGeom(a) {
    const [x1, y1] = projection(a.from);
    const [x2, y2] = projection(a.to);
    let cx, cy;
    if (a.via) {
      [cx, cy] = projection(a.via);
    } else {
      const bend = a.bend ?? 0.15;
      cx = (x1 + x2) / 2 - (y2 - y1) * bend;
      cy = (y1 + y2) / 2 + (x2 - x1) * bend;
    }
    const ang = Math.atan2(y2 - cy, x2 - cx);
    const bx = x2 - Math.cos(ang) * 8, by = y2 - Math.sin(ang) * 8; // 화살촉 아래로 선을 살짝 줄임
    return { d: `M${x1},${y1}Q${cx},${cy} ${bx},${by}`, end: [x2, y2], deg: ang * 180 / Math.PI };
  }

  function drawArrows(list) {
    layers.arrows.selectAll('g.arrow')
      .interrupt()
      .transition().duration(reduceMotion ? 0 : 450).style('opacity', 0).remove();

    list.forEach((a, j) => {
      const g = arrowGeom(a);
      const grp = layers.arrows.append('g').attr('class', `arrow ${a.side}`);
      const body = grp.append('path').attr('class', 'arrow-body').attr('d', g.d);
      const flow = grp.append('path').attr('class', 'arrow-flow').attr('d', g.d).style('opacity', 0);
      const headAt = s => `translate(${g.end[0]},${g.end[1]}) rotate(${g.deg}) scale(${s})`;
      const head = grp.append('path').attr('class', 'arrow-head')
        .attr('d', 'M0,0L-14,-8L-10,0L-14,8Z')
        .attr('transform', headAt(0.3)).style('opacity', 0);

      const L = body.node().getTotalLength();
      const delay = reduceMotion ? 0 : T * 0.45 + j * 260;
      const dur = reduceMotion ? 0 : 1100;

      body.attr('stroke-dasharray', `${L} ${L}`).attr('stroke-dashoffset', L)
        .transition().delay(delay).duration(dur).ease(d3.easeCubicOut)
        .attr('stroke-dashoffset', 0);
      head.transition().delay(delay + dur * 0.8).duration(reduceMotion ? 0 : 380).ease(d3.easeBackOut)
        .style('opacity', 1).attr('transform', headAt(1));
      flow.transition().delay(delay + dur).duration(reduceMotion ? 0 : 500).style('opacity', 1);
    });
  }

  function updateDate(s) {
    dateEl.innerHTML = `<span class="y">${s.year}</span><span class="md">${s.md}</span><span class="lbl">${s.label}</span>`;
    dateEl.classList.remove('anim');
    void dateEl.offsetWidth; // 애니메이션 재시작
    dateEl.classList.add('anim');
  }

  /* ---------------- 본문 카드 & 스크롤 ---------------- */
  function buildSteps() {
    document.getElementById('steps').innerHTML = STAGES.map((s, i) => `
      <article class="step" data-index="${i}">
        <div class="step-inner">
          <div class="card">
            <p class="kicker"><span class="num">${String(i + 1).padStart(2, '0')}</span>${s.date}</p>
            <h2>${s.title}</h2>
            ${s.body.map(p => `<p>${p}</p>`).join('')}
            ${witnessHTML(i)}
          </div>
          ${lossesHTML(i, s)}
        </div>
      </article>`).join('');
  }

  /* ---------------- 카드 안 증언 ---------------- */
  function witnessHTML(i) {
    const W = window.WAR_WITNESS;
    const w = W && W.stages && W.stages.find(x => x.index === i);
    if (!w || !w.quote) return '';
    const src = w.source && w.source.url
      ? `<span class="witness-src">출처: <a href="${w.source.url}" target="_blank" rel="noopener">${w.source.title}</a></span>` : '';
    const fig = `
      <figure class="witness">
        <blockquote>${w.quote.replace(/\n/g, '<br>')}</blockquote>
        <figcaption><span class="witness-who">— ${w.who}${w.translated ? ' (번역)' : ''}</span>${src}</figcaption>
      </figure>`;
    // 모바일: 카드가 지도 아래 남은 공간에 들어가도록 증언은 접어 두고 눌러서 펼침
    return window.matchMedia('(max-width: 860px)').matches
      ? `<details class="witness-more"><summary>그날의 증언 보기</summary>${fig}</details>`
      : fig;
  }

  /* ---------------- 카드 밑 누적 인명 피해 ---------------- */
  function lossesHTML(i, s) {
    // 주의: buildSteps()가 파일 위쪽에서 먼저 호출되므로, 바깥 const가 아니라 함수 안에 둔다
    const LOSS_ROWS = {
      north: [['nkArmy', '북한군'], ['cnArmy', '중국군'], ['suArmy', '소련군'], ['nkCivil', '민간인']],
      south: [['rokArmy', '국군'], ['unArmy', '유엔군'], ['skCivil', '민간인']]
    };
    const L = window.WAR_LOSSES;
    const d = L && L.stages && L.stages.find(x => x.index === i);
    if (!d) return '';
    const fmt = n => n.toLocaleString('ko-KR');
    const fmtDate = iso => { const [y, m, dd] = String(iso).split('-'); return dd ? `${y}. ${+m}. ${+dd}.` : m ? `${y}. ${+m}.` : y; };
    // 칸 값: 숫자(예전 형식) 또는 { value, asOf, metric, unitNote, approx } (새 형식)
    const cell = (key, f) => {
      const raw = d[key] && d[key][f];
      if (raw == null) return null;
      const c = typeof raw === 'number' ? { value: raw } : raw;
      if (c.value == null) return null;
      if (!c.metric && d.metric && d.metric[f]) c.metric = d.metric[f];
      return c;
    };
    // 자료가 있는 줄만 보여 줌. 한쪽이 통째로 비면 '—' 한 줄
    const side = (key, title) => {
      const rows = LOSS_ROWS[key].filter(([f]) => cell(key, f));
      return `
      <div class="loss-side ${key === 'north' ? 'nk' : 'un'}">
        <h3>${title}</h3>
        ${rows.length ? '' : '<p class="side-empty" title="이 시점까지의 누계를 밝힌 자료를 찾지 못했습니다">—</p>'}
        <dl>${rows.map(([f, label]) => {
          const c = cell(key, f);
          const name = (d.labels && d.labels[f]) || (c.unitNote === '미군만' ? '미군' : label);
          // 단계 날짜와 다른 시점의 누계면 기준일을 작게 붙임
          const when = c.asOf && c.asOf !== d.asOf ? `<em class="asof">${fmtDate(c.asOf)} 기준</em>` : '';
          return `<div><dt>${name}</dt><dd>${c.approx ? '약 ' : ''}${fmt(c.value)}<small>명${c.metric === 'deaths' ? ' (사망)' : ''}</small>${when}</dd></div>`;
        }).join('')}</dl>
      </div>`;
    };
    const any = ['north', 'south'].some(k => LOSS_ROWS[k].some(([f]) => cell(k, f)));
    const srcs = [...(d.sources || [])];
    const seen = new Set(srcs.map(x => x.url));
    ['north', 'south'].forEach(k => LOSS_ROWS[k].forEach(([f]) => {
      const c = cell(k, f);
      if (c && c.source && c.source.url && !seen.has(c.source.url)) { seen.add(c.source.url); srcs.push(c.source); }
    }));
    const notes = [d.note, ...['north', 'south'].flatMap(k => LOSS_ROWS[k].map(([f]) => { const c = cell(k, f); return c && c.note; }))].filter(Boolean);
    const src = srcs.map(x => `<a href="${x.url}" target="_blank" rel="noopener">${x.title}</a>`).join(' · ');
    return `
      <aside class="losses" aria-label="${s.date} 기준 누적 인명 피해">
        <p class="loss-head"><span>누적 인명 피해 · ${s.date} 기준</span>${d.approx ? '<em>추정치</em>' : ''}</p>
        ${any
          ? `<div class="loss-grid">${side('north', '북측')}${side('south', '남측')}</div>`
          : '<p class="loss-empty">개전 당일이라 아직 집계된 피해가 없습니다.</p>'}
        ${notes.length || src ? `
        <details class="loss-more"${window.matchMedia('(max-width: 860px)').matches ? '' : ' open'}>
          <summary>설명 · 출처</summary>
          ${notes.map(n => `<p class="loss-note">${n}</p>`).join('')}
          ${src ? `<p class="loss-src">출처: ${src}</p>` : ''}
        </details>` : ''}
      </aside>`;
  }


  let io;
  function setupObserver() {
    const mq = window.matchMedia('(max-width: 860px)');
    const make = () => {
      if (io) io.disconnect();
      // 화면에서 '기준선'을 지나는 카드가 현재 단계가 됨
      // 모바일은 지도가 위 60%를 가리므로, 아래쪽에 보이는 카드 자체를 기준으로 판단
      const margin = mq.matches ? '-74% 0px -25% 0px' : '-49% 0px -50% 0px';
      io = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) goTo(+e.target.closest('.step').dataset.index);
        });
      }, { rootMargin: margin });
      document.querySelectorAll(mq.matches ? '.step-inner' : '.step').forEach(el => io.observe(el));
    };
    mq.addEventListener('change', make);
    make();
  }

  /* ---------------- 하단 타임라인 ---------------- */
  function buildTimeline() {
    const nav = document.getElementById('timeline');
    const n = STAGES.length - 1;
    nav.innerHTML = `<div class="tl-track"><div class="tl-fill" id="tl-fill"></div></div>` +
      STAGES.map((s, i) => `
        <button type="button" class="tl-dot" data-index="${i}" style="left:${(i / n) * 100}%"
          aria-label="${s.date} ${s.label}"><span>${s.short}</span></button>`).join('');
    nav.addEventListener('click', e => {
      const b = e.target.closest('.tl-dot');
      if (!b) return;
      const step = document.querySelector(`.step[data-index="${b.dataset.index}"]`);
      const behavior = reduceMotion ? 'auto' : 'smooth';
      if (window.matchMedia('(max-width: 860px)').matches) {
        // 모바일: 지도가 화면 위쪽을 덮고 있으므로, 카드 윗변이 지도 바로 아래에 오도록
        const mapBottom = document.querySelector('.map-wrap').getBoundingClientRect().bottom; // 메뉴바 높이 포함
        const top = step.querySelector('.step-inner').getBoundingClientRect().top;
        window.scrollTo({ top: window.scrollY + top - mapBottom - 12, behavior });
      } else {
        step.scrollIntoView({ behavior, block: 'center' });
      }
    });
  }

  function updateTimeline(i) {
    document.getElementById('tl-fill').style.width = `${(i / (STAGES.length - 1)) * 100}%`;
    document.querySelectorAll('.tl-dot').forEach(b => {
      const k = +b.dataset.index;
      b.classList.toggle('done', k <= i);
      b.classList.toggle('active', k === i);
    });
  }

  /* ---------------- 마무리 숫자 카운트업 ---------------- */
  function setupCounters() {
    const els = document.querySelectorAll('[data-count], [data-count-since]');
    const fmt = n => Math.round(n).toLocaleString('ko-KR');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        obs.unobserve(e.target);
        const el = e.target;
        const target = el.dataset.countSince
          ? new Date().getFullYear() - Number(el.dataset.countSince)
          : Number(el.dataset.count);
        if (reduceMotion) { el.textContent = fmt(target); return; }
        const start = performance.now(), dur = 1800;
        const tick = now => {
          const t = Math.min(1, (now - start) / dur);
          el.textContent = fmt(target * d3.easeCubicOut(t));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    els.forEach(el => obs.observe(el));
  }
})();

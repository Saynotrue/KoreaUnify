/* 이산가족 페이지: families.js 데이터로 화면을 그리고 숫자를 카운트업 */
(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function buildFamilies() {
    const F = window.WAR_FAMILIES;
    const out = {
      numbers: document.getElementById('fam-numbers'),
      ages: document.getElementById('fam-ages'),
      reunions: document.getElementById('fam-reunions')
    };
    if (!F || !out.numbers) return;
    const fmt = n => n.toLocaleString('ko-KR');
    const a = F.applicants || {};
    let html = '';
    const flush = key => { if (out[key]) out[key].innerHTML = html; html = ''; };

    if (a.total != null && a.alive != null) {
      const dead = a.deceased != null ? a.deceased : a.total - a.alive;
      const pctDead = (dead / a.total) * 100;
      html += `
        <div class="fam-main">
          <div class="fam-big">
            <div><strong data-count="${a.total}">0</strong><span>명</span><p>상봉 신청자 누계</p></div>
            <div class="dead"><strong data-count="${dead}">0</strong><span>명</span><p>사망한 신청자</p></div>
            <div class="alive"><strong data-count="${a.alive}">0</strong><span>명</span><p>생존자 · 지금도 기다리는 사람</p></div>
          </div>
          <div class="fam-bar" role="img" aria-label="신청자 중 사망 ${pctDead.toFixed(1)}%, 생존 ${(100 - pctDead).toFixed(1)}%">
            <i class="dead" style="width:${pctDead}%"></i><i class="alive" style="width:${100 - pctDead}%"></i>
          </div>
          <p class="fam-bar-label"><span class="dead">사망 ${pctDead.toFixed(1)}%</span><span class="alive">생존 ${(100 - pctDead).toFixed(1)}%</span></p>
        </div>`;
    }

    flush('numbers');

    const ages = (F.aliveByAge || []).filter(x => x.pct != null || x.count != null);
    if (ages.length) {
      const tot = ages.reduce((t, x) => t + (x.count || 0), 0);
      const pctOf = x => x.pct != null ? x.pct : (tot ? (x.count / tot) * 100 : 0);
      const max = Math.max(...ages.map(pctOf));
      html += `
        <div class="fam-age">
          <h3>생존자 나이 분포${F.ageAsOf ? ` <small>(${F.ageAsOf} 기준)</small>` : ''}</h3>
          ${ages.map(x => `
            <div class="age-row">
              <span class="age-label">${x.label}</span>
              <span class="age-bar"><i style="width:${(pctOf(x) / max) * 100}%"></i></span>
              <span class="age-val">${pctOf(x).toFixed(1)}%${x.count != null ? `<small>${fmt(x.count)}명</small>` : ''}</span>
            </div>`).join('')}
        </div>`;
    }

    flush('ages');

    const facts = (F.facts || []).filter(x => x.value);
    if (facts.length) {
      html += `<ul class="fam-facts">${facts.map(x => `<li><strong>${x.value}</strong><span>${x.label}</span></li>`).join('')}</ul>`;
    }

    const src = (F.sources || []).map(x => `<a href="${x.url}" target="_blank" rel="noopener">${x.title}</a>`).join(' · ');
    html += `<p class="source">${F.asOfLabel ? `${F.asOfLabel} 기준. ` : ''}${F.notes ? F.notes + ' ' : ''}${src ? '출처: ' + src : ''}</p>`;
    flush('reunions');
  }

  function setupCounters() {
    const fmt = n => Math.round(n).toLocaleString('ko-KR');
    const easeOut = t => 1 - Math.pow(1 - t, 3);
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        obs.unobserve(e.target);
        const el = e.target, target = Number(el.dataset.count);
        if (reduceMotion) { el.textContent = fmt(target); return; }
        const start = performance.now(), dur = 1800;
        const tick = now => {
          const t = Math.min(1, (now - start) / dur);
          el.textContent = fmt(target * easeOut(t));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('[data-count]').forEach(el => obs.observe(el));
  }

  // 구역 전환 애니메이션: 구역이 화면에 들어올 때마다 내용이 차례로 떠오르고 막대가 차오름.
  // 화면에서 완전히 벗어나면 초기화되어, 다시 돌아오면 또 재생됨 (숫자 카운트업은 처음 한 번만)
  function setupReveal() {
    const sections = document.querySelectorAll('.reveal');
    if (reduceMotion) { sections.forEach(el => el.classList.add('is-in')); return; }
    const enter = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-in'); });
    }, { threshold: 0.3 });
    const leave = new IntersectionObserver(entries => {
      entries.forEach(e => { if (!e.isIntersecting) e.target.classList.remove('is-in'); });
    }, { threshold: 0 });
    sections.forEach(el => { enter.observe(el); leave.observe(el); });
  }

  buildFamilies();
  setupCounters();
  setupReveal();
})();

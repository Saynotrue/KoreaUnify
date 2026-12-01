/*
 * 페이지 전환 애니메이션 (전쟁 기록 ↔ 정전 이후 ↔ 이산가족)
 * - Chrome·Edge·Safari 최신판: 브라우저의 View Transitions로 화면이 옆으로 밀리며 바뀜 (CSS의 @view-transition)
 *   메뉴 순서상 오른쪽 페이지로 가면 'forward'(왼쪽으로 밀림), 왼쪽으로 가면 'backward'(오른쪽으로 밀림)
 * - 지원하지 않는 브라우저: 나갈 때 살짝 흐려졌다가 새 페이지가 떠오르는 간단한 페이드
 * 첫 화면이 그려지기 전에 방향을 정해야 해서 <head>에서 불러옴
 */
(() => {
  const ORDER = ['index.html', 'armistice.html', 'families.html'];   // 첫 주소(/)는 index.html로 취급
  const pageIndex = url => {
    const name = new URL(url, location.href).pathname.split('/').pop() || 'index.html';
    const i = ORDER.indexOf(name);
    return i < 0 ? 0 : i;
  };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('onpagereveal' in window) {
    window.addEventListener('pagereveal', e => {
      if (!e.viewTransition) return;
      if (reduce) { e.viewTransition.skipTransition(); return; }
      const act = window.navigation && navigation.activation;
      const from = act && act.from && act.from.url;
      if (!from) return;
      const dir = pageIndex(location.href) >= pageIndex(from) ? 'forward' : 'backward';
      e.viewTransition.types.add(dir);
    });
    return;
  }

  // ---- 대체 방식: 간단한 페이드 ----
  if (reduce) return;
  document.documentElement.classList.add('pt-fallback');
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname) return;
    if (!ORDER.includes(url.pathname.split('/').pop() || 'index.html')) return;
    e.preventDefault();
    document.documentElement.classList.add('pt-leaving');
    setTimeout(() => { location.href = a.href; }, 220);
  });
  window.addEventListener('pageshow', () => document.documentElement.classList.remove('pt-leaving'));
})();

/*
 * 상단 메뉴바: 바로 아래에 보이는 구역의 배경색을 읽어 같은 색(반투명)으로 바꾸고,
 * 배경이 어두우면 글씨를 밝게(.on-dark) 함. 스크롤·화면 크기 변경 때마다 갱신.
 */
(() => {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const nums = c => (c.match(/[\d.]+/g) || []).map(Number);

  // 메뉴바 바로 아래 지점에서, 배경색이 칠해진 가장 가까운 요소의 색을 찾음
  // (왼쪽 가장자리에서 재서, 데스크톱 지도처럼 화면 일부만 덮는 요소에 끌려가지 않게 함)
  function colorUnder() {
    const y = nav.offsetHeight + 2;
    let el = document.elementFromPoint(12, y);
    while (el && el !== document.documentElement) {
      const [r, g, b, a = 1] = nums(getComputedStyle(el).backgroundColor);
      if (a > 0.5) return [r, g, b];
      el = el.parentElement;
    }
    return null;   // 페이지 전환 중이라 아래 요소를 못 읽음
  }
  const bodyColor = () => nums(getComputedStyle(document.body).backgroundColor);

  let ticking = false, retries = 0;
  function update() {
    ticking = false;
    let c = colorUnder();
    if (!c) {
      // 페이지 전환 애니메이션 동안에는 화면 위에 전환용 층이 덮여 있어 못 읽음 → 잠시 뒤 다시 시도
      if (retries++ < 40) setTimeout(request, 80);
      c = bodyColor();
    } else retries = 0;
    const [r, g, b] = c;
    nav.style.setProperty('--nav-bg', `rgba(${r}, ${g}, ${b}, .88)`);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    nav.classList.toggle('on-dark', lum < 0.55);
  }
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  window.addEventListener('load', request);
  // 페이지 전환 애니메이션 중에는 아래 요소를 읽을 수 없어 기본색이 남으므로, 전환이 끝나면 다시 맞춤
  window.addEventListener('pagereveal', e => {
    if (e.viewTransition) e.viewTransition.finished.then(request, request);
  });
  window.addEventListener('pageshow', request);
  update();
})();

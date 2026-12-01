/* 상단 메뉴바: 첫 화면(.hero)을 지나면 밝은 배경으로 바뀜. hero가 없는 페이지는 항상 밝은 배경 */
(() => {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const hero = document.querySelector('.hero');
  if (!hero) { nav.classList.add('is-solid'); return; }
  const update = () => {
    const navH = nav.offsetHeight;
    nav.classList.toggle('is-solid', hero.getBoundingClientRect().bottom <= navH);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

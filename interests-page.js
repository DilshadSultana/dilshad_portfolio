(() => {
  'use strict';
  const list = document.getElementById('interests-list');
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  async function load() {
    try {
      const [itemsResponse, researchResponse, fontsResponse] = await Promise.all([
        fetch('data/interests.json', {cache:'no-cache'}),
        fetch('data/site-research.json', {cache:'no-cache'}),
        fetch('data/site-fonts.json', {cache:'no-cache'})
      ]);
      if (!itemsResponse.ok) throw new Error('Interests data could not be loaded.');
      const items = await itemsResponse.json();
      list.innerHTML = items.map((item, index) =>
        `<a class="interest-row" href="index.html#projects"><span class="interest-number">0${index+1}</span><h3>${esc(item.name)}</h3><p>${esc(item.detail)}</p><span class="interest-arrow" aria-hidden="true">↗</span></a>`
      ).join('');
      window.PORTFOLIO_EDIT_TEXT = {research: researchResponse.ok ? await researchResponse.json() : {}};
      window.PORTFOLIO_EDIT_FONTS = {styles: fontsResponse.ok ? (await fontsResponse.json()).styles || [] : []};
      const editor = document.createElement('script');
      editor.src = 'site-editability.js';
      document.body.append(editor);
    } catch (error) {
      list.innerHTML = '<p>Interests are temporarily unavailable. Please return to the homepage and try again.</p>';
      console.error(error);
    }
  }
  const nav = document.getElementById('site-nav');
  const menu = document.getElementById('menu-toggle');
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      nav.classList.remove('is-open');
      menu.classList.remove('is-open');
      menu.setAttribute('aria-expanded', 'false');
    }
  });
  function updateProgress() {
    const total = document.documentElement.scrollHeight - innerHeight;
    const progress = document.getElementById('reading-progress');
    if (progress) progress.style.width = total > 0 ? `${Math.min(100, (scrollY / total) * 100)}%` : '0%';
  }
  window.addEventListener('scroll', updateProgress, {passive:true});
  window.addEventListener('resize', updateProgress);
  load().then(updateProgress);
})();

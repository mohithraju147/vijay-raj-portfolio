if (window.FILMS) {
// link each poster card to its film page (same order as films.js)
document.querySelectorAll('.card').forEach((c, i) => { if (FILMS[i]) c.href = 'film.html?f=' + FILMS[i].slug; });
// when a real poster file exists, show it and drop the typed title
document.querySelectorAll('.card').forEach((c, i) => {
  const f = FILMS[i]; if (!f) return;
  const src = f.poster || `assets/posters/${f.slug}.jpg`, img = new Image();
  img.onload = () => { const p = c.querySelector('.poster'); p.style.backgroundImage = `url('${src}')`; if (f.pos) p.style.backgroundPosition = f.pos; if (f.fit === 'contain') Object.assign(p.style, {backgroundImage: `url('${src}'), ${f.bg}`, backgroundSize: 'contain, cover', backgroundRepeat: 'no-repeat', backgroundPosition: 'center'}); p.querySelector('em').hidden = true; p.setAttribute('role', 'img'); p.setAttribute('aria-label', f.title + ' poster'); };
  img.src = src;
});
}
// Set SHOWREEL_URL to a YouTube/Vimeo embed link, e.g. https://www.youtube.com/embed/XXXX
const SHOWREEL_URL = "";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const hdr = $('header');
addEventListener('scroll', () => hdr.classList.toggle('solid', document.body.classList.contains('page') || scrollY > 40));
$('#burger').onclick = () => $('#menu').classList.toggle('open');
$$('#menu a').forEach(a => a.addEventListener('click', () => $('#menu').classList.remove('open')));

// filters
$$('#filters button').forEach(b => b.onclick = () => {
  $$('#filters button').forEach(x => x.classList.remove('on')); b.classList.add('on');
  const f = b.dataset.f;
  $$('.card').forEach(c => c.classList.toggle('hide', f !== 'all' && !c.dataset.s.split(' ').includes(f)));
  $$('.group').forEach(g => g.classList.toggle('hide', !g.querySelector('.card:not(.hide)')));
});

// showreel modal
$$('[data-reel]').forEach(el => el.addEventListener('click', e => {
  e.preventDefault(); const m = $('#modal'); m.classList.add('open');
  if (SHOWREEL_URL && !m.querySelector('iframe')) {
    const f = document.createElement('iframe'); f.src = SHOWREEL_URL + '?autoplay=1'; f.allow = 'autoplay; fullscreen';
    m.querySelector('.box').appendChild(f);
  }
}));
const closeM = () => { const m = $('#modal'); if (!m) return; m.classList.remove('open'); m.querySelector('iframe')?.remove(); };
if ($('#modal')) $('#close').onclick = closeM;
if ($('#modal')) $('#modal').onclick = e => { if (e.target.id === 'modal') closeM(); };
addEventListener('keydown', e => e.key === 'Escape' && closeM());

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), {threshold:.15});
$$('.rv').forEach(el => io.observe(el));

(() => {
  document.documentElement.classList.add('js-ready');
  const revealTargets = document.querySelectorAll('.mfg-reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });

    revealTargets.forEach(element => observer.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add('is-visible'));
  }
})();

(() => {
  const hero = document.querySelector('.mfg-hero');
  if (!hero) return;

  const images = [...hero.querySelectorAll('.mfg-hero-image img')];
  const stories = hero.querySelector('.mfg-stories');
  const controls = hero.querySelector('.mfg-controls');
  const chapters = [...controls.querySelectorAll('[aria-controls]')];
  const slides = chapters.map(button => document.getElementById(button.getAttribute('aria-controls')));
  const play = controls.querySelector('.mfg-play');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const delay = 7000;
  let current = 0;
  let playing = !reduced.matches;
  let visible = true;
  let timer;

  function labels() {
    const zh = document.body.dataset.lang === 'zh';
    hero.setAttribute('aria-roledescription', zh ? '工厂轮播' : 'carousel');
    chapters.forEach((button, i) => {
      const name = slides[i].querySelector('.mfg-hero-lead .lang-' + (zh ? 'zh' : 'en')).textContent;
      button.setAttribute('aria-label', button.textContent + ' · ' + name);
      button.title = name;
    });
    play.title = playing ? (zh ? '暂停轮播' : 'Pause slideshow') : (zh ? '播放轮播' : 'Play slideshow');
    play.setAttribute('aria-label', play.title);
  }

  function schedule() {
    clearTimeout(timer);
    const active = playing && visible && !document.hidden;
    controls.classList.toggle('is-playing', playing);
    controls.classList.toggle('is-running', active);
    stories.setAttribute('aria-live', playing ? 'off' : 'polite');
    if (active) timer = setTimeout(() => show(current + 1, true), delay);
  }

  function setPlaying(value) {
    playing = value;
    labels();
    schedule();
  }

  function show(index, automatic = false) {
    if (!automatic && playing) setPlaying(false);
    current = (index + slides.length) % slides.length;
    chapters.forEach((button, i) => {
      const selected = i === current;
      images[i].classList.toggle('is-current', selected);
      slides[i].setAttribute('aria-hidden', String(!selected));
      if (selected) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    if (automatic) schedule();
  }

  controls.style.setProperty('--mfg-duration', delay + 'ms');
  controls.hidden = false;
  play.addEventListener('click', () => setPlaying(!playing));
  chapters.forEach((button, i) => button.addEventListener('click', () => show(i)));
  controls.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  hero.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1));
    if (chapters.includes(event.target)) chapters[current].focus({preventScroll:true});
  });
  let start;
  hero.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  hero.addEventListener('touchcancel', () => { start = null; });
  hero.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = start.clientX - end.clientX;
    const dy = start.clientY - end.clientY;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) show(current + Math.sign(dx));
  }, {passive:true});

  document.addEventListener('site-language-change', labels);
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => setPlaying(!reduced.matches));
  if ('IntersectionObserver' in window) {
    // A small strip can remain behind the fixed header after an anchor jump.
    new IntersectionObserver(([entry]) => {
      const inView = entry.intersectionRatio >= 0.15;
      if (visible === inView) return;
      visible = inView;
      schedule();
    }, {threshold:0.15}).observe(hero);
  }
  setPlaying(playing);
})();

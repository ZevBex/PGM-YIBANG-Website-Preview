(() => {
  const body = document.body;
  const html = document.documentElement;
  const header = document.querySelector('.site-header');
  const languageButton = document.querySelector('.language-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const topButton = document.querySelector('.back-to-top');
  const year = document.getElementById('year');
  const languageStorageKey = 'pgm-yibang-language';
  const translatedFormLabels = [...document.querySelectorAll('form [data-zh-label], title[data-zh-label]')].map(element => {
    const attribute = element.hasAttribute('placeholder') ? 'placeholder' : null;
    const english = attribute ? element.getAttribute(attribute) : element.textContent;
    return { element, attribute, english };
  });

  if (year) year.textContent = new Date().getFullYear();

  function getLanguage() {
    const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
    if (requestedLanguage === 'zh' || requestedLanguage === 'en') return requestedLanguage;
    try {
      const savedLanguage = window.localStorage.getItem(languageStorageKey);
      if (savedLanguage === 'zh' || savedLanguage === 'en') return savedLanguage;
    } catch {
      // File previews and browsers with storage disabled can rely on the link language.
    }
    return body.dataset.lang;
  }

  // File previews cannot rely on localStorage being shared across pages.
  function updateNavigationLinks() {
    const links = document.querySelectorAll('a[href]');
    links.forEach(link => {
      const href = link.getAttribute('href');
      const page = href.match(/^((?:\.\/)?[\w-]+\.html)(?=[?#]|$)/i)?.[1];
      if (!page) return;
      const url = new URL(href, document.baseURI);
      const originalSearch = url.search;
      url.searchParams.set('lang', body.dataset.lang);
      if (url.search !== originalSearch) link.setAttribute('href', `${page}${url.search}${url.hash}`);
    });
  }

  function setLanguage(language) {
    body.dataset.lang = language;
    html.lang = language === 'zh' ? 'zh-CN' : 'en';
    for (const { element, attribute, english } of translatedFormLabels) {
      const label = language === 'zh' ? element.dataset.zhLabel : english;
      if (attribute) element.setAttribute(attribute, label);
      else element.textContent = label;
    }
    if (languageButton) {
      languageButton.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换到中文');
    }
    const recordVideo = document.getElementById('heritage-record-video');
    if (recordVideo) {
      const source = language === 'zh' ? recordVideo.dataset.zhSrc : recordVideo.dataset.enSrc;
      if (recordVideo.getAttribute('src') !== source) recordVideo.src = source;
    }
    nav.setAttribute('aria-label', language === 'zh' ? '主导航' : 'Primary navigation');
    topButton?.setAttribute('aria-label', language === 'zh' ? '返回顶部' : 'Back to top');
    setMenu(false);
    updateNavigationLinks();
    document.dispatchEvent(new Event('site-language-change'));
  }

  languageButton?.addEventListener('click', () => {
    const language = body.dataset.lang === 'en' ? 'zh' : 'en';
    setLanguage(language);
    try {
      window.localStorage.setItem(languageStorageKey, language);
    } catch {
      // Navigation links still carry the language when storage is unavailable.
    }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    if (url.href === window.location.href) return;
    try {
      window.history.replaceState(window.history.state, '', url.href);
    } catch {
      // Some browsers restrict URL changes for files opened directly.
    }
  });

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    const labels = body.dataset.lang === 'zh' ? ['打开导航', '关闭导航'] : ['Open menu', 'Close menu'];
    menuButton.setAttribute('aria-label', labels[Number(open)]);
  }
  menuButton.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    setMenu(open);
    if (open) nav.querySelector('a')?.focus({preventScroll:true});
  });
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && !menuButton.contains(event.target)) setMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (nav.classList.contains('open') && !header.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
  window.matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));

  function onScroll() {
    const y = window.scrollY || 0;
    header?.classList.toggle('scrolled', y > 30);
    topButton?.classList.toggle('visible', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  topButton?.addEventListener('click', () => window.scrollTo({ top: 0 }));

  setLanguage(getLanguage());
  // Page-specific scripts can update the header inquiry URL after this script runs.
  document.addEventListener('DOMContentLoaded', updateNavigationLinks, { once: true });
  window.addEventListener('pageshow', event => {
    if (event.persisted) setLanguage(getLanguage());
  });

  // Subtle reveal-on-scroll, with a safe fallback for browsers without IntersectionObserver.
  const revealTargets = document.querySelectorAll('.section-heading, .ambassador-grid, .partnership-mode-grid, .chong-case-heading, .chong-case-media-grid, .chong-case-story, .chong-case-process, .partnership-brand-projects-heading, .partnership-brand-logo-grid, .partnership-brand-projects-foot, .partnership-choice-grid, .partnership-contact-inner');
  revealTargets.forEach(element => element.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealTargets.forEach(element => observer.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add('is-visible'));
  }
})();

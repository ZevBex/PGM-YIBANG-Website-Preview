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
  const isFilePreview = window.location.protocol === 'file:';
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

  function updateUrlLanguage(url, language) {
    const urlLanguage = language === 'zh' || isFilePreview ? language : null;
    if (url.searchParams.get('lang') === urlLanguage) return;
    if (urlLanguage) url.searchParams.set('lang', urlLanguage);
    else url.searchParams.delete('lang');
  }

  function updateNavigationLinks() {
    const links = document.querySelectorAll(`
      .site-header a[href], .site-footer a[href], a.footer-contact-link[href], a.footer-contact-return[href],
      a.partnership-card-link[href], a.partnership-mode-cta[href], a.oem-category[href], a.home-contact-link[href],
      a.contact-full-rfq-link[href], a.project-quick-contact-link[href], a[data-preserve-language][href]
    `);
    links.forEach(link => {
      const href = link.getAttribute('href');
      const page = href.match(/^((?:\.\/)?[\w-]+\.html)(?=[?#]|$)/i)?.[1];
      if (!page) return;
      const url = new URL(href, document.baseURI);
      const originalSearch = url.search;
      updateUrlLanguage(url, body.dataset.lang);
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
    updateProcess(activeProcessStep, false);
    updateClubDescription();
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
    updateUrlLanguage(url, language);
    if (url.href === window.location.href) return;
    try {
      window.history.replaceState(window.history.state, '', url.href);
    } catch {
      // Some browsers restrict URL changes for files opened directly.
    }
  });

  menuButton?.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));

  function onScroll() {
    const y = window.scrollY || 0;
    header?.classList.toggle('scrolled', y > 30);
    topButton?.classList.toggle('visible', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  topButton?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Keep the large product image, link and description in sync with the selected category.
  const clubButtons = [...document.querySelectorAll('.club-category')];
  const clubImage = document.getElementById('club-feature-image');
  const clubLink = document.getElementById('club-visual-link');
  const clubIndex = document.getElementById('club-visual-index');
  const clubDescriptionEn = document.querySelector('#club-description .lang-en');
  const clubDescriptionZh = document.querySelector('#club-description .lang-zh');
  function updateClubDescription() {
    const active = document.querySelector('.club-category.active');
    if (!active) return;
    const language = body.dataset.lang;
    const label = active.querySelector(`.category-name .lang-${language}`);
    if (clubImage && label) clubImage.alt = label.textContent;
    if (clubLink) {
      const showCatalog = !('categoryDetail' in active.dataset);
      const page = showCatalog ? 'products.html' : 'product-detail.html';
      const url = new URL(page, document.baseURI);
      url.searchParams.set('category', active.dataset.category);
      updateUrlLanguage(url, language);
      clubLink.setAttribute('href', page + url.search + (showCatalog ? '#collection' : ''));
      if (label) clubLink.setAttribute('aria-label', language === 'zh' ? '查看' + label.textContent : 'Browse ' + label.textContent);
    }
    if (clubDescriptionEn) clubDescriptionEn.textContent = active.dataset.enDesc;
    if (clubDescriptionZh) clubDescriptionZh.textContent = active.dataset.zhDesc;
  }
  clubButtons.forEach(button => button.addEventListener('click', () => {
    clubButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    if (clubImage) {
      clubImage.style.opacity = '0';
      window.setTimeout(() => {
        const image = button.dataset.image;
        clubImage.src = image.startsWith('assets/') ? image : `assets/images/${image}`;
        clubImage.style.opacity = '1';
      }, 130);
    }
    if (clubIndex) clubIndex.textContent = `${button.dataset.index} — ${String(clubButtons.length).padStart(2, '0')}`;
    updateClubDescription();
  }));

  // Five-stage development process. The photographs are owner-provided references from the existing asset archive.
  const processStages = [
    {
      image: 'product-development-meeting.webp', alt: 'Product development meeting',
      enTitle: 'Understand the project.', zhTitle: '明确项目需求。',
      enCopy: 'Agree on the club category, target market and project scope.',
      zhCopy: '明确球杆类别、目标市场和项目范围。'
    },
    {
      image: 'design-engineer-desk.jpg', alt: 'Golf club design and engineering review',
      enTitle: 'Translate ideas into engineering.', zhTitle: '将构想转化为工程方案。',
      enCopy: 'Turn the brief into a design that can be reviewed and sampled.',
      zhCopy: '把产品需求转化为可评审、可打样的设计方案。'
    },
    {
      image: 'development-02.jpg', alt: 'Golf club sample and component development',
      enTitle: 'Evaluate the prototype.', zhTitle: '评估产品样品。',
      enCopy: 'Review the sample and agree on any changes needed.',
      zhCopy: '评估样品，确认需要调整的细节。'
    },
    {
      image: 'Build and match the club..jpg', alt: 'Golf club production and assembly',
      enTitle: 'Build and match the club.', zhTitle: '完成球杆组装与匹配。',
      enCopy: 'Assemble individual clubs or sets to the agreed configuration.',
      zhCopy: '按确认的配置组装单支球杆或整套产品。'
    },
    {
      image: 'qc-equipment-01.jpg', alt: 'Golf club quality control measurement',
      enTitle: 'Inspect before delivery.', zhTitle: '检验后交付。',
      enCopy: 'Check finished clubs against the agreed specifications before delivery.',
      zhCopy: '交付前核对成品是否符合已确认的规格。'
    }
  ];
  let activeProcessStep = 0;
  const processButtons = [...document.querySelectorAll('.process-step')];
  const processImage = document.getElementById('process-image');
  const processTitle = document.getElementById('process-title');
  const processCopy = document.getElementById('process-copy');
  const processIndex = document.getElementById('process-index');
  function updateProcess(index, animate = true) {
    activeProcessStep = index;
    const stage = processStages[index];
    processButtons.forEach((button, i) => {
      const active = i === index;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    if (animate && processImage) processImage.style.opacity = '0.2';
    const apply = () => {
      if (processImage) {
        processImage.src = `assets/images/${stage.image}`;
        processImage.alt = stage.alt;
        processImage.style.opacity = '1';
      }
      if (processTitle) processTitle.innerHTML = `<span class="lang-en">${stage.enTitle}</span><span class="lang-zh">${stage.zhTitle}</span>`;
      if (processCopy) processCopy.innerHTML = `<span class="lang-en">${stage.enCopy}</span><span class="lang-zh">${stage.zhCopy}</span>`;
      if (processIndex) processIndex.textContent = `STAGE 0${index + 1} / 05`;
    };
    if (animate) window.setTimeout(apply, 120); else apply();
  }
  processButtons.forEach(button => {
    button.addEventListener('click', () => updateProcess(Number(button.dataset.step)));
    button.addEventListener('keydown', event => {
      if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
      event.preventDefault();
      const next = (Number(button.dataset.step) + (event.key === 'ArrowRight' ? 1 : 4)) % 5;
      processButtons[next].focus();
      updateProcess(next);
    });
  });
  setLanguage(getLanguage());
  // Page-specific scripts can update the header inquiry URL after this script runs.
  document.addEventListener('DOMContentLoaded', updateNavigationLinks, { once: true });
  window.addEventListener('pageshow', event => {
    if (event.persisted) setLanguage(getLanguage());
  });

  // Subtle reveal-on-scroll, with a safe fallback for browsers without IntersectionObserver.
  const revealTargets = document.querySelectorAll('.section-heading, .heritage-feature, .metrics-grid, .market-layout, .partner-grid, .pga-row, .ambassador-grid, .club-showcase, .home-partnership-grid, .home-partnership-card, .partnership-mode-grid, .chong-case-heading, .chong-case-media-grid, .chong-case-story, .chong-case-process, .partnership-brand-projects-heading, .partnership-brand-logo-grid, .partnership-brand-projects-foot, .partnership-choice-grid, .partnership-contact-inner, .manufacturing-intro, .manufacturing-image-grid, .capability-line, .process-experience, .manufacturing-model, .impact-layout, .contact-shell');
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

  // Close mobile navigation on Escape.
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav?.classList.contains('open')) {
      nav.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
    }
  });
})();

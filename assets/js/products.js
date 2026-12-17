(() => {
  const html = document.documentElement;
  html.classList.add('js-ready');

  const filter = document.getElementById('product-filter');
  const cards = [...document.querySelectorAll('.product-card')];
  const count = document.getElementById('collection-count');
  const empty = document.getElementById('collection-empty');
  const prev = document.getElementById('page-prev');
  const next = document.getElementById('page-next');
  const pageStatus = document.getElementById('page-status');
  const pageNumbers = document.getElementById('page-numbers');
  const translatedLabels = [...document.querySelectorAll('[data-zh-label]')].map(element => {
    const attribute = ['aria-label', 'alt'].find(name => element.hasAttribute(name));
    const english = attribute ? element.getAttribute(attribute) : element.textContent;
    return { element, attribute, english };
  });
  const translatedImages = document.querySelectorAll('.product-card img[data-zh-src][data-en-src]');

  function updateLanguageLabels() {
    const chinese = document.body.dataset.lang === 'zh';
    for (const { element, attribute, english } of translatedLabels) {
      const label = chinese ? element.dataset.zhLabel : english;
      if (attribute) element.setAttribute(attribute, label);
      else element.textContent = label;
    }
    translatedImages.forEach(image => {
      const source = chinese ? image.dataset.zhSrc : image.dataset.enSrc;
      if (image.getAttribute('src') !== source) image.src = source;
    });
  }

  updateLanguageLabels();
  new MutationObserver(updateLanguageLabels).observe(document.body, {
    attributes: true,
    attributeFilter: ['data-lang']
  });

  const pageSize = 6;
  let currentPage = 1;
  let activeCategory = 'all';
  const requestedCategory = new URLSearchParams(window.location.search).get('category');
  if (requestedCategory && [...(filter?.options || [])].some(option => option.value === requestedCategory)) {
    activeCategory = requestedCategory;
    if (filter) filter.value = requestedCategory;
  }

  function matchingCards() {
    return cards.filter(card => activeCategory === 'all' || card.dataset.category === activeCategory);
  }

  function updateCount(total, start, end) {
    const en = total === 0
      ? 'NO PRODUCT RANGES FOUND'
      : `SHOWING ${start}–${end} OF ${total} PRODUCT RANGES`;
    const zh = total === 0
      ? '没有找到匹配的产品系列'
      : `正在显示 ${total} 个产品系列中的 ${start}–${end} 个`;
    if (count) count.innerHTML = `<span class="lang-en">${en}</span><span class="lang-zh">${zh}</span>`;
  }

  function updatePagination(totalPages) {
    if (!pageNumbers || !prev || !next || !pageStatus) return;
    pageNumbers.innerHTML = '';
    pageNumbers.hidden = totalPages <= 1;
    for (let page = 1; page <= totalPages; page += 1) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `page-number${page === currentPage ? ' is-active' : ''}`;
      button.textContent = String(page).padStart(2, '0');
      button.dataset.page = String(page);
      if (page === currentPage) button.setAttribute('aria-current', 'page');
      button.addEventListener('click', () => {
        currentPage = page;
        render();
      });
      pageNumbers.appendChild(button);
    }
    prev.disabled = currentPage <= 1;
    next.disabled = currentPage >= totalPages;
    pageStatus.textContent = `${String(currentPage).padStart(2, '0')} / ${String(Math.max(totalPages, 1)).padStart(2, '0')}`;
    const pagination = document.querySelector('.product-pagination');
    if (pagination) pagination.hidden = totalPages <= 1;
  }

  function render() {
    const matches = matchingCards();
    const total = matches.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    currentPage = Math.min(Math.max(1, currentPage), totalPages);
    const first = (currentPage - 1) * pageSize;
    const last = first + pageSize;

    cards.forEach(card => { card.hidden = true; });
    matches.slice(first, last).forEach(card => { card.hidden = false; });

    empty.hidden = total > 0;
    if (!total) {
      const params = new URLSearchParams({ type: 'product-inquiry', source: 'products', lang: document.body.dataset.lang });
      if (activeCategory !== 'all') params.set('category', activeCategory);
      empty.querySelector('a').href = 'contact.html?' + params + '#project-inquiry-form';
    }
    updateCount(total, total ? first + 1 : 0, Math.min(last, total));
    updatePagination(totalPages);
  }

  filter?.addEventListener('change', () => {
    activeCategory = filter.value;
    currentPage = 1;
    render();

    const url = new URL(window.location.href);
    if (activeCategory === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', activeCategory);
    url.searchParams.set('lang', document.body.dataset.lang || 'en');
    url.hash = 'collection';

    try {
      window.history.replaceState(window.history.state, '', url.href);
    } catch {
      window.location.replace(url.href);
    }
  });

  prev?.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage -= 1;
      render();
    }
  });

  next?.addEventListener('click', () => {
    const totalPages = Math.max(1, Math.ceil(matchingCards().length / pageSize));
    if (currentPage < totalPages) {
      currentPage += 1;
      render();
    }
  });

  render();

  const revealTargets = document.querySelectorAll('.collection-heading, .product-contact-inner');
  revealTargets.forEach(element => element.classList.add('products-reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });
    revealTargets.forEach(element => observer.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add('is-visible'));
  }
})();

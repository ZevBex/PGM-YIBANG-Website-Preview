(() => {
  const form = document.getElementById('project-inquiry-form-element');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const byId = id => document.getElementById(id);
  const projectSelect = byId('inquiry-project-type');
  const projectTypeHidden = byId('inquiry-project-type-context');
  const categoryHidden = byId('inquiry-product-category-context');
  const productHidden = byId('inquiry-product-model');
  const sourcePage = byId('inquiry-source-page');
  const sourceFullUrl = byId('inquiry-source-full-url');
  const nextUrl = byId('inquiry-next-url');
  const formUrl = byId('inquiry-source-url');
  const subject = byId('inquiry-subject');
  const replyTo = byId('inquiry-reply-to');
  const languageHidden = byId('inquiry-form-language');
  const contactDetails = byId('inquiry-contact-details');
  const submitButton = form.querySelector('button[type="submit"]');

  const projectLabels = {
    'golf-club-products': 'Golf Club Products',
    'pgm-brand-distribution': 'PGM Brand Distribution',
    'private-label-oem': 'Private Label / OEM',
    'new-product-development': 'New Product Development',
    'co-brand-collaboration': 'Co-brand Collaboration',
    'other-business-inquiry': 'Other Business Inquiry'
  };
  const projectAliases = {
    'product-purchase': 'golf-club-products',
    'product-inquiry': 'golf-club-products',
    'wholesale-product-purchasing': 'golf-club-products',
    'oem': 'private-label-oem',
    'odm': 'new-product-development',
    'distribution': 'pgm-brand-distribution',
    'manufacturing-project': 'new-product-development',
    'manufacturing': 'new-product-development'
  };
  const categoryLabels = {
    driver: 'Driver',
    fairway: 'Fairway Woods',
    hybrid: 'Hybrids',
    irons: 'Irons',
    wedges: 'Wedges',
    putter: 'Putters',
    putters: 'Putters',
    shafts: 'Shafts & Grips',
    grips: 'Shafts & Grips',
    bags: 'Golf Bags',
    accessories: 'Other Golf Products',
    'training-aids': 'Training Aids',
    simulator: 'Golf Simulators & Equipment'
  };

  const requestedProjectType = params.get('type') || '';
  const projectType = projectAliases[requestedProjectType] || requestedProjectType;
  const product = params.get('product') || '';
  const category = params.get('category') || '';
  let referrerPath = 'direct';
  try {
    if (document.referrer) referrerPath = new URL(document.referrer).pathname;
  } catch (_) {}
  const source = params.get('source') || referrerPath;
  const categoryValue = categoryLabels[category.toLowerCase()] || category;

  if (projectSelect && projectType && [...projectSelect.options].some(option => option.value === projectType)) {
    projectSelect.value = projectType;
  }
  if (product && productHidden) productHidden.value = product;
  if (categoryValue && categoryHidden) categoryHidden.value = categoryValue;

  const currentUrl = window.location.href;
  if (sourcePage) sourcePage.value = source;
  if (sourceFullUrl) sourceFullUrl.value = document.referrer || currentUrl;
  if (formUrl) formUrl.value = currentUrl;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digitsOnly = value => (value.match(/\d/g) || []).length;

  function validateContactDetails() {
    if (!contactDetails) return true;
    const value = contactDetails.value.trim();
    if (!value) {
      contactDetails.setCustomValidity('');
      if (replyTo) replyTo.value = '';
      return false;
    }
    const isEmail = emailPattern.test(value);
    const isPhone = digitsOnly(value) >= 7;
    if (isEmail || isPhone) {
      contactDetails.setCustomValidity('');
      if (replyTo) replyTo.value = isEmail ? value : '';
      return true;
    }
    contactDetails.setCustomValidity(document.body.dataset.lang === 'zh'
      ? '请输入有效的邮箱地址或 WhatsApp 号码。'
      : 'Please enter a valid email address or WhatsApp number.');
    if (replyTo) replyTo.value = '';
    return false;
  }

  function updateHiddenFields() {
    const selectedType = projectSelect?.value || '';
    const selectedTypeLabel = projectLabels[selectedType] || selectedType || 'General Contact';
    if (projectTypeHidden) projectTypeHidden.value = selectedTypeLabel;
    if (subject) subject.value = `New Contact Inquiry | ${selectedTypeLabel} | PGM × YIBANG`;
    const language = document.body.dataset.lang || 'en';
    if (languageHidden) languageHidden.value = language;
    if (nextUrl) {
      const url = new URL('contact-success.html', window.location.href);
      url.searchParams.set('lang', language);
      nextUrl.value = url.href;
    }
    validateContactDetails();
  }

  projectSelect?.addEventListener('change', updateHiddenFields);
  contactDetails?.addEventListener('input', validateContactDetails);
  document.addEventListener('site-language-change', updateHiddenFields);

  form.addEventListener('submit', event => {
    updateHiddenFields();
    if (!validateContactDetails()) {
      event.preventDefault();
      contactDetails?.reportValidity();
      return;
    }
    if (submitButton) {
      submitButton.disabled = true;
      const en = submitButton.querySelector('.lang-en');
      const zh = submitButton.querySelector('.lang-zh');
      if (en) en.textContent = 'SENDING...';
      if (zh) zh.textContent = '正在发送...';
    }
  });

  updateHiddenFields();
})();

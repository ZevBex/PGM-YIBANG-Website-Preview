(() => {
  const form = document.getElementById('project-inquiry-form-element');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const byId = id => document.getElementById(id);
  const projectSelect = byId('inquiry-project-type');
  const projectTypeHidden = byId('inquiry-project-type-context');
  const categoryHidden = byId('inquiry-product-category-context');
  const productHidden = byId('inquiry-product-model');
  const categorySummary = byId('inquiry-product-categories');
  const sourcePage = byId('inquiry-source-page');
  const sourceFullUrl = byId('inquiry-source-full-url');
  const nextUrl = byId('inquiry-next-url');
  const formUrl = byId('inquiry-source-url');
  const subject = byId('inquiry-subject');
  const languageHidden = byId('inquiry-form-language');
  const fileError = byId('inquiry-file-error');
  const submitButton = form.querySelector('button[type="submit"]');

  const projectLabels = {
    'pgm-brand-distribution': 'PGM Brand Distribution',
    'private-label-oem': 'Private Label / OEM',
    'new-product-development': 'New Product Development',
    'co-brand-collaboration': 'Co-brand Collaboration',
    'wholesale-product-purchasing': 'Wholesale / Product Purchasing',
    'other-business-inquiry': 'Other Business Inquiry',
    'manufacturing-project': 'Manufacturing / Engineering Project'
  };
  const projectAliases = {
    'product-purchase': 'wholesale-product-purchasing',
    'product-inquiry': 'wholesale-product-purchasing',
    'oem': 'private-label-oem',
    'odm': 'new-product-development',
    'distribution': 'pgm-brand-distribution'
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
  try { if (document.referrer) referrerPath = new URL(document.referrer).pathname; } catch (_) {}
  const source = params.get('source') || referrerPath;
  const categoryValue = categoryLabels[category.toLowerCase()] || category;

  if (projectSelect && projectType && [...projectSelect.options].some(option => option.value === projectType)) {
    projectSelect.value = projectType;
  }
  if (product) {
    const productInput = byId('inquiry-product-reference');
    if (productInput) productInput.value = product;
    if (productHidden) productHidden.value = product;
  }
  if (categoryValue) {
    if (categoryHidden) categoryHidden.value = categoryValue;
    const matching = [...form.querySelectorAll('input[name="product_category_option"]')]
      .find(input => input.value.toLowerCase() === categoryValue.toLowerCase());
    if (matching) matching.checked = true;
  }

  const currentUrl = window.location.href;
  if (sourcePage) sourcePage.value = source;
  if (sourceFullUrl) sourceFullUrl.value = document.referrer || currentUrl;
  if (formUrl) formUrl.value = currentUrl;

  function updateHiddenFields() {
    const selectedType = projectSelect?.value || '';
    const selectedTypeLabel = projectLabels[selectedType] || selectedType;
    const selectedCategories = [...form.querySelectorAll('input[name="product_category_option"]:checked')]
      .map(input => input.value);
    if (projectTypeHidden) projectTypeHidden.value = selectedTypeLabel;
    if (categorySummary) categorySummary.value = selectedCategories.join(', ') || categoryValue || 'Not specified';
    if (categoryHidden && !categoryHidden.value) categoryHidden.value = selectedCategories.join(', ');
    if (productHidden && !productHidden.value) productHidden.value = byId('inquiry-product-reference')?.value || '';
    if (subject) subject.value = `New Project Inquiry | ${selectedTypeLabel || 'General'} | PGM × YIBANG`;
    const language = document.body.dataset.lang || 'en';
    if (languageHidden) languageHidden.value = language;
    if (nextUrl) {
      const url = new URL('project-inquiry-success.html', window.location.href);
      url.searchParams.set('lang', language);
      nextUrl.value = url.href;
    }
  }

  projectSelect?.addEventListener('change', updateHiddenFields);
  form.querySelectorAll('input[name="product_category_option"]').forEach(input => {
    input.addEventListener('change', updateHiddenFields);
  });
  byId('inquiry-product-reference')?.addEventListener('input', updateHiddenFields);

  const fileInputs = [
    byId('inquiry-product-images'),
    byId('inquiry-technical-drawings'),
    byId('inquiry-other-references')
  ].filter(Boolean);
  const maxBytes = 10 * 1024 * 1024;
  const formatSize = bytes => bytes < 1024 * 1024
    ? `${(bytes / 1024).toFixed(0)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

  function updateFileState() {
    const chinese = document.body.dataset.lang === 'zh';
    const selectedFiles = fileInputs.flatMap(input => [...(input.files || [])]);
    const total = selectedFiles.reduce((sum, file) => sum + file.size, 0);
    fileInputs.forEach(input => {
      const display = document.querySelector(`[data-file-name="${input.id}"]`);
      if (display) {
        const names = [...(input.files || [])].map(file => file.name);
        display.textContent = names.length ? names.join(', ') : (chinese ? '未选择文件' : 'No file selected');
      }
    });
    if (total > maxBytes) {
      const size = formatSize(total);
      const message = chinese
        ? `附件总大小为 ${size}，合计不能超过 10 MB。`
        : `Attachments total ${size}. The maximum combined upload size is 10 MB.`;
      if (fileError) fileError.textContent = message;
      return false;
    }
    if (fileError) fileError.textContent = '';
    return true;
  }
  fileInputs.forEach(input => input.addEventListener('change', updateFileState));
  document.addEventListener('site-language-change', () => {
    updateHiddenFields();
    updateFileState();
  });

  form.addEventListener('submit', event => {
    updateHiddenFields();
    if (!updateFileState()) {
      event.preventDefault();
      fileError?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.querySelector('.lang-en').textContent = 'SENDING PROJECT INQUIRY';
      submitButton.querySelector('.lang-zh').textContent = '正在提交项目需求';
    }
  });

  updateHiddenFields();
  updateFileState();
})();

(() => {
  const form = document.getElementById('project-inquiry-form-element');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  if(params.get('submitted')==='1') document.getElementById('sent').hidden=false;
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

  const replyTo = byId('inquiry-reply-to');
  const contactDetails = byId('inquiry-contact-details');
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
  contactDetails.addEventListener('input',validateContactDetails);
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

  const factoryVisit = params.get('source') === 'factory-visit' && params.get('type') === 'manufacturing-project';
  if (factoryVisit) {
    byId('inquiry-default-title').hidden = true;
    byId('inquiry-visit-title').hidden = false;
    byId('inquiry-visit-hint').hidden = false;
    const visit = byId('inquiry-visit');
    visit.disabled = false;
    visit.hidden = false;
  }

  // The URL contains the preview settings. Files are restored separately.
  const fromPreview = params.get('source') === 'club-3d';
  const previewClubs = {
    driver: ['MG033 一号木', 'MG033 driver'],
    fairway: ['球道木', 'fairway wood'],
    hybrid: ['铁木杆', 'hybrid'],
    irons: ['铁杆', 'iron'],
    wedges: ['挖起杆', 'wedge'],
    putter: ['推杆', 'putter']
  };
  const previewOptions = {
    finish: {
      silver: ['银色杆头', 'Silver head finish'],
      graphite: ['石墨灰杆头', 'Graphite gray head finish'],
      champagne: ['香槟金杆头', 'Champagne gold head finish']
    },
    shaft: {
      black: ['黑色杆身', 'Black shaft'],
      steel: ['钢色杆身', 'Steel-colored shaft'],
      blue: ['蓝色杆身', 'Blue shaft']
    },
    grip: {
      green: ['绿色握把', 'Green grip'],
      black: ['黑色握把', 'Black grip'],
      red: ['红色握把', 'Red grip']
    },
    accent: {
      gold: ['金色点缀', 'Gold accents'],
      green: ['绿色点缀', 'Green accents'],
      red: ['红色点缀', 'Red accents'],
      silver: ['银色点缀', 'Silver accents']
    }
  };
  const colorParts = {
    finish: ['杆头', 'Head finish'],
    shaft: ['杆身', 'Shaft'],
    grip: ['握把', 'Grip'],
    accent: ['点缀', 'Accents']
  };
  const club = params.get('club');
  const previewClub = fromPreview && Object.hasOwn(previewClubs, club) ? previewClubs[club] : null;
  const logoPositions = {
    sole: ['杆底', 'Sole'], face: ['击球面', 'Clubface'],
    shaftUpper: ['杆身上段', 'Upper shaft'], shaftMid: ['杆身中段', 'Mid shaft'],
    shaftLower: ['杆身下段', 'Lower shaft'], grip: ['握把正面', 'Grip front'],
    gripBack: ['握把背面', 'Grip back']
  };
  if (['driver', 'fairway', 'hybrid'].includes(club)) logoPositions.crown = ['冠部', 'Crown'];
  else logoPositions.back = ['杆头背面', 'Clubhead back'];
  if (club === 'putter') logoPositions.top = ['杆头顶部', 'Clubhead top'];
  const logoFields = [
    { key: 'logoSize', zh: '缩放', en: 'Scale', min: 10, max: 300, unit: '%' },
    { key: 'logoX', zh: '水平偏移', en: 'Horizontal offset', min: -150, max: 150, unit: '%' },
    { key: 'logoY', zh: '垂直偏移', en: 'Vertical offset', min: -150, max: 150, unit: '%' },
    { key: 'logoAngle', zh: '旋转', en: 'Rotation', min: -180, max: 180, unit: '°' }
  ];

  function readLogoPlacements() {
    const placements = [];
    if (!previewClub) return placements;
    const used = new Set();
    for (const raw of params.getAll('mark')) {
      const [id, ...values] = raw.split(',');
      if (!Object.hasOwn(logoPositions, id) || used.has(id) || values.length !== logoFields.length) continue;
      if (!logoFields.every(({ min, max }, i) =>
        /^-?\d{1,3}$/.test(values[i]) && Number(values[i]) >= min && Number(values[i]) <= max)) continue;
      used.add(id);
      placements.push({ id, label: logoPositions[id], values: values.map(Number) });
    }
    // Older preview links used a single position and optional decimal adjustments.
    const legacy = params.get('logo');
    if (!params.has('mark') && (legacy === 'head' || legacy === 'grip')) {
      const label = legacy === 'head' ? ['杆头', 'Clubhead'] : ['握把', 'Grip'];
      const values = logoFields.map(({ key, min, max }) => {
        const raw = params.get(key);
        const value = Number(raw);
        return /^-?\d{1,3}(?:\.\d{1,2})?$/.test(raw) && value >= min && value <= max ? value : null;
      });
      placements.push({ label, values });
    }
    return placements;
  }
  const placements = readLogoPlacements();
  const logoHint = byId('inquiry-logo-hint');
  if (logoHint) logoHint.hidden = !placements.length;
  const brief = form.querySelector('textarea[name="project_description"]');
  let generatedBrief = '';

  function logoBrief(chinese) {
    return placements.map(({ id, label, values }) => {
      const parts = [chinese ? label[0] + ' LOGO' : label[1] + ' logo'];
      const tube = id && (id.startsWith('shaft') || id.startsWith('grip'));
      logoFields.forEach(({ zh, en, unit }, i) => {
        if (tube && i === 1) [zh, en] = ['沿杆偏移', 'Along'];
        if (tube && i === 2) [zh, en] = ['环向偏移', 'Around'];
        if (values[i] !== null) parts.push(`${chinese ? zh : en} ${values[i]}${unit}`);
      });
      return parts.join(' · ');
    }).join('\n');
  }

  function updateBrief() {
    // Keep user edits, including a deliberately cleared or restored draft.
    if (!brief || brief.value !== generatedBrief) return;
    const chinese = document.body.dataset.lang === 'zh';
    if (factoryVisit) {
      generatedBrief = chinese
        ? '我想预约到佛山工厂验厂，请联系我确认来访时间和可参观的生产工序。'
        : 'I would like to visit your factory in Foshan. Please contact me to confirm the date and which production areas I can visit.';
      brief.value = generatedBrief;
      return;
    }
    if (!previewClub) return;
    const choices = [];
    for (const [key, options] of Object.entries(previewOptions)) {
      const option = params.get(key);
      if (Object.hasOwn(options, option)) choices.push(options[option][chinese ? 0 : 1]);
      else if (/^#[0-9a-f]{6}$/i.test(option)) choices.push(`${colorParts[key][chinese ? 0 : 1]} ${option.toUpperCase()}`);
    }
    generatedBrief = [
      chinese ? `我想咨询${previewClub[0]}的定制方案。` : `I'm interested in a custom ${previewClub[1]}.`,
      choices.join(' · '),
      logoBrief(chinese),
      chinese ? '3D 外观预览仅供参考，具体配置待确认。' : 'The 3D preview shows appearance only. The final configuration is subject to confirmation.'
    ].filter(Boolean).join('\n');
    brief.value = generatedBrief;
    if (placements.length > 1) brief.rows = Math.max(brief.rows, 4 + placements.length * 2);
  }

  const requestedProjectType = params.get('type') || '';
  const projectType = projectAliases[requestedProjectType] || requestedProjectType;
  const product = fromPreview ? '' : params.get('product') || '';
  const category = fromPreview ? '' : params.get('category') || '';
  let referrerPath = 'direct';
  try { if (document.referrer) referrerPath = new URL(document.referrer).pathname; } catch (_) {}
  const source = params.get('source') || referrerPath;
  const categoryValue = categoryLabels[category.toLowerCase()] || category;

  if (projectSelect && (!projectSelect.value || !(fromPreview || factoryVisit)) && projectType && [...projectSelect.options].some(option => option.value === projectType)) {
    projectSelect.value = projectType;
  }
  if (product) {
    const productInput = byId('inquiry-product-reference');
    if (productInput) productInput.value = product;
    if (productHidden) productHidden.value = product;
  }
  const categoryOptions = [...form.querySelectorAll('input[name="product_category_option"]')];
  const categoryToSelect = previewClub && !categoryOptions.some(input => input.checked)
    ? categoryLabels[club] : categoryValue;
  if (categoryToSelect) {
    if (categoryHidden) categoryHidden.value = categoryToSelect;
    const matching = categoryOptions.find(input => input.value.toLowerCase() === categoryToSelect.toLowerCase());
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
    if (categoryHidden && (fromPreview || !categoryHidden.value)) categoryHidden.value = selectedCategories.join(', ') || categoryToSelect || '';
    if (productHidden && !productHidden.value) productHidden.value = byId('inquiry-product-reference')?.value || '';
    if (subject) subject.value = `${factoryVisit ? 'Factory Visit Request' : 'New Project Inquiry'} | ${selectedTypeLabel || 'General'} | PGM × YIBANG`;
    const language = document.body.dataset.lang || 'en';
    if (languageHidden) languageHidden.value = language;
    if (nextUrl) {
      const url = new URL('contact.html?submitted=1#sent', window.location.href);
      url.searchParams.set('lang', language);
      nextUrl.value = url.href;
    }
  }

  projectSelect?.addEventListener('change', updateHiddenFields);
  categoryOptions.forEach(input => {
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
    const selectedFiles = fileInputs.filter(input=>!input.disabled).flatMap(input => [...(input.files || [])]);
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
    updateBrief();
    updateHiddenFields();
    updateFileState();
  });

  const draft=params.get('draft');
  let preparing=false;
  async function loadDraft(){
    if(!previewClub||!draft)return;
    preparing=true;
    submitButton.disabled=true;
    const box=byId('club-attachments');
    box.hidden=false;
    if(logoHint)logoHint.hidden=true;
    try{
      if(sessionStorage.getItem('pgm-rfq')!==draft)throw Error('Draft unavailable');
      const files=await window.clubFiles();
      const rows=document.createDocumentFragment(),inputs=[];
      files.forEach(({file,label},i)=>{
        const row=document.createElement('label');
        const include=document.createElement('input');
        include.type='checkbox';include.checked=true;
        const attachment=document.createElement('input');
        attachment.type='file';attachment.hidden=true;
        attachment.name=i?'logo_'+i:'custom_preview';
        const dt=new DataTransfer();dt.items.add(file);attachment.files=dt.files;
        if(!attachment.files.length)throw Error('Missing file');
        const placement=document.createElement('input');
        placement.type='hidden';placement.name=attachment.name+'_info';
        placement.value=file.name+(label?' — '+label:'');
        include.onchange=()=>{
          placement.disabled=attachment.disabled=!include.checked;
          updateFileState();
        };
        const img=document.createElement('img');
        img.src=URL.createObjectURL(file);
        const caption=document.createElement('span');
        caption.textContent=(label?label+' · ':'')+file.name+' ('+formatSize(file.size)+')';
        if(!i){
          const a=document.createElement('a');
          a.href=img.src;a.target='_blank';a.rel='noopener';
          a.append(img);rows.append(a);
        }
        row.append(include);
        if(i)row.append(img);
        row.append(caption);
        rows.append(row,attachment,placement);
        inputs.push(attachment);
      });
      box.append(rows);fileInputs.push(...inputs);
      byId('draft-ready').hidden=false;
    }catch{
      byId('draft-error').hidden=false;
    }finally{
      byId('draft-loading').hidden=true;
      preparing=false;submitButton.disabled=false;updateFileState();
    }
  }
  loadDraft();

  form.addEventListener('submit', event => {
    if(!validateContactDetails()){event.preventDefault();contactDetails.reportValidity();return;}
    if(preparing){event.preventDefault();return;}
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

  updateBrief();
  updateHiddenFields();
  updateFileState();
})();

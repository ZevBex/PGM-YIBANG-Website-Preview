(() => {
  const html = document.documentElement;
  html.classList.add('js-ready');

  const stageData = [
    {
      image: 'product-development-meeting.webp',
      alt: 'Golf club project briefing and development meeting',
      enTitle: 'Define the project.',
      zhTitle: '明确项目需求。',
      enCopy: 'Align the club category, target market, intended player, product requirements and expected project scope.',
      zhCopy: '明确球杆类别、目标市场、目标使用者、产品要求与预期项目范围。',
      enOutput: 'PROJECT BRIEF / INITIAL REQUIREMENTS',
      zhOutput: '项目需求 / 初步要求'
    },
    {
      image: 'Translate the brief into engineering.jpg',
      alt: 'Engineer working on a 3D model of a golf club head',
      enTitle: 'Translate the brief into engineering.',
      zhTitle: '将需求转化为工程方案。',
      enCopy: 'Review drawings, product structure, component direction and technical details. Where needed, develop 2D drawings and 3D models for further evaluation.',
      zhCopy: '评估图纸、产品结构、部件方向与技术细节；根据项目需要开展 2D 工程图与 3D 建模。',
      enOutput: 'ENGINEERING REVIEW / DEVELOPMENT DIRECTION',
      zhOutput: '工程评估 / 开发方向'
    },
    {
      image: '3D printing.webp',
      alt: '3D printing for golf club sample development',
      enTitle: 'Develop and review the sample.',
      zhTitle: '开发并评估样品。',
      enCopy: 'Coordinate sample development and review the proposed construction, components, appearance and specifications against the agreed project brief.',
      zhCopy: '协调样品开发，并依据已确认的项目需求评估产品结构、部件、外观及规格。',
      enOutput: 'SAMPLE REVIEW / SPECIFICATION CONFIRMATION',
      zhOutput: '样品评估 / 规格确认'
    },
    {
      image: 'Build, match and evaluate.jpg',
      alt: 'Golf club assembly and production work',
      enTitle: 'Build, match and evaluate.',
      zhTitle: '组装、匹配与评估。',
      enCopy: 'Complete the agreed assembly work, including shaft preparation, head bonding, grip fitting and club matching where applicable.',
      zhCopy: '根据项目要求完成杆身准备、杆头粘接、握把安装及整套球杆匹配等组装工作。',
      enOutput: 'ASSEMBLY / BUILD EVALUATION',
      zhOutput: '组装 / 成品评估'
    },
    {
      image: 'Confirm quality before delivery.jpg',
      alt: 'Golf club quality control measurement',
      enTitle: 'Confirm quality before delivery.',
      zhTitle: '确认品质后交付。',
      enCopy: 'Review the agreed checkpoints such as head weight, loft / lie, club length, swing weight and appearance before the confirmed delivery arrangement.',
      zhCopy: '在确认的交付安排前，检查杆头重量、Loft / Lie、杆长、挥重及外观等约定项目。',
      enOutput: 'QUALITY REVIEW / DELIVERY READINESS',
      zhOutput: '品质检验 / 交付准备'
    }
  ];

  const buttons = [...document.querySelectorAll('.oem-stage')];
  const image = document.getElementById('oem-stage-image');
  const index = document.getElementById('oem-stage-index');
  const title = document.getElementById('oem-stage-title');
  const copy = document.getElementById('oem-stage-copy');
  const output = document.getElementById('oem-stage-output');
  let active = 0;

  function renderStage(next, animate = true) {
    if (!stageData[next]) return;
    active = next;
    const stage = stageData[next];
    buttons.forEach((button, i) => {
      const selected = i === next;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });

    const apply = () => {
      if (image) {
        image.src = `assets/images/${stage.image}`;
        image.alt = stage.alt;
      }
      if (index) index.textContent = `STAGE 0${next + 1} / 05`;
      if (title) title.innerHTML = `<span class="lang-en">${stage.enTitle}</span><span class="lang-zh">${stage.zhTitle}</span>`;
      if (copy) copy.innerHTML = `<span class="lang-en">${stage.enCopy}</span><span class="lang-zh">${stage.zhCopy}</span>`;
      if (output) output.innerHTML = `<span class="lang-en">${stage.enOutput}</span><span class="lang-zh">${stage.zhOutput}</span>`;
    };

    if (animate && image) {
      image.style.opacity = '0.2';
      window.setTimeout(() => {
        apply();
        image.style.opacity = '1';
      }, 140);
    } else {
      apply();
    }
  }

  buttons.forEach(button => {
    button.addEventListener('click', () => renderStage(Number(button.dataset.stage)));
    button.addEventListener('keydown', event => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let next = active;
      if (event.key === 'ArrowRight') next = (active + 1) % buttons.length;
      if (event.key === 'ArrowLeft') next = (active + buttons.length - 1) % buttons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = buttons.length - 1;
      buttons[next]?.focus();
      renderStage(next);
    });
  });

  renderStage(0, false);

  const revealTargets = document.querySelectorAll('.oem-reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach(target => observer.observe(target));
  } else {
    revealTargets.forEach(target => target.classList.add('is-visible'));
  }
})();

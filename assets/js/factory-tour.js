(() => {
  'use strict';
  const root = document.querySelector('.ft-tour');
  const data = window.factoryTour;
  if (!root || !data) return;
  const {stations} = data;
  const find = selector => document.querySelector(selector);
  const make = (tag, cls) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    return el;
  };
  const num = n => String(n).padStart(2, '0');
  const en = () => document.body.dataset.lang === 'en';
  const local = pair => pair[en() ? 1 : 0];
  const src = name => 'assets/images/' + name.split('/').map(encodeURIComponent).join('/');
  function pair(element, values) {
    element.replaceChildren(...['zh','en'].map((lang,i) => {
      const span = make('span','lang-' + lang);
      span.textContent = values[i];
      return span;
    }));
  }
  function button(cls) {
    const el = make('button',cls);
    el.type = 'button';
    return el;
  }
  // Optional, owner-supplied material. Empty fields never create visible placeholders.
  const facts = find('#factory-facts');
  for (const [zh,english,value,translation] of data.facts) {
    if (!value) continue;
    const item = make('div'), dt = make('dt'), dd = make('dd');
    pair(dt, [zh,english]);
    pair(dd, [value,translation || value]);
    item.append(dt,dd);
    facts.append(item);
    facts.hidden = false;
  }
  function extraPhotos(container, photos) {
    if (!photos.length) return;
    container.replaceChildren();
    container.classList.add('ft-extras');
    container.hidden = false;
    photos.forEach(([file,zh,english]) => {
      const b = button('ft-photo'), img = make('img');
      b.dataset.picture = '';
      img.alt = '';
      img.loading = 'lazy';
      img.src = src(file);
      const caption = make('span','ft-photo-title'), icon = make('span','ft-expand');
      pair(caption,[zh,english]);
      icon.setAttribute('aria-hidden','true');
      b.append(img,caption,icon);
      container.append(b);
    });
  }
  const panorama = find('#factory-panorama');
  extraPhotos(panorama, data.panorama);
  extraPhotos(find('#factory-delivery'), data.shipping);
  if (data.film) {
    const video = make('video');
    video.controls = video.playsInline = true;
    video.preload = 'metadata';
    video.src = data.film;
    panorama.hidden = false;
    panorama.append(video);
  }

  const tabs = find('.ft-tabs'), thumbs = find('.ft-thumbs');
  const cover = find('.ft-cover'), next = find('.ft-next');
  const viewer = find('.ft-lightbox');
  const gallery = find('#processing');
  let current = stations.findIndex(s => s.id === 'finishing');
  if (current < 0) current = 0;
  let photo = 0, enlarged = [], position = 0;
  const station = () => stations[current];
  function updateLabels() {
    tabs.setAttribute('aria-label', en() ? 'Production stages' : '选择生产工序');
    thumbs.setAttribute('aria-label', en() ? 'Workshop photos' : '选择车间照片');
    for (const b of document.querySelectorAll('[data-picture]')) {
      const caption = b.querySelector('.ft-photo-title .lang-' + (en() ? 'en' : 'zh'));
      b.setAttribute('aria-label', (en() ? 'Enlarge photo · ' : '放大照片 · ') + caption.textContent);
    }
    Array.from(thumbs.children).forEach((b,i) => {
      b.title = local(station().photos[i].slice(1));
      b.setAttribute('aria-label', b.title);
    });
    if (viewer.open) drawLarge();
  }
  function showPhoto(index) {
    const photos = station().photos;
    photo = (index + photos.length) % photos.length;
    const [file,zh,english] = photos[photo];
    cover.querySelector('img').src = src(file);
    cover.querySelector('b').textContent = num(photo+1) + ' / ' + num(photos.length);
    pair(cover.querySelector('[data-caption]'),[zh,english]);
    Array.from(thumbs.children).forEach((el,i) => el.setAttribute('aria-pressed',String(i === photo)));
    updateLabels();
  }
  function choose(index) {
    current = (index + stations.length) % stations.length;
    const item = station();
    Array.from(tabs.children).forEach((el,i) => el.setAttribute('aria-pressed',String(i === current)));
    for (const el of gallery.querySelectorAll('[data-station]')) {
      const value = item[el.dataset.station];
      if (Array.isArray(value)) pair(el,value);
      else el.textContent = value;
    }
    thumbs.replaceChildren();
    item.photos.forEach(([file],i) => {
      const b = button(), img = make('img');
      img.alt = '';
      img.loading = 'lazy';
      img.src = src(file);
      b.append(img);
      b.addEventListener('click',() => showPhoto(i));
      thumbs.append(b);
    });
    const upcoming = stations[(current + 1) % stations.length].label;
    pair(next,['下一站 · ' + upcoming[0],'Next · ' + upcoming[1]]);
    next.hidden = false;
    showPhoto(0);
  }
  stations.forEach((s,i) => {
    const b = button(), n = make('span'), label = make('span');
    n.textContent = num(i+1);
    n.setAttribute('aria-hidden','true');
    pair(label,s.label);
    b.append(n,label);
    b.addEventListener('click',() => choose(i));
    tabs.append(b);
  });
  document.querySelector('[data-inspection]')?.addEventListener('click', () => choose(stations.findIndex(s => s.id === 'inspection')));
  function moveToStation(index) {
    choose(index);
    tabs.children[current].focus({preventScroll:true});
    gallery.scrollIntoView({block:'start'});
  }
  next.addEventListener('click',() => moveToStation(current+1));
  for (const row of [tabs,thumbs]) {
    row.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      if (row === tabs) choose(current + delta);
      else showPhoto(photo + delta);
      row.children[row === tabs ? current : photo].focus({preventScroll:true});
    });
  }

  // Both the tour and the editorial sections open in the same native modal.
  function drawLarge() {
    const {url,label} = enlarged[position];
    const img = viewer.querySelector('img');
    img.src = url;
    img.alt = label;
    find('#ft-lightbox-caption').textContent = num(position+1) + ' / ' + num(enlarged.length) + '   ·   ' + label;
    viewer.querySelectorAll('[data-delta]').forEach(b => b.hidden = enlarged.length === 1);
  }
  function turn(delta) {
    position = (position + delta + enlarged.length) % enlarged.length;
    drawLarge();
  }
  for (const b of document.querySelectorAll('[data-picture]')) {
    b.setAttribute('aria-haspopup','dialog');
    b.addEventListener('click',() => {
      if (b === cover) {
        enlarged = station().photos.map(([file,...names]) => ({url:src(file),label:local(names)}));
        position = photo;
      } else {
        const group = [...b.closest('section').querySelectorAll('[data-picture]:not(.ft-cover)')];
        enlarged = group.map(el => ({
          url:el.querySelector('img').src,
          label:el.querySelector('.ft-photo-title .lang-' + (en()?'en':'zh')).textContent
        }));
        position = group.indexOf(b);
      }
      drawLarge();
      viewer.showModal();
    });
  }
  viewer.querySelectorAll('[data-delta]').forEach(b => b.addEventListener('click',() => turn(Number(b.dataset.delta))));
  viewer.querySelector('.ft-close').addEventListener('click',() => viewer.close());
  viewer.addEventListener('click',e => {if (e.target === viewer) viewer.close();});
  viewer.addEventListener('keydown',e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      turn(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  function swipe(el, change) {
    let start;
    el.addEventListener('touchstart',e => {start = e.touches.length === 1 ? e.touches[0] : null;},{passive:true});
    el.addEventListener('touchcancel',() => {start = null;});
    el.addEventListener('touchend',e => {
      if (!start) return;
      const end = e.changedTouches[0], dx = start.clientX - end.clientX, dy = start.clientY - end.clientY;
      start = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)*1.5) {
        if (e.cancelable) e.preventDefault();
        change(Math.sign(dx));
      }
    },{passive:false});
  }
  swipe(cover,delta => showPhoto(photo+delta));
  swipe(viewer.querySelector('img'), turn);
  document.addEventListener('site-language-change',updateLabels);
  // Keep the fixed shortcuts off small photo and zoom controls.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      document.body.classList.toggle('tour-in-view', entry.isIntersecting);
    }, {rootMargin:'0px 0px -52px'}).observe(root.parentElement);
  }
  choose(current);
})();


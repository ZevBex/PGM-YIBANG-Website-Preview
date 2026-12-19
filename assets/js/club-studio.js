(() => {
  'use strict';
  const root=document.querySelector('#club-studio');
  if (!root) return;
  const clubs={
    driver:['一号木','Driver'], fairway:['球道木','Fairway wood'], hybrid:['铁木杆','Hybrid'],
    irons:['铁杆','Iron'], wedges:['挖起杆','Wedge'], putter:['推杆','Putter']
  };
  const options={
    finish:{label:['杆头表面','Head finish'],values:{
      silver:['银色','Silver','#d3d6d7'],graphite:['石墨灰','Graphite gray','#575f66'],champagne:['香槟金','Champagne gold','#d8b986']}},
    accent:{label:['点缀','Accents'],values:{
      gold:['金色','Gold','#e8ac46'],green:['绿色','Green','#278660'],red:['红色','Red','#d53a34'],silver:['银色','Silver','#c3cdd1']}},
    shaft:{label:['杆身','Shaft'],values:{
      black:['黑色','Black','#23282e'],steel:['钢色','Steel','#aebec9'],blue:['蓝色','Blue','#305f9b']}},
    grip:{label:['握把','Grip'],values:{
      green:['绿色','Green','#24674c'],black:['黑色','Black','#302f32'],red:['红色','Red','#b5302a']}}
  };
  const params=new URLSearchParams(location.search);
  const pick=(choices,key)=>Object.hasOwn(choices,params.get(key))?params.get(key):Object.keys(choices)[0];
  const config={club:pick(clubs,'club')};
  const validHex=value=>/^#[0-9a-f]{6}$/i.test(value);
  for(const [key,{values}] of Object.entries(options)){
    const value=params.get(key);
    config[key]=validHex(value)?value.toUpperCase():pick(values,key);
  }
  const colorValue=key=>options[key].values[config[key]]?.[2]||config[key];
  const colorName=(key,lang)=>options[key].values[config[key]]?.[lang]||config[key];
  const parts={head:['杆头','Head'],shaft:['杆身','Shaft'],grip:['握把','Grip']};
  const positions={
    sole:['杆底','Sole'],crown:['冠部','Crown'],face:['击球面','Face'],
    back:['背面','Back'],top:['顶部','Top'],
    shaftUpper:['上段','Upper'],shaftMid:['中段','Middle'],shaftLower:['下段','Lower'],
    grip:['正面','Front'],gripBack:['背面','Back']
  };
  const defaults={size:100,x:0,y:0,angle:0};
  const ranges={
    size:[['大小','Size'],10,300], x:[['水平','Horizontal'],-150,150],
    y:[['垂直','Vertical'],-150,150], angle:[['旋转','Angle'],-180,180]
  };
  // Each club keeps its own placements for the lifetime of this page.
  // Only the decoded image can be shared. No two sliders edit the same object.
  const designs={};
  function design(){
    if(!designs[config.club]){
      const head=['driver','fairway','hybrid'].includes(config.club)?['sole','crown','face']
        :config.club==='putter'?['back','sole','top','face']:['back','sole','face'];
      designs[config.club]={
        marks:{},part:'head',chosen:{head:head[0],shaft:'shaftMid',grip:'grip'},
        groups:{head,shaft:['shaftUpper','shaftMid','shaftLower'],grip:['grip','gripBack']}
      };
    }
    return designs[config.club];
  }
  const current=()=>design().chosen[design().part];
  const currentView=()=>current()==='face'?'face':design().part;
  const currentMark=()=>design().marks[current()];
  let loadId=0;
  const pair=([zh,en])=>'<span class="lang-zh">'+zh+'</span><span class="lang-en">'+en+'</span>';
  const language=()=>document.body.dataset.lang==='en'?1:0;
  const path={
    spin:'M8 5l11 7-11 7z',stop:'M8 5v14M16 5v14',
    reset:'M3 10a9 9 0 1 1 1.6 7M3 4v6h6',in:'M5 12h14M12 5v14',out:'M5 12h14',
    save:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
    arrow:'M3 12h18m-7-7 7 7-7 7',pan:'M4 8l-2 4 2 4M20 8l2 4-2 4M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M12 2v20'
  };
  const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path[k]+'"/></svg>';
  const views={head:['杆头','Head'],face:['杆面','Face'],shaft:parts.shaft,grip:parts.grip,full:['整杆','Full club']};
  const tools={pan:['平移模型','Pan model'],spin:['自动旋转','Auto-rotate'],stop:['停止旋转','Stop rotation'],reset:['恢复视角','Reset view'],out:['缩小','Zoom out'],in:['放大','Zoom in']};
  const switches=(dict,attr)=>Object.entries(dict).map(([id,name])=>
    '<button type="button" data-'+attr+'="'+id+'">'+pair(name)+'</button>').join('');
  const rows=Object.entries(options).map(([key,{label,values}])=>`
    <fieldset class="cs-row">
      <legend>${pair(label)}<span class="cs-color-name" data-value="${key}"></span></legend>
      <input class="cs-hex" data-hex="${key}" autocomplete="off" maxlength="7" spellcheck="false" value="${colorValue(key).toUpperCase()}">
      <div class="cs-palette">${Object.entries(values).map(([id,[zh,en,color]])=>`
        <label class="cs-swatch" style="--tone:${color}">
          <input type="radio" name="cs-${key}" data-option="${key}" value="${id}" ${config[key]===id?'checked':''}>
          <span aria-hidden="true"></span><span class="sr-only">${pair([zh,en])}</span>
        </label>`).join('')}
        <label class="cs-custom"><input type="color" data-color="${key}" value="${colorValue(key)}"><span>+</span></label>
      </div>
    </fieldset>`).join('');
  const logoPanel=`<div id="cs-branding" hidden>
    <div class="cs-locations">
      <div class="cs-target" role="group">${switches(parts,'target')}</div>
      <div class="cs-surfaces" role="group"></div>
    </div>
    <label class="cs-upload">
      <input type="file" accept="image/png,image/jpeg,image/webp" id="cs-logo">
      <span class="cs-add-mark" aria-hidden="true">+</span>
      <span class="cs-thumb" hidden></span>
      <span><b class="cs-upload-label"></b><small>PNG / JPG / WebP · 10 MB</small></span>
    </label>
    <div class="cs-logo-msg" role="status"></div>
    <div class="cs-reuse" hidden>
      <span>${pair(['复用图案','Reuse art'])}</span><div></div>
    </div>
    <div class="cs-print-controls" hidden>
      ${Object.entries(ranges).map(([key,[title,min,max]])=>`
        <label class="cs-slider"><span class="cs-axis">${pair(title)}</span>
          <input type="range" min="${min}" max="${max}" value="${defaults[key]}" data-setting="${key}">
          <output></output>
        </label>`).join('')}
      <div class="cs-brand-actions">
        <button type="button" data-mark="reset">${pair(['重置此处','Reset placement'])}</button>
        <button type="button" data-mark="remove">${pair(['移除此处 LOGO','Remove logo'])}</button>
      </div>
    </div>
    <div class="cs-guide">
      <span class="cs-count" role="status"></span>
      <p class="cs-privacy">${pair(['单指拖动 LOGO，双指捏合或张开调整大小。电脑端可用滚轮调整大小。拖动空白处旋转球杆。咨询时自动带入原图和效果图。','Drag a logo to move it. Pinch or scroll over it to resize. Drag elsewhere to rotate. Your inquiry includes originals and previews.'])}</p>
    </div>
  </div>`;
  root.innerHTML=`<div class="cs-inner">
    <div class="cs-title"><div><p>CLUB CONFIGURATOR</p><h2 id="cs-heading">${pair(['3D 球杆定制','Customize your club'])}</h2></div>
    <button class="cs-save" type="button" disabled>${icon('save')}${pair(['保存效果图','Save preview'])}</button></div>
    <div class="cs-choices" role="group">${switches(clubs,'club')}</div>
    <div class="cs-layout">
      <div class="cs-stage">
        <canvas class="cs-canvas" tabindex="0"></canvas>
        <div class="cs-status" role="status">${pair(['正在载入 3D 模型…','Loading 3D model…'])}</div>
        <div class="cs-top"><div class="cs-model"></div><div class="cs-views" role="group">${switches(views,'view')}</div></div>
        <div class="cs-tools">
          <span class="cs-hint">${pair(['拖动旋转 · 双指缩放','Drag to orbit · Pinch to zoom'])}</span>
          <div>${['pan','spin','out','in','reset'].map(k=>'<button type="button" data-tool="'+k+'">'+icon(k)+'</button>').join('')}</div>
        </div>
      </div>
      <div class="cs-form">
      <div class="cs-panels">${switches({paint:['自定义配色','Colors'],branding:['LOGO 定制','Your logo']},'panel')}</div>
      <div id="cs-paint">${rows}</div>
      ${logoPanel}
      <a class="cs-quote">${pair(['带此配置咨询','Inquire about this build'])}${icon('arrow')}</a></div>
    </div>
    <p class="cs-note">${pair(['MG033 一号木杆头基于工程文件建模，打击面与底部外观为定制示意。所有配置以确认样品为准。','The MG033 driver head is based on CAD data, with an illustrative face insert and sole finish. All configurations are subject to sample approval.'])}</p>
  </div>`;
  const find=sel=>root.querySelector(sel), all=sel=>root.querySelectorAll(sel);
  const canvas=find('canvas'),status=find('.cs-status');
  let view='head',viewer,rotating=false,failed=false,moveMode=false;
  find('[data-panel="branding"]').disabled=true;
  function move(value){
    moveMode=value;
    find('[data-tool="pan"]').setAttribute('aria-pressed',String(value));
    canvas.classList.toggle('cs-moving',value);
    find('.cs-hint').innerHTML=pair(value?['拖动平移 · 双指缩放','Drag to pan · Pinch to zoom']:['拖动旋转 · 双指缩放','Drag to orbit · Pinch to zoom']);
  }
  move(false);
  function label(el,names){
    el.setAttribute('aria-label',names[language()]);
  }
  function updateTools(){
    for(const btn of all('[data-tool]')){
      const action=btn.dataset.tool==='spin'&&rotating?'stop':btn.dataset.tool;
      label(btn,tools[action]);btn.title=tools[action][language()];
    }
  }
  function rotate(value){
    if(rotating===value)return;
    rotating=value;
    find('[data-tool="spin"]').innerHTML=icon(value?'stop':'spin');
    viewer?.play(value);updateTools();
  }
  function sync(){
    const lang=language();
    label(find('.cs-choices'),['球杆类型','Club type']);
    label(find('.cs-views'),['查看部位','View']);
    label(canvas,[clubs[config.club][0]+' 3D 模型，方向键旋转，加减键缩放',clubs[config.club][1]+' 3D model. Arrow keys rotate, plus and minus zoom.']);
    for(const b of all('[data-club]')) b.setAttribute('aria-pressed',String(b.dataset.club===config.club));
    for(const b of all('[data-view]')) b.setAttribute('aria-pressed',String(b.dataset.view===view));
    find('.cs-model').textContent=(config.club==='driver'?'MG033  /  ':'')+clubs[config.club][1].toUpperCase();
    const colors={};
    for(const [key,{values}] of Object.entries(options)){
      const hex=colorValue(key);
      const custom=validHex(config[key]);
      const code=find('[data-hex="'+key+'"]'), picker=find('[data-color="'+key+'"]');
      label(code,[options[key].label[0]+' HEX 色号',options[key].label[1]+' hex code']);
      label(picker,['自选'+options[key].label[0]+'颜色','Custom '+options[key].label[1].toLowerCase()+' color']);
      picker.parentNode.title=picker.getAttribute('aria-label');
      picker.value=hex;
      picker.parentNode.classList.toggle('active',custom);
      picker.parentNode.style.setProperty('--tone',hex);
      if(document.activeElement!==code)code.value=hex.toUpperCase();
      find('[data-value="'+key+'"]').textContent=custom?['自定义','Custom'][lang]:values[config[key]][lang];
      colors[key]=hex;
    }
    all('[data-option]').forEach(el=>{
      el.checked=config[el.dataset.option]===el.value;
      el.parentNode.title=options[el.dataset.option].values[el.value][lang];
    });
    syncLogo();
    updateTools();
    viewer?.setConfig(config,colors,view,design().marks,branding()||currentMark()?current():undefined);
    if(failed) find('.cs-poster').src='assets/images/preview-'+config.club+'.webp';
  }
  function branding(){return !find('#cs-branding').hidden;}
  function changeView(next){
    view=next;rotate(false);move(false);
    viewer?.setView(view,view===currentView()&&(branding()||currentMark())?current():undefined);
    all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
  }
  function clearMessage(){
    loadId++;
    find('.cs-logo-msg').textContent='';
  }
  function selectClub(id){
    if(!Object.hasOwn(clubs,id))return;
    clearMessage();
    config.club=id;rotate(false);move(false);view=branding()||currentMark()?currentView():'head';
    sync();
    viewer?.setView(view,branding()||currentMark()?current():undefined);
  }
  function selectPosition(part,id){
    clearMessage();
    const d=design();
    d.part=part;
    if(id)d.chosen[part]=id;
    syncLogo();changeView(currentView());
  }
  function selectView(next){
    if(!branding()||next==='full'){changeView(next);return;}
    const d=design();
    if(next==='face')selectPosition('head','face');
    else if(next==='head'&&d.chosen.head==='face')selectPosition('head',d.groups.head[0]);
    else selectPosition(next);
  }
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const {club,view:next,tool,target,position,mark,panel}=b.dataset;
    if(panel)setPanel(panel);
    if(target)selectPosition(target);
    if(position)selectPosition(design().part,position);
    if(mark)resetLogo(mark==='remove');
    if(tool==='pan'){rotate(false);move(!moveMode);}
    if(club)selectClub(club);
    if(next)selectView(next);
    if(tool==='spin'&&viewer)rotate(!rotating);
    if(tool==='reset')changeView(view);
    if(tool==='in'||tool==='out')viewer?.magnify(tool==='in'?1.2:1/1.2);
  });
  function setPanel(tab){
    all('[data-panel]').forEach(btn=>btn.setAttribute('aria-pressed',String(tab===btn.dataset.panel)));
    find('#cs-paint').hidden=tab!=='paint';
    find('#cs-branding').hidden=tab!=='branding';
    if(tab==='branding')selectView(view==='full'?currentView():view);
  }
  function setColor(key,value){
    config[key]=value;
    const focus={finish:'head',grip:'grip',shaft:'shaft',accent:'head'}[key];
    if(view!==focus && !(key==='finish' && view==='face'))changeView(focus);
    sync();
  }
  function editHex(input,commit=false){
    const key=input.dataset.hex;
    const value='#'+input.value.trim().replace(/^#/,'').toUpperCase();
    if(validHex(value)){
      if(config[key]!==value && colorValue(key).toUpperCase()!==value)setColor(key,value);
    }
    if(commit)input.value=colorValue(key).toUpperCase();
  }
  root.addEventListener('input',e=>{
    const el=e.target;
    if(el.dataset.color)setColor(el.dataset.color,el.value.toUpperCase());
    if(el.dataset.hex)editHex(el);
    if(el.dataset.setting&&currentMark()){
      currentMark()[el.dataset.setting]=el.valueAsNumber;
      if(view!==currentView())changeView(currentView());
      rotate(false);viewer.setMarks(design().marks);syncValues();
    }
  });
  root.addEventListener('focusout',e=>{
    if(e.target.dataset.hex)editHex(e.target,true);
  });
  root.addEventListener('keydown',e=>{
    if(e.target.dataset.hex&&e.key==='Enter')e.target.blur();
  });
  function syncValues(){
    const mark=currentMark()||defaults;
    for(const el of all('[data-setting]')){
      const key=el.dataset.setting;
      el.value=mark[key];
      el.nextElementSibling.textContent=el.value+(key==='angle'?'°':'%');
    }
    const query=new URLSearchParams({source:'club-3d',...config,lang:language()?'en':'zh'});
    for(const [id,{size,x,y,angle}] of Object.entries(design().marks)){
      query.append('mark',[id,size,x,y,angle].join(','));
    }
    find('.cs-quote').href='contact.html?'+query+'#project-inquiry-form';
  }
  function reuseOptions(){
    const row=find('.cs-reuse'),list=row.querySelector('div');
    list.replaceChildren();
    // Offer the current club's artwork first, then the other designs.
    const images=new Set();
    for(const d of new Set([design(),...Object.values(designs)])){
      for(const mark of Object.values(d.marks))images.add(mark.image);
    }
    row.hidden=!!currentMark()||!images.size;
    if(row.hidden)return;
    for(const image of images){
      const button=document.createElement('button');
      button.type='button';
      const n=list.childElementCount+1;
      label(button,['复用图案 '+n,'Reuse artwork '+n]);
      button.title=button.getAttribute('aria-label');
      const thumb=document.createElement('canvas');
      const scale=100/Math.max(image.width,image.height);
      thumb.width=Math.max(1,Math.round(image.width*scale));
      thumb.height=Math.max(1,Math.round(image.height*scale));
      thumb.getContext('2d').drawImage(image,0,0,thumb.width,thumb.height);
      button.append(thumb);
      button.addEventListener('click',()=>attachLogo(image));
      list.append(button);
    }
  }
  function syncLogo(){
    const lang=language(),{part,groups,marks}=design();
    const image=currentMark()?.image;
    const count=Object.keys(marks).length;
    label(find('.cs-target'),['LOGO 部位','Logo part']);
    label(find('.cs-surfaces'),['LOGO 位置','Logo position']);
    find('.cs-print-controls').hidden=!image;
    find('.cs-thumb').hidden=!image;
    find('.cs-add-mark').hidden=!!image;
    if(find('.cs-thumb').firstChild!==image)find('.cs-thumb').replaceChildren(...(image?[image]:[]));
    const action=image?['更换 LOGO','Replace logo']:['上传 LOGO','Upload logo'];
    find('.cs-upload-label').textContent=action[lang];
    const site=parts[part][lang]+' · '+positions[current()][lang];
    find('#cs-logo').setAttribute('aria-label',action[lang]+' · '+site);
    find('.cs-count').textContent=count?['已添加 '+count+' 处 · 各位置可独立调整',count+' placement'+(count>1?'s':'')+' · Edit each separately'][lang]
      :['可在多个位置分别添加 LOGO','Add a logo to each position independently'][lang];
    find('[data-panel="branding"]').classList.toggle('has-logo',count>0);
    function styleButton(button,active,placed,name){
      button.setAttribute('aria-pressed',String(active));
      button.classList.toggle('cs-placed',placed);
      button.setAttribute('aria-label',name[lang]+(placed?['，已添加图案',', artwork added'][lang]:''));
    }
    all('[data-target]').forEach(btn=>{
      const id=btn.dataset.target;
      styleButton(btn,id===part,groups[id].some(key=>!!marks[key]),parts[id]);
    });
    const row=find('.cs-surfaces');
    const key=groups[part].join(',');
    if(row.dataset.options!==key){
      row.dataset.options=key;
      row.innerHTML=switches(Object.fromEntries(groups[part].map(id=>[id,positions[id]])),'position');
    }
    all('[data-position]').forEach(btn=>{
      const id=btn.dataset.position;
      styleButton(btn,id===current(),!!marks[id],positions[id]);
    });
    for(const key of ['x','y']){
      const axis=key==='x'?['沿杆','Along']:['环向','Around'];
      find('[data-setting="'+key+'"]').previousElementSibling.textContent=(part==='head'?ranges[key][0]:axis)[lang];
    }
    syncValues();reuseOptions();
  }
  function refreshMarks(){
    clearMessage();
    syncLogo();viewer?.setMarks(design().marks);changeView(currentView());
  }
  function attachLogo(image){
    design().marks[current()]={...defaults,...currentMark(),image};
    refreshMarks();
  }
  function resetLogo(remove){
    if(remove)delete design().marks[current()];
    else Object.assign(currentMark(),defaults);
    refreshMarks();
  }
  find('#cs-logo').addEventListener('change',async e=>{
    const file=e.target.files[0];
    if(!file)return;
    e.target.value='';
    const request=++loadId, message=find('.cs-logo-msg');
    if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10*1024*1024){
      message.innerHTML=pair(['请选用 10 MB 以内的 PNG、JPG 或 WebP 图片。','Choose a PNG, JPG or WebP up to 10 MB.']);return;
    }
    message.innerHTML=pair(['正在读取图片…','Reading image…']);
    const url=URL.createObjectURL(file);
    try{
      const img=new Image();img.src=url;
      await img.decode();
      if(request!==loadId||failed)return;
      const scale=Math.min(1,1536/Math.max(img.naturalWidth,img.naturalHeight));
      const source=document.createElement('canvas');
      source.width=Math.max(1,Math.round(img.naturalWidth*scale));
      source.height=Math.max(1,Math.round(img.naturalHeight*scale));
      source.getContext('2d').drawImage(img,0,0,source.width,source.height);
      source.original=file;
      attachLogo(source);
    }catch{
      if(request===loadId)message.innerHTML=pair(['图片无法读取，请更换文件后重试。','Unable to read this image. Try another file.']);
    }finally{URL.revokeObjectURL(url);}
  });
  root.addEventListener('change',e=>{
    if(e.target.dataset.option)setColor(e.target.dataset.option,e.target.value);
  });
  document.addEventListener('site-language-change',sync);
  // The product list can be rewritten by the catalog exporter.
  document.querySelectorAll('.club-category').forEach(button=>button.addEventListener('click',()=>selectClub(button.dataset.category)));
  const pointers=new Map();
  let logoDrag=null,logoPinch=null;
  function activateMark(hit){
    const d=design();
    if(!hit||!d.marks[hit.key])return;
    d.part=Object.keys(d.groups).find(part=>d.groups[part].includes(hit.key));
    d.chosen[d.part]=hit.key;
    if(current()===hit.key)syncLogo();
    return currentMark();
  }
  function touchPair(){
    const [a,b]=pointers.values(),x=b.clientX-a.clientX,y=b.clientY-a.clientY;
    return {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,span:Math.hypot(x,y),angle:Math.atan2(y,x)};
  }
  canvas.addEventListener('contextmenu',e=>e.preventDefault());
  canvas.addEventListener('pointerdown',e=>{
    if(!viewer||pointers.size>=2)return;
    if(!pointers.size){
      logoDrag=!moveMode&&!e.shiftKey&&e.button===0?viewer.pickMark(e):null;
      if(logoDrag)activateMark(logoDrag);
    }
    rotate(false);canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);
    if(pointers.size===2&&e.pointerType==='touch'&&!moveMode){
      const pair=touchPair();
      const hit=logoDrag||viewer.pickMark({clientX:pair.x,clientY:pair.y})||viewer.pickMark(e);
      const mark=activateMark(hit);
      if(mark)logoPinch={mark,span:Math.max(1,pair.span),size:mark.size};
      logoDrag=null;
    }
  });
  canvas.addEventListener('pointermove',e=>{
    const last=pointers.get(e.pointerId);
    if(!last||!viewer)return;
    const previous=pointers.size===2?touchPair():null;
    pointers.set(e.pointerId,e);
    const dx=e.clientX-last.clientX,dy=e.clientY-last.clientY;
    if(logoPinch){
      // Ignore the trailing finger until both fingers lift to prevent accidental orbit.
      if(pointers.size===2){
        const size=Math.round(logoPinch.size*touchPair().span/logoPinch.span);
        logoPinch.mark.size=Math.max(10,Math.min(300,size));
        viewer.setMarks(design().marks);syncValues();
      }
      return;
    }
    if(logoDrag&&pointers.size===1){
      const mark=design().marks[logoDrag.key],pos=logoDrag.move(e);
      if(mark&&pos){Object.assign(mark,pos);viewer.setMarks(design().marks);syncValues();}
      return;
    }
    if(previous){
      const pair=touchPair();
      if(previous.span>1&&pair.span>1)viewer.gesture(pair.x-previous.x,pair.y-previous.y,pair.span/previous.span,previous.angle-pair.angle);
    }else if(moveMode||e.buttons===2)viewer.pan(dx,dy);
    else if(e.shiftKey)viewer.turn(0,0,-dx*.01);
    else viewer.turn(dx*.009,dy*.009);
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(pointers.delete(e.pointerId))logoDrag=null;if(!pointers.size)logoPinch=null;});
  canvas.addEventListener('wheel',e=>{
    if(!viewer||e.ctrlKey||pointers.size)return;
    const mark=!moveMode&&activateMark(viewer.pickMark(e));
    if(mark){
      e.preventDefault();rotate(false);
      const step=e.deltaMode?Math.sign(e.deltaY)*5:Math.sign(e.deltaY)*Math.max(1,Math.min(15,Math.round(Math.abs(e.deltaY)/12)));
      mark.size=Math.max(10,Math.min(300,mark.size-step));
      viewer.setMarks(design().marks);syncValues();return;
    }
    if(document.activeElement!==canvas)return;
    e.preventDefault();viewer.magnify(Math.exp(-e.deltaY*.0015));
  },{passive:false});
  canvas.addEventListener('keydown',e=>{
    if(!viewer)return;
    const step=.18;
    const moves={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]};
    if(Object.hasOwn(moves,e.key)){rotate(false);if(moveMode)viewer.pan(...moves[e.key].map(d=>d*90));else viewer.turn(...moves[e.key]);}
    else if(['+','=','-'].includes(e.key))viewer.magnify(e.key==='-'?.84:1.19);
    else if(e.key==='Home')changeView(view);
    else return;
    e.preventDefault();
  });
  function preview(){
    if(!viewer)return;
    const output=document.createElement('canvas');
    output.width=1500;const h=Math.round(1500*canvas.height/canvas.width);
    output.height=h+170;
    const ctx=output.getContext('2d');
    const bg=ctx.createRadialGradient(750,h/2,0,750,h/2,930);
    bg.addColorStop(0,'#295549');bg.addColorStop(1,'#081a14');
    ctx.fillStyle=bg;ctx.fillRect(0,0,1500,h);
    viewer.draw();ctx.drawImage(canvas,0,0,1500,h);
    ctx.fillStyle='#fff';ctx.fillRect(0,h,1500,170);
    const lang=language();
    ctx.fillStyle='#0b211b';ctx.font='bold 38px "Microsoft YaHei",Arial,sans-serif';
    ctx.fillText('PGM  /  '+(config.club==='driver'?'MG033  ':'')+clubs[config.club][lang]+'    ·    '+['3D 定制示意','3D concept'][lang],60,h+65);
    ctx.font='30px "Microsoft YaHei",Arial,sans-serif';
    ctx.fillText(Object.entries(options).map(([k,o])=>o.label[lang]+'  '+colorName(k,lang)).join('     /     '),60,h+122,1380);
    return output;
  }
  find('.cs-quote').addEventListener('click',async event=>{
    const link=event.currentTarget;
    if(!viewer)return;
    event.preventDefault();
    if(link.ariaBusy==='true')return;
    link.ariaBusy='true';
    const dest=new URL(link.href);
    const zh=!language();
    const previous=link.innerHTML;
    link.textContent=zh?'正在整理定制附件…':'Preparing attachments…';
    try{
      const marks=Object.entries(design().marks);
      const bundle=[], originals=new Map();
      const sheet=preview();
      if(marks.length){
        const grid=document.createElement('canvas');
        const cellW=750,cellH=420;
        grid.width=1500;grid.height=sheet.height+Math.ceil(marks.length/2)*cellH;
        const ctx=grid.getContext('2d');
        ctx.fillStyle='white';ctx.fillRect(0,0,grid.width,grid.height);
        ctx.drawImage(sheet,0,0);
        viewer.snapshotViews(marks.map(([id])=>id),(i,part)=>{
          const [id,mark]=marks[i];
          const x=i%2*cellW,y=sheet.height+Math.floor(i/2)*cellH;
          const name=parts[part][language()]+' · '+positions[id][language()];
          const scale=Math.min((cellW-4)/canvas.width,(cellH-50)/canvas.height);
          const w=canvas.width*scale,h=canvas.height*scale;
          ctx.fillStyle='#15382e';ctx.fillRect(x+2,y+2,cellW-4,cellH-50);
          ctx.drawImage(canvas,x+(cellW-w)/2,y+2+(cellH-50-h)/2,w,h);
          ctx.fillStyle='#102c21';ctx.font='24px "Microsoft YaHei",Arial,sans-serif';
          ctx.fillText(name,x+20,y+cellH-15);
          const file=mark.image.original;
          if(!originals.has(file))originals.set(file,[]);
          originals.get(file).push(name);
        });
        bundle.push(grid);
      }else bundle.push(sheet);
      const jpg=await new Promise(resolve=>bundle[0].toBlob(resolve,'image/jpeg',.92));
      if(!jpg)throw Error('Preview encoding failed');
      const files=[{file:new File([jpg],'PGM-'+dest.searchParams.get('club')+'-preview.jpg',{type:'image/jpeg'}),label:''}];
      for(const [file,names] of originals)files.push({file,label:names.join(' / ')});
      const id=await window.clubFiles(files);
      dest.searchParams.set('draft',id);
      location.assign(dest.href);
    }catch{
      if(confirm(zh?'无法暂存附件。是否仅带入配置文字，稍后在咨询页手动添加图片？':'Cannot store attachments. Continue with the text configuration and attach images manually?'))location.assign(dest.href);
    }finally{link.innerHTML=previous;link.ariaBusy='false';}
  });

  find('.cs-save').addEventListener('click',()=>{
    if(!viewer)return;
    const output=preview();
    const name=branding()&&view===currentView()?current():view;
    const a=document.createElement('a');a.download='PGM-'+config.club+'-'+name+'.png';
    a.href=output.toDataURL('image/png');a.click();
  });
  function loadScript(file){
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');script.async=false;script.src='assets/js/'+file+'.js?v=9';
      script.onload=resolve;script.onerror=reject;document.head.appendChild(script);
    });
  }
  function fallback(){
    if(failed)return;
    failed=true;rotate(false);viewer=null;clearMessage();design().marks={};
    setPanel('paint');find('[data-panel="branding"]').disabled=true;
    canvas.hidden=true;
    const image=document.createElement('img');image.className='cs-poster';image.alt='';
    canvas.after(image);
    find('.cs-views').hidden=find('.cs-tools').hidden=find('.cs-save').disabled=true;
    status.hidden=false;
    status.innerHTML=pair(['3D 暂不可用。下图为默认配色，所选配置可带入咨询。','3D unavailable. Default colors shown. Your choices will be included in the inquiry.']);
    sync();
  }
  setPanel('paint');
  sync();
  const observer=new IntersectionObserver(async ([entry])=>{
    if(!entry.isIntersecting)return;
    observer.disconnect();
    try{
      await Promise.all(['three.min','mg033','iron-heads','club-models','club-viewer'].map(loadScript));
      viewer=window.createClubViewer(canvas);
      sync();find('[data-panel="branding"]').disabled=false;status.hidden=true;find('.cs-save').disabled=false;
      canvas.addEventListener('webglcontextlost',fallback);
    }catch(err){console.warn('3D preview unavailable',err);fallback();}
  },{rootMargin:'480px'});
  observer.observe(root);
  // Keep the floating site shortcuts clear of swatches on small screens.
  new IntersectionObserver(([entry])=>{
    document.body.classList.toggle('cs-in-view',entry.isIntersecting);
  }).observe(find('.cs-layout'));
})();

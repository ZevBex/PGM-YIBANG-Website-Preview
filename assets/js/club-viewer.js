// Render on demand. Even the studio reflections are generated locally.
window.createClubViewer = function createClubViewer(canvas) {
  'use strict';
  const T = THREE, V = (x,y,z)=>new T.Vector3(x,y,z);
  const renderer = new T.WebGLRenderer({canvas,alpha:true,antialias:true});
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-1,1,1,-1,1,5200);
  camera.position.z=2600;
  // A material only samples the prints on its own part. The head has at
  // most four planes, the shaft three bands and the grip two half wraps.
  const worldToClub={value:new T.Matrix4()};
  const vertexShader = `
    uniform mat4 worldToClub;
    varying vec3 markPos;
    varying vec3 markNormal;
    varying vec3 normalV;
    varying vec3 localPos;
    void main(){
      mat4 toClub=worldToClub*modelMatrix;
      markPos=(toClub*vec4(position,1.)).xyz;
      markNormal=mat3(toClub)*normal;
      normalV=normalMatrix*normal;
      localPos=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`;
  const fragmentShader = `
    varying vec3 markPos;
    varying vec3 markNormal;
    struct PrintZone { mat4 plane; vec4 ink; };
    uniform PrintZone zones[4];
    uniform sampler2D artwork0,artwork1,artwork2,artwork3;
    uniform vec3 tint;
    uniform float polish;
    uniform float textureGrip;
    varying vec3 normalV;
    varying vec3 localPos;
    float boxLight(float x,float width,float softness){
      return 1.-smoothstep(width,width+softness,abs(x));
    }
    void printZone(inout vec3 color, PrintZone zone, sampler2D artwork, float light){
      if(zone.ink.x<=0.)return;
      vec2 mm;
      #ifdef WRAP
        // Each cylinder's axis is local Y. Put the UV seam on its far side.
        float side=zone.plane[0].x;
        float phi=atan(side*localPos.x,side*localPos.z);
        mm=vec2(localPos.y,-phi*zone.plane[1].y)-zone.plane[3].xy;
      #else
        vec3 p=(zone.plane*vec4(markPos,1.)).xyz;
        if(p.z<0. || (mat3(zone.plane)*markNormal).z<.28)return;
        mm=p.xy;
      #endif
      float c=zone.ink.z,s=zone.ink.w;
      vec2 uv=mat2(c,s,-s,c)*mm/zone.ink.xy+.5;
      if(all(greaterThanEqual(uv,vec2(0.))) && all(lessThanEqual(uv,vec2(1.)))){
        vec4 ink=texture2D(artwork,uv);
        color=mix(color,ink.rgb*light,ink.a);
      }
    }
    void main(){
      vec3 n=normalize(normalV);
      if(!gl_FrontFacing)n=-n;
      vec3 eye=normalize(vec3(-.0032*localPos.x,-.0032*localPos.y,-1.));
      vec3 r=reflect(eye,n);
      float v=r.y+.24*r.x;
      float s=.24-.20*polish;
      float edge=pow(1.-abs(n.z),3.);
      vec3 sky=mix(vec3(.14,.17,.18),vec3(.77,.82,.85),smoothstep(-.2,.75,v));
      sky+=vec3(.56,.55,.52)*smoothstep(.03,.95,-v);
      sky+=vec3(.72,.68,.62)*boxLight(v-.18,.082,s+.08);
      sky+=vec3(.55,.61,.66)*boxLight(v+.64,.06,s);
      sky+=vec3(.78,.77,.74)*boxLight(r.x-.67+.18*r.y,.06,s)*smoothstep(-.4,.5,r.z);
      sky+=vec3(.44,.41,.37)*boxLight(r.x+.65+.22*r.y,.12,s);
      sky*=1.-.51*boxLight(v-.63,.042,s);
      float soft=.54+.42*dot(n,normalize(vec3(-.5,.8,.65)));
      float shine=pow(max(0.,dot(r,normalize(vec3(-.3,.6,.7)))),28.);
      vec3 color=tint*mix(vec3(soft),sky,polish);
      color+=vec3(.86,.91,.93)*(edge*.4+shine*.32+max(0.,sky.g-.84)*.13)*(.45+.55*polish);
      if(textureGrip>.5){
        float u=atan(localPos.z,localPos.x)*16./3.141593;
        float t=localPos.y/2.8;
        float ridges=min(abs(fract(u+t)-.5),abs(fract(u-t)-.5));
        color*=.62+.38*smoothstep(0.,.18,ridges);
      }
      float light=.87+.13*soft;
      printZone(color,zones[0],artwork0,light);
      printZone(color,zones[1],artwork1,light);
      printZone(color,zones[2],artwork2,light);
      printZone(color,zones[3],artwork3,light);
      gl_FragColor=vec4(color,1.);
    }`;
  function printSet(){
    const zones=Array.from({length:4},()=>({plane:new T.Matrix4(),ink:new T.Vector4(0,0,1,0)}));
    const uniforms={zones:{value:zones},worldToClub};
    zones.forEach((_,i)=>uniforms['artwork'+i]={value:null});
    return uniforms;
  }
  const prints={head:printSet(),shaft:printSet(),grip:printSet()};
  function material(hex,polish,part='head'){
    return new T.ShaderMaterial({vertexShader,fragmentShader,side:T.DoubleSide,
      defines:part==='head'?{}:{WRAP:1},
      uniforms:{...prints[part],tint:{value:new T.Color(hex).convertLinearToSRGB()},
        polish:{value:polish},textureGrip:{value:part==='grip'?1:0}}});
  }
  const mats={
    body:material('#d3d6d7',.82),chrome:material('#d9dddf',.99),face:material('#abaeb2',.49),
    dark:material('#303639',.52),accent:material('#e1b664',.66),shaft:material('#272c31',.85,'shaft'),
    rubber:material('#242728',.1),grip:material('#205843',.09,'grip')
  };
  const heads={
    driver:[.32,-1.10,166],fairway:[.53,-.73,131],hybrid:[-.56,.56,111],
    irons:[2.85,-.58,113],wedges:[-2.90,-.9,116],putter:[2.76,.51,135]
  };
  const rad=Math.PI/180;
  // Coordinates are millimetres in the same face-on frame used by the camera.
  // width/height describe a default print and area is the clear travel envelope.
  function plane(pitch,yaw,x,y,depth,width,height,areaW,areaH){
    return {part:'head',rotation:new T.Euler(pitch,yaw,0),x,y,depth,width,height,areaW,areaH};
  }
  function surfaces(id,length){
    const loft={irons:28,wedges:50,putter:3}[id]*rad;
    const bottom=loft-Math.PI/2;
    const sole=-Math.PI/2,crown=Math.PI/2;
    const blade=(...args)=>plane(-loft,Math.PI,...args);
    const faces={
      driver:{
        // Smooth inset directly above the existing NSR3 engraving.
        sole:plane(sole,Math.PI/2,2,23,15,24,10,28,14),
        crown:plane(crown,0,-15,-6,8,48,28,72,52),
        face:plane(.08,.02,-2,-6,45,39,16,60,26)
      },
      fairway:{
        sole:plane(sole,0,-4,6,8,32,17,41,28),
        crown:plane(crown,0,-5,-2,6,41,23,72,46),
        face:plane(Math.atan(.24),0,0,-10.2,34,36,13,60,23)
      },
      hybrid:{
        sole:plane(sole,0,-3,6,7,26,14,34,23),
        crown:plane(crown,0,-4,-3,5,34,19,63,36),
        face:plane(Math.atan(.365),0,0,-12.2,26,31,12,54,21)
      },
      putter:{
        back:blade(0,-1,1,30,7,56,9),
        sole:plane(bottom,0,0,-5,10,37,16,84,26),
        top:plane(loft+crown,0,-18,-2,10,18,9,27,14),
        face:plane(loft,0,0,0,10,33,10,66,15)
      },
      irons:{
        back:blade(24,3,4,23,10,34,16),
        sole:plane(bottom,0,-6,-2,19,23,6,48,11),
        face:plane(loft,0,-11,-6,4,30,14,50,24)
      },
      wedges:{
        back:blade(18,12,2,25,10,38,16),
        sole:plane(bottom,0,-7,0,20,22,5,40,8),
        face:plane(loft,0,-11,-4,3,30,15,50,28)
      }
    }[id];
    // Stay between the ferrule trim and the bands below the grip.
    const span=(length-287-88)/3;
    ['shaftLower','shaftMid','shaftUpper'].forEach((key,i)=>{
      const center=88+span*(i+.5);
      const radius=4.6+3.2*(center-14)/(length-237);
      faces[key]={part:'shaft',center,radius,side:1,x:center-(length-209)/2,y:0,
        width:48,height:radius*1.46,areaW:span-6,areaH:radius*2.95};
    });
    for(const key of ['grip','gripBack']){
      faces[key]={part:'grip',center:length-126,radius:11.5,side:key==='grip'?1:-1,
        x:127,y:0,width:54,height:15,areaW:196,areaH:33};
    }
    return faces;
  }
  let model,club,view,zoom=1,width=1,height=1,areas,focus;
  const orbit=new T.Quaternion(), shift=new T.Vector2();
  let running=false,inView=true,frame=null,last=0;
  const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
  const textures=new Map();

  function placeMark(uniforms,index,area,mark){
    let map=textures.get(mark.image);
    if(!map){
      map=new T.CanvasTexture(mark.image);
      map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
      textures.set(mark.image,map);
    }
    uniforms['artwork'+index].value=map;
    const {plane,ink}=uniforms.zones.value[index];
    const {width:w,height:h}=mark.image;
    const c=Math.cos(mark.angle*rad),s=Math.sin(mark.angle*rad);
    // Bound the rotated footprint, so even the extreme slider positions
    // can't spill onto the next panel, a neighbouring shaft band or the seam.
    const bw=Math.abs(w*c)+Math.abs(h*s),bh=Math.abs(w*s)+Math.abs(h*c);
    // Fit the full control range into the available space. Leave room for
    // small position adjustments even at the largest setting.
    const fit=Math.min(area.areaW/bw,area.areaH/bh);
    const nominal=Math.min(area.width/w,area.height/h,fit*.80);
    const largest=Math.min(nominal*2,fit*.96);
    const k=mark.size<=100?nominal*mark.size/100:nominal+(largest-nominal)*(mark.size-100)/100;
    const x=area.x+(area.areaW-bw*k)*mark.x/200;
    const y=area.y+(area.areaH-bh*k)*mark.y/200;
    ink.set(w*k,h*k,c,s);
    if(area.part==='head'){
      plane.makeRotationFromEuler(area.rotation).setPosition(-x,-y,-area.depth);
    }else{
      plane.makeScale(area.side,area.radius,1).setPosition(x,y,0);
    }
  }
  function applyMarks(marks){
    const used=new Set();
    const counts={head:0,shaft:0,grip:0};
    for(const uniforms of Object.values(prints)){
      uniforms.zones.value.forEach((zone,i)=>{
        zone.ink.x=0;
        uniforms['artwork'+i].value=null;
      });
    }
    for(const [key,mark] of Object.entries(marks)){
      const area=areas[key];
      if(!area)continue;
      used.add(mark.image);
      placeMark(prints[area.part],counts[area.part]++,area,mark);
    }
    for(const [img,map] of textures)if(!used.has(img)){
      map.dispose();
      textures.delete(img);
    }
    if(model.backTrim)model.backTrim.visible=!marks.back;
    model.stripes[0].visible=!marks.gripBack;
    model.stripes[1].visible=!marks.grip;
  }
  function setMarks(marks){applyMarks(marks);draw();}
  function draw(){
    if (!model || width<2 || height<2) return;
    const {group,direction,length,socket}=model;
    const aspect=width/height;
    let h;
    if(view==='head'||view==='face'){
      const size=heads[club][2];
      h=Math.max(size*1.04,size*1.21/aspect);
      group.quaternion.copy(orbit);
      group.position.set(0,-h*.021,0);
    }else{
      const full=view==='full',shaft=view==='shaft';
      const axis=V(aspect*.86,.62,0).normalize();
      const area=areas[focus];
      // Align the printed side with the camera and the shaft with the
      // diagonal of the viewport. Orbit remains free on all three axes.
      const align=new T.Quaternion();
      if(full)align.setFromUnitVectors(direction,axis);
      else{
        align.setFromEuler(new T.Euler(0,area.side<0?Math.PI:0,-Math.atan2(axis.x,axis.y),'ZYX'));
        align.multiply(model.stick.quaternion.clone().invert());
      }
      group.quaternion.copy(orbit).multiply(align);
      const mid=socket.clone().addScaledVector(direction,full?(length-90)*.5:area.center);
      group.position.copy(mid.applyQuaternion(group.quaternion)).negate();
      const dir=axis.clone().applyQuaternion(orbit);
      const dx=Math.abs(dir.x),dy=Math.abs(dir.y);
      const span=shaft?area.areaW*1.15:310;
      h=full?Math.max((length+190)*dx/aspect/.90,(length+190)*dy/.76,(length+190)*axis.x/aspect/.9)
            :Math.max(span*dx/aspect,span*1.08*dy/.77,span*axis.x/aspect)*1.06;
    }
    h/=zoom;
    group.position.x+=shift.x*h*aspect;
    group.position.y+=shift.y*h;
    camera.left=-h*aspect/2;camera.right=-camera.left;
    camera.top=h/2;camera.bottom=-h/2;camera.updateProjectionMatrix();
    group.updateMatrix();
    worldToClub.value.copy(group.matrix).invert();
    renderer.render(scene,camera);
  }
  function resize(){
    width=canvas.clientWidth;height=canvas.clientHeight;
    renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
    renderer.setSize(width,height,false);
    draw();
  }
  function setView(next,position){
    view=next;
    focus=position;
    zoom=1;shift.set(0,0);
    orbit.identity();
    if(next==='head'){
      const [yaw,pitch]=heads[club];
      orbit.setFromEuler(areas[focus]?.rotation||new T.Euler(pitch,yaw,0));
    }else if(next==='face'){
      orbit.setFromEuler(areas.face.rotation);
    }else if(next==='shaft'&&areas[focus]?.part!=='shaft')focus='shaftMid';
    else if(next==='grip'&&areas[focus]?.part!=='grip')focus='grip';
    draw();
  }
  function setConfig(config,colors,next,marks,position){
    if(club!==config.club){
      view=null;
      if(model){
        scene.remove(model.group);
        model.group.traverse(node=>node.geometry?.dispose());
      }
      club=config.club;
      model=window.buildGolfClub(club,mats);
      areas=surfaces(club,model.length);
      applyMarks(marks);
      scene.add(model.group);
    }
    for(const key of ['finish','shaft','grip','accent']){
      const mat=mats[key==='finish'?'body':key];
      mat.uniforms.tint.value.set(colors[key]).convertLinearToSRGB();
    }
    if(next!==view||!view)setView(next,position);
    else draw();
  }
  function turn(dx,dy,roll=0){
    const tilt=view==='full'||view==='grip'||view==='shaft';
    const delta=V(dy,dx,roll-(tilt?dy*.62:0));
    const radians=delta.length();
    if(radians>0)orbit.premultiply(new T.Quaternion().setFromAxisAngle(delta.normalize(),radians)).normalize();
    draw();
  }
  function gesture(dx,dy,scale,roll){
    zoom=clamp(zoom*scale,.62,3.6);
    if(roll)orbit.premultiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),roll)).normalize();
    pan(dx,dy);
  }
  function pan(dx,dy){
    shift.set(clamp(shift.x+dx/width,-.45,.45),clamp(shift.y-dy/height,-.45,.45));
    draw();
  }
  function magnify(scale){zoom=clamp(zoom*scale,.62,3.6);draw();}
  function tick(now){
    const dt=last?Math.min(60,now-last):0;last=now;
    if(view==='full'||view==='grip'||view==='shaft'){
      const axis=V(width/height*.86,.62,0).normalize();
      orbit.multiply(new T.Quaternion().setFromAxisAngle(axis,.00055*dt)).normalize();
      draw();
    }else turn(.00055*dt,0);
    frame=requestAnimationFrame(tick);
  }
  function play(value){
    running=value;last=0;
    if(frame!==null) cancelAnimationFrame(frame);
    frame=running&&inView&&!document.hidden?requestAnimationFrame(tick):null;
  }
  document.addEventListener('visibilitychange',()=>play(running));
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;play(running)}).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  resize();
  function snapshotViews(ids,render){
    const saved={view,focus,zoom,orbit:orbit.clone(),shift:shift.clone()};
    try{
      ids.forEach((id,i)=>{
        const part=areas[id].part;
        setView(id==='face'?'face':part,id);
        render(i,part);
      });
    }finally{
      view=saved.view;focus=saved.focus;zoom=saved.zoom;
      orbit.copy(saved.orbit);shift.copy(saved.shift);draw();
    }
  }
  return {snapshotViews,setConfig,setView,setMarks,turn,pan,gesture,magnify,play,draw};
};

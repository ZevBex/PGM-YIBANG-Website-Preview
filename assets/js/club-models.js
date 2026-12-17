// All dimensions here are for display in mm. Only the driver head is from STEP.
(() => {
  const T = THREE;
  const V = (x,y,z) => new T.Vector3(x,y,z);
  const up = V(0,1,0);

  function mesh(parent, geometry, material, x=0,y=0,z=0) {
    const obj=new T.Mesh(geometry,material);
    obj.position.set(x,y,z);
    parent.add(obj);
    return obj;
  }
  function onAxis(parent,point,dir) {
    const child=new T.Group();
    parent.add(child);
    child.position.copy(point);
    child.quaternion.setFromUnitVectors(up,dir);
    return child;
  }
  function cylinder(group, mat, bottom, top, r0, r1=r0) {
    return mesh(group,new T.CylinderGeometry(r1,r0,top-bottom,48),mat,0,(top+bottom)/2);
  }

  function driverGeometry(){
    const decode = (key, Type) => new Type(Uint8Array.from(atob(window.MG033[key]), c=>c.charCodeAt(0)).buffer);
    const positions = Float32Array.from(decode('p', Int16Array), v=>v/400);
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
    geo.setAttribute('normal',new THREE.BufferAttribute(decode('n',Int8Array),3,true));
    geo.setIndex(new THREE.BufferAttribute(decode('i',Uint16Array),1));
    geo.translate(0,-32,10);
    return geo;
  }

  // Group the original tessellated STEP faces into finish zones, without
  // cutting away material or replacing the crown, sole or striking face.
  function driver(m) {
    const group=new T.Group(), geo=driverGeometry();
    const regions=[
      [8457,8637,2],[12808,12950,3],[13989,14444,1],[16551,16747,3],
      [20872,20942,2],[35661,35824,3],[39462,39608,2],[43416,43532,3],
      [53566,54820,2],[66749,66831,3],[83171,83777,2]
    ];
    let offset=0;
    for(const [start,end,id] of regions){
      geo.addGroup(offset,3*start-offset,0);
      geo.addGroup(3*start,3*(end-start+1),id);
      offset=3*(end+1);
    }
    geo.addGroup(offset,geo.index.count-offset,0);
    mesh(group,geo,[m.body,m.face,m.dark,m.accent]);
    const direction=V(.48335444,.87264014,.06976872).normalize();
    const socket=V(59.47551,24.668958,41.64726).addScaledVector(direction,4.5);
    return {group,socket,direction};
  }

  // Loft a rounded D-shaped head between a series of superellipse stations.
  // Changing the stations changes both the crown and the depth of the sole.
  function wood(hybrid,m) {
    const group=new T.Group();
    const profile=hybrid ? [
      [-35,0,0,0,-7],[-32,19,8,8,-7],[-24,35,13,12,-6],[-9,45,17,15,-4],
      [11,49,20,17,-2],[25,48,20,18,0],[32,45,18,17,0],[34,39,15,14,0]
    ] : [
      [-48,0,0,0,-8],[-44,21,8,8,-9],[-32,40,15,13,-8],[-10,53,20,17,-6],
      [10,57,23,20,-4],[30,55,24,21,-1],[40,50,21,19,0],[42,44,17,16,0]
    ];
    const loft=hybrid?.365:.24;
    const point=(row,a)=>{
      const [z,w,h,b,x]=row;
      const f=i=>Math.sign(i)*Math.pow(Math.abs(i),hybrid?.66:.8);
      const y=f(Math.sin(a))*(Math.sin(a)>0?h:b);
      return V(x+w*f(Math.cos(a))+y*.1,y,z-loft*y);
    };
    const count=96,steps=56,verts=[],idx=[],uv=[];
    for(let i=0;i<count;i++){
      const a=i/count*Math.PI*2;
      const path=new T.CatmullRomCurve3(profile.map(row=>point(row,a)));
      const nodes=path.getPoints(steps);
      for(let j=0;j<=steps;j++){
        verts.push(...nodes[j].toArray());uv.push(i/count,j/steps);
        const u=i*(steps+1)+j, v=((i+1)%count)*(steps+1)+j;
        if(j<steps)idx.push(u,v,u+1,u+1,v,v+1);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();
    mesh(group,g,m.body);

    const rim=profile.at(-1), outline=new T.Shape();
    const contour=[];
    for(let i=0;i<count;i++){
      const p=point(rim,i/count*Math.PI*2);
      contour.push(p);outline[i?'lineTo':'moveTo'](p.x,p.y);
    }
    outline.closePath();
    const plate=new T.ExtrudeGeometry(outline,{depth:1.1,bevelSize:.5,bevelThickness:.55,bevelSegments:4});
    plate.applyMatrix4(new T.Matrix4().makeShear(0,0,0,-loft,0,0));
    mesh(group,plate,m.face,0,0,rim[0]);
    mesh(group,new T.TubeGeometry(new T.CatmullRomCurve3(contour,true),96,.82,8,true),m.chrome);
    for(let i=-4;i<=4;i++){
      const y=i*3.05, w=(rim[1]-4)*Math.sqrt(1-(y/rim[2])**2);
      mesh(group,new T.BoxGeometry(w*2,.48,.26),m.dark,y*.1,y,rim[0]+1.65-loft*y);
    }
    // Inlaid sole rails follow the curvature of the loft.
    for(const side of [-1,1]){
      const nodes=profile.slice(2,-1).map((row,i)=>point(row,1.5*Math.PI+side*(hybrid?.32+.09*i:.44+.13*i)));
      const rail=new T.CatmullRomCurve3(nodes);
      mesh(group,new T.TubeGeometry(rail,40,hybrid?2.65:3.3,14),m.dark);
      const trim=new T.CatmullRomCurve3(nodes.map(p=>p.clone().add(V(0,hybrid?-2.35:-2.95,0))));
      mesh(group,new T.TubeGeometry(trim,40,.82,10),m.accent);
    }
    const bolt=onAxis(group,V(-6,hybrid?-12:-14,hybrid?-21:-29),V(0,-1,-.22).normalize());
    cylinder(bolt,m.dark,-3,2,8,7.4);
    cylinder(bolt,m.accent,2,2.6,5.8);
    cylinder(bolt,m.chrome,2.6,3,4.5);
    mesh(bolt,new T.CylinderGeometry(2.1,2.1,.3,6),m.dark,0,3.08,0);
    const socket=hybrid?V(54,34,22):V(59,30,29);
    const direction=V(hybrid?.47:.52,.87,.042).normalize();
    const neck=onAxis(group,socket,direction);
    cylinder(neck,m.body,-34,-12,12,8.1);
    cylinder(neck,m.body,-12,0,8.1,7.6);
    cylinder(neck,m.chrome,-1,0,7.65);
    return {group,socket,direction};
  }

  function assemble(id,m) {
    const parts=id==='driver'?driver(m):['fairway','hybrid'].includes(id)?wood(id==='hybrid',m):window.buildIronHead(id,m);
    const {group,socket,direction}=parts;
    const stick=onAxis(group,socket,direction);
    const length={driver:1090,fairway:1025,hybrid:966,irons:901,wedges:864,putter:825}[id];
    cylinder(stick,m.rubber,-.8,15,7.4,5.3);
    cylinder(stick,m.accent,1.2,4.1,7.28,6.91);
    cylinder(stick,m.chrome,6.3,7.2,6.56,6.45);
    cylinder(stick,m.shaft,14,length-223,4.6,7.8);
    for (const [start,end] of [[15,17],[21,22],[78,84],[87,88],[length-287,length-283],[length-280,length-279]]) {
      const r=4.78+3.2*(start-14)/(length-237);
      cylinder(stick,m.accent,start,end,r);
    }
    const grip=onAxis(stick,V(0,length-253,0),up);
    const lathe=[[0,0],[8.2,0],[9,1],[9.45,4],[9.5,17],[10,38],[11.75,147],[13.4,231],[13.5,244],[13.8,249],[13.4,252],[12.2,253],[0,253]];
    mesh(grip,new T.LatheGeometry(lathe.map(([r,y])=>new T.Vector2(r,y)),64),m.grip);
    cylinder(grip,m.rubber,1,10,9.64);cylinder(grip,m.accent,10,13,9.68);
    cylinder(grip,m.accent,17,18,9.7);cylinder(grip,m.rubber,236,247,13.7);
    cylinder(grip,m.accent,232,234,13.65);cylinder(grip,m.accent,244,246,13.75);
    cylinder(grip,m.rubber,251,253.4,13.9,12.6);cylinder(grip,m.accent,253.4,254,7);
    cylinder(grip,m.rubber,254,254.25,3);
    const stripes=[];
    for(const sign of [-1,1]){
      const line=new T.LineCurve3(V(0,26,sign*9.75),V(0,223,sign*13.26));
      stripes.push(mesh(grip,new T.TubeGeometry(line,1,.6,8),m.accent));
    }
    return {...parts,length,stick,stripes};
  }
  window.buildGolfClub=assemble;
})();

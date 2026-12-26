function window52Home(){leave()}
const Reunion=(()=>{
'use strict';
/* Recess, V64. All mesh coordinates and motion samples come from the five embedded GLB files. */
const roster=[
 {id:'Tabby',label:'小橘猫',tint:'#ffdda7'},
 {id:'Bunny',label:'小白兔',tint:'#ffd8d6'},
 {id:'Corgi',label:'小柯基',tint:'#fee9ad'},
 {id:'Penguin',label:'小企鹅',tint:'#c6e3fb'},
 {id:'RedPanda',label:'小熊猫',tint:'#f9c6b4'}
];

// A deliberately narrow glTF 2.0 reader for the self-contained character files in this edition.
// A short directional pile sampled once in bind space. It moves with each animated joint.
// Triangles are randomised in area order so drawRange thins the full coat uniformly.
// Recut the original five toys in their own joint spaces. The rig, texture atlas,
// identity and networking keys stay intact. Do this before sampling the velvet.
function sculpt64(mesh,part,k){
 if(k===3)return chick65(mesh,part);
 const mat=mesh.material.name,geo=mesh.geometry,{position:p,normal:n,color:c}=geo.attributes;
 const head=part==='Head',rabbit=k===1,cat=k===0,dog=k===2;
 const tint=(i,r,g,b)=>c.setXYZ(i,Math.min(1,c.getX(i)*r),Math.min(1,c.getY(i)*g),Math.min(1,c.getZ(i)*b));
 const bell=(t,w)=>Math.exp(-t*t/(w*w));
 const pupil=part.startsWith('Eye');
 if(pupil){
  mesh.scale.set([1.23,1.22,1.2,1.29,1.19][k],[1.03,1.02,1.01,1.07,1.00][k],1.16);
  if(mat==='Iris')mesh.material.roughness=.33;
 }
 for(let i=0;i<p.count;i++){
  let x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.abs(x);
  if(head){
   if(mat==='Coat'||mat==='Wool'&&a>.29){
    // Softer forehead, low plump cheeks, round rather than pointed side tufts.
    const bulge=bell(y-.135,.144);
    const sx=1.042+[.038,.058,.033,.048,.026][k]*bulge;
    let w=1+.017*bulge;
    if(mat==='Coat'){
     const X=[.222,.206,.234,.201,.247][k],Y=[.144,.145,.14,.148,.152][k];
     const glow=bell(a-X,.063)*bell(y-Y,.036)*sat((z-.06)*12);
     c.setXYZ(i,Math.min(1,c.getX(i)+glow*.21),c.getY(i)*(1-glow*.42),c.getZ(i)*(1-glow*.28));
    }else{x*=.969}
    x*=sx;z*=w;
    const nx=n.getX(i)/sx,nz=n.getZ(i)/w,ny=n.getY(i)+2*(y-.135)/(.144*.144)*(nx*x*(sx-1)+nz*z*(w-1));
    const l=Math.hypot(nx,ny,nz)||1;n.setXYZ(i,nx/l,ny/l,nz/l);
   }else if(mat==='Wool'){
    if(y>.5){ // shape the forelock
     x=x*1.17+.018;y=.535+(y-.535)*1.18;z+=.038;
    }else if(y>.3){
     // Lift inner brow edges and taper the outer corners.
     const start=cat?.141:.135;
     y-=.14*(a-start)+.008;x*=1.043;z+=.004;
     if(cat)y-=.045*(a-.141);
    }else if(rabbit){x*=1.10;z+=.003}
    else{z+=.007}
   }else if(mat==='Glass'){
    x*=dog?.92:1.05;
    z+=.006;
    if(dog)y=.172+(y-.177)*.91;
   }else if(mat==='Mouth'){
    if(dog){
     if(i>=450&&i<775){y=.063+1.18*(y-.061);x=x*1.14+.006;z+=.014}
     else z+=.008;
    }else{
     const width=rabbit?.045:.057;
     y+=.010*(x/width)**2;
     x*=1.09;z+=.011;
    }
   }else if(mat==='Enamel'&&rabbit)z+=.008;
  }else if(pupil){
   if(mat==='Iris'){
    let g=bell(y+.038,.017)*sat((z-.001)*51);
    let shade=[[.165,.080,.015],[.14,.036,.042],[.17,.079,.012],[.018,.11,.146],[.17,.057,.023]][k];
    c.setXYZ(i,c.getX(i)+shade[0]*g,c.getY(i)+shade[1]*g,c.getZ(i)+shade[2]*g);
   }else if(mat==='Spark'){
    let r=i<126?1.13:1.30,xx=i<126?-.022:.005,yy=i<126?.021:-.018;
    x=xx+(x-xx)*r;y=yy+(y-yy)*r;z+=.0014;
   }
  }else if(part==='Torso'){
   // Ease the lower half of the clothes. Conform the zips, piping and seams too.
   let plush=bell(y-.067,.149);
   x*=.985+.063*plush;z*=1.05+.074*plush;
   if(y>0)y*=.845;
   const ao=.33*sat((y-.089)/.224)+.15*bell(y-.281,.068)+.10*sat((a-.141)/.075);
   tint(i,1-ao*.80,1-ao*.98,1-ao*.91);
  }else if(part.startsWith('Arm')){
   const shade=.23*sat((y+.12)/.18)+.08*sat((.08-a)/.078);
   tint(i,1-.80*shade,1-shade,1-.93*shade);
  }else if(part.startsWith('Foot')){
   const shadow=.24*sat((y+.193)/.11);
   tint(i,1-shadow*.8,1-shadow,1-shadow);

  }else if(part.startsWith('Ear')){
   if(dog&&part==='Ear.L'){
    let fold=sat((y-.155)/.217);
    z+=fold*fold*.083;x+=fold*fold*.034;y-=fold*fold*.045;
   }
   if(rabbit&&part==='Ear.R'){x-=.034*sat(y/.46);y*=.945}
   if(cat&&part==='Ear.R'){x-=.048*sat(y/.255);y*=.91}
  }
  p.setXYZ(i,x,y,z);
 }
 geo.computeBoundingBox();geo.computeBoundingSphere();
}
function gesture64(joint,act,prop,data,k){
 const idle=act==='Idle',walking=act==='Walk',s=joint.endsWith('.L')?1:-1;
 if(prop==='position'){
  for(let i=0;i<data.length;i+=3){
   if(joint==='Bag'){data[i+1]*=.861;data[i+2]-=.015}
   if(joint==='Torso'){
    data[i+1]=.230+(data[i+1]-.25)*(idle?1.69:1.03);
   }
  }
 }
 if(prop!=='quaternion')return;
 const q=new T.Quaternion(),e=new T.Euler(),d=new T.Quaternion();
 for(let i=0;i<data.length;i+=4){
  let t=i/(data.length-4),w=Math.sin(2*Math.PI*t),v=Math.sin(4*Math.PI*t);
  let x=0,y=0,z=0;
  if(k===3&&joint==='Head'){
   if(idle){
    // Look around with a very small nod. Keep the balance over both feet.
    q.fromArray(data,i);e.setFromQuaternion(q,'YXZ');
    e.x=e.x*.60-.031+.018*v;e.y=e.y*.75;e.z=e.z*.54+.017*w;
    q.setFromEuler(e).toArray(data,i);continue;
   }
   if(act==='Wave')z=-.028;
   if(walking)z=.015*w;
  }else if(joint==='Head'){
   if(idle){
    x=-.052+.025*v;y=[.065,-.042,.015,.02,-.036][k]+w*.024;
    z=[-.078,.082,-.103,.115,-.064][k]+.041*w;
   }else if(walking){z=.04*w;x=-.025}
   else if(act==='Wave'){z=.044;x=-.037}
  }else if(joint.startsWith('Arm')){
   if(idle){
    x=[-.19,-.777,-.255,-.252,-.265][k]-.04*v;
    z=s*([.039,-.59,.098,.028,.015][k]+.03*w);
    if(k===4&&s<0){x=-.92;z=.66}
   }else if(walking)z=s*.055;
  }else if(joint.startsWith('Foot'))y=s*[.1,.013,.13,.14,.14][k];
  else if(joint.startsWith('Ear'))z=(idle?.042:.03)*v*s;
  else continue;
  q.fromArray(data,i).multiply(d.setFromEuler(e.set(x,y,z))).toArray(data,i);
 }
}
function finish64(model,k){
 const get=j=>model.getObjectByName(j),head=get('Head'),torso=get('Torso');
 head.scale.set([1.124,1.152,1.105,1.153,1.068][k],[1.12,1.145,1.105,1.117,1.106][k],1.104);
 head.position.y-=[.078,.086,.078,.080,.085][k];
 for(let key of ['R','L']){
  const s=key==='L'?1:-1;
  const eye=get('Eye.'+key),arm=get('Arm.'+key),ear=get('Ear.'+key);
  eye.position.x+=s*[.014,.012,.016,.015,.016][k];
  eye.position.y-=[.023,.025,.024,.026,.022][k];
  eye.position.z+=[.019,.021,.029,.017,.025][k];
  arm.position.y-=.051;arm.position.x+=.008*s;
  arm.scale.set(1.035,.887,1.078);
  if(k===3){
   eye.position.set(.131*s,.21,.2795);
   arm.position.set(.222*s,.20,.003);
   arm.scale.set(1.011,.842,1.04);
  }
  if(ear){
   ear.scale.set(1.043,k===1?.92:.98,1.06);
   ear.position.x+=s*(k===1?.007:.017);
  }
 }
 details64(k,head,torso,get);
}
// Merge small sewn pieces per joint to keep their draw cost bounded, including
// the copies used by the kart and table games. No extra requests or image maps.
function details64(k,head,torso,get){
 const thread=new T.MeshStandardMaterial({vertexColors:true,roughness:.74,metalness:.014});
 const bulb=new T.SphereGeometry(1,16,10);
 const gold=0xffbb2b,navy=0x22416a,milk=0xfff5db,sky=0x4588b6,red=0xe7463b,berry=0xa72133;
 function sew(root,pattern){
  const pos=[],norm=[],rgb=[],indices=[],v=new T.Vector3(),m=new T.Matrix4(),nm=new T.Matrix3();
  function piece(g,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
   let idx=pos.length/3,col=new T.Color(color);
   m.makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).scale(new T.Vector3(w,h,d)).setPosition(x,y,z);
   nm.getNormalMatrix(m);
   const {position:p,normal:n}=g.attributes;
   for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i).applyMatrix4(m);pos.push(v.x,v.y,v.z);
    const shade=root===torso ? 1-.21*sat((v.y-.13)/.15) : 1;
    v.fromBufferAttribute(n,i).applyNormalMatrix(nm);norm.push(v.x,v.y,v.z);rgb.push(col.r*shade,col.g*shade,col.b*shade);
   }
   for(const i of g.index.array)indices.push(idx+i);
   if(g!==bulb)g.dispose();
  }
  const ball=(...args)=>piece(bulb,...args);
  function line(color,r,pts,closed=false){
   let path=new T.CatmullRomCurve3(pts.map(pt=>new T.Vector3(...pt)),closed);
   piece(new T.TubeGeometry(path,Math.max(9,pts.length*3),r,7,closed),color,0,0,0,1,1,1);
  }
  function ring(color,r,x,y,z,rx,ry,turn=0){
   const pts=Array.from({length:24},(_,i)=>{
    let t=i*Math.PI/12,u=rx*Math.cos(t);
    return [x+u*Math.cos(turn),y+ry*Math.sin(t),z-u*Math.sin(turn)];
   });
   line(color,r,pts,true);
  }
  function loop(color,r,w,d,h,f){
   const pts=Array.from({length:24},(_,i)=>{
    let t=i*Math.PI/12;
    return [w*Math.sin(t),h+f*Math.cos(t),d*Math.cos(t)];
   });
   line(color,r,pts,true);
  }
  pattern({ball,line,ring,loop});
  if(!pos.length)return;
  const g=new T.BufferGeometry();
  for(const [attr,list] of [['position',pos],['normal',norm],['color',rgb]])g.setAttribute(attr,new T.Float32BufferAttribute(list,3));
  g.setIndex(indices);g.computeBoundingSphere();
  const detail=new T.Mesh(g,thread);detail.name='Felt.'+root.name;root.add(detail);
 }
 if(k===0){
  sew(torso,({ball,loop,line,ring})=>{
   loop(berry,.035,.203,.182,.273,-.032);
   loop(0xf05441,.027,.207,.188,.282,-.031);
   ring(0xe4a02d,.008,0,.228,.218,.021,.024);
   ball(0xb56e12,0,.180,.225,.059,.054,.050);
   ball(gold,0,.184,.227,.056,.054,.051);
   ball(0xffcf40,0,.172,.227,.060,.009,.052);
   ball(milk,-.018,.207,.270,.012,.008,.005,0,0,.61);
   ball(0x774425,0,.154,.271,.010,.011,.004);
   line(0x774425,.0035,[[0,.154,.273],[0,.143,.263],[0,.136,.251]]);
  });
 }
 if(k===1){
  sew(get('Ear.L'),({ball,line})=>{
   // Daisies remain centred in the knot of the strawberry ribbon.
   for(const d of [-1,1]){
    ball(0xc93d5e,.022+d*.073,.107+d*.014,.050,.088,.076,.053,-.13,d*-.11,.16+d*.28);
    ball(0xff8294,.022+d*.074,.114+d*.014,.064,.081,.071,.051,-.1,d*-.1,.16+d*.28);
    ball(0xe45c76,.022+d*.054,.109+d*.010,.110,.038,.009,.006,0,0,.16+d*.28);
    for(let m of [-1,1])ball(milk,.022+d*(.106-.008*m),.112+.020*d+m*.030,.111,.008,.008,.005);
   }
   ball(0xf66c86,.022,.104,.089,.05,.063,.051,0,0,.2);
   for(let j=0;j<6;j++){
    let t=j*Math.PI/3;
    ball(0xfff7e8,.022+Math.sin(t)*.034,.104+Math.cos(t)*.034,.138,.020,.031,.016,0,0,-t);
   }
   ball(gold,.022,.104,.153,.024,.024,.016);
  });
 }
 if(k===2){
  sew(torso,({ball,line,loop})=>{
   loop(0xaf3029,.034,.185,.181,.287,-.046);
   loop(red,.032,.191,.179,.296,-.041);
   for(let s of [-1,1])ball(0xf6543c,s*.048,.236,.201,.097,.038,.037,0,s*.32,s*.36);
   ball(red,-.118,.249,.184,.047,.055,.043,0,-.51,-.58);
   ball(0xeb4434,-.184,.223,.156,.076,.029,.023,0,-.46,.35);
   ball(0xff634e,-.159,.194,.177,.070,.030,.024,0,-.59,.92);
   // Biscuit on the overall pocket.
   ball(0xffedbf,0,.122,.226,.047,.013,.009);
   for(let t of [-1,1])for(let s of [-1,1])ball(milk,t*.043,.122+s*.012,.226,.014,.015,.010);
  });
 }
 if(k===3){
  // The yellow hood frames the face. Keep the head and neck free.
  sew(torso,({ball,line,ring})=>{
   ring(0x2e485c,.006,0,.193,.225,.013,.017);
   line(0x23455a,.0054,[[0,.198,.218],[0,.191,.225],[0,.176,.233],[0,.162,.233]]);
   ball(0x244a64,0,.155,.235,.047,.030,.012,0,0,.13);
   ball(0x4b98b0,0,.157,.238,.044,.027,.013,0,0,.13);
   for(const s of [-1,1])ball(0x32667f,.044,.149+s*.008,.233,.021,.010,.010,0,0,s*.69);
   ball(0xfff4d5,-.018,.16,.251,.0055,.0055,.003);
  });
 }
 if(k===4){
  sew(head,({ball,ring,line})=>{
   const brown=0x58332a;
   for(let d of [-1,1]){
    const turn=d*.47;
    ring(brown,.0083,d*.164,.218,.371,.112,.104,turn);
    ring(0xb9753b,.0032,d*.164,.217,.373,.105,.098,turn);
    line(brown,.008,[[d*.263,.217,.322],[d*.333,.216,.250],[d*.406,.21,.137],[d*.436,.17,-.005]]);
    ball(gold,d*.266,.219,.325,.011,.010,.009);
   }
   line(brown,.008,[[.065,.226,.423],[.034,.248,.43],[0,.253,.433],[-.034,.248,.43],[-.065,.226,.423]]);
   // A tender two-leaf shoot.
   line(0x608640,.011,[[.007,.54,.019],[.011,.597,.014],[.025,.64,.022]]);
   ball(0x69973f,.086,.654,.015,.112,.041,.065,-.42,.18,.43);
   ball(0x9bbf45,-.045,.637,-.001,.085,.033,.059,-.49,-.21,-.49);
   line(0xd4db62,.005,[[.027,.63,.068],[.087,.661,.067],[.138,.68,.042]]);
  });
 }
 bulb.dispose();
}

// The penguin uses the same joint names and animation clock. All geometry here
// is in joint space so it remains attached in third person, portraits and karts.
function chick65(mesh,part){
 const mat=mesh.material.name,base=mesh.geometry;
 const bell=(x,r)=>Math.exp(-x*x/(r*r));
 const side=part.endsWith('L')?1:-1;
 function surface(w,h,fn){
  const g=new T.SphereGeometry(1,w,h),p=g.attributes.position,colors=[];
  for(let i=0;i<p.count;i++){
   const [x,y,z,red,green,blue]=fn(p.getX(i),p.getY(i),p.getZ(i));
   p.setXYZ(i,x,y,z);colors.push(red,green,blue);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  // Average the normals along the seam of the continuous surface.
  const a=g.attributes.normal,b=new T.Vector3(),c=new T.Vector3();
  for(let j=0;j<=h;j++){
   let lo=j*(w+1),hi=lo+w;
   if(!j||j===h){
    for(let i=lo;i<=hi;i++)a.setXYZ(i,0,j?-1:1,0);
   }else{
    b.fromBufferAttribute(a,lo).add(c.fromBufferAttribute(a,hi)).normalize();
    a.setXYZ(lo,b.x,b.y,b.z);a.setXYZ(hi,b.x,b.y,b.z);
   }
  }
  g.computeBoundingBox();g.computeBoundingSphere();mesh.geometry=g;
 }
 if(part==='Head'&&mat==='Rubber'){mesh.removeFromParent();return}
 if(part==='Head'&&mat==='Enamel'){
  // A single rounded wedge. Narrow the underside and taper towards the tip.
  surface(48,28,(x,y,z)=>{
   const depth=sat(.5+.5*z),warm=sat(.48+.54*y-.16*z);
   return [.055*x*(1+.218*y-.09*z),.176+.032*y-.009*z+.004*x*x,.321+.052*z,
     .91+.08*warm,.203+.312*warm,.023+.041*warm];
  });
  mesh.material.roughness=.59;return;
 }
 if(part.startsWith('Foot')&&mat==='Wool'){
  // Single softly scalloped paddle. The floor contact stays at y = -.226.
  surface(36,24,(x,y,z)=>{
   let front=sat((z+.10)/.94),ripple=.0075*Math.cos(x*9.2)*front*front;
   let l=sat(.54+.46*y+.13*z);
   return [side*.010+x*(.096+.020*front),-.226+.073*(1+y)*(.99-.205*z),
    .045+z*.145+ripple,.728+.206*l,.186+.193*l,.016+.021*l];
  });return;
 }
 const {position:p,normal:n,color:c}=base.attributes;
 if(part.startsWith('Eye')){
  const turn=new T.Quaternion().setFromEuler(new T.Euler(-.109,side*.403,0,'YXZ'));
  if(mat==='Iris'){
   // Deep ink, with a restrained reflected band low in the iris.
   surface(32,24,(x,y,z)=>{
    const ref=bell(y+.66,.275)*sat(1.14-x*x)*sat(z*4);
    return [.0438*x,.046*y,.0235*z,.007+ref*.022,.010+ref*.045,.017+ref*.064];
   });
   mesh.material.roughness=.40;
   mesh.geometry.applyQuaternion(turn);
  }else{
   // Seat both embroidered pin-lights on the same curved surface.
   for(const [start,cx,cy,r] of [[0,-.014,.017,.0094],[126,.012,-.016,.0042]]){
    const box=new T.Box3(),v=new T.Vector3();
    for(let j=start;j<start+126;j++)box.expandByPoint(v.fromBufferAttribute(p,j));
    const mid=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3());
    for(let j=start;j<start+126;j++){
     v.fromBufferAttribute(p,j).sub(mid).divide(size).multiplyScalar(r*2);
     let x=cx+v.x,y=cy+v.y;
     let z=.0235*Math.sqrt(1-(x/.0438)**2-(y/.046)**2)+.0005+v.z*.21;
     p.setXYZ(j,x,y,z);
    }
   }
   base.applyQuaternion(turn);
  }
  return;
 }
 if(part==='Head'&&mat==='Wool'){
  // Keep the downy crown. The old eyebrows were separate islands of this mesh.
  base.setIndex(new T.BufferAttribute(base.index.array.filter(i=>i>=270),1));
 }
 for(let i=0;i<p.count;i++){
  let x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.abs(x);
  const tint=(r,g,b)=>c.setXYZ(i,Math.min(1,c.getX(i)*r),Math.min(1,c.getY(i)*g),Math.min(1,c.getZ(i)*b));
  if(part==='Head'&&mat==='Coat'){
   // Soften the transition from forehead to cheeks while keeping the heart mask.
   const cap=bell(y-.389,.144),cheek=bell(y-.13,.128),sx=1.006+.062*cap+.02*cheek,sz=1+.031*cap;
   const nx=n.getX(i)/sx,nz=n.getZ(i)/sz,ny=n.getY(i)+2*(y-.389)/.144**2*cap*(.062*x*nx+.031*z*nz)+2*(y-.13)/.128**2*cheek*.02*x*nx;
   const len=Math.hypot(nx,ny,nz)||1;n.setXYZ(i,nx/len,ny/len,nz/len);
   const mask=sat((z-.105)*11);
   const blush=mask*bell(a-.18,.053)*bell(y-.147,.030);
   // Replace the baked shading around the old, higher eyes and beak.
   const clean=mask*sat((.265-a)/.048)*sat((y-.072)/.03)*sat((.41-y)/.040);
   const v=.997*clean;
   c.setXYZ(i,c.getX(i)*(1-clean)+v,c.getY(i)*(1-clean)+v,c.getZ(i)*(1-clean)+v);
   const contact=mask*(.32*bell(a-.131,.046)*bell(y-.212,.047)+.39*bell(x,.052)*bell(y-.157,.028));
   tint((1+.21*blush)*(1-contact*.82),(1-.275*blush)*(1-contact),(1-.20*blush)*(1-contact*.99));
   x*=sx;z*=sz;
  }else if(part==='Head'&&mat==='Wool'){
   let tip=sat((y-.541)*10.5);
   x=x*.97+tip*.021;y=.546+(y-.546)*.89;z+=.032;
  }else if(part==='Torso'){
   const body=bell(y-.073,.182);
   const w=.915+.23*body,d=.999+.185*body;
   const dx=n.getX(i)/w, dz=n.getZ(i)/d;
   const dy=(n.getY(i)+2*(y-.073)/.182**2*body*(dx*x*.23+dz*z*.185))/(y>0?.813:1);
   const length=Math.hypot(dx,dy,dz)||1;
   n.setXYZ(i,dx/length,dy/length,dz/length);
   x*=w;z*=d;if(y>0)y*=.813;
   if((mat==='Fabric'&&i>=392&&i<2072)||mat==='Thread')y-=.020*sat((.119-y)/.13);
   let shade=.42*sat((y-.106)/.157)+.165*sat((a-.164)/.069);
   tint((1-shade*.82)*1.073,(1-shade)*1.06,1-shade);
  }else if(part.startsWith('Foot')){
   // Short cuffs: leave room for the full paddle on each step.
   y=-.069+(y+.069)*.80;
   x*=.94;
   if(mat==='Thread')tint(.54,.62,.77);
  }else if(part==='Tail'){
   x*=1.03;z=.035+(z-.035)*.86;y*=.86;
  }else if(part.startsWith('Arm')){
   const shade=.28*sat((y+.127)/.176)+.16*sat((.064-a)/.083);
   tint((1-.81*shade)*1.05,(1-shade)*1.05,1-.94*shade);
   if(mat==='Wool'){
    x=(x-side*.089)*1.08+side*.088;
    y=-.222+(y+.222)*.89;
   }
  }
  p.setXYZ(i,x,y,z);
 }
 base.computeBoundingBox();base.computeBoundingSphere();
}

function pile56(source,part,species,state){
 const base=source.geometry,head=source.material.name==='Coat',tail=part==='Tail',ear=part.startsWith('Ear');
 if(!head&&source.material.name!=='Wool')return;
 const idx=base.index.array,attrs=base.attributes;
 const cdf=new Float32Array(idx.length/3);
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
 let area=0;
 for(let f=0,i=0;i<idx.length;i+=3,f++){
  a.fromBufferAttribute(attrs.position,idx[i]);
  b.fromBufferAttribute(attrs.position,idx[i+1]).sub(a);
  c.fromBufferAttribute(attrs.position,idx[i+2]).sub(a);
  area+=b.cross(c).length()*.5;
  cdf[f]=area;
 }
 const count=Math.min(38500,Math.floor(area*(head?23500:ear||tail?22300:15200)));
 if(count<35)return;
 let seed=(0x53e1b422^idx.length^species*73856093^count)>>>0;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const pos=new Float32Array(count*9),nor=new Float32Array(count*9),rgb=new Uint8Array(count*9);
 const uv=attrs.uv&&new Float32Array(count*6);
 const n=new T.Vector3(),center=new T.Vector3(),side=new T.Vector3(),lift=new T.Vector3();
 const lengthBase=(head?[.019,.021,.021,.014,.024][species]:ear?.013:tail?.023:part==='Head'?.009:.011);
 for(let i=0;i<count;i++){
  let lo=0,hi=cdf.length-1,pick=rand()*area;
  while(lo<hi){let m=(lo+hi)>>>1;if(cdf[m]<pick)lo=m+1;else hi=m}
  const u=Math.sqrt(rand()),v=rand(),wa=1-u,wb=u*(1-v),wc=u*v;
  const ia=idx[lo*3],ib=idx[lo*3+1],ic=idx[lo*3+2];
  const interp=(out,attr)=>out.fromBufferAttribute(attr,ia).multiplyScalar(wa)
    .addScaledVector(b.fromBufferAttribute(attr,ib),wb).addScaledVector(c.fromBufferAttribute(attr,ic),wc);
  interp(center,attrs.position);interp(n,attrs.normal).normalize();
  const x=center.x,y=center.y,z=center.z,abs=Math.abs;
  // Short velvet around the expressions. Longer tufts follow the cheek bones and the tail.
  const cheek=head?sat((abs(x)-.17)*7)*sat((.392-y)*6)*sat((y+.1)*8):0;
  const face=head?sat((z-.13)*13)*sat((.27-abs(x))*15)*sat((.42-y)*14):0;
  const ripple=Math.sin(x*42+z*17+2*Math.sin(y*26))*.5+Math.sin(y*51+z*31+x*10)*.5;
  const length=lengthBase*(.46+.8*rand()+.14*ripple)*(1+.41*cheek-.81*face);
  const w=(.00165+.0016*rand())*(1-.52*face);
  lift.copy(n).multiplyScalar(.94);
  lift.x+=(rand()-.5)*.57+.25*ripple+(head?x*1.41:0);
  lift.y+=(rand()-.5)*.58+(ear?.57:tail?.44:head?-.62-.47*cheek:-.49);
  lift.z+=(rand()-.5)*.53+(head?-.50:-.09);
  lift.addScaledVector(n,Math.max(0,.61-lift.dot(n))).normalize();
  side.set(rand()-.5,rand()-.5,rand()-.5).cross(n).normalize();
  const shade=.91+.185*rand()+.037*ripple;
  interp(a,attrs.color).multiplyScalar(255*shade);
  const s=uv?attrs.uv.getX(ia)*wa+attrs.uv.getX(ib)*wb+attrs.uv.getX(ic)*wc:0;
  const t=uv?attrs.uv.getY(ia)*wa+attrs.uv.getY(ib)*wb+attrs.uv.getY(ic)*wc:0;
  n.addScaledVector(side,(rand()-.5)*.19).normalize();
  for(let j=0;j<3;j++){
   const k=i*3+j,tip=j===2;
   b.copy(center);
   if(tip)b.addScaledVector(lift,length);
   else b.addScaledVector(n,-Math.min(.0013,length*.16)).addScaledVector(side,(j?1:-1)*w);
   b.toArray(pos,k*3);n.toArray(nor,k*3);
   const tint=tip?1.13:.875;
   rgb[k*3]=Math.min(255,a.x*tint);rgb[k*3+1]=Math.min(255,a.y*tint);rgb[k*3+2]=Math.min(255,a.z*tint);
   if(uv){uv[2*k]=s;uv[2*k+1]=t}
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));
 geo.setAttribute('color',new T.BufferAttribute(rgb,3,true));
 if(uv)geo.setAttribute('uv',new T.BufferAttribute(uv,2));
 geo.computeBoundingSphere();
 let mat=state.pileMats.get(source.material);
 if(!mat){
  mat=source.material.clone();mat.side=T.DoubleSide;mat.name+='-down';
  mat.onBeforeCompile=shader=>{
   source.material.onBeforeCompile(shader);
   // Both sides share the underlying surface normal, including at grazing angles.
   shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',
    '#include <normal_fragment_begin>\n if (!gl_FrontFacing) normal = -normal;');
  };
  state.pileMats.set(source.material,mat);
 }
 const mesh=new T.Mesh(geo,mat);mesh.name=source.name+'-down';
 source.add(mesh);state.pile.push(mesh);
}
function furDetail56(p,distance){
 const level=distance<4.8?1:distance<7?.47:distance<10?.18:0;
 if(p.detail===level)return;p.detail=level;
 for(const m of p.pile){
  m.visible=level>0;
  m.geometry.setDrawRange(0,3*Math.floor(m.geometry.attributes.position.count*level/3));
 }
}

async function unpack(bytes,loadImage,soft64=true){
 const data=new DataView(bytes);
 const end=20+data.getUint32(12,true);
 const gl=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,end-20)));
 const base=end+8;
 function view(id){
  const v=gl.bufferViews[id];
  return new Uint8Array(bytes,base+v.byteOffset,v.byteLength);
 }
 function access(n){
  const a=gl.accessors[n],raw=view(a.bufferView),type={5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType];
  return new T.BufferAttribute(new type(bytes,raw.byteOffset,raw.byteLength/type.BYTES_PER_ELEMENT),{VEC4:4,VEC3:3,VEC2:2,SCALAR:1}[a.type],!!a.normalized);
 }
 const tex=new T.Texture(await loadImage(view(gl.images[0].bufferView)));
 tex.colorSpace=T.SRGBColorSpace;tex.flipY=false;tex.needsUpdate=true;
 const materials=gl.materials.map(entry=>{
  const p=entry.pbrMetallicRoughness;
  const m=new T.MeshStandardMaterial({vertexColors:true,metalness:p.metallicFactor,roughness:p.roughnessFactor,
    map:p.baseColorTexture?tex:null,emissive:new T.Color().fromArray(entry.emissiveFactor||[0,0,0])});
  m.name=entry.name;
  if(m.name==='Wool'||m.name==='Coat'||m.name==='Fabric'){
   m.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 vFleece;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vFleece = position;');
    shader.fragmentShader='varying vec3 vFleece;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     float rim = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.0);
     vec3 cell=fract(floor(vFleece*495.0)*vec3(.173,.271,.139));
     cell+=dot(cell,cell.yzx+19.19);
     float grain=fract((cell.x+cell.y)*cell.z)-.5;
     outgoingLight *= 1.0+.069*grain;
     outgoingLight += rim * (.065+.31*diffuseColor.rgb) * clamp(.92+normal.y,.25,1.35);
     vec3 sheen = max(outgoingLight-0.53, vec3(0.0));
     outgoingLight = min(outgoingLight, vec3(0.53)) + .47*(1.0-exp(-2.128*sheen));
     #include <opaque_fragment>`);
   };
  }
  return m;
 });
 const fur={pile:[],pileMats:new Map()};
 const species=roster.findIndex(x=>x.id===gl.scenes[0].name);
 const nodes=gl.nodes.map(entry=>{
  const node=new T.Group();node.name=entry.name;node.position.fromArray(entry.translation);
  if(entry.mesh!=null)for(const p of gl.meshes[entry.mesh].primitives){
   const geo=new T.BufferGeometry();
   for(const [key,value] of Object.entries(p.attributes))geo.setAttribute({POSITION:'position',NORMAL:'normal',COLOR_0:'color',TEXCOORD_0:'uv'}[key],access(value));
   geo.setIndex(access(p.indices));geo.computeBoundingSphere();
   const obj=new T.Mesh(geo,materials[p.material]);obj.name=entry.name+'-'+obj.material.name;node.add(obj);
   if(soft64)sculpt64(obj,entry.name,species);
   pile56(obj,entry.name,species,fur);
  }
  return node;
 });
 gl.nodes.forEach((e,i)=>(e.children||[]).forEach(c=>nodes[i].add(nodes[c])));
 const model=nodes[gl.scenes[0].nodes[0]];
 if(soft64)finish64(model,species);
 const mixer=new T.AnimationMixer(model);
 const actions={};
 for(const anim of gl.animations){
  const tracks=anim.channels.map(({sampler,target})=>{
   const spl=anim.samplers[sampler];
   const property={rotation:'quaternion',translation:'position',scale:'scale'}[target.path];
   const track=target.path==='rotation'?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
   const values=access(spl.output).array;
   if(soft64)gesture64(nodes[target.node].name,anim.name,property,values,species);
   return new track(nodes[target.node].uuid+'.'+property,access(spl.input).array,values);
  });
  const clip=new T.AnimationClip(anim.name,-1,tracks);model.animations.push(clip);actions[anim.name]=mixer.clipAction(clip);
 }
 return {model,mixer,actions,pile:fur.pile};
}

const api52=campusRooms52(),sid='yuxi-r52:';
const heights=[1.38,1.64,1.48,1.33,1.36];
const motions=['Idle','Walk','Walk','Jump','Wave'];
const songs52=['起风了（旧版）','记念'];
let selfAnimal=2,third=false,follow=3.13,mixCam=0,arm=0,headAngle=0,locomotion=0,
    wavingUntil=0,waveCount=0,photoMode=null,savePhoto=false;
let room=null,status52='',owner=false,selected=2,invitation='',peekTimer=0,hover=-1,working=false,previews,previewFrame=0;
let assets=null,loaded=false,modelLoading=null;
const root52=new T.Group();
root52.name='V64';
const inRoom=()=>!!room;
const online=()=>mode==='play'||mode==='panel'&&origin==='play';
function angleDiff(a){return Math.atan2(Math.sin(a),Math.cos(a))}
function changeView(){
 if(Kart58.driving()){tip('按 F 下车后再使用',1200);return}

 if(player.fly){tip('请先按 F 回到地面');return}
 third=!third;
 if(third)ensure().catch(problem);
 tip(third?'第三人称　·　滚轮调节距离':'第一人称',1600);viewStatus();
}
function viewStatus(){
 $('#view52').setAttribute('aria-label',third?'切回第一人称':'切到第三人称');
 $('#view52').classList.toggle('active52',third);
 $('#team52').hidden=!room;
}
function entered(){
 third=!!room;arm=0;mixCam=third?1:0;headAngle=player.yaw;locomotion=0;wavingUntil=0;
 if(room){
  const spawn=[[-2.42,-10.3],[-1.22,-11.12],[0,-11.72],[1.22,-11.12],[2.42,-10.3]][selfAnimal];
  let [x,s]=Gate.at(...spawn),y=floorAt(x,s,ground(x,s))[0];
  if(clearAt(x,y,s))Object.assign(player,{x,s,y,viewY:y});
  player.pitch=.057;
 }
 viewStatus();if(third)ensure().catch(problem);
}
function motion(dx,ds,move,run,dt){
 const now=performance.now();
 if(move>.0001&&player.grounded)wavingUntil=0;
 locomotion=!player.grounded?3:move>.0001?(run?2:1):now<wavingUntil?4:0;
 let target=player.yaw;
 if(move>.0001&&Math.hypot(dx,ds)>.0002)target=Math.atan2(dx,ds);
 if(move>.0001||(!third&&!photoMode)||guided)headAngle+=angleDiff(target-headAngle)*(1-Math.exp(-dt*15));
}
function wave(){
 if(Kart58.driving()){tip('按 F 下车后再使用',1200);return}

 if(player.fly||!player.grounded)return;
 if(!third&&!room&&!photoMode)changeView();
 wavingUntil=performance.now()+2310;waveCount=(waveCount+1)%65536;locomotion=4;
 if(!third&&!photoMode)tip('挥了挥手',1100);
}
function problem(e){console.error(e);third=false;tip('角色加载失败，请使用完整的 V64 文件重新打开。')}
function key(e){
 if(mode!=='play'||e.altKey||e.metaKey||e.ctrlKey)return false;
 const k=e.code;
 if(photoMode){
  if(!e.repeat){
   if(k==='KeyP'||k==='Escape')togglePhoto();
   if(k==='Enter'||k==='NumpadEnter')savePhoto=true;
   if(k==='KeyH')wave();
  }
  if(k!=='Escape')e.preventDefault();return true;
 }
 if(!['KeyP','KeyV','KeyH','KeyR'].includes(k))return false;
 e.preventDefault();if(e.repeat)return true;
 if(k==='KeyV')changeView();
 if(k==='KeyP')togglePhoto();
 if(k==='KeyH')wave();
 if(k==='KeyR')openPanel('party');
 return true;
}

// The same oriented collision boxes and storeys as the walking controller, in campus x / s / y.
const levelGrid=new Map();
function indexLevels(){
 for(const f of floors){
  for(let i=Math.floor(f[0]/8);i<=Math.floor(f[1]/8);i++)for(let j=Math.floor(f[2]/8);j<=Math.floor(f[3]/8);j++){
   const k=i*1024+j;
   if(!levelGrid.has(k))levelGrid.set(k,[]);
   levelGrid.get(k).push(f);
  }
 }
}
function trace(a,b,r=0,labels=false){
 const x=a.x,s=-a.z,y=a.y,dx=b.x-x,ds=-b.z-s,dy=b.y-y;
 let end=1;
 const length=Math.max(.01,a.distanceTo(b));
 const l=Math.floor((Math.min(x,b.x)-r)/8),h=Math.floor((Math.max(x,b.x)+r)/8);
 const u=Math.floor((Math.min(s,-b.z)-r)/8),v=Math.floor((Math.max(s,-b.z)+r)/8);
 function limit(p,d,lo,hi){
  if(Math.abs(d)<1e-8)return p>=lo&&p<=hi;
  let t=(lo-p)/d,t2=(hi-p)/d;
  if(t>t2){let temp=t;t=t2;t2=temp}
  from=Math.max(from,t);to=Math.min(to,t2);
  return from<=to;
 }
 let from=0,to=1;
 function box(f,bot,top){
  from=0;to=end;
  if(!limit(y,dy,bot-r,top+r))return;
  const rot=f[6];
  if(rot){
   const [X,S,c,k,w,d]=rot,m=x-X,n=s-S;
   if(!limit(m*c+n*k,dx*c+ds*k,-w-r,w+r)||!limit(n*c-m*k,ds*c-dx*k,-d-r,d+r))return;
  }else if(!limit(x,dx,f[0]-r,f[1]+r)||!limit(s,ds,f[2]-r,f[3]+r))return;
  if(to<=.003)return;
  end=Math.min(end,Math.max(0,from-.02/length));
 }
 for(let i=l;i<=h;i++)for(let j=u;j<=v;j++){
  const k=1024*i+j;
  for(let f of grid.get(k)||[]){
   if(labels&&f[5]-f[4]<.18&&f.tread)continue;
   box(f,f[4],f[5]);
  }
  for(let f of levelGrid.get(k)||[]){
   if(typeof f[4]==='number')box(f,f[4]-.19,f[4]);
  }
 }
 // Also check inclined paths, mountainsides, flights of steps and custom floor functions.
 const n=Math.ceil(length/(labels?.37:.154));
 for(let j=1;j<=n&&j/n<end+.00001;j++){
  const t=j/n,X=x+dx*t,S=s+ds*t,Y=y+t*dy;
  if(ground(X,S,Y)>Y-r-.03){end=(j-1)/n;break}
  const k=Math.floor(X/8)*1024+Math.floor(S/8);
  for(let f of levelGrid.get(k)||[]){
   if(typeof f[4]!=='function'||X<f[0]||S<f[2]||X>f[1]||S>f[3])continue;
   if(f[6]){const [o,p,c,g,w,d]=f[6];if(Math.abs((X-o)*c+(S-p)*g)>w||Math.abs((S-p)*c-(X-o)*g)>d)continue}
   const H=f[4](X,S);if(Number.isFinite(H)&&Y>=H-.2-r&&Y<=H+r)end=Math.min(end,(j-1)/n);
  }
 }
 return end;
}
function togglePhoto(){
 if(Kart58.driving()){tip('按 F 下车后再使用',1200);return}

 if(player.fly){tip('按 F 回到地面再合影');return}
 resetControls();guided=null;
 if(photoMode){photoMode=null;savePhoto=false;$('#hud').classList.remove('photo52');arm=0;mixCam=third?1:0}
 else{
  photoMode={yaw:headAngle+PI,pitch:-.124,dist:4.84};ensure().catch(problem);
  arm=0;$('#hud').classList.add('photo52');
 }
}
function looking(x,y){
 if(!photoMode)return false;
 photoMode.yaw+=x*.005;photoMode.pitch=sat(photoMode.pitch-y*.004,-1.16,.41);return true;
}
function camera52(dt){
 if(typeof Table62!=='undefined'&&Table62.active()){Table62.camera();return false}
 if(Kart58.driving()){Kart58.camera(dt);return false}
 if(player.fly){arm=0;mixCam=0;return false}
 const p=player,aim=photoMode?1:+third;
 if(!photoMode){
  const rate=dt/.30;
  mixCam+=sat(aim-mixCam,-rate,rate);
 }else mixCam=1;
 if(mixCam<.001){arm=0;return false}
 const e=mixCam*mixCam*(3-2*mixCam),yaw=photoMode?photoMode.yaw:p.yaw;
 const pitch=photoMode?photoMode.pitch:mix(p.pitch,sat(p.pitch-.212,-1.18,.394),e);
 const distance=(photoMode?photoMode.dist:follow)*e;
 const center=V(p.x,p.viewY+(photoMode?.88:mix(1.7,1.43,e)),-p.s);
 const d=V(-Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
 const goal=center.clone().addScaledVector(d,distance);
 const safe=distance*trace(center,goal,.129);
 // Immediate retraction, smooth expansion. Hide the local mesh when it fills the near plane.
 arm=!arm||safe<arm?safe:mix(arm,safe,1-Math.exp(-dt*15));
 cam.position.copy(center).addScaledVector(d,arm);cam.rotation.set(pitch,-yaw,0,'YXZ');
 return arm>1.62&&e>.39;
}
function after(){
 if(!photoMode||!savePhoto||mode!=='play')return;
 savePhoto=false;
 screen3.toBlob(b=>{
  if(!b)return;
  const u=URL.createObjectURL(b),a=document.createElement('a');
  a.href=u;a.download='重返附中-合影-'+new Date().toISOString().replace(/[:.]/g,'-')+'.png';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),10000);
 },'image/png');
}

function unpack64(src){
 const bin=atob(src),bytes=new Uint8Array(bin.length);
 for(let i=0;i<bytes.length;i++)bytes[i]=bin.charCodeAt(i);
 return bytes.buffer;
}
function texture52(bytes){
 return new Promise((ok,no)=>{
  const img=new Image(),url=URL.createObjectURL(new Blob([bytes],{type:'image/png'}));
  img.onload=()=>{URL.revokeObjectURL(url);ok(img)};
  img.onerror=()=>{URL.revokeObjectURL(url);no(new Error('模型纹理未载入'))};img.src=url;
 });
}
function contact(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 const c=canvas.getContext('2d'),fall=c.createRadialGradient(64,64,5,64,64,64);
 fall.addColorStop(0,'rgba(0,0,0,.93)');fall.addColorStop(.4,'rgba(0,0,0,.82)');
 fall.addColorStop(.66,'rgba(0,0,0,.42)');fall.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=fall;c.fillRect(0,0,128,128);
 const mesh=new T.Mesh(new T.PlaneGeometry(1.35,1.09),new T.MeshBasicMaterial({color:0x000000,map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetUnits:-3,fog:false,toneMapped:false}));
 mesh.rotation.x=-Math.PI/2;mesh.position.y=.027;return mesh;
}
function title52(p,entry,host){
 const text=entry.name;
 if(p.tag&&p.text===text&&p.host===host)return;
 if(p.tag){p.tag.removeFromParent();p.tag.material.map.dispose();p.tag.material.dispose()}
 const a=document.createElement('canvas'),c=a.getContext('2d');
 const font='600 48px "PingFang SC","Microsoft YaHei",sans-serif';
 c.font=font;const left=host?88:64;
 a.width=Math.ceil(c.measureText(text).width)+left+34;a.height=90;
 const fill=c.createLinearGradient(0,1,0,89);
 fill.addColorStop(0,'rgba(28,55,57,.92)');fill.addColorStop(1,'rgba(15,31,36,.9)');
 c.fillStyle=fill;c.strokeStyle=host?'#ffdea4':'rgba(255,251,236,.42)';c.lineWidth=3;
 c.beginPath();if(c.roundRect)c.roundRect(2,2,a.width-4,86,43);else c.rect(2,2,a.width-4,86);
 c.fill();c.stroke();c.fillStyle=host?'#ffd588':roster[p.i].tint;
 c.beginPath();
 if(host){
  c.moveTo(26,31);c.lineTo(39,42);c.lineTo(49,25);c.lineTo(59,42);
  c.lineTo(72,31);c.lineTo(67,57);c.lineTo(31,57);c.closePath();c.fill();c.fillRect(32,60,34,4);
 }else{c.arc(38,45,11,0,2*Math.PI);c.fill()}
 c.font=font;c.fillStyle='#fffbed';c.textBaseline='middle';c.fillText(text,left,47);
 const tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace;
 p.tag=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false,depthTest:true,toneMapped:false,fog:false}));
 p.text=text;p.host=host;p.tag.visible=false;p.aspect=a.width/a.height;p.tag.name='Name56';
 p.group.add(p.tag);
}
function nameplate56(p,me,len,x,y,s,riding=false){
 const person=room?.members?.find(m=>m.animal===p.i);
 if(p.tag)p.tag.visible=false;
 if(!person||photoMode||me&&!third||len>=12)return;
 const eye=cam.position;
 const h=riding?(heights[p.i]+.09)*.8+.17:heights[p.i]+.09+.53*p.model.position.y;
 const point=V(x,y+h,-s),dist=eye.distanceTo(point);
 // Project this label at the current FOV so the text stays legible on desktop and when zooming.
 const pixel=2*Math.tan(cam.fov*Math.PI/360)*dist/Math.max(360,window.innerHeight);
 const scale=sat(pixel*30,.077,.465);
 point.y+=scale*.57;
 if(trace(eye,V(x,y+.87,-s),.014,true)<.998||trace(eye,point,.018,true)<.998)return;
 title52(p,person,person.id===room.host);
 p.tag.position.y=point.y-y;p.tag.scale.set(p.aspect*scale,scale,1);
 p.tag.material.opacity=me?.91:sat((12-len)/3);p.tag.visible=true;
}

function ensure(){
 if(modelLoading)return modelLoading;
 const packed=JSON.parse($('#walk-animals').textContent);
 modelLoading=Promise.all(roster.map(async({id},i)=>{
  const a=await unpack(await fetch(packed[id],{cache:'force-cache'}).then(r=>{if(!r.ok)throw Error('角色暂时未能载入');return r.arrayBuffer()}),texture52);
  const g=new T.Group(),shade=contact();
  heights[i]=new T.Box3().setFromObject(a.model,true).max.y;
  g.add(a.model,shade);g.visible=false;root52.add(g);
  a.model.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=true}});
  a.actions.Jump.setLoop(T.LoopOnce,1);a.actions.Jump.clampWhenFinished=true;
  a.actions.Idle.play();a.actions.Idle.time=.61*i;a.mixer.update(0);
  return {...a,i,group:g,shade,anim:'Idle',wave:-1,rot:0,stamp:-1,samples:[]};
 })).then(p=>{assets=p;loaded=true;return p}).catch(e=>{modelLoading=null;throw e});
 return modelLoading;
}
function drive(p,move,wave,dt){
 const next=motions[move];
 if(p.anim!==next||next==='Wave'&&p.wave!==wave){
  const prev=p.actions[p.anim];
  if(p.anim==='Jump'&&next!=='Jump')p.landing=.16;
  if(p.anim!==next)prev.fadeOut(next==='Jump'?.08:.12);
  p.actions[next].reset().setEffectiveWeight(1).setEffectiveTimeScale(1).fadeIn(next==='Jump'?.08:.12).play();
  p.anim=next;
 }
 p.wave=wave;
 p.actions.Walk.timeScale=move===2?1.82:1.14;
 p.mixer.update(dt);
 const airborne=move===3;
 p.landing=airborne?0:Math.max(0,(p.landing||0)-dt);
 const press=.038*Math.sin(Math.PI*p.landing/.16);
 p.model.scale.set(1+.35*press,1-press,1+.35*press);
 p.model.position.y=mix(p.model.position.y,airborne?.024:0,1-Math.exp(-21*dt));
 p.model.rotation.z=mix(p.model.rotation.z,airborne?.031:0,1-Math.exp(-13*dt));

}
function rosterUpdate(members,serverNow){
 Kart58.sync(members);
 if(!loaded)return;
 const now=performance.now();
 for(const p of assets){
  const entry=members.find(m=>m.animal===p.i);
  if(!entry?.pose){p.samples.length=0;p.stamp=-1;continue}
  if(p.actor!==entry.id){p.samples.length=0;p.actor=entry.id;p.stamp=-1}
  if(p.stamp>=entry.stamp)continue;
  const q=entry.pose,stamp=entry.stamp,previous=p.samples.at(-1);
  const kart=entry.kart?.[0]===2,speed=kart?Math.abs(entry.kart[5]):0;
  const gap=stamp-p.stamp;
  let time=stamp+sat(entry.dt63||0,-56,56);
  if(previous&&time<=previous.at)time=Math.max(stamp,previous.at+1);
  // Clock offset comes from server replies. Packet arrival jitter must not change playback speed.
  const offset=now-(Number.isFinite(serverNow)?serverNow:stamp);
  let reset=!previous||gap>670||now-p.received>730||p.riding!==kart;
  if(!reset){
   const old=previous.q,delta=Math.hypot(q[0]-old[0],q[1]-old[1],q[2]-old[2]);
   // Normal driving can cover several metres in one network interval.
   const limit=kart?Math.max(3.3,1.55+(time-previous.at)*.001*Math.min(27,Math.max(p.speed61,speed)+5)):Math.max(3.3,gap*.009);
   reset=delta>limit;
  }
  if(reset){
   p.samples.length=0;p.draw63=null;p.offset=offset;p.lastFrame=now;
   p.period61=78;p.jitter61=0;p.buffer61=118;p.cursor=now-offset-p.buffer61;
  }else{
   p.offset+=sat(offset-p.offset,-40,40)*.1;
   const elapsed=now-p.received;
   const variation=Math.max(Math.abs(gap-p.period61),Math.abs(elapsed-p.period61));
   p.jitter61=mix(p.jitter61,Math.min(160,variation),.16);
   p.period61=mix(p.period61,sat(gap,35,200),.13);
   const target=sat(1.38*p.period61+1.72*p.jitter61,100,228);
   p.buffer61=mix(p.buffer61,target,target>p.buffer61?.3:.08);
  }
  p.samples.push({q,at:time});p.stamp=stamp;
  p.riding=kart;p.received=now;p.speed61=speed;
  if(p.samples.length>12)p.samples.shift();
 }
}
function snapshot(p,now){
 const a=p.samples;
 if(!a.length)return null;
 const frame=Math.max(0,now-p.lastFrame);p.lastFrame=now;
 const goal=now-p.offset-p.buffer61;
 // Keep the playback clock monotonic. Slowly close the gap instead of snapping on each reply.
 const error=goal-(p.cursor+frame);
 if(frame>450||Math.abs(error)>480)p.cursor=goal;
 else p.cursor+=frame*(1+sat(error/330,-.15,.15));
 const at=p.cursor;
 while(a.length>2&&a[1].at<=at)a.shift();
 const x=a[0],y=a[1]||x,span=Math.max(1,y.at-x.at);
 let u=sat((at-x.at)/span);
 const o=x.q,v=y.q;
 // Only bridge very brief gaps, with a tight distance budget. Never predict a stopped car.
 if(y!==x&&at>y.at&&span>=30&&(p.riding?p.speed61>.25:v[4]===1||v[4]===2)){
  const d=Math.hypot(v[0]-o[0],v[1]-o[1],v[2]-o[2]);
  if(d>.001)u+=Math.min((at-y.at)/span,38/span,.55,(p.riding?.76:.19)/d);
 }
 const result=[mix(o[0],v[0],u),mix(o[1],v[1],u),mix(o[2],v[2],u),o[3]+angleDiff(v[3]-o[3])*Math.min(1,u),v[4],v[5]];
 // A late packet can leave a large distance for one frame. Spread only that
 // catch-up over the next few frames. Explicit resets already clear draw63.
 const last=p.draw63;
 if(last&&frame<90){
  const d=Math.hypot(result[0]-last[0],result[1]-last[1],result[2]-last[2]);
  const budget=(p.riding?Math.max(6,p.speed61*1.39):7.75)*.001*frame+.004;
  if(d>budget&&d<(p.riding?3.5:1.35)){
   for(let j=0;j<3;j++)result[j]=mix(last[j],result[j],budget/d);
  }
 }
 p.draw63=result;
 return result;
}
function netDelay61(elapsed,active){
 return active?Math.max(8,66-elapsed):152;
}
function stats61(r){
 if(activePanel!=='party')return;
 const label=$('#netStats61');
 if(label)label.textContent=r.retry?'正在重连':Number.isFinite(r.rtt)?'服务器往返 '+Math.round(r.rtt)+' ms':'正在测量';
}
function update(dt){
 root52.visible=false;
 if(mode!=='play'||player.fly)return;
 const visible=camera52(dt);
 if(!loaded||!visible&&!room)return;
 root52.visible=true;
 const now=performance.now();
 for(const pal of assets){
  const me=selfAnimal===pal.i;
  const pose=me&&visible?[player.x,player.y,player.s,headAngle,locomotion,waveCount]:!me&&room?snapshot(pal,now):null;
  const g=pal.group;
  if(!me&&typeof Table62!=='undefined'&&Table62.seated(pal.i)){g.visible=false;continue}
  g.visible=!!pose;
  if(!pose)continue;
  const [x,y,s,rot,m,w]=pose;
  g.position.set(x,y,-s);g.rotation.y=PI-rot;
  const len=cam.position.distanceTo(g.position);
  const onKart=!me&&Kart58.placeRemote(pal.i,x,y,s,rot,dt);
  pal.model.visible=pal.shade.visible=!onKart;
  if(onKart){nameplate56(pal,me,len,x,y,s,true);continue}
  if(!me){
   pal.tooNear63=len<(pal.tooNear63?1.52:1.42);
   if(pal.tooNear63){g.visible=false;continue}
  }
  const floor=m===3?floorAt(x,s,y)[0]:y;
  pal.shade.position.y=.024+floor-y;
  pal.shade.material.opacity=.69*sat(1-(y-floor)*.72);
  drive(pal,m,w,dt);
  const low=slow||compactDevice||quality===0||relax>1;
  furDetail56(pal,low&&!photoMode?Math.max(len,me?5.2:7.2):len);
  nameplate56(pal,me,len,x,y,s);

 }
}

function randomKey(){
 return Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
}
async function request(q,leaving=false){

 const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),5800);
 try{
  const res=await fetch(new URL('room52', location.href),{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',priority:'high',body:JSON.stringify(q),keepalive:leaving,signal:ac.signal});
  if(res.status===429&&q.op==='tick')throw Error('请稍候');
  if(res.status>=500)throw Error('网络繁忙');
  if(!res.headers.get('Content-Type')?.includes('application/json'))throw Error('房间暂时没有连上，请稍候再试');
  const body=await res.json();
  if(!body.error&&body.settings&&body.settings.playing)body.settings.ms+=Math.min(150,(Date.now()-(q.sent||Date.now()))*.5);
  return body;
 }finally{clearTimeout(timer)}
}
function hint(text){
 status52=text;
 if($('#netHint52'))$('#netHint52').textContent=text;
 if(mode==='play')tip(text,3200);
}
function receive(r,msg){
 if(room!==r)return;
 if(msg.error){
  if(msg.gone){
   leave();
   if(activePanel==='party'||activePanel==='sound')closePanel(false);
   tip(msg.error+'，已切回单人漫游',4800);
  }
  else hint(msg.error);
  return;
 }
 if(!msg.settings||!Array.isArray(msg.members))return;
 // A tick can complete after a newer host action, even within one millisecond.
 if(msg.serial<=r.serial)return;
 r.serial=msg.serial;
 const oldHost=r.host,prior=r.members,oldLock=r.locked;
 const changed=!r.settings||r.settings.rev!==msg.settings.rev||r.settings.song!==msg.settings.song;
 r.time=msg.now;r.settings=msg.settings;r.host=msg.owner;owner=msg.owner===msg.you;
 r.locked=msg.locked;
 const people=msg.members.map(m=>[m.id,m.name,m.animal].join('/')).join('|');
 const changedPeople=r.roster!==people;r.roster=people;
 r.members=msg.members.map(({id,name,animal})=>({id,name,animal}));
 if(period!==r.settings.period){setTime(r.settings.period);Sound.period();invalidate()}
 try{globalThis.Music?.ensemble(r.settings)}catch(e){console.warn(e)}
 r.near61=msg.members.some(m=>!!m.pose);
 clearTimeout(r.expire61);
 rosterUpdate(msg.members,msg.now);
 if(typeof Table62!=='undefined')Table62.receive(msg,r);
 if(changedPeople||changed||oldHost!==r.host||oldLock!==r.locked){
  showCount(r);
  if(activePanel==='party')refreshParty();
  if(!prior)return;
  const notices=[];
  for(const m of r.members)if(!prior.some(p=>m.id===p.id))notices.push(m.name+' 来了');
  for(const p of prior)if(!r.members.some(m=>m.id===p.id))notices.push(p.name+' 离开了');
  if(oldHost!==r.host)notices.push(owner?'你已成为房主':'新房主是 '+r.members.find(p=>p.id===r.host).name);
  if(oldLock!==r.locked)notices.push(r.locked?'房间已锁，暂停加入':'房间已解锁');
  if(!notices.length&&!owner&&changed)notices.push(times[period][0]+'　·　'+(r.settings.playing?songs52[r.settings.song]:'音乐已暂停'));
  if(notices.length)hint(notices.join('　·　'));
 }
}
function showCount(r){
 $('#teamText52').textContent=(r.locked?'已锁':'邀请')+' · '+r.code+'　'+r.members.length+'/5';
}
function payload(r,op,options){
 const m=mode==='play'&&!(typeof Table62!=='undefined'&&Table62.active())?locomotion:0;
 return {op,options,token:r.token,code:r.code,seq:++r.seq,sent:Date.now(),sample63:Math.round(performance.now()),tt:typeof Table62!=='undefined'?Table62.wire():null,kart:Kart58.wire(),pose:[player.x,player.y,player.s,Kart58.driving()?player.yaw:headAngle,Kart58.driving()?0:m,waveCount,+player.fly]};
}
async function pulse(r){
 if(!r||room!==r||r.pending)return;
 r.pending=true;clearTimeout(r.timer);
 const started=performance.now();
 try{
  const q=payload(r,'tick'),brief=JSON.stringify(q.pose.map(n=>Math.round(n*100)));
  r.rest=brief===r.previousPose?(r.rest||0)+1:0;r.previousPose=brief;
  const msg=await request(q);
  if(room!==r)return;
  r.rtt=performance.now()-started;
  if(r.retry){r.retry=0;showCount(r);hint('已重新连接')}
  stats61(r);
  receive(r,msg);
 }catch(e){
  if(room!==r)return;
  r.retry++;
  if(r.retry===1)r.expire61=setTimeout(()=>{if(room===r&&r.retry)rosterUpdate([])},2500);
  if(r.retry===2){hint('连接中断，正在重连…');$('#teamText52').textContent='重新连接中'}
  stats61(r);
 }
 r.pending=false;
 const backoff=navigator.onLine===false?6000:Math.min(4800,400*2**Math.min(4,r.retry-1))+Math.random()*200;
 const delay=r.retry?backoff:document.hidden?3800:mode==='panel'?620:typeof Table62!=='undefined'&&Table62.active()?Math.max(8,43-(performance.now()-started)):netDelay61(performance.now()-started,r.rest<=16||r.near61||Kart58.driving());
 if(room===r)r.timer=setTimeout(()=>pulse(r),delay);
}
async function changeRoom(options){
 const r=room;if(!r||!owner)return;
 try{receive(r,await request(payload(r,'set',options)))}
 catch{if(room===r)hint('本次调整未送达，请检查连接')}
}
function forgetHash(){
 if(/^#room=/.test(location.hash))try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
}
function leave(){Kart58.reset();
 if(typeof Table62!=='undefined')Table62.clear();
 if(photoMode)togglePhoto();
 if(root52)root52.visible=false;
 if(room){
  const old=room;room=null;owner=false;status52='';
  clearTimeout(old.timer);clearTimeout(old.confirmTimer);clearTimeout(old.expire61);
  request({op:'leave',code:old.code,token:old.token},true).catch(()=>{});
  rosterUpdate([]);invitation='';forgetHash();
  try{globalThis.Music?.ensemble(null)}catch{}
  if(period!==old.previous){setTime(old.previous);Sound.period();invalidate()}
 }
 viewStatus();
}
function invited(code){
 if(room)return;
 if(activePanel==='lobby52')closing('lobby52');
 invitation=code;openPanel('lobby52');
}
function roomLink(){
 const base=new URL('./',location.href).href;
 return base+'#room='+room.code;
}
async function copyLink(){
 if(!room)return;
 const input=$('#link52'),r=room;
 if(r.locked){hint('请先解锁，再邀请新同学');return}
 const copied=()=>{if(room===r)hint('链接已复制，把它发给同学吧')};
 try{await navigator.clipboard.writeText(roomLink());copied()}
 catch{
  if(room!==r||activePanel!=='party')return;
  input.focus();input.select();input.setSelectionRange?.(0,input.value.length);
  try{if(!document.execCommand('copy'))throw Error();copied()}
  catch{hint('请复制已选中的邀请链接')}
 }
}
let attempt52=0;
async function register(){
 if(working||activePanel!=='lobby52')return;
 const name=api52.cleanName($('#nick52').value),code=$('#code52').value.trim();
 const joining=$('#join52').getAttribute('aria-pressed')==='true';
 if(!name||[...name].length>10){$('#nick52').focus();hint('请填 1 至 10 个字的昵称');return}
 if(joining&&!/^\d{6}$/.test(code)){hint('请输入六位房间号');$('#code52').focus();return}
 const go=$('#go52'),token=randomKey(),id=attempt52,previous=period;
 if(go.disabled)return;
 if(Sound.enabled)Sound.start();
 working=true;go.disabled=true;hint('正在校门口集合…');
 try{
  await ensure();if(attempt52!==id)return;
  const req={op:joining?'join':'create',code,name,token,animal:selected,period,sent:Date.now(),song:globalThis.Music?.selected?.()||0};
  const msg=await request(req);
  if(id!==attempt52||activePanel!=='lobby52'){
   if(msg.code)request({op:'leave',token,code:msg.code},true).catch(()=>{});return
  }
  if(msg.error){hint(msg.error);return}
  if(!msg.you||!msg.members)throw Error('空房间');
  try{localStorage.setItem(sid+'nickname',name);localStorage.setItem(sid+'animal',String(req.animal))}catch{}
  selfAnimal=req.animal;
  const r=room={code:msg.code,token,me:msg.you,previous,seq:0,serial:0,time:0,retry:0};
  working=false;closing('lobby52');$('#home').style.visibility='';$('#overlay').hidden=true;activePanel='';previousPanel='';
  invitation='';forgetHash();status52='';
  // No pointer lock while the host copies the link. 'Continue' takes it on click.
  enter(0,joining);receive(r,msg);pulse(r);
  if(owner){openPanel('party');hint('房间已建好，把同一条链接发给最多四位同学。')}
  else tip('已加入 '+msg.code+'　·　V 切换人称　H 挥手　R 房间',5300);
 }catch(e){
  console.warn(e);
  if(id===attempt52)hint('暂时没有连上校园，请检查网络后重试。')
 }finally{
  if(id===attempt52){working=false;go.disabled=selected<0}
 }
}

const art52=['橘猫','白兔','柯基','企鹅','小熊猫'];
function init(){
 indexLevels();scene.add(root52);
 $('#view52').onclick=changeView;$('#wave52').onclick=wave;
 $('#snap52').onclick=$('#out52').onclick=togglePhoto;
 $('#take52').onclick=()=>savePhoto=true;
 screen3.addEventListener('wheel',e=>{
  if(Kart58.driving())return;
  if(mode!=='play'||player.fly||!third&&!photoMode)return;
  e.preventDefault();
  const scale=Math.exp(sat(e.deltaY*(e.deltaMode?16:1),-200,200)*.00136);
  if(photoMode)photoMode.dist=sat(photoMode.dist*scale,1.8,9.3);
  else follow=sat(follow*scale,1.8,5.84);
 },{passive:false});
 window.addEventListener('online',()=>pulse(room));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)pulse(room)});
 window.addEventListener('pagehide',()=>{if(room)leave()});
 try{const n=Number(localStorage.getItem(sid+'animal')??2);if(Number.isInteger(n)&&n>=0&&n<5)selfAnimal=n}catch{}
}
function closing(id){
 if(id!=='lobby52')return;
 cancelAnimationFrame(previewFrame);clearInterval(peekTimer);attempt52++;
 if(previews){previews.release();previews.canvas.remove();previews=null}
 if(loaded)for(const a of assets){
  root52.add(a.group);a.group.visible=false;a.group.scale.setScalar(1);
  a.group.rotation.set(0,0,0);a.model.rotation.set(0,0,0);a.model.position.set(0,0,0);a.model.scale.setScalar(1);a.landing=0;
 }
 working=false;hover=-1;invitation='';forgetHash();
}
let boothRenderer;
async function booth(token){
 await ensure();if(activePanel!=='lobby52'||token!==attempt52)return;
 const area=$('#yard52');area.removeAttribute('aria-busy');
 if(!boothRenderer)boothRenderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 const r=boothRenderer,v=r.domElement,scene2=new T.Scene(),lens=new T.OrthographicCamera(-2.62,2.62,1,-1,.03,14);
 v.setAttribute('aria-hidden','true');area.prepend(v);
 const gpu=r.getContext();let fence=null;
 previews={canvas:v,release(){if(fence)gpu.deleteSync(fence);fence=null}};
 scene2.add(new T.HemisphereLight(0xfffbf1,0xf0f5ff,1.81));
 for(const [c,p,x,y,z] of [[0xffeed6,2.35,-4,5,4],[0xffe2b7,2.46,3,4,-3],[0xdef8ff,1.12,3,2,4]]){
  const d=new T.DirectionalLight(c,p);d.position.set(x,y,z);scene2.add(d);
 }
 lens.position.set(0,1.75,6);lens.lookAt(0,.84,0);
 for(const a of assets){
  scene2.add(a.group);a.group.position.set([-2.088,-1.078,-.038,.972,1.945][a.i],0,0);
  a.group.rotation.y=a.i===4?.32:(2-a.i)*.086;
  a.group.visible=true;furDetail56(a,0);if(a.tag)a.tag.visible=false;
  a.shade.material.opacity=.42;a.shade.position.y=0;
 }
 let last=0,w=0,h=0;
 function draw(ms){
  if(activePanel!=='lobby52'||token!==attempt52)return;
  previewFrame=requestAnimationFrame(draw);
  if(document.hidden||ms-last<(slow||compactDevice?66:39))return;
  // Avoid queues of animated thumbnails on a slow or busy GPU.
  if(fence){
   if(gpu.clientWaitSync(fence,0,0)===gpu.TIMEOUT_EXPIRED)return;
   gpu.deleteSync(fence);fence=null;
  }
  let dt=Math.min(.075,(ms-last)*.001);last=ms;
  if(w!==v.clientWidth||h!==v.clientHeight){
   w=v.clientWidth;h=v.clientHeight;
   if(!w||!h){w=h=0;return}
   r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));r.setSize(w,h,false);
   lens.top=2.62*h/w;lens.bottom=-lens.top;lens.updateProjectionMatrix();
  }
  assets.forEach((a,i)=>{
   const chosen=selected===i&&hover<0||hover===i;
   const g=a.group;
   const taken=blocked52.includes(i);
   const goal=(taken?.82:chosen?1.055:.91)*Math.min(1,lens.top/.965);
   g.scale.setScalar(mix(g.scale.x,goal,1-Math.exp(-10*dt)));
   g.position.z=mix(g.position.z,chosen?.21:0,1-Math.exp(-10*dt));
   g.rotation.y=i===4?.32+.057*Math.sin(ms*.00121+i):(2-i)*.086+Math.sin(ms*.00121+i)*.125;
   furDetail56(a,chosen&&!taken?(slow||compactDevice?5:0):7.7);
   drive(a,chosen&&!taken?4:0,0,dt);
  });
  r.render(scene2,lens);
  if(gpu.fenceSync){fence=gpu.fenceSync(gpu.SYNC_GPU_COMMANDS_COMPLETE,0);gpu.flush()}
 }
 draw(performance.now());
}
let blocked52=[];
function lobby(p){
 const epoch=++attempt52;
 status52='';blocked52=[];selected=selfAnimal;working=false;
 $('#pt').textContent='校门口见';
 p.innerHTML=`<div class="intro52"><span>选个小伙伴</span><small>V64　·　每间最多 5 人</small></div>
 <div id="yard52" aria-busy="true"><div id="pals52">${art52.map((n,i)=>`<button type="button" data-pick52="${i}" aria-label="${n}"><span>${n}</span></button>`).join('')}</div></div>
 <form id="form52"><div class="tabs52"><button id="create52" type="button">创建房间</button><button id="join52" type="button">加入房间</button></div>
 <div class="fields52"><label>你的昵称<input id="nick52" type="text" maxlength="20" placeholder="头顶显示的名字" autocomplete="off" spellcheck="false"></label>
 <label id="codeBox52" hidden>房间号<input id="code52" type="text" maxlength="6" inputmode="numeric" placeholder="六位数字" autocomplete="off"></label>
 <button type="submit" id="go52" class="cta">出发</button></div></form>
 <div id="netHint52" role="status"></div><div class="small52" id="guide52"></div>`;
 try{$('#nick52').value=localStorage.getItem(sid+'nickname')||''}catch{}
 const input=$('#code52'),join=$('#join52'),create=$('#create52');
 input.value=invitation;
 const options=$$('[data-pick52]');
 let closed=false,query=0,checking='';
 function repaint(){
  if(selected<0||blocked52.includes(selected))selected=roster.findIndex((a,i)=>!blocked52.includes(i));
  options.forEach((b,i)=>{
   b.disabled=blocked52.includes(i);b.setAttribute('aria-pressed',String(i===selected));
   b.firstElementChild.textContent=b.disabled?'已选走':art52[i];
  });
  $('#go52').disabled=working||closed||selected<0;
 }
 async function peek(){
  const c=input.value;
  if(checking===c||document.hidden||epoch!==attempt52||working||join.getAttribute('aria-pressed')!=='true'||!/^\d{6}$/.test(c))return;
  const id=++query;checking=c;
  try{
   const j=await request({op:'check',code:c});
   if(id!==query)return;
   if(epoch!==attempt52||working||input.value!==c||join.getAttribute('aria-pressed')!=='true')return;
   blocked52=j.taken||[];closed=!!(j.error||j.locked);
   hint(j.error||(j.locked?'房间已锁，请联系房主解锁':blocked52.length>=5?'房间已满':'已有 '+blocked52.length+' 位同学在校园里'));repaint();
  }catch{if(epoch===attempt52&&id===query&&!working)hint('暂时连不上房间服务')}
  finally{if(id===query)checking=''}
 }
 function tab(joining){
  if(working)return;
  join.setAttribute('aria-pressed',String(joining));create.setAttribute('aria-pressed',String(!joining));
  $('#codeBox52').hidden=!joining;$('#go52').textContent=joining?'加入房间':'创建并进入';
  $('#guide52').textContent=joining?(invitation?'房间号已填好，选好角色和昵称就能见面。':'输入六位房间号，或直接打开同学发来的链接。'):'创建后会显示邀请链接，发给同学就能一起逛校园。';
  closed=false;checking='';query++;blocked52=[];hint('');repaint();if(joining)peek();
 }
 options.forEach((b,i)=>{
  b.onclick=()=>{if(!working){selected=i;repaint()}};
  b.onpointerenter=()=>{if(!b.disabled)hover=i};b.onpointerleave=()=>hover=-1;
 });
 create.onclick=()=>tab(false);join.onclick=()=>tab(true);
 input.oninput=()=>{input.value=input.value.replace(/\D/g,'').slice(0,6);checking='';query++;closed=false;blocked52=[];hint('');repaint();peek()};
 $('#form52').onsubmit=e=>{e.preventDefault();register()};
 tab(!!invitation);peekTimer=setInterval(peek,2700);
 booth(epoch).catch(e=>{console.warn(e);$('#yard52')?.removeAttribute('aria-busy');if(epoch===attempt52)hint('暂时无法显示角色预览，可按名称选择。')});
}
function panel(id,p){
 if(id==='lobby52'){lobby(p);return}
 if(!room){
  $('#pt').textContent='角色与视角';
  p.innerHTML=`<div class="small52">独自返校　·　选一只动物，切到第三人称查看</div><div class="grid">${art52.map((name,i)=>`<button class="${i===selfAnimal?'on':''}" data-solo52="${i}">${name}</button>`).join('')}</div><button class="cta" id="soloCam52">${third?'切回第一人称':'切到第三人称'}</button><div class="small52">V 切换人称　·　H 挥手　·　P 合影　·　R 角色</div>`;
  for(const el of $$('[data-solo52]'))el.onclick=()=>{
   Kart58.remove();selfAnimal=+el.dataset.solo52;try{localStorage.setItem(sid+'animal',String(selfAnimal))}catch{}
   if(player.fly)fly();third=true;ensure().catch(problem);viewStatus();previousPanel='';closePanel();
  };
  $('#soloCam52').onclick=()=>{if(player.fly)fly();changeView();previousPanel='';closePanel()};return;
 }
 $('#pt').textContent='我的房间';
 p.innerHTML=`<div class="roomHead52"><div>房间号 <b>${room.code}</b></div><button id="copy52" class="cta">复制邀请链接</button></div>
 <input id="link52" aria-label="邀请链接" readonly>
 <div id="netHint52" role="status"></div>
 <div class="rosterHead56"><span id="capacity56"></span><button type="button" id="lock56"></button></div>
 <div id="member52"></div>
 <button id="ttRoom62" type="button">直达乒乓球馆</button>
 <div class="roomLabel52" id="holder52"></div>
 <div id="period52">${times.map((v,i)=>`<button data-clock52="${i}" style="--c:${v[2]}">${v[0]}<small>${v[1]}</small></button>`).join('')}</div>
 <div class="roomLabel52">背景音乐</div>
 <div class="tunes52">${songs52.map((n,i)=>`<button data-tune52="${i}"><small>0${i+1}</small>${n}</button>`).join('')}</div>
 <div class="tunes52"><button id="play52"></button><button id="repeat52"></button><button data-panel="sound">本机音量</button></div>
 <div class="small52">地图上只显示自己　·　<span id="netStats61"></span></div>
 <div class="tunes52"><button id="return52" class="cta">继续漫游</button><button id="exit52">退出房间</button></div>`;
 $('#ttRoom62').disabled=Kart58.driving();
 $('#ttRoom62').onclick=()=>Table62.roomDoor();
 $('#lock56').onclick=()=>changeRoom({locked:!room.locked});
 $('#copy52').onclick=copyLink;$('#link52').onclick=e=>e.target.select();
 for(const b of $$('[data-clock52]'))b.onclick=()=>changeRoom({period:+b.dataset.clock52});
 for(const b of $$('[data-tune52]'))b.onclick=()=>changeRoom({song:+b.dataset.tune52});
 $('#play52').onclick=()=>changeRoom({playing:!room.settings.playing});
 $('#repeat52').onclick=()=>changeRoom({repeat:!room.settings.repeat});
 $('#return52').onclick=()=>{previousPanel='';closePanel(false);if(!touch)grab()};
 $('#exit52').onclick=leaveToHome;
 refreshParty();
}
function leaveToHome(){window52Home()}
function refreshParty(){
 if(!room||activePanel!=='party'||!$('#member52'))return;
 stats61(room);
 $('#link52').value=roomLink();
 const lock=$('#lock56');
 lock.hidden=!owner;lock.textContent=room.locked?'解锁房间':'锁定房间';
 lock.setAttribute('aria-pressed',String(room.locked));
 $('#copy52').disabled=room.locked;
 $('#capacity56').textContent='同行同学　'+room.members.length+' / 5'+(room.locked?'　·　已锁':'');
 const list=$('#member52');list.replaceChildren();
 for(const m of room.members){
  const item=document.createElement('div'),dot=document.createElement('i');
  dot.style.background=roster[m.animal].tint;
  const nick=document.createElement('span'),role=document.createElement('small');
  nick.textContent=m.name+(m.id===room.me?'（我）':'');
  role.textContent=(m.id===room.host?'房主　':'')+art52[m.animal];
  item.append(dot,nick,role);
  if(owner&&m.id!==room.me){
   const button=document.createElement('button'),r=room;
   button.type='button';button.textContent=r.confirmId===m.id?'确认移出':'移出';
   button.setAttribute('aria-label',button.textContent+' '+m.name);
   button.onclick=()=>{
    if(room!==r||!owner)return;
    clearTimeout(r.confirmTimer);
    if(r.confirmId===m.id){
     r.confirmId=0;button.disabled=true;
     return changeRoom({kick:m.id}).finally(()=>{if(r===room)refreshParty()});
    }
    r.confirmId=m.id;refreshParty();
    r.confirmTimer=setTimeout(()=>{r.confirmId=0;if(r===room)refreshParty()},4200);
   };
   item.append(button);
  }
  list.append(item);
 }
 $('#holder52').textContent=owner?'校园时段　·　由你设置':'校园时段与音乐由房主设置';
 for(const b of $$('[data-clock52]')){b.disabled=!owner;b.setAttribute('aria-pressed',String(room.settings.period===+b.dataset.clock52))}
 for(const b of $$('[data-tune52]')){b.disabled=!owner;b.setAttribute('aria-pressed',String(room.settings.song===+b.dataset.tune52))}
 $('#play52').textContent=room.settings.playing?(owner?'暂停全房':'播放中'):(owner?'继续播放':'已暂停');
 $('#repeat52').textContent=room.settings.repeat?'单曲循环':'顺序循环';
 $('#play52').disabled=$('#repeat52').disabled=!owner;
 $('#netHint52').textContent=room.retry?'正在重连…':room.locked?'房间已锁，暂停加入':status52||'同一条链接可以发给四位同学。';
}

return {init,key,looking,near63:()=>!!room?.near61,ping62:()=>pulse(room),kartFace:y=>{headAngle=y},kartSkin:()=>selfAnimal,kartEnsure:ensure,kartModels:()=>assets,kartTrace:trace,entered,leave,closing,panel,after,motion,update,invited,togglePhoto,inRoom,photo:()=>!!photoMode,webgl:()=>online()&&((typeof Table62!=='undefined'&&Table62.active())||Kart58.visibleArea()||!!room||third||mixCam>0||!!photoMode)};

})();
// 《重返附中》· V59   校门口的迷你卡丁车   Only active for a player who opts in.
const Kart58=(()=>{
'use strict';
const {sin,cos,atan2,abs,exp,min,max,hypot}=Math,unitBox=new T.BoxGeometry(),plane=new T.PlaneGeometry();
const approach=(a,b,k,dt)=>mix(a,b,1-exp(-k*dt)),angle=d=>atan2(sin(d),cos(d));
const white='#fff9e6',ink='#152849',gold='#ffcd18',deep='#12307a',aqua='#10f4df',red='#e74041';
const v3=(x,y,z)=>new T.Vector3(x,y,z);
function surface(w,h,paint){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;
 const g=cv.getContext("2d");paint(g,w,h);
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 return tex
}
function label(g,text,x,y,size,color,font='sans-serif'){
 g.fillStyle=color;g.textBaseline='middle';g.textAlign='center';g.font='900 '+size+'px '+font;g.fillText(text,x,y)
}
function checker(g,x,y,size,m,n,a='#fff',b=ink){
 for(let i=0;i<m;i++)for(let j=0;j<n;j++){g.fillStyle=(i+j)%2===0?a:b;g.fillRect(x+i*size,y+j*size,size+.5,size+.5)}
}
function arrowShape(g,x,y,w,h,c){
 g.fillStyle=c;g.beginPath();for(const [u,v] of [[0,0],[.49,0],[1,.5],[.49,1],[0,1],[.5,.5]])g.lineTo(x+u*w,y+v*h);g.closePath();g.fill()
}
const paint=['#1bd6b2','#ff769f','#ff9518','#1997ff','#f84848'],names=['橘猫','白兔','柯基','企鹅','小熊猫'];
"use strict";
const metal='#364363',carbon='#1a2137',rubber='#151a2b',chrome='#bad7e4';
const mats=new Map(),roundedCache=new Map();
function mat(color,shine=0){
 const key=color+':'+shine;if(!mats.has(key))mats.set(key,shine<0?new T.MeshBasicMaterial({color}):new T.MeshPhongMaterial({color,shininess:28+shine*28,specular:shine?0x47485a:0x131321}));
 return mats.get(key)
}
const cyl=new T.CylinderGeometry(1,1,1,16),ball=new T.SphereGeometry(1,16,10),ring=new T.TorusGeometry(1,.136,6,20),flame=new T.ConeGeometry(1,1,12);
function group(parent,x=0,y=0,z=0){
 let o=new T.Group();parent.add(o);o.position.set(x,y,z);return o
}
function part(parent,geo,color,x,y,z,w,h,d,rx=0,ry=0,rz=0,shine=0){
 const mesh=new T.Mesh(geo,typeof color==='string'?mat(color,shine):color);
 mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.rotation.set(rx,ry,rz,'YXZ');parent.add(mesh);return mesh
}
function roundPart(p,x,y,z,w,h,d,c,r=.06,rx=0,ry=0,rz=0,shine=1){
 const key=[w,h,d,r].join(',');
 if(!roundedCache.has(key)){
   r=min(w/2,h/2,d/2,r);
   const geo=new T.BoxGeometry(w,h,d,3,3,3),v=geo.attributes.position,n=geo.attributes.normal;
   for(let j=0;j<v.count;j++){
    let q=v3().fromBufferAttribute(v,j),a=q.clone().clamp(v3(-w*.5+r,-h*.5+r,-d*.5+r),v3(w*.5-r,h*.5-r,d*.5-r)),nr=q.sub(a).normalize();
    n.setXYZ(j,nr.x,nr.y,nr.z);a.addScaledVector(nr,r);v.setXYZ(j,a.x,a.y,a.z)
   }roundedCache.set(key,geo)
 }
 return part(p,roundedCache.get(key),c,x,y,z,1,1,1,rx,ry,rz,shine)
}
const shadowMap=surface(128,128,(g,w,h)=>{
 const grad=g.createRadialGradient(64,64,25,64,64,64);grad.addColorStop(0,'#050b22dc');grad.addColorStop(.4,'#09152e97');grad.addColorStop(.8,'#0b133937');grad.addColorStop(1,'#060f2900');g.fillStyle=grad;g.fillRect(0,0,128,128)
});
const shadowMat=new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false});
const sparkTex=surface(64,64,(g)=>{
 const grad=g.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'#fff');grad.addColorStop(.23,'#fff9');grad.addColorStop(1,'#fff0');g.fillStyle=grad;g.fillRect(0,0,64,64)
});
function halo(parent,x,y,z,color,size){
 const sp=new T.Sprite(new T.SpriteMaterial({map:sparkTex,color,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 sp.position.set(x,y,z);sp.scale.setScalar(size);parent.add(sp);return sp
}
function makeWheel(p,s,front,color){
 const mount=group(p,s*(front?.795:.84),.343,front? .787:-.76);
 const w=group(mount);
 const ww=front?.32:.43;
 part(w,cyl,rubber,0,0,0,.343,ww,.343,0,0,PI/2);
 for(let i of [-1,1]){
  part(w,ring,'#24293a',ww*.44*i,0,0,.303,.303,.45,0,PI/2);
  part(w,cyl,carbon,(ww*.50+.005)*i,0,0,.293,.027,.293,0,0,PI/2);
 }
 part(w,cyl,chrome,s*(ww/2+.024),0,0,.226,.046,.226,0,0,PI/2,1);
 part(w,cyl,carbon,s*(ww/2+.053),0,0,.173,.035,.173,0,0,PI/2);
 for(let i=0;i<3;i++)part(w,unitBox,'#e7edf1',s*(ww/2+.081),0,0,.038,.32,.039,PI*i/3);
 part(w,cyl,color,s*(ww/2+.105),0,0,.087,.06,.087,0,0,PI/2,1);
 for(let i=0;i<10;i++){
  let a=TAU*i/10;
  part(w,unitBox,'#222733',0,.342*cos(a),.342*sin(a),ww*.88,.009,.028,a,.16,0)
 }
 return {mount,w,front}
}
function constructKart(id,no,avatar){
 const color=paint[id],obj=group(scene),pivot=group(obj),body=group(pivot),wheels=[],jets=[],brakes=[];
 const silver='#fff9e7';
 part(obj,plane,shadowMat,0,.066,0,3.91,4.36,1,-PI/2);
 roundPart(body,0,.26,0,1.62,.19,2.37,carbon,.085);
 roundPart(body,0,.42,.1,1.35,.32,2.06,color,.14);
 roundPart(body,0,.49,1.01,1.66,.27,.49,color,.11,-.13);
 roundPart(body,0,.59,.88,.84,.39,.89,color,.18,.23);
 roundPart(body,0,.81,.81,.22,.025,.89,silver,.015,.23);
 roundPart(body,0,.25,1.275,1.89,.14,.25,carbon,.06);
 roundPart(body,0,.292,-1.12,1.76,.184,.325,metal,.087);
 roundPart(body,0,.445,-1.04,1.52,.22,.29,color,.055);
 roundPart(body,0,.633,-.711,1.34,.41,.56,color,.125);
 roundPart(body,0,.729,-.377,.901,.6,.21,carbon,.095,-.19);
 roundPart(body,0,.727,-.47,.8,.47,.15,metal,.07,-.19);
 const rim=group(body,0,.91,.383);rim.rotation.x=-.56;
 part(rim,ring,carbon,0,0,0,.25,.25,.23);roundPart(rim,0,0,0,.49,.066,.075,chrome,.02);
 part(rim,cyl,ink,0,0,0,.08,.1,.08,PI/2);
 part(body,cyl,metal,0,.74,.49,.041,.446,.041,-.53);
 let number=surface(256,164,(g,w,h)=>{
  g.fillStyle='#12203b';g.fillRect(0,0,w,h);g.lineWidth=10;g.strokeStyle='#f9ecdb';g.beginPath();g.roundRect(8,8,w-16,h-16,23);g.stroke();
  label(g,no,128,76,150,'white','Race, sans-serif')
 });
 const plaque=new T.MeshBasicMaterial({map:number});
 part(body,plane,plaque,0,.502,-1.312,.42,.269,1,0,PI);
 for(let sign of [-1,1]){
  wheels.push(makeWheel(pivot,sign,true,color),makeWheel(pivot,sign,false,color));
  roundPart(body,.799*sign,.396,.051,.44,.394,.836,color,.115,0,sign*.1);
  roundPart(body,.883*sign,.373,.041,.301,.144,.69,silver,.057,0,sign*.09);
  roundPart(body,sign*.505,.571,1.246,.318,.118,.097,'#fffadc',.044);
  part(body,cyl,carbon,.557*sign,.762,-.885,.048,.463,.048,-.235);
  roundPart(body,.569*sign,.622,-.981,.471,.22,.19,carbon,.06);
  const lamp=new T.MeshBasicMaterial({color:'#fa4747'});brakes.push(lamp);
  roundPart(body,.569*sign,.632,-1.085,.38,.132,.048,lamp,.048);
  roundPart(body,.569*sign,.645,-1.111,.29,.045,.014,'#ffc590',.007);
  roundPart(body,.866*sign,1.013,-.981,.109,.25,.535,color,.045,-.12);
  let jet=group(body,.395*sign,.391,-1.215);
  part(jet,cyl,carbon,0,0,0,.18,.41,.18,PI/2);
  part(jet,cyl,chrome,0,0,-.19,.174,.088,.174,PI/2,0,0,1);
  part(jet,cyl,'#102239',0,0,-.243,.14,.025,.14,PI/2);
  part(jet,ring,mat(aqua,-1),0,0,-.266,.098,.098,.06);
  const glow=halo(jet,0,0,-.27,'#23dcff',.38);
  let fire=group(jet,0,0,-.27);
  part(fire,flame,mat('#1ba0ff',-1),0,0,-.48,.156,1,.16,-PI/2);
  part(fire,flame,mat('#8fffff',-1),0,0,-.35,.172,.77,.17,-PI/2);
  part(fire,flame,mat('#fffdf2',-1),0,0,-.38,.154,.89,.12,-PI/2);
  halo(fire,0,0,-.82,'#41e1ff',1.6);fire.visible=false;
  jets.push({fire,glow});
 }
 roundPart(body,0,1.022,-.998,1.793,.119,.376,color,.047,-.131);
 roundPart(body,0,.93,-1.068,1.73,.052,.226,carbon,.021,-.14);
 for(let sign of [-1,1])roundPart(body,sign*.553,1.035,-1,.127,.124,.388,silver,.012,-.131);
 const sticker=surface(256,50,(g,w,h)=>{
 g.fillStyle=ink;g.fillRect(0,0,w,h);label(g,'Y U X I',128,22,49,'white','Race, sans-serif')
 });part(body,plane,new T.MeshBasicMaterial({map:sticker}),0,1.002,-1.197,.57,.102,1,.131,PI);
 const rider=group(body,0,.286,-.115);
 const model=avatar.model.clone();model.position.set(0,0,0);model.rotation.set(0,0,0);model.visible=true;model.scale.setScalar(1.44);rider.add(model);
 const joint=n=>model.getObjectByName(n);
 for(let limb of ['Foot.R','Foot.L','Bag','Tail'])if(joint(limb))joint(limb).visible=false;
 for(let j of [-1,1]){
   let arm=joint(j<0?'Arm.R':'Arm.L');if(arm){arm.rotation.x=-1.45;arm.rotation.z=-j*.13;arm.scale.y=1.12}
 }
 const head=joint('Head'),ears=[joint('Ear.L'),joint('Ear.R')];
 const pile=[];model.traverse(o=>{if(o.name.endsWith('-down'))pile.push(o)});
 weld(body);for(let j of wheels)weld(j.w);
 return {id,obj,pivot,body,head,rim,ears,rider,wheels,brakes,jets,pile,plaque,sticker}
}
function positionKart(k,c,time,dt,index){
 const v=c.speed,hot=c.boost>0||c.turbo>0;
 k.obj.position.set(c.x,c.y+.034,-c.s);
 k.obj.rotation.set(-c.pitch,PI-c.heading,c.bank,'YXZ');
 k.rider.visible=c.state===2;
 k.pivot.rotation.y=-c.yaw;
 const lean=sin(time*2+index)*.007+c.yaw*.092;
 c.bounce=approach(c.bounce,0,9,dt);
 k.body.rotation.z=lean+c.bounce;
 k.body.position.y=.005*sin(time*11)+.009*sin(c.s*3.1)*sat(abs(v)/13);
 k.body.rotation.x=hot?-.043:c.brake?.034:0;
 const glide=sin(time*3)*.033;
 k.rider.rotation.z=-c.steer*.13+glide*.33;
 k.rider.rotation.x=.09+(hot?.16:0)+glide*.4;
 if(k.head){k.head.rotation.y=-c.steer*.32+glide*2;k.head.rotation.x=-.06+.023*sin(time*4)+glide}
 k.ears.forEach((e,i)=>{if(e)e.rotation.x=-.04-(hot?.29:0)+sin(time*(v>1?14:4)+i)*(.066+abs(v)*.003)});
 k.rim.rotation.z=-.5*c.steer;
 for(let w of k.wheels){w.w.rotation.x=c.spin;if(w.front)w.mount.rotation.y=c.drift?.38*c.drift:-.34*c.steer}
 for(let b of k.brakes)b.color.set(c.brake?'#ff1504':'#fe5452');
 for(let jet of k.jets){
  jet.fire.visible=hot;jet.fire.scale.z=(c.boost>0?1.1:.8)+.184*sin(time*46);
  jet.glow.scale.setScalar(hot?1.27:.45)
 }
 for(let m of k.pile)m.visible=index===0&&quality!==0 && !slow
}
// Each rigid part gets a single draw, while the steering, suspension and wheels stay articulated.
const kartPaint=new T.MeshPhongMaterial({vertexColors:true,shininess:42,specular:0x292941});
function weld(parent){
 const vertices=[],normals=[],colors=[],idx=[],v=v3(),n=v3(),m3=new T.Matrix3();
 const nodes=parent.children.filter(m=>m.isMesh&&m.material.isMeshPhongMaterial&&!m.material.map);
 for(const mesh of nodes){
  const geo=mesh.geometry,attrs=geo.attributes,base=vertices.length/3,clr=mesh.material.color;
  mesh.updateMatrix();m3.getNormalMatrix(mesh.matrix);
  for(let j=0;j<attrs.position.count;j++){
   v.fromBufferAttribute(attrs.position,j).applyMatrix4(mesh.matrix);
   n.fromBufferAttribute(attrs.normal,j).applyMatrix3(m3).normalize();
   vertices.push(v.x,v.y,v.z);normals.push(n.x,n.y,n.z);colors.push(clr.r,clr.g,clr.b)
  }
  if(geo.index)for(let i of geo.index.array)idx.push(base+i);
  else for(let i=0;i<attrs.position.count;i++)idx.push(base+i);
  parent.remove(mesh)
 }
 if(!idx.length)return;
 const geo=new T.BufferGeometry();
 for(const [key,a] of [['position',vertices],['normal',normals],['color',colors]])geo.setAttribute(key,new T.Float32BufferAttribute(a,3));
 geo.setIndex(idx);geo.computeBoundingSphere();
 parent.add(new T.Mesh(geo,kartPaint))
}


function route58(){
 return [...gateDrive.slice(2,-7),...westLane.filter(p=>p[1]<=90.3),[-17,92],[-13,93],[27,93],[31,94],[32.7,98],...artsSpur,...lowStreet.slice(1),...rimStreet.slice(1),...highStreet.slice(0,-1).reverse(),...flowerTop.filter(a=>a[0]<120).reverse(),...flowerLower.slice(0,-1).reverse(),...dormStreet.slice(0,-1).reverse(),...linkStreet.slice(0,-1).reverse(),[-60.8,157.8],[-56.6,157.6],[-54,155.8],[-52,153.6],[-49.4,152.6],[-34.5,152.6],[zhiEntryX,151.55]];
}

function box2(g,x,y,w,h,r,color){
 g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();
}
function wallArt(active=false){
 const g=boardTex.image.getContext('2d');g.clearRect(0,0,2560,930);
 const sunset=g.createLinearGradient(0,0,2360,930);sunset.addColorStop(0,'#14365a');sunset.addColorStop(1,'#0c203e');
 box2(g,0,0,2560,930,38,sunset);
 g.save();g.clip();
 g.strokeStyle='#b4d8ff15';g.lineWidth=1.6;
 for(let a=0;a<=2560;a+=60){g.beginPath();g.moveTo(a,0);g.lineTo(a,930);g.stroke();g.beginPath();g.moveTo(0,a);g.lineTo(2560,a);g.stroke()}
 g.fillStyle='#194174';g.beginPath();g.moveTo(0,0);g.lineTo(857,0);g.lineTo(641,930);g.lineTo(0,930);g.fill();
 g.fillStyle='#245582';g.beginPath();g.moveTo(0,120);g.lineTo(690,450);g.lineTo(0,724);g.fill();
 checker(g,0,0,45,7,2,'#fffdf1','#102449');
 g.fillStyle=gold;g.fillRect(315,0,536,16);
 g.fillStyle='#54e1c8';g.fillRect(860,0,1700,16);
 checker(g,2340,842,44,5,2,'#3d6386','#18365b');
 g.fillStyle='#99cfe755';g.fillRect(1695,80,3,766);
 label(g,'迷你卡丁车',418,187,104,white);
 g.save();g.translate(409,473);g.rotate(-.044);g.beginPath();g.ellipse(0,101,268,51,0,0,TAU);g.fillStyle='#0b2448b8';g.fill();if(posterCart)g.drawImage(posterCart,-336,-214,694,399);g.restore();
 box2(g,96,666,587,159,35,active?'#188988':'#cb771d');box2(g,96,652,587,156,35,active?'#78ecce':'#ffda38');
 box2(g,163,678,109,105,20,'#112c4b');label(g,'E',218,726,80,white,'Arial');
 label(g,active?'已领车':'领车',461,730,87,ink);
 label(g,'每人一辆  ·  下车收回',389,872,39,'#dfeefe');
 label(g,'操作说明',1234,134,72,white);
 const rows=[['W','加速'],['S','刹车 / 倒车'],['A  D','左右转向'],['Shift','转向漂移'],['空格','氮气加速'],['E   F','上车 / 下车'],['T','车辆复位']];
 for(let [i,[key,desc]] of rows.entries()){
   let yy=245+i*92;
   box2(g,894,yy-40,166,80,16,i>=5?'#ffde51':'#daecff');
   label(g,key,977,yy,51,ink);
   g.fillStyle=i>=5?'#ffdf54':'#fffefa';g.textAlign='left';g.font='bold 54px sans-serif';g.fillText(desc,1116,yy+2)
 }
 label(g,'环游地图',2115,134,77,white);
 tourMap(g,1740,193,742,676);
 for(const x of [816,1486,1782,2351]){g.fillStyle=gold;g.fillRect(x,129,92,8)}
 g.restore();boardTex.needsUpdate=true;
}

// Attached to the blank face of the existing gatehouse. The drawn route is
// descriptive only, never read by the steering, camera or room logic.
let posterCart,boardTex,wallFace,route,plan,trackCtx,stationPos,action,status,driveHud,nav,bigMap,big,help,isBig=false;
const centerline=()=>PI/2-Gate.a-.092;

 const mapAt=(x,s)=>{
  const X=144+1.14*(.93*(x+145)-.368*(s-54));
  return [X<80?80+.286*(X-80):X,574-1.14*(.368*(x+145)+.93*(s-54))]
 };
 let outsideRoads;
 function streetPaths(){
  return outsideRoads??=[
   Array.from({length:46},(_,j)=>Gate.at(20-5*j,roadAxis(20-5*j))),
   westMapFork(),
   westMapCross()]
 }
 
function poly(g,pts,c,w){
 g.lineCap='round';g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;
 g.beginPath();for(const p of pts)g.lineTo(...p);g.stroke()
}
function makeMap(){
 const cv=document.createElement('canvas');cv.width=1484;cv.height=1352;
 const g=cv.getContext('2d');g.scale(2,2);box2(g,0,0,742,676,40,'#e0f1da');g.save();g.clip();
 const hill=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
 for(let j=0;j<7;j++)hill(40+j*118,24,132-j*6,'#b0dbb4');
 for(let j=0;j<47;j++){
   const x=(j*127)%734,y=4+((j*41)%115);
   hill(x,y,12,'#90c49f');hill(x+5,y-5,10,'#8bb995')
 }
 hill(700,109,109,'#a9d3ae');hill(738,276,112,'#b7dfba');
 for(let a of [westLane,roseRoad,flowerTop,dormStreet,bathLane,...streetPaths()])poly(g,a.map(p=>mapAt(...p)),'#faf9e9',8);
 poly(g,eastRoadMap().map(p=>mapAt(...p)),'#fdf9e8',9);
 poly(g,[[-130,30],[-30,8],[36,23],[72,85],[134,143],[301,133]].map(p=>mapAt(...p)),'#c1cbc0',13);
 function block(x,s,w,d,angle,col,stadium=false){
  g.save();g.translate(...mapAt(x,s));g.rotate(-.377-angle);g.scale(1.14,1.14);
  box2(g,-w/2,-d/2+3,w,d,3,'#78877556');box2(g,-w/2,-d/2,w,d,3,col);
  if(stadium){
   box2(g,-w/2+6,-d/2+6,w-12,d-12,(d-12)/2,'#cf9176');
   box2(g,-w/2+16,-d/2+16,w-32,d-32,(d-32)/2,'#83bd8c');
   g.strokeStyle='#f6f9dd';g.lineWidth=1.7;g.strokeRect(-w*.32,-d*.32,w*.64,d*.64);
   g.beginPath();g.arc(0,0,9,0,TAU);g.stroke();poly(g,[[0,-d*.32],[0,d*.32]],'#fff',1.5)
  }g.restore()
 }
 block(226,249,155,90,Field.a,'#f4dfb9',true);block(46,60,111,51,0,'#edcf9c');
 for(let x of [73,104,135])block(x,119,24,48,0,'#69c1bb');
 for(const a of [[-34,95,22,15,-.2],[3,124,34,24,0],[4,184,101,29,0],[-25,201,35,10,0],[-82,145,21,60,-.22],[-15,233,62,16,.36],[-57,54,48,14,-.15],[-82,108,66,15,-.7],[-115,101,27,21,-.7]])block(...a,'#d5b88f');
 const path=route.map(p=>mapAt(...p));poly(g,path,'#fff9eb',18);poly(g,path,'#dd5238',9);
 for(const [n,[x,y]] of path.entries())if(n>2&&n<path.length-3&&n%54===14){
  const [a,b]=path[n+2];g.save();g.translate(x,y);g.rotate(atan2(b-y,a-x));arrowShape(g,-10,-10,19,20,'#9e301e');g.restore()
 }
 const point=(p,c)=>{hill(...p,13,'#fff');hill(...p,9,c)};
 point(path[0],'#153857');point(path.at(-1),'#da462a');
 function mark(txt,x,y,w){box2(g,x-w/2,y-20,w,40,15,'#12384c');label(g,txt,x,y,24,'#fff9ea')}
 mark('校门',106,612,86);mark('下操场',406,533,119);mark('艺体楼',458,446,116);
 mark('男生宿舍',166,266,144);mark('后山足球场',479,165,162);
 mark('至学楼',98,424,111);
 for(const [x,y,u,v] of [[151,420,206,390],[226,282,214,314],[400,443,350,446],[377,517,325,492]]){poly(g,[[x,y],[u,v]],'#12384c',2.2);hill(u,v,4,'#12384c')}
 label(g,'自由环游  ·  沿箭头出发',483,619,29,'#255349');
 g.restore();return cv
}
function tourMap(g,x,y,w,h){g.drawImage(plan,x,y,w,h)}
function station(){
 route=route58();plan=makeMap();
 boardTex=surface(2560,930,()=>{});wallArt();
 const pic=new Image();pic.onload=()=>{posterCart=pic;wallArt(!!mine)};pic.src='data:image/webp;base64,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';
 const [x,s]=Gate.at(12.2,7.862);stationPos={x,s};
 const frame=group(scene,x,1.535,-s);frame.rotation.y=Gate.a+PI;
 roundPart(frame,0,0,-.038,6.25,2.31,.109,'#132c44',.051);
 wallFace=part(frame,plane,new T.MeshBasicMaterial({map:boardTex,transparent:true,alphaTest:.4,toneMapped:false}),0,0,.022,6.184,2.246,1);
 // Fit the actual ramp pitch and the crowned road, just above the original paint.
 const vertices=[],colors=[];
 const flag=(u,v)=>{let d=drive(u),[x,z]=Gate.at(u,d.s+v);return [x,d.h+.038,-z]};
 for(let i=0;i<3;i++)for(let j=0;j<28;j++){
  let u=14.21+i*.32,v=-4.48+j*.32;
  const A=flag(u,v),B=flag(u+.32,v),C=flag(u+.32,v+.32),D=flag(u,v+.32);
  const tint=new T.Color((i+j)%2?'#142331':'#fffdf3');
  for(let a of [A,B,C,A,C,D]){vertices.push(...a);colors.push(tint.r,tint.g,tint.b)}
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const line=new T.Mesh(geom,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.90,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
 scene.add(line)
}
function start(gesture=false){
 enter(0,gesture);const [x,s]=Gate.at(11.22,14.23),y=floorAt(x,s,0)[0];
 Object.assign(player,{x,s,y,viewY:y,yaw:atan2(stationPos.x-x,stationPos.s-s),pitch:-.115,lens:0});
 $('#tips').style.opacity=0;invalidate()
}

const remotes=new Map(),models=new Map();
let mine=null,requestId=0,busy=false,rigs=null,priorPitch=0,camState=null,pulse=0;
const driving=()=>mine?.state===2;
const atWall=()=>{
 if(!stationPos||player.fly||abs(player.y)>.85)return false;
 const [u,v]=Gate.local(player.x,player.s);
 return v>7.86&&v<14.65&&u>=7.55&&u<=16.85&&hypot(u-12.2,v-7.87)<7
};
function nearby(c){
 return !!c&&abs(player.y-c.y)<1.55&&hypot(player.x-c.x,player.s-c.s)<3.18
}
function kart(x,y,s,heading){
 return {x,s,y,state:1,heading,pitch:0,bank:0,yaw:0,steer:0,speed:0,spin:0,bounce:0,brake:false,drift:0,turbo:0,boost:0,tank:1,charge:0,hold:0,collide:0}
}
function skin(i){
 let k=models.get(i);
 if(!k&&rigs){
   k=constructKart(i,String(i+1).padStart(2,'0'),rigs[i]);
   k.obj.scale.setScalar(kartScale);k.obj.visible=false;models.set(i,k)
 }
 return k
}
// Members in a room have unique animal IDs. Reserve separate bays even before
// everyone's first room snapshot arrives. There is no shared pool of vehicles.
const bays=[[13.26,12.4],[9.18,12.4],[11.22,12.4],[9.18,14.27],[13.26,14.27]];
function chooseSpot(id){
 const [a,b]=Gate.local(player.x,player.s),room=Reunion.inRoom();
 let result,best=Infinity;
 const tryBay=(u,v,rank)=>{
  const [x,s]=Gate.at(u,v),d=hypot(u-a,v-b);
  if(d<.92||d>6.25)return;
  for(const o of remotes.values())if(hypot(x-o.x,s-o.s)<1.68)return;
  if(fit(x,s,.02,centerline(),.04)===undefined)return;
  const sight=((x-player.x)*sin(player.yaw)+(s-player.s)*cos(player.yaw))/d;
  const cost=abs(d-2.62)+(d>3.15?5:0)+2.8*(1-sight)+rank;
  if(cost<best){best=cost;result={x,s}}
 };
 if(room){
  const [u,v]=bays[id];
  tryBay(u,v,-40);
  tryBay(u,v+(v<13?-1.87:1.87),-19);
  if(result)return result;
 }
 for(let u of [12.66,10.41,8.16,14.98])for(let v of [10.12,11.99,13.86,15.73]){
  if(room&&bays.some(([i,j],k)=>k!==id&&hypot(i-u,j-v)<1.68))continue;
  tryBay(u,v,(u>13?2:0)+(u===12.66&&v===11.99?-.7:0))
 }
 return result
}
async function take(){
 if(mine||busy||!atWall()||mode!=='play'||player.fly||Reunion.photo())return;
 if(!player.grounded)return tip('落地后再领车',1400);
 busy=true;let id=++requestId;
 try{
  rigs=await Reunion.kartEnsure();
  if(id!==requestId||!atWall()||mode!=='play')return;
  const i=Reunion.kartSkin(),slot=chooseSpot(i);
  if(!slot)return tip('旁边空位不足，往起跑线走两步再领车');
  skin(i);mine=kart(slot.x,floorAt(slot.x,slot.s,.02)[0],slot.s,centerline());
  wallArt(true);guided=null;$('#tips').style.opacity=0;
  if(!nearby(mine))tip('走近 '+String(i+1).padStart(2,'0')+' 号车，按 E 上车',3900);
 }catch(e){console.error(e);tip('车辆未能载入，请稍后再试')}
 finally{if(id===requestId)busy=false}
}
function board(){
 if(!nearby(mine)||driving()||!player.grounded||player.fly||mode!=='play')return;
 let c=mine;resetControls();clearJump56(player);priorPitch=player.pitch;
 $('#hud').classList.add('k58riding');c.state=2;camState={base:c.heading,pan:0,tilt:0,hold:0,arm:0,grade:c.pitch,eye:c.y};
 player.yaw=c.heading;player.pitch=0;player.sway=0;
 Object.assign(player,{x:c.x,y:c.y,s:c.s,viewY:c.y,vy:0,grounded:true});
 nearest=null;$('#use').textContent='';$('#where').style.opacity=0;lastZone='';
 $('#tips').style.opacity=0;toggleMap(false);invalidate()
}
function exitSpot(c){
 for(let a of [PI/2,-PI/2,2.25,-2.25,.81,-.81,PI,0]){
  const dir=c.heading+a;let good=true,y=c.y,x=c.x,s=c.s;
  for(let i=1;i<=7;i++){
   x=c.x+sin(dir)*i*.18;s=c.s+cos(dir)*i*.18;
   const h=floorAt(x,s,y)[0];if(abs(h-y)>.24||!clearAt(x,h,s)){good=false;break}y=h
  }
  if(good&&![...remotes.values()].some(o=>hypot(o.x-x,o.s-s)<1.05))return {x,y,s}
 }
 return {x:c.x,s:c.s,y:c.y}
}
function remove(){
 busy=false;requestId++;if(!mine)return;
 const c=mine;mine=null;camState=null;
 $('#hud').classList.remove('k58riding');
 let mesh=models.get(Reunion.kartSkin());if(mesh)mesh.obj.visible=false;
 if(c.state===2){
  const p=exitSpot(c);resetControls();clearJump56(player);
  Object.assign(player,p,{viewY:p.y,yaw:c.heading,pitch:priorPitch,walking:0,sway:0,vy:0,grounded:true});
  lastZone='';Reunion.kartFace(c.heading);
 }
 toggleMap(false);wallArt();driveHud.hidden=true;action.hidden=true;invalidate()
}
function reset(){
 remove();remotes.clear();for(const m of models.values())m.obj.visible=false;
 if(bigMap)toggleMap(false)
}
// Kart-only physics. Do not alter any pedestrian collision grids or the drawn campus.
const miniScale=.80, kartScale=.614*miniScale, tireRadius=.211*miniScale, kartGap=1.61*miniScale;
const axle=.51*miniScale, halfTrack=.44*miniScale;
let forkDeck, forkEdges;
// At the running-track junction the two crowned road strips overlap at different
// grades. Extend the higher lip down to the lower strip as a short wheel ramp.
// The added support ends at the deck boundary, never out over the retaining wall.
function prepareFork(){
 forkDeck=new Map();forkEdges=[];
 const border=(p,q)=>{
  const [x,h,s]=p,dx=q[0]-x,ds=q[2]-s,dh=q[1]-h;
  forkEdges.push({x,s,h,dx,ds,dh,inv:1/(dx*dx+ds*ds)})
 };
 for(const lane of [flowerTop,highStreet]){
  const w=lane===flowerTop?4:3.35;
  for(let i=0;i<lane.length-1;i++){
   if(lane[i][0]<109||lane[i][1]>245)continue;
   const point=(j,k)=>section(lane,j,k*w,.025);
   for(const side of [-1,1]){
    const p=point(i,side),q=point(i+1,side);
    cachePatch([point(i,0),point(i+1,0),q,p],forkDeck);
    border(p,q);
    if(lane===highStreet&&i===0)border(point(i,0),p)
   }
  }
 }
}
function surfaceY(x,s,feet){
 const raw=floorAt(x,s,feet)[0];
 // The last street cross-section and the field edge have slightly different
 // normals. Bridge only the narrow wedge within the open gate. Never sample
 // the soil below it, and never disable either fence collider.
 if(x>138.95&&x<140.5&&s>231.6&&s<240){
  const [u,v]=Field.local(x,s);
  if(u< -90&&u>=-90.095&&abs(v)<3.99)return max(raw,pitchY+.01)
 }
 if(x<113||x>132||s<228||s>243||raw<36||raw>44)return raw;
 if(!forkDeck)prepareFork();
 let road=patchY(x,s,forkDeck);
 if(road===undefined)return raw;
 const fade=sat(min(x-113,132-x,s-228,243-s)*.5);
 let support=raw;
 for(const e of forkEdges){
  const u=x-e.x,v=s-e.s,f=sat((u*e.dx+v*e.ds)*e.inv);
  const d2=(u-e.dx*f)**2+(v-e.ds*f)**2;
  if(d2>=4)continue;
  support=max(support,e.h+e.dh*f-.355*Math.sqrt(d2))
 }
 return raw+fade*min(.70,support-raw)
}
// The three overlapping round bumpers have no protruding corners to snag.
// Return the contact normal in campus space, including for rotated planters.
const hit={x:0,s:0};
function obstructed(x,y,s,r){
 for(let i=Math.floor((x-r)/8);i<=Math.floor((x+r)/8);i++)
 for(let j=Math.floor((s-r)/8);j<=Math.floor((s+r)/8);j++){
  const bucket=grid.get(i*1024+j);if(!bucket)continue;
  for(const a of bucket){
   if(y+(a.tread?.208:.085)>=a[5]||y+1.39<=a[4]||
      x+r<=a[0]||x-r>=a[1]||s+r<=a[2]||s-r>=a[3])continue;
   let dx,ds;
   if(a[6]){
    const [X,S,c,b,u,v]=a[6],m=(x-X)*c+(s-S)*b,n=(s-S)*c-(x-X)*b;
    const p=m-sat(m,-u,u),q=n-sat(n,-v,v);
    dx=p*c-q*b;ds=q*c+p*b
   }else{
    dx=x-sat(x,a[0],a[1]);ds=s-sat(s,a[2],a[3])
   }
   const d2=dx*dx+ds*ds;
   if(d2>=r*r)continue;
   const len=Math.sqrt(d2)||1;hit.x=dx/len;hit.s=ds/len;return true
  }
 }
 return false
}
function fit(x,s,feet,rot,pad=0){
 hit.x=hit.s=0;
 if((x< -244&&!westOpen(x,s))||x>354||s< -58||s>363)return;
 const y=surfaceY(x,s,feet);
 if(!Number.isFinite(y)||abs(y-feet)>.234||obstructed(x,y,s,.515+pad))return;
 const a=sin(rot),b=cos(rot);
 for(let sign=-1;sign<=1;sign+=2){
  const d=sign*.247,X=x+a*d,S=s+b*d;
  const h=surfaceY(X,S,y);
  if(!Number.isFinite(h)||abs(h-y)>.319||obstructed(X,h,S,.446+pad))return;
 }
 // Stop before a tire goes over the edge, on either side of a ramp.
 for(let j=-1;j<=1;j+=2)for(let k=-1;k<=1;k+=2){
  const X=x+j*a*axle+k*b*halfTrack,S=s+j*b*axle-k*a*halfTrack;
  const H=surfaceY(X,S,y);
  if(!Number.isFinite(H)||abs(H-y)>.345){
   const d=hypot(X-x,S-s);hit.x=(x-X)/d;hit.s=(s-S)/d;return
  }
 }
 return y
}
function driveTo(c,x,s,h=c.heading,yaw=c.yaw){
 const y=fit(x,s,c.y,h+yaw);
 if(y===undefined)return false;
 // Atomic pose change: blocked turns must not embed the old car in a wall.
 c.x=x;c.s=s;c.y=y;c.heading=h;c.yaw=yaw;return true
}
function slideAlong(c,dx,ds,h,yaw,dt){
 const nx=hit.x,ns=hit.s,amount=hypot(dx,ds),inward=min(0,dx*nx+ds*ns);
 if(!amount)return;
 // Reversing away from a corner takes priority over changing the steering angle.
 if(driveTo(c,c.x+dx,c.s+ds))return;
 let moved=false;
 if(nx||ns){
  const away=min(.026,amount*.36);
  const tx=dx-nx*inward,ts=ds-ns*inward;
  if(hypot(tx,ts)>amount*.13){
   const x=c.x+tx+nx*away,s=c.s+ts+ns*away;
   const target=atan2(tx*Math.sign(c.speed),ts*Math.sign(c.speed));
   const heading=angle(c.heading+sat(angle(target-c.heading),-dt*2.4,dt*2.4));
   moved=driveTo(c,x,s,heading,yaw)||driveTo(c,x,s)||driveTo(c,c.x+tx,c.s+ts)
  }
 }
 if(!moved&&abs(dx)>amount*.18&&abs(ds)>amount*.18){
  if(abs(dx)>abs(ds))moved=driveTo(c,c.x+dx,c.s)||driveTo(c,c.x,c.s+ds);
  else moved=driveTo(c,c.x,c.s+ds)||driveTo(c,c.x+dx,c.s)
 }
 if(!moved){
  // Let go of the obstruction; do not reset the kart or the player's camera.
  const release=min(.09,amount+.016);
  const x=c.x-dx*release/amount,s=c.s-ds*release/amount;
  if(!driveTo(c,x,s,c.heading,0))driveTo(c,x,s);
  c.speed=c.turbo=c.boost=c.drift=c.hold=0;
  c.steer*=.6;c.collide=.2
 }else if(c.collide<=0){
  c.speed*=.85;c.collide=.23;c.turbo=c.boost=0;c.bounce=.052*Math.sign(nx*cos(h)-ns*sin(h))
 }
}

function chassis(c,dt){
 const a=sin(c.heading),b=cos(c.heading);
 const h=(u,v)=>sat(surfaceY(c.x+a*u+b*v,c.s+b*u-a*v,c.y)-c.y,-.32,.32);
 const grade=atan2(h(axle,0)-h(-axle,0),2*axle);
 c.pitch=approach(c.pitch,grade,19,dt);c.bank=approach(c.bank,sat(atan2(h(0,-halfTrack)-h(0,halfTrack),2*halfTrack),-.27,.27),15,dt)
}
function bump(c,sign,dt){
 if(c.collide>0)return;
 c.collide=.25;c.bounce=sign*.085*sat(abs(c.speed)/5);c.speed*=.69;c.boost=c.turbo=0
}
function contact(c,o,dt){
 let dx=c.x-o.x,ds=c.s-o.s,d=hypot(dx,ds);
 if(abs(c.y-o.y)>.92||d>kartGap||d<.002)return;
 const a=sin(c.heading),b=cos(c.heading),sign=(dx*b-ds*a>=0?1:-1);
 let towards=(dx*(c.speed*a-o.speed*sin(o.heading))+ds*(c.speed*b-o.speed*cos(o.heading)))/d;
 if(towards<-.4)bump(c,sign,dt);
 let amt=min(3.4*dt,(kartGap-d)*.49)/d;
 driveTo(c,c.x+dx*amt,c.s+ds*amt)
}
function nitro(c){
 if(c.boost>0)return;
 if(c.tank<1){tip('按住 Shift 转弯漂移，松开集气',1700);return}
 c.tank--;c.boost=1.85;c.turbo=0;c.speed=max(c.speed,2)
}
function advance(c,dt,input){
 const {gas,brake,turn,slide}=input;
 c.collide=max(0,c.collide-dt);c.boost=max(0,c.boost-dt);c.turbo=max(0,c.turbo-dt);
 const rate=c.speed;
 c.steer=approach(c.steer,turn,turn?9:13,dt);c.brake=brake;
 if(brake)c.boost=c.turbo=0;
 let drifting=slide&&turn!==0&&rate>5.4&&!brake;
 if(drifting){
  if(c.drift&&c.drift!==turn)c.hold=0;
  c.drift=turn;c.hold+=dt;
  if(c.hold>.18&&c.tank<2)c.charge=min(1,c.charge+dt*.92)
 }else if(c.drift){
  if(c.hold>.42&&!brake&&rate>4){
   c.turbo=.54;
   if(c.charge>=.98&&c.tank<2){c.tank++;c.charge=0}
  }
  c.drift=c.hold=0
 }
 const hot=c.boost>0||c.turbo>0;
 let cap=(c.boost>0?22:c.turbo>0?18:14.4)*(drifting?.88:1);
 let force=c.boost>0?14:c.turbo>0?11:7.8;
 if(brake)c.speed=max(-4.7,rate-dt*(rate>0?18:5));
 else if(gas||hot){
  const a=force-5.2*sin(c.pitch);
  c.speed=rate>cap?max(cap,rate-10*dt):min(cap,rate+dt*(rate<0?15:a))
 }else c.speed=Math.sign(rate)*max(0,abs(rate)-dt*(3.55+abs(rate)*.103));
 const strength=sat(abs(c.speed)/3.15);
 const delta=c.steer*(2.01-.72*sat(abs(rate)/18)+(drifting?.47:0))*strength*dt*Math.sign(c.speed);
 const heading=angle(c.heading+delta),yaw=approach(c.yaw,drifting?c.steer*.46:0,drifting?7:5,dt);
 const track=heading-.18*yaw,dx=sin(track)*c.speed*dt,ds=cos(track)*c.speed*dt;
 if(abs(c.speed)>.002){
  if(!driveTo(c,c.x+dx,c.s+ds,heading,yaw))slideAlong(c,dx,ds,heading,yaw,dt)
 }else if(abs(yaw-c.yaw)>.0001)driveTo(c,c.x,c.s,heading,yaw);
 for(const o of remotes.values())contact(c,o,dt);
 c.spin+=c.speed*dt/tireRadius
}
// Build a compact list of centerline points once, on the first recovery.
// The spur through the football gate is a real road even though it is not
// on the suggested tour. No checkpoints or lap state are involved.
let stops=null;
function roadStops(){
 if(stops)return stops;
 stops=[];
 const add=(line,y)=>{
  for(let i=1;i<line.length;i++){
   const [a,b]=line[i-1],[x,s]=line[i],dx=x-a,ds=s-b,len=hypot(dx,ds);
   if(len<.03)continue;
   const count=Math.ceil(len/1.15),heading=atan2(dx,ds);
   for(let k=1;k<=count;k++){
    const u=a+dx*k/count,v=b+ds*k/count;
    y=surfaceY(u,v,y);
    stops.push({x:u,s:v,y,heading})
   }
  }
 };
 add(eastRoadMap().slice(0,62),4.31);
 add(route,0);add(flowerTop.filter(p=>p[0]>=117),39.5);
 // Retain the campus route and add safe return positions on each carriageway.
 for(let side of [-1,1])add(Array.from({length:50},(_,i)=>{const x=-4-4*i;return Gate.at(x,roadAxis(x)+side*2.1)}),0);
 add(westMapFork(),streetY(-96))
 return stops
}
function freeFor(c,margin=.12){
 const {x,y,s,heading:h}=c;
 if(!Number.isFinite(x+s+y+h)||fit(x,s,y,h,margin)===undefined||!clearAt(x,y,s))return false;
 if(abs(floorAt(x,s,y)[0]-y)>.16)return false;
 for(let o of remotes.values())if(abs(o.y-y)<1.3&&hypot(o.x-x,o.s-s)<2.09)return false;
 // Check the path *out* of the spot, in both directions, not just its center.
 for(let k of [-1,1]){
  let feet=y;
  for(let t of [.38,.78,1.18]){
   const a=x+sin(h)*k*t,b=s+cos(h)*k*t;
   feet=fit(a,b,feet,h,.035);if(feet===undefined)return false;
   for(let o of remotes.values())if(abs(o.y-feet)<1.3&&hypot(o.x-a,o.s-b)<1.49)return false
  }
 }
 return true
}
function remember(c){
 if(!c.history)c.history=[];
 const last=c.history[0];
 if(abs(c.speed)<.8||c.collide>0||last&&hypot(last.x-c.x,last.s-c.s)<2.3)return;
 if(fit(c.x,c.s,c.y,c.heading,.17)===undefined)return;
 c.history.unshift({x:c.x,y:c.y,s:c.s,heading:c.heading});
 if(c.history.length>15)c.history.pop()
}
function findRescue(c){
 const candidates=[];
 for(const p of roadStops()){
  const d2=(p.x-c.x)**2+(p.s-c.s)**2,dy=abs(p.y-c.y);
  if(d2>18*18||dy>4.1)continue;
  const aligned=cos(p.heading-c.heading);
  candidates.push({...p,heading:aligned<-.28?angle(p.heading+PI):p.heading,cost:d2+dy*dy*5+(1-abs(aligned))*1.4})
 }
 candidates.sort((a,b)=>a.cost-b.cost);
 for(const p of candidates)if(freeFor(p))return p;
 for(const p of c.history||[])if(hypot(p.x-c.x,p.s-c.s)>.86&&freeFor(p))return p;
 // If exploring far from a road, try open ground around the kart first.
 for(const r of [1.7,2.8,4.1,6])for(let i=0;i<12;i++){
  const h=c.heading+PI+i*PI/6,x=c.x+r*sin(h),s=c.s+r*cos(h),y=surfaceY(x,s,c.y);
  if(abs(y-c.y)>.83)continue;
  const p={x,y,s,heading:angle(h+PI)};
  if(freeFor(p))return p
 }
 // Last resort for an isolated ledge or an invalid pose.
 for(let p of roadStops())if(freeFor(p))return p
}
function respawn(c){
 const p=findRescue(c);if(!p)return false;
 const {tank,charge}=c;
 Object.assign(c,kart(p.x,p.y,p.s,p.heading),{tank,charge,state:2,history:[]});
 chassis(c,1);return true
}
function recover(){
 if(!driving()||mode!=='play')return;
 const c=mine;
 if(!respawn(c))return tip('附近没有空位，按 F 下车',2000);
 resetControls();clearJump56(player);
 camState={base:c.heading,pan:0,tilt:0,hold:0,arm:0,grade:c.pitch,eye:c.y};
 Object.assign(player,{x:c.x,s:c.s,y:c.y,viewY:c.y,yaw:c.heading,pitch:0,sway:0,walking:0,vy:0,grounded:true});
 pulse=0;lastZone='';invalidate();tip('已复位，按 W 继续',1250)
}

function step(dt){
 const c=mine;
 const input={gas:!!(keys.KeyW||keys.ArrowUp||stick.y<-.24),brake:!!(keys.KeyS||keys.ArrowDown||stick.y>.24),
 turn:sat(+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft)+stick.x,-1,1),slide:!!(keys.ShiftLeft||keys.ShiftRight)};
 const n=max(1,Math.ceil(dt*max(75,abs(c.speed)/.118)));
 for(let j=0;j<n;j++)advance(c,dt/n,input);
 chassis(c,dt);remember(c);
 Object.assign(player,{x:c.x,y:c.y,s:c.s,viewY:c.y,yaw:c.heading,vy:0,grounded:true})
}
// Mouse deltas use the campus sensitivities. While the player looks around,
// the base heading stays put. Only a moving kart recentres the camera.
function look(dx,dy){
 if(!driving())return false;
 if(dx||dy){
  let v=camState;v.pan=angle(v.pan+dx*.0032);
  v.tilt=sat(v.tilt-dy*.0031,-.76,.36);v.hold=1.05
 }return true
}
function camera(dt){
 const c=mine,v=camState;
 v.hold=max(0,v.hold-dt);
 const tracking=v.hold<=0&&abs(c.speed)>.45;
 if(tracking){
  // Apply the net offset as one angle, so holding a side view through
  // a turn cannot whip the camera through the opposite side on release.
  let diff=angle(c.heading-(v.base+v.pan));
  const k=abs(v.pan)>.01?3.4:8.1;
  v.pan=approach(v.pan,0,4.6,dt);v.tilt=approach(v.tilt,0,4,dt);
  v.base=angle(c.heading-(diff-sat(diff*(1-exp(-k*dt)),-dt*3.35,dt*3.35))-v.pan)
 }
 v.grade=approach(v.grade,c.pitch,5.5,dt);v.eye=approach(v.eye,c.y,24,dt);
 const yaw=v.base+v.pan,pitch=sat(-.273+v.tilt+v.grade*.65*cos(yaw-c.heading),-1.15,.10);
 const nose=.6*cos(yaw-c.heading);
 const mid=V(c.x+sin(c.heading)*nose,v.eye+1.01,-c.s-cos(c.heading)*nose);
 const back=V(-sin(yaw)*cos(pitch),-sin(pitch),cos(yaw)*cos(pitch));
 const len=4.73+.33*sat(abs(c.speed)/20);
 const safe=len*Reunion.kartTrace(mid,mid.clone().addScaledVector(back,len),.145);
 v.arm=!v.arm||v.arm>safe?safe:approach(v.arm,safe,8,dt);
 cam.position.copy(mid).addScaledVector(back,v.arm);
 cam.position.y=max(cam.position.y,c.y+.58);
 cam.lookAt(mid);
}

function wire(){
 if(!mine||player.fly)return null;
 const c=mine;return [c.state,c.x,c.y,c.s,c.heading,c.speed,c.steer,c.drift,+!!c.boost,+!!c.turbo,c.yaw,+c.brake].map(n=>Math.round(n*1000)/1000)
}
function sync(entries){
 const live=new Set();
 for(const m of entries){
  if(!m.kart||!m.pose||m.animal===Reunion.kartSkin())continue;
  const [state,x,y,s,heading,speed,steer,drift,boost,turbo,yaw,brake]=m.kart;
  let o=remotes.get(m.animal);live.add(m.animal);
  if(!o||o.id!==m.id||o.state!==state||hypot(o.lastX61-x,o.lastS61-s)>18){
    o=kart(x,y,s,heading);o.id=m.id;remotes.set(m.animal,o)
  }
  Object.assign(o,{state,speed,steer,drift,boost,turbo,yaw,brake,goal:heading,lastX61:x,lastS61:s});
  if(state===1)Object.assign(o,{x,y,s,heading})
 }
 for(const i of remotes.keys())if(!live.has(i))remotes.delete(i)
}
function placeRemote(i,x,y,s,rot,dt){
 const c=remotes.get(i);
 if(!c||c.state!==2)return false;
 Object.assign(c,{x,y,s,heading:rot});c.spin+=c.speed*dt/tireRadius;chassis(c,dt);return true
}
function visibleArea(){
 if(!stationPos||player.fly)return false;
 return !!mine||remotes.size>0||hypot(player.x-stationPos.x,player.s-stationPos.s)<15
}
function toggleMap(on){
 isBig=on;bigMap.hidden=!on;
 if(on)paintBig()
}
function paintBig(){
 let c=mine||player,g=big.getContext('2d');
 g.drawImage(plan,0,0);g.save();g.scale(2,2);g.translate(...mapAt(c.x,c.s));g.rotate((mine?c.heading:c.yaw)-.377);
 marker(g,1.14);g.restore()
}
function marker(g,k){
 g.scale(k,k);g.fillStyle='#0873ef';g.strokeStyle='#fff';g.lineWidth=3.4;g.lineJoin='round';
 g.beginPath();g.moveTo(0,-18);g.lineTo(13,12);g.lineTo(0,7);g.lineTo(-13,12);g.closePath();g.fill();g.stroke()
}
function mini(c){
 const g=trackCtx;
 g.clearRect(0,0,320,320);g.save();g.translate(160,160);g.scale(2,2);
 g.rotate(-c.heading);
 g.fillStyle='#deecdb';g.fillRect(-180,-180,360,360);
 const pix=(x,s)=>[(x-c.x)*1.37,(c.s-s)*1.37];
 for(const a of [westLane,roseRoad,flowerTop,dormStreet,bathLane,...streetPaths()])poly(g,a.map(p=>pix(...p)),'#fefefa',6);
 const path=route.map(p=>pix(...p));poly(g,path,'#fff',14);poly(g,path,'#e05e42',7.5);
 for(let j=2;j<path.length-2;j+=15){
   const [x,y]=path[j],[u,v]=path[j+1];if(hypot(x,y)>86)continue;
   g.save();g.translate(x,y);g.rotate(atan2(v-y,u-x));arrowShape(g,-5,-6,11,12,'#a53c22');g.restore()
 }
 for(const [i,o] of remotes){g.beginPath();g.arc(...pix(o.x,o.s),5,0,TAU);g.fillStyle=paint[i];g.fill();g.strokeStyle=ink;g.lineWidth=1;g.stroke()}
 g.rotate(c.heading);marker(g,.7);g.restore()
}
function prompt(){
 if(driving()||player.fly||Reunion.photo()||nearest||mode!=='play')return '';
 if(busy)return '正在准备小车…';
 if(mine)return nearby(mine)?'E　上车':'';
 return atWall()?'E　领车':''
}
function regular(){
 if(mode!=='play'||player.fly||Reunion.photo()||nearest)return false;
 if(!mine&&atWall()){take();return true}
 if(mine&&nearby(mine)){board();return true}
 return false
}
function key(e){
 if(e.altKey||e.ctrlKey||e.metaKey||Reunion.photo())return false;
 if(mode!=='play'){
  if(mode==='panel'&&activePanel==='pause'&&driving()&&e.code==='KeyT'){
   e.preventDefault();if(!e.repeat){closePanel();recover()}return true
  }
  return false
 }
 const k=e.code,live=driving();
 let act;
 if(k==='KeyK'&&(mine||isBig||atWall()))act=()=>toggleMap(!isBig);
 else if(k==='Escape'&&isBig)act=()=>toggleMap(false);
 else if(k==='KeyE'&&!live&&prompt())act=regular;
 else if(!live&&k==='KeyX'&&mine)act=remove;
 else if(live&&k==='KeyF')act=remove;
 else if(live&&k==='KeyT')act=recover;
 else if(live&&k==='Space')act=()=>nitro(mine);
 else if(live&&['KeyV','KeyP','KeyH','KeyE'].includes(k))act=()=>tip('F 下车后恢复步行操作',1200);
 else return false;
 e.preventDefault();if(!e.repeat)act();return true
}
function update(dt){
 if(!driveHud)return;
 const show=mode==='play'&&!player.fly;
 if(!show||Reunion.photo()||(!mine&&!atWall())){if(isBig)toggleMap(false)}
 const live=driving(),n=Reunion.kartSkin();
 if(live&&guided){remove();return}
 if(!rigs&&remotes.size)rigs=Reunion.kartModels();
 for(let [i,k] of models)k.obj.visible=false;
 if(show){
  for(const [i,c] of remotes){
   let k=skin(i);
   if(!k||hypot(c.x-player.x,c.s-player.s)>43)continue;
   c.distance=hypot(c.x-player.x,c.s-player.s);
   k.obj.visible=true;positionKart(k,c,t,dt,i+1)
  }
  if(mine){
   const k=skin(n);if(k){k.obj.visible=!live||camState.arm>1.14;positionKart(k,mine,t,dt,0)}
  }
 }
 const txt=prompt();action.hidden=!txt||isBig;
 if(txt&&status.textContent!==txt)status.textContent=txt;
 help.hidden=!show||!mine||live||isBig;
 driveHud.hidden=!show||!live;
 if(!show)return;
 if(isBig)paintBig();
 if(live&&mine){
  const c=mine,speed=String(Math.round(abs(c.speed)*3.6)).padStart(2,'0');
  if(speed!==$('#k58speed').textContent)$('#k58speed').textContent=speed;
  $('#k58level').textContent=c.boost?'氮气加速':c.turbo?'出弯小喷':c.drift?'漂移集气':c.speed<-.01?'倒车':'氮气 × '+c.tank;
  $('#k58fuel i').style.width=(c.boost?100*c.boost/1.85:50*min(2,c.charge+c.tank))+'%';
  driveHud.classList.toggle('hot58',!!(c.boost||c.turbo));
  pulse-=dt;if(pulse<=0){mini(c);pulse=.068}
 }
}
// When the browser owns the pointer, Esc releases it. Keep a recovery action
// immediately available in the existing pause panel, only for seated players.
function pauseActions(){
 if(!driving()||mode!=='panel'||activePanel!=='pause')return;
 const pane=$('#inside'),resume=pane.querySelector('#back'),exit=pane.querySelector('#fly');
 if(!resume||!exit||pane.querySelector('#k59safe'))return;
 const reset=document.createElement('button');
 reset.id='k59safe';reset.type='button';reset.textContent='车辆复位　T';
 reset.onclick=()=>{closePanel();recover()};
 exit.textContent='下车　F';resume.textContent='继续驾驶';
 const grid=exit.parentElement;
 grid.prepend(reset,exit);
 if(grid.childElementCount%2)grid.lastElementChild.style.gridColumn='1/-1';
 const note=pane.querySelector('p.note');
 if(note)note.innerHTML='W 加速　S 刹车或倒车　A / D 转向<br>Shift 漂移　空格 氮气　K 环游地图<br>T 复位　F 下车　鼠标环顾'
}
function init(){
 station();
 new MutationObserver(pauseActions).observe($('#inside'),{childList:true});
 const host=document.createElement('div');host.id='k58';$('#hud').append(host);
 host.innerHTML='<div id="k58prompt" hidden><button></button><button class="kop">K　环游地图</button></div>'+
 '<button id="k58cancel" hidden>X　收车</button>'+
 '<div id="k58dash" hidden><button id="k58mini" class="kop"><canvas width="320" height="320"></canvas><small>K　环游地图</small></button>'+
 '<div id="k58bar"><div id="k58fuel"><span id="k58level"></span><div><i></i></div></div><strong id="k58speed">00</strong><small>km/h</small><button id="k59reset" title="回到附近的安全路面">T　复位</button><button id="k58out">F　下车</button></div></div>'+
 '<button id="k58plan" hidden><canvas width="1484" height="1352"></canvas><span>K　收起地图</span></button>';
 driveHud=$('#k58dash');action=$('#k58prompt');status=$('#k58prompt button');help=$('#k58cancel');
 nav=$('#k58mini canvas');trackCtx=nav.getContext('2d');bigMap=$('#k58plan');big=$('#k58plan canvas');
 for(const b of host.querySelectorAll('button')){
  b.onpointerdown=e=>e.preventDefault();
  b.onclick=e=>{e.stopPropagation();e.preventDefault();if(b===status)regular();else if(b.id==='k59reset')recover();else if(b===help||b.id==='k58out')remove();else toggleMap(!isBig);b.blur()}
 }
 const launch=$('#k58start');
 if(launch)launch.onclick=()=>{if(!$('#enter').disabled)start(true)};
 const ray=new T.Raycaster();
 let ptr=null;
 const click=e=>{
  if(mode!=='play'||!atWall()||Reunion.photo()||driving()||e.button!==0||isBig)return;
  let rect=screen3.getBoundingClientRect();
  const ndc=cameraGrab?{x:0,y:0}:{x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height};
  ray.setFromCamera(ndc,cam);
  let hit=ray.intersectObject(wallFace,false)[0];if(!hit)return;
  if(hit.uv.x<.325){if(!mine)take();else if(nearby(mine))board()}
  else if(hit.uv.x>.654)toggleMap(true);
  else tip('W 加速　S 刹车或倒车　A / D 转向　Shift 漂移　空格 氮气　T 复位　F 下车',4200)
 };
 screen3.addEventListener('pointerdown',e=>{if(cameraGrab)click(e);else ptr=[e.clientX,e.clientY]});
 screen3.addEventListener('pointerup',e=>{if(!cameraGrab&&ptr&&hypot(ptr[0]-e.clientX,ptr[1]-e.clientY)<4)click(e);ptr=null})
}
return {init,visibleArea,start,update,key,look,camera,step,remove,driving,wire,sync,reset,placeRemote}
})();

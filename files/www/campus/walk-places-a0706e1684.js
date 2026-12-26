// 地形与建筑以全景示意图、实拍的 7 / 12 / 26 / 42 秒为基准。
// 造型采用独立网格。只在材质上使用表面纹理，所有路径均和碰撞几何共用米制坐标。
function siteMaterials(){
 const old=seed;seed=35407;
 function tiles(name,nx,ny,dx,dy,tex,offset,depth){
  const map=texture(1024,1024,(g,w,h)=>{
   g.fillStyle='#686760';g.fillRect(0,0,w,h);
   const a=w/nx,b=h/ny;
   for(let i=0;i<ny;i++)for(let j=-1;j<nx;j++){
    const u=a*j+(offset&&i%2?a*.5:0),v=b*i;
    let v0=Math.round(rand(dx,dy)),t=rand(-3,4);
    g.fillStyle='rgb('+v0+','+(v0-t)+','+(v0-3-t)+')';g.fillRect(u+1,v+1,a-2,b-2);
    g.strokeStyle='#4e45396e';g.lineWidth=1.6;g.strokeRect(u+1,v+1,a-2,b-2);
    g.strokeStyle='#fff7ecb8';g.lineWidth=1.4;g.beginPath();g.moveTo(u+a-2,v+2);g.lineTo(u+2,v+2);g.lineTo(u+2,v+b-2);g.stroke();
    if(rnd()<.56){let z=rand(3,a-10);g.fillStyle=name==='slate'?'#473b3217':'#473b322e';g.beginPath();g.moveTo(u+z,v);g.lineTo(u+z+6,v+rand(2,6));g.lineTo(u+z+rand(7,14),v);g.fill()}
    let grad=g.createLinearGradient(u,v,u,v+b);grad.addColorStop(0,'#19161418');grad.addColorStop(.08,'#20191300');grad.addColorStop(.93,'#30281c00');grad.addColorStop(1,'#281d0c15');g.fillStyle=grad;g.fillRect(u+2,v+2,a-4,b-4)
   }
   g.globalCompositeOperation='multiply';g.globalAlpha=name==='steps'?.205:name==='slate'?.081:.15;g.drawImage(plates[tex].image,0,0,w,h);
   if(name==='steps'){
    g.globalAlpha=.174;g.drawImage(plates.plaster.image,0,0,w,h);
    g.globalAlpha=.055;
    for(let i=0;i<390;i++){
     let x=rnd()*w,y=rnd()*h,r=rand(1.2,17);
     let d=g.createRadialGradient(x,y,1,x,y,r);d.addColorStop(0,'#38371fdb');d.addColorStop(.39,'#39442277');d.addColorStop(1,'#30391b00');
     g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2)
    }
   }
   g.globalCompositeOperation='source-over';g.globalAlpha=1;grain(g,w,h,name==='steps'?24:18)
  },true);
  map.anisotropy=touch?4:8;M[name]=std({map,roughness:.76,side:name==='ashlar'?T.DoubleSide:T.FrontSide});
  surface(M[name],name==='ashlar'?'rock':'flagstone',depth);
 }
 tiles('ashlar',5,10,206,242,'rough',true,.23);
 // 花岗石与铺装使用同一表面场生成的颜色、法线及粗糙度贴图。
 M.slate=coat(plates.paving,.92,.865);surface(M.slate,'flagstone',.47);
 M.plaza=coat(plates.paving,1.307,.86);surface(M.plaza,'flagstone',.49);
 M.steps=coat(plates.granite,1.078,.881);surface(M.steps,'granite',.795);
 M.water=optics.water();
 M.cut=setMat(std({map:M.ashlar.map,roughness:.87,side:T.DoubleSide}),{reach:204});
 M.windows=std({map:glassCloth(),roughness:.23,metalness:.22});
 M.glass.map=glassCloth(true);
 M.skyline=setMat(std({map:cityWindows(),roughness:.61}),{reach:420,nocast:true});
 M.cornice=setMat(std({roughness:.76}),{reach:420,nocast:true});
 M.clinker=setMat(std({map:plates.masonry,roughness:.83,side:T.DoubleSide}),{reach:295});
 M.clinker.color.multiplyScalar(2.34);
 M.green=setMat(std({map:plates.lawn,side:T.DoubleSide}),{reach:240});M.green.color.multiplyScalar(1.79);craftSurfaces();
 seed=old
}
function glassCloth(pale=false){
 return texture(512,256,(g,w,h)=>{
  let bg=g.createLinearGradient(0,0,0,h);bg.addColorStop(0,pale?'#b2c0c7':'#4f7fa4');bg.addColorStop(.35,pale?'#e9eef3':'#96bfd4');bg.addColorStop(.76,pale?'#c4d1db':'#7295a6');bg.addColorStop(1,pale?'#777d88':'#34546c');
  g.fillStyle=bg;g.fillRect(0,0,w,h);
  for(let x=0;x<w;x+=4){
   const isCurtain=x<78||x>366||x>234&&x<268;
   if(isCurtain){g.fillStyle='rgba(24, 61, 86,'+(.25*(1+Math.cos(x*.29)))+')';g.fillRect(x,0,5,h)}
  }
  g.fillStyle='#25486036';g.fillRect(0,0,509,15);g.fillRect(12,159,493,10);
  for(let i=0;i<5;i++){let x=128*i;g.fillStyle='#233543aa';g.fillRect(x,0,5,h);g.fillStyle='#eeeeef';g.fillRect(x-2,0,4,h)}
  g.fillStyle='#30333d';g.fillRect(0,79,w,5);g.fillStyle='#d9e3eb';g.fillRect(0,77,w,4);
  grain(g,w,h,8)
 },true)
}
function cityWindows(){
 return texture(384,768,(g,w,h)=>{
  g.fillStyle='#e4e1d7';g.fillRect(0,0,w,h);
  for(let j=0;j<12;j++)for(let i=0;i<6;i++){
   let a=i*64,b=j*64,d=i===1||i===4;
   if(d){g.fillStyle='#7e8ea4';g.fillRect(a,b,64,64)}
   g.fillStyle='#222f46';g.fillRect(a+4,b+7,56,48);
   for(let k=0;k<3;k++){
    let col=pick(['#849bad','#374655','#546579','#3c5267','#435970','#627688','#39506b','#a5aba2']);
    g.fillStyle=col;g.fillRect(a+6+k*18,b+11,16,41);
    g.fillStyle='#cfe7f539';g.fillRect(a+6+k*18,b+11,16,8+rnd()*19);
    g.fillStyle='#d4d2ca';g.fillRect(a+21+k*18,b+9,2.08,46);
   }
   g.fillStyle='#ebf4ef';g.fillRect(a+4,b+19,57,1);g.fillRect(a+2,b+55,60,2);
   if(d){
    g.fillStyle='#334057';g.fillRect(a+3,b+36,59,16);
    g.fillStyle='#d6d4c3';for(let v=0;v<11;v++)g.fillRect(a+5+v*5,b+37,1,15);
    g.fillRect(a,b+35,64,2)
   }
   if(!d&&rnd()<.45){
    g.fillStyle='#78787b';g.fillRect(a+6,b+46,18,14);g.fillStyle='#dadcd5';g.fillRect(a+6,b+45,18,12);
    g.fillStyle='#839094';g.fillRect(a+8,b+47,12,7)
   }
   g.fillStyle='#151d3152';g.fillRect(a,b,64,4)
  }
 },true)
}
function cityRim(){
 let state=seed;seed=7581;
 // A second pass on the existing windows gives high-rise balconies projection,
 // alternating paint panels and occasional curtained rooms without extra draw calls.
 const page=M.skyline.map.image,ctx=page.getContext('2d');
 ctx.save();
 function pen(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 for(let i=0;i<6;i++)for(let j=0;j<12;j++){
   const x=i*64,y=j*64,isRecess=(i===1||i===4);
   const partlyOpen=Math.sin(2.317*i+5.791*j);
   const railPaint=i%2?'#cdcfc9':'#e9e6d9';
   let depth=ctx.createLinearGradient(x,y,x,y+59);
   depth.addColorStop(0,'#101626b9');depth.addColorStop(.21,'#18222b49');depth.addColorStop(1,'#1f394722');
   pen(x+4,y+7,56,49,depth);
   if(partlyOpen>.43)pen(x+6+(i+j)%3*18,y+11,15,40,'#c4c7baa1');
   if(partlyOpen<-.52)pen(x+6+(i+2*j)%3*18,y+11,15,40,'#29323cad');
   pen(x,y,64,3,'#6c6f7455');
   if(isRecess){
    pen(x,y+53,64,3,'#39516e9c');
    pen(x,y+54,64,5,railPaint);pen(x,y+59,64,4,'#a0a7af');
    pen(x+1,y,2,64,'#535f68');pen(x+61,y,3,64,'#465766');
    pen(x+6,y+24,51,11,'#161e2866');
   }else{
    const band=i===2||i===3?'#dbd2c1':'#ede9e0';
    pen(x,y+55,64,9,band);pen(x,y,64,9,band);pen(x,y+8,64,2,'#7e746e91');
    pen(x+1,y,6,64,band);pen(x+57,y,6,64,band);pen(x+7,y+9,3,45,'#18263985');
    pen(x+1,y+53,62,1,'#eff2ed');
    if(i===2||i===5){
     pen(x+43,y,21,64,'#d1c4b2');pen(x+43,y,2,64,'#e4e3d9');
     pen(x+45,y+16,17,29,'#515860');pen(x+46,y+23,16,17,'#9ea8aa');
     for(let g=0;g<6;g++)pen(x+46,y+18+4*g,16,1,'#333e46');
    }
   }
 }
 ctx.restore();
 M.skyline.map.needsUpdate=true;
 function tower(x,s,y,w,d,f){
  const patch=Math.abs(Math.sin(x*.773+s*.503)),variant=Math.floor(patch*4);
  const h=3.13*f,baseTower=pick([0xe8e6d8,0xfbf1d7,0xe2e5e2,0xece6d8,0xf7f1df]),shade=pick([0x768597,0x415268,0x53667a]);
  const [u,v]=Gate.local(x,s);if(u< -75&&u> -312&&v> -156&&v< 99){rnd();return}
  if(x>360&&s> -38&&s<106){rnd();return}
  if(x>160&&x<350&&s< -53&&s> -109){eastEstate.push([x,s,w,d]);box(x,y-5,s,w+.18,10.24,d+.23,0x918d84,M.cornice)}
  const skylinePalette=[0x9eadb9,0xd6ac91,0xb8c1c3,0xb9ad96,0x77929e];
  const tint=skylinePalette[Math.floor(Math.abs(Math.sin(x*173.217+s*.475))*5)%5];
  const skin=C(baseTower).lerp(C(tint),.39+patch*.44);
  const south=C(0xdae2e5).lerp(C(tint),.20+patch*.35),east=C(0xdbe0d9).lerp(C(tint),.45);
  const snapshots=new Map();
  for(const b of bins.values())if(b.m===M.skyline||b.m===M.cornice)snapshots.set(b,b.p.length);
  box(x,y+h/2,s,w,h,d,skin,M.cornice);
  for(const k of [-1,1]){
   const face=s+k*(d/2+.12);
   add(unit,x,y+h/2,face,w-.8,h-.6,.23,south,M.skyline,0,0,0,w/16,f/12);
   add(unit,x+k*(w*.515+.18),y+h/2,s-.074*d,.24,h-.91,d*.761,east,M.skyline,0,0,0,d/18,f/12);
   box(x+k*w*(variant===1?.17:.33),y+h/2,face,variant===2?1.9:1.08,h,1.66,variant===1?shade:skin,M.cornice);
   if(f>=8&&(variant===0||variant===3))box(x+k*w*.103,y+h/2,face,.6,h+1,.94,variant===3?shade:skin,M.cornice);
   if(f>=12&&variant%2)for(let a=variant;a<f;a+=5)box(x,y+a*3.13,face,.97*w,.36,1.14,skin,M.cornice);
   box(x+k*w*.464,y+h/2,s,w*.099,h+1.7,d+1.6,skin,M.cornice);
   box(x+k*(w/2+.22),y+h/2,s+d*.26,.85,h+1.4,1.1,shade,M.cornice);
   box(x+k*w*.33,y+h+.3,s,w*.23,2.8,d*.66,skin,M.cornice)
  }
  box(x,y+h+.45,s,w*.56,rand(3.6,7.1),d*.87,shade,M.cornice);
  box(x,y+h+2.53,s,w*(.48+.39*patch),.62,d*.94,shade,M.cornice);
  if(f>15)box(x+w*.07,y+h+3.5,s,w*.28,2.5,d*.46,skin,M.cornice)
 for(const b of bins.values())if(b.m===M.skyline||b.m===M.cornice){
   for(let j=snapshots.get(b)||0;j<b.p.length;j+=3){
    let v=.52+.46*sat((b.p.data[j+1]-y)/h)+.055*Math.sin(x*.165+s*.264);
    b.c.data[j]*=v;b.c.data[j+1]*=.035+.97*v;b.c.data[j+2]*=.118+.91*v;
   }
  }
 }
 for(let i=-6;i<=7;i++){
  let X=i*32+rand(-6,6);
  tower(X,-178+31*Math.sin(i*.83)+rand(-19,26),-3.46,rand(20,27),rand(12,19),Math.floor(rand(13,23)))
 }
 for(let i=0;i<6;i++)tower(179+i*29,-69+rand(-28,14),-3,rand(18,24),rand(13,19),Math.floor(rand(12,23)));
 for(let i=0;i<10;i++)tower(387+rand(-8,11),i*31-24,i<8?0:18,rand(20,29),rand(15,20),Math.floor(rand(6,i<4?21:13)));
 for(let i=0;i<10;i++)tower(-300-rand(0,40),-52+i*26,0,rand(19,30),17,Math.floor(rand(4,13)));
 for(const [x,z,h,b] of [[-270,172,14,22],[-276,197,16,23],[-262,216,18,21],[-270,242,14,19],[-259,264,19,22],[-273,291,15,23],[-290,315,13,20]])tower(x,z,1,b,16,h);
 for(let i=0;i<9;i++)tower(125+i*27,430+rand(-9,12),25,22,16,Math.floor(rand(6,9)));
 for(let x=-117;x<79;x+=22)if(!(-19<x&&x<28))tower(x,-68-rand(0,15),0,18,11,Math.floor(rand(3,7)));
 seed=state
}
// 四边面。法线方向由顶点绕序决定。uv 用现场尺寸展开，防止石料纹理被拉长。
function sheet(P,m,c,uv,reverse=false){
 let g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(P.flatMap(([x,y,s])=>[x,y,-s]),3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv||[0,0,1,0,1,1,0,1],2));
 // 仅改变朝外的绕序，保留顶点顺序、贴图和既有烘焙数据。
 g.setIndex(reverse?[0,2,1,0,3,2]:[0,1,2,0,2,3]);g.computeVertexNormals();add(g,0,0,0,1,1,1,c,m)
}
function driveWay(){
 // 从门内沿校墙外弧上升，终点与广场标高一致。远眺时同样保留标线。
 const paint=setMat(M.mark.clone(),{reach:326,nocast:true});
 for(let i=0;i<29;i++){
  let l=14+i*2,r=l+2,a=drive(l),b=drive(r);
  function strip(v,w,Y,c,m,offset=.014){
   let p=[[l,a.h+offset,a.s+v],[r,b.h+offset,b.s+v],[r,b.h+offset,b.s+w],[l,a.h+offset,a.s+w]];
   sheet(p,m,c,[l/6,v/6,r/6,v/6,r/6,w/6,l/6,w/6])
  }
  avenuePass33=2;
  strip(-5,5,0,0xb5b3ae,M.neRoad);
  if(i%4<2)strip(-.078,.078,0,cream,paint,.0175);
  for(let e of [-4.6,4.5])strip(e,e+.092,0,white,paint,.0173);
  avenuePass33=0;
  let u=a.s-5,v=b.s-5,h=a.h,H=b.h;
  sheet([[l,0,u],[r,0,v],[r,H,v],[l,h,u]],M.clinker,0xaca38b,[l/5,0,r/5,0,r/5,H/5,l/5,h/5]);
  sheet([[l,h,u+10],[l,rise,u+10],[r,rise,v+10],[r,H,v+10]],M.clinker,0x9d9582,[l/5,h/5,l/5,1.51,r/5,1.51,r/5,H/5]);
  if(u+10<39)sheet([[l,rise,u+10],[r,rise,Math.min(39,v+10)],[r,rise,39.01],[l,rise,39.01]],M.green,0x76904f,[l/4,u/4,r/4,v/4,r/4,7.25,l/4,7.25]);
  let s=(u+v)/2,y=(h+H)/2;
  for(let k of (i>=39?[0]:[0,10])){
   block(l+1,y+.31,s+k,2.03,1.18,.31);
   box(l+1,y+.122,s+k,Math.hypot(2,v-u)+.08,.239,.32,0xb9b6a7,M.rough,Math.atan2(v-u,2),0,.083)
  }
  if(i>1){
   tube(l,h+.58,u,.045,1.19,white);
   for(let z of [.49,1.12])bar(l,h+z,u,r,H+z,v,.043,white,M.rail)
  }
  if(i<38&&i%3===1){
   tree(l+1,Math.min(s+11,38.92),rand(5.2,9.4),0x4c6e33,0,rise);
   if(i%6===1)for(let j=0;j<4;j++)tuft(l+.55,Math.max(y+.72,rise-j*.62),s+10.27,.87,0x658038,5,patch);
   tree(l+1,roadAxis(l+1)-28.63*roadStretch(l+1),rand(6,9),i%2?0x577345:0x637446,-1,-.106)
  }
 }
 box(14,rise*.5,23.65,.1,rise,10.71,0xbdaa96,M.clinker);
}
// 主楼前的跨路阶梯。两侧砌体的曲线和内部弧顶共用同一条圆弧。
function stoneBridge(){
 const y=rise,w=3.7;
 function slice(a,b,lo,hi,tint=0xeae7da){
  const cap=s=>climbs(1,s-64)-.194;
  const H=cap((a+b)*.5);
  for(let k of [-1,1]){
   let x=k*w,p=[[x,y+lo,a],[x,y+hi,b],[x,y+H,b],[x,y+H,a]];
   if(k===-1)p.reverse();
   sheet(p,M.cut,tint,p.flatMap(([x,v,s])=>[s/4,(v-y)/4]))
  }
  if(lo>0){
   const L=[[w,y+lo,a],[-w,y+lo,a],[-w,y+hi,b],[w,y+hi,b]];
   sheet(L,M.cut,0x504e49,L.flatMap(([x,h,s])=>[x/4,(h+s)/4]));
  }
  block(0,y+(Math.min(lo,hi)+H)*.5,(a+b)*.5,w*2,H-Math.min(lo,hi)+.06,b-a+.004)
 }
 const sockets=[[69.3,1.76,2.69,0],[73.65,.47,4.07,3.19]];
 const cuts2=[64,75.6,...cuts[1].filter(v=>v<11.6).map(v=>64+v)];
 for(let [c,r,h,l] of sockets){
  for(let i=-16;i<=16;i++)cuts2.push(c+r*Math.sin(i*PI/32));
  for(let sign of [-1,1]){
   let A=c+sign*r;
   box(0,y+(h+l)/2,A+sign*.014,7.412,h-l,.034,0x69665e,M.ashlar);
   for(let k of [-1,1])box(k*3.69,y+(h+l)/2,A+sign*.096,.068,h-l,.189,0xe5e1d3,M.ashlar)
  }
  for(let k of [-1,1]){
   for(let i=0;i<20;i++){
    let u=PI*i/20+.003,v=PI*(i+1)/20-.003;
    let P=(a,R)=>[k*(w+.02),y+h+R*Math.sin(a),c+R*Math.cos(a)];
    let p=[P(u,r),P(u,r+.176),P(v,r+.176),P(v,r)];
    if(k<0)p.reverse();sheet(p,M.cut,i===9?0xfff5de:0xcac5b7,p.flatMap(([x,y,s])=>[s/4,y/4]))
   }
  }
  if(l>0){
   box(0,y+l/2,c,7.4,l,2*r,0xd0cdc4,M.ashlar);block(0,y+l/2,c,7.39,l,r*2);
   box(0,y+l,c,7.4,.1,2*r,0x57574e,M.rough)
  }
 }
 const stops=Array.from(new Set(cuts2)).sort((a,b)=>a-b);
 for(let i=1;i<stops.length;i++){
  const a=stops[i-1],b=stops[i],m=.5*(a+b);if(b-a<.0001)continue;
  let l=0,u=0;
  for(let [c,r,h] of sockets)if(Math.abs(m-c)<r){
   const arc=q=>h+Math.sqrt(Math.max(0,r*r-(q-c)**2));
   l=arc(a);u=arc(b);
  }
  slice(a,b,l,u)
 }
 // 封闭台阶间的竖面与桥台。拱洞处的阴影随位置变化。
 for(let i=0;i<cuts[1].length;i++){
  let s=64+cuts[1][i],S=64+(cuts[1][i+1]??18),h=climbs(1,s-64);
  if(S>75.6){let a=Math.max(s,75.6);box(0,y+h*.5-.1,(a+S)/2,7.4,h-.2,S-a,0xe2dbc7,M.ashlar);block(0,y+h*.5-.16,(a+S)/2,7.4,h-.32,S-a)}
 }
 box(0,y+2.8,75.58,7.4,5.6,.06,0xd5d7c8,M.ashlar);
 box(0,y+1.76,64,7.38,3.51,.04,0xd9d1bc,M.ashlar);
 for(let k of [-1,1]){
  box(k*21,y+.002,69.3,34.61,.036,4.19,0xb9bbbf,M.slate);
  box(k*3.75,y+.01,69.3,.48,.019,3.58,0x777778,M.slate);
  for(let i=0;i<14;i++){
   let x=5.35+i*1.66;
   const len=i<6?.7:1.63;
   box(k*x,y+.12,71.68,1.72,.24,.32,0xafa593,M.ashlar);
   box(k*x,y+.11,66.91,1.69,.22,.29,0xbdb7ab,M.ashlar);
   trimHedge(k*x,y,72.4,1.77,.71,.966,0x49603a);
   trimHedge(k*x,y,66.29,1.77,.603,.864,0x425c34);
   if(i<5)for(let j=0;j<2+i%4;j++)tuft(k*x,y+7.55-j*.675,75.48,1.19,0x557235,4,patch)
  }
  for(let [x,s,H] of [[8.47,66.01,10.5],[13.47,64.29,9.8],[19.5,65.4,13.9],[24,64.7,10.6],[14.9,74.51,10.3]]){
   tree(k*x,s,H,0x3c642f,2,y)
  }
  for(let i=0;i<10;i++){
   const s=i<8?74.4+i*.14:72.5+.29*(i-8);
   let n=i>=8?5:Math.floor(rand(6,14));
   for(let j=0;j<n;j++)tuft(k*(3.96+.04*Math.sin(j)),y+6.27-j*.53,s,.54+i*.011,0x5e8629,4,patch);
  }
  for(let i=0;i<8;i++){
   let xx=k*(5.4+i*1.46);
   box(xx,y+.06,74.12,1.49,.14,2.25,0x769146,M.grass);
   bush(xx,y+.2,72.78,.75,0x618736)
  }
  hedge(k*10.06,y,66.24,11.78,1,0x53762a);hedge(k*10.35,y,72.11,12,1,0x536f26);
  ao(k*3.15,y+.019,69.32,6.23,5.25);leaves(k*13,y+.023,69.3,18,3.54,62);
 }
 box(0,y+.002,69.3,7.43,.031,3.56,0x8c9292,M.slate);
 for(let j=-3;j<=3;j++)ao(j,y+.018,69.3,4.5,4.9);
}
function solarPole(x,y,s){
 const post=0xedece3;
 block(x,y+1,s,.18,2,.18);tube(x,y+4.13,s,.091,8.26,post,M.metal,.043);
 tube(x,y+.81,s,.106,1.62,0x2e6191);tube(x,y+.17,s,.17,.34,0xbfc2bd);
 bar(x,y+6.1,s,x-1.15,y+6.8,s,.048,post);box(x-1.35,y+6.87,s,.81,.094,.36,0x465561,M.metal,0,0,-.19);
 box(x-.44,y+7.41,s,1.02,.062,.55,0x345477,M.metal,.28,.26);
 for(let j=0;j<3;j++){
  let a=2.094*j+.48;
  box(x+Math.sin(a)*.29,y+8.21+Math.cos(a)*.29,s-.08,.079,.575,.06,white,M.base,0,0,-a)
 }
}
function upperLanding(){
 const y=rise*3;
 for(let x of [-2.88,1,4.85]){
  tube(x,y+.091,157.39,.445,.18,0xe7e2d5,M.marble,.37,16);add(sphere,x,y+.458,157.39,.385,.385,.385,0xfaf5ed,M.rough);
  block(x,y+.398,157.39,.689,.822,.689)
 }
 for(let k of [-1,1]){
  let x=2+10.9*k;
  box(x,y-.55,155.87,6.75,1.83,2.28,0x8e816b,M.stone);
  sign(x,y-.19,154.684,5.79,.85,k<0?'崇德尚学':'亦优亦特','#e8e3d9','#9b2922',0,false,true);
  for(let i=0;i<2;i++){let u=2+k*(9.4+i*3.1);trimHedge(u,y+.352,156.6,3.27,.54,1.04,0x485d2b)}
 }
 for(let [x,s,h] of [[11.6,155.7,8.9],[16.88,156.1,9.7]]){
  tree(x,s,h,0x436939,1,ground(x,s))
 }
 solarPole(8.65,y,157.3);
 for(let j=0;j<6;j++){
  let s=146+j*1.56;
  trimHedge(-6.75,y,s,.79,.53,1.67,0x506538);
  trimHedge(10.76,y,s,.79,.53,1.67,0x46562a)
 }
}
function juniper(x,y,s,h){
 const nearBend=x>33&&x<145&&s>218&&s<257;
 const lean=.467*Math.sin(s*.95+x),profile=.16*Math.cos(3.8*s+x);
 let r=rand(.114,.143)*h*(1+profile);
 block(x,y+1.5,s,.412,3,.412);
 const stemR=.179+.015*Math.sin(x+s*3),cut=nearBend?.752:1.173+.082*Math.cos(s);
 const axisAt=leader32(x,y,s,h,stemR,.087*lean,.17*profile,x*2.6+s,cut,0);
 const canopy=tree50('juniper',x,y,s,h,0x3a5834);
 spire50(canopy,axisAt,r,1.87,lean,false);
 for(let k=0;k<23*3;k++)rnd();
 ao(x,y,s,6.54,6.54)
}
function mural(x,y,s){
 solid(x,y+1.41,s,.36,2.82,15.96,0xefefe4,M.marble);
 // 屏风的山水与题字为手绘示意，原图只能分辨青绿山形与题字的分区。
 panel(x-.192,y+1.53,s,15.71,2.51,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#fffff6');grad.addColorStop(1,'#a2cfce');g.fillStyle=grad;g.fillRect(0,0,w,h);
  for(let j=0;j<7;j++){
   const a=rand(1,4);
   g.fillStyle=['#478f9e40','#29786a54','#6bafbb5e','#4c95819a','#428380a8','#0f4553a1','#123d43dc'][j];
   g.beginPath();g.moveTo(340,h);
   for(let i=340;i<w+8;i+=3){
    let s=i/w;
    let p=160+13*j+22*Math.sin(i*.027+a)+31*Math.cos(i*.012-j)+17*Math.cos(.058*i+a)+19*rnd();
    g.lineTo(i,mix(h,p,sat((s-.26)*2.6)))
   }
   g.lineTo(w,h);g.closePath();g.fill()
  }
  for(let [j,t] of ['山光悦鸟性','潭影空人心'].entries()){
   for(let i=0;i<t.length;i++)type(g,t[i],326-66*j,43+40*i,37,'#264348','Ink',400)
  }
  g.fillStyle='#ba4038';g.fillRect(192,172,23,26);grain(g,w,h,9)
 },-PI/2,false,1536,256)
}
function square(){
 const y=plazaY,u=rise*2;
 const keepSeed=seed;
 // 下操场东面靠柏树，西端从校门车道缓上到场坪。保留大片铺石空地。
 const dh=y-rise,slope=Math.atan2(dh,8);
 box(179,y*.5-.034,58.2,136,y-.061,55.6,0xb09772,M.stone);
 box(179,y-.051,58.2,136,.106,55.6,0xe4dbcd,M.plaza);
 box(107,rise/2-.021,45.2,8,rise,29.6,0xada490,M.stone);
 box(107,(y+rise)/2-.06,35.2,Math.hypot(8,dh),.124,9.6,0xc4bcae,M.paver,0,0,slope);
 sheet([[103,rise,40],[111,y,40],[111,y,60],[103,rise,40]],M.paver,0xc4bcae,[0,0,2,0,2,5,0,0]);
 sheet([[103,rise,40],[111,y,60],[103,y,60],[103,rise,40]],M.paver,0xc4bcae,[0,0,2,5,0,5,0,0]);
 sheet([[103,rise,30.4],[111,rise-.2,30.4],[111,y,30.4],[103,rise,30.4]],M.clinker,0xb1977b,[0,0,3,0,3,.61,0,0]);
 box(96.5,y*.5-.034,73,29,y-.061,26,0xb3977c,M.stone);
 box(96.5,y-.051,73,29,.106,26,0xe4dbcd,M.plaza);
 box(78,y*.5-.042,73,8,y,26,0x927961,M.stone);
 box(78,y-.056,61.5,8,.114,3.014,0xb3afaa,M.road);
 roadside(78,8,63,86,y,u,y,M.road,0xb3afaa,false);
 railing(74.1,60,y,74.1,63,y,2);railing(74.1,63,y,74.1,85.9,u,13);railing(81.9,63,y,81.9,85.9,u,13);
 box(78,u*.5,88,8,u,4,0xa29a91,M.road);
 box(78,u-.05,88,8,.11,4,0xb7ada6,M.road);
 for(let i=0;i<2;i++){
  const x=84+i*5.49;
  tree(x,65.03,rand(8.4,10.31),0x567530,0,y);
  stoneBed(x,65.03,y,4.14,1.52,.31)
 }
 railing(103,30.68,rise,111,30.68,y,6);
 railing(111,30.68,y,231,30.68,y,49);
 for(let i=0;i<7;i++){
  let x=107.1+i*6.41;
  tree(x,32.21,rand(6.9,10.18),0x547032,0,ground(x,32.21))
 }
 for(let i=0;i<8;i++)juniper(147.6,y,34.91+i*5.07,rand(13.6,17.77));
 for(let z of [35.51,39.82,63.7,68.1]){
  solid(145.62,y+1.42,z,.13,1.74,3.69,0x506c5b,M.base);
  for(let u of [-1.66,1.66])box(145.6,y+1.18,z+u,.179,2.36,.09,0xbfc8c2,M.metal);
  box(145.6,y+2.38,z,.42,.15,3.98,0xe1e3d7,M.metal)
 }
 mural(145.34,y,51.3);
 railing(148.34,32,y,148.34,67.7,y,18,0x426756,1.45);
 for(let z=36;z<69;z+=8)leaves(144.02,y+.025,z,2,5.36,13);
 // 挡墙在上方车道的边缘，旗台和阶梯看台落在下方场坪。
 for(const [l,r] of [[82,141],[148,247]]){
  const a=(l+r)*.5,w=r-l,face=86;
  box(a,u*.5-.048,88,w,u,4,0xb79e86,M.stone);
  box(a,u-.07,88,w,.14,4,0xb6b1aa,M.neRoad);
  box(a,u-.183,face,w,.4,.32,0xcbb195,M.rough);
  box(a,u-.43,face,w,.12,.12,0x987553,M.rough);
  if(l>141)box(a,u+.013,face+1.17,w,.025,.13,0xfdf8db,M.mark);
  railing(l+.04,face+.17,u,r-.04,face+.17,u,Math.ceil(w/2.17),0xededeb);
  if(l===82){
   for(let i=0;i<4;i++)stoneBed(86+i*7.85,86.8,u,7.78,.87,.194,0x648431)
  }
 }
 // 艺体楼正面车道外侧为连续绿带和三道金属横杆。看台背后不再开口。
 // 车道在右侧阶口前弯向内侧坡路。台阶上沿为步行区。
 box(111.5,u+.001,90.39,59,.024,6.96,0xc0b4a4,M.slate);
 box(94.75,u+.012,90.738,25.5,.063,6.31,0xb8ae9e,M.neRoad);
 for(const z of [87.74,93.736])box(94.75,u+.05,z,25.5,.015,.107,0xeee8db,M.mark);
 for(let x=84.42;x<106.2;x+=5.19)box(x,u+.048,90.738,2.58,.013,.078,0xd5b377,M.mark);
 function bend(i,a,b,y,m,c){
  const point=(f,r)=>[107.5+r*Math.sin(f*PI/48),u+y,101.938-r*Math.cos(f*PI/48)];
  const q=[point(i,b),point(i+1,b),point(i+1,a),point(i,a)];
  sheet(q,m,c,q.flatMap(([x,_,z])=>[x/7.85,z/7.85]))
 }
 for(let i=0;i<24;i++){
  bend(i,8.044,14.356,.049,M.neRoad,0xb8ae9e);
  bend(i,8.16,8.258,.064,M.mark,0xeee8db);
  bend(i,14.145,14.242,.064,M.mark,0xeee8db);
  if(i%7<3)bend(i,11.16,11.24,.064,M.mark,0xd8b567)
 }
 for(let x of [124,128.7,133.4,138.1]){
  stoneBed(x,90.38,u,4.58,1.338,.174,0x546839);
  if(x===128.7||x===138.1)solarPole(x-.049,u+.14,90.38)
 }
 for(const k of [-1,1]){
  const x=144.5+k*3.46;
  tube(x,u+.486,95.248,.086,1.014,0xaaa8a2,M.metal);
  tube(x,u+.772,95.248,.087,.086,0xe6bd61,M.metal);
  block(x,u+.478,95.248,.18,1,.18)
 }
 for(let i=0;i<9;i++){
  const x=114.894+i*3.018;
  box(x,u+.108,86.67,3.016,.246,1.013,0xb4a99b,M.ashlar);
  trimHedge(x,u+.219,86.67,2.987,.376,.849,i%3===0?0x607446:0x577034)
 }
 box(135.12,u+.007,97.02,25.69,.038,3.588,0xcec3b0,M.slate);
 box(125.3,u+.011,101.65,5.887,.044,6.34,0xcec3b0,M.slate);
 for(let d of [-1,1])box(144.5+3.052*d,u+.04,96.99,.16,.063,3.576,0xdad5c5,M.steps);

 box(144.5,y*.5,88,7,y,4,0xb1967a,M.stone);
 for(let X of [141.01,147.99])sheet([[X,y,86],[X,u,86],[X,u,95.2],[X,y,95.2]],M.clinker,0xa08a7c,[0,0,0,1.1,2.5,1.1,2.5,0]);
 for(let i=0;i<6;i++){
  let x=84.3+i*4.1;
  if(i===2)solarPole(x,u,87.68);
  if(i===5)continue;
  for(let k=0;k<3;k++)tuft(x+.25*Math.cos(k),u-.3-.4*k,85.71,.84-.117*k,0x617930,5,patch)
 }



 flight(links.lowerBall,false,true,0xcdc2b5);
 for(let x of [141.12,147.88]){
  railing(x,86,y,x,90.27,y+2.52,5);
  railing(x,90.27,y+2.52,x,91.235,y+2.52,1);
  railing(x,91.235,y+2.52,x,95.2,u,5);
 }
 // 四排矮台，旗杆下方独立挑出的升旗平台。
 for(let [l,r] of [[82.04,112.06],[120.94,140.86]]){
  for(let i=0;i<4;i++){
   let z=83.27+i*.685,h=(i+1)*.302;
   box((l+r)/2,y+h*.5,z+.34,r-l,h,.693,0xb9ab9c,M.rough);
   box((l+r)/2,y+h-.039,z+.327,r-l+.018,.079,.734,0xded7cf,M.steps);
   floor((l+r)/2,z+.34,r-l,.69,y+h)
  }
 }
 const stage=y+1.08;
 box(116.5,y+.54,84,8.88,1.08,4.02,0xb4ada0,M.ashlar);
 box(116.5,stage-.078,84,9.01,.156,4.11,0xe6dcd1,M.steps);
 floor(116.5,83.995,8.89,4.04,stage);
 for(let i=0;i<6;i++){
  let z=79.96+i*.34,h=.18*(i+1);
  box(116.5,y+h*.5,z+.17,3.86,h,.341,0xc7c3b8,M.steps);
  floor(116.5,z+.17,3.86,.341,y+h)
 }
 for(let k of [-1,1]){
  let x=116.5+k*4.37;
  railing(x,81.998,stage,x,85.86,stage,4);
  railing(x,82,stage,116.5+2*k,82,stage,3);
  block(x-k*1.229,y+.54,81.998,2.47,1.14,.21)
 }
 tube(116.5,stage+6.83,83.96,.087,13.66,0xf1f3f5,M.metal,.05);
 block(116.5,stage+.64,83.96,.83,1.29,.83);
 box(116.5,stage+.18,83.96,.85,.36,.85,0xe0dbce,M.marble);
 const flag=texture(300,200,g=>{
  g.fillStyle='#db231c';g.fillRect(0,0,300,200);
  for(let [x,b,r] of [[50,50,30],[100,20,10],[120,40,10],[120,70,10],[100,90,10]]){
   g.fillStyle='#ffde3b';g.beginPath();
   for(let i=0;i<10;i++){let a=i*PI/5+(x===50?-PI/2:Math.atan2(50-b,50-x)),R=i%2?r*.382:r;g.lineTo(x+R*Math.cos(a),b+R*Math.sin(a))}g.fill()
  }
 });
 const g=new T.PlaneGeometry(2.94,1.96,18,8),p=g.attributes.position;
 moving(g,new T.MeshLambertMaterial({map:flag,side:T.DoubleSide}),117.97,stage+12.42,83.96,(o,t)=>{
  for(let i=0;i<p.count;i++)p.setZ(i,.12*(1.47+p.getX(i))*Math.sin(t*3.65-3.6*p.getX(i)+p.getY(i)));p.needsUpdate=true
 });
 seed=keepSeed
}
function sideSteps(){
 const y=rise*2,h=lowerHall-y;
 // 图书馆与圆窗楼之间的第二条石阶。右侧花坛随踏步上升。
 steppedCampus();
 stairFlanks();
 libraryGarden();
 flight(links.side,false,true);
 for(let i=0;i<42;i+=3){
  let a=links.side[4][i],d=(links.side[4][i+3]??116)-a,v=(i+1)*.18;
  for(let k of [-1,1]){
   let X=73.6+4.08*k;
   solid(X,y+(v+.71)*.5,a+d/2,.96,v+.71,d+.01,0xc7b599,M.ashlar);
   shrub(X,y+v+.72,a+d*.5,.85+.104*Math.sin(i+.48*k),i%2?0x758f32:0x52702f)
  }
 }
 for(let [a,b,h,H] of [[98,107.82,y,lowerHall],[107.82,109.95,lowerHall,lowerHall],[109.95,116,lowerHall,courtY]])railing(70.11,a,h+.19,70.11,b,H+.19,5,0xf1efdf,1.08);

 for(let i=0;i<11;i++){
  let x=35+i*1.65;
  for(let j=0;j<(i%3===0?5:2);j++)tuft(x,y+h-j*.52,115.56,.72,0x597d31,4,patch)
 }
 for(let j=0;j<20;j++)add(sphere,52+rand(-8,13),y+.28,115.38,.47,.56,.49,0x887661,M.stone);
 solarPole(69.43,treadLevel(links.side,105.24)+.59,105.24);tube(67.43,y+1.51,114.8,.049,3.02,0x6e7063);
 add(new T.CircleGeometry(.53,20),67.43,y+2.84,114.76,1,1,1,0x8ba4a8,M.glass);
 add(new T.TorusGeometry(.52,.052,5,20),67.43,y+2.84,114.74,1,1,1,0xd76936);
 // 楼端阳台和石阶西侧的小径
 for(let j=1;j<4;j++){
  let Y=y+j*3.78;
  box(61.81,Y-.17,103.14,2.7,.34,11.7,0xe1c9ac,M.ashlar);
  box(63.1,Y-.18,103.14,.19,.414,11.83,0xc8b698,M.wall);
  box(61.92,Y+.95,97.34,2.48,.062,.058,white,M.metal);
  box(63.13,Y+.95,103.1,.058,.062,11.62,white,M.metal);
  for(let k=0;k<49;k++)box(63.13,Y+.47,97.35+.24*k,.033,.96,.041,white,M.metal);
  for(let k=0;k<10;k++)box(63.13-.235*k,Y+.47,97.35,.033,.96,.041,white,M.metal)
 }
 box(60.11,y+.22,103.5,4.12,.44,13.16,0xcdbb9b,M.ashlar);
 hedge(61.7,y+.38,103.4,.69,12.79);
 // 主楼西侧与后坡的林带，避开通行的横路。
 for(let i=0;i<9;i++){
  let x=-9.7+.3*Math.sin(i*.42),s=119+i*2.16;
  box(x,y+.04,s,3.12,.105,2.19,0x778654,M.grass);
  tree(x,s,rand(5.7,9.61),0x426b41,-1,ground(x,s))
 }
 for(let i=0;i<4;i++){
  let x=25.1+i*9.22,s=116.81+i*1.855;
  box(x,y+h+.23,s,.91,.57,.91,0xb16b4f,M.rough);
  tuft(x,y+h+1.06,s,1.24,0x507031,10);
  for(let j=0;j<4;j++)tuft(x+.66*Math.cos(j*1.6),y+h+1.39,s+.42*Math.sin(j*1.6),.47,0xbd124f,3,patch)
 }
 // 道路在图书馆东侧逐步移到护栏内侧，随后共用艺体楼车道的弧形标线。
 function crossStrip(x,X,a,b,H,c,m){
  const axis=v=>{let t=sat((v-59)/23);return 92.87-2.132*t*t*(3-2*t)};
  const q=[[x,y+H,axis(x)+a],[X,y+H,axis(X)+a],[X,y+H,axis(X)+b],[x,y+H,axis(x)+b]];
  sheet(q,m,c,q.flatMap(([v,_,z])=>[v/7.85,z/7.85]))
 }
 for(let i=0;i<12;i++){
  const a=58.5+23.5*i/12,b=58.5+23.5*(i+1)/12;
  crossStrip(a,b,-3.155,3.155,.0435,0xb8ae9e,M.neRoad);
  for(let side of [-2.998,2.998])crossStrip(a,b,side-.054,side+.054,.057,0xeee8db,M.mark)
 }
 for(let i=1;i<5;i++)crossStrip(84.42-5.19*i-1.29,84.42-5.19*i+1.29,-.039,.039,.055,0xd5b377,M.mark);
 for(let j=0;j<4;j++)for(let k=0;k<6;k++){
  let X=k=>64+k*3.64,Y=k=>y+11.52+j*.172-.083*k*(6-k);
  bar(X(k),Y(k),103.07,X(k+1),Y(k+1),103.07,.018,0x4b4c4f,M.base)
 }
}
function towerTop(){
 // 航拍可见的屋面高差、太阳能板、设备间和立面竖向分隔。
 let y=2*rise;
 for(let z of [100,107])for(let x=-42;x<30;x+=1.8){
  if(x>=-10.7&&x<8)continue;
  box(x,y+20.31,z,1.737,.08,5.98,0x274a64,M.metal,0,-.136);
 }
 box(-2.27,y+28.46,99.93,4.5,1.77,3.46,0xfff1c9,M.wall);
 for(let i=0;i<4;i++)tube(-3.74+i*.57,y+30.96,99.63,.046,6,steel);
 tube(-5.28,y+28.81,102.4,.93,1.91,0xc2babc,M.metal,.934,12);
 // 屋面能看到的蓝灰板列、女儿墙和排水口。
 for(let [x,s,W,D,H] of [[-27.7,104.3,37.1,12.4,y+20.99],[18.62,104.3,21.44,12.43,y+20.99],[-1.65,97.58,17.08,12.13,y+28.02]]){
  if(x!==-1.65){
   for(let i=-2;i<=2;i++){
    box(x,H+.06,s+i*D/5,W,.132,D*.19,0x345365,M.cornice,0,-.053);
    box(x,H+.166,s+i*D/5-D*.096,W,.043,.047,0x8fabb4,M.cornice);
   }
   for(let k=0;k<W;k+=2.43)box(x-W*.5+k,H+.126,s,.048,.065,D,0x6b858d,M.metal)
  }else box(x,H-.06,s,W-.2,.09,D-.1,0x857465,M.rough);
  for(let k of [-1,1]){
   box(x+k*(W*.5+.09),H-.25,s,.174,1,D+.1,0xada594,M.cornice);
   box(x,H-.25,s+k*(D*.5+.06),W,.99,.118,0xb4a99a,M.cornice)
  }
 }
 // 填补林荫带与主楼、图书馆之间的树阵。保留主楼右侧的通道。
 for(let i=0;i<7;i++){
  let x=38+i*3.86,s=i<4?84.18:89.1;
  box(x,y+.06,s,2.23,.17,2.51,0x647d2c,M.grass);
  tree(x,s,rand(5.72,8.75),0x55782f,0,y);
 }

}
function campusDetails(){
 const s=seed;seed=241218;
 driveWay();flush();stoneBridge();flush();square();flush();sideSteps();upperLanding();roofWorks();woodedSlope();
 seed=s
}
// 树冠内部的带叶小枝。远景也保留完整外轮廓和主干，层次在接近树木时增加。
function crowns(){
 const old=seed;seed=9440;
 const map=canopyAtlas(true);
 M.crown=setMat(new T.MeshLambertMaterial({map,alphaTest:.38,side:T.DoubleSide,vertexColors:true}),{reach:430});
 foliageLight(M.crown,.038);
 M.bushLeaves=setMat(new T.MeshLambertMaterial({map,alphaTest:.469,side:T.DoubleSide,vertexColors:true}),{reach:29,nocast:true});
 M.rail=setMat(std({roughness:.31,metalness:.38}),{reach:105});
 M.turn=setMat(std({roughness:.81}),{reach:405});
 M.shade=setMat(std({map:plates.bark}),{reach:400});M.shade.color.multiplyScalar(1.94);surface(M.shade,"bark",.61);
 seed=old
}
// 山坡的成片林冠用同样的树叶材质分簇表现，避免从高处看见整齐的空地。
function woodedSlope(){
 let v=seed;seed=7148;
 for(let [x1,x2,a,b,n,size] of [[-130,-89,63,293,137,8],[-89,-38,203,308,104,11],[-114,-54,137,156,20,5.6],[-104,-79,95,134,18,5],[-117,-52,18,32,28,6.12],[6,57,218,229,62,6.86],[125,231,202,227,52,9.5],[89,117,159,195,28,6.5],[103,139,151,155,13,5.3],[170,242,235,310,49,9.4],[38,61,78,86,14,3.16],[14,64,75.3,77.2,30,2.51],[-67,-12,73,80,39,3.78],[-72,-7,27,40,47,4.56],[21,90,33,38,36,3.17],[10,236,-88,-46,98,7.76],[110,232,-37,-12,84,7.3],[-127,-37,-87,-49,36,6.6]]){
  for(let i=0;i<n;i++){
   let x=rand(x1,x2),s=rand(a,b),h=ground(x,s),r=size*rand(.68,1.42);
   if((x>75&&x<130&&s>123&&s<159)||(x>114&&x<122&&s>135&&s<164)||(x>14&&x<99&&s<41&&s<=drive(x).s+5.66)||Math.abs(x+98)<5||s<0&&x<41&&x>-15||x<37&&x>30&&s>79&&s<88)continue;
   if(x< -110&&s>70&&s<300)h+=Math.max(0,-x-110)*.28;
   if(s>229&&x<-1)h=Math.max(h,24+46*sat(1-((x+88)/87)**2-((s-321)/122)**2)**2);
   let clr=pick([0x486f36,0x304e31,0x375e3e,0x658442,0x697937,0x426537]);
   let z=h+r*.3,U=rand(-2,2);
   groveStem32(x,h,s,r,clr)
  }
 }
 seed=v
}

// Gate jacaranda, left side. All leaves and corollas are opaque 3-D geometry.
// Local +X follows the terminal shoot. Stem bases have zero wind weight.
function flowering49(tips){
 if(!tips.length)return;
 const random=stream33(349027),range=(a,b)=>a+(b-a)*random(),up=V(0,1,0),
   material=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
 const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
 const sway=sh=>{
  sh.uniforms.jTime49=clock;
  sh.vertexShader='uniform float jTime49;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 root49=instanceMatrix[3].xyz,pt49=(instanceMatrix*vec4(position,1.)).xyz;
   float wave49=dot(root49.xz,vec2(.74,.46))+jTime49*1.21;
   float wind49=sin(wave49)+.36*cos(wave49*1.76+pt49.y)+.17*sin(dot(pt49,vec3(3.2,3.,2.3))+jTime49*4.6);
   float gain49=smoothstep(.0,1.,length(position));
   vec3 motion49=vec3(wind49,.24*cos(wave49+pt49.x),.57*wind49)*(.038*gain49);
   transformed+=motion49*mat3(instanceMatrix)/max(.07,dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz));
  `)
 };
 depth.onBeforeCompile=sway;depth.customProgramCacheKey=()=>'jac-depth49';
 material.customProgramCacheKey=()=>'jac-pen49';
 material.onBeforeCompile=sh=>{
  sway(sh);
  sh.vertexShader='attribute vec3 leafLocus;varying vec3 jLeaf;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\njLeaf=leafLocus;');
  sh.fragmentShader='varying vec3 jLeaf;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   if(jLeaf.z<-.5){
    float veins49=cos(19.*jLeaf.x+3.*jLeaf.y+.55*cos(jLeaf.x*26.));
    float lip49=smoothstep(.88,1.17,jLeaf.y);
    diffuseColor.rgb*=1.+.037*veins49+.16*lip49;
   }
   if(jLeaf.z>.5){
    float lateral=abs(jLeaf.x),along=jLeaf.y;
    float midline=1.-smoothstep(.008,.041,lateral);
    float minor=abs(fract(7.*along-lateral*1.42+.14*along*along)-.5);
    float sunken=(1.-smoothstep(.01,.075,minor))*(1.-lateral);
    float wisp=.038*sin(lateral*32.+along*55.)*sin(lateral*56.-along*31.);
    diffuseColor.rgb*=1.+wisp+.29*midline+.12*sunken-.13*lateral*lateral;
   }
  `);
  sh.uniforms.jSun49=sunVec;sh.uniforms.jNight49=night;
  sh.fragmentShader='uniform vec3 jSun49;uniform float jNight49;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 ds49=normalize(mat3(viewMatrix)*jSun49);
    float lit49=pow(max(0.,dot(ds49,normalize(-vViewPosition))),3.0);
    float thin49=max(0.,-dot(ds49,normal));
    float petal49=smoothstep(.012,.14,diffuseColor.b-diffuseColor.g);
    vec3 glow49=mix(vec3(.87,.89,.61),vec3(1.,.79,1.),petal49);
    outgoingLight+=diffuseColor.rgb*glow49*(.179+thin49*(.39+lit49*.71)+.16*lit49)*(1.-.95*jNight49);
    #include <opaque_fragment>`)
 };
 const groups=Array.from({length:10},()=>[]);
 // Share the same axis curves and placement across detail levels. Reduce only
 // the number of leaf pairs and flowers within each spray as it recedes.
 function shape(j,far,macro){
  const r=stream33(17319+50609*j),rand=(a,b)=>a+(b-a)*r();
  const positions=[],colors=[],indices=[],profile=[];
  const vert=(v,c,t=1)=>{
   positions.push(v.x,v.y,v.z);colors.push(c.r*t,c.g*t,c.b*t);
   return positions.length/3-1
  };
  const stem=(a,b,w,c)=>{
   const d=b.clone().sub(a).normalize(),x=d.clone().cross(V(0,0,1)).normalize().multiplyScalar(w),y=x.clone().cross(d);
   const i=vert(a.clone().add(x),c,.83);
   vert(a.clone().sub(x),c,.66);vert(b.clone().addScaledVector(x,.62),c,1.19);vert(b.clone().addScaledVector(x,-.62),c,.91);
   indices.push(i,i+1,i+2,i+1,i+3,i+2);
   if(w>.004&&!far){
    const k=vert(a.clone().add(y),c,.9);vert(b.clone().addScaledVector(y,.62),c,1.17);
    indices.push(i,k,i+2,k,k+1,i+2,k,i+1,k+1,i+1,i+3,k+1)
   }
  };
  const bark=C(0x727535),frond=j<5,drop=rand(.19,.51),curl=rand(-.21,.21);
  const axis=u=>frond?V(u,.183*u-drop*u*u,curl*u*u):V(.64*u,.14*u-.098*u*u,curl*u*u);
  let prev=axis(0);
  if(frond){
   const leaf=C([0x527736,0x416430,0x73924b,0x406931,0x587c3c][j]),N=6+j%3;
   for(let f=1;f<=N;f++){
    const t=f/N,p=axis(t);stem(prev,p,.0064-.0038*t,bark);prev=p;
    for(let side of [-1,1]){
     const mid=p.clone().lerp(axis((f-1)/N),rand(.06,.47));
     const l=(.14+.118*Math.sin(Math.PI*Math.pow(t,.83)))*rand(.79,1.21);
     const tilt=rand(-.29,.44),a=V(.19+.83*t,tilt,side).normalize(),end=mid.clone().addScaledVector(a,l);
     end.y-=.036;
     stem(mid,end,.0039-.0012*t,bark);
     const cross=V(side*a.z,0,-side*a.x).normalize(),hue=rand(.72,1.21)*(.78+.28*t);
     for(let k=1;k<=6;k++){
      const q=k/6;
      for(let sign of [-1,1]){
       const base=mid.clone().lerp(end,q-rand(.0,.1));
       const len=(.072+.038*Math.sin(PI*q))*rand(.76,1.07)*(1.08-.31*q);
       const tip=base.clone().addScaledVector(cross,len*sign).addScaledVector(a,len*(.13+.75*q));
       tip.y+=len*rand(-.57,.39);
       const ridge=base.clone().lerp(tip,.47);ridge.y+=.009;
       const dir=tip.clone().sub(base).cross(up).normalize().multiplyScalar(len*rand(.114,.208)*(far?1.74:1));
       const chroma=hue*rand(.78,1.19);
       if(far&&k%2)continue;
       if(macro){
        // The midrib and two curved half-laminae share a spine. The edges
        // round off before the tip. A paired leaflet never turns to face the eye.
        const s=tip.clone().sub(base),v=s.clone().cross(dir).normalize();
        if(v.y<0)v.negate();
        const bow=Math.sin(q*7+sign*f)*.21;
        let last=vert(base,leaf,.5*chroma);
        for(let h=1;h<7;h++){
         const t=h/7,width=Math.pow(Math.sin(PI*t),.65)*(1.2-.41*t),
          spine=base.clone().addScaledVector(s,t).addScaledVector(v,len*.104*Math.sin(PI*t)).addScaledVector(dir,bow*width);
         const row=positions.length/3;
         for(let m=-1;m<=1;m++){
          const pt=spine.clone().addScaledVector(dir,m*width).addScaledVector(v,(-.046*Math.abs(m)+m*.033*Math.sin(t*3.6+q*1.6))*width*len);
          const l=vert(pt,leaf,chroma*(.75+.45*t+.076*m+(m===0?.13:0)));
          profile[l]=[m,t,1]
         }
         if(h===1){indices.push(last,row,row+1,last,row+1,row+2);profile[last]=[0,0,1]}
         else for(let b=0;b<2;b++)indices.push(last+b,row+b,row+b+1,last+b,row+b+1,last+b+1);
         last=row
        }
        const peak=vert(tip,leaf,1.13*chroma);profile[peak]=[0,1,1];
        indices.push(last,peak,last+1,last+1,peak,last+2);
        continue
       }
       const i=vert(base,leaf,.61*chroma);
       vert(ridge.clone().add(dir),leaf,.99*chroma);
       vert(ridge.clone().sub(dir),leaf,.78*chroma);
       vert(tip,leaf,1.38*chroma);
       indices.push(i,i+1,i+2,i+2,i+1,i+3)
      }
     }
    }
   }
  }else{
   // Branching panicle with tapered calyx, translucent trumpet and five
   // asymmetric lobes. The mouth remains cupped, including from below.
   const petal=C([0x947ed6,0x9581d2,0x7765c2,0xab97e9,0x7767b5][j-5]),calyx=C(0x614c75);
   const throat=C(0xe4cde4),N=10+j%3;
   for(let k=1;k<=N;k++){
    const f=k/N,p=axis(f);stem(prev,p,.0065-.004*f,bark);prev=p;
    const az=k*2.398+j+rand(-.32,.32);
    const center=p.clone().addScaledVector(V(.35,Math.sin(az),Math.cos(az)),(.224-.16*f)*rand(.67,1.27));
    stem(p,center,.0036,bark);
    for(let n=0;n<4;n++){
     let u=az+1.99*n+rand(-.56,.56),v=rand(-.37,1.07);
     const l=rand(.058,.098)*(1.18-.27*f)*(far?1.34:1),d=V(.23+.69*f+v,Math.sin(u)-.4,Math.cos(u)).normalize();
     const tint=rand(.69,1.32),rot=rand(-1.2,1.2),R=l*rand(.315,.474);
     if(far&&n%2)continue;
     const side=d.clone().cross(up).normalize(),other=d.clone().cross(side);
     if(macro){
      // Five scalloped petals grow from a narrower curved tube. Leave the
      // throat recessed and slope one lower lip forward.
      const count=25,base=vert(center,calyx,tint*.68),axis=d.clone();
      let prev=base;
      for(let h=1;h<=5;h++){
       const ring=positions.length/3;
       for(let seg=0;seg<count;seg++){
        const a=seg*TAU/count,rip=.5+.5*Math.sin(5*a),drop=Math.sin(a+rot*2.7);
        const p=[0,.21,.48,.76,.925,1+.135*rip+.071*drop][h];
        const w=[0,.248,.455,.751,.942,1.07+.21*rip][h]*(1.+.069*Math.cos(5*a)+.054*drop);
        const point=center.clone().addScaledVector(axis,p*l).addScaledVector(side,w*R*Math.cos(a+rot)).addScaledVector(other,w*R*Math.sin(a+rot)-R*.37*p*(1-p));
        const cream=Math.pow(Math.max(0,drop),10)*[0,0,.21,.64,.28,.027][h];
        const hue=petal.clone().lerp(throat,cream);
        const id=vert(point,hue,tint*([0,.51,.70,.93,1.23,1.57][h]+.104*Math.cos(5*a)+.052*Math.cos(9*a-rot)));
        profile[id]=[Math.sin(5*a),p,-1];
       }
       for(let b=0;b<count;b++){
        const c=(b+1)%count;
        if(h===1)indices.push(base,ring+b,ring+c);
        else indices.push(prev+b,ring+b,ring+c,prev+b,ring+c,prev+c)
       }
       if(h===2){
        const mouth=vert(center.clone().addScaledVector(axis,l*.37),throat,tint*.27);
        for(let a=0;a<count;a++)indices.push(mouth,ring+(a+1)%count,ring+a)
       }
       prev=ring
      }
      continue
     }
     const i=vert(center,calyx,tint*.64),neck=center.clone().addScaledVector(d,l*.51),cup=center.clone().addScaledVector(d,l*.76);
     const aperture=far?6:8;
     for(let a=0;a<aperture;a++){
      const h=a*TAU/aperture+rot,across=side.clone().multiplyScalar(Math.cos(h)).addScaledVector(other,Math.sin(h));
      if(!far)vert(neck.clone().addScaledVector(across,R*.49),petal,tint*.75);
      const q=center.clone().addScaledVector(d,l*(1.+.088*Math.sin(5*h)+.064*Math.cos(h))).addScaledVector(across,R);
      vert(q,petal,tint*(1.23+.25*Math.cos(h)+.12*Math.sin(5*h)));
     }
     const inner=vert(cup,throat,.63*tint);
     for(let a=0;a<aperture;a++){
      const b=i+1+a*(far?1:2),c=i+1+(a+1)%aperture*(far?1:2);
      if(far)indices.push(i,b,c,c,b,inner);
      else indices.push(i,b,c,b,b+1,c,c,b+1,c+1,c+1,inner,b+1)
     }
    }
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
  const map=new Float32Array(positions.length);
  for(let k=0;k<profile.length;k++)if(profile[k])map.set(profile[k],k*3);
  g.setAttribute('leafLocus',new T.BufferAttribute(map,3));
  return g
 }
 const aim=new T.Vector3(1,0,0);
 for(const {p,dir,scale,light,flower} of tips){
  const bearing=Math.atan2(dir.z,dir.x),phase=range(-PI,PI),tone=range(.65,1.15)*light;
  const n=8+Math.floor(4*random()),f=Math.floor(flower*6.7+random());
  for(let k=0;k<n+f;k++){
   const leaf=k<n,az=bearing+Math.atan2(Math.sin(phase+2.399*k),Math.cos(phase+2.399*k)+(leaf?.24:.68));
   let pitch=range(-.68,.92)+.38*dir.y;
   if(!leaf)pitch=range(.11,1.23)+.42*dir.y;
   const ray=V(Math.cos(az)*Math.cos(pitch),Math.sin(pitch),Math.sin(az)*Math.cos(pitch));
   const q=new T.Quaternion().setFromUnitVectors(aim,ray);
   const right=ray.clone().cross(up).normalize(),above=right.clone().cross(ray),a=up.clone().applyQuaternion(q);
   const roll=Math.atan2(-a.dot(right),a.dot(above))+range(-.72,.72);
   q.premultiply(new T.Quaternion().setFromAxisAngle(ray,roll));
   const L=scale*(leaf?range(.61,1.30):range(.87,1.59));
   const g=Math.floor(random()*5)+(leaf?0:5),m=new T.Matrix4().compose(p,q,V(L,L,L));
   const intensity=tone*range(.77,1.37);
   groups[g].push([m,C().setRGB(intensity*range(.91,1.19),intensity,intensity*range(.81,1.19))])
  }
 }
 // Each shoot has a fixed seed and an individual threshold. The silhouette
 // never disappears at the distance boundary. Only its tessellation changes.
 const batches=[],domain=new T.Box3().setFromPoints(tips.map(t=>t.p));
 for(let j=0;j<groups.length;j++){
  const rows=groups[j],n=rows.length;
  const meshes=[0,1,2].map(level=>{
   const mesh=new T.InstancedMesh(shape(j,level===0,level===2),material,level===2?Math.min(46,n):n);
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.setColorAt(0,C(0xffffff));mesh.instanceColor.setUsage(T.DynamicDrawUsage);
   mesh.boundingSphere=domain.getBoundingSphere(new T.Sphere());mesh.boundingSphere.radius+=2.54;
   mesh.receiveShadow=true;mesh.customDepthMaterial=depth;
   mesh.count=0;mesh.visible=false;
   bouquets33.add(mesh);return mesh
  });
  for(const row of rows){
   const L=row[0].getMaxScaleOnAxis();
   row.push(V(j<5?.51:.39,0,0).applyMatrix4(row[0]),range(5.7,14.8)*L,range(1.32,j<5?2.47:2.77)*L)
  }
  batches.push({meshes,rows})
 }
 const previous=V(-8192,0,0);
 let previousQuality=-1;
 animated.push(()=>{
  const power=quality===2?(relax?.76:1):quality===1?.56:.28;
  if(previousQuality===power&&previous.distanceToSquared(cam.position)<.0025)return;
  previous.copy(cam.position);previousQuality=power;
  const distance=domain.distanceToPoint(cam.position);
  for(const {meshes,rows} of batches){
   for(const mesh of meshes)mesh.count=0;
   if(distance<183)for(const [m,c,mid,radius,near] of rows){
    const d=cam.position.distanceToSquared(mid);
    const level=d>radius*radius*power*power?0:d<near*near*power*power&&meshes[2].count<46?2:1;
    const mesh=meshes[level],id=mesh.count++;
    mesh.setMatrixAt(id,m);mesh.setColorAt(id,c)
   }
   for(const mesh of meshes){
    mesh.visible=mesh.count>0;
    mesh.castShadow=distance<44;
    if(mesh.visible){mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true}
   }
  }
 })
}

// One growing tip in the tree's local frame. Keep the bud, the spine, the
// branching angles and the source seeds identical at all six levels.
// The leaves are opaque. Neither a camera vector nor an image enters the mesh.
function sprig50(id,level){
 const kind=Math.floor(id/3),variant=id%3,conifer=kind===1||kind===2,bloom=kind===3;
 const pos=[],idx=[],col=[],profile=[],up=V(0,1,0);
 const rand=stream33(713173+301371*id),R=(a,b)=>mix(a,b,rand());
 const tint=C(0xffffff),wood=bloom?C(0x604731):C().setRGB(.98,.419,.41);
 const vertex=(p,c,g,u=0,t=0,m=0)=>{
  pos.push(p.x,p.y,p.z);col.push(c.r*g,c.g*g,c.b*g);profile.push(u,t,m);return pos.length/3-1
 };
 const along=(a,b,t)=>a.clone().lerp(b,t);
 const offset=(a,b,v)=>a.clone().addScaledVector(b,v);
 const stem=(a,b,r,t)=>{
  if(level<2)return;
  const n=b.clone().sub(a).normalize(),u=n.clone().cross(V(.033,.12,.94)).normalize(),v=u.clone().cross(n);
  if(level===2||level===3&&r<.011){
   // Sub-pixel twigs taper toward their leaf axils.
   const radius=r*1.21,tip=t*1.16;
   const k=vertex(offset(a,u,-radius),wood,.64);
   vertex(offset(a,u,radius),wood,.86);vertex(offset(b,u,tip),wood,.83);
   vertex(offset(b,u,-tip),wood,.72);idx.push(k,k+1,k+2,k,k+2,k+3);
   return
  }
  const start=pos.length/3,N=level>3?4:3;
  for(let j=0;j<N;j++){
   const az=j/N*TAU,dir=u.clone().multiplyScalar(Math.cos(az)).addScaledVector(v,Math.sin(az));
   const p=vertex(offset(a,dir,r),wood,.71+.18*dir.y),q=start+2*((j+1)%N);
   vertex(offset(b,dir,t),wood,.86+.14*dir.y);idx.push(p,q,p+1,p+1,q,q+1)
  }
 };
 const leaf=(base,d,len,w,tone,pitch,curve,j,roll)=>{
  const n=d.clone().normalize(),u=n.clone().cross(up).normalize().applyAxisAngle(n,roll);
  const v=u.clone().cross(n).normalize(),tip=offset(base,n,len);
  tip.y+=len*pitch;
  const flex=len*curve,spin=.23*Math.sin(j*1.91+id);
  const pt=(q,x)=>{
   const scale=Math.pow(Math.max(0,Math.sin(Math.PI*q)),conifer?.99:.69)*(conifer?1.33-.68*q:1.12-.218*q);
   const a=along(base,tip,q);
   a.addScaledVector(v,Math.sin(PI*q)*(flex+w*(.12-.34*Math.abs(x)+spin*x*(q-.38))));
   a.addScaledVector(u,w*scale*(x*(1+.055*Math.sin(q*33.+j*4.+2.*x)+.104*Math.cos(j*19.+roll*3.)*(q-.33))+.31*spin+Math.sin(q*5+j)*.117));
   return a
  };
  const l=bloom?green:tint,origin=vertex(base,l,.52*tone,0,0,1);
  if(level<=2){
   // The vein is arched and the opposite margins meet the vein at different
   // distances. This retains the rounded shoulders in the middle distance.
   const phase=.5+.5*Math.sin(11.7*j+9.71*roll+37*pitch);
   const a=.20+.11*phase,b=.61+.10*phase;
   const va=vertex(pt(a,1),l,tone*.91,1,a,1);
   const vb=vertex(pt(b,-1),l,tone*1.09,-1,b,1);
   const vc=vertex(pt(b+.05,1),l,tone*1.01,1,b+.05,1);
   const vt=vertex(tip,l,tone*1.23,0,1,1);
   if(level===1)idx.push(origin,va,vb,va,vc,vb,vb,vc,vt);
   else{
    const vd=vertex(pt(a+.045,-1),l,tone*.96,-1,a+.045,1);
    idx.push(origin,va,vd,va,vc,vd,vd,vc,vb,vb,vc,vt);
   }
   return
  }
  const N=level===5?8:level===4?4:2;
  let prev=origin;
  for(let m=1;m<=N;m++){
   const frac=m/(N+1),t=frac+Math.sin((j+roll)*9.1)*.067*Math.sin(frac*PI),row=pos.length/3;
   for(let x=-1;x<=1;x++)vertex(pt(t,x),l,(.71+.47*t+.052*x+(x===0?.19:0))*tone,x,t,1);
   if(m===1)idx.push(origin,row,row+1,origin,row+1,row+2);
   else for(let k=0;k<2;k++)idx.push(prev+k,row+k,row+k+1,prev+k,row+k+1,prev+k+1);
   prev=row
  }
  const end=vertex(tip,l,1.26*tone,0,1,1);idx.push(prev,end,prev+1,prev+1,end,prev+2)
 };
 const green=C([0x537836,0x4e7237,0x4f763f][variant]);
 const petal=C([0x9784dc,0x8976cd,0x8b74cc][variant]),cream=C(0xead9eb);
 function floret(a,d,L,shade,phase){
  const n=d.clone().normalize(),x=n.clone().cross(up).normalize(),z=n.clone().cross(x);
  const segments=[3,3,5,7,11,20][level],rows=level===5?5:level>2?2:1;
  const start=vertex(a,petal,.41*shade,0,0,-1);
  for(let r=1;r<=rows;r++){
   for(let j=0;j<segments;j++){
    const theta=j*TAU/segments+phase,q=r/rows,lip=.5+.5*Math.sin(5*theta);
    const R=(.102+.31*q*q)*(1+.27*lip*q);
    const p=offset(a,n,L*q*(1+.15*q*q*lip));
    p.addScaledVector(x,L*R*Math.cos(theta)).addScaledVector(z,L*R*Math.sin(theta));p.y-=.13*q*q*L;
    const c=petal.clone().lerp(cream,Math.pow(Math.max(0,Math.sin(theta)),9)*(.73-.66*q));
    const i=vertex(p,c,shade*(.54+.72*q+.19*lip),Math.sin(5*theta),q,-1);
    const k=j===segments-1?i-segments+1:i+1;
    if(r===1)idx.push(start,i,k);
    else idx.push(i-segments,i,k,i-segments,k,k-segments);
   }
  }
  const throat=vertex(offset(a,n,L*.59),cream,.29*shade,0,.57,-1);
  for(let k=1;k<=segments;k++)idx.push(throat,throat-k,k===segments?throat-1:throat-k-1)
 }
 // Arching leader. The end of each lateral is biased towards the sky,
 // while gravity turns the youngest leaves of a cedar back down.
 const tilt=R(-.11,.1),bow=(kind===1?-.29:kind===2?.06:0)+tilt,side=R(-.16,.19);
 const axis=q=>V(q*(1.02+.11*tilt),.157*Math.sin(q*PI)+q*q*bow,side*q*q+.047*Math.sin(q*6));
 const N=kind===1?14:11,scale=[2.91,2.21,1.58,1.21,1,1][level];
 const width=[1.82,1.55,1.25,1.08,1,1][level];
 const turnPhase=id*3.723,bias=R(-.63,.58),long=kind===0?[.094,.087,.102][variant]:bloom?.078:kind===1?.105:.116;
 const broad=kind===0?[.178,.217,.204][variant]:bloom?.156:kind===1?.111:.122;
 const pale=variant===2?.94:1;
 const old=axis(0);
 let previous=old;
 for(let j=0;j<N;j++){
  const f=(j+1+.18*Math.sin(3.71*j+turnPhase)*(1-j/N))/N,sign=j%2===1?1:-1;
  const root=axis(f);stem(previous,root,.018-.013*f,.016-.013*f);previous=root;
  const span=(.29+.24*Math.sin(PI*f))*(1-.37*f)*R(.78,1.21);
  const turn=kind===1?R(-.21,.22):kind===2?R(-1.23,1.23):R(-1,1)+bias;
  const dir=V(R(.04,.64)+f*.29,Math.sin(turn)+R(-.24,.46),sign*Math.cos(turn)).normalize();
  const arc=R(.017,.124),drop=R(-.08,.094)+(kind===1?-.147:0);
  const stemPoint=t=>{const p=offset(root,dir,t*span);p.y+=arc*Math.sin(PI*t)+drop*t*t;return p};
  const light=R(.74,1.26)*(.66+.49*f+.145*dir.y)*pale;
  if(level===2)stem(root,stemPoint(1),.0078,.0016);
  let last=root;
  const count=kind===1?4:3;
  for(let q=0;q<count;q++){
   const t=(q+1)/count,p=stemPoint(t);
   if(level>=3){
    const m=stemPoint(t-.5/count);
    stem(last,m,.008-.0031*t,.0067-.0035*t);
    stem(m,p,.0067-.0035*t,.0058-.0041*t)
   }
   last=p;
   const flank=q%2?-1:1;
   const ray=dir.clone().multiplyScalar(.33+.65*t).add(V(.68*flank,R(-.58,.61),sign*R(-.25,.29))).normalize();
   const len=(.153+.132*(1-t))*R(.75,1.3);
   const end=offset(p,ray,len);end.y+=kind===1?-.08:.016;
   if(level>=3){
    const socket=along(p,end,.44);
    socket.addScaledVector(dir,.036);
    socket.y+=.018;
    stem(p,socket,.0046,.0033);stem(socket,end,.0033,.0012)
   }
   const clusterLight=light*R(.77,1.29);
   if(bloom&&(j+variant*3)%4<2&&q===2){
    const amp=R(.79,1.27);
    for(let n=0;n<24;n++){
     const az=n*2.398+turn,dir=V(.44+R(-.54,.48),Math.sin(az)-.47,Math.cos(az)).normalize();
     const v=along(p,end,n/24);
     v.addScaledVector(dir,.111*(1-n/38));
     const L=R(.038,.073),w=R(.78,1.31),phase=R(0,TAU);
     if(n%[12,8,5,2,1,1][level]===0)floret(v,dir,L*scale*amp,w*(.85+.34*t),phase)
    }
   }
   const veins=conifer?9:bloom?9:7;
   const adj=ray.clone().cross(up).normalize();
   for(let k=0;k<veins;k++)for(let sign of [-1,1]){
    const g=(k+R(.25,.95))/veins,u=along(p,end,g),graft=R(.08,.98)+.48*g;
    if(level>=3){
     const arc=Math.min(g/.44,(1.-g)/.56);
     u.addScaledVector(dir,.036*arc);u.y+=.018*arc
    }
    const l=long*R(.7,1.24)*(1.11-.35*g),w=l*broad*R(.79,1.21);
    const d=ray.clone().multiplyScalar(graft).addScaledVector(adj,sign*R(.57,1.21));
    d.y+=R(-.47,.47)+(kind===2?.05:.12);
    const tone=clusterLight*R(.54,1.54)*(.85+.22*g),bend=R(-.38,.14),pleat=R(.027,.136);
    const roll=R(-1.12,1.05),i=2*k+(sign>0?0:1),rank=(j*19+q*13+i*17)%83;
    if(rank> [3,7,19,43,82,82][level])continue;
    if(level===0){
     const mid=offset(u,d.normalize(),l*.12);
     const left=d.clone().cross(up).normalize().applyAxisAngle(d,roll);
     const v=offset(mid,d,l*1.4);v.y+=.07;
     const tip=offset(mid,d,l*3.38);tip.y+=l*bend;
     const c=bloom?green:tint,base=vertex(mid,c,.68*tone);
     vertex(offset(v,left,w*6.42),c,1.11*tone);vertex(offset(v,left,-w*6.42),c,.89*tone);vertex(tip,c,1.27*tone);
     idx.push(base,base+1,base+2,base+2,base+1,base+3)
    }else leaf(u,d,l*scale,w*scale*width,tone,bend,pleat,j*17+k,roll)
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));
 g.setAttribute('leafLocus',new T.Float32BufferAttribute(profile,3));
 g.computeVertexNormals();g.computeBoundingSphere();return g
}
const grove50={batches:[],stats:{},library:[],active:[]};
function plant50(){
 const {library,batches,stats,active}=grove50;
 const counts=new Uint32Array(12),v=V(),m=new T.Matrix4(),rot=new T.Euler();

 let n=0;
 for(const t of canopies50){
  stats[t.kind]=(stats[t.kind]||0)+1;
  const bounds=new T.Box3();
  const pack=t.pack=new Float32Array(26*t.rows.length);
  let dst=0;
  for(const [x,y,z,az,tilt,roll,L,w,id,r,g,b,lod] of t.rows){

   m.makeRotationFromEuler(rot.set(roll,-az,tilt,'YZX')).scale(v.set(L,w,w)).setPosition(x,y,z);
   m.toArray(pack,dst);
   const p=v.set(.49,.10,0).applyMatrix4(m);
   const reach=Math.max(L,w);
   // The natural light gradient is attached to the tree, never to the eye.
   const height=sat((p.y-t.y)/t.h),outer=sat(Math.hypot(p.x-t.x,p.z-t.z)/(t.h*(t.model===2?.106:.315)));
   const shade=sat(.20+.48*height+.41*outer+.105*Math.sin(.98*p.x+1.85*p.y-.64*p.z),.33,1.23);
   const power=shade*(t.model===3?1.18:1.06);
   pack[dst+16]=r*power;pack[dst+17]=g*power;pack[dst+18]=b*power;
   pack[dst+19]=p.x;pack[dst+20]=p.y;pack[dst+21]=p.z;
   pack[dst+22]=reach*1.24;pack[dst+23]=id;pack[dst+24]=Math.pow(lod*sat(Math.sqrt(reach),.72,1.46),2);
   pack[dst+25]=t.model;
   bounds.expandByPoint(p.addScalar(reach*1.24));bounds.expandByPoint(p.addScalar(-2.48*reach));
   dst+=26;counts[id]++;n++
  }
  t.bounds=bounds.getBoundingSphere(new T.Sphere());
  delete t.shoot;delete t.rand;delete t.rows
 }
 stats.sprigs=n;stats.trees=canopies50.length;
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 const shadow=new T.MeshDepthMaterial({side:T.DoubleSide,depthPacking:T.RGBADepthPacking});
 function wind(sh){
  sh.uniforms.time50=clock;
  sh.vertexShader='uniform float time50;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 root=instanceMatrix[3].xyz;
   float phase50=dot(root.xz,vec2(.431,.368))+time50*1.29;
   float wave50=sin(phase50)+.33*sin(phase50*1.77+root.y*1.73+position.z*4.);
   float flex50=smoothstep(0.,1.22,length(position));
   float ripple50=.17*sin(dot(position,vec3(9.,13.,19.))+time50*3.6+phase50);
   vec3 breeze50=vec3(wave50+ripple50,.33*wave50+.7*ripple50,.56*wave50);
   transformed+=.021*flex50*(breeze50*mat3(instanceMatrix))/max(.48,length(instanceMatrix[0].xyz));`);
 }
 shadow.onBeforeCompile=wind;shadow.customProgramCacheKey=()=>'woods-depth-50';
 mat.customProgramCacheKey=()=>'woods-50';
 mat.onBeforeCompile=sh=>{
  wind(sh);
  sh.uniforms.sun50=sunVec;sh.uniforms.dark50=night;
  sh.vertexShader='attribute vec3 leafLocus; varying vec3 bud50;\n'+sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nbud50=leafLocus;');
  sh.fragmentShader='uniform vec3 sun50;uniform float dark50;varying vec3 bud50;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   if(bud50.z>.5){
    vec2 p50=vec2(abs(bud50.x),bud50.y);
    float near50=1.-smoothstep(1.75,10.,length(vViewPosition));
    float mid50=1.-smoothstep(.006,.044,p50.x);
    float vein50=1.-smoothstep(.005,.084,abs(fract(p50.y*8.-p50.x*1.6+.38*p50.y*p50.y)-.5));
    float d50=.024*sin(66.*p50.x+16.*p50.y)*sin(79.*p50.y-46.*p50.x);
    diffuseColor.rgb*=1.-.082*p50.x*p50.x+near50*(d50+.14*vein50*(1.-p50.x)+.34*mid50);
   }else if(bud50.z<-.5){
    diffuseColor.rgb*=.98+.095*bud50.x+.195*smoothstep(.855,1.,bud50.y);
   }
  `).replace('#include <opaque_fragment>',`
   vec3 lightDir50=normalize(mat3(viewMatrix)*sun50);
   vec3 viewDir50=normalize(vViewPosition);
   float back50=pow(max(0.,dot(lightDir50,-viewDir50)),3.);
   float film50=clamp(-dot(lightDir50,normal),0.,1.);
   vec3 wax50=normalize(lightDir50+viewDir50);
   float spec50=pow(max(0.,dot(wax50,normal)),24.);
   float green50=smoothstep(.0,.058,diffuseColor.g-diffuseColor.b);
   vec3 filter50=mix(vec3(.92,.77,1.02),vec3(.95,1.,.58),green50);
   outgoingLight+=(1.-.983*dark50)*(diffuseColor.rgb*filter50*(.13+film50*(.36+.72*back50)+.12*back50)
               +.026*spec50*green50*smoothstep(.0,.19,diffuseColor.g));
   #include <opaque_fragment>`);
 };
 for(let id=0;id<12;id++){
  library.push([]);
  for(let lvl=0;lvl<6;lvl++){
   const geo=sprig50(id,lvl);library[id].push(geo);
   const mesh=new T.InstancedMesh(geo,mat,counts[id]);
   // Attribute storage is reserved once. Only the visible prefix is updated.
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.setColorAt(0,C(0xffffff));mesh.instanceColor.setUsage(T.DynamicDrawUsage);
   mesh.frustumCulled=false;mesh.customDepthMaterial=shadow;
   mesh.receiveShadow=true;mesh.castShadow=lvl>0;
   mesh.visible=false;mesh.count=0;mesh.name='ramet-'+id+'-'+lvl;
   mesh.onBeforeRender=()=>{mesh.count=mesh.userData.faceCount};
   mesh.onAfterRender=()=>{mesh.count=mesh.userData.totalCount};
   batches.push(mesh);bouquets33.add(mesh)
  }
 }
 const clip=new T.Frustum(),vp=new T.Matrix4(),last=V(1e5,0,0),forward=V(),rel=V(),point=V();
 const prev=new T.Matrix4();let prevQ=0,prevDir=V(0,0,0);
 const update=()=>{
  if(!bouquets33.visible||compatibility.active)return;
  cam.updateMatrixWorld();cam.getWorldDirection(forward);
  const scale=(quality===2?1:quality===1?.72:.45)*(relax?.82:1)*sat(.505/Math.tan(cam.fov*PI/360),.68,1.65);
  const cp=cam.position,fly=cp.y>65;
  if(prevQ===scale&&last.distanceToSquared(cp)<.017&&forward.dot(prevDir)>.99989&&prev.equals(cam.projectionMatrix))return;
  prevDir.copy(forward);last.copy(cp);prevQ=scale;prev.copy(cam.projectionMatrix);
  clip.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  for(const b of batches)b.count=0;
  const dist=fly?495:[172,211,274][quality],s2=scale*scale,cast=fly?146:46;
  // Pack off-screen casters after visible shoots. Their geometry contributes
  // to the shadow map, then the colour pass consumes only the front prefix.
  const tails=grove50.tails||(grove50.tails=new Uint32Array(batches.length));tails.fill(0);

  let visible=0;
  for(const t of canopies50){
   const sphere=t.bounds,D=cp.distanceToSquared(sphere.center),r=sphere.radius;
   if(D>(dist+r)**2||D>(cast+r)**2&&!clip.intersectsSphere(sphere))continue;
   visible++;
   const pack=t.pack;
   for(let i=0;i<pack.length;i+=26){
    point.fromArray(pack,i+19);
    const dd=point.distanceToSquared(cp);
    let onScreen=true;
    for(let k=0;k<6;k++)if(clip.planes[k].distanceToPoint(point)<-pack[i+22]-.71){onScreen=false;break}
    if(!onScreen&&dd>cast*cast)continue;
    const dist2=dd/(s2*pack[i+24]);
    const lvl=onScreen?dist2<3.8?5:dist2<17?4:dist2<67?3:dist2<359?2:dist2<2160?1:0:dd<131?2:1;
    const ix=pack[i+23]*6+lvl,b=batches[ix];
    const M=b.instanceMatrix.array,C=b.instanceColor.array;
    const n=onScreen?b.count++:b.instanceMatrix.count-(++tails[ix]);
    for(let j=0;j<16;j++)M[n*16+j]=pack[i+j];
    C[n*3]=pack[i+16];C[n*3+1]=pack[i+17];C[n*3+2]=pack[i+18]
   }
  }
  stats.rendered=visible;
  for(let ix=0;ix<batches.length;ix++){
   const b=batches[ix],tail=tails[ix];
   b.userData.faceCount=b.count;
   if(tail){
    const cap=b.instanceMatrix.count;
    b.instanceMatrix.array.copyWithin(b.count*16,(cap-tail)*16);
    b.instanceColor.array.copyWithin(b.count*3,(cap-tail)*3);
    b.count+=tail
   }
   b.userData.totalCount=b.count;
   b.visible=b.count>0;
   if(b.visible)for(const a of [b.instanceMatrix,b.instanceColor]){
    a.clearUpdateRanges?.();a.addUpdateRange?.(0,b.count*a.itemSize);a.needsUpdate=true
   }
  }
 };
 animated.push(update)
}

const levelH=3.86,rail=0x77a6b3;
function building(x,y,s,w,d,n,skin=0xfffaf0,style='school',label='',rearGallery=true,clinicRear=false){
 let half=w*.5,high=n*levelH,front=s-d/2,back=s+d/2;
 const hall=style==='hall',dorm=style==='dorm',accent=dorm?0xbb7b62:style==='science'?0x75959a:0xd5ad86;
 zones.push([x,s,w,d,style]);
 solid(x,y+high/2,s,w,high,d,skin,M.wall);ao(x,y,s,w+12,d+16);
 for(let a of [-1,1]){
 let b=s+a*(d/2+.06),bays=Math.round(w/3.6),dx=w/bays;
 for(let k=0;k<n;k++){
 let z=y+k*levelH;
 if(clinicRear&&a>0){
  // 后坡一侧的浅黄色墙面、开间窗和蓝灰檐口。正面保留原有的外廊。
  box(x,z+levelH*.5,back+.006,w,levelH,.043,0xffebb0,M.wall);
  box(x,z+.076,back+.057,w+.037,.132,.169,0xf2e7ce,M.rough);
  for(let j=0;j<bays;j++){
   const X=x-half+(j+.5)*dx;
   opening(X,z+2.18,back+.058,dx*.678,1.823,0x90a4a6,false,1,false);
   if(!k&&n===2)for(let w=-7;w<=7;w++)box(X+w*.139,z+2.18,back+.182,.013,1.765,.023,0x67695d,M.metal);
  }
  if(k===n-1){
   box(x,y+high-.195,back+.095,w+.268,.655,.266,0x566a82,M.metal);
   box(x,y+high+.224,back+1.101,w+1.944,.762,.146,0x4f6780,M.metal);
   box(x,y+high+.625,back+1.081,w+1.988,.058,.25,0x778da1,M.rough)
  }
  continue
 }
 box(x,z+.23,b,w+.31,.28,.52,cream);
 box(x,z+.45,b,w+.3,.1,.25,accent);
 box(x,z+2.12,b,w-.58,1.96,.15,0xb2cbd3,M.glass);
 for(let i=0;i<=bays;i++){
 let u=x-half+i*dx;box(u,z+1.93,b+a*.12,.53,3.79,.48,skin,M.wall);
 if(i===bays)continue;
 box(u+dx/2,z+2.1,b+a*.109,.089,2.06,.099,white,M.metal);
 if(i%3===1)box(u+dx-.41,z+2.07,b+a*.1,.29,2.18,.2,accent);
 }
 box(x,z+2.61,b+a*.12,w,.074,.1,white,M.metal);
 box(x,z+1.11,b+a*.09,w+.22,.115,.43,0xd8d4c9);
 if((hall||dorm)&&(a<0||rearGallery)){
 box(x,z+3.71,b+a*.78,w+1,.25,1.98,white);
 if(k>0){
 for(let H of [.13,.85,1])box(x,z+H,b+a*1.61,w,.073,.089,rail,M.metal);
 for(let i=0;i<w;i+=.39)box(x-half+i,z+.5,b+a*1.61,.038,.93,.038,rail,M.metal)
 }
 for(let i=0;i<=bays;i+=2)box(x-half+i*dx,z+1.9,b+a*1.53,.39,3.8,.4,white,M.wall)
 }
 }
 if((hall||dorm)&&(a<0||rearGallery))block(x,y+high*.5,b+a*.85,w,high,1.75);
 let u=x+half*a;
 for(let k=0;k<n;k++){
 box(u,y+k*levelH+.2,s,.48,.3,d+1,cream);
 for(let j of [-1,1]){
 box(u+a*.029,y+k*levelH+2.2,s+j*d*.27,.12,1.92,1.96,0x98acb5,M.glass);
 box(u+a*.11,y+k*levelH+2.2,s+j*d*.27,.14,1.98,.075,white)
 }}
 box(u+a*.09,y+high/2,s,.23,high,1.7,accent,M.wall);
 box(u+a*.23,y+high/2,s+.44,.32,high,.21,white);
 tube(u+a*.24,y+high*.5,front+.52,.092,high,0xe3ded2);
 }
 box(x,y+high+.05,s,w+1.9,.32,d+2.17,0xfdf7ef);box(x,y+high+.31,s,w+1,.21,d+1.7,accent);
 box(x,y+high+.49,s,w+1.3,.19,d+1.96,0x766964);
 if(style==='pitched'){
 let pitch=dorm?.25:.185;
 for(let a of [-1,1])box(x,y+high+.57+d*.13*pitch,s+a*d*.27,w+1.29,.18,d*.595,tile,M.wall,0,-a*pitch);
 box(x,y+high+.61+d*.41*pitch,s,w+1.51,.2,.26,0x914232)
 }
 if(label){
 let f=front-(hall||dorm?1.95:.4);
 box(x,y+3.73,f-1.13,9.1,.38,3.21,cream);box(x,y+3.96,f-1.13,9.38,.11,3.3,tile);
 for(let X of [x-3.87,x+3.87])solid(X,y+1.77,f-2.31,.43,3.54,.48,0xfdf3e8,M.wall);
 box(x,y+1.57,f,5.74,3.11,.56,0x5f6c73,M.glass);
 for(let i=-2;i<=2;i++)box(x+i*1.37,y+1.57,f-.34,.1,3.1,.11,0xc9c4ae,M.metal);
 sign(x,y+3.64,f-2.765,5.12,.82,label,'#484c4b','#ffedc2',0,true)
 }
}
function chalk(x,y,s,ry){
 box(x,y+1.8,s,.16,1.97,5.68,0x846148,M.wood);
 panel(x-.088,y+1.8,s,5.44,1.81,(g,w,h)=>{
 g.fillStyle='#234c44';g.fillRect(0,0,w,h);
 for(let i=0;i<2100;i++){g.fillStyle='rgba(248,246,219,.027)';g.fillRect(rnd()*w,rnd()*h,rand(7,130),rand(1,7))}
 type(g,'数 学   /   三角函数',w*.19,87,44,'#ffffed');
 type(g,'sin²α + cos²α = 1',w*.24,226,55,'#e4ecd9','serif',400);
 type(g,'sin 2α = 2 sin α cos α',w*.25,355,53,'#cad7cd','serif',400);
 g.strokeStyle='#faf6ddbd';g.lineWidth=3;g.beginPath();g.moveTo(w*.54,h*.55);g.lineTo(w*.96,h*.55);g.moveTo(w*.745,90);g.lineTo(w*.745,h*.88);g.stroke();
 g.strokeStyle='#f1d499';g.beginPath();for(let i=-300;i<301;i++)g.lineTo(w*.745+i,h*.55-100*Math.sin(i/66));g.stroke();
 type(g,'y = sin x',w*.88,108,44,'#f8e0b8','serif',400);grain(g,w,h,27)
 },ry,false,1536,512);
 box(x-.16,y+.813,s,.22,.059,5.51,0x996843,M.wood);box(x-.2,y+.876,s-.74,.119,.088,.24,0x4e5866,M.detail)
}
function desk(x,y,s,i){
 block(x-.14,y+.46,s,.82,.92,.634);
 box(x,y+.781,s,.54,.057,.71,0xd89d5d,M.wood);
 box(x,y+.65,s,.49,.184,.655,0xc58c4d,M.wood);
 box(x-.25,y+.641,s,.018,.129,.592,0x7f533c,M.detail);
 for(let k of [-1,1]){
 box(x,y+.353,s+k*.259,.043,.706,.048,0x596971,M.detail);
 box(x,y+.033,s+k*.259,.48,.043,.063,0x53646a,M.detail);
 box(x-.53,y+.464,s+k*.201,.038,.88,.032,0x50606a,M.detail);
 box(x-.292,y+.221,s+k*.201,.04,.442,.036,0x50606a,M.detail)
 }
 box(x-.408,y+.462,s,.39,.052,.45,0xd89a50,M.wood);box(x-.53,y+.837,s,.057,.212,.47,0xc98c4b,M.wood);
 if(i%4!==1){
 let z=s+rand(-.12,.12),a=rand(-.32,.32);
 box(x,y+.83,z,.293,.03,.22,0xfff5df,M.detail,a);
 if(i%3){box(x,y+.85,z,.296,.01,.225,pick([0x70899e,0x9fb698,0xf6d994,0xb17a5a]),M.detail,a);box(x-.04,y+.859,z,.07,.01,.1,0xfff6e8,M.detail,a)}
 }
 ao(x-.11,y,s,1.6,1.17)
}
function classroom(cx,y,s,number){
 let start=cx-5,end=cx+5,f=s-3.69,b=s+4.5;
 solid(end,y+1.91,s+.405,.18,3.82,8.19,cream,M.wall);
 if(number%2===1)solid(start,y+1.91,s+.405,.19,3.82,8.19,cream,M.wall);
 for(let k of [-1,1]){box(cx+4.856*k,y+.44,s+.405,.09,.88,8.15,0xa0bcb4,M.wall)}
 solid(cx,y+.56,b,10,1.12,.18,white,M.wall);solid(cx,y+3.51,b,10,.71,.18,white);
 block(cx,y+1.94,b,10,3.83,.2);
 for(let j=0;j<=6;j++){
 let x=start+.26+j*1.58;
 box(x,y+2.13,b,.104,2.18,.19,0x44706d,M.metal);
 if(j%2===0)box(x,y+1.94,b,.45,3.85,.38,white,M.wall);
 if(j===6)continue;
 let pane=new T.Mesh(new T.PlaneGeometry(1.53,2.1),new T.MeshPhongMaterial({color:0xaed3e9,opacity:.103,transparent:true,side:T.DoubleSide,depthWrite:false}));
 pane.position.set(x+.79,y+2.1,-b);scene.add(pane);roomItems.push(pane)
 }
 box(cx,y+2.68,b,10,.086,.18,0x437470,M.metal);
 bar(start+.16,y+3.28,b-.44,end-.16,y+3.28,b-.44,.026,0x746454);
 for(let i=0;i<4;i++){
 let a=[-4.12,-1.13,.86,4.12][i];
 let geo=new T.PlaneGeometry(1.22,2.39,22,10),arr=geo.getAttribute('position');
 for(let j=0;j<arr.count;j++)arr.setZ(j,.1*Math.sin(arr.getX(j)*29)+.06*arr.getY(j));
 geo.computeVertexNormals();let curtain=moving(geo,new T.MeshLambertMaterial({color:0x87b5bf,side:T.DoubleSide,emissive:0x131b1c}),cx+a,y+2.1,b-.51,(o,t)=>{
 o.rotation.x=.043*Math.sin(t*1.2+i);o.position.z=-(b-.51)+.051*Math.sin(t+i)
 });curtain.castShadow=true;roomItems.push(curtain)
 }
 // 前窗及两处通向外廊的门
 for(let a of [-4.71,4.71])solid(cx+a,y+1.44,f,.54,2.88,.2,white,M.wall);
 solid(cx,y+.55,f,6,1.1,.2,0xbcd2c7,M.wall);solid(cx,y+3.34,f,10,1.03,.2,cream);
 block(cx,y+1.97,f,6,1.7,.2);
 for(let j=-3;j<=3;j++){box(cx+j,y+1.9,f,.089,2.1,.22,0x42686e)}
 box(cx,y+2.41,f,6,.08,.218,0x496567);
 for(let k of [-1,1]){
 box(cx+k*4.33,y+1.38,f+.68,.094,2.76,1.34,0x875c38,M.wood);
 block(cx+k*4.33,y+1.38,f+.68,.11,2.76,1.34);
 box(cx+k*4.33,y+2.14,f+.68,.11,.71,.94,0x729b9b,M.glass);
 tube(cx+k*4.33,y+1.2,f+1.22,.092,.055,0xcbaf6d);
 }
 sign(cx+3.68,y+3.23,f-.112,1.65,.53,'高三（'+number+'）班','#265562','#fff2d9',0,true);
 chalk(end-.21,y,s,-PI/2);
 solid(end-1.08,y+.5,s,.68,1,1.77,0xb87643,M.wood);
 box(end-1.08,y+1.04,s,.81,.09,1.94,0x9c6129,M.wood);
 sign(start+.207,y+2.37,s,4.57,.87,'距离高考还有  32  天','#8f2a1c','#fff7dc',PI/2,true);
 sign(end-.16,y+3.28,s,4.47,.48,'好好学习天天向上',null,'#a33225',-PI/2,false,true);
 for(let i=0;i<5;i++)for(let j=0;j<6;j++)desk(cx-2.46+i*1.18,y,s+[-2.74,-1.91,-.88,1.14,2.39,3.15][j],i*6+j);
 for(let a of [-2.42,2.42]){
 for(let k of [-1,1]){
 box(cx+a,y+3.58,s+2.45*k,1.71,.078,.22,0xe9e1cb);
 box(cx+a,y+3.533,s+2.45*k,1.57,.028,.17,white,M.lit)}
 tube(cx+a,y+3.48,s,.048,.53,black);tube(cx+a,y+3.23,s,.166,.151,0x5d645e);
 for(let j=0;j<3;j++)roomItems.push(moving(new T.BoxGeometry(.88,.044,.145),new T.MeshStandardMaterial({color:0x8d8d80}),cx+a,y+3.23,s,(o,t)=>{
 let k=t*2.5+j*TAU/3;o.position.x=cx+a+.47*Math.cos(k);o.position.z=-s-.47*Math.sin(k);o.rotation.y=k
 }))
 }
 if(!lights.length){let light=new T.PointLight(0xffe2b1,0,8,1.5);light.position.set(cx,y+3.32,-s);scene.add(light);light.userData.pow=13;lights.push(light)}
 action(end-1.8,y+1.52,s,'读讲台上的留言',()=>memory('黑板一角','值日生，今天先别擦黑板。','最后一题明天再讲。记得把窗户关好，靠窗那摞卷子又要被风吹跑了。'),2.5);
 action(cx-2.8,y+1,s+2.95,'翻开课本',()=>memory('书页之间','借我一支笔。','那支蓝色的笔还夹在最后一页。旁边有人写了一行小字，放学后，老地方见。'),2)
}
function staffHome(){
 let y=plazaY,s=77.5;
 zones.push([25,s,20,12,'staff']);ao(25,y,76,34,18);
 for(let k=0;k<=2;k++){
 let v=y+k*levelH;
 let w=k===2?21:20;
 box(25,v-.119,76.04,w,.238,12.1,0xede8dc,M.inside);
 if(k>0){block(25,v-.119,76.04,w,.238,12.1);box(25,v-.253,76.04,w,.031,12.1,0xe2dacf,M.roof)}
 floor(25,76.04,20,12.1,v,'室内');
 if(k===2)break;
 for(let x of [15.25,20,25,30,34.78])solid(x,v+1.9,70.27,.37,3.8,.37,white,M.wall);
 if(k===1){
 block(25,v+.5,70.19,20,1,.1);box(25,v+1,70.19,20,.078,.1,rail,M.metal);
 for(let i=0;i<57;i++)box(15.15+.35*i,v+.48,70.19,.036,.95,.1,rail);
 block(34.9,v+.5,71.59,.13,1.05,2.84);box(34.9,v+1,71.59,.12,.08,2.84,rail)
 }
 for(let i=0;i<2;i++)staffFace(20+10*i,v,s,k===0&&i===0)
 }
 building(25,y+2*levelH,77,20,10,2,0xffe4a5,'school','',false,true);
 building(38.42,y,77,6.8,10,4,0xffe09f,'hall','',false,true);
 for(let i=0;i<6;i++)box(15+i*5.09,y+7.75,69.8,.47,15.5,.67,0x985d46,M.wall);
 box(28.27,y+15.26,69.92,27.14,.86,.76,0x874938,M.wall);
 // 外廊西端收口。首层同前坪直接连通。
 const top=y+levelH;
 box(15.06,top+1,71.57,.087,.1,2.8,rail,M.metal);
 block(15.06,top+.5,71.57,.1,1.12,2.8);
 for(let j=0;j<=8;j++)box(15.06,top+.5,70.18+j*.348,.049,1,.047,rail,M.metal);
}

// 独立建筑局部坐标转校园坐标，碰撞盒与模型一起旋转
function place(dx,ds,rot,build){
 const shrubBegin33=shrubs33.length,flowersBegin33=flowers33.length;
 const rootCount32=littoral32.length,firstPlant50=canopies50.length;
 flush();
 let A=objects.length,B=colliders.length,D=zones.length,F=floors.length,U=interact.length,O=scene.children.length;
 build();let end=scene.children.length;flush();
 transformCanopies50(firstPlant50,dx,ds,rot);
 transformShrubs33(shrubBegin33,dx,ds,rot);
 transformFlowers33(flowersBegin33,dx,ds,rot);
 let c=Math.cos(rot),b=Math.sin(rot),X=(x,s)=>dx+x*c-s*b,S=(x,s)=>ds+s*c+x*b;
 for(let i=rootCount32;i<littoral32.length;i++){
  const [x,s,h]=littoral32[i];littoral32[i]=[X(x,s),S(x,s),h]
 }
 for(let i=O;i<end;i++){let p=scene.children[i].position;p.set(X(p.x,-p.z),p.y,-S(p.x,-p.z))}
 for(let m of objects.slice(A)){m.geometry.rotateY(rot);m.geometry.translate(dx,0,-ds);m.geometry.computeBoundingSphere()}
 // Keep exact oriented footprints under nested campus transforms.
 function align(a,idx){
   const [x,s,ca,ba,u,v]=a[idx]||[(a[0]+a[1])/2,(a[2]+a[3])/2,1,0,(a[1]-a[0])/2,(a[3]-a[2])/2];
   const X0=X(x,s),S0=S(x,s),cx=c*ca-b*ba,sx=b*ca+c*ba;
   const w=u*Math.abs(cx)+v*Math.abs(sx),d=v*Math.abs(cx)+u*Math.abs(sx);
   if(a[idx]||sx||cx<0)a[idx]=[X0,S0,cx,sx,u,v];
   a.splice(0,4,X0-w,X0+w,S0-d,S0+d)
 }
 for(let a of colliders.slice(B))align(a,6);
 for(let a of zones.slice(D)){let [x,s]=a;a[0]=X(x,s);a[1]=S(x,s);a[5]=(a[5]||0)+rot}
 for(let o of interact.slice(U)){let {x,s}=o;o.x=X(x,s);o.s=S(x,s)}
 for(let v of floors.slice(F)){
   align(v,6);
   if(typeof v[4]==='function'){let f=v[4];v[4]=(x,s)=>f((x-dx)*c+(s-ds)*b,(s-ds)*c-(x-dx)*b)}
 }
}
// 窗户和墙上的小构件只参与可见网格。朝正 s 的后窗，窗框和窗台一并翻向室外。
// 普通教学楼外窗。木模抹灰收边、铝槽、内嵌密封条和玻璃按进深分层。
// 整行窗在局部空间共用断面和材质，楼翼旋转时随主体一起合批。
const schoolJoinery=(()=>{
 const cache=new Map();
 let alloy,streaks;
 function extrusion(w,h,panes,cut,arch){
  const id=[w.toFixed(4),h.toFixed(4),panes,cut,arch].join('/');
  if(cache.has(id))return cache.get(id);
  const pos=[],uv=[],idx=[],shade=[];
  // 断面由玻璃边缘向外展开。头尾的十字搭接采用错层构造。
  function sweep(vert,c,start,end,path){
   for(let i=1;i<path.length;i++){
    const [u,z]=path[i-1],[U,Z,t]=path[i];
    const a=pos.length/3;
    for(const [r,q,l] of [[u,z,start],[U,Z,start],[U,Z,end],[u,z,end]]){
     if(vert)pos.push(c+r,l,q);else pos.push(l,c+r,q);
     uv.push((c+r)*3.5,l*3.5);shade.push(t)
    }
    if(vert)idx.push(a,a+1,a+2,a,a+2,a+3);else idx.push(a,a+2,a+1,a,a+3,a+2)
   }
  }
  function rail(vert,c,a,b,R,D,border){
   const base=border?-.142:.069;
   sweep(vert,c,a,b,[[-R-.012,base],[-R-.012,.086,.245],[-R,.091,.093],[-R,D-.009,.63],
    [-R+.006,D,1.14],[R-.006,D,.977],[R,D-.009,1.06],[R,.091,.68],[R+.012,.086,.11],[R+.012,base,.23]]);
  }
  const dx=(w-.033)/panes;
  for(let i=0;i<=panes;i++){
   const outside=i===0||i===panes;
   rail(true,(i-panes/2)*dx,-h/2+.008,h/2-.028,outside?.036:.025,outside?.149:(i%2?.122:.139),outside)
  }
  rail(false,h*cut,-w/2+.025,w/2-.025,.03,.159,false);
  rail(false,-h/2+.048,-w/2-.036,w/2+.036,.029,.151,false);
  rail(false,h/2-.012,-w/2-.046,w/2+.046,.038,.164,!arch);
  // 内下轨略低，便于排水。雨水流过窗扇轨口留下暗线。
  sweep(false,-h/2,-w/2+.035,w/2-.035,[[.073,.094],[.082,.104,.19],[.082,.133,.516]]);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(idx);g.computeVertexNormals();g.patina=shade;
  cache.set(id,g);return g
 }
 function frame(x,y,s,w,h,dir,panes,cut,arch=false){
  if(!alloy)alloy=setMat(std({roughness:.412,metalness:.376}),{nocast:true,reach:115});
  const g=extrusion(w,h,panes,cut,arch);
  const f=Math.cos(x*5.69+s*2.15+y*.746);
  add(g,x,y,s,1,1,1,f>.62?0xe0dcd1:f<-.65?0xcacbc4:0xd6d7ce,alloy,dir>0?PI:0);
 }
 function patina(){
  // 雨水只在滴水沿与泄水缝下聚集。四组错开的污痕在墙粉颗粒上柔和淡出。
  let state=701103;
  const rn=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296;
  const map=texture(768,512,(g,w,h)=>{
   let pic=g.getImageData(0,0,w,h),a=pic.data;
   const fields=[];
   for(let i=0;i<4;i++){
    const core=Float32Array.from({length:w},(_,i)=>.75+.25*rn());
    const ages=Float32Array.from({length:w},(_,i)=>rn()*.095);
    for(let k=0;k<99;k++){
     const b=k%3?rn():rn()>.5?.1:.9;
     const mid=(b*.97+.015)*w,rad=.7+rn()**4*17,amp=.034+rn()*.142;
     for(let l=Math.max(0,Math.floor(mid-rad*2));l<Math.min(w,mid+2*rad);l++){
      const d=(mid-l)/rad;ages[l]+=amp*Math.exp(-1.4*d*d)
     }
    }
    fields.push({core,ages})
   }
   for(let Y=0;Y<h;Y++){
    const band=Math.floor(Y/128),v=(Y%128)/127,{core,ages}=fields[band];
    for(let X=0;X<w;X++){
     const i=(Y*w+X)*4,u=X/w;
     const r=rn(),t=ages[Math.max(0,Math.min(w-1,Math.round(X+v*(3*Math.sin(v*9+X*.008)+1.3*r))))];
     const face=Math.min(1,Math.min(u,1-u)*26);
     const under=.25*Math.exp(-v*8),k=.47+.75*t+.22*Math.sin(X*.032);
     const weather=under+t*Math.max(0,1-v/k)**1.24*core[X];
     a[i]=54+r*16;a[i+1]=43+r*19;a[i+2]=29+r*23;
     a[i+3]=Math.min(134,255*weather*face*Math.min(1,(1-v)*5)*(.77+.45*r))
    }
   }
   g.putImageData(pic,0,0)
  });
  const tex=setMat(basic({map,transparent:true,depthWrite:false,fog:false}),{nocast:true,reach:63});
  const variants=[];
  for(let i=0;i<4;i++){
   const g=new T.PlaneGeometry();
   const a=g.attributes.uv;
   for(let j=0;j<a.count;j++)a.setY(j,(i+.063+.874*a.getY(j))*.25);
   variants.push(g)
  }
  return {tex,variants}
 }
 function stain(x,top,s,w,h,dir=-1,rotation=null){
  if(!streaks)streaks=patina();
  const tone=Math.sin(13*x+11.03*top+.458*s),i=Math.abs(Math.floor(117*tone))%4;
  const tint=new T.Color().setScalar(.58-.39*tone);
  add(streaks.variants[i],x,top-.5*h,s,w,h,1,tint,streaks.tex,rotation??(dir>0?PI:0))
 }
 function detail(x,y,s,w,h,dir,panes){
  const L=y-h*.5,k=Math.sin(4.32*x+s*.892+y*7.13);
  // 下滑窗轨道与拉手。平行导槽在低角度下可辨认。
  if(w>2&&h>1.55){
   let px=x+((w-.033)/panes)*(Math.ceil(panes/2)-panes/2),py=L+h*.344;
   box(px,py,s+.15*dir,.033,.137,.033,0x555750,M.detail);
   box(px+.016,py+.018,s+.177*dir,.042,.023,.038,0x828482,M.detail);
   for(const sign of [-1,1])box(x+sign*(w*.5-.185),L+.05,s+dir*.157,.066,.012,.016,0x615f5b,M.detail)
  }
  if(k>-.25&&w>2.15){
   const gap=(w-.033)/panes,m= (k>.52?1:-1);
   const u=x+m*(w*.5-gap*.5-.017);
   box(u,L+.116,s+.086*dir,gap-.076,.029,.029,0xc8cbca,M.detail)
  }
 }
 function apron(x,y,s,w,h,dir,width){
  const a=y-h*.5;
  const warm=.5+.5*Math.sin(4.4*x+1.34*y+.519*s);
  const edge=warm>.41?0xcac4b7:0xc3b8a7;
  box(x,a-.024,s+.038*dir,width,.096,.381,edge,M.marble,0,-dir*.055);
  box(x,a-.041,s+.233*dir,width+.009,.073,.024,0xada799,M.rough);
  box(x,a-.079,s+.194*dir,width-.012,.019,.043,0x716b63,M.detail)
 }
 return {frame,detail,apron,stain}
})();
function opening(x,y,s,w,h,shade=0xb8cbd1,arch=false,face=-1,vent=true){
 const paneCount=w>3.32?4:w<1.97?2:3;
 const u=(w-.033)/paneCount;
 box(x,y,s,w,h,.13,shade,M.glass);
 schoolJoinery.frame(x,y,s,w,h,face,paneCount,.17,arch);
 schoolJoinery.detail(x,y,s,w,h,face,paneCount);
 schoolJoinery.apron(x,y,s,w,h,face,w+.173);
 const k=Math.sin(x*9.21+y*11.327+s*1.37);
 if(vent&&!arch&&h>1.65&&k>.53){
  const pos=k>.89?paneCount-1:Math.floor(k*4.96)%paneCount;
  wingLight(x+u*(pos-.5*(paneCount-1)),y,s,u,h,face)
 }

 if(arch){
  let top=y+h/2;
  add(new T.CircleGeometry(w/2,22,0,PI),x,top,s-.06,1,.69,1,shade,M.glass);
  add(new T.RingGeometry(w/2,w/2+.099,22,1,0,PI),x,top,s-.084,1,.69,1,white);
  for(let k of [-1,1])box(x+w*.161*k,top+.16*w,s-.096,.049,w*.32,.083,white)
 }
}
// 仅部分上悬窗开启。斜面绕顶部铰链向外旋转，玻璃下缘露出通风口。
function wingLight(x,y,s,span,h,dir){
 const a=.345,l=h*.317-.044,w=span-.076;
 if(w<.27||l<.22)return;
 const top=y+.5*h-.048,b=top-l*Math.cos(a),e=s+dir*.137,z=e+dir*l*Math.sin(a);
 add(quad,x,top-l/2,s+dir*.082,w+.03,l,1,0x273438,M.metal,dir>0?PI:0);
 box(x,(b+top)*.5,(e+z)*.5,w,l,.034,0x9badb2,M.glass,0,dir*a);
 box(x,b,z,w+.053,.049,.061,0xced1cd,M.metal);
 for(let i of [-1,1])box(x+i*w*.5,(b+top)*.5,(e+z)*.5,.038,l,.057,0xc6cac9,M.metal,0,dir*a)
}
// 山墙的窗洞比正面窄，采用双扇推拉窗。
function endLight(x,y,s,w,h,dir){
 const f=x+dir*.051;
 for(const m of [-1,1])box(f,y,s+m*w*.5,.097,h+.028,.062,0xd4d1c7,M.metal);
 for(const j of [.181,.5])box(f,y+h*j,s,.088,.054,w+.088,0xd5d5d0,M.metal);
 box(x+dir*.028,y-h*.5-.018,s,.261,.099,w+.196,0xd9cfbd,M.base,0,0,-dir*.051)
}
// 下水管弯头、卡环和出水口，全部贴墙，留出人行净空。
function drainLine(x,y,s,h,dir,reach=.272){
 const head=y+h-.354,out=s+.212*dir;
 tube(x,y+h*.5,s,.066,h-.62,0xb4b3a8,M.rail,.066,8);
 for(let u=.71;u<h-.3;u+=levelH){
  add(rod,x,y+u,s,.082,.081,.082,0x7d7a70,M.metal);
  box(x,y+u,s-dir*reach*.5,.071,.066,reach,0x817a6f,M.metal)
 }
 bar(x,head,s,x,y+h-.039,s-dir*reach,.068,0xbdbbb2,M.rail);
 bar(x,y+.346,s,x,y+.174,out,.066,0x828379,M.rail);
 tube(x,y+.142,out,.073,.09,0x76756a,M.rail)
}
// 外机正面的百叶、圆形冷凝器护网共用图集。支架及冷凝管为独立几何。
let condenserMesh;
function condenser(x,y,s,dir){
 if(!condenserMesh){
  const map=texture(384,256,(g,w,h)=>{
   const grad=g.createLinearGradient(0,0,0,h);
   grad.addColorStop(0,'#ece9dd');grad.addColorStop(.06,'#d3d2c4');grad.addColorStop(.89,'#bebab0');grad.addColorStop(1,'#8a8980');
   g.fillStyle=grad;g.fillRect(0,0,w,h);
   g.fillStyle='#97988c';g.fillRect(265,8,3,238);
   g.fillStyle='#6a8887';g.fillRect(286,42,72,19);
   g.fillStyle='#dde4df';g.fillRect(286,65,72,16);
   for(let i=0;i<6;i++){g.fillStyle='#79786f';g.fillRect(289,163+i*8,65,4);g.fillStyle='#d8d7ce';g.fillRect(289,162+i*8,65,2)}
   g.translate(132,126);
   const loop=(r,c,v)=>{g.strokeStyle=c;g.lineWidth=v;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke()};
   g.fillStyle='#383f3e';g.beginPath();g.arc(0,0,106,0,Math.PI*2);g.fill();
   for(let i=0;i<3;i++){g.rotate(2*Math.PI/3);g.fillStyle='#626563';g.beginPath();g.ellipse(51,-7,49,22,.25,0,Math.PI*2);g.fill()}
   for(let i=21;i<108;i+=7)loop(i,'#adaea7',2.5);
   for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.fillStyle='#bec1b6';g.fillRect(16,-1.2,90,2.4)}
   loop(12,'#bdbeb8',15);loop(107,'#878978',6);loop(111,'#dfddcc',3)
  });
  condenserMesh=setMat(std({map,roughness:.59}),{reach:72,nocast:true})
 }
 const p=s+dir*.239;
 box(x,y,p,.92,.607,.407,0xc6c6ba,M.base);
 add(quad,x,y,p+.212*dir,.909,.599,1,0xffffff,condenserMesh,dir>0?PI:0);
 for(let k of [-1,1]){
  const q=x+.319*k;
  box(q,y-.341,p,.054,.065,.543,0x746f66,M.metal);
  bar(q,y-.624,s,q,y-.367,p+dir*.128,.025,0x7a746a,M.metal)
 }
 bar(x+.451,y,p,x+.646,y-.156,p,.031,0xcec7b8,M.rail);
 bar(x+.646,y-.156,p,x+.724,y-.539,s-dir*.155,.033,0xc9c5b4,M.rail)
}
function facade(x,y,s,w,d,n,c,N,arch=false,pitch=0){
 let h=levelH*n,f=s-d/2;
 zones.push([x,s,w,d,'facade']);ao(x,y,s,w+14,d+14);
 const arcade=(x===-8.1&&s===105)||(x===-1.63&&s===97.9);
 const meal=x===-70&&s===55.6;
 if(meal){
  // 朝水池的山墙，中间退进一跨形成进门平台。
  solid(x-1.13,y+h/2,s,w-2.26,h,d,c,M.wall);
  for(let k of [-1,1]){
   solid(-48.13,y+h/2,s+5.25*k,2.26,h,4.5,c,M.wall);
   box(-48.13,y+.39,s+5.31*k,2.57,.78,4.61,0x766e60,M.rough)
  }
  solid(-48.13,y+h*.5+1.73,s,2.26,h-3.46,6,c,M.wall);
  box(x-1.13,y+.39,s,w-2.06,.78,d+.23,0x776e60,M.rough);
 }else if(arcade){
  solid(x,y+h/2+1.82,s,w,h-3.64,d,c,M.wall);
  for(const [l,r] of [[x-w/2,-3.82],[3.82,x+w/2]]){
   solid((l+r)/2,y+1.82,s,r-l,3.64,d,c,M.wall);
   box((l+r)/2,y+.36,s,r-l+.03,.72,d+.09,0x7a6962,M.rough)
  }
 }else{
  solid(x,y+h/2,s,w,h,d,c,M.wall);
  box(x,y+.39,s,w+.3,.78,d+.23,0x776e60,M.rough)
 }
 for(let j=0;j<n;j++){
 let Y=y+j*levelH;
 box(x,Y+3.72,s,w+.39,.22,d+.33,pitch||0xe6d19c,M.wall);
 for(let i=0;i<N;i++){
 let u=x-w/2+w*(i+.5)/N;
 if(arcade&&!j&&Math.abs(u)<5.5)continue;
 const front=()=>{
  opening(u,Y+(arch?1.76:2.04),f-.064,w/N*.823,arch?1.66:2.19,j===n-1?0x96bcca:0xbacad1,arch);
 const sill=Y+(arch?.853:.868);
 schoolJoinery.stain(u,sill,f-.014,w/N*.823+.196,.52+.247*Math.sin(u*14.8+j*.673));
 };
 // 2号食堂原立面退去正面的三排重复窗，侧面、后门和其它楼体保留原分格。
 if(x===-67&&s===100)clearLanding35(front);else front()
 }
 if((!arcade||j)&&!(x===-8.1&&s===105)&&!(x===0&&s===0&&n===6)){
 // 每跨后窗独立分扇。延续原来窗间墙的位置，避免一层楼只分到一副窗帘。
 for(let i=0;i<N;i++){
  const sp=w/N,xx=x-w/2+(i+.5)*sp,dw=sp*.77+.061;
  opening(xx,Y+2.02,s+d/2+.044,dw,1.91,0x9eafb8,false,1);
  schoolJoinery.stain(xx,Y+.993,s+d/2+.013,dw+.078,.47+.162*Math.sin(xx+j*31.2),1)
 }
 for(let j=1;j<N;j++)box(x-w/2+j*w/N,Y+2.02,s+d/2+.138,w/N*.23,2.1,.22,c,M.wall);
 }
 for(let k of [-1,1])for(let l of [-1,1]){
 if(meal&&k===1)continue;
 let q=x+w/2*k;
 if(!(x===-32&&k>0))endLight(q+.087*k,Y+2.11,s+d*.254*l,2.1,1.79,k);
 box(q,Y+2.11,s+d*.254*l,.17,1.79,2.1,0x9aabb6,M.glass);box(q+k*.11,Y+2.11,s+d*.254*l,.078,1.84,.08,white)
 }
 }
 for(let k of [-1,1]){
  drainLine(x+k*(w/2-.23),y,f-.227,h,-1);
  box(x+k*w/2,y+h/2,f+.76,.34,h,1.75,c,M.wall);
  box(x-(meal?.78:0),y+h-.059,s+k*(d*.5+.361),w+.715-(meal?1.56:0),.09,.112,0x726962,M.cornice)
 }
 if(!meal&&w>23)for(let k of [-1,1])drainLine(x+k*(w/2-.274),y,s+d*.5+.244,h,1);
 box(x-(meal?.78:0),y+h+.17,s,w+.75-(meal?1.56:0),.41,d+.87,0x80685b,M.rough);
 box(x-(meal?.78:0),y+h+.44,s,w+.91-(meal?1.56:0),.18,d+1.05,pitch||0x995943,M.metal)
}
function mainBlock(){
 const y=2*rise,skin=0xffe5af,brick=0xa4684c;
 // 黄楼门厅与两翼的压顶收边，窗间柱处保留原来的浅色水泥线。
 facade(-8.1,y,105,76,13.7,5,skin,19,false,0xf8edcc);
 innerYellow(y);
 // 主楼左右两翼的旧式冷凝机、雨水管和挑檐压条。
 for(let p of [-34.1,-18.1,13.9,25.9]){
  drainLine(p,y,97.114,levelH*5,-1,1.058);
  for(let j of (p<0?[1,3]:[2,3]))condenser(p+.79,y+3.647+levelH*j,97.353,-1)
 }
 for(const [l,r] of [[-46.1,-10.03],[6.95,29.9]]){
  box((l+r)*.5,y+19.056,97.419,r-l,.084,.299,0x806657,M.cornice);
  for(let t=1;t<=4;t++)box((l+r)*.5,y+3.87*t-.124,97.406,r-l,.052,.357,0xbaa281,M.rough)
 }
 for(let a of [-27.35,19]){
 let w=a>0?22.3:38.5;
 box(a,y+19.4,97.86,w,.74,.79,0x96543a,M.wall);
 for(let i=1;i<=4;i++)box(a,y+3.87*i,97.67,w+.3,.16,.96,0xf4edc8);
 }
 facade(-1.63,y,97.9,17.15,10.8,7,0xf6e5b9,4,false,0xe7c894);
 for(let j=0;j<7;j++){
 let v=y+levelH*j;
 let x=-9.89;
 for(let i=0;i<4;i++){
 let w=i===3?5.65:3.56;
 if(!j&&i>0){x+=w;continue}
 box(x+w*.5,v+2,92.13,w-.1,3.75,.54,0xffe99f,M.wall);
 opening(x+w*.5,v+2.25,91.803,w-.58,2.36,j===1||j===0?0x687f84:0xb2c6c8,false,-1,j>=2);
 schoolJoinery.stain(x+w*.5,v+1.002,91.849,w-.394,.58+.24*Math.sin(x+j*7));
 if(j<2)for(let k=1;k<11;k++)box(x+w*k/11,v+2.23,91.651,.024,2.35,.038,steel,M.detail);
 x+=w
 }
 }
 for(let u of [-9.99,-6.4,-2.84,.72,6.51]){
 const cut=Math.abs(u)<3.85?3.82:0;
 box(u,y+13.76+cut*.5,91.75,.58,27.55-cut,.88,brick,M.wall);
 box(u+.258,y+13.69+cut*.5,91.284,.084,27.26-cut,.076,0xf5d4a8)
 }
 box(-1.7,y+27.31,97.59,17.55,.99,12.85,brick,M.wall);
 // 屋面外翻的压顶和滴水槽。排水立管靠两端结构柱走，不经过门洞。
 box(-1.7,y+27.861,97.524,17.732,.116,12.971,0xcebcac,M.marble);
 box(-1.7,y+26.883,91.148,17.56,.076,.118,0x704e40,M.rough);
 for(const [x,hand] of [[-10.388,1],[6.97,-1]]){
  const pipe=91.738;
  bar(x,y+.312,pipe,x,y+26.707,pipe,.073,0xccb7a1,M.rail);
  bar(x,y+26.68,pipe,x+hand*.296,y+26.834,pipe,.073,0xc2b3a1,M.rail);
  bar(x,y+.312,pipe,x,y+.165,pipe-.142,.075,0x8f8273,M.rail);
  for(let j=0;j<7;j++){
   const u=y+j*levelH+.655;
   box(x+.089*hand,u,pipe,.188,.073,.068,0x8e8477,M.metal);
   tube(x,u,pipe,.085,.081,0xaaa195,M.metal)
  }
 }
 for(let j=1;j<7;j++){
  const Y=y+j*levelH;
  for(const [x,w] of [[-8.11,2.971],[-4.55,2.971],[-.99,2.971],[3.615,5.06]]){
   // 门厅山墙铝窗顶端有压条，抹灰在泄水槽外侧留下不齐的雨痕。
   box(x,Y+3.511,91.804,w+.153,.103,.231,0xe3cda7,M.marble);
   box(x,Y+3.458,91.727,w+.071,.029,.102,0x806e5e,M.detail);
   const a=Math.sin(x*7.43+j*13.74),u=x+(a<0?-1:1)*(w/2-.13);
   schoolJoinery.stain(u,Y+.969,91.846,.264+Math.abs(a)*.209,.287+.43*Math.abs(a),-1);
  }
 }
 for(let p of [-27.35,19]){
  const w=p>0?22.3:38.5;
  box(p,y+19.82,97.856,w+.083,.111,.963,0xdbd3bd,M.marble);
  for(let i=0;i<Math.floor(w/4);i++){
   const u=p-w/2+2.08+i*4;
   schoolJoinery.stain(u,y+19.776,97.455,3.93,.255+.29*(.51+.47*Math.cos(u*3.63)),-1);
  }
 }
 for(let k of [-1,1]){
  solid(k*4.24,y+1.92,91.68,.68,3.84,.85,brick,M.wall);
  plaque(k*4.24,y+1.99,91.235,.48,3.1,k<0?'海阔凭鱼跃':'天高任鸟飞','#4f291b','#bd7d40');
  box(k*3.7,y+.48,101.76,.18,.96,20.1,0x796e61,M.rough);
  for(let z=93;z<112;z+=4.5){
   box(k*3.73,y+1.81,z,.21,3.62,.35,0xeeeadf,M.wall);
   box(k*3.69,y+1.96,z+1.98,.18,1.3,2.3,0x476459,M.rail);
   box(k*3.68,y+1.96,z+1.98,.22,1.09,2.14,0xebe8dd,M.wall)
  }
 }
 for(let z=93;z<112;z+=3.5){
  box(0,y+3.58,z,7.6,.2,.35,0xe8e5db,M.wall);
  box(0,y+3.45,z,1.64,.06,.19,0xfff5da,M.lit)
 }
 ao(0,y+.05,104.88,8.51,14.44);
 box(0,y+3.95,90.65,10,.48,3.8,0x98604a,M.wall);
 // 门廊的镀锌压边、遮雨板分缝和嵌入式灯框。
 box(0,y+4.189,90.642,10.098,.081,3.904,0xc7b9ab,M.rough);
 box(0,y+3.748,88.727,10.039,.052,.142,0x7b4e37,M.metal);
 // 凸出门楣的上沿、冲压滴水边和每段板材的轻微雨迹。
 box(0,y+4.102,88.703,10.117,.062,.153,0xc8ac91,M.metal);
 box(0,y+4.048,88.697,10.074,.039,.094,0x77503f,M.detail);
 for(let k=-4;k<4;k++)schoolJoinery.stain((k+.5)*1.165,y+4.026,88.741,1.147,.14+.117*Math.abs(Math.sin(k*71+3.25)),-1);
 for(let k of [-1,1]){
  const u=k*4.248;
  box(u,y+.421,91.666,.788,.064,.951,0xc7ad9d,M.marble);
  box(u,y+3.584,91.648,.776,.209,.963,0xb88362,M.wall);
  box(u,y+3.468,91.651,.744,.03,.94,0x754b3e,M.rough)
 }
 for(let j=-4;j<=4;j++){
  box(j*1.165,y+3.939,88.742,.018,.343,.021,0x754537,M.detail);
  box(j*1.165,y+3.701,90.023,.019,.037,2.538,0x6e4f3e,M.detail)
 }
 for(let k of [-1,1]){
  const x=k*2.316;
  box(x,y+3.684,90.095,1.136,.082,.304,0x545653,M.metal);
  box(x,y+3.622,90.095,1.028,.049,.202,0xe6e4da,M.lit);
  box(k*4.238,y+.194,91.658,.768,.389,.944,0x785b50,M.rough)
 }
 box(0,y+.018,101.67,7.54,.037,20.1,0xc2bdb4,M.slate);
 for(let x of [-2,1.2])for(let s of [96.3,99.3]){
 tube(x,y+30.41,s,.064,5.67,steel);bar(x,y+27.7,s,-.3,y+33.18,97.8,.05,steel);
 box(x,y+31.87,s,.32,2,.19,0xe1ded2,M.metal)
 }
 for(let x of [-31,-20,17,25])box(x,y+20.08,104,7.7,.13,9.04,0x294351,M.metal,0,-.16);
 facade(-67,y,100,29,20,3,0xf7f7ee,5,true,0xd9d8cf);
 // 二食堂浅蓝屋面与一食堂分属两级台地。
 diningSign36(y);
 for(let z of [89.81,110.19]){
  const frame=()=>{
   box(-67,y+1.63,z,5.334,3.221,.421,0x50686c,M.glass);
   for(let i=-3;i<=3;i++)box(-67+i*.874,y+1.59,z+(z<100?-.24:.24),.064,3.154,.084,0xd1d2cb,M.metal);
   box(-67,y+3.458,z,6.16,.235,2.014,0xabafac,M.cornice)
  };
  if(z<100)clearLanding35(frame);else frame()
 }
 clearLanding35(()=>{for(let x=-81.7;x< -51;x+=5.8)box(x,y+6,89.83,.69,12.1,.87,0xffffff,M.wall)});
 for(let k of [-1,1])box(-67,y+12.51,100+k*5.35,30.45,.19,11.43,0x84aacc,M.metal,0,-k*.085);
}
// 共用陶盆的车坯截面。盆底收足，盆肩有束腰，圆唇内回到土面。
function clayVessel48(x,y,s,r,h,clay){
 const section=[[.649,0],[.711,.007],[.719,.054],[.701,.071],[.724,.083],
  [.811,.336],[.923,.806],[.921,.842],[.945,.868],[.958,.874],
  [.967,.908],[.989,.919],[1,.945],[.998,.982],[.978,1],[.904,1],[.879,.978],[.867,.91]];
 const g=clayVessel48.profile??=new T.LatheGeometry(section.map(([u,v])=>new T.Vector2(u,v)),56);
 add(g,x,y,s,r,h,r,clay,M.marble);
 tube(x,y+.914*h,s,.877*r,.023*h,0x3a3025,M.rough,.876*r,48);
 tube(x,y+.866*h,s,.956*r,.014*h,0x96523d,M.marble,.956*r,48)
}
// 绕茎抽出的长叶带中脊，两边向下折，叶尖向外弯垂。
function rosette48(x,y,s,w,h,phase){
 for(let j=0;j<27;j++){
  const a=j*2.39996+phase,k=(j+.55)/27,A=Math.sin(a),B=Math.cos(a);
  const g=new T.PlaneGeometry(1,1,2,7),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   const t=1-Math.floor(i/3)/7,d=i%3-1,u=t*(.11+.85*k)*(.93+.14*Math.sin(2*a));
   const width=(.012+.078*Math.sin(Math.PI*t)**.76)*(1-.64*t);
   const Y=t*(1.04+.126*Math.cos(a))-.87*k*t*t-.39*Math.abs(d)*width;
   p.setXYZ(i,A*u+B*width*d,Y,B*u-A*width*d)
  }
  const idx=Array.from(g.index.array);
  // 双面的法向独立计算，避免反向面互相抵消。
  g.computeVertexNormals();
  const back=g.clone();back.setIndex(idx.slice().reverse());back.computeVertexNormals();
  const col=[0x73953d,0x88a34a,0x567335,0x446938,0x48642e][Math.floor(4.99*k)];
  add(g,x,y,s,w,h,w,col,M.detail);
  add(back,x,y,s,w,h,w,col,M.detail)
 }
}
function libraryHall(){
 const y=rise*2;
 place(54.3,105,0,()=>libraryShell(y));
 for(let j=0;j<5;j++){let h=.16*(j+1);
 box(54.2,y+h/2,94.9+.4*j,18.2,h,.415,0xbba495,M.marble);floor(54.2,94.9+.4*j,18.2,.41,y+h)}
 box(54.2,y+.4,97.45,18.2,.8,1.53,0xbda895,M.paver);floor(54.2,97.45,18.2,1.54,y+.8);
 // 独立玻璃扇的接合处藏在竖框内，保持原有洞口尺寸。
 for(let i=0;i<14;i++){
  const u=45.25+17.9*(i+.5)/14;
  box(u,y+2.48,97.83,17.9/14,3.34,.24,0x697374,M.glass)
 }
 // 既有图书馆玻璃入口上的通长亮窗、金属踢板和竖向拉手。
 for(let k=0;k<=14;k++){
  const X=45.261+k*1.277;
  box(X,y+2.462,97.662,k%2===0?.077:.048,3.27,.113,0x9e9f9a,M.metal);
  if(k%2===1&&k>=3&&k<=11)for(let side of [-1,1]){
   const px=X+side*.117;
   tube(px,y+1.953,97.592,.021,.574,0xb6aaa1,M.metal);
   for(let t of [-1,1])box(px,y+1.953+t*.253,97.637,.038,.036,.124,0x86867b,M.detail)
  }
 }
 for(const h of [.904,3.318,4.091])box(54.2,y+h,97.681,17.95,h<1?.167:.078,.086,0x9d9c96,M.metal);
 // 玻璃门内外两条磨砂防撞线，在各门扇两边断开。门顶闭门器与拉手相对。
 for(let k=0;k<14;k++){
  const X=45.261+(k+.5)*1.277;
  for(let t of [0,1])box(X,y+2.131+t*.094,97.698,1.166,t?.017:.059,.011,0xc8cfc8,M.metal);
  if(k>=2&&k<=11){
   const hand=k%2?1:-1;
   box(X+hand*.368,y+3.194,97.619,.391,.107,.149,0x8f918b,M.detail);
   box(X+hand*.209,y+3.252,97.541,.372,.031,.036,0xb9b5a6,M.detail,hand*.159);
   box(X+hand*.551,y+.887,97.615,.12,.176,.107,0x726e61,M.metal)
  }
 }
 for(let j=0;j<5;j++){
  // 压在踏面前缘的两道防滑条与拼石缝，避免叠面。
  const z=94.9+.4*j,Y=y+.16*(j+1);
  box(54.2,Y-.012,z-.207,18.189,.038,.034,0xc4bcab,M.marble);
  for(let f of [0,.039])box(54.2,Y+.003,z-.135+f,18.182,.007,.013,0x6f6b63,M.detail);
  for(let p=-5;p<=5;p++)box(54.2+p*1.56,Y-.088,z-.21,.008,.135,.01,0x746c61,M.detail)
 }

 for(let x of [45.7,49.4,52.32,56.1,59,62.66])solid(x,y+2.41,96.97,.38,4.82,.5,0x90887a,M.wall);
 box(54.2,y+4.53,96.95,19,.96,2.67,0xbda58e,M.marble);
 sign(54.2,y+4.59,95.585,5,.81,'图　书　馆',null,'#ffce61',0,true,true);
 // 图书馆入口门头采用分块包边和内凹灯带，板缝在立柱处对齐。
 box(54.2,y+5.031,96.962,19.104,.074,2.841,0xc4b9aa,M.marble);
 box(54.2,y+4.976,95.597,19.059,.059,.088,0x988978,M.metal);
 box(54.2,y+4.103,95.602,19.065,.071,.105,0x655f54,M.rough);
 for(const [a,b] of [[44.7,45.7],[45.7,49.4],[49.4,52.32],[52.32,56.1],[56.1,59],[59,62.66],[62.66,63.7]]){
  const m=(a+b)/2;
  if(Math.abs(a-54.2)>2.5)box(a,y+4.517,95.607,.016,.781,.027,0x897b6b,M.detail);
  schoolJoinery.stain(m,y+4.884,95.606,b-a-.017,.326+.19*Math.abs(Math.sin(a*1.18)),-1);
  if(b-a<2)continue;
  box(m,y+4.039,96.83,1.271,.069,.238,0x615c55,M.metal);
  box(m,y+3.997,96.83,1.161,.039,.176,0xe9e7d8,M.marble);
 }
 for(const x of [45.7,49.4,52.32,56.1,59,62.66]){
  box(x,y+1.027,96.97,.427,.452,.566,0x706f6a,M.rough);
  box(x,y+1.278,96.97,.431,.054,.57,0x979894,M.marble);
  box(x,y+3.924,96.97,.458,.212,.581,0x8a8378,M.rough)
 }
 for(let k of [-1,1]){
 // 入口柱间留出盆沿的间隙。两侧盆栽分枝、重心、冠幅及新梢高度各异。
 const left=k<0,x=left?46.89:61.48,S=left?97.183:97.117,q=left?1:.881,H=left?.876:.762;
 const soil=y+.8+H;
 clayVessel48(x,y+.8,S,.689*q,H,left?0xb2694d:0x945240);
 if(!left)rosette48(x+.055,soil-.058,S-.055,.75,1.31,1.35);
 ao(x,y+.802,S,1.97*q,1.96*q);
 const leaf=left?0x618246:0x4c6b38;
 gardenClump32(x,soil-.067,S,left?1.32:.851,left?.64:.337,.927,leaf);
 tuft(x+.087,soil+.32,S,left?.688:.358,leaf,13);
 const F=left?[[-.29,.34,-.09,.73,.58],[.218,.527,.036,.71,.83],[.48,.284,-.26,.52,.394]]:
               [[-.282,.101,-.081,.481,.28],[.22,.086,.061,.504,.256]];
 for(const [u,r,v,w,h] of F){
  branch(x,soil-.084,S,x+u,soil+r+.064,S+v,.025);
  gardenClump32(x+u,soil+r,S+v,w,h,w*.91,left?0x769048:0x82a34c)
 }
 // 保留原有花枝的取样次序，花簇沿枝梢自然分散。
 for(let i=0;i<23;i++){
  const [u,r,v,w,h]=F[i%F.length],D=rand(-.442,.442),L=rand(.451,.961),V=rand(-.481,.02);
  if(!left&&i%3===1)continue;
  const X=x+u+D*w,Y=soil+r+h*(.29+L-.57*D*D),Z=S+v+(V-.15)*w;
  branch(x+u,soil+r,S+v,X,Y,Z,.009);
  const c=i%4?0xc43747:0xf3847b;
  add(sphere,X,Y,Z,.047,.037,.048,c,M.detail);
  if(i%3===1)add(sphere,X+.039,Y-.021,Z-.032,.034,.026,.039,0xdf5245,M.detail)
 }
 }
 action(54.3,y+1.9,95.43,'看借书卡',()=>memory('还书日期','六月七日之前。','最后一次借的书里，还夹着一张晚自习传过来的纸条。'))
}
// 六片连续曲面托住筒瓦，远看也保留飞檐的弧线。
function eave(x,y,s,a,b){
 const g=new T.PlaneGeometry(1,1,10,6),attr=g.attributes.position;
 for(let j=0;j<attr.count;j++){
 const t=attr.getX(j)+.5,v=attr.getY(j)+.5,q=mix(Math.sin(a),Math.sin(b),t),z=mix(Math.cos(a),Math.cos(b),t);
 attr.setXYZ(j,q*3.22*v,5.31-2.04*Math.pow(v,.64)+v**4*(t-.5)**2*2.2,-z*3.22*v);
 }
 g.computeVertexNormals();
 add(g,x,y,s,1,1,1,0xa74118,M.eave);
 const angle=(a+b)*.5;
 const beam=(t,h,w,d,z,col,mat=M.wood)=>box(x+1.772*Math.sin(angle)+t*Math.cos(angle),y+h,s-1.772*Math.cos(angle)+t*Math.sin(angle),w,d,z,col,mat,angle);
 beam(0,3.14,2.18,.22,.26,0x204d5c,M.base);
 beam(0,2.956,2.2,.088,.26,0xf8ce81);
 beam(0,3.269,2.26,.082,.33,0xefba74);
 for(let k of [-1,1]){
 beam(k*.91,2.77,.21,.45,.19,0x2d7392,M.base);
 beam(k*.789,2.91,.24,.12,.18,0xebcf88,M.base);
 beam(k*.96,3.418,.48,.235,.47,0x8d4220);
 }
 for(let k=0;k<7;k++){
 const u=(k-3)*.234;
 beam(u,2.73,.235,.026,.043,0xfff1c9,M.detail);
 beam(u-.104,2.817,.027,.199,.043,0xfff1c9,M.detail);
 beam(u+.034,2.82,.146,.028,.043,0xfff1c9,M.detail)
 }
}
function architecture(){
 let y=rise;
 // 门左圆窗楼、一侧低层房屋及车棚旁教学区
 facade(-32,0,9,30,13,6,0xecd9b5,7,true,0xaf8368);
 // 临街山墙的铝合金窗框与窗台
 for(let j=0;j<6;j++)for(let side of [-1,1]){
 let y=levelH*j+2.11,z=9+side*13*.254;
 for(let h of [-.92,.32,.92])box(-16.875,y+h,z,.086,.071,2.24,0xe2decf,M.metal);
 for(let l of [-1.05,-.53,0,.53,1.05])box(-16.873,y,z+l,.075,1.85,.061,0xfff7ee,M.metal);
 box(-16.887,y-.99,z,.25,.103,2.29,0xfff4e1,M.wall)
 }
 for(let i=1;i<=3;i++){
 let h=i*levelH+1.87;
 box(-25.53,h,2.31,4.3,3.6,.4,0xffe6ae,M.wall);
 add(new T.CircleGeometry(.887,24),-25.53,h,2.064,1,1,1,0x738284,M.glass);
 add(new T.TorusGeometry(.904,.078,5,24),-25.53,h,2.04,1,1,1,0x916e4e,M.metal)
 }
 facade(-70,y,55.6,46,15,3,0xf3ddac,11,false,0x967156);
 box(-70.81,y+12.06,55.6,44.61,.31,16.8,0xa5b1b5,M.metal);
 for(let j=0;j<12;j++)box(-92.7+j*4.1,y+5.85,47.74,.39,11.83,.62,0x977158,M.wall);
 sign(-70,y+3.68,47.33,5.75,1.02,'1 食堂','#852e24','#fff5d3',0,true);
 for(let j=0;j<4;j++)box(-74+j*2.64,y+1.48,47.7,2.45,2.97,.53,0x4b5f68,M.glass);
 buildDiningLink();
 refectoryPorch(y);
 facade(-100,y,55,14,14,3,0xecdfc3,4,false,0xeceada);

 mainBlock();
 // 保留后续景观使用的原有随机序列。
 for(let i=0;i<2*7*(13+4)*7;i++)rnd();
 towerTop();
}
// 白顶乒乓球馆位于主楼背后。将外檐也纳入体量校验，保留黄楼后通道。
function whiteRoof(){
 const y=courtY,w=27.9,d=15.6,h=7.52;
 const slate=0x6c787a,trim=0xe2ddd1;
 badminton.build(()=>{
  zones.push([0,0,26.82,13.52,'court']);courtGallery(y);
  hallFromLanding(y);
  // 浅坡白色金属屋面，主桁架压条及两道檐沟。
  for(const k of [-1,1]){
   const span=k<0?10.722:7.8,z=k*span*.5,fall=k<0?.094:0;
   box(0,y+h-.247-fall,z,w,.245,span+.015,0xdde2df,M.metal,0,-k*.064);
   box(0,y+h-.515-2*fall,k*(span-.04),w+.06,.316,.134,slate,M.metal);
   box(0,y+h-.746-2*fall,k*(span-.42),w,.16,.78,trim,M.wall);
   for(let j=-3;j<=3;j++){
    const x=j*4.47;
    box(x,y+h-.103-fall,z,.11,.073,span+.023,0x697374,M.metal,0,-k*.064);
    box(x,y+3.48,k*6.9,.255,6.98,.3,trim,M.rough);
    if(j%3===0){
     tube(x+.19,y+3.47,k*7.055,.063,6.91,0x9b9c94);
     bar(x+.19,y+6.84,k*7.055,x+.19,y+6.99,k*7.74,.066,0x9b9c94,M.metal)
    }
    if(j===3)continue;
    for(let i=1;i<=4;i++)box(x+i*.894,y+h-.123-fall,z,.03,.034,span-.058,0xb2bdbc,M.rail,0,-k*.064);
    const a=x+2.235;
    box(a,y+5.27,k*6.762,3.942,1.898,.14,0x526064,M.rough);
    box(a,y+5.27,k*6.85,3.761,1.746,.038,0x88a8af,M.glass);
    for(let l=-2;l<=2;l++)box(a+l*.95,y+5.27,k*6.887,.055,1.81,.066,trim,M.rail);
    box(a,y+5.54,k*6.9,3.84,.052,.062,trim,M.rail);
    box(a,y+4.32,k*6.94,3.995,.099,.35,0xc8c5b9,M.rough);
    if(k<0)continue;
    box(a,y+1.76,k*6.793,3.42,1.7,.12,0x677778,M.glass);
    for(let i=-2;i<=2;i++)box(a+i*.85,y+1.77,6.886,.048,1.753,.067,trim,M.rail)
   }
   for(let j=-2;j<=2;j++){
    box(k*13.45,y+4.78,j*2.39,.14,1.534,1.94,0x676e69,M.rough);
    for(let i=0;i<8;i++)box(k*13.56,y+4.144+i*.175,j*2.39,.12,.111,1.84,0xaab2aa,M.metal)
   }
  }
  box(0,y+h+.128,0,w,.081,.244,0xafbab8,M.metal);
 });
 // 黄楼和场馆之间的石板通道，两端均接入已有铺地。
 Gate.build(()=>{
  box(12.11,2*rise+.013,114.74,30,.048,4.349,0xb6afa1,M.paver);
  box(12.11,2*rise+.04,112.92,30,.011,.2,0x515959,M.rough);
  for(let a=-2.68;a<27;a+=.26)box(a,2*rise+.05,112.92,.066,.014,.212,0x757d79,M.rail)
 })
}
// 一食堂右侧二层出口沿山墙向上，与二食堂前人行面平接。
// 一食堂洗碗区短边。接原外梯第 4 至第 8 级，保留外梯原有的每一级标高。
// 最上四级转直角，靠低处的一边逐级收短。首次通行与回程使用同一个剖面。
const dishSteps35=(()=>{
 const {left:L,flights,run}=diningLink;
 const base=4,turn=4,n=27,d=.297;
 const a=flights[0]+(base-1)*run,b=a+(turn+1)*run;
 const x0=L-(n+turn)*d,elbow=L-turn*d;
 const y=diningLinkHeight(a+.5*run),dh=(y-rise)/n;
 function height(x,s){
  if(x<elbow)return rise+dh*Math.min(n,1+Math.floor((x-x0)/d));
  const k=Math.min(turn,Math.floor((s-a)/run),1+Math.floor((x-elbow)/d));
  return diningLinkHeight(a+(.5+k)*run)
 }
 return {a,b,base,turn,n,d,x0,elbow,y,dh,height}
})();

function buildWashSteps35(){
 const {left:L,run}=diningLink;
 const {a,b,base,turn,n,d,x0,elbow,y,dh}=dishSteps35;
 const s0=a+.5*run,s1=b-.5*run,w=b-a,z=(a+b)/2,steel=0xb0b6b5;
 const tint=i=>C(0xc7bcac).multiplyScalar(1-.059*Math.sin(i*2.37)**2);
 function tread(x,l,r,h,i){
  const m=(l+r)/2,width=r-l,thick=Math.min(h-rise+.012,.232);
  box(x+d/2,h-thick*.5,m,d,thick,width,tint(i),M.steps);
  box(x+.033,h-.013,m,.075,.024,width-.025,0xece2c7,M.rough);
  for(const off of [.095,.118])box(x+off,h+.001,m,.009,.003,width-.042,0x948476,M.mark);
  if(i===0||i===n-1)box(x+.049,h+.002,m,.063,.004,width-.18,0xe7b34a,M.mark)
 }
 for(let i=0;i<n;i++){
  const x=x0+i*d,h=rise+dh*(i+1),H=h-rise-.232;
  if(H>0){
   box(x+d/2,rise+H/2-.014,z,d,H+.028,w-.073,0xa9967a,M.stone);
   block(x+d/2,rise+H/2,z,d,H,w-.073)
  }
  tread(x,a,b,h,i)
 }
 // 侧向踏面与原梯段的踏面按同一条折线相接，不在斜面上叠放水平平台。
 const H=y-rise-.232;
 box((L+elbow)/2,rise+H/2-.014,z,L-elbow,H+.028,w-.073,0xa9967a,M.stone);
 block((L+elbow)/2,rise+H/2,z,L-elbow,H,w-.073);
 for(let i=0;i<=turn;i++){
  const l=a+i*run,h=diningLinkHeight(l+.5*run);
  const x=elbow+Math.max(0,i-1)*d;
  if(i){
   const mid=y-.232+(h-y)/2;
   box((x+L)/2,mid,l+run/2,L-x,h-y,run,0xa9967a,M.stone);
   if(i<turn)box(x+d/2,mid,(l+run+b)/2,d,h-y,b-l-run,0xa9967a,M.stone)
  }
  box((x+L)/2,h-.116,l+run/2,L-x,.232,run,tint(i+base-1),M.steps);
  if(i){
   box((x+L)/2,h-.013,l+.033,L-x,.024,.075,0xece2c7,M.rough);
   for(const off of [.095,.118])box((x+L)/2,h+.001,l+off,L-x,.003,.009,0x948476,M.mark)
  }
  if(i>0&&i<turn)tread(x,l+run,b,h,n+i)
 }
 for(const s of [s0,s1]){
  stairRail([a,b,rise,y,treadCuts(n,x0,d),elbow],x=>[x,s],0,1.02,steel);
  // 与老梯的立柱共用底座，避免两根栏杆重叠闪烁。
  const x=elbow-d*.5,X=L+.088,Y=diningLinkHeight(s);
  for(const t of [.305,.633,1])bar(x,y+1.02*t,s,X,Y+1.02*t,s,t===1?.042:.021,steel,M.rail);
  block((x+X)/2,(y+Y+1.02)/2,s,X-x+.084,Y-y+1.113,.084)
 }
}

function buildDiningLink(){
 const {left:L,right:R,start,edge,flights,n,run}=diningLink;
 const w=R-L,x=(R+L)*.5,lo=rise+levelH,hi=2*rise,dh=(hi-lo)/(2*n);
 const stone=0xc7bcac,steel=0xb0b6b5;
 function landing(a,b,h){
  const t=(a+b)*.5,d=b-a;
  box(x,(rise+h-.15)*.5,t,w-.073,h-rise-.15,d,0xa9967a,M.stone);
  box(x,h-.075,t,w,.15,d,stone,M.paver)
 }
 landing(start,flights[0],lo);
 landing(flights[0]+n*run,flights[1],lo+n*dh);
 landing(flights[1]+n*run,edge,hi);
 for(let m=0;m<2;m++){
  const a=flights[m],h0=lo+m*n*dh;
  for(let i=0;i<n;i++){
   const z=a+(i+.5)*run,h=h0+dh*(i+1);
   box(x,(h+rise-.232)*.5,z,w-.073,h-rise-.232,run,0xa9967a,M.stone);
   box(x,h-.116,z,w,.232,run,C(stone).multiplyScalar(1-.059*Math.sin(i*2.37)**2),M.steps);
   box(x,h-.013,z-run*.5+.033,w-.088,.024,.075,0xece2c7,M.rough);
   for(let j=0;j<2;j++)box(x,h+.001,z-run*.5+.095+j*.023,w-.21,.003,.009,0x948476,M.mark);
   if(!i||i===n-1)box(x,h+.002,z-run*.5+.049,w-.22,.004,.063,0xe7b34a,M.mark)
  }
 }
 // 边梁与原有金属扶手在平台转角留出通行净宽。
 const cuts=flights.flatMap(z=>treadCuts(n,z,run));
 const {base,turn}=dishSteps35;
 // 朝洗碗区侧只在连接处开口，其余各段立柱都落在原踏步中心。
 const outside=L+.088,inside=R-.088;
 const railPart=(u,i,j)=>stairRail([L,R,lo+i*dh,lo+j*dh,cuts.slice(i,j),cuts[j-1]+run],
  z=>[u,z],0,1.02,steel,true,i?[]:[[u,start,lo],[u,flights[0]-.17,lo]],j===cuts.length?[[u,edge+.02,hi]]:[]);
 railPart(outside,0,base);
 railPart(outside,base+turn-1,cuts.length);
 railPart(inside,0,cuts.length);
 railing(-45.405,62.894,lo,-45.405,start,lo,1,steel,1.01);
 railing(-45.405,start,lo,R-.088,start,lo,1,steel,1.02);
 // 踏步的实体侧壁阻止从一食堂底层侧面穿入。
 block(x,(rise+lo)*.5-.064,(start+edge)*.5,w-.07,lo-rise-.18,edge-start);
 box(x,hi-.05,(edge+82)*.5,w,.121,82-edge,stone,M.paver);
 for(let j=0;j<5;j++)box(x,hi+.013,edge+.49+j*1.27,w-.05,.006,.013,0x938473,M.mark)
}

// 一食堂朝水池的山墙。局部横轴沿门面，进深向楼内，两组梯段共用二层标高。
function refectoryPorch(y){
 const saved=seed;seed=201115;
 M.greenGable=setMat(std({side:T.DoubleSide}),{reach:230});
 place(-47,55.6,PI/2,()=>{
  const yellow=0xffe8b0,brown=0x6c4336,metal=0x979b99,grey=0xb3a995,h=levelH;
  // 平台下的退进门厅，左、中、右三段玻璃门。
  box(0,y+1.78,.822,6.08,3.57,.198,0x3b413e,M.wall);
  for(const X of [-4.68,-1.51,0,1.51,4.68]){
   const S=Math.abs(X)>3?-.157:.552;
   box(X,y+1.37,S,1.44,2.689,.136,0x444f52,M.glass);
   for(let a of [-1,0,1])box(X+a*.704,y+1.381,S-.091,.05,2.771,.051,0xbac0b6,M.metal);
   for(let b of [.14,2.08,2.69])box(X,y+b,S-.097,1.491,.051,.058,0xacaea2,M.metal);
   if(Math.abs(X)<3)for(const a of [-1,1])tube(X+.096*a,y+1.064,S-.159,.023,.56,0xc1beb1,M.metal)
  }
  block(0,y+1.69,.792,6.03,3.38,.16);
  solid(0,y+7.67,.824,15.41,7.75,2.44,yellow,M.wall);
  box(0,y+h-.147,-.756,15.39,.293,1.828,0xe0c699,M.wall);
  block(0,y+h-.147,-.756,15.39,.293,1.828);floor(0,-.756,15.39,1.828,y+h);
  for(let j=-2;j<=2;j++)box(2.102*j,y+3.511,-.84,1.306,.047,.176,0xfff6dd,M.lit);
  for(const u of [-7.41,-3.079,3.079,7.41]){
   box(u,y+6.57,-.536,.441,5.61,.338,brown,M.wall);
   if(Math.abs(u)>6)box(u,y+10.46,-.536,.441,2.23,.338,brown,M.wall);
   tube(u,y+6.004,-.782,.082,.074,0xf3eee0,M.metal,.082,9);
  }
  for(let u=-6;u<=6;u+=1.51)box(u,y+7.652,-.436,.057,7.723,.124,0xe6be81,M.wall);
  box(0,y+6.56,-.437,15.129,.07,.088,0xc7ac76,M.wall);
  box(0,y+9.356,-.771,17.44,.32,1.817,0x72503b,M.wall);
  box(0,y+9.172,-.79,17.22,.054,1.708,0xc3ac8b,M.rough);
  box(0,y+9.502,-1.673,17.457,.061,.119,0xa18e7a,M.metal);
  box(0,y+9.218,-1.681,17.451,.076,.083,0x614638,M.metal);
  for(let j=-5;j<=5;j++)box(1.512*j,y+9.34,-1.687,.021,.257,.025,0x4a382e,M.detail);
  for(let j=-2;j<=2;j++){
   const X=1.51*j,S=Math.abs(j)==2?-.157:.552,U=Math.abs(j)==2?Math.sign(j)*4.68:X;
   box(U,y+.147,S-.099,1.416,.179,.042,0x8e8e87,M.metal);
   for(let k of [-1,1]){
    box(U+k*.35,y+1.238,S-.073,.636,.081,.012,0xb3bcb8,M.detail);
    box(U+k*.531,y+1.998,S-.119,.264,.093,.122,0x98998f,M.metal)
   }
  }
  box(0,y+11.484,-.709,15.45,.221,.734,yellow,M.wall);
  for(let k of [-1,1]){
   const a=-.117*k;
   box(3.766*k,y+12.015,-.795,7.686,.168,.389,0x89624c,M.wall,0,0,a);
   sheet([[0,y+11.53,-.904],[7.6*k,y+11.53,-.904],[7.6*k,y+11.59,-.904],[0,y+12.423,-.904]],M.greenGable,yellow);
   bar(0,y+12.74,-.5,7.592*k,y+11.832,-.5,.022,metal,M.rail);
   for(let j=1;j<5;j++)bar(k*1.46*j,y+12.63-.17*j,-.5,k*1.46*j,y+12.266-.17*j,-.5,.016,metal,M.rail);
   const x=k*4.08;
   box(x,y+4.98,-.541,1.248,2.222,.168,0xc4c8c2,M.rail);
   box(x,y+5.574,-.638,1.124,.6,.052,0x4e5554,M.glass);
   for(let j=-5;j<=5;j++)box(x+j*.095,y+5.582,-.682,.028,.629,.037,0xcacac6,M.metal);
   // 八级横向小梯到转角平台，十五级沿墙直达上层。
   const X=6.386*k,Z=-6.784,mid=1.39;
   box(X,y+mid*.5,Z,1.982,mid,1.94,yellow,M.wall);floor(X,Z,1.988,1.95,y+mid);
   box(X,y+.817,Z-.982,1.46,.661,.059,0x4d5153,M.rough);
   // 楼梯平台凹口装百叶，金属翻边遮住抹灰接缝。
   for(let i=-3;i<=3;i++)box(X,y+.82+i*.079,Z-1.042,1.442,.027,.094,0x818688,M.metal,0,-.413);
   for(let t of [-1,1]){
    box(X+t*.73,y+.813,Z-1.017,.052,.708,.096,0x908b80,M.metal);
    box(X,y+.813+t*.329,Z-1.022,1.48,.052,.114,0xb2aa98,M.metal)
   }
   box(X,y+.811,Z-1.071,.039,.647,.031,0x727271,M.metal);
   box(X,y+.082,Z,2.005,.176,1.968,0x897965,M.rough);
   schoolJoinery.stain(X,y+.493,Z-.979,1.481,.316);
   // 檐端弯管接雨水斗，立管沿两条立柱内侧落下。
   const P=k*7.032;
   tube(P,y+6.381,-.592,.067,5.231,0xad8c71,M.rail);
   bar(P,y+8.981,-.592,P,y+9.144,-1.074,.067,0xa78d74,M.rail);
   tube(P,y+9.101,-1.072,.085,.131,0x937d69,M.metal,.161);
   for(let H of [4.29,6.51,8.76])box(P,y+H,-.551,.163,.064,.288,0x796556,M.metal);
   box(k*4.08,y+5.218,-.673,1.246,.078,.214,0xb5aba1,M.marble);
   box(k*4.08,y+4.658,-.634,.042,.883,.041,0x828489,M.detail);
   box(k*(4.08+.293),y+4.693,-.665,.096,.254,.07,0x8d8d87,M.metal);
   box(k*(4.08+.222),y+4.724,-.713,.183,.047,.048,0xb2aea0,M.metal);
   for(let j=0;j<5;j++){
    const q=(.737+1.51*j)*k;
    schoolJoinery.stain(q,y+9.132,-.409,1.464,.618+.374*Math.sin(q*1.78));
    schoolJoinery.stain(q,y+11.376,-.408,1.454,.59+.311*Math.cos(q*2.57))
   }
   function tread(u,z,w,d,b){
    box(u,y+b-.114,z,w,.228,d,grey,M.steps);
    floor(u,z,w+.003,d+.003,y+b)
   }
   const run=2.672/8;
   for(let i=0;i<8;i++){
    const x=k*(2.723+(i+.5)*run),t=(i+1)*mid/8;
    tread(x,Z,run,1.94,t);
    box(x-k*(run/2-.028),y+t-.018,Z,.059,.029,1.933,0xece5d6,M.rough)
   }
   const depth=4.162/15;
   for(let i=0;i<15;i++){
    const z=-5.814+(i+.5)*depth,t=mid+(h-mid)*(i+1)/15;
    tread(X,z,1.975,depth,t);
    box(X,y+t-.014,z-depth/2+.027,1.962,.026,.052,0xe5dcca,M.rough)
   }
   for(let d of [-1,1]){
    const v=Z+d*.915,u=X+d*.911;
    box(k*4.059,y+.598,v,3.053,.298,.186,0xe9ca8b,M.wall,0,0,k*.479);
    box(u,y+2.501,-3.734,.168,.303,4.921,0xe6c389,M.wall,0,.535);
    railing(2.72*k,v,y+.099,5.43*k,v,y+mid,4,metal,.94);
    stairRail([0,0,y+mid,y+h,treadCuts(15,-5.814,depth),-1.652],s=>[u,s],0,1.02,metal,true,[[u,-5.913,y+mid]],[[u,-1.656,y+h]]);
    if(k===d&&k<0)railing(u,-1.66,y+h,u,-.74,y+h,1,metal,.93)
   }
   railing(5.429*k,Z-.915,y+mid,7.319*k,Z-.915,y+mid,2,metal,.94);
   // 从台阶侧面同样可以上到转角平台，沿正面形成左右两个分叉。
   for(let i=0;i<8;i++){
    const x=k*(10.049-(i+.5)*run),t=(i+1)*mid/8;
    tread(x,Z,run,1.94,t);
    box(x+k*(run/2-.028),y+t-.018,Z,.059,.029,1.933,0xece5d6,M.rough)
   }
   for(const d of [-1,1]){
    const v=Z+d*.915;
    box(k*8.713,y+.598,v,3.053,.298,.186,0xe9ca8b,M.wall,0,0,-k*.479);
    railing(10.049*k,v,y+.099,7.303*k,v,y+mid,4,metal,.94)
   }
   block(X,y+.51,-3.33,1.97,1.12,5.166);
   // 保留两处树穴和树干碰撞面，两株树的修剪高度与冠色分别处理。
   const at=colliders.length;
   tree(2.952*k,-2.742,k<0?3.85:3.115,k<0?0x537337:0x788948,1,y);
   const R=4.01*.057*.5;
   colliders[at]=[2.952*k-R,2.952*k+R,-2.742-R,-2.742+R,y,y+4.01*.46];
   if(k<0){
    branch(-2.952,y+1.131,-2.742,-3.61,y+2.163,-2.93,.045);
    gardenClump32(-3.61,y+2.098,-2.93,.787,.698,.67,0x748641)
   }
   ao(X,y,-5,4.37,8.4)
  }
  railing(-5.27,-1.537,y+h,5.27,-1.537,y+h,13,metal,.928);
  sign(0,y+4.51,-1.651,9.66,.739,'玉溪师院附中热烈欢迎新同学','#b52c2e','#f4e7c7');
  for(let [i,c] of [...'尊敬勤奋求实创新'].entries()){
   const X=[-5.94,-4.564,-2.082,-.745,.745,2.082,4.564,5.94][i];
   sign(X,y+8.086,-.657,1.26,1.39,c,null,'#594227',0,false,true);
   sign(X-.05,y+8.14,-.685,1.253,1.39,c,null,'#f6e6be',0,false,true)
  }
  for(let k of [-1,1])solarPole(8.78*k,y,-4.914);
  ao(0,y,-1.18,17.41,5.28)
 });
 // 场地靠高台的一侧，树旁有木制支撑，朝食堂正面的视线留空。
 for(let i=0;i<5;i++){
  const x=-43.07+4.69*i,z=64.9+(i%2)*.33;
  tree(x,z,3.03+.305*(i%3),i%2?0x567430:0x607c40,1,y);
  for(let q=0;q<3;q++)bar(x+.93*Math.sin(q*2.094),y,z+.93*Math.cos(q*2.094),x,y+1.842,z,.039,0x80624c,M.wood)
 }
 seed=saved
}

// 教师宿舍面向广场的走廊，最左一间为校医院。
function staffFace(cx,y,s,clinic){
 const f=s-4.5;
 solid(cx,y+1.918,s+.075,10,3.841,8.953,0xf0dfac,M.wall);
 // 面向阅亭的浅黄外墙和后窗
 box(cx,y+1.918,s+4.565,10,3.797,.05,0xffe9ac,M.wall);
 box(cx,y+.234,s+4.615,10,.164,.197,0xfdf6de,M.wall);
 for(const i of [-1,0,1]){
  const x=cx+i*3.32;
  opening(x,y+1.926,s+4.643,2.134,1.596,0x728589,false,1,false);
  for(let j=0;j<16;j++)box(x-1+j*.133,y+1.92,s+4.833,.018,1.628,.025,0x565249,M.metal);
  for(let d of [-1,1])box(x,y+1.92+d*.744,s+4.833,2.12,.033,.034,0x595549,M.metal)
 }
 box(cx,y+.295,f+.04,10,.59,.14,0x9eafa4,M.wall);
 for(let i=0;i<2;i++){
  const x=cx+.25+i*3.54;
  opening(x,y+1.94,f-.019,2.62,1.71,clinic?0xaac9c3:0x9caeba,false,-1,!clinic);
  box(x,y+1.363,f-.105,2.55,.48,.028,clinic?0xcbdbd8:0xb6cdd0,M.windows);
  if(clinic)for(let j=0;j<14;j++)box(x-1.213+j*.187,y+1.97,f-.159,.022,1.77,.028,0xd5dad0,M.metal)
 }
 const x=cx-3.05;
 box(x,y+1.309,f-.015,1.941,2.618,.131,0x465052,M.metal);
 for(let i of [-1,1]){
  box(x+i*.443,y+1.257,f-.121,.864,2.47,.081,clinic?0xdedfd2:0x776853,clinic?M.metal:M.wood);
  box(x+i*.443,y+1.689,f-.17,.729,1.41,.023,clinic?0x91acb3:0x72919a,M.glass);
  box(x+i*.443,y+1.181,f-.189,.723,.365,.024,0xb4c7bf,M.windows);
  box(x+i*.107,y+1.016,f-.229,.041,.332,.063,0xdedcd7,M.metal);
 }
 if(clinic){
  box(x,y+3.044,f-.098,2.55,.69,.114,0xe1e4df,M.wall);
  sign(x+.232,y+3.043,f-.168,1.72,.534,'校 医 院','#f3f5ed','#2b6355',0,true);
  for(let i of [-1,1])box(x-.889,y+3.05,f-.164,i>0?.454:.14,i>0?.14:.452,.033,0x26806a);
  box(x+1.241,y+1.65,f-.092,.436,.596,.056,0xd7e5e0,M.base);
 }
 box(cx,y+3.422,f-.602,1.112,.061,.157,0xefead7,M.lit);
 ao(x,y,f-.072,3.61,2.22);
}

function studyRooms(){
 for(let j=0;j<=2;j++){
  const y=studyY+.015+j*levelH;
  box(zhiRoomX,y-.112,zhiRoomS,20,.224,9.01,0xe4ddca,M.inside);
  if(j)block(zhiRoomX,y-.112,zhiRoomS,20,.224,9.01);
  floor(zhiRoomX,zhiRoomS,20,9.01,y,'室内');
  if(j<2)for(let k=0;k<2;k++)classroom(zhiRoomX-5+k*10,y,zhiRoomS,1+j*2+k)
 }
}

// 弧廊长阶顶的西侧空场。橙粉外廊楼与浅色凸窗楼分列坡路两边。
// 只制作外廊、门窗及外墙，房间用途暂不推测。
function westCourt(){
 const st=seed;seed=72518;
 const y=studyY,pale=0xffefcd,pink=0xf3cd87;
 const H=3.76,W=48;
 westFace.build(()=>{
  zones.push([0,5.51,W,11.02,'west']);
  solid(0,y+9.45,6.78,W,18.91,8.58,0xffe5ad,M.wall);
  box(0,y+18.985,5.56,48.46,.197,11.61,0xe5ded4,M.rough);
  box(0,y+19.069,5.87,47.92,.113,10.38,0x565453,M.roof);
  for(let j=0;j<5;j++){
   const h=y+j*H;
   box(0,h+.067,1.04,48.03,.176,2.859,0xf3e4cc,M.wall);
   box(0,h+H-.049,1.03,48.14,.113,2.924,0xf0dbb7,M.wall);
   box(0,h+H-.104,-.377,48.14,.248,.147,pale,M.cornice);
   box(0,h+1.913,2.454,W-.266,3.576,.153,j%2?0xf4d391:0xfadba7,M.wall);
   for(let i=0;i<12;i++){
    const x=-22+i*4;
    let c=C(pink).multiplyScalar(rand(.94,1.03));
    const dark=pick([0x486270,0x77939d,0x73828b,0x48535b,0x9db4b6]);
    if(i%2){
     box(x-.769,h+1.369,2.342,.988,2.54,.108,pick([0x607177,0x637273,0x886652,0x70503d]),M.wood);
     opening(x+.782,h+1.918,2.281,1.691,1.514,dark)
    }else opening(x,h+1.906,2.309,2.92,1.849,dark);
    if(i>2)opening(x,h+1.947,11.094,2.356,1.719,dark,false,1);
    if(i===0)continue;
    if(j>0||i<10){
     box(x,h+.623,-.188,4.017,.977,.243,c,M.wall);
     box(x,h+1.136,-.185,4.043,.081,.287,pale,M.rough);
     box(x,h+1.306,-.188,4.049,.041,.047,0xbfbab4,M.rail);
     for(let a of [-1.31,0,1.31])box(x+a,h+1.219,-.188,.033,.177,.044,steel,M.metal);
    }
    if(!j)for(let k=0;k<13;k++)box(x-1.747+k*.291,h+2.189,-.14,.025,2.81,.036,steel,M.metal);
    if(i===1||i===4||i===9||i===10){
     box(x+.92,h+2.864,2.064,.92,.556,.523,0xe4e2d3,M.wall);
     for(let g=0;g<6;g++)box(x+.849,h+2.709+g*.064,1.798,.603,.035,.033,0x878d89,M.metal)
    }
   }
   for(let k of [-1,1])for(let i=0;i<2;i++){
    const z=5.531+3.522*i,Y=h+1.918;
    box(k*24.072,Y,z,.191,1.749,2.093,0x718b98,M.glass);
    endLight(k*24.173,Y,z,2.093,1.749,k);
    if(k>0)box(k*24.212,Y,z,.062,1.745,.061,0xe1d4c6,M.metal)
   }
  }
  for(let i=0;i<=12;i++){
   const x=i*4-24;
   if(!i)continue;
   solid(x,y+9.5,-.111,.237,19.132,.381,pale,M.cornice);
   if(i%4===0)tube(x+.164,y+9.4,-.294,.051,18.887,0xbcb6a6,M.rail)
  }
  box(0,y+19.301,-.158,48.03,.519,.286,pink,M.wall);
  box(0,y+19.597,-.158,48.32,.118,.389,pale,M.rough);
  // 竖向玻璃楼梯间突出外廊平面。
  const t=9.98;
  solid(t,y+10.221,-.241,4.217,20.441,1.051,0xf3cf8f,M.wall);
  for(let j=0;j<5;j++){
   const h=y+j*H;
   opening(t,h+2.039,-.803,2.63,3.194,0x65757b);
   for(const u of [-.69,.69])box(t+u,h+2.039,-.92,.058,3.19,.09,pale,M.metal);
   box(t,h+3.101,-.92,2.68,.069,.09,pale,M.metal);
   box(t,h+2.082,-.921,2.638,.061,.072,white,M.rail)
  }
  for(let k of [-1,1])box(t+2.118*k,y+10.242,-.468,.239,20.482,.812,0xfcebc5,M.wall);
  box(t,y+20.501,-.091,4.696,.19,1.971,pale,M.rough);
  box(19.791,y+1.45,1.983,3.237,2.9,.441,0x713e2e,M.wood);
  box(19.791,y+2.78,.577,4.01,.137,3.19,0xad5d37,M.metal);
  // 两条宿舍路在外角汇合。第二翼从主楼左端沿山坡向后折，与长翼共用檐口。
  const wingLength=28;
  place(-12.93,11.067,PI/2,()=>{
   const m=wingLength/2;
   zones.push([m,5.535,wingLength,11.07,'west']);
   solid(m,y+9.444,6.769,wingLength,18.9,8.602,0xffe0a5,M.wall);
   box(m,y+18.985,5.56,wingLength+.41,.197,11.61,pale,M.rough);
   box(m,y+19.068,5.86,wingLength-.036,.114,10.421,0x565453,M.roof);
   for(let j=0;j<5;j++){
    const h=y+j*H;
    box(m,h+.065,1.041,wingLength,.176,2.856,0xf3e4cc,M.wall);
    box(m,h+H-.05,1.052,wingLength,.113,2.934,0xf0dbb7,M.wall);
    box(m,h+H-.105,-.377,wingLength,.248,.147,pale,M.cornice);
    for(let i=0;i<7;i++){
     const a=2+i*4,glass=pick([0x79919b,0x597582,0x728e9b,0x6c8897]);
     opening(a,h+1.973,11.092,2.665,1.848,glass,false,1);
     box(a,h+.998,11.146,2.828,.105,.246,0xdcc9b6,M.rough);
     box(a,h+H-.132,11.1,4.006,.167,.139,0xa3725e,M.cornice);
     if(i%2===0){
      box(a-.86,h+1.369,2.375,1.044,2.54,.14,0x6c736a,M.wood);
      opening(a+.872,h+1.912,2.352,1.74,1.665,glass)
     }else opening(a,h+1.94,2.312,2.83,1.826,glass);
     if(j||i!==4){
      box(a,h+.623,-.188,4.019,.977,.243,pink,M.wall);
      box(a,h+1.136,-.188,4.036,.081,.287,pale,M.rough);
      box(a,h+1.306,-.188,4.046,.041,.048,0xbfbab4,M.rail);
      for(let b of [-1.31,0,1.31])box(a+b,h+1.219,-.188,.033,.177,.044,steel,M.metal);
     }
    }
    for(let n of [5.53,9.05]){
     box(28.069,h+1.923,n,.18,1.771,2.12,0x688493,M.glass);
     endLight(28.162,h+1.923,n,2.12,1.771,1);
     box(28.2,h+1.921,n,.07,1.741,.061,0xe1d4c6,M.metal)
    }
   }
   for(let a of [.349,12.257,24.26,27.749])drainLine(a,y,11.391,18.964,1,.348);
   for(let j of [1,3])for(let a of [2,10,18,26])condenser(a+.53,y+j*H+.485,11.131,1);
   for(let a=0;a<=28;a+=4){
    solid(a,y+9.5,-.111,.241,19.132,.381,pale,M.cornice);
    box(a,y+9.45,11.09,.218,18.997,.181,0xf6d89e,M.wall);
    if(a%12===0)tube(a+.169,y+9.4,-.29,.054,18.88,0xbcb6a6,M.rail)
   }
   box(m,y+19.308,-.158,28.094,.526,.286,pink,M.wall);
   box(m,y+19.597,-.158,28.24,.118,.389,pale,M.rough)
  });
  // 航拍能辨出两翼顶上成排的蓝灰色集热板，转角处留检修道。
  function collectors(n,start){
   for(let j=0;j<3;j++){
    const z=1.931+j*3.041;
    for(let i=0;i<n;i++){
     const x=start+i*1.603;
     box(x,y+19.651,z,1.545,.111,2.617,0x627988,M.metal,0,.269);
     for(let a of [-.72,0,.72])box(x+a,y+19.715,z,.027,.021,2.621,0xbcc4c3,M.metal,0,.269)
    }
    bar(start-.791,y+20.044,z+1.291,start+n*1.603-.792,y+20.044,z+1.291,.142,0xc6cacc,M.metal)
   }
  }
  collectors(28,-22.32);
  place(-12.93,11.067,PI/2,()=>collectors(16,1.752));
  // 黄色女宿的转角为挑出外廊的竖窗楼梯间，下方留出门廊和进门的平地。
  const X=-21.944,trim=0x966653,sand=0xffe4ad,cream=0xffefcb;
  solid(X,y+11.62,-.172,4.48,15.925,4.617,sand,M.wall);
  box(X,y+19.642,-.114,4.73,.218,4.997,cream,M.cornice);
  for(const k of [-1,1]){
   box(X+k*1.938,y+11.58,-2.516,.582,15.787,.217,cream,M.cornice);
   box(X+k*2.23,y+11.554,-.267,.172,15.782,3.886,sand,M.wall);
  }
  for(let j=1;j<5;j++){
   const h=y+H*j;
   box(X,h+1.959,-2.508,3.206,3.257,.138,0x497688,M.glass);
   for(const dx of [-1.59,-.54,.54,1.59])box(X+dx,h+1.954,-2.606,.069,3.344,.071,white,M.metal);
   for(const t of [.318,1.341,2.632,3.62])box(X,h+t,-2.606,3.215,.068,.072,white,M.metal);
   for(let k=0;k<=12;k++)box(X-1.548+.258*k,h+2.13,-2.625,.017,.961,.029,0xdbded5,M.rail);
   box(X,h+.279,-2.597,3.317,.109,.221,cream,M.rough);
   box(-24.164,h+.02,4.498,.152,.183,13.723,trim,M.cornice);
   box(-19.65,h+.035,-1.384,.214,.194,2.346,trim,M.cornice);
   box(-17.93,h+.04,-.474,3.367,.186,.174,trim,M.cornice)
  }
  // 阴影里的门扇、气窗、壁灯，前檐由两根方柱支撑。
  solid(X,y+1.791,1.957,4.08,3.58,.831,0xedc789,M.wall);
  box(X,y+1.466,1.466,3.085,2.947,.16,0x243c44,M.glass);
  for(let k=-2;k<=2;k++)box(X+k*.753,y+1.427,1.352,.074,2.882,.089,0xd4d8cb,M.metal);
  for(let h of [.079,.947,2.342,2.868])box(X,y+h,1.348,3.113,.072,.086,0xbabcb3,M.metal);
  for(let k of [-1,1]){
   tube(X+k*.104,y+1.284,1.254,.026,.528,0xd8cdb0,M.metal);
   solid(X+k*1.995,y+1.636,-2.495,.32,3.272,.354,cream,M.wall);
   box(X+k*1.995,y+.27,-2.5,.364,.54,.403,0x928879,M.rough);
   box(X+k*1.81,y+2.405,1.336,.173,.373,.272,0xfce8b3,M.cornice)
  }
  box(X,y+3.427,-1.029,5.15,.392,4.891,sand,M.wall);
  box(X,y+3.671,-1.057,5.364,.108,5.181,trim,M.cornice);
  box(X,y+3.259,-3.474,5.188,.105,.198,trim,M.cornice);
  box(X,y+3.203,-1.091,1.328,.055,.349,0xfff7e6,M.cornice);
  box(X,y+.055,-1.067,3.582,.062,4.922,0xc9bfae,M.slate);
  // 侧面浅弧形凸窗及棕色腰线。
  for(let j=0;j<5;j++)for(let z of [5.531,9.053]){
   const h=y+j*H;
   for(let i=0;i<3;i++){
    const t=(i-1)*.235,u=-24.291+.09*Math.abs(i-1),v=z+(i-1)*.827;
    box(u,h+1.943,v,.117,1.875,.87,0x587482,M.glass,t);
    for(let k of [-1,1])box(u-.078+k*.414*Math.sin(t),h+1.93,v+.41*k*Math.cos(t),.064,1.974,.054,0xdbdbce,M.metal,t);
    box(u-.064,h+2.3,v,.088,.049,.861,white,M.metal,t);
    box(u+.112,h+.942,v,.512,.133,.951,trim,M.rough,t);
    box(u+.119,h+2.971,v,.493,.121,.921,cream,M.rough,t)
   }
  }
  trimHedge(-.17,y+.085,-2.381,32.787,.458,1.132,0x648036);
  solid(-.17,y+.108,-2.381,32.882,.204,1.33,0xb8af98,M.rough);
  for(let i=0;i<8;i++)tree(-15.05+i*4.308,-2.381,rand(5.59,7.08),pick([0x668237,0x526537,0x758e43]),0,y+.151);
  stoneBed(-17.687,-3.108,y+.025,2.03,1.998,.156,0x64813c);
  tree(-17.63,-3.042,7.98,0x54793a,1,y+.201)
 });
}
// 黄楼面向教学区的背立面。穿楼洞上方是连通各层的纵向玻璃窗。
function innerYellow(y){
 const skin=0xffebbc,ivory=0xfcf0d8,trim=0xa68968,wall=111.868;
 // 门洞两侧抹灰向窗台外缘收口。浅黄色墙面在背光面略亮。
 for(const [l,r] of [[-45.96,-2.39],[2.39,29.73]]){
  box((l+r)*.5,y+9.54,111.874,r-l,18.95,.043,C(0xffebbc).multiplyScalar(1.31),M.wall)
 }
 for(let k of [-1,1]){
  const n=k===1?8:13;
  solid(3.068*k,y+1.877,111.39,1.534,3.75,1.18,skin,M.wall);
  box(2.416*k,y+9.756,wall+.21,.341,19.546,.74,trim,M.wall);
  box(2.637*k,y+9.722,wall+.39,.19,19.465,.491,ivory,M.wall);
  box(2.274*k,y+1.64,111.33,.079,3.29,1.22,0xc2ab8a,M.rough);
  for(let j=0;j<5;j++){
   const h=y+levelH*j,z=wall+.035;
   for(let m=0;m<n;m++){
    const a=k*(4.54+3.27*m);
    box(a,h+2.012,z,2.465,2.156,.123,0x716657,M.rough);
    box(a,h+2.036,z+.072,2.325,2.022,.049,(m+j)%7===0?0x65849d:0x8fa9bb,M.glass);
    schoolJoinery.frame(a,h+2.036,z+.036,2.34,2.022,1,3,.187);
    schoolJoinery.detail(a,h+2.036,z+.036,2.34,2.022,1,3);
    schoolJoinery.apron(a,h+2.036,z+.036,2.34,2.022,1,2.625);
    schoolJoinery.stain(a,h+.944,z+.011,2.602,.551+.212*Math.cos(17.1*m+.9*j),1);
    if(j>0&&(m*7+j*11+k+17)%4===0)wingLight(a+.777*k,h+2.037,z+.036,.775,2.02,1)
   }
   box(k*(n*1.635+2.83),h+2.627,z+.269,n*3.27,.084,.335,ivory,M.wall);
   for(let m=1;m<n;m+=2)box(k*(2.905+3.27*m),h+1.865,z+.088,.068,3.724,.119,0xe7d7bc,M.wall);
   if(j===0||k<0)continue;
   box(0,h+1.77,z+.049,4.38,3.49,.181,0x556878,M.glass);
   for(let f=-2;f<=2;f++)box(f*1.041,h+1.764,z+.188,.078,3.554,.099,0xeaeae4,M.metal);
   for(let u of [.094,.51,2.477,3.462])box(0,h+u,z+.197,4.32,.073,.096,0xedebdd,M.metal)
  }
  if(k===1)box(0,y+3.694,wall+.154,4.729,.22,.952,0x725c4a,M.rough)
 }
 for(let k of [-1,1])box(2.027*k,y+1.77,111.22,.196,3.537,.225,0xc9baa2,M.wall);
 box(0,y+3.477,111.046,4.092,.211,.732,0xc9bba0,M.wall);
 for(let k of [-1,1]){
  railing(k*2.08,111.972,y+.006,k*2.08,113.973,y+.006,3,0x94918c,.936);
  box(2.107*k,y+1.723,111.977,.414,3.447,.305,0xcebf9f,M.wall);
  box(k*1.957,y+9.763,112.121,.131,12.36,.221,0xaba191,M.rough)
 }
 for(let a of [-36.25,-16,-6.176,9.445,25.79])drainLine(a,y,112.402,levelH*5,1,.552);
 for(let k of [-1,1]){
  for(let j of [1,2,3,4]){
   const u=k<0?-23.896:16.197,w=k<0?43.2:27.446;
   box(u,y+j*levelH-.223,111.959,w,.056,.125,0xc8b494,M.rough);
   for(let m of [2,5])if((j+m)%3===0)condenser(k*(4.54+m*3.27),y+j*levelH+.532,111.926,1)
  }
 }
 tube(3.642,y+1.814,112.046,.072,3.578,0x964239,M.metal);
 bar(3.642,y+3.58,112.046,28.65,y+3.58,112.046,.068,0x9d5950,M.metal)
}
// 下操场上望，图书馆的长窗朝南，东端三道挑檐背后是实体端墙。
function libraryShell(y){
 const wall=0xc1aea0,cement=0xb4a598,shade=0x716558,pale=0xd5d2cb,frame=0xbac3c8;
 const saved=seed;seed=4017421;
 zones.push([0,0,28,14,'facade']);ao(0,y,0,34,20);
 solid(-.65,y+1.916,0,26.7,3.83,13.93,0xb3a497,M.wall);
 solid(0,y+8.74,0,28,9.84,14,wall,M.wall);
 box(-.64,y+.18,0,26.84,.36,14.01,0x747269,M.rough);
 // 临操场的端门内退，两侧玻璃分扇，门上通风窗。
 for(const s of [-1,1]){
  box(12.807,y+1.183,s*.375,.108,2.376,.728,0x394148,M.glass);
  box(12.88,y+1.192,s*.763,.072,2.354,.059,0x4f473e,M.metal);
  tube(12.943,y+1.077,s*.106,.026,1.143,0xb79569,M.metal)
 }
 box(12.811,y+2.613,0,.153,.538,1.57,0xcac7bc,M.rough);
 box(12.891,y+.064,0,.52,.128,2.12,0xcec5b5,M.steps);
 for(let k of [-1,1])for(let j=0;j<3;j++){
  const z=7.015*k,v=y+[5.28,8.424,11.725][j],len=j===2?25.36:26.32;
  box(0,v,z,len,1.827,.154,0x6d6c70,M.rough);
  for(let i=0;i<24;i++){
   const x=len*((i+.5)/24-.5);
   box(x,v,z+.085*k,len/24-.033,1.706,.05,pick([0x96acb8,0x8398a9,0x93a9b8,0xa6b9c2,0x8097a9]),M.glass);
   box(x-len/48,v,z+.141*k,i%4===0?.105:.036,1.746,.07,frame,M.metal)
  }
  for(const h of [-.86,.423,.86])box(0,v+h,z+.14*k,len,.046,.061,frame,M.metal);
  box(0,v-.913,z+.127*k,len+.112,.091,.268,cement,M.rough);
  box(0,v-.961,z+.217*k,len+.085,.027,.071,0x787669,M.cornice);
  box(0,v+.909,z+.064*k,len+.057,.083,.246,0xb6ada5,M.rough);
  // 玻璃带两端封边，门窗厂的双拼立梃与顶槽阴影沿通长窗细分。
  box(len*.5,v,z+.141*k,.096,1.749,.071,frame,M.metal);
  box(0,v+.82,z+.141*k,len,.037,.093,0x41484b,M.rough);
  box(0,v-.801,z+.143*k,len,.041,.064,0x706e69,M.metal);
  for(let i=1;i<6;i++){
   const x=len*(i/6-.5);
   box(x,v,z+.191*k,.019,1.718,.028,0x525d5e,M.metal);
   box(x,v-.927,z+.269*k,.018,.123,.036,0x706a5b,M.rough)
  }
  for(let q=0;q<6;q++){
   const X=len*((q+.5)/6-.5);
   schoolJoinery.stain(X,v-.949,z-.004*k,len/6,.411+.173*Math.sin(q*13+j),k);
   if((3*q+5*j+k)%4===0)wingLight(X-len/48,v-.135,z+.052*k,len/24,1.995,k)
  }
  if(k===1&&j===0)for(let i=-4;i<=4;i++)opening(i*2.98,y+1.95,7.061,2.48,2.42,0x667b88,false,1)
 }
 for(const k of [-1,1]){
  box(12.941*k,y+1.726,-6.912,1.403,2.892,.286,0x434d50,M.glass);
  for(let i=0;i<2;i++)box(k*(12.591+.691*i),y+1.68,-7.084,.042,2.923,.052,0x838686,M.metal);
  if(k===1)box(-2.1,y+8.539,7.165,.25,9.72,.19,pale,M.wall);
  box(13.928,y+8.872,k*6.903,.295,9.759,.271,cement,M.rough);
  if(k===1)for(let j=0;j<3;j++)for(let i=-1;i<=1;i++){
   const v=y+1.943+3.81*j;
   box(-14.033,v,3.83*i,.107,1.74,2.518,0x778e9c,M.glass);
   endLight(-14.092,v,3.83*i,2.518,1.74,-1);
   box(-14.135,v,3.83*i,.072,1.717,.064,0xe5ded6,M.metal)
  }
  tube(13.981,y+6.82,k*7.095,.058,13.698,0x918c84,M.metal)
 }
 for(const b of [3.8,9.665,13.626]){
  box(14.33,y+b,0,2.66,.386,14.644,cement,M.rough);
  box(14.73,y+b+.152,0,1.931,.149,14.72,0xb7aaa1,M.wall);
  box(14.668,y+b-.197,0,1.72,.108,14.19,shade,M.rough);
  for(let k=-2;k<=2;k++)box(14.667,y+b-.296,3.435*k,1.36,.382,.157,0x978c80,M.rough)
 }
 for(const z of [-5.662,-2.464,2.06,5.02])box(14.026,y+8.71,z,.064,9.684,.093,0xb3a69b,M.rough);
 for(const b of [4.07,9.937]){
  box(14.051,y+b+1.165,5.305,.072,2.328,1.287,0x83786e,M.rough);
  box(14.103,y+b+1.164,5.305,.061,2.242,1.179,0xcecdc8,M.metal);
  for(let j=-2;j<=2;j++)box(14.156,y+b+2.034,5.305+j*.201,.064,.117,.17,0x616464,M.rough);
  box(14.192,y+b+.992,4.872,.061,.393,.054,0x8a826d,M.metal)
 }
 // 图书馆端部挑檐的压边、凹槽和雨水管卡箍。
 for(let h of [3.8,9.665,13.626]){
  box(15.691,y+h+.113,0,.086,.199,14.693,0xb4a396,M.cornice);
  box(15.687,y+h-.127,0,.074,.074,14.697,0x635b4e,M.cornice);
  for(let i=-2;i<=2;i++){
   schoolJoinery.stain(15.743,y+h+.209,2.799*i,2.799,.175,1,PI*.5);
   if(h>4)schoolJoinery.stain(14.018,y+h-.196,2.799*i,2.807,.67+.35*Math.sin(i*6.881+h),1,PI*.5)
  }
 }
 for(let k of [-1,1]){
  for(let j=0;j<4;j++)tube(13.981,y+.771+j*3.011,k*7.095,.089,.075,0x665f52,M.metal);
  for(let i of [-1,0,1])condenser(8.913*i+.435,y+9.959,k*7.042,k)
 }
 box(0,y+13.727,0,28.56,.254,14.656,0x867d78,M.roof);
 for(const k of [-1,1]){
  box(0,y+13.942,k*7.166,28.501,.478,.147,cement,M.rough);
  bar(-14.12,y+14.559,7.11*k,15.45,y+14.559,7.11*k,.027,0x817f7a,M.rail);
  for(let j=-7;j<=7;j++)bar(j*2,y+14.07,7.11*k,j*2,y+14.56,7.11*k,.02,pale,M.rail)
 }
 for(let j=-6;j<=6;j++)bar(15.183,y+13.83,j*1.144,15.183,y+14.44,j*1.144,.022,pale,M.rail);
 bar(15.183,y+14.44,-7.1,15.183,y+14.44,7.1,.025,pale,M.rail);
 for(let j=0;j<3;j++)box(-8.8+3.07*j,y+14.099,0,2.83,.533,12.78,0x827971,M.roof,0,0,-.058);
 seed=saved
}
// 靠图书馆的紫花木廊坐在挡石墙上，弧坡从它和白色栏杆之间穿过。
function lowerArbor(){
 const save=seed;seed=521085;
 bloomFrame.build(clinicArbor);
 for(const [x,z,H] of [[-36.47,63.20,10.35],[-34.4,67.65,13.42],[-35.29,73.14,12.89],[-36.93,79.12,12.57],[-32.7,78.04,9.3],[-33.77,75.12,8.92]]){
  tree(x,z,H,0x466538,1,Math.min(14.3,ground(x,z)))
 }
 for(let [x,z,H] of [[-28.76,49.76,10.38],[-26.17,51.44,9.71],[-25.72,62.18,11.4]])tree(x,z,H,0x487332,1,plazaY);
 // 坡脚的毛石小挡墙，花廊与树池连成一体。
 box(-25.865,plazaY+1.895,69.19,3.32,3.95,15.49,0x938169,M.stone);
 block(-25.865,plazaY+1.823,69.19,3.32,3.96,15.49);
 box(-25.865,plazaY+3.915,69.19,3.4,.18,15.56,0xc5b09d,M.rough);
 box(-25.88,plazaY+4.003,69.19,3.212,.094,15.25,0x426233,M.grass);
 for(let j=0;j<11;j++){
  let z=62.37+j*1.334;
  tuft(-24.49,plazaY+4.17,z,1.022,j%2?0x476528:0x557c36,8);
  if(j%4!==2)tuft(-24.13,plazaY+3.536,z,.698,0x577535,7)
 }
 for(let j=4;j<10;j++){
  let z=54.82+j*1.52;
  trimHedge(-23.452,plazaY+.09,z,1.15,.84,1.54,0x56792d)
 }
 seed=save
}
// 从低处能看见山墙上一排走廊，浅色柱子立在石砌基座上。
function courtGallery(y){
 const low=hallY, saved=seed;seed=908321;
 box(0,(low+y)/2,-7.857,27.04,y-low,.154,0xeabe9f,M.wall);
 for(let j=0;j<6;j++){
  const x=(j-2.5)*4.47;
  box(x,y+2.244,-6.987,4.476,4.54,.132,0xeabe9f,M.wall);
  box(x,y-.014,-7.43,4.47,.198,1.114,0xf4e2ce,M.rough);
  for(const k of [-1,1]){
   box(x+1.017*k,y+3.75,-7.065,1.532,.401,.121,0x554941,M.rough);
   box(x+1.017*k,y+1.793,-7.08,1.606,2.819,.081,0x7e9196,M.glass);
   for(let i=-1;i<=1;i++)box(x+1.017*k+.508*i,y+1.793,-7.143,.043,2.81,.061,0xe2d8ce,M.metal);
  }
  const D=j===1||j===4;
  box(x,low+(D?1.384:1.86),-7.99,3.177,D?2.768:1.816,.094,D?0x626c6c:0x789299,M.glass);
  for(let i=-2;i<=2;i++)box(x+i*.789,low+(D?1.384:1.86),-8.061,.058,D?2.768:1.816,.068,0xe9e1d8,M.metal);
  for(const h of [D?.09:.952,2.308,2.775])box(x,low+h,-8.061,3.196,.063,.067,0xf2eadd,M.metal);
  if(j%2===0){box(x+.805,low+.225,-10.18,1.051,.436,.558,0xb97454,M.rough);for(let u=-1;u<=1;u++)tuft(x+.805+.32*u,low+.64,-10.18,.561,0x496e3f,6)}
 }
 for(let i=-3;i<=3;i++){
  const X=i*4.47;
  solid(X,(low+y+6.54)/2,-10.295,.24,y+6.54-low,.24,0xf8f2e8,M.wall);
  box(X,y+6.161,-8.71,.282,.473,3.372,0xeee9de,M.wall);
  box(X,low+.288,-10.295,.31,.576,.31,0xbcb8b0,M.rough);
  box(X,(low+y+4.21)/2,-7.974,.239,y+4.21-low,.191,0xf4ebdf,M.wall)
 }
 box(0,y+6.085,-10.625,27.87,.824,.276,0xf3f0ea,M.cornice);
 box(0,y+5.685,-10.305,27.894,.149,.94,0xf8f6f2,M.wall);
 for(let j=-2;j<=2;j++){
  if(j)box(13.54,(y+3.347+low)/2,j*2.79,.146,y+3.347-low,.269,0xf0e4d8,M.wall);
  else box(13.54,y+1.678,0,.146,3.347,.269,0xf0e4d8,M.wall)
 }
 seed=saved
}
// 正门在黄楼平台一侧的短边。面向图书馆的一侧有高挡墙，屋面以上各排气窗延续原结构。
function hallFromLanding(y){
 const low=hallY, high=y-low, skin=0xedc6ad, column=0xebe5da, steel=0x778584;
 const saved=seed;seed=402217;
 // 馆门落在已有的中层平台。短墙仅补齐平台右端的楔形缺口，避免侵入下段踏步。
 solid(-14.658,(low+2*rise)/2-.029,-3.47,2.276,low-2*rise-.036,8.71,0x9e876c,M.stone);
 box(-14.658,low-.068,-3.47,2.276,.118,8.71,0xd3cabd,M.paver);
 railing(-15.65,-7.819,low,-15.65,-2.831,low,4,0x889b96,.99);
 stoneBed(-15.264,-5.427,low+.014,.614,3.913,.188);
 trimHedge(-15.264,low+.25,-5.427,.535,.569,3.877,0x637932);

 solid(0,(low+2*rise)/2-.023,0,27.044,low-2*rise+.034,15.575,0x9c886e,M.stone);
 const h=13.53;
 for(const k of [-1,1]){
  solid(k*13.294,y+3.56,0,.235,7.12,13.53,skin,M.wall);
  solid(0,y+3.56,k*6.652,26.78,7.12,.216,skin,M.wall);
  box(0,y+.262,k*6.747,26.788,.524,.154,0xae9f90,M.rough);
  solid(0,low+high/2,k*7.67,27.08,high,.318,0x978972,M.stone);
  box(0,low+high-.078,k*7.16,27.02,.156,1.07,0xc1beb1,M.rough);
  box(0,low+high*.5,k*7.48,26.92,high,.089,0xe7eee2,M.wall);
  box(0,low+1.287,k*7.40,27.026,2.568,.124,0x327169,M.wall);
  box(0,low+2.58,k*7.4,26.813,.064,.13,0xffefc9,M.rough);
  box(0,low+.09,k*7.365,26.899,.163,.139,0x3f5146,M.rough);
  for(let j=-3;j<=3;j++){
   box(j*4.377,low+high*.5,k*7.257,.234,high,.467,0xc9d3c7,M.rough);
   box(j*4.377,y+3.391,k*6.467,.223,6.912,.189,column,M.wall);
   if(j===3)continue;
   const X=(j+.5)*4.377;
   box(X,y+5.274,k*6.543,3.798,1.75,.079,0xb8d3d9,M.glass);
   for(let i=-2;i<=2;i++)box(X+i*.937,y+5.262,k*6.477,.059,1.816,.083,0xbbbbb7,M.metal);
   box(X,y+5.506,k*6.477,3.862,.059,.093,0xc2c7c3,M.metal)
  }
 }
 // 音乐楼大阶中段的侧门。两扇内开，门前平接外廊。
 for(const k of [-1,1]){
  solid(13.398,low+high*.5,k*4.6115,.309,high,6.327,0xedc6ad,M.wall);
  box(13.218,low+high*.5,k*4.6115,.065,high,6.29,0xdbddd4,M.wall);
  box(13.151,low+1.295,k*4.6115,.084,2.59,6.29,0x286e67,M.wall);
  box(13.53,low+1.454,k*1.472,.225,2.908,.114,0xdcdedb,M.metal);
  solid(12.855,low+1.386,k*1.408,1.327,2.772,.107,0x66858b,M.glass);
  for(let h of [.061,1.114,2.73])box(12.852,low+h,k*1.409,1.395,.091,.16,0xbdc4c1,M.metal);
  box(12.17,low+1.386,k*1.408,.08,2.772,.153,0xbdc4c1,M.metal);
  tube(12.358,low+1.148,k*1.298,.031,.707,0xedd1a2,M.metal);
  bar(13.59,low+3.754,k*1.981,14.967,low+3.151,k*1.981,.028,0x829296,M.rail)
 }
 solid(13.398,low+(high+2.91)/2,0,.309,high-2.91,2.91,skin,M.wall);
 box(13.571,low+2.87,0,.21,.095,3.036,0xe4e5d7,M.metal);
 box(14.25,low+3.1,0,1.63,.171,4.83,0xe6e3d9,M.cornice);
 box(15.071,low+3.097,0,.052,.18,4.856,0x91a5a8,M.metal);
 box(13.948,low+3.002,0,.262,.041,1.124,0xfff9db,M.lit);
 // 黄楼一侧的前檐与双扇门。坐标沿短边转向，中间留出净宽。
 place(-h,0,-PI/2,()=>{
  for(let k of [-1,1]){
   solid(k*5.307,low+high*.5,0,5.024,high,.319,0xf3cf9e,M.wall);
   box(k*5.307,low+.801,-.163,5.035,1.602,.093,0xf3eee1,M.wall);
   box(k*5.307,low+1.36,.167,5.035,2.712,.116,0x28736e,M.wall);
   for(let j=0;j<2;j++){
    const u=k*(3.215+j*3.912);
    box(u,low+1.902,-.207,.418,3.799,.396,column,M.wall);
    box(u,low+.32,-.211,.488,.669,.417,0xb3aaa0,M.rough);
   }
   if(k<0)opening(k*5.22,low+2.136,-.207,2.655,1.876,0x718b94);
   else{
    for(const [X,H] of [[4.28,.617],[6.176,1.023]]){
     box(X,low+H,-.232,.98,.853,.089,0xf6f2ed,M.rough);
     box(X,low+H,-.291,.851,.731,.039,0x424b4d,M.glass);
     box(X+.146,low+H,-.321,.032,.74,.029,0xafb0aa,M.metal)
    }
    for(const [i,c] of Array.from('乒乓球馆').entries())sign(4.001+i*.787,low+2.329,-.268,.739,.704,c,null,'#643b1e',0,false,true);
    box(5.174,low+3.5,-.232,2.622,.492,.051,0x42494c,M.glass)
   }
   // 玻璃侧窗和内开的门扇，通行区域不跨台阶。
   solid(k*2.143,low+1.456,0,1.332,2.931,.116,0x3a5c60,M.glass);
   for(let j of [1.45,2.162,2.815])box(k*j,low+1.434,-.09,.085,2.899,.084,0xb4c3bf,M.metal);
   for(let j of [.15,1.116,2.831])box(k*2.134,low+j,-.093,1.397,.066,.089,0xd1d0c5,M.metal);
   solid(k*1.429,low+1.394,.718,.097,2.74,1.36,0x638083,M.glass);
   for(let j of [.068,1.015,2.732])box(k*1.43,low+j,.72,.157,.072,1.422,0xb9c1bc,M.metal);
   tube(k*1.331,low+1.189,1.258,.029,.701,0xdec894,M.metal);
  }
  solid(0,low+(high+2.84)/2,0,5.611,high-2.84,.318,0xf1cc9a,M.wall);
  box(0,low+3.442,-.19,4.664,.739,.126,0x536569,M.glass);
  box(1.403,low+4.298,-1.512,18.671,.207,3.39,0xf2f0e6,M.cornice);
  box(1.403,low+4.905,-3.201,18.735,1.447,.192,0xfaf9f5,M.cornice);
  for(let k of [-7.489,8.293,10.271])solid(k,low+2.124,k<0?-2.77:-1.891,.282,4.248,.286,0xf5f2e8,M.wall);
  for(let k=-2;k<=3;k++)tube(k*3.124,low+4.19,-1.473,.157,.034,0xfffae1,M.lit);
  ao(0,low+.014,-.946,15.2,7.134);
  box(0,low+.018,-1.376,6.267,.047,2.736,0xd2cabe,M.slate);
  for(let i=-6;i<=6;i++)box(i*.456,low+.044,-2.658,.447,.018,.108,0x676962,M.rough)
 });
 // 以下为没有室内实拍的示意布置，地坪与两段楼梯之间的平台同高。
 box(0,low-.019,0,26.93,.115,15.05,0xc79562,M.wood);
 for(let i=-10;i<=10;i++)box(0,low+.04,.704*i,26.778,.006,.012,0x825534,M.mark);
 for(let i=-3;i<=3;i++){
  const x=i*4.33;
  box(x,y+5.316,0,.137,.165,13.341,0xc2c5c2,M.metal);
  for(let j=-4;j<=4;j++){
   const z=j*1.456;
   bar(x,y+5.325,z,x,y+6.856,z+.694,.039,steel,M.rail);
   bar(x,y+6.856,z+.694,x,y+5.325,z+1.452,.039,steel,M.rail)
  }
  for(const k of [-1,1]){
   box(x,y+5.199,3.24*k,1.493,.141,.643,steel,M.metal);
   box(x,y+5.106,3.24*k,1.409,.081,.56,0xfff7dd,M.lit)
  }
 }
 tableTennisRoom(low+.044);
 for(const k of [-1,1]){
  for(let q of [-1,1]){
   const X=q*10.22;
   box(X,low+.49,k*6.712,3.106,.102,.437,0xd99152,M.wood);
   for(let i of [-1,1])box(X+i*1.21,low+.242,k*6.712,.18,.484,.398,0x505c55,M.metal);
   block(X,low+.282,k*6.712,3.091,.558,.421);
  }
 }
 seed=saved
}

// 室内布置为示意。六张标准球台分成两列，门口至后墙的通道贯通，两侧保留原长凳。
function tableTennisRoom(y){
 const deck=y+.007,top=deck+.760,steel=0x425066,edge=0x1c374e,white=0xf5f5eb;
 const mat=setMat(std({roughness:.72}),{reach:41});
 const mesh=texture(256,256,(g,w,h)=>{
   g.fillStyle='#222c38';
   for(let i=0;i<16;i++){g.fillRect(i*16,0,3.3,h);g.fillRect(0,i*16,w,3.3)}
 },true);
 const net=setMat(std({map:mesh,alphaTest:.23,side:T.DoubleSide}),{nocast:true,reach:28});
 const roller=new T.CylinderGeometry(1,1,1,12);
 const bat=new T.CylinderGeometry(1,1,1,24);
 const wheel=(x,z)=>{
   add(roller,x,deck+.041,z,.041,.033,.041,0x222a33,M.base,0,PI/2);
   add(roller,x,deck+.041,z,.018,.035,.018,0xb8c1c3,M.metal,0,PI/2);
   box(x,deck+.087,z,.045,.047,.032,steel,M.metal);
   ao(x,deck-.010,z,.21,.17)
 };
 const paddle=(x,z,a,rubber)=>{
   const c=Math.cos(a),s=Math.sin(a);
   add(bat,x,top+.009,z,.083,.008,.079,0xe4bd86,Table62.hold(M.base),a);
   add(bat,x,top+.015,z,.083,.004,.079,rubber,Table62.hold(M.base),a);
   box(x-.116*c,top+.011,z-.116*s,.11,.022,.03,0xc09a62,Table62.hold(M.wood),a);
   box(x-.116*c,top+.022,z-.116*s,.11,.002,.013,0x363944,Table62.hold(M.detail),a);
   plate(x,top+.002,z,.28,.23,0xffffff,Table62.hold(M.ao))
 };
 function court(x,z,i){
   // 台面和各类白线均以米计。碰撞矩形随整馆一起旋转。
   block(x,deck+.38,z,2.74,.76,1.525);
   ao(x,deck-.008,z,4.2,2.44);
   box(x,top-.0125,z,2.74,.025,1.525,i%3===1?0x246499:0x1e679f,mat);
   const line=(a,b,w,d)=>plate(x+a,top+.0014,z+b,w,d,white,M.badge);
   line(0,0,2.70,.003);
   for(const k of [-1,1]){
     line(0,k*.7525,2.74,.02);line(k*1.36,0,.02,1.485);
     box(x,top-.052,z+k*.74,2.74,.054,.044,edge,M.base);
     box(x+k*1.349,top-.052,z,.042,.054,1.438,edge,M.base);
     box(x,top-.035,z+k*.764,2.735,.005,.004,0xc7d9df,M.detail);
     // 两副折叠脚架、横向稳定杆、滚轮和斜撑。
     const foot=x+k*1.055,pivot=x+k*.26;
     box(foot,deck+.245,z,.031,.03,1.17,steel,M.metal);
     box(pivot,deck+.139,z,.073,.071,1.32,steel,M.metal);
     for(const side of [-1,1]){
       const A=z+side*.586;
       box(foot,deck+.364,A,.05,.686,.05,steel,M.metal);
       box(foot,deck+.023,A,.063,.046,.062,0x2e3136,M.base);
       ao(foot,deck-.011,A,.237,.204);
       wheel(pivot,z+side*.626);
       box(pivot,deck+.431,A,.047,.529,.047,steel,M.metal);
       bar(pivot,deck+.205,A,foot,deck+.65,A,.015,0xb1b8b8,M.rail);
       box(x+k*.655,deck+.349,A,.812,.026,.033,0xd0543d,M.metal)
     }
     const post=z+k*.915;
     box(x,top-.023,z+k*.822,.055,.026,.252,0x243445,M.metal);
     box(x,top-.051,z+k*.768,.055,.077,.026,0x26384b,M.metal);
     tube(x,top+.073,post,.012,.180,edge,M.metal);
     tube(x,top+.161,post,.013,.006,white,M.base)
   }
   add(quad,x,top+.07625,z,1.83,.1525,1,0xffffff,net,PI/2,0,0,8,2/3);
   box(x,top+.1465,z,.009,.012,1.83,white,M.base);
   box(x,top+.002,z,.006,.004,1.83,0x172838,M.detail);
   if(!i){
    paddle(x-.88,z+.47,.65,0xb02024);
    paddle(x+.91,z-.12,2.77,0x23222b);
    add(sphere,x-.168,top+.0205,z+.57,.02,.02,.02,0xfffcf3,Table62.hold(M.base))
   }
 }
 let i=0;
 for(const k of [-1,1]){
   const z=k*3.44;
   // 暖红色防滑运动地胶。接缝依照卷材宽度铺设，中央保留木地板通道。
   for(let j=0;j<3;j++)box(0,y+.0035,z+(j-1)*1.64,25.30,.007,1.638,j===1?0xb05249:0xb2564b,mat);
   for(const x of [-7.62,.26,8.14])court(x,z,i++);
   for(const x of [-3.68,4.20]){
    block(x,deck+.365,z,.078,.73,2.12);
    box(x,deck+.393,z,.027,.648,2.09,0x254e7f,mat);
    box(x,deck+.713,z,.034,.014,2.107,0x6690b3,M.base);
    for(const end of [-1,1]){
     const Z=z+end*1.047;
     tube(x,deck+.375,Z,.014,.716,steel,M.metal);
     box(x,deck+.016,Z,.413,.032,.044,steel,M.metal);
     ao(x,deck-.006,Z,.56,.194)
    }
   }
 }
}

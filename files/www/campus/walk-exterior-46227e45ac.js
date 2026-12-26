// 山地校园外景。所有相对标高为影像估值。步行查询和踏步网格共用下面的剖面。
const plazaY=rise+2.7, lowerHall=2*rise+4.68, courtY=3*rise, studyY=courtY+2.16, practiceY=2*rise+3.60;
// 以音乐楼西侧长阶中线为入口轴。楼体、庭院及门前踏步同用这一个水平位移量。
const schoolAxis={left:-18.56,right:-10.64};
const zhiEntryX=(schoolAxis.left+schoolAxis.right)/2;
const zhiDX=zhiEntryX-34, zhiExtension=23, zhiDeckEnd=zhiDX+74+zhiExtension;
const zhiRoomX=zhiDX+53,zhiRoomS=200.5+5.88;
const wallLine=x=>137.55+.105*(x-16);
function treadCuts(n,start,run,split=0,gap=0){
 return Array.from({length:n},(_,i)=>start+i*run+(split?Math.floor(i/split)*gap:0))
}
// 教学翼旁的长阶与后场入口共线。两端上升，中段为通向外廊的平台。
const eastFlight=[75.1,82.9,courtY,34.56,[...treadCuts(12,159.52,.444,6,3.36),...treadCuts(54,194.18,.385,9,2.064)],226];
const links={
 arts:[122.1,128.5,2*rise,courtY,treadCuts(42,104.82,.411,14,2.16),126.402],
 side:[70,77.2,2*rise,courtY,treadCuts(42,98,.378,26,2.124),116],
 stone:[34,43,lowerHall,courtY,treadCuts(16,138.73,.339,8,1.14),145.41],
 main:[26,42,courtY,studyY,treadCuts(12,158.84,.43),164],
 behind:[14,38.6,courtY,studyY,treadCuts(12,0,1/3),4],
 lowerBall:[141,148,plazaY,2*rise,treadCuts(27,86,.305,14,.965),95.2],
 blue:[144,151.3,rise*2,practiceY,treadCuts(20,136,.354,10,.89),144],
 playing:[144,151.3,practiceY,courtY,treadCuts(22,158,.362,11,.92),167]
};
function treadLevel(f,s){
 const [,,a,b,c]=f;
 let l=0,h=c.length;
 while(l<h){let i=(l+h)>>1;if(s+1e-6>=c[i])l=i+1;else h=i}
 return mix(a,b,l/c.length)
}
// 连接两段长阶的斜向平台，场地标高和绘制共用同一边线。
const walkEdge=x=>151.26-(x-79)*.54;
function zhiDeckHeight(x,s){
 const u=x-zhiDX,front=links.main,back=links.behind;
 if(s>206&&x>-2){
  const [a,b]=Dorm.local(x,s);
  if(a>0&&b>=-4&&b<4)return dormLaneY(a)+.025;
 }
 if(u< -6)return mix(courtY,studyY,sat((s-157)/15));
 if(u>=back[0]&&u<back[1]&&s>=209.88)return treadLevel(back,213.88-s);
 if(s>=164)return studyY;
 if(u>=front[0]&&u<=front[1])return treadLevel(front,s);
 return s>=160?studyY:courtY
}
function onZhiDeck(x,s){
 return s>=157&&s<=213.88&&x>=zhiDX-16&&x<zhiDX+74
}
function revisedGround(x,s){
 if(x>=74&&x<103&&s>=60&&s<90){
  if(s>=86)return 2*rise;
  return x<82?mix(plazaY,2*rise,sat((s-63)/23)):plazaY
 }
 if(x>=93&&x<103&&s>=39&&s<60)return mix(rise,plazaY,sat((s-40)/20));
 if(x>=141&&x<=148&&s>=86&&s<95.2)return treadLevel(links.lowerBall,s);
 if(x>=103&&s>=30.4&&s<86){
  return mix(rise,plazaY,sat(Math.max((x-103)/8,(s-40)/20)))
 }
 if(x>121.86&&x<129.46&&s>=100&&s<157)return treadLevel(links.arts,s);
 if(x>=78&&x<=121.86&&s>=100&&s<157){
  if(x>=115.54)return mix(2*rise,courtY,sat((s-103)/27.4));
  if(s>=123.38)return mix(2*rise,courtY,sat((s-123.38)/(walkEdge(x)-123.38)));
 }
 if(s>=98&&s<157&&x>=16&&x<=78){
  if(s<116)return x>=70&&x<=77.2?treadLevel(links.side,s):2*rise;
  if(x>=70||x>=53.25&&s<122.96)return courtY;
  if(x>=65.7)return mix(lowerHall,courtY,sat((s-124)/29));
  if(x>=34&&x<=43)return treadLevel(links.stone,s);
  return s>=wallLine(x)?courtY:lowerHall
 }
 if(x>=74&&x<=84&&s>=157&&s<226)return treadLevel(eastFlight,s);
 if(onZhiDeck(x,s))return zhiDeckHeight(x,s);
 if(x>=144&&s>=136&&s<167){
  if(x<=151.3)return s<158?treadLevel(links.blue,s):treadLevel(links.playing,s);
  return s<143?2*rise:s<165?practiceY:courtY
 }
}
function flight(f,back=false,yellow=false,c=0xc3b9ab){
 const [l,r,lo,hi,a,end]=f,m=(l+r)*.5,w=r-l;
 for(let i=0;i<a.length;i++){
  let b=a[i],d=(a[i+1]??end)-b,t=(hi-lo)*(i+1)/a.length,h=lo+t,mid=b+d/2;
  const midS=back?208-mid:mid,edge=back?208-b:b;
  box(m,lo+t/2-.021,midS,w,t+.042,d+.002,C(c).multiplyScalar(.87+.12*Math.sin(i*4.15)**2),M.steps);
  box(m,h-.023,edge,w,.046,.058,0xe9e4dc,M.rough);
  if(yellow&&(!i||d>.65||i===a.length-1))box(m,h-.092,edge-.019,w,.119,.05,0xeba927,M.steps)
 }
}
const railCap=new T.SphereGeometry(1,8,5);
// 从每段的踏面中心取柱脚。遇到加长的休息平台，在平台两端各落一根柱，扶手在中间收平。
function stairRail(f,point,lift,hi,tint,collide=true,lead=[],tail=[]){
 const [,,lo,top,cuts,end]=f,step=Math.min(...cuts.slice(1).map((s,i)=>s-cuts[i]));
 const nodes=lead.slice(),level=i=>lo+(top-lo)*(i+1)/cuts.length+lift;
 let start=0;
 for(let i=0;i<cuts.length;i++){
  const next=cuts[i+1]??end;
  if(i<cuts.length-1&&next-cuts[i]<1.55*step)continue;
  const n=Math.max(1,Math.ceil((i-start)*step/1.38));
  for(let k=0;k<=n;k++){
   const j=start+Math.round((i-start)*k/n);
   if(k&&i===start)break;
   nodes.push([...point(cuts[j]+.5*step),level(j)])
  }
  if(next-cuts[i]>1.55*step){
   const span=next-cuts[i]-step,N=Math.ceil(span/1.65);
   for(let k=1;k<=N;k++)nodes.push([...point(cuts[i]+step*.5+span*k/N),level(i)])
  }
  start=i+1
 }
 nodes.push(...tail);
 nodes.forEach(([x,s,h],i)=>{
  tube(x,h+hi*.5-.003,s,.034,hi+.006,tint,M.rail);
  tube(x,h+.007,s,.081,.018,0x666d69,M.metal);
  tube(x,h+.035,s,.053,.05,0x89918e,M.metal,.045);
  for(const dx of [-.046,.046])for(const dz of [-.046,.046])
   tube(x+dx,h+.018,s+dz,.009,.009,0x424b48,M.detail,.009,6);
  add(railCap,x,h+hi,s,.044,.044,.044,tint,M.rail);
  if(!i)return;
  const [X,S,H]=nodes[i-1];
  for(const t of [.305,.633,1])bar(x,h+hi*t,s,X,H+hi*t,S,t===1?.042:.021,tint,M.rail);
  if(collide)block((x+X)*.5,(h+H+hi)*.5,(s+S)*.5,Math.abs(X-x)+.084,hi+Math.abs(H-h)+.093,Math.abs(S-s)+.084)
 })
}
function railing(x,s,h,X,S,H,div=8,tint=0xc7c9c9,hi=1.1,collide=true){
 const d=Math.hypot(X-x,S-s);
 for(let i=0;i<=div;i++){
  const t=i/div,u=mix(x,X,t),z=mix(s,S,t),v=mix(h,H,t);
  tube(u,v+hi*.5,z,.041,hi,tint,M.rail);
  tube(u,v+.031,z,.071,.07,0x7e8585,M.metal,.063);
  if(i===0||i===div)add(railCap,u,v+hi,z,.052,.052,.052,tint,M.rail)
 }
 for(let a of [.29,.63,1])bar(x,h+hi*a,s,X,H+hi*a,S,a===1?.051:.026,tint,M.rail);
 if(collide)for(let i=0;i<Math.ceil(d/.75);i++){
  const t=(i+.5)/Math.ceil(d/.75);
  block(mix(x,X,t),mix(h,H,t)+.48,mix(s,S,t),Math.abs(X-x)/Math.ceil(d/.75)+.087,1.27,Math.abs(S-s)/Math.ceil(d/.75)+.087)
 }
}
function roadside(x,w,a,b,lo,hi,base,mat=M.road,col=0xb7b3a9,rails=true){
 const dh=hi-lo,ang=Math.atan2(dh,b-a),d=Math.hypot(dh,b-a),s=(a+b)*.5,y=(lo+hi)*.5;
 box(x,y-.099,s,w,.2,d+.017,col,mat,0,ang);
 if(Math.min(lo,hi)>base+.1)box(x,(Math.min(lo,hi)+base)*.5-.08,s,w,Math.min(lo,hi)-base,b-a,0x928474,M.stone);
 for(let k of [-1,1]){
  const X=x+k*w*.5;
  sheet([[X,base-.15,a],[X,lo-.06,a],[X,hi-.06,b],[X,base-.15,b]],M.clinker,0x928572,[0,0,0,(lo-base)/4,d/4,(hi-base)/4,d/4,0]);
  box(X-k*.24,y+.012,s,.098,.017,d,0xe7e5d9,M.mark,0,ang);
  if(rails)railing(X,a,lo,X,b,hi,Math.ceil(d/2.4))
 }
}
function shrub(x,y,s,r,c=0x5b742f){
 bush(x,y,s,r*1.19,c)
}
function stoneBed(x,s,y,w,d,h=.38,c=0x7c8b44){
 solid(x,y+h/2,s,w,h,d,0x9c9282,M.stone);
 box(x,y+h,s,w+.06,.112,d+.06,0xd4cfc2,M.rough);
 box(x,y+h+.053,s,w-.29,.14,d-.23,c,M.grass);
 ao(x,y,s,w+3.6,d+2.4);
 for(let i=.62;i<w-.3;i+=1.06)shrub(x-w/2+i,y+h+.103,s-d*.5+.52,rand(.63,1.06),i%3>1?0x618037:0x7b8b3b)
}
function classroomTerrace(){
 const y=2*rise;
 box(29,courtY/2-.068,182.5,90,courtY-.136,51,0xa49179,M.stone);
 box(29,courtY-.083,182.5,90,.134,51,0xd6c9b7,M.plaza);
 box(34,(studyY+courtY)/2-.045,186.94,80,studyY-courtY,45.88,0xada18f,M.stone);
 box(34,studyY-.059,186.94,80,.118,45.88,0xc9bfb2,M.paver);
 // 入口前场平整贯通，两块植栽台贴墙收边，红砖环路接入入口。
 flight(links.main,false,false,0xd3cfc6);
 // 宽踏步按石材规格分块，前沿防滑槽在原有鼻石后方。
 for(let i=0;i<links.main[4].length;i++){
  const Z=links.main[4][i],Y=courtY+(i+1)*(studyY-courtY)/links.main[4].length;
  for(let off of [.068,.116])box(34,Y+.001,Z+off,15.986,.007,.018,0x797571,M.detail);
  for(let j=-5;j<=5;j++){
   const X=34+1.352*j+.518*(i%2);
   box(X,Y-.105,Z-.005,.013,.135,.015,0x837f78,M.detail);
   box(X,Y+.002,Z+.22,.012,.006,.355,0x847f77,M.detail)
  }
 }
 place(0,5.88,0,()=>flight(links.behind,true));
 // 后阶在宿舍道路前收住。紧贴东翼和宿舍路的一段与教室地坪同高。
 const rearEdge=links.behind[1], rearWidth=74-rearEdge, rearMid=rearEdge+.5*rearWidth;
 box(rearMid,(studyY+courtY)/2-.046,211.88,rearWidth,studyY-courtY,4,0xa79683,M.stone);
 box(rearMid,studyY-.054,211.88,rearWidth,.108,4,0xb9b5aa,M.paver);
 box(29,courtY/2-.08,210.94,90,courtY-.16,5.89,0x998974,M.stone);
 box(29,courtY-.088,210.94,90,.15,5.89,0xc7bbae,M.plaza);
 box(34,courtY-.047,158.5,80,.116,3,0xddd9ce,M.plaza);
 box(34,studyY+.004,166.45,16.1,.022,4.9,0xc9c7bb,M.plaza);
 box(34,studyY+.013,166.15,15.5,.026,.25,0xb9b6ae,M.slate);
 for(let k of [-1,1]){
  const x=34+24*k;
  box(x,courtY+1.047,162,32,2.162,4,0x998b7c,M.stone);
  box(x,studyY-.042,162,32,.128,4,0x6c8039,M.grass);
  box(x,studyY-.084,160.02,32,.211,.332,0xbfb9ad,M.rough);
  box(x,courtY+.09,159.93,32,.184,.338,0x8f887b,M.rough);
  box(x,studyY+.006,164.32,32,.079,.14,0xdfcfc6,M.rough);
  box(x,studyY+.014,165.221,31.95,.052,1.635,0xad705e,M.plaza);
  for(let i=0;i<6;i++){
   let X=34+k*(9.46+i*5.31);
   box(X,studyY+.066,163,3.18,.144,1.64,0x6c8236,M.grass);
   for(let j=-1;j<=1;j++)shrub(X+j*.91,studyY+.07,163,.94,0x567332);
   box(X,studyY+.072,163.94,3.42,.165,.23,0xb8b0a1,M.rough);
   block(X,studyY+.34,163,3.12,.75,1.72)
  }
  // 入口旁的太阳能路灯、沿墙宣传橱窗和草格停车带。
  for(let X of [34+k*8.08]){
   const count=links.main[4].length;
   for(let i=0;i<count;i++){
    const z=links.main[4][i],d=(links.main[4][i+1]??164)-z,h=(i+1)*(studyY-courtY)/count;
    box(X+k*.071,courtY+h/2,z+d*.5,.283,h+.112,d+.015,0xd8cbb9,M.steps);
    block(X+k*.116,courtY+.37,z+d*.5,.383,h+.77,d+.015)
   }
   solarPole(X+k*.9,159.42,courtY);
   box(X+k*.66,courtY+.22,159.7,.89,.45,.63,0x877f76,M.rough)
  }
  for(let i=0;i<3;i++){
   let X=34+k*(13.15+i*8.04);
   box(X,courtY+1.13,159.84,4.68,1.25,.183,0x4e5858,M.metal);
   box(X,courtY+1.13,159.73,4.5,1.09,.06,0xc8d8d1,M.wall);
   for(let j=-2;j<=2;j++){
    box(X+j*.882,courtY+1.14,159.686,.794,.85,.021,(i+j)%2?0xe4d9bf:0xf2eee1,M.wall);
    box(X+j*.882,courtY+1.47,159.669,.71,.125,.012,i%2===0?0x467698:0x59867d,M.detail)
   }
   box(X,courtY+1.933,159.66,4.94,.126,.49,0x697876,M.metal);
   ao(X,courtY+.059,159.73,6.1,2.07)
  }
  // 西边 16 米以内为石阶上口，草格停车带在楼侧收住。
  box(k<0?21:x,courtY+.024,157.51,k<0?9.93:31.93,.06,4.71,0xa9a88f,M.plaza);
  for(let i=0;i<(k<0?4:12);i++){
   const X=x+14.51-i*2.642;
   box(X,courtY+.063,157.57,.07,.013,4.55,0xe3dbc8,M.mark);
   if(i%3===1){
    box(X,courtY+.102,158.64,1.89,.17,1.91,0xc4bcab,M.rough);
    box(X,courtY+.14,158.64,1.63,.182,1.65,0x667331,M.grass);
    block(X,courtY+.19,158.64,1.81,.39,1.82);
    tree(X,158.64,rand(4.17,6.5),i%2?0x557637:0x3e6028,0,courtY+.16)
   }
  }
  if(k>0)continue;
  const u=34+45*k;
  box(u,courtY+1.047,192.94,10,2.17,41.88,0xa0937a,M.stone);
  box(4,studyY-.05,211.88,20,.10,4,0xb9b5aa,M.paver);
  railing(u-5,179,studyY,u-5,192,studyY,7);
  railing(u+5,164,studyY,u+5,171,studyY,4);
 }
}

function eastWalk(){
 const st=seed;seed=198806;
 const [l,r,y,top,cuts,end]=eastFlight;
 const shade=[0x536337,0x35522c,0x5e632e,0x4f3442,0x405c31];
 // 对齐顶面叶片密度，避免沿斜阶拉长。
 function boxwood(x,y,z,w,h,d,c){
  const n=Math.ceil(d/1.58),span=d/n;
  for(let k=0;k<n;k++)add(hedgeForm,x,y+h*.47,z+span*(k+.5-n*.5),w,h,span+.036,c,M.hedgeLeaf,0,0,0,w*.83,span*.88)
 }
 // 统一高度取样，同时控制踏步、平台和两侧随坡绿篱。
 box(79,y-.031,158.26,10,.092,2.52,0xc7bcb3,M.slate);
 for(let i=0;i<cuts.length;i++){
  let a=cuts[i],b=cuts[i+1]??end,d=b-a,h=treadLevel(eastFlight,a),mid=a+.5*d;
  // 顶阶止于平台起点，避免最后一道石板与平台叠面。
  const last=i===cuts.length-1;
  box(79,.5*(y+h)-.053,mid,10,h-y+.066,last?d:d+.002,0x8c8478,M.stone);
  box(79,h-.032,mid,r-l,.064,last?d:d+.001,d>1?0xafa8a0:i%3?0xc6bdb2:0xb5aaa2,d>1?M.slate:M.steps);
  box(79,h-.023,a+.013,r-l,.043,.066,0xd4cfc7,M.rough);
  for(let j=0;j<2;j++)box(79,h+.003,a+.054+.027*j,r-l,.007,.008,0x827c70,M.rough);
  if(i%6===0||i%6===5)box(79,h+.004,a+.118,r-l,.009,.072,0xdaa640,M.mark);
  if(d>1)for(let q of [l+.14,r-.14]){
   box(q,h+.003,mid,.193,.006,d-.4,0x6e6966,M.slate);
   for(let j=.33;j<d-.19;j+=.069)box(q,h+.009,a+j,.146,.01,.023,0x363c39,M.metal)
  }
  // 侧边入口预留水平通道。
  for(let t of [-1,1]){
   const x=79+t*4.45;
   if(i===11){
    box(x,h-.014,mid,1.104,.033,d+.006,0xb7b0a6,M.paver);continue
   }
   // 左岸花池只在与连桥平接的这一个平台开口。
   clearLanding35If(i===29&&t===-1,()=>{
   const cap=h+.228;
   box(x,h+.09,mid,1.096,.268,d+.005,0xb8a899,M.rough);
   box(x-.464*t,cap,mid,.182,.083,d+.008,0xd2c4b4,M.steps);
   box(x+.081*t,cap-.028,mid,.917,.063,d+.001,0x705337,M.rough);
   block(x,h+.256,mid,1.08,.62,d);
   const n=Math.ceil(d/2.27);
   for(let a1=0;a1<n;a1++){
    const col=shade[(Math.floor(i/6)+(t+1)+a1)%shade.length];
    boxwood(x+.074*t,cap-.044,mid+d*((a1+.5)/n-.5),.95,.435+.019*Math.cos(i+.63*a1),d/n+.12,col)
   }
   })
  }
 }
 // 东坡为树带，地表在树干下与挡墙外沿相接。
 for(let j=7;j<12;j++){
  let a=158+5.236*j,b=a+5.236,z=(a+b)*.5,h=treadLevel(eastFlight,z),v=h-y;
  box(88.97,y+v*.5-.094,z,9.94,v+.1,5.236,0x998a76,M.stone);
  box(88.97,h-.071,z,9.94,.149,5.236,0x726942,M.grass);
  tree(89.796+rand(-.71,1.36),z,rand(8.62,12.4),pick([0x49652d,0x59793d,0x37492a]),1,h);
  for(let a of [-1,1])bush(85.5,h,z+1.16*a,rand(.794,1.581),pick(shade));
  if(j===2||j===6||j===9)solarPole(84.12,h,z+.871)
 }
 // 东门雨棚、门框与两侧花坛贴紧外墙，过街通道与山路平台保持原高。
 place(zhiDX+zhiExtension,0,0,()=>{
 for(let [a,b,c] of [[173,177.46,0x687035],[177.46,185.44,0x455b31],[189.58,193.99,0x554438]]){
  let z=(a+b)*.5;
  solid(73.66,studyY+.183,z,1.662,.39,b-a,0xb4a190,M.rough);
  boxwood(73.69,studyY+.32,z,1.54,.585,b-a-.04,c);
 }
 box(73.24,studyY+2.87,187.46,2.453,.163,4.19,0x465b71,M.metal,0,0,-.153);
 for(let i=0;i<10;i++)box(73.24,studyY+2.966,185.49+i*.441,2.445,.019,.038,0xa6aba8,M.rail,0,0,-.153);
 for(let z of [185.57,189.35])bar(72.23,studyY+2.128,z,74.21,studyY+2.59,z,.035,0x6b6c73,M.rail);
 // 门扇沿通道两侧收起，外铺装延续到长阶平台。
 box(73,studyY+.012,187.46,2.04,.026,3.72,0xb7b1a3,M.paver);
 box(72.17,studyY+2.73,187.46,.156,.451,3.658,0x48646d,M.glass);
 for(let q=0;q<4;q++)box(72.057,studyY+2.748,185.71+q*1.159,.107,.43,.064,0x979ea3,M.metal);
 for(let z of [185.9,189.02])box(68.11,studyY+.025,z,7.98,.021,.186,0x7c7971,M.slate);
 for(const k of [-1,1]){
  const z=187.46+k*1.734;
  box(72.09,studyY+1.4,z,.164,2.8,.095,0xcac4b9,M.metal);
  box(71.287,studyY+1.32,z,1.61,2.62,.084,0xb5b6b3,M.rail);
  box(71.287,studyY+1.49,z,1.44,1.974,.108,0x7f939b,M.glass);
  bar(70.704,studyY+.97,z-k*.091,70.704,studyY+1.6,z-k*.091,.022,0xd5cdc1,M.rail)
 }
 box(72.11,studyY+2.57,187.46,.138,.107,3.531,0xddd9cc,M.metal);
 });
 seed=st
}

// 两段斜翼正面有铝窗，内侧开敞，外廊底部可通行。
// 至学楼 · 日照下的米黄色粉刷、砖红压边与浅色廊内墙。
const H38=Object.freeze({column:0xffe0a2,band:0xf8d598,trim:0x92544b,wall:0xfff9eb,rail:0xbfc5c5});
function courtRail38(l,r,Y,v,top=false){
 const m=(l+r)/2,w=r-l,{band,trim,rail}=H38;
 const h=top?.56:.69;
 box(m,Y+(h-.2)*.5,v,w,h+.2,.197,band,M.zhiPanel);
 box(m,Y+h-.049,v,w,.124,.218,trim,M.zhiPanel);
 box(m,Y+h+.024,v,w,.04,.23,0xdbcec0,M.marble);
 // 廊外侧粉刷压顶与滴水线，雨痕按柱距分段，不穿过立柱。
 box(m,Y+h-.125,v+.101,w,.025,.031,0x80554a,M.rough);
 if(w>1.25){
  const count=Math.max(1,Math.round(w/5.27)),span=w/count;
  for(let k=0;k<count;k++){
   const X=l+(k+.5)*span,a=Math.sin(33*X+6.421*Y+v);
   schoolJoinery.stain(X,Y+h-.125,v+.107,span-.334,.361+.17*a,1);
   if(a>.26)schoolJoinery.stain(X+span*.356,Y+h-.139,v+.111,.213+.207*a,.367+.351*a,1)
  }
 }
 if(!top)block(m,Y+.51,v,w,1.114,.198);
 for(let i of [0,1])box(m,Y+h+.177+i*.201,v,w,i?.053:.039,i?.052:.042,rail,M.zhiFrame);
 const n=Math.ceil(w/2.36);
 for(let i=0;i<n;i++)box(l+.083+i*w/n,Y+h+.187,v,.041,.369,.049,0x898d8b,M.zhiFrame)
}
function courtPier38(x,y,v,h){
 solid(x,y+h/2+.533,v,.442,h+1.14,.465,H38.column,M.zhiPanel);
 box(x,y+h+1.128,v,.471,.08,.486,0xddd1be,M.marble);
 box(x,y+.254,v,.458,.548,.486,0xb1a790,M.marble);
 box(x,y+.551,v,.469,.042,.496,0xc0b69f,M.marble);
 schoolJoinery.stain(x,y+h+1.078,v+.242,.422,.728+.322*Math.sin(17*x),1);
 // 隔柱布置落水管，管背距柱边有限，不占走廊净宽。
 if(Math.sin(x*1.421+v*3.81)>.408){
  const u=x+.149,t=v+.321;
  bar(u,y+.291,t,u,y+h+.877,t,.055,0xb59c73,M.rail);
  bar(u,y+h+.853,t,u,y+h+1.024,v+.194,.054,0xbda882,M.rail);
  bar(u,y+.306,t,u,y+.171,t+.113,.057,0x99876b,M.rail);
  for(let step=.291;step<h;step+=levelH){
   const H=y+step;
   tube(u,H,t,.068,.093,0x996f55,M.metal);
   box(u,H,t-.056,.076,.054,.097,0xb69c79,M.metal)
  }
 }
}
function courtBay38(x,Y,w,i,j){
 const {wall,rail}=H38,p=6.42,k=(i+j*3)%7,door=i%2===0;
 // 内侧墙裙、灰蓝色金属门、上亮与通风窗
 box(x,Y+1.88,p-.008,w,3.58,.041,wall,M.zhiPanel);
 box(x,Y+.421,p+.014,w,.822,.032,0xe1dbcc,M.zhiPanel);
 box(x,Y+.091,p+.039,w,.188,.044,0x8a8780,M.rough);
 const X=x+(door?-.64:0),W=door?w-2.01:w-1.22;
 box(X,Y+2.067,p+.034,W+.142,1.961,.075,0x7b7970,M.rough);
 box(X,Y+2.07,p+.085,W-.027,1.831,.066,[0x697e82,0x758d90,0x597078,0x808c87][k%4],M.glass);
 const panes=door?3:4;
 for(let q=0;q<=panes;q++)box(X+W*(q/panes-.5),Y+2.076,p+.144,.047,1.898,.075,0xd2d2c8,M.zhiFrame);
 for(let b of [1.127,2.463,3.008])box(X,Y+b,p+.148,W+.08,.064,.084,0xd9d8ce,M.zhiFrame);
 for(let q=1;q<panes*5;q++)if(q%5!==0)box(X+W*(q/(panes*5)-.5),Y+2.07,p+.182,.019,1.848,.027,0x9b9c95,M.detail);
 box(X,Y+1.071,p+.103,W+.181,.079,.325,0xe1d8c7,M.marble);
 // 滑窗下边双槽，通风窗的深浅与墙面分层，栅栏背后的局部阴影。
 box(X,Y+1.142,p+.204,W+.037,.035,.038,0x8f8b80,M.detail);
 box(X,Y+3.053,p+.115,W+.163,.089,.244,0xe6ddce,M.marble);
 box(X,Y+2.958,p+.117,W-.018,.038,.033,0x60605a,M.rough);
 box(X,Y+1.025,p+.181,W+.072,.023,.077,0x7e7d72,M.detail);
 if(k%3===0)schoolJoinery.stain(X,Y+1.023,p+.04,W+.164,.178+.035*k,1);
 if(door){
  const d=x+w/2-.803;
  box(d,Y+1.521,p+.063,1.187,3.044,.092,0x888d86,M.rough);
  box(d,Y+1.238,p+.111,1.031,2.462,.032,[0xd1d3c8,0xc5c9be,0xbbc2b8,0xcdcdc1][(k+j)%4],M.wall);
  box(d,Y+2.734,p+.109,1.019,.459,.024,0x495958,M.glass);
  for(let b=-3;b<=3;b++)box(d+b*.129,Y+2.732,p+.145,.023,.471,.035,rail,M.detail);
  box(d,Y+1.875,p+.156,.719,.536,.029,0x536265,M.glass);
  box(d-.387,Y+1.113,p+.196,.173,.04,.072,0xb49f7c,M.zhiFrame);
  box(d,Y+3.229,p+.083,.421,.163,.037,0x355978,M.zhiFrame);
  // 防踢板、铰链与门压边，保留原亮窗和标牌位置。
  box(d,Y+.163,p+.131,.971,.214,.021,0xb3b7ad,M.metal);
  box(d,Y+2.472,p+.136,1.064,.04,.067,0xb1b4ad,M.zhiFrame);
  box(d-.429,Y+1.064,p+.147,.083,.208,.033,0x727165,M.detail);
  for(const z of [.271,2.142])tube(d+.496,Y+z,p+.141,.021,.159,0x8a8a7e,M.detail);
  box(d,Y+1.877,p+.148,.795,.62,.031,0xa6aca4,M.detail)
 }else if(k<4){
  const a=x-w/2+.288;
  box(a,Y+1.89,p+.05,.429,.712,.047,0xe7e5da,M.wall);
  box(a,Y+2.171,p+.081,.41,.11,.019,k%2?0x546d85:0x98473b,M.detail);
  for(let t=0;t<5;t++)box(a,Y+2.013-t*.071,p+.081,t===4?.22:.318,.022,.015,0x7e7971,M.detail)
 }
 box(x,Y+3.527,8.161,1.26,.073,.219,0xafa998,M.zhiFrame);
 box(x,Y+3.481,8.161,1.21,.025,.174,0xf8f5df,M.marble);
 // 沿教室墙面的明装线管，在灯位分支，支架和端盖使用非发光面。
 box(x,Y+3.429,p+.058,w,.052,.078,0xb7ad9d,M.metal);
 box(x,Y+3.523,7.249,.031,.035,1.656,0xb4b0a7,M.detail);
 for(const u of [-.63,.63])box(x+u,Y+3.507,8.161,.046,.097,.219,0x9a958a,M.detail)
}
function courtDeck38(l,r,j,Y,bias=0,surface=M.slate){
 const m=(l+r)*.5,w=r-l;
 box(m,Y-.113+bias,8.178,w,.234,3.68,0xe2dace,surface);
 box(m,Y-.238+bias,8.178,w,.029,3.681,0xf2eddf,M.turn);
 box(m,Y-.267,9.916,w,.262,.314,H38.band,M.zhiPanel);
 box(m,Y-.394,10.013,w,.031,.132,0xaf935f,M.rough);
 box(m,Y-.361,9.719,w,.051,.114,0x99794c,M.rough);
 if(j){
  block(m,Y-.114,8.178,w,.236,3.68);
  floor(m,8.178,w,3.68,Y+.009);
  box(m,Y+.009+bias,9.532,w,.009,.072,0x868481,M.slate);
  if(surface!==M.slate)for(let x=l+.8;x<r;x+=1.632)box(x,Y+.008+bias,8.167,.014,.006,3.477,0xacaaa1,M.detail)
 }
}
function portalDeck38(){
 const y=studyY,v=167.30;
 box(34,y+19.241,175.554,13.62,.115,3.707,0xf2eddf,M.turn);
 // 下穿门厅上部的四层连廊与斜翼内廊同高通铺。
 place(0,v,0,()=>{
  for(let j=1;j<5;j++){
   const Y=y+levelH*j;
   courtDeck38(28.38,40.86,j,Y,-.007);
   courtRail38(29.29,40.86,Y,9.956);
   for(const x of [31.71,36.29])box(x,Y+3.456,8.112,1.26,.079,.218,0xf4eddb,M.marble)
  }
  for(const x of [38.52])courtPier38(x,y,9.975,5*levelH);
  // 入口中线下方留空，两侧的柱子只落在门洞两边。
  for(const x of [27.165,40.842]){
   solid(x,y+9.65,3.13,.442,19.3,6.269,H38.wall,M.zhiPanel)
  }
 })
}
function elbow38(y){
 // 东翼内角：四层屋面与两边的五楼走廊都直接相通。仅在临空边缘做护栏。
 const h=levelH*4;
 for(let j=1;j<=4;j++){
  const Y=y+j*levelH;
  box(85.084,Y-.13,181.096,3.986,.251,2.741,0xe1d8ca,M.marble);
  if(j<4){
   floor(85.084,181.096,3.986,2.741,Y+.009);
   block(85.084,Y-.13,181.096,3.986,.251,2.741)
  }else box(85.086,Y+.095,181.11,4.056,.121,2.838,0xb6b2ad,M.rough);
  place(83.178,180.316,PI/2,()=>courtRail38(0,2.161,Y,0,j===4))
 }
 // 校门一侧低翼的尽端与东廊共用墙体和封边。
 solid(90.613,y+h*.5,180.743,7.263,h,3.477,H38.wall,M.zhiPanel);
 box(90.97,y+h+.058,180.708,8.127,.188,3.517,0xaba9a6,M.rough);
 solid(94.581,y+h*.5,180.048,.84,h,4.833,H38.band,M.zhiPanel);
 for(let j=0;j<4;j++){
  const Y=y+j*levelH;
  box(86.928,Y+1.86,181.18,.165,3.682,2.559,H38.wall,M.zhiPanel);
  box(86.819,Y+.491,181.16,.069,.974,2.596,0xd8d0be,M.wall);
  box(94.99,Y+3.66,180.035,.081,.232,4.915,H38.trim,M.zhiPanel)
 }
 solid(68.753,y+h+1.936,170.55,.281,3.867,6.529,H38.band,M.zhiPanel);
 // 前楼端口不设横栏，原两侧立柱保留。在转角外沿续上女儿墙。
 const Y=y+h;
 place(95.05,172.47,PI/2,()=>courtRail38(0,10.01,Y,0,true));
 block(95.05,Y+.554,177.472,.209,1.151,10.04);
 block(83.178,Y+.554,181.379,.211,1.151,2.27);
 // 斜面收头与两段屋顶之间的三角缺口。收低衔接处，避免与斜翼共面。
 box(94.26,Y-.048,175.805,1.631,.209,6.594,0xaca8a6,M.rough);
 for(const [x,z,w,d,top] of [[94.26,175.805,1.631,6.594,.057],[85.086,181.11,4.056,2.838,.156],[90.97,180.708,8.127,3.517,.152]]){
  floor(x,z,w+.012,d+.022,Y+top);
  block(x,Y-.077,z,w,.182,d)
 }
 box(68.794,y+h+4.121,172.322,.206,.699,10.073,H38.band,M.zhiPanel)
}

function classFace(from,z,to,Z,n,levels=5){
 const a=Math.atan2(Z-z,to-from),w=Math.hypot(to-from,Z-z),y=studyY;
 place((from+to)/2,(z+Z)/2,a,()=>{
  const h=levelH*levels,c=H38.band,span=w/n,west=from===1,short=levels===4;
  solid(0,y+h/2,3.26,w+.048,h,6.32,c,M.wall);
  zones.push([0,3.26,w,6.32,'facade']);
  box(0,y+.21,3.205,w+.086,.44,6.376,0x817972,M.rough);
  // 屋顶卷材、女儿墙和铝合金压条
  box(0,y+h+.016,4.96,w+.11,.159,10.07,levels<5?0xaca8a6:0x37393d,M.rough);
  if(short){
   // 斜向短翼顶面沿自己的局部坐标形成一整块步行面，外沿随内院转角折回。
   floor(0,4.96,w+.11,10.07,y+h+.096);
   block(0,y+h-.087,4.96,w+.11,.211,10.07);
   block(0,y+h+.547,.088,w+.019,1.124,.198);
   block(-w/2+8.285,y+h+.547,9.886,16.57,1.124,.198)
  }
  for(const s of [.526,9.449]){
   // 内侧铝合金压条止于转折柱，通道内不保留悬空的矮横杆。
   const cut=short&&s>9;
   box(cut?-w/2+8.165:0,y+h+.251,s,cut?16.33:w+.101,.067,.069,0xadbfc0,M.zhiFrame);
   for(let i=0;i<(cut?3:n);i++)box(-w*.5+(i+.5)*span,y+h+.161,s,.139,.133,.222,0x958c81,M.rough)
  }
  for(let sw=-w/2+1;sw<w/2-.3;sw+=2.15){
   box(sw,y+h+.108,4.946,.039,.021,9.493,levels<5?0xb1afad:0x686769,M.rough)
  }
  courtRail38(-w/2,w/2,y+h,.088,true);
  courtRail38(west?-w/2+21.5:-w/2,short?-w/2+16.58:w/2,y+h,9.886,true);
  for(let j=0;j<levels;j++){
   const Y=y+j*levelH;
   box(0,Y+3.704,3.165,w+.033,.219,6.402,0xfff2de,M.marble);
   if(j===levels-1)box(0,Y+3.59,8.212,w,.11,3.584,0xf2eddf,M.turn);
   if(j){
    courtDeck38(-w/2,w/2,j,Y,short?-.013:0,M.slate);
    if(west){
     courtRail38(-w/2+13.09,-w/2+13.386,Y,9.957);
     courtRail38(-w/2+21.53,w/2,Y,9.957);
    }else if(short) courtRail38(-w/2+.97,-w/2+16.55,Y,9.957);
    else courtRail38(-w/2,w/2-(j===4?0:.97),Y,9.957)
   }
   for(let i=0;i<n;i++){
    if(west&&!i){
     courtBay38(-w/2+.5*span,Y,span,1,j);
     if(!j){
      box(0,Y+.014,8.21,w,.033,3.581,0xdedacd,M.paver);
      floor(0,8.21,w,3.58,Y+.03)
     }
     continue
    }
    const x=-w/2+span*(i+.5),d=span-.91;
    const shade=pick([0x759599,0xa8b2b3,0x899ba7,0x6e9295,0xbcbdb8,0x8ab0bd]);
    box(x,Y+2.06,.044,d+.14,2.355,.16,0x675f57,M.rough);
    opening(x,Y+2.06,-.029,d,2.19,shade,false,-1,j>0);
    box(x,Y+3.238,-.056,d+.218,.102,.355,0xf3e9e1,M.marble);
    box(x,Y+.886,-.088,d+.247,.104,.374,0x988e83,M.rough);
    // 窗扇错开，内有部分窗帘，窗下留有排水旧痕。
    if((i*8+j*9+n)%6<2){
     const q=x+d*.334*(j%2===0?1:-1);
     box(q,Y+1.721,-.11,d*.295,1.383,.041,0x373c3d,M.wall);
     box(q-d*.142,Y+1.725,-.168,.051,1.421,.081,0xc7c4bb,M.metal)
    }
    if(j===0)for(let r=-6;r<=6;r++)box(x+r*d/14,Y+2.053,-.225,.025,2.24,.036,0x837d77,M.detail);
    for(let k of [-1,1]){
     const len=rand(.143,.67),rain=rand(.063,.136);
     schoolJoinery.stain(x+k*d*.454,Y+.845,.091,.26+rain,len+.084);
     if(k<0)schoolJoinery.stain(x,Y+.855,.09,d+.184,.265+.43*len)
    }
    if(!short||i<4)courtBay38(x,Y,span,(west?i+1:i),j);
   }
  }
  for(let i=0;i<=n;i++){
   const x=-w/2+i*span;
   solid(x,y+h*.5+.42,-.26,.48,h+.87,.96,H38.column,M.zhiPanel);
   box(x-.263,y+h*.5,-.27,.093,h,.83,0xe3c894,west?M.zhiPanel:M.rough);
   box(x,y+h+.89,-.23,.584,.103,1.13,0xc6b8aa,M.marble);
   if(i<n&&(!west||i))for(let j=1;j<levels;j++)box(x+span*.5,y+j*levelH-.118,.078,span-.24,.19,.129,H38.trim,M.zhiPanel);
   if(i%3===0&&(!west||i>0))drainLine(x+.356,y,-.287,h+.063,-1,.443);
   if(i<n&&i%3===1){
    for(let j of [2,4])if(j<levels)condenser(x+span*.5-.37,y+j*levelH+.417,.087,-1)
   }
   if((!short||i>0&&i<=3)&&(!west||i>=4))courtPier38(x,y,9.978,h);
   if(i<n&&(!west||i>0)){
    const q=x+span*.5;
    const set=west?1:.6;
    box(q,y+.067,-1.14*set,span-.25,.157,1.325*set,0x778434,M.grass);
    box(q,y+.117,-1.852*set,span-.18,.237,.116,0xc6b39b,M.rough);
    const patchColor=pick([0x697f2b,0x708139,0x829638,0x677536]);
    hedge(q,y+.123,-1.13*set,span-.58,1.124*set,patchColor)
   }
  }
  if(west){
   innerFlight(w,h,y);
   place(-w/2,0,0,()=>{westArc38(y);westHall40(y,span)})
  }
  ao(0,y,.19,w+2,2.51);ao(0,y,9.36,w+2,5.55)
 })
}
function schoolPortal(){
 const x=34,y=studyY,z=167.30;
 // 影像未给出门厅内部，门洞采用开放式底层通道。
 solid(x,y+11.61,z+3.21,13.72,15.38,6.42,H38.wall,M.zhiPanel);
 zones.push([x,z+3.21,13.72,6.42,'facade']);
 // 在窗框后按真实分格分开玻璃，保留框内边缘及各扇独立的帘布。
 for(let i=-4;i<4;i++)for(let f=0;f<4;f++){
  const x0=x+1.13*(i+.5);
  box(x0,y+5.86625+3.8225*f,z-.051,1.13,3.8225,.34,0x91a5b1,M.glass)
 }
 for(const k of [-1,1])box(x+k*5.67,y+11.6,z-.051,2.3,15.29,.34,0x91a5b1,M.glass);
 box(x,y+3.862,z+2.237,13.647,.218,8.066,0xbdb1a3,M.rough);
 box(x,y+.007,z+4.167,7.19,.048,11.58,0xc9baa8,M.slate);
 for(let j=0;j<4;j++){
  box(x,y+3.719,z+.247+j*2.36,2.218,.06,.32,0xf2ede0,M.lit);
  box(x,y+.029,z+.56+j*2.39,7.11,.019,.107,0x877a6f,M.rough)
 }
 for(let k of [-1,1]){
  const X=x+k*5.72;
  solid(x+k*5.235,y+1.937,z+3.209,3.449,3.898,6.42,H38.wall,M.zhiPanel);
  box(x+k*5.19,y+1.956,z-.08,3.45,3.838,.211,0x758891,M.glass);
  for(let i=0;i<4;i++)box(x+k*(3.511+i*1.093),y+1.942,z-.218,.067,3.861,.087,0xd0ccc2,M.metal);
  box(x+k*5.22,y+2.787,z-.228,3.442,.068,.063,0xd8d8cc,M.metal);
  box(x+k*3.48,y+.473,z+3.201,.16,.978,6.42,0x817970,M.marble);
  for(let j=0;j<3;j++)box(x+k*3.41,y+1.876,z+.418+2.22*j,.15,3.84,.109,0x978c7e,M.rough);
  for(let j=0;j<3;j++)box(x+k*3.419,y+1.94,z+1.46+2.219*j,.188,1.366,1.71,j%2?0x557674:0x879096,M.metal);
  tube(X,y+2.61,z-.86,.413,5.22,0x995d40,M.marble,.413,44);
  tube(X,y+.107,z-.86,.51,.235,0x787164,M.rough,.46,44);
  tube(X,y+.242,z-.86,.474,.053,0xa48e77,M.marble,.437,44);
  tube(X,y+3.67,z-.86,.428,.183,0x86523e,M.marble,.526,44);
  for(let j of [.321,3.525])tube(X,y+j,z-.86,.426,.038,0x7f594c,M.metal,.426,44);
  for(let f of [.124,1.152,1.284])box(x+k*5.165,y+f,z-.206,3.298,f<1?.136:.049,.034,0xb6bab4,M.metal);
  for(let f of [.314,2.573]){
   box(x+k*3.229,y+f,z-.249,.168,.201,.074,0x91918d,M.metal);
   box(x+k*3.227,y+f,z-.283,.073,.218,.054,0xb5b8b1,M.metal)
  }
  block(X,y+2.61,z-.86,.818,5.24,.818);
  for(let i=0;i<2;i++){
   // 四盆栽植高度和分枝点分开指定，位置保持在既有花盆碰撞范围内。
   const U=X+k*(.95+.85*i),id=i+(k>0?2:0);
   const [dz,h,q,w,v,offset,tint,clay]=[
    [.033,.651,.96,.759,1.002,.067,0x537440,0xbe7455],
    [-.061,.566,.899,.998,.458,-.09,0x7b9445,0xa55e47],
    [-.065,.611,.987,1.034,.578,.039,0x5e843c,0xae6551],
    [.056,.678,.935,.648,.965,-.054,0x406a43,0x96533c]
   ][id],V=z-1.61+dz,Y=y+.019+h;
   clayVessel48(U,y+.019,V,.434*q,h,clay);
   if(id===3){
    rosette48(U,Y-.058,V,.59,1.178,2.51)
   }else if(id===0){
    // 留出可见的主干，沿弯曲侧枝分置三团叶冠。
    branch(U,Y-.063,V,U+.089,Y+.916,V+.034,.056);
    for(const [u,t,z0,size,tone] of [[-.158,.422,-.099,.63,0x657e46],[.233,.61,.052,.58,0x466839],[.074,.858,.034,.498,0x809345]]){
     branch(U+.05,Y+t-.236,V,U+u,Y+t+.044,V+z0,.024);
     gardenClump32(U+u,Y+t,V+z0,size,size*.737,size*.854,tone)
    }
   }else{
    gardenClump32(U+offset,Y-.058,V,w,v,.739,tint);
    gardenClump32(U-offset*2.73,Y-.026,V-.148,.483,.31,.478,0x88a54f);
    if(id===2)rosette48(U+.093,Y-.053,V-.079,.521,.863,4.11)
   }
   ao(U,y+.021,V,1.222,1.242);
   block(U,y+.44,z-1.61,.714,.906,.714)
  }
  box(x+6.87*k,y+10,z-.14,.6,20.3,1.03,0xfffbf0,M.wall);
  box(x+5.67*k,y+12.14,z-.92,2.19,14.98,1.9,0xedcb91,M.wall);
  box(x+4.53*k,y+12.14,z-1.023,.158,12.9,1.53,0xbda99b,M.rough)
 }
 box(x,y+5.025,z-.89,13.48,2.118,1.97,0xe4bc7f,M.wall);
 box(x,y+18.75,z-.89,13.48,1.82,1.97,0xefd29b,M.wall);
 box(x,y+19.66,z-.9,13.69,.15,2.1,0xd5ccc4,M.rough);
 box(x,y+19.751,z-.918,13.417,.044,1.826,0x464345,M.rough);
 box(x,y+19.812,z-1.929,13.624,.182,.116,0xbdb1a8,M.zhiPanel);
 for(let j=-4;j<=4;j++){
  box(x+1.13*j,y+12.04,z-.52,.116,11.6,.32,white,M.zhiFrame);
  box(x,y+12.04+1.29*j,z-.51,9.16,.108,.27,0xe2e0d6,M.zhiFrame)
 }
 add(new T.TorusGeometry(3.91,.105,12,168),x,y+12.04,z-.874,1,1,1,0xcdad6c,M.metal);
 add(new T.TorusGeometry(3.921,.068,10,168),x,y+12.04,z-.953,1,1,1,0xffe2a0,M.metal);
 for(let k of [-1,1]){
  for(let j of [4.383,5.26]){
   box(x+j*k,y+5.017,z-1.913,.511,.47,.127,0xc9b6a6,M.rough);
   box(x+j*k,y+5.019,z-1.985,.375,.333,.038,0xf2decb,M.wall)
  }
  box(x+k*4.386,y+12.036,z-.824,.092,11.703,.262,0xcec4b6,M.rough);
  box(x+k*4.273,y+12.036,z-.968,.132,11.773,.238,0xc8bbae,M.metal);
  for(let j of [6.132,17.925])box(x+k*2.172,y+j,z-.907,4.456,.158,.469,0xbfae9c,M.marble)
 }
 for(let j of [7.694,11.545,15.4])box(x,y+j,z-.2,8.941,.362,.309,0x827b72,M.rough);
 for(let j of [6.99,11.192,15.386])for(let k of [-1,1])box(x+4.752*k,y+j,z-1.868,.026,3.038,.048,0xd4b9a7,M.rough);
 // 门厅圆窗外侧是一圈抬离幕墙的压边。其后补上金属托架和遮阴窗洞。
 for(let i=0;i<12;i++){
  const angle=i*PI/6,X=x+Math.cos(angle)*3.918,Y=y+12.04+Math.sin(angle)*3.918;
  box(X,Y,z-.533,.082,.079,.607,0x7c807d,M.metal)
 }
 for(let side of [-1,1]){
  const a=x+side*4.521;
  box(a,y+11.965,z-1.079,.153,11.644,1.38,0xb19782,M.rough);
  box(a-side*.067,y+11.962,z-1.747,.054,11.643,.129,0xf0e9de,M.marble);
  box(x+side*5.692,y+12.084,z-1.899,.038,11.686,.031,0xc6a695,M.rough);
  schoolJoinery.stain(x+side*5.728,y+19.506,z-1.886,2.111,1.062);
  for(let j=0;j<3;j++)box(a-side*.087,y+7.702+j*3.858,z-.864,.056,.103,1.2,0x9b887b,M.cornice)
 }
 for(const l of [6.12,17.911]){
  box(x,y+l,z-1.266,9.1,.112,1.321,0xd2baaa,M.rough);
  box(x,y+l-.043,z-1.924,9.212,.091,.099,0xe8dfce,M.marble);
  box(x,y+l-.093,z-1.894,9.209,.041,.108,0x867e75,M.cornice)
 }
 for(const a of [-3.023,0,3.023]){
  schoolJoinery.stain(x+a,y+5.988,z-1.889,3.09,.638+.152*Math.cos(a*3.49));
  schoolJoinery.stain(x+a,y+19.554,z-1.889,3.09,.773+.117*Math.sin(a*3.699))
 }
 // 至学楼的深色窗套、浅金圆饰与门厅。
 for(let k of [-1,1]){
  box(x+k*4.506,y+12.04,z-1.981,.463,12.026,.311,0x865951,M.wall);
  box(x,y+12.04+k*5.938,z-1.98,9.469,.442,.297,0x865951,M.wall);
  box(x+k*3.239,y+1.481,z+.516,.081,2.916,1.359,0x79979e,M.glass);
  for(let h of [.06,1.15,2.912])box(x+k*3.239,y+h,z+.516,.111,.084,1.405,0xd7ddd6,M.metal);
  box(x+k*3.239,y+1.481,z-.195,.111,2.916,.085,0xd7ddd6,M.metal);
  tube(x+k*3.156,y+1.214,z-.018,.025,.614,0xe5d0ab,M.metal)
 }
 box(x,y+3.476,z-.166,6.998,.96,.133,0x81a1aa,M.glass);
 box(x,y+2.982,z-.228,7.047,.122,.124,0xdbddd7,M.metal);
 for(let i=-3;i<=3;i++)box(x+i*1.071,y+3.461,z-.267,.056,.936,.072,0xdadbd4,M.metal);
 sign(x+.018,y+5.045,z-1.924,8.638,1.712,'至  学  楼',null,'#88542e',0,false,true);
 sign(x,y+5.07,z-1.972,8.638,1.712,'至  学  楼',null,'#603928',0,false,true);
 box(x,y+4.105,z-1.96,13.56,.127,.298,0xb8a08d,M.marble);
 box(x,y+3.94,z-1.84,13.451,.165,.245,0x52423d,M.rough);
 for(let j=1;j<5;j++){
  const Y=y+j*levelH;
  box(x,Y+2,z+6.455,11.78,1.924,.132,0x8e999d,M.glass);
  box(x,Y+2.501,z+6.573,11.794,.069,.126,0xe4ded3,M.zhiFrame);
  for(let i=-5;i<=5;i++)box(x+i*1.13,Y+2,z+6.549,.077,1.99,.11,0xece3da,M.metal)
 }
 ao(x,y,z-.9,18,5);
 box(x,y+19.401,z+5,14,.219,10.45,0x444345,M.rough);
 box(x,y+19.642,z+10.022,14.174,.54,.36,H38.band,M.zhiPanel);
 box(x,y+19.927,z+10.013,14.18,.083,.39,0xded7cc,M.metal);
 for(let i=-3;i<=3;i++)box(x+i*2.04,y+19.521,z+4.844,.042,.026,9.907,0x696a69,M.rough);
 for(let k of [-1,1])box(x+k*6.51,y+19.996,z+4.91,.134,.112,9.813,0x8ca7aa,M.metal)
}

// 两侧外置折返梯与敞廊，楼板和台阶的碰撞面与实际高度一致。
// 中庭的两座开放式楼梯与一座室内共用一套台阶、半层平台、扶手和步行表面。
// 沿原梯段方向不移动梯口，进深扩大到 4.46，单跑宽 2.12。
// 从圆廊进入左转。梯井在建筑内，近院的山墙整面封闭，采光开在转角。
function westCase41(y){
 const {rail,wall,band,trim}=H38, skin=M.zhiPanel,al=M.zhiFrame,story=levelH;
 const W=7.92,B=188.552,F=192.979,m=(B+F)/2,H=story*5;
 const wallBox=(x,Y,s,w,h,d,color=band)=>box(-x,Y,s,w,h,d,color,skin);
 // 两侧端墙，外立面与浅色室内抹灰分别收口。
 for(const [x,k] of [[-.019,-1],[7.949,1]]){
  solid(-x,y+H/2,m,.23,H,F-B+.239,band,skin);
  wallBox(x-k*.124,y+H/2,m,.028,H,F-B-.113,wall);
  wallBox(x+k*.119,y+.195,m,.039,.393,F-B+.24,0x969585);
 }
 // 接走廊一侧只保留同层梯口。上部梁和楼梯间内侧的管线不侵占通道。
 solid(-4.97,y+H/2,F,6.032,H,.218,wall,skin);
 wallBox(1.917,y+H/2,F,.133,H,.282,0xe1ceaa);
 wallBox(.029,y+H/2,F,.16,H,.283,0xe1ceaa);
 // 临院面朝向半层楼梯的端部开实窗，连续楼层线绕过转角。
 const pane=setMat(std({metalness:.08,roughness:.27,transparent:true,opacity:.29,depthWrite:false}),{nocast:true,reach:161});
 block(-3.96,y+H*.5,B,8.065,H,.227);
 for(let j=0;j<5;j++){
  const Y=y+j*story;
  const aperture=(a,b,bt,tp)=>{
   if(b>a&&tp>bt){
    wallBox((a+b)*.5,Y+(bt+tp)/2,B,b-a,tp-bt,.219);
    wallBox((a+b)*.5,Y+(bt+tp)/2,B+.115,b-a,tp-bt,.026,wall)
   }
  };
  const left=.238,right=1.824,low=j===4?1.294:.869,high=j===4?2.968:2.51;
  aperture(.06,left,0,story);aperture(right,7.887,0,story);
  aperture(left,right,0,low);aperture(left,right,high,story);
  const mid=(left+right)/2,w=right-left,ht=high-low;
  box(-mid,Y+(high+low)/2,B,w,ht,.014,0x709598,pane);
  for(const X of [left,mid,right])box(-X,Y+(high+low)/2,B-.005,.052,ht,.103,0xc4cbc6,al);
  for(const h of [low,high-.402,high])box(-mid,Y+h,B,w,.049,.093,0xdadcda,al);
  box(-mid,Y+low-.033,B-.042,w+.142,.075,.352,0xc8bca9,M.marble);
  // 小窗内退，窗底扶手与踏步分离。
  bar(-.177,Y+1.062,B+.177,-1.897,Y+1.062,B+.177,.026,rail,al);
  wallBox(.954,Y+3.406,F,1.957,.924,.226,wall);
  wallBox(4.941,Y+.424,F+.116,6.063,.831,.038,0xe3decf);
  wallBox(4.941,Y+.103,F+.139,6.063,.196,.048,0x88847c);
  wallBox(4.941,Y+.86,F+.139,6.063,.039,.051,0xa7aaa0);
  for(const h of [.089,.85]){
   wallBox(.113,Y+h,m,.041,h<.1?.176:.034,4.214,0xb9b4a8)
  }
  // 各楼层数字牌。休息平台设短灯管。
  const p=j+1;
  const sign41=setMat(std({map:texture(128,144,g=>{
   g.fillStyle='#375565';g.fillRect(0,0,128,144);
   g.fillStyle='#fffcf3';g.font='bold 86px sans-serif';g.textAlign='center';g.fillText(String(p),64,102);
  })}),{nocast:true,reach:51});
  box(-2.219,Y+1.763,F+.139,.369,.402,.073,0xb6b5a7,al);
  add(quad,-2.219,Y+1.763,F+.181,.33,.37,1,0xffffff,sign41,PI);
  box(-.972,Y+3.526,m,1.239,.073,.249,0xa3a49e,al);
  box(-.972,Y+3.471,m,1.097,.047,.188,0xf5f4dc,M.lit);
  if(j<4){
   box(-7.761,Y+4.799,m,.095,.204,1.156,0x949795,al);
   box(-7.695,Y+4.799,m,.058,.153,1.033,0xfffbe3,M.lit)
  }
  if(j){
   wallBox(3.963,Y-.11,B-.129,8.246,.159,.067,0xe9d6b2);
   for(const x of [-.161,8.097])wallBox(x,Y-.11,m,.068,.159,4.738,0xe9d6b2)
  }
 }
 // 屋顶与相邻女儿墙同高，不留原外梯的挑梁或露台。
 box(-3.961,y+H-.101,m,8.288,.235,4.846,0xe7e2d9,M.turn);
 box(-3.961,y+H+.038,m,8.316,.116,4.781,0x454347,M.rough);
 wallBox(3.961,y+H+.254,B,8.238,.517,.243);
 for(const x of [-.013,7.932])wallBox(x,y+H+.254,m,.221,.517,4.591);
 for(const ht of [.614,.808]){
  bar(.028,y+H+ht,B,-7.993,y+H+ht,B,.021,rail,al);
  for(const x of [-.013,7.932])bar(-x,y+H+ht,B,-x,y+H+ht,F,.021,rail,al)
 }
 for(let i=0;i<=4;i++)tube(-i*W/4,y+H+.66,B,.024,.372,rail,al);
 for(const x of [-.013,7.932])for(let j=1;j<=2;j++)tube(-x,y+H+.66,B+j*(F-B)/2,.024,.372,rail,al);
}

function switchback(l,k,enclosed=false){
 const y=studyY,X=t=>l+k*t,{column,band,trim,wall,rail}=H38;
 const outside=188.68,inside=192.84,mid=190.8;
 const ledge=(x,Y,s,w,h,d,col=band)=>box(x,Y,s,w,h,d,col,M.zhiPanel);
 // 在半层平台周围延续两根不锈钢管，楼层端开口接敞廊。
 function guard(a,b,c,d,Y,n){
  const x=X((a+c)*.5),s=(b+d)*.5,w=Math.abs(c-a)+.17,h=Math.abs(d-b)+.17;
  ledge(x,Y+.255,s,w,.663,h);
  ledge(x,Y+.65,s,w+.012,.133,h+.012,trim);
  ledge(x,Y+.724,s,w+.042,.03,h+.042,0xddd4bb);
  block(x,Y+.52,s,w,1.152,h);
  for(const H of [.881,1.068])bar(X(a),Y+H,b,X(c),Y+H,d,H>1?.032:.018,rail,M.rail);
  for(let i=0;i<=n;i++){
   const u=i/n;
   tube(X(mix(a,c,u)),Y+.897,mix(b,d,u),.022,.35,rail,M.rail)
  }
 }
 if(!enclosed)for(const a of [.103,7.814]){
  solid(X(a),y+10.258,188.7,.427,20.61,.432,column,M.wall);
  ledge(X(a),y+.322,188.7,.462,.693,.463,0xb1a591);
  ledge(X(a),y+20.593,188.7,.476,.074,.499,0xe6ddc5);
 }
 for(let j=0;j<=8;j++){
  const Y=y+j*(levelH/2),odd=j%2,a=odd?6.96:.96,center=X(a);
  box(center,Y-.127,mid,1.922,.256,4.456,wall,M.wall);
  box(center,Y+.003,190.749,1.921,.018,4.35,0xe0d8c7,M.marble);
  if(j)block(center,Y-.117,mid,1.925,.256,4.464);
  floor(center,mid,1.924,4.465,Y+.012);
  if(!enclosed)guard(a-.874,outside,a+.874,outside,Y,1);
  if(!enclosed)guard(odd?7.833:.087,outside,odd?7.833:.087,inside,Y,3);
  if(odd&&!enclosed)guard(6.075,inside,7.833,inside,Y,1);
  if(j===8){
   // 五层上踏步不再向上继续，封住梯井一侧的边缘。
   guard(1.862,outside,1.862,190.78,Y,2);
   break
  }
  const s=odd?191.94:189.76,dir=odd?-1:1,dd=4.08/11,dh=levelH/22;
  for(let i=0;i<11;i++){
   let x=X(3.96+(i-5)*dd*dir),h=Y+(i+1)*dh;
   box(x,h-.118,s,dd+.003,.236,2.12,0xd7cdbb,M.rough);
   // 每级薄石板前沿和防滑条，避免相邻踏步共面。
   box(x-k*dir*.014,h-.013,s,dd+.027,.038,2.127,0xe3dccc,M.marble);
   box(x-k*dir*.14,h+.009,s,.029,.011,1.922,0x908678,M.detail);
   block(x,h-.118,s,dd,.236,2.12);
   colliders[colliders.length-1].tread=true;
   floor(x,s,dd+.006,2.131,h+.006)
  }
  const angle=k*dir*Math.atan(levelH/8.16),edge=odd?inside:outside;
  const side=(dy,height,width,col,mat=M.zhiPanel)=>box(X(3.96),Y+levelH/4+dy,edge,4.56,height,width,col,mat,0,0,angle);
  box(X(3.96),Y+.885,s,4.574,.197,2.146,0xc7baa4,M.wall,0,0,angle);
  if(!enclosed){
  side(.17,.752,.172,band);
  side(.607,.135,.191,trim);
  side(.687,.032,.21,0xe0d8bd);
  for(const h of [.881,1.068])bar(X(3.96-dir*2.04),Y+h,edge,X(3.96+dir*2.04),Y+h+levelH/2,edge,h>1?.032:.018,rail,M.rail);
  for(let i=0;i<5;i++){
   const t=i/4;
   tube(X(3.96+dir*(t-.5)*4.08),Y+.903+levelH/2*t,edge,.024,.348,rail,M.rail);
   if(i<4)block(X(3.96+dir*(t-.375)*4.08),Y+.51+levelH/2*(t+.125),edge,1.034,1.68,.184)
  }
  }else{
   const z=odd?192.753:188.787;
   bar(X(3.96-dir*2.04),Y+1.021,z,X(3.96+dir*2.04),Y+1.021+levelH/2,z,.035,rail,M.rail);
   for(let i=0;i<=3;i++)bar(X(3.96+dir*(i/3-.5)*4.08),Y+1.021+levelH/2*i/3,z,X(3.96+dir*(i/3-.5)*4.08),Y+1.021+levelH/2*i/3,odd?192.931:188.631,.018,rail,M.rail)
  }
  // 梯井只设通透的金属栏杆，保留两跑之间的视线。
  const seam=odd?190.917:190.773;
  stairRail([0,0,Y,Y+levelH/2,treadCuts(11,0,dd),4.08],t=>[X(3.96+dir*(t-2.04)),seam],0,1.031,rail,true,
   [[X(3.96-2.04*dir),seam,Y+.012]],[[X(3.96+2.04*dir),seam,Y+levelH/2+.012]])
 }
 if(enclosed){westCase41(y);return}
 const c=X(3.96);
 box(c,y+19.967,mid,8.231,.253,4.782,wall,M.wall);
 box(c,y+20.127,mid,8.179,.105,4.696,0x4b4742,M.rough);
 for(const x of [X(.076),X(7.844)]){
  ledge(x,y+20.272,mid,.178,.38,4.594);
  ledge(x,y+20.47,mid,.207,.044,4.597,0xf1e8d3);
 }
 ledge(c,y+20.104,outside,8.107,.684,.388);
 ledge(c,y+20.457,outside,8.092,.055,.421,0xddd6c5);
}

// 后排轴线不动。门窗向内退至196.81，让两层可进教室和普通开间共享同一条宽廊。
function zhiBack(y){
 const {column,band,trim,wall,rail}=H38;
 const hc=5*levelH,mid=39+zhiExtension/2,width=50+zhiExtension;
 const bay=i=>i<10?5:zhiExtension/5, start=i=>i<10?14+5*i:64+(i-10)*bay(i), centre=i=>start(i)+bay(i)/2;
 const front=196.81,back=205.019;
 zones.push([mid,(front+back)/2,width,back-front,'facade']);
 for(let [x,w,j] of [[28.5,29,0],[63.5,1,0],[53,20,2],[64+zhiExtension/2,zhiExtension,0]]){
  const h=(5-j)*levelH;
  solid(x,y+hc-h/2,(front+back)/2,w,h,back-front,band,M.wall)
 }
 // 共用三张版面，避免每扇门旁单独生成纹理。
 const prints=['#875e54','#506e83','#557d76'].map((t,n)=>setMat(std({
  map:texture(256,336,(g,w,h)=>{
   g.fillStyle=['#f1e9dd','#e9edf3','#f1ede1'][n];g.fillRect(0,0,w,h);
   g.fillStyle=t;g.fillRect(8,8,240,44);
   type(g,['班级公约','学习园地','校园风采'][n],128,31,25,'#fffbef');
   for(let i=0;i<16;i++){
    g.fillStyle=i%5?'#a29e97':t;
    g.fillRect(21,71+i*16,i%5===4?134:210-(i*n%7)*4,i%5===0?4:2);
   }
  })
 }),{nocast:true,reach:40}));
 function displayBoard(x,Y,k){
  const n=k===1?2:3;
  box(x,Y+1.751,196.718,1.057*n+.136,1.433,.078,0xafa998,M.metal);
  for(let i=0;i<n;i++){
   const t=x+(i-(n-1)*.5)*1.057;
   box(t,Y+1.751,196.666,1.021,1.37,.049,0xf4f1e3,M.wall);
   add(quad,t,Y+1.751,196.632,.978,1.31,1,0xffffff,prints[(k+i)%3])
  }
 }
 function entrance(X,Y,side){
  // 米灰门扇，铁栅上亮及窄框，锁舌位于开门侧。
  box(X,Y+1.407,196.726,1.143,2.798,.125,0x716e66,M.rough);
  box(X,Y+1.114,196.655,1.04,2.22,.067,0xc5c9c2,M.wall);
  box(X,Y+2.51,196.646,.997,.438,.045,0x4f5554,M.glass);
  for(const a of [-1,1])box(X+a*.54,Y+1.4,196.609,.062,2.79,.072,0xaaa99e,M.metal);
  for(const h of [2.253,2.765])box(X,Y+h,196.609,1.091,.059,.071,0xe0ded4,M.metal);
  for(let i=-3;i<=3;i++)box(X+i*.127,Y+2.51,196.59,.016,.464,.017,0xb3b9b4,M.detail);
  box(X+side*.406,Y+1.051,196.595,.072,.216,.048,0x96968a,M.metal);
  box(X+side*.344,Y+1.083,196.551,.187,.036,.061,0xd3d0b9,M.metal);
  box(X,Y+.102,196.607,1.011,.167,.036,0xb9b6a8,M.marble);
 }
 for(let j=0;j<5;j++){
  const Y=y+levelH*j;
  for(let i=0;i<15;i++){
   const w=bay(i),x=centre(i);
   if(j<2&&x>43&&x<64)continue;
   box(x,Y+1.816,196.789,w,3.603,.054,wall,M.wall);
   box(x,Y+.172,196.736,w,.323,.074,0xc0bcae,M.marble);
   const side=i%2?1:-1,door=i%3!==0,hasPaper=(i===2||i===10||i===12)&&(j===1||j===2||j===3);
   if(door)entrance(x+(w/2-.834)*side,Y,-side);
   const W=door?w-2.127:w-.68,X=door?x-.663*side:x;
   if(hasPaper)displayBoard(X,Y,door?1:2);
   else{
    box(X,Y+1.996,196.745,W+.192,1.982,.096,0x887f73,M.rough);
    opening(X,Y+1.992,196.687,W,1.791,[0x68767a,0x82928f,0x75837f,0x5e7076][(i+j)%4],false,-1,false);
    if(j<2||i%4===1){
     const n=Math.round(W/.157);
     for(let a=1;a<n;a++)box(X-W*.5+a*W/n,Y+1.995,196.501,.015,1.787,.019,0xbfc1b9,M.detail);
    }
   }
   // 朝山一侧保留窗位、外挑窗台、上悬扇和旧雨痕。
   box(x,Y+2.104,205.083,4.023,2.081,.145,0x869e9b,M.glass);
   box(x,Y+1.032,205.109,4.237,.116,.334,0xd5b9a3,M.rough);
   schoolJoinery.stain(x,Y+.975,205.035,4.237,.588+.196*Math.sin(i*9+j),1);
   if((j*7+i*13)%5===0)wingLight(x-.675,Y+2.104,205.103,1.331,2.081,1);
   for(let a of [-1.35,0,1.35])box(x+a,Y+2.104,205.18,.069,2.09,.082,0xdbd9ce,M.metal);
   box(x,Y+2.52,205.188,4,.061,.092,0xe7ded7,M.metal)
  }
  // 梁下退一道滴水线，廊顶留透光的浅色抹灰面。
  box(mid,Y+3.581,194.856,width+.205,.139,3.873,0xe5ded0,M.wall);
  box(mid,Y+3.406,196.637,width+.107,.25,.27,0xd2cbbb,M.wall);
  box(mid,Y+3.497,192.96,width+.199,.237,.307,band,M.zhiPanel);
  box(mid,Y+3.371,192.953,width+.188,.019,.309,0xab916e,M.rough);
  for(let i=0;i<15;i++){
   box(start(i),Y+3.43,194.859,.245,.242,3.57,0xded7c9,M.wall);
   box(centre(i),Y+3.472,194.939,1.297,.075,.217,0xc7c3b9,M.metal);
   box(centre(i),Y+3.423,194.939,1.237,.032,.163,0xf8f1df,M.wall);
  }
 }
 const faceX=13.99;
 box(faceX,y+hc/2,200.901,.241,hc,8.239,band,M.zhiPanel);
 for(let j=0;j<6;j++){
  const H=y+j*levelH;
  box(13.88,H+.053,200.905,.15,.239,8.27,column,M.zhiPanel);
  box(13.836,H-.092,200.9,.182,.056,8.273,trim,M.rough)
 }
 tube(13.73,y+hc*.5,204.65,.068,hc,0xe2cdbc,M.rough);
 for(let i=0;i<7;i++)tube(13.73,y+.6+i*2.971,204.65,.088,.045,0xb9ada6,M.metal);
 box(13.86,y+.29,200.903,.129,.58,8.247,0xa39a83,M.rough);
 function lowWall(l,r,Y){
  const x=(l+r)/2,w=r-l,n=Math.ceil(w/2.22);
  box(x,Y+.254,192.956,w,.637,.202,band,M.zhiPanel);
  box(x,Y+.638,192.956,w,.139,.214,trim,M.zhiPanel);
  box(x,Y+.721,192.956,w,.038,.236,0xd9cdb2,M.marble);
  box(x,Y+.559,192.853,w,.022,.046,0x75483c,M.rough);
  for(let k=0;k<n;k++)box(l+k*w/n,Y+.746,192.955,.096,.033,.094,0x868481,M.metal);
  for(const h of [.891,1.077])bar(l,Y+h,192.953,r,Y+h,192.953,h>1?.033:.02,rail,M.rail);
  for(let i=0;i<=n;i++)tube(mix(l,r,i/n),Y+.901,192.953,.023,.348,rail,M.rail);
  block(x,Y+.526,192.958,w,1.139,.207);
 }
 for(let j=1;j<=5;j++){
  const Y=y+j*levelH;
  // 可进入教室的楼板保留原始内铺面，廊板与它齐平拼接。
  for(const [a,b,hi] of (j<=2?[[13.912,43,196.822],[43,63,195.995],[63,87,196.822]]:[[13.912,87,196.822]])){
   const low=192.924;
   const s=(low+hi)*.5,d=hi-low,x=(a+b)/2;
   box(x,Y-.111,s,b-a,.247,d,0xd1c5b0,M.marble);
   block(x,Y-.111,s,b-a,.248,d);
   floor(x,s,b-a+.004,d+.03,Y+.014);
  }
  box(mid,Y-.208,192.964,width+.206,.375,.312,band,M.zhiPanel);
  box(mid,Y-.391,192.868,width+.203,.041,.137,0xb69468,M.rough);
  for(let i=0;i<15;i++){
   const u=centre(i),t=Math.cos(37.042*u+1.411*Y);
   if(t>-.19)schoolJoinery.stain(u,Y-.035,192.801,bay(i)-.329,.201+.19*t,-1);
  }
  if(j===5)continue;
  for(const [l,r] of [[13.976,15.018],[16.96,35.018],[36.96,83.12]])lowWall(l,r,Y);
  // 五楼最后一跨接屋面，保持转角与端头同时开放。
  railing(14,193,Y,14,196.81,Y,2,rail,1.072);

  for(let i=0;i<15;i++)if(i%3!==1)schoolJoinery.stain(centre(i),Y+.559,192.84,bay(i)-.427,.379+.167*Math.sin(i*12.6+j));
 }
 // 两个楼梯间后面省去穿过斜跑的立柱。四层东翼转角柱由东廊统一施工。
 for(let i=0;i<=15;i++){
  const X=start(i);
  if(i===1||i===5)continue;
  if(i===14){
   solid(83.12,y+18.367,192.97,.462,3.313,.427,column,M.wall);
   box(83.12,y+20.039,192.97,.477,.066,.441,0xe3d9c8,M.zhiPanel);
   continue
  }
  solid(X,y+9.943,192.932,.444,20.149,.409,column,M.wall);
  box(X,y+20.039,192.94,.477,.066,.441,0xe3d9c8,M.zhiPanel);
  box(X,y+.269,192.934,.473,.576,.437,0xb6a98d,M.rough);
  schoolJoinery.stain(X,y+19.978,192.719,.407,.713+.224*Math.sin(X*42),-1);
  box(X,y+.577,192.933,.48,.041,.445,0xd3c5aa,M.marble);
  if(i===3||i===7||i===10||i===12){
   tube(X+.312,y+9.742,193.138,.062,19.51,0xe7d9b9,M.wall);
   for(let j=0;j<5;j++)tube(X+.312,y+.324+j*levelH,193.139,.071,.052,0xa8967f,M.metal);
  }
 }
 // 保留两排原有题字，边缘高光和投影与墙面分离。
 for(const [j,line] of [[4,'崇尚科学'],[3,'厚德博学']]){
  for(let i=0;i<4;i++){
   const X=25.23+i*2.505;
   panel(X,y+levelH*j+.104,192.779,1.098,1.034,(g,w,h)=>{
    const textC=(u,v,col)=>type(g,line[i],u,v,209,col,'Ink',400);
    textC(134,137,'#604932');textC(131,131,'#826644');
    const grad=g.createLinearGradient(0,12,0,h-18);
    grad.addColorStop(0,'#fff8dc');grad.addColorStop(.43,'#e5d4ad');grad.addColorStop(.58,'#ae855c');grad.addColorStop(1,'#f6e6c7');
    textC(128,126,grad);
   },0,false,256,256)
  }
 }
 switchback(15,1);switchback(35,1);
 // 屋顶留出原有太阳能板和保温水箱，金属双道栏杆沿女儿墙收边。
 box(mid,y+19.366,199.09,width+.42,.143,12.023,0x444245,M.rough);
 for(let i=0;i<27;i++)box(15.91+i*2.634,y+19.449,199.104,.039,.021,11.63,0x686767,M.rough);
 for(let s of [192.984,205.034]){
  box(mid,y+19.613,s,width+.266,.466,.254,band,M.zhiPanel);
  box(mid,y+19.865,s,width+.268,.123,.261,trim,M.zhiPanel);
  box(mid,y+19.941,s,width+.302,.034,.281,0xdcd3bf,M.marble);
  for(const h of [20.109,20.291])bar(13.971,y+h,s,87.017,y+h,s,.023,rail,M.zhiFrame);
  for(let i=0;i<=35;i++)tube(13.971+i*width/35,y+20.108,s,.021,.358,rail,M.zhiFrame);
 }
 for(const x of [14.113,64.041+zhiExtension]){
  box(x,y+19.653,199.046,.231,.507,12.05,band,M.zhiPanel);
  box(x,y+19.913,199.046,.243,.079,12.053,trim,M.zhiPanel);
  for(const h of [20.109,20.291])bar(x,y+h,192.994,x,y+h,205.022,.024,rail,M.zhiFrame);
  for(let i=0;i<6;i++)tube(x,y+20.108,193.704+i*2.062,.021,.355,rail,M.zhiFrame)
 }
 for(let z of [194.35,203.7])box(mid,y+19.521,z,49.5+zhiExtension,.077,.083,0xbab9b3,M.metal);
 // 两组斜铺的深蓝集热板，后排保温桶与外露供回水管。
 for(let k of [-1,1]){
  const x=19.24+2.522*k;
  for(let i=0;i<3;i++){
   const z=195.23+i*2.063;
   for(let q=0;q<5;q++){
    const X=x+(q-2)*.935;
    box(X,y+19.926,z,.923,.117,2.041,[0x246986,0x1c577d,0x1c6387,0x326889][(q+i+(k+1))%4],M.zhiFrame,0,.241);
    box(X-.465,y+20.018,z,.048,.085,2.094,0xccd3d5,M.zhiFrame,0,.241);
    if(q===4)box(X+.465,y+20.003,z,.051,.066,2.094,0xc1d0d3,M.zhiFrame,0,.241)
   }
   for(let d of [-1,1]){
    box(x,y+20.005+d*.244,z+d*.99,4.735,.073,.058,0xc7d0d1,M.zhiFrame);
    box(x+d*2.208,y+19.769,z+.896,.068,.716,.08,0x848983,M.metal)
   }
  }
  bar(x,y+20.025,200.329,x,y+20.025,202.731,.058,0xcad1d2,M.zhiFrame);
  bar(x,y+20.025,202.731,19.52,y+20.025,202.731,.058,0xcad1d2,M.zhiFrame)
 }
 for(let i=0;i<2;i++){
  const Z=204.291-i*.276;
  bar(19.51,y+19.783,202.71,19.51,y+19.783,Z,.05,0xb0b8be,M.zhiFrame);
  bar(19.51,y+19.783,Z,43.9,y+19.783,Z,.05,0xa8b3bb,M.zhiFrame)
 }
 for(let i=0;i<8;i++)box(21.258+i*2.37,y+19.578,204.141,.116,.288,.655,0x978d85,M.rough);
 box(41.86,y+20.382,202.283,4.183,1.88,3.294,0xe6ddd1,M.wall);
 box(41.86,y+21.338,202.283,4.344,.168,3.49,0x79736b,M.rough);
 tube(19.53,y+20.387,202.744,.974,1.915,0x82adc3,M.zhiFrame,.974,18);
 for(let h of [19.659,20.64,21.176])tube(19.53,y+h,202.744,.994,.045,0xc6d4d2,M.zhiFrame,.994,18);
 tube(19.53,y+21.345,202.744,1.015,.084,0xcbceca,M.metal,1.015,18)
}

function zhiWing(y){
 // 东山墙首层分段砌筑，3.6 米宽的门洞和中庭东西主路共用一条轴线。
 const h=levelH*4,exit=187.46,head=3.37;
 for(const [a,b] of [[182.457,exit-1.8],[exit+1.8,210.881]]){
  // 二楼原东墙的一跨接外廊。门楣以下三片墙体在 buildGallery35() 补回。
  const bottom=a>exit?levelH+2.62:0;
  solid(68.016,y+(h+bottom)*.5,(a+b)*.5,8.063,h-bottom,b-a,H38.band,M.wall);
  box(72.098,y+.109,(a+b)*.5,.157,.218,b-a,0x977e71,M.rough)
 }
 solid(68.016,y+(h+head)*.5,exit,8.063,h-head,3.6,H38.band,M.wall);
 box(68.003,y+head,exit,8.076,.096,3.601,0xc8bfaf,M.rough);
 for(const k of [-1,1]){
  box(68.02,y+1.669,exit+k*1.785,8.022,3.324,.071,0xe0d4c5,M.wall);
  box(68.02,y+.246,exit+k*1.739,8.035,.473,.072,0x827e76,M.rough);
  box(68.02,y+1.058,exit+k*1.731,8.036,.07,.051,0xa89480,M.marble);
  box(67.975+k*1.959,y+head-.055,exit,.271,.07,1.216,0xf8f2df,M.lit)
 }
 for(const X of [63.998,67.954,71.664])box(X,y+head-.08,exit,.268,.175,3.563,0xbfae9d,M.rough);
 box(67.019,y+.009,exit,9.993,.028,3.555,0xc8b8a6,M.slate);
 ao(67.02,y+.017,exit,12.46,4.81);
 floor(66.675,exit,10.808,3.6,y+.018);
 zones.push([68.01,196.65,8.063,28.42,'facade']);
 for(let j=0;j<4;j++){
  const Y=y+j*levelH;
  if(j)box(72.098,Y+(j===1?-.057:.014),196.636,.157,j===1?.083:.19,28.481,H38.trim,M.wall);
  if(j)box(72.123,Y-.091,196.636,.166,.047,28.472,H38.trim,M.wall);
  for(let i=0;i<5;i++){
   // 通道保留二层两侧的原窗上亮，将窗台抬至门楣，其他楼层沿用原窗。
   const scale35=j===1&&i===2?.28:1;
   const galleryLight35=h=>scale35===1?h:Y+2.458+(h-Y)*scale35;
   const fitting35=(x,h,v,w,H,d,c,m)=>box(x,galleryLight35(h),v,w,H*scale35,d,c,m);
   if(j||i!==1){
    const Z=184.35+i*5.88,w=i<2?2.392:4.616,n=i<2?3:6;
    const colours=[0x54616a,0x637685,0x545966,0x819aa9,0x626f7c];
    for(let q=0;q<n;q++){
     const u=Z-w/2+q*w/n;
     fitting35(72.104,Y+2.033,u+w/n*.5,.115,2.077,w/n,colours[(q*31+j*7+i*23)%5],M.glass);
     if(n>4&&(q===j+1||q===n-1))fitting35(72.17,Y+1.821,u+w/n*.5,.059,1.623,w/n-.05,0x485158,M.glass);
     if(!j)for(let k=1;k<6;k++)fitting35(72.29,Y+1.984,u+k*w/(n*6),.017,1.97,.017,0x6c6764,M.rail)
    }
    for(let q=0;q<=n;q++)fitting35(72.246,Y+2.033,Z-w/2+q*w/n,.055,2.088,.067,0xc1bcb1,M.metal);
    fitting35(72.204,Y+2.492,Z,.12,.072,w+.02,0xd4d3cc,M.metal);
    fitting35(72.182,Y+.994,Z,.267,.083,w+.22,0xbdaba2,M.rough);
    fitting35(72.155,Y+3.132,Z,.239,.079,w+.087,0xbf907e,M.rough);
    schoolJoinery.stain(72.061,galleryLight35(Y+.949),Z,w+.134,scale35*(.44+.196*Math.sin(Z*36+j*45)),1,PI*.5)
   }
  }
 }
 // 东廊保留两处穿楼通道，廊外缘沿中庭延展，教室轴线和桥头均沿用原坐标。
 const A=182.457,B=198.87,X=60.12,U=63.9845,L=B-A,C=(A+B)*.5;
 const {column,band,trim,wall,rail}=H38,grid=[A+.084,185.438,189.487,194.154,B-.018];
 const inside=(Y,s,a,b,d,c,m=M.wall,x=63.945,w=.086)=>box(x,Y+(a+b)*.5,s,w,b-a,d,c,m);
 function windowBay(Y,s,w,j){
  const n=Math.max(3,Math.round(w/.72));
  inside(Y,s,.956,2.955,w+.1,0x867e70,M.zhiFrame,63.896,.078);
  inside(Y,s,1.005,2.905,w,0x526264,M.glass,63.853,.066);
  for(let k=0;k<=n;k++)inside(Y,s-w/2+w*k/n,1,2.922,.055,0xccccc4,M.metal,63.802,.057);
  for(const z of [1.011,2.389,2.904])inside(Y,s,z-.024,z+.024,w+.058,0xd6d7d0,M.metal,63.796,.068);
  inside(Y,s,.917,.986,w+.239,0xd0c4af,M.marble,63.831,.258);
  inside(Y,s,2.963,3.035,w+.182,0xd7d0bf,M.wall,63.867,.149);
  const bars=Math.ceil(w/(j===0?.139:.18));
  for(let k=1;k<bars;k++)inside(Y,s-w/2+w*k/bars,1.017,2.893,.0155,0x8f928e,M.zhiFrame,63.759,.017);
  inside(Y,s,1.447,1.47,w,0x8e908a,M.metal,63.751,.022)
 }
 function roomDoor(Y,s){
  inside(Y,s,0,2.996,1.157,0x736f64,M.rough,63.887,.078);
  inside(Y,s,.047,2.282,1.041,0xb6bcb5,M.metal,63.834,.064);
  inside(Y,s,.177,1.162,.853,0xa7afa9,M.metal,63.789,.026);
  inside(Y,s,1.354,2.124,.823,0x586261,M.glass,63.792,.043);
  inside(Y,s,2.344,2.894,1.024,0x49504e,M.glass,63.812,.082);
  for(let k=-4;k<=4;k++)inside(Y,s+k*.112,2.335,2.917,.019,0xb8b6af,M.zhiFrame,63.756,.025);
  inside(Y,s+.417,.97,1.16,.067,0x72746e,M.metal,63.739,.126);
  inside(Y,s+.371,1.074,1.105,.158,0xcdcbc4,M.metal,63.679,.041)
 }
 const notice=setMat(std({map:texture(512,384,(g,w,h)=>{
  g.fillStyle='#f6f3e9';g.fillRect(0,0,w,h);
  for(let i=0;i<2;i++){
   const u=14+248*i;
   g.fillStyle=i?'#456775':'#98544d';g.fillRect(u,14,236,33);
   g.fillStyle='#cecbc3';g.fillRect(u,53,236,2);
   for(let k=0;k<18;k++){
    g.fillStyle=k%6===0?'#78615a':'#909395';
    g.fillRect(u+(k%6===0?18:5),68+16*k,212-(k%6===0?85:(k*37+i*13)%64),4)
   }
  }
 })}),{nocast:true,reach:42});
 const bulletin=(Y,s)=>{
  inside(Y,s,1.132,2.236,1.461,0xaeaea4,M.metal,63.852,.092);
  add(quad,63.788,Y+1.684,s,1.396,1.043,1,0xffffff,notice,-PI/2)
 };
 for(let j=0;j<4;j++){
  const Y=y+levelH*j;
  const panels=!j?[[A,185.635],[189.293,202.67]]:j===1?[[A,194.978],[197.393,202.67]]:[[A,202.67]];
  for(const [a,b] of panels){
   const m=(a+b)*.5;
   inside(Y,m,.009,3.695,b-a,wall);
   inside(Y,m,.008,.244,b-a,0x8b8880,M.rough,63.896,.041);
   inside(Y,m,.244,.272,b-a,0xcfc5b2,M.marble,63.889,.039)
  }
  inside(Y,(A+202.644)/2,3.293,3.645,202.644-A,0xd9d0bc,M.wall,63.829,.194);
  windowBay(Y,184.031,2.337,j);
  if(j){
   roomDoor(Y,186.495);
   if(j===1||j===2)bulletin(Y,188.214);
   else windowBay(Y,188.212,1.616,j)
  }
  windowBay(Y,191.081,2.967,j);roomDoor(Y,193.489);
  if(j!==1){
   if(j===2){bulletin(Y,195.453);roomDoor(Y,197.814)}
   else windowBay(Y,196.44,3.377,j)
  }else{
   inside(Y,196.185,2.657,3.31,2.43,wall);
   inside(Y,196.185,2.621,2.703,2.662,0xc4bdad,M.marble,63.799,.143)
  }
  roomDoor(Y,199.733);
  if(j%2===0)bulletin(Y,201.462);
  else windowBay(Y,201.411,1.589,j);
  for(const s of [184.02,191.131,196.189]){
   box(62.136,Y+3.48,s,.235,.059,1.163,0x9a988f,M.metal);
   box(62.136,Y+3.447,s,.179,.035,1.083,0xf3eee1,M.lit)
  }
 }
 // 两道水平钢管，前后转角顺着楼面转向，无横向封栏。
 for(let j=1;j<=4;j++){
  const Y=y+j*levelH;
  if(j<4){
   const mid=(X+U)*.5;
   box(mid,Y-.108,C,U-X+.027,.239,L+.008,0xd6ccbb,M.paver);
   block(mid,Y-.109,C,U-X+.027,.239,L+.008);
   floor(mid,C,U-X+.041,L+.067,Y+.014);
   box(mid,Y-.261,C,U-X-.022,.093,L-.019,0xe7dfd1,M.wall)
  }
  box(X,Y+.151,C,.258,1.018,L,band,M.zhiPanel);
  box(X-.014,Y+.586,C,.284,.162,L+.014,trim,M.zhiPanel);
  box(X,Y+.692,C,.314,.062,L+.017,0xe7dbc7,M.marble);
  block(X,Y+.45,C,.217,1.38,L);
  for(let i=0;i<grid.length-1;i++){
   const l=grid[i],r=grid[i+1],n=Math.ceil((r-l)/1.64);
   for(let q=1;q<n;q++)tube(X,Y+.909,l+(r-l)*q/n,.019,.391,rail,M.zhiFrame);
   for(const [z,t] of [[.898,.019],[1.094,.029]])bar(X,Y+z,l,X,Y+z,r,t,rail,M.zhiFrame)
  }
 }
 for(let i=0;i<grid.length;i++){
  const s=grid[i];
  solid(X,y+(h+1.241)/2,s,.462,h+1.256,.427,column,M.wall);
  box(X,y+h+1.264,s,.494,.057,.454,0xe8dbc6,M.marble);
  box(X,y+.238,s,.48,.477,.45,0xc1b2a4,M.rough);
  if(i===2){
   tube(X-.123,y+h*.5,s+.301,.061,h+.252,0xe4d1b0,M.zhiFrame);
   for(let j=0;j<4;j++)tube(X-.123,y+.731+j*levelH,s+.301,.077,.067,0x8d8c82,M.zhiFrame)
  }
  for(let j=1;j<=4;j++)box(62.104,y+j*levelH-.333,s,3.671,.272,.278,wall,M.wall)
 }
 // 从中庭面向东翼阅读，字序随 s 递减。
 for(const [j,line] of [[4,'追求卓越'],[3,'求真务实']]){
  for(let i=0;i<4;i++){
   const k=i<2?3:2,s=grid[k]+(grid[k+1]-grid[k])*(i%2?.268:.732);
   panel(X-.166,y+levelH*j+.077,s,1.025,1.014,(g,w,h)=>{
    type(g,line[i],w*.51,h*.531,h*.813,'#67513c','Ink',400);
    type(g,line[i],w*.497,h*.48,h*.813,'#e8e6db','Ink',400)
   },-PI/2,false,192,192)
  }
 }
 // 面向后排一侧屋顶与第五层廊板平接，临外侧道路的三段边沿设碰撞。
 const Y=y+h;
 box((63.98+72.305)*.5,Y-.026,196.669,8.325,.269,28.422,0xb5b3ae,M.rough);
 box((60.087+63.987)*.5,Y-.048,C,3.90,.286,L,0xb5b3ae,M.rough);
 for(let i=0;i<6;i++){
  const X0=60.611+i*2.153,long=X0>63.98;
  box(X0,Y+(long?.115:.102),long?196.654:C,.032,.027,long?28.35:L-.235,0x949186,M.rough)
 }
 for(let i=0;i<16;i++){
  const s=183.027+i*1.755,short=s>=B;
  box(short?68.082:66.137,Y+(short?.116:.109),s,short?7.935:11.856,.034,.028,0x969389,M.metal)
 }
 for(const s of [182.88,193.117,204.446,210.266]){
  tube(72.154,y+h*.5,s,.083,h+.267,0xe2d9cf,M.rough);
  for(let i=0;i<5;i++)tube(72.154,y+.23+i*3.692,s,.098,.083,0x8b867a,M.metal)
 }
 box(72.16,Y+.355,196.657,.224,.557,28.42,band,M.wall);
 box(72.163,Y+.633,196.653,.256,.097,28.426,trim,M.wall);
 for(const a of [.868,1.053])bar(72.16,Y+a,A,72.16,Y+a,210.855,.023,rail,M.zhiFrame);
 for(let i=0;i<16;i++)tube(72.16,Y+.86,A+i*1.893,.019,.401,rail,M.zhiFrame);
 box(68.119,Y+.34,210.826,8.312,.512,.211,band,M.rough);
 for(const [x,z,w,d,top] of [[68.1425,196.669,8.325,28.422,.109],[62.037,C,3.9,L,.095]]){
  floor(x,z,w+.014,d+.024,Y+top);
  block(x,Y-.085,z,w,.205,d)
 }
 block(72.16,Y+.545,196.657,.226,1.112,28.42);
 block(68.119,Y+.545,210.826,8.312,1.112,.211);
 railing(64.143,210.825,Y+.095,72.119,210.825,Y+.095,5,rail,1.015)
}


// 至学楼内院。楼前入口、内廊、阶下、东西口和中部的横向通道都留成相连的硬地。
function plantedCourt(y){
 const prev=seed;seed=200214;
 const deck=y+.017,surface=deck+.116;
 // 只铺一层连续的水泥面。横穿院子和绕过树池的路由草坪外沿自然限定。
 const concrete=setMat(coat(texture(512,512,(g,w,h)=>{
  g.fillStyle='#ebe8e2';g.fillRect(0,0,w,h);
  g.globalAlpha=.145;g.drawImage(plates.rough.image,0,0,w,h);
  g.globalAlpha=.045;g.drawImage(plates.road.image,0,0,w,h);
  g.globalAlpha=.115;g.fillStyle='#90897d';
  g.fillRect(0,0,1,w);g.fillRect(0,0,w,1)
 },true),1.03,.93),{reach:172,tag:'plaza'});
 function cap(P,Y,col,mat){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(P.flatMap(v=>[v.x,Y,-v.y]),3));
  g.setAttribute('uv',new T.Float32BufferAttribute(P.flatMap(v=>[v.x/4.8,v.y/4.8]),2));
  g.setIndex(T.ShapeUtils.triangulateShape(P,[]).flat());g.computeVertexNormals();
  add(g,0,0,0,1,1,1,col,mat)
 }
 cap([[2.1,183.7],[27.2,177.6],[69.7,177.6],[84,181.32],[84,198.79],[13.96,198.79],[2.1,196.8]]
     .map(([x,s])=>new T.Vector2(x,s)),deck,0xe1d8c8,concrete);
 function lawn(P,c){
  const curve=new T.CatmullRomCurve3(P.map(([x,s])=>new T.Vector3(x,0,s)),true,'centripetal');
  const pts=curve.getPoints(5*P.length).slice(0,-1).map(p=>new T.Vector2(p.x,p.z));
  if(T.ShapeUtils.isClockWise(pts))pts.reverse();
  const n=pts.length;
  // 每个拐点共用一条断面，转角处两块压顶只共边，没有重叠的水平面。
  const rim=pts.map((p,i)=>{
   const a=p.clone().sub(pts[(i+n-1)%n]).normalize(),b=pts[(i+1)%n].clone().sub(p).normalize();
   const q=new T.Vector2(-a.y-b.y,a.x+b.x).multiplyScalar(.079/Math.max(1.37,1+a.dot(b)));
   return [p.clone().sub(q),p.clone().add(q)]
  });
  cap(rim.map(p=>p[1]),surface,c,M.grass);
  const xyz=(p,h)=>[p.x,h,p.y];
  for(let j=0;j<n;j++){
   const [a,b]=rim[j],[A,B]=rim[(j+1)%n],h=surface+.028;
   const L=a.distanceTo(A),st=[0,0,L,0,L,.15,0,.15];
   sheet([xyz(a,y),xyz(A,y),xyz(A,h),xyz(a,h)],M.rough,0xb9b2a4,st);
   sheet([xyz(a,h),xyz(A,h),xyz(B,h),xyz(b,h)],M.rough,0xe0dacc,st);
   sheet([xyz(B,surface),xyz(b,surface),xyz(b,h),xyz(B,h)],M.rough,0xbeb4a1,st);
   block((a.x+A.x)*.5,deck+.06,(a.y+A.y)*.5,Math.abs(A.x-a.x)+.1,.22,Math.abs(A.y-a.y)+.1)
  }
 }
 // 西口的曲边退到树下，避开楼梯下方以及西北侧通往善字石的转角。
 lawn([[3.95,193.27],[5.49,191.57],[9.86,190.83],[15.14,189.94],[19.32,189.96],
       [24.34,191.34],[28.72,191.83],[29.81,193.26],[28.26,195.16],[25.3,194.56],
       [22.86,192.88],[16.04,192.38],[13.45,193.95],[12.85,196.72],[9.8,197.35],[5.12,196.14]],0x788d49);
 // 正门和两排楼梯之间留整块院心，沿两侧外廊只留舒展的弧形绿岛。
 lawn([[38.84,181.05],[40.77,179.94],[47.63,179.95],[51.97,180.49],[52.66,182.02],
       [51.32,184.64],[47.82,185.12],[44.74,184.23],[40.39,183.12]],0x798f46);
 lawn([[45.7,193.59],[47.6,191.88],[51.42,190.13],[54.13,190.92],[54.52,194.87],
       [53.33,196.09],[49.83,195.93],[46.91,195.35]],0x6e8546);
 // 东侧大草坪只在东西口的通行轴上断开。两边树冠跨过步道，在高处连成一片。
 lawn([[59.64,180.78],[61.84,179.86],[69.92,179.96],[77.53,181.49],[80.64,182.59],
       [80.53,184.87],[76.14,185.23],[65.81,185.18],[60.69,185.12],[59.53,184.24]],0x779045);
 lawn([[59.51,190.69],[60.81,189.74],[67.71,189.65],[78.65,189.69],[80.79,190.54],
       [80.86,195.43],[79.37,196.75],[69.87,196.78],[61.14,196.59],[59.5,195.47]],0x778b42);
 // 高冠集中在东草坪和较宽的西口，台阶正面和教室窗前都以矮树为主。
 for(const [x,s,h,tone,dense] of [
  [7.26,194.15,9.53,0x507640,1],[12.05,192.53,5.48,0x7e9745,1],[19.48,191.02,3.79,0x496f3c,0],
  [26.42,193.05,6.78,0x718d39,1],[42.03,181.49,5.92,0x809842,0],[49.62,182.64,8.64,0x466e3d,1],
  [50.57,193.63,8.65,0x63833b,1],[62.31,182.91,5.62,0x678b43,1],[68.7,183.74,8.07,0x496c34,1],
  [75.1,183.99,6.55,0x7a903d,1],[63.82,192.92,8.29,0x4f783b,1],[69.62,194.02,5.7,0x859642,0],
  [73.55,191.26,8.32,0x466b43,1],[78.46,194.2,4.68,0x688546,1]
 ])tree(x,s,h,tone,dense,surface-.023);
 cedar(67.26,surface,191.97,9.38);
 juniper(10.12,surface,195.66,5.62);
 juniper(78.93,surface,183.86,5.26);
 // 只沿部分园边修剪出矮篱，中间的草面和道路转角保持开敞。
 for(const [x,s,w,h,d,c] of [[15.78,191.24,4.14,.51,.78,0x577c36],[27.67,192.7,2.75,.45,.72,0x637e37],
     [45.83,181.05,4.38,.56,.78,0x587539],[60.44,193.01,.78,.49,4.38,0x5c8034],
     [66.84,195.93,9.1,.5,.7,0x56763a],[76.84,195.92,5.21,.46,.7,0x536d38]])
  trimHedge(x,surface,s,w,h,d,c);
 for(const [x,s,r] of [[5.4,193.55,1.22],[8.8,192.44,.88],[11.18,194.88,1.24],[21.33,191.44,.94],
   [24.25,192.21,.76],[40.51,181.69,.89],[47.4,183.62,1.22],[51.55,182.53,1.15],[47.71,193.86,.95],
   [52.73,191.68,1.14],[53.33,194.13,1.23],[61.34,181.79,1.22],[64.46,182.02,1.37],[71.35,183.57,.98],
   [77.61,183.54,1.1],[61.87,191.23,.83],[63.02,194.68,1.15],[69.4,191.42,.89],[76.7,194.48,1.24]])
  bush(x,surface,s,r,pick([0x5c7838,0x67873d,0x53733b,0x49663a]));
 seed=prev
}

// 西端半圆阳台。原点是教学翼的西南角，+x 通向教室，+s 朝内院。
function westArc38(y){
 const {column,band,trim,wall,rail}=H38;
 const R=4.55,S=8.21,N=48,roof=y+5*levelH;
 const edge=(a,r)=>[-r*Math.sin(a),S-r*Math.cos(a)];
 // 曲面只画周边。每个断面分别给正、背面和压顶留出折角。
 function profile(Y,section,tint,mat=M.turn){
  for(let i=1;i<section.length;i++){
   const q=section.slice(i-1,i+1).map(([r,h])=>new T.Vector2(r,h));
   const g=new T.LatheGeometry(q,N,PI,PI);
   add(g,0,Y,S,1,1,1,tint,mat,0,0,0,7.8,.52)
  }
 }
 function pipe(Y,r,d){
  const g=new T.TorusGeometry(r,d,7,N,PI);
  g.rotateZ(PI*.5);g.rotateX(PI*.5);
  add(g,0,Y,S,1,1,1,rail,M.rail)
 }
 const deck=new T.CylinderGeometry(R,R,1,N,1,false,PI,PI);
 deck.userData.viewRange=415;
 for(let j=0;j<=5;j++){
  const Y=y+j*levelH,top=Y+(j===5?.115:j?.009:.036);
  add(deck,0,top-.133,S,1,.222,1,0xdedcd3,M.turn);
  add(deck,0,top-.013,S,1,.026,1,j===5?0x484848:0xdad9cd,j===5?M.rough:j?M.slate:M.paver,0,0,0,4.1,4.1);
  // 以与弧线同心的窄条给出楼面高度。碰撞限于楼板厚度，
  // 上面可行走，下面完整留空。首层与室外铺地平接。
  for(let i=0;i<28;i++){
   const s=R*(2*(i+.5)/28-1),z=Math.max(0,Math.abs(s)-R/28);
   const w=Math.sqrt(R*R-z*z);
   floor(-w/2+.012,S+s,w+.024,2*R/28+.004,top);
   if(j)block(-w/2,top-.113,S+s,w,.223,2*R/28+.004)
  }
  if(!j)continue;
  const parapet=j===5?.28:.67;
  profile(Y,[[4.40,-.224],[4.61,-.224],[4.61,-.176],[4.61,parapet],[4.40,parapet],[4.40,.004]],band);
  profile(Y,[[4.40,-.227],[4.40,-.42],[4.19,-.42],[4.19,-.216]],trim);
  profile(Y,[[4.61,parapet-.008],[4.635,parapet-.008],[4.635,parapet+.101],[4.379,parapet+.101],[4.379,parapet-.008],[4.40,parapet-.008]],band);
  profile(Y,[[4.635,parapet+.099],[4.647,parapet+.099],[4.647,parapet+.137],[4.362,parapet+.137],[4.362,parapet+.099],[4.379,parapet+.099]],0xd7cbbc,M.marble);
  for(const h of [.291,.489])pipe(Y+parapet+h,4.50,h>.4?.036:.022);
  for(let i=0;i<=12;i++){
   const [x,s]=edge(PI*i/12,4.50);
   tube(x,Y+parapet+.304,s,.024,.364,rail,M.rail);
   tube(x,Y+parapet+.147,s,.048,.033,rail,M.rail)
  }
  // 低墙只沿外沿挡人，内侧与同层走廊之间没有横向碰撞。
  for(let i=0;i<N;i++){
   const [x,s]=edge(PI*i/N,4.525),[u,v]=edge(PI*(i+1)/N,4.525);
   block((x+u)/2,Y+(parapet+.51)/2,(s+v)/2,Math.abs(u-x)+.21,parapet+.51,Math.abs(v-s)+.21)
  }
 }
 // 两根圆柱对称退至弧边，中轴步行与视线均通畅。
 for(const k of [.251,.749]){
  const [x,s]=edge(PI*k,4.00);
  tube(x,y+2.5*levelH,s,.203,5*levelH,column,M.turn,.203,24);
  block(x,y+2.5*levelH,s,.391,5*levelH,.391);
  tube(x,y+.385,s,.217,.742,0xe0ded4,M.turn,.217,24);
  tube(x,y+.081,s,.231,.103,0x918d83,M.rough,.231,24);
  for(let j=1;j<=5;j++)tube(x,y+j*levelH-.32,s,.204,.26,column,M.turn,.271,24)
 }

 // 水罐及管道均在屋面，避免在圆廊内落设实体。
 box(5.36,roof+1.19,5.84,4.32,2.19,3.83,wall,M.wall);
 box(5.36,roof+2.318,5.84,4.59,.159,4.06,column,M.wall);
 box(5.36,roof+2.423,5.84,4.41,.069,3.94,0x555254,M.rough);
 for(let i=0;i<7;i++)box(3.173,roof+1.17+i*.106,5.84,.068,.074,1.67,0x76797a,M.metal,0,0,-.33);
 const tankY=roof+1.034,axis=7.46;
 add(new T.CylinderGeometry(.717,.717,3.27,32),-.69,tankY,axis,1,1,1,0xe0e4e2,M.zhiFrame,0,0,PI/2);
 for(const k of [-1,1]){
  const x=-.69+k*1.078;
  box(x,roof+.301,axis,.172,.361,1.21,0xa69f94,M.rough);
  add(new T.TorusGeometry(.721,.033,6,32),x,tankY,axis,1,1,1,0x8a918f,M.metal,PI/2)
 }
 for(const k of [0,1]){
  const s=axis+k*.23-.114;
  bar(.951,tankY,s,1.57,tankY,s,.051,0xb9c7cc);
  bar(1.57,tankY,s,1.57,roof+.297,s,.051,0xb9c7cc);
  bar(1.57,roof+.297,s,3.27,roof+.297,s,.051,0xb9c7cc)
 }
}

// 西廊从半圆入口至门厅保持同一直线，前进方向的左侧依次是卫生间、西梯、外廊扶手。
function westHall40(y,span){
 const {column,band,trim,wall,rail}=H38,L=13.09,D=12.74,h=levelH*5;
 const panel=M.zhiPanel,metal=M.zhiFrame;
 const sign=setMat(std({map:texture(512,192,g=>{
  g.fillStyle='#284d68';g.fillRect(0,0,512,192);
  g.strokeStyle='#e5edf0';g.lineWidth=4;g.strokeRect(10,10,492,172);
  type(g,'卫生间',256,96,102,'#fafaf4',song,600,12)
 })}),{nocast:true,reach:78});
 const enamel=setMat(std({roughness:.32}),{reach:76});
 const ceramic=0xe6e6df,blue=0x729398;
 // 外侧一开间有窗，退到半圆根部的竖向墙垛内收口。
 box(-.134,y+h*.5+.382,3.454,.687,h+.776,.367,column,panel);
 box(-.132,y+h+.788,3.454,.74,.082,.417,0xd2c8b0,M.marble);
 box(-.046,y+h/2,4.956,.105,h,2.904,wall,panel);
 box(-.063,y+h/2,1.772,.142,h,3.126,band,panel);
 box(.013,y+h/2,12.697,.32,h,.191,column,panel);
 // 厕所侧墙、后墙及楼板，最西角在弯道外侧。中间过道没有横墙和碰撞盒。
 solid(.108,y+h/2,11.354,.212,h,D-9.966,wall,panel);
 solid(L-.109,y+h/2,11.36,.218,h,D-9.977,band,panel);
 solid(L/2,y+h/2,D-.091,L,h,.182,band,panel);
 for(const [l,r] of [[0,2.74],[4.48,L]])solid((l+r)/2,y+h/2,10.097,r-l,h,.188,wall,panel);
 zones.push([L/2,11.35,L,2.7,'facade']);
 box(L/2,y+h+.024,11.371,L+.063,.148,2.759,0x403f40,M.rough);
 for(const x of [.102,L-.124]){
  box(x,y+h+.216,11.316,.192,.564,2.752,band,panel);
  box(x,y+h+.524,11.316,.218,.056,2.779,0xc8bda9,M.marble);
  for(let k=0;k<2;k++)box(x,y+h+.69+k*.202,11.316,.042,.047,2.759,rail,metal)
 }
 courtRail38(0,L,y+h,D-.068,true);
 for(const x of [.157,L-.157]){
  box(x,y+h/2+.23,D-.052,.253,h+.476,.219,column,panel);
  drainLine(x+(x>1?-.242:.242),y,D+.035,h+.042,1,.318)
 }
 for(let j=0;j<5;j++){
  const Y=y+j*levelH;
  // 正面端墙分色，教学翼向阳侧窗组与其余开间相接。
  box(-.091,Y+.133,4.975,.087,.277,2.897,0x908e81,panel);
  box(-.028,Y+.13,11.351,.074,.262,2.687,0x908e81,panel);
  box(-.04,Y+3.479,8.209,.234,.31,9.161,0xe6e1d3,panel);
  box(.032,Y+1.81,6.362,.259,3.599,.197,column,panel);
  box(.032,Y+1.81,10.044,.259,3.599,.197,column,panel);
  box(-1.813,Y+3.566,8.21,.222,.073,1.17,0x9a9e9d,metal);
  box(-1.813,Y+3.517,8.21,.171,.036,1.097,0xe1eeee,M.lit);
  const q=span/2;
  box(q,Y+2.06,.052,span-.772,2.36,.158,0x686057,M.rough);
  opening(q,Y+2.06,-.028,span-.91,2.19,0x859ea9,false,-1,j>0);
  box(q,Y+.881,-.062,span-.69,.101,.368,0xb7b2aa,M.marble);
  box(q,Y+3.735,.044,span-.26,.198,.186,trim,panel);
  // 临院一面为成组的磨砂高窗，窗带延续到西楼梯间。
  for(let i=0;i<4;i++){
   const x=.559+(L-1.118)*(i+.5)/4,w=(L-1.118)/4;
   opening(x,Y+2.461,D+.068,w-.073,1.218,[0x72868c,0x839196,0x657a80][(i+j)%3],false,1,false);
   box(x,Y+1.795,D+.077,w,.09,.237,0xd3cabb,M.marble);
   const cy=i<2?2.633:2.458,ch=i<2?.863:1.213;
   box(x,Y+cy,D-.208,w-.137,ch,.057,0xb7cccd,enamel);
   for(let k=-1;k<=1;k++)box(x+.462*k*w,Y+cy,D-.246,.046,ch+.042,.06,0xe7e8e1,metal);
   for(const side of [-1,1])box(x,Y+cy+side*ch/2,D-.245,w-.092,.048,.064,0xe7e8e1,metal)
  }
  box(L/2,Y+3.762,D+.037,L,.172,.092,trim,panel);
  box(L/2,Y+3.652,D+.019,L,.071,.088,column,panel);
  // 楼板、净宽 1.74 米的敞口、蓝色导牌。
  box(L/2,Y-.101,11.382,L,.212,2.72,0xd8d6c9,M.slate);
  if(j)block(L/2,Y-.101,11.382,L,.212,2.72);
  floor(L/2,11.37,L,2.773,Y+.009);
  box(L/2,Y+3.474,11.382,L,.157,2.716,0xe5e5de,M.turn);
  box(3.61,Y+3.117,10.097,1.769,1.375,.191,wall,panel);
  for(const [l,r] of [[0,2.74],[4.48,L]]){
   box((l+r)/2,Y+.48,9.983,r-l,.95,.054,0xdedfd6,panel);
   box((l+r)/2,Y+.095,9.951,r-l,.181,.046,0x89867c,panel);
   box((l+r)/2,Y+.957,9.96,r-l,.035,.057,0xbabbb2,metal);
  }
  for(const x of [2.74,4.48])box(x,Y+1.213,10.096,.071,2.436,.262,0x848d8b,metal);
  box(3.61,Y+2.444,10.096,1.804,.073,.263,0x8a978e,metal);
  box(3.61,Y+2.815,9.972,1.011,.391,.084,0xb4b7ac,metal);
  add(quad,3.61,Y+2.815,9.925,.962,.361,1,0xffffff,sign);
  // 双面侧牌，顺着走廊走近时就能读到。
  box(2.471,Y+2.924,9.625,.072,.318,.801,0xafbab9,metal);
  for(const k of [-1,1])add(quad,2.471+.039*k,Y+2.924,9.625,.755,.282,1,0xffffff,sign,k*PI/2);
  for(const x of [2.371,6.55,10.694]){
   box(x,Y+3.324,11.449,1.143,.059,.185,0x969f99,metal);
   box(x,Y+3.282,11.449,1.072,.037,.156,0xebedeb,M.lit)
  }
  // 入口内的洗手台，隔间退至一侧，进出路线与外廊分开。
  solid(2.663,Y+.429,12.224,4.392,.85,.598,0xc4cbca,panel);
  box(2.663,Y+.874,12.221,4.434,.083,.657,0xedece7,enamel);
  box(2.663,Y+.991,12.496,4.434,.201,.116,ceramic,enamel);
  for(const x of [1.206,2.665,4.128]){
   box(x,Y+1.604,12.506,1.225,.966,.053,0xa9b1ac,metal);
   box(x,Y+1.608,12.465,1.165,.909,.054,0x8ea8ad,M.glass);
   box(x,Y+.925,12.173,.623,.034,.38,0xb8c4c4,enamel);
   box(x,Y+.946,12.173,.522,.014,.302,ceramic,enamel);
   tube(x,Y+.956,12.173,.039,.013,0x636d6b,metal);
   tube(x,Y+1.068,12.413,.028,.31,rail,metal);
   bar(x,Y+1.212,12.41,x,Y+1.212,12.226,.028,rail,metal)
  }
  solid(5.28,Y+1.102,11.902,.111,2.213,1.384,0xc2c9c3,panel);
  const n=6,w=(L-5.57)/n;
  block(5.4+n*w/2,Y+1.04,11.99,n*w,2.116,1.138);
  for(let k=0;k<n;k++){
   const x=5.4+w*(k+.5);
   box(x,Y+1.092,11.948,w-.041,1.976,1.103,blue,panel);
   box(x-w/2,Y+1.1,11.369,.068,2.078,.103,0xd1dbcf,metal);
   box(x+w*.326,Y+1.061,11.376,.137,.067,.065,rail,metal);
   box(x-w/2,Y+.072,11.368,.052,.142,.079,0x575454,metal)
  }
  box(5.4+n*w/2,Y+2.132,11.375,n*w,.069,.117,0xd2d8ce,metal)
 }
}

// 西翼从西端量起 13.48 至 15.44 米是原折返梯与各层走廊的连接口。
function innerFlight(w,h,y){
 place(-w/2+13.48,203.04,PI,()=>switchback(0,-1,true))
}

function upperSchool(){
 const was=seed;seed=216434;
 const y=studyY,H=y+levelH*5;
 // 细长栏板、压顶与分格在斜俯视下构成立面的主线，与窗框一同保留。
 M.zhiFrame=setMat(M.metal.clone(),{reach:190});
 M.zhiPanel=setMat(M.wall.clone(),{reach:225,tag:'wall'});
 // 航拍中门厅东侧是直翼，西侧斜转接圆廊。东侧四层短翼降一层。
 classFace(1,173.5,27.18,167.30,5);
 classFace(40.843,167.30,68.9,167.30,5);
 classFace(68.9,167.30,95.098,172.5,5,4);
 schoolPortal();portalDeck38();elbow38(y);
 place(0,5.88,0,()=>zhiBack(y));
 place(zhiExtension,0,0,()=>zhiWing(y));
 plantedCourt(y);
 for(let i=0;i<16;i++){
  const t=i*PI/32,u=t+PI/32;
  const pt=(a,r)=>[6.32-r*Math.sin(a),y+.03,198.9-r*Math.cos(a)];
  sheet([pt(t,9.91),pt(u,9.91),pt(u,13.006),pt(t,13.006)],M.paver,0xd7c1a6);
  bar(...pt(t,9.92),...pt(u,9.92),.033,0xa98f7c,M.rough);
  bar(...pt(t,12.97),...pt(u,12.97),.034,0x9f846b,M.rough)
 }

 seed=was
}


// 楼间坡道旁的圆窗楼和两段弧形窗带。
function roundArts(){
 const seedAt=seed,x=96.6,s=114.6,y=2*rise,b=y+1.44,r=8.42,h=17.72;
 seed=7447;
 const ivory=0xf8f3ed,blush=0xd09f9b;
 // 远观的轮廓依靠栏杆、窗框和阶梯阴影；避免仅剩整排深玻璃。
 const frame=setMat(M.metal.clone(),{reach:185});
 const trim=setMat(M.marble.clone(),{reach:165});
 const glass=[0xcadbe1,0xa3bac3,0x9db4be,0xb4c4c5,0x829ba7,0xb6c6ce];
 const railTint=0xa2aaad;

 zones.push([x,s,2*r,2*r,'art']);
 // 圆楼外筒与内筒各自开口，环形楼板的中央能向下看见底层。
 add(new T.CylinderGeometry(r,r,1,144,1,true),x,y+(h+1.44)/2,s,1,h+1.44,1,ivory,M.wall,0,0,0,12,4.65);
 const bore=4.06;
 const inner=new T.CylinderGeometry(1,1,1,48,1,true);
 inner.scale(-1,1,1);
 // 反转三角形后可直接从天井里看见筒壁。
 const idx=inner.index.array;
 for(let i=0;i<idx.length;i+=3){let v=idx[i];idx[i]=idx[i+2];idx[i+2]=v}
 inner.computeVertexNormals();
 add(inner,x,b+h/2,s,bore,h,bore,0x90867e,M.cut,0,0,0,5,4);
 function ring(Y,R,r0,c,m=M.roof){
  add(new T.RingGeometry(r0,R,60),x,Y,s,1,1,1,c,m,0,-PI/2,4,4)
 }
 ring(b+h+.02,r+.04,bore,0xa99e94);ring(b+.02,r,0,0x5e615b,M.rough);
 add(new T.CylinderGeometry(bore,bore,.62,48,1,true),x,b+h+.29,s,1,1,1,0xece3d4,M.cut);
 ring(b+h+.59,bore+.26,bore,ivory,M.marble);
 add(new T.CylinderGeometry(bore+.26,bore+.26,.59,80,1,true),x,b+h+.3,s,1,1,1,0xc3b7ab,M.turn);
 for(let j=0;j<5;j++){
  let Y=b+j*3.48;
  ring(Y+.001,bore+.02,bore-.27,0xa99c8e,M.rough);
  add(new T.CylinderGeometry(r+.035,r+.035,.078,144,1,true),x,Y,s,1,1,1,0xb9a89f,M.turn);
  for(let k=0;k<20;k++){
   const a=k*PI/10;
   let xp=x+Math.sin(a)*(bore-.035),zp=s-Math.cos(a)*(bore-.035);
   box(xp,Y+1.66,zp,.765,1.7,.086,0x535a5e,M.glass,a);
  }
 }
 // 顶层扶手按整圆和半圆连续拉弯。栏杆柱距及走廊碰撞仍沿原平面。
 for(let H of [.36,.75])add(new T.TorusGeometry(r-.12,H>.5?.041:.023,6,144),x,b+h+H,s,1,1,1,railTint,frame,0,-PI/2);
 add(new T.CylinderGeometry(r+.053,r+.053,.346,144,1,true),x,b+h-.162,s,1,1,1,blush,trim,0,0,0,16,1);
 add(new T.RingGeometry(r-.153,r+.053,144),x,b+h+.012,s,1,1,1,0xe6cebc,trim,0,-PI/2);
 for(let i=0;i<36;i++){
  let a=i*TAU/36,A=q=>x+q*Math.sin(a),Z=q=>s-q*Math.cos(a),v=r-.12;
  tube(A(v),b+h+.381,Z(v),.036,.762,railTint,frame);
  const d=(r+bore)/2;
  let xx=A(d),ss=Z(d),l=(r-bore)*.5;
  colliders.push([xx-3.28,xx+3.28,ss-3.28,ss+3.28,y,b+h+.14,[xx,ss,Math.cos(a),Math.sin(a),.779,l]]);
 }
 block(x,y+.72,s,bore*1.86,1.45,bore*1.86);
 for(let k of [-1,1]){
  for(let a0 of [.6,1.14,1.78,2.42,3.02]){
   let a=k*a0,X=d=>x+Math.sin(a)*d,S=d=>s-Math.cos(a)*d;
   for(let j=0;j<5;j++){
    let Y=b+1.7+3.48*j;
    add(new T.CircleGeometry(.637,28),X(r+.17),Y,S(r+.17),1,1,1,glass[(j+Math.round(a0*6))%6],M.glass,a);
    add(new T.TorusGeometry(.65,.127,6,28),X(r+.181),Y,S(r+.181),1,1,1,0xc9a68d,trim,a,0,PI/8);
    box(X(r+.21),Y,S(r+.21),.076,1.13,.07,white,frame,a);
    if(a0<1.23){
     for(let side of [-1,1])box(X(r+.279)+side*.53*Math.cos(a),Y,S(r+.279)+side*.53*Math.sin(a),.082,.167,.132,0xa49789,frame,a);
     box(X(r+.24),Y-.016,S(r+.24),1.067,.036,.054,0xb1a99c,frame,a);
     schoolJoinery.stain(X(r+.021),Y-.616,S(r+.021),.648,.536+.268*Math.sin(a*18+5*j),-1,a)
    }
    add(new T.RingGeometry(.531,.673,28),X(r+.316),Y,S(r+.316),1,1,1,0xfff6ec,trim,a)
   }
  }
  for(let u of [.165,.83,1.52,2.03,2.74]){
   let a=k*u,X=d=>x+Math.sin(a)*d,S=d=>s-Math.cos(a)*d;
   box(X(r+.008),b+9.82,S(r+.008),1.41,12.53,.21,0xd7c5bb,M.rough,a);
   for(let j=1;j<5;j++){
    let Y=b+1.65+3.48*j;
    box(X(r+.15),Y,S(r+.15),1.18,2.36,.156,glass[(j+Math.round(u*7))%6],M.glass,a);
    box(X(r+.26),Y,S(r+.26),.066,2.33,.067,ivory,frame,a);
    box(X(r+.253),Y+.529,S(r+.253),1.219,.058,.091,ivory,frame,a);
    box(X(r+.235),Y-1.192,S(r+.235),1.328,.132,.237,0xe6dac9,trim,a)
   }
   for(let side of [-1,1])box(X(r+.27)+side*.74*Math.cos(a),b+9.9,S(r+.27)+side*.74*Math.sin(a),.18,12.5,.45,ivory,M.marble,a);
   add(new T.TorusGeometry(.73,.097,6,22,PI),X(r+.29),b+16.14,S(r+.29),1,1.26,1,ivory,trim,a)
  }
 }
 const front=s-r;
 // 入口扇形踏步沿圆楼放射，曲线的落脚面与石面的边界使用同一个圆心。
 const cz=115.02;
 for(let i=0;i<9;i++){
  const h=.16*(i+1),R=14.27-i*.473,a=.406-.0033*i,inner=R-.481;
  const XX=(a,r)=>x+r*Math.sin(a),SS=(a,r)=>cz-r*Math.cos(a);
  for(let j=0;j<16;j++){
   const A=-a+j*a/8,B=A+a/8,l=XX(A,R),t=XX(B,R),z1=SS(A,R),z2=SS(B,R);
   const c=i%3===0?0xd6bfaa:0xd9c9b5;
   sheet([[l,y,z1],[t,y,z2],[t,y+h,z2],[l,y+h,z1]],M.ashlar,c,[j*.22,0,(j+1)*.22,0,(j+1)*.22,h/4,j*.22,h/4]);
   sheet([[l,y+h,z1],[t,y+h,z2],[XX(B,inner),y+h,SS(B,inner)],[XX(A,inner),y+h,SS(A,inner)]],M.ashlar,c,[j*.22,0,(j+1)*.22,0,(j+1)*.22,.13,j*.22,.13])
  }
  for(let A of [-a,a])sheet([[XX(A,R),y,SS(A,R)],[XX(A,inner),y,SS(A,inner)],[XX(A,inner),y+h,SS(A,inner)],[XX(A,R),y+h,SS(A,R)]],M.ashlar,0xc7b6a4,[0,0,.17,0,.17,h/4,0,h/4]);
  floors.push([x-R*Math.sin(a),x+R*Math.sin(a),cz-R,cz-inner*Math.cos(a)+.041,(X,S)=>Math.hypot(X-x,cz-S)<=R+.011&&Math.hypot(X-x,cz-S)>=inner-.011?y+h:-100,'石'])
 }
 box(x,b-.72,105.98,6.48,1.44,1.99,0xba9c7b,M.steps);
 floor(x,105.98,6.48,1.99,b);


 ao(x,y,front-4.91,12.34,4.14);
 box(x,b+1.64,front-.069,5.32,3.35,.42,0x332726,M.glass);
 box(x,b+2.63,front-.372,5.1,.156,.124,0x97613e,frame);
 for(const t of [-1,1])box(x+1.676*t,b+1.636,front-.348,.14,3.18,.148,0x985831,frame);
 for(let i=-14;i<=14;i++)box(x+i*.177,b+1.55,front-.31,.053,3.1,.056,0xb79650,frame);
 box(x,b+3.64,front-.47,6.7,.95,1.98,ivory,M.marble);
 // 雨水收边、底槽、块材接缝与门下钢轨。曲面两侧落水痕沿径向排布。
 box(x,b+4.102,front-1.457,6.754,.077,.157,0xbeafa4,M.metal);
 box(x,b+3.202,front-1.467,6.711,.059,.073,0xcab5a0,trim);
 box(x,b+3.157,front-1.27,6.632,.028,.057,0x77695f,M.rough);
 for(let j=-3;j<=3;j++){
  if(j<3)box(x+(j+.5)*.962,b+3.632,front-1.464,.014,.832,.012,0xb8ada2,M.detail);
  schoolJoinery.stain(x+j*.962,b+4.066,front-1.473,.948,.354+.217*Math.sin(j*2.336))
 }
 for(let f of [.072,.243,2.891])box(x,b+f,front-.355,5.094,.069,.074,0x795133,M.metal);
 for(let t of [-1,1]){
  box(x+t*.074,b+1.384,front-.392,.068,2.486,.089,0x8b653e,M.metal);
  box(x+t*.155,b+1.182,front-.465,.049,.596,.062,0xb59a67,M.metal);
  for(let l of [-1,1])box(x+t*.115,b+1.182+l*.259,front-.433,.114,.048,.11,0x9f875b,M.metal);
  box(x+t*2.91,b+.178,front-.322,.669,.374,1.03,0x92847b,M.marble)
 }
 for(let k of [-1,1]){
  for(let j=0;j<6;j++)box(x+k*(2.31-.043*j*j),b+2.93+j*.084,front-1.33,.64,.158,.179,ivory,M.marble);
  box(x+k*2.24,b+1.55,front-.44,.196,2.93,.059,0xb27038,M.wood)
 }
 for(let k of [-1,1]){
  box(x+k*2.91,b+1.73,front-.31,.63,3.43,.99,0xe7b88b,M.wall);
  for(let i=0;i<5;i++){
   const u=q=>x+k*(.54+q*.144-.031*(q-1)**2);
   bar(u(i),b+4.04+i*.38,front-1.32,u(i+1),b+4.42+i*.38,front-1.32,.106,0xa83325,frame)
  }
 }
 for(let k=-3;k<=3;k++)box(x+k*.204,b+4.88,front-1.31,.028,1.58,.05,0xdbb85b,frame);
 box(x,b+4.15,front-1.29,1.66,.21,.18,0x8e261e,M.metal);
 box(x,b+17.452,front,3.762,2.159,.52,0xeac4b2,M.wall);
 for(let i=0;i<13;i++){
  const q=i/12,j=1.91-.825*q;
  box(x,b+18.554+.067*i,front,2*j,.075,.52,0xeac4b2,trim)
 }
 box(x,b+19.403,front,2.207,.133,.633,0xceaca2,trim);
 add(new T.CircleGeometry(.88,36),x,b+17.81,front-.33,1,1,1,0xb34a2b,M.base);
 add(new T.TorusGeometry(.864,.057,5,32),x,b+17.81,front-.355,1,1,1,0xe2ba67,M.metal);
 for(let k of [-1,1])bar(x,b+17.68,front-.375,x+k*.61,b+18.33,front-.375,.14,0xf6cc78,frame);
 box(x,b+17.47,front-.37,.22,.89,.085,0xf6cc78,frame);
 for(let j=0;j<3;j++){
  let v=b+14.365-j*2.432;
  box(x,v,front-.18,1.24,1.46,.16,0x3e3938,M.metal);
  const plaque=sign(x,v,front-.29,1.21,1.36,'音乐楼'[j],null,'#f5cb76',0,true,true);
  plaque.userData.facadeSign=true
 }
 // 扁长的两侧翼楼，两层通高窗，后方接圆厅。
 for(let k of [-1,1]){
  let u=x+14.4*k,z=112.88,R=4.09;
  zones.push([u,z,2*R,2*R+6,'wing']);
  let base=y+2.18,top=base+10.4;
  solid(u,(y+top)/2,z,R*2,top-y,6.12,0xeee5db,M.wall);
  for(let side of [-1,1]){
   let cz=z+3*side;
   tube(u,(y+top)/2,cz,R,top-y,ivory,M.turn,R,96);
   for(let t=1;t<=5;t++){
    let f=(t-.5)/5;
    block(u,(y+top)/2,cz+side*R*f,R*2*Math.sqrt(1-f*f),top-y,R*.2+.009)
   }
   for(let i=0;i<16;i++){
    let a=(side>0?PI:0)+(i-7.5)*PI/16,X=u+(R+.024)*Math.sin(a),Z=cz-(R+.024)*Math.cos(a);
    for(let j=0;j<2;j++){
     let Y=base+2.7+4.67*j;
     const pane=glass[(Math.floor((i+1)*.408)+j*3+(side>0?1:0)+(k>0?2:0))%6];
     box(X,Y,Z,.805,3.48,.136,pane,M.glass,a);
     for(let p of [-1,1])box(X,Y+p*1.748,Z,.827,.12,.232,0xd5cec6,trim,a);
     box(X+.386*Math.cos(a),Y,Z+.386*Math.sin(a),.061,3.57,.197,white,frame,a);
     box(X,Y+.46,Z,.829,.074,.177,white,frame,a)
    }
    if(i%4===0){
     const U=X-.392*Math.cos(a),W=Z-.392*Math.sin(a);
     box(U,base+5.103,W,.227,10.654,.386,blush,M.wall,a);
     box(U,top+.233,W,.28,.677,.397,0xd7b3ab,trim,a)
    }
    box(X,top-.126,Z,.842,.43,.21,blush,M.wall,a);
    tube(X,top+.327,Z,.036,.662,railTint,frame);
   }
   for(const H of [.273,.653])add(new T.TorusGeometry(R+.024,H>.5?.034:.024,6,56,PI),u,top+H,cz,1,1,1,railTint,frame,0,-side*PI/2);
   tube(u,top+.015,cz,R-.076,.051,0x86746b,M.roof,R-.076,96);
  }
  box(u,top+.037,z,2*R-.156,.057,6.22,0x86746b,M.roof);
  for(let a of [-1,1]){
   box(u+a*R,top-.066,z,.187,.279,6.012,blush,M.rough);
   for(const r of [.273,.653])box(u+a*R,top+r,z,.07,.055,6.076,railTint,frame);
   for(let i=-2;i<=2;i++)tube(u+a*R,top+.294,z+i*1.244,.029,.536,steel,M.rail);
   tube(u+a*(R+.106),y+6.326,z+.242,.057,12.547,0xccac9f,M.rail);
   box(u+a*(R+.093),y+.492,z+.242,.211,1.095,.183,0xad9f8e,M.rough)
  }
  for(let a of [-1,1]){
   for(let i=0;i<2;i++){
    box(u+a*R,base+2.7+4.67*i,z,.24,3.48,5.99,0xc7d8d9,M.glass);
    for(let j=-4;j<=4;j++)box(u+a*(R+.14),base+2.7+4.67*i,z+j*.705,.072,3.57,.071,white,frame);
    box(u+a*(R+.16),base+3.16+4.67*i,z,.054,.083,6,white,frame)
   }
   box(u+a*(R+.04),base+5.01,z,.2,10.95,.288,blush,M.wall)
  }
  // 旧航拍可见两座弧窗侧翼与圆厅之间的短连接，屋面低于圆厅。
  // 按翼楼原有分层收边，不设露天梯、挑台或通顶立柱。
  const cx=x+9.29*k,F=112.14,W=2.92,Z=4.17;
  solid(cx,(top+y)/2,F+Z/2,W,top-y-.13,Z,0xd7b8a9,M.wall);
  box(cx,top-.072,F+Z/2,W+.096,.131,Z+.17,0x675e55,M.rough);
  for(const side of [-1,1]){
   const S=F+Z*(side+1)/2;
   for(let j=0;j<2;j++){
    const Y=base+2.67+4.67*j;
    box(cx,Y,S,2.37,3.19,.142,0x555c5b,M.glass);
    for(let d of [-1,0,1])box(cx+d*.948,Y,S+side*.1,.064,3.27,.092,0xbbc4bf,M.metal);
    box(cx,Y+.754,S+side*.11,2.24,.061,.093,0xc1c7c2,M.metal);
    box(cx,Y-1.633,S+side*.099,2.51,.122,.204,0xcabeb0,trim)
   }
   for(let Y of [base,base+5.01,top-.12])box(cx,Y,S+side*.054,W,.22,.16,ivory,trim);
  }
  ao(cx,y,F,3.8,2.35);
  box(u,y+1.09,105.98,8.14,2.18,3.83,0xa59a8c,M.stone);
  block(u,y+1.08,105.98,8.16,2.22,3.85);
  stoneBed(x+11.83*k,102.51,y,13.75,3.51,1.08);
  for(let t=0;t<9;t++){
   const a=t*PI/16;
   box(x+k*(16.44+2.05*Math.sin(a)),y+.631,102.77-2.06*Math.cos(a),.492,1.233,.263,0xada294,M.rough,k*a);
   shrub(x+k*(16.44+1.682*Math.sin(a)),y+1.24,102.77-1.702*Math.cos(a),.82,0x5e7637)
  }
  for(let i=0;i<3;i++){
   let X=x+(6.1+i*1.9)*k;
   juniper(X,y+1.2,102.77+(i%2)*.7,5.69+1.622*Math.sin(i*2.86+k));
  }
  for(let i=0;i<9;i++){
   let X=x+(10.6+i*.97)*k;
   shrub(X,y+1.24,102.14,1.14,0x436641);
   // 花序落在灌木叶面，沿枝干出梢，避免整体悬空。
   for(let j=0;j<5;j++){
    const a=i*2.147+j*1.633,h=1.98+.144*Math.sin(j*4.144+i*4.223);
    const q=X+.231*Math.sin(a),z=102.127+.265*Math.cos(a);
    bar(X,y+1.638,102.14,q,y+h,z,.016,0x496331,M.detail);
    add(sphere,q,y+h,z,.099,.081,.09,(i+j)%3?0xb43161:0xd8658c,M.detail)
   }
  }
 }
 seed=seedAt
}

// 黄色艺体楼。参考实景左侧挑窗、三排拱窗长塔、中间退进的雨篷以及四开间矮翼。
function artWindow(x,y,s,w,h,arch=false,a=0,shade=0x82939c,grille=false){
 // 坐标取洞口底端，窗台、洞口深度、外金属框和上亮扇分别制作。
 const cs=Math.cos(a),sn=Math.sin(a),frame=s<111&&(arch||a===0||a===-PI/2)?M.rail:M.metal;
 const seg=(u,v,z,W,H,D,c,m)=>box(x+cs*u+sn*z,y+v,s+sn*u-cs*z,W,H,D,c,m,a);
 const r=w*.5,body=h-(arch?r*.86:0),rim=0xe1dbca,pale=0xbcb7a9;
 seg(0,body*.5,.023,w+.092,body+.06,.079,0x695e53,M.rough);
 seg(0,body*.5,.064,w,body,.051,shade,M.glass);
 const count=arch?2:Math.max(3,Math.round(w/.73));
 for(let n=0;n<=count;n++)seg(-r+n*w/count,body*.5,.099,n===0||n===count?.068:.052,body,.052,rim,frame);
 if(!arch||body>1.6)seg(0,body*.672,.103,w,.059,.05,pale,frame);
 if(arch){
  add(new T.CircleGeometry(r,16,0,PI),x+.073*sn,y+body,s-.073*cs,1,.86,1,shade,M.glass,a);
  add(new T.RingGeometry(r-.028,r+.056,16,1,0,PI),x+.097*sn,y+body,s-.097*cs,1,.86,1,rim,frame,a);
  seg(0,body,.104,w+.064,.068,.053,rim,frame);
  seg(0,body+r*.419,.092,.047,r*.814,.042,pale,frame)
 }else seg(0,h+.029,.061,w+.149,.077,.18,0xd3bf9b,M.rough);
 seg(0,-.041,.073,w+.139,.076,.199,0xd8cdb8,M.marble);
 if(w>=2.655&&s<110&&a===0){
  const i=Math.floor(x*11+s*3+y*6)%count,q=w/count;
  if(i%2===0){
   const px=-r+(i+.5)*q;
   seg(px,.339*body,.092,q*.908,.625*body,.017,0x464b4b,M.rough);
   seg(px+.071,.339*body,.125,q*.79,.618*body,.036,0x6c8a96,M.glass);
   seg(px-q*.395+.069,.339*body,.142,.038,.618*body,.045,0xb5b2a6,frame)
  }
 }
 if(grille){
  const bars=Math.ceil(w/.151);
  for(let k=0;k<=bars;k++)seg(-r+w*k/bars,body*.5,.161,.019,body,.02,0x807d71,M.detail);
  for(let v of [.113,.529,.954])seg(0,body*v,.169,w+.07,.031,.03,0x8b877c,M.metal)
 }
}
function gymHall(){
 const was=seed;seed=45243;
 const b=2*rise,ivory=0xffe6a7,plaster=0xf7daa0,brick=0x8c4e36,iron=0x77746f;
 const L=131.13,R=137.57,F=99.5,B=110.03,C=(L+R)/2,W=R-L,D=B-F,Z=(F+B)/2;
 const h=[0,5.003,9.139,12.599,16.034,19.525,22.956];
 zones.push([C,Z,W,D,'tower'],[140.46,105.1,5.78,9.85,'facade'],[149.95,104.84,13.44,9.85,'facade']);
 solid(C,b+11.478,Z,W,22.956,D,ivory,M.wall);
 box(C,b+.313,Z,W+.113,.665,D+.11,0x998a77,M.rough);
 // 高塔正面每层三扇拱窗，底层与二层窗洞较高，横带在转角连续。
 for(let j=0;j<6;j++){
  const y=b+h[j],H=h[j+1]-h[j],a=j<2?1.134:.966,Hw=j===0?2.863:j===1?2.327:1.79;
  box(C,b+h[j+1]-.09,Z,W+.127,.231,D+.157,brick,M.wall);
  box(C,b+h[j+1]-.227,Z,W+.08,.071,D+.073,0xab7653,M.rough);
  for(let k=-1;k<=1;k++){
   const X=C+k*1.789;
   artWindow(X,y+a,F,1.016,Hw,true,0,j===0?0x96a7a9:j%2?0x738187:0x859395,j===0);
   artWindow(L,y+a,F+2.337+k*1.525,.962,Hw,true,-PI/2,0x85999b,j===0);
   const len=.1+((j+2)*(k+3)%7)*.083;
   box(X+.419,y+a-.092-len/2,F-.005,.098,len,.011,0xd6b77e,M.detail)
  }
  if(j>2)for(let i=0;i<3;i++)artWindow(R,y+.962,101.438+i*1.995,1.006,1.84,true,PI/2,0x9ba6a8);
  artWindow(C,y+1.025,B,4.972,1.77,false,PI,0x9ba6a7);
  // 左侧拐角悬挑窗带，从二楼起架空，下方可穿行。
  if(!j)continue;
  if(j===5){
   // 四层高的挑窗到此结束。收进高层的短翼留一扇横窗。
   box(L-.744,y+.118,106.925,1.647,.237,6.427,0xd6c494,M.marble);
   box(L-.716,y+.261,106.925,1.482,.093,6.221,0x84725e,M.rough);
   artWindow(L,y+.957,106.935,3.962,1.159,false,-PI/2,0x92a4a9);
   continue
  }
  const v=y+(j===1?.544:.632),Ht=H-1.151,depth=6.317,zc=106.926;
  box(L-.713,y+H*.5,zc,1.434,H,depth,plaster,M.wall);
  box(L-.732,y+H-.092,zc,1.521,.226,depth+.068,brick,M.wall);
  box(L-.728,y+.043,zc,1.511,.097,depth+.051,0xecc68e,M.rough);
  artWindow(L-1.431,v,zc,depth-.248,Ht,false,-PI/2,0x9aafb7);
  for(let j of [-1,1]){
   const s=zc+depth*.5*j;
   artWindow(L-.728,v,s,1.288,Ht,false,j===1?PI:0,0x839da8);
   box(L-1.451,v+Ht*.5,s-.05*j,.086,Ht+.112,.09,0xe5dfc9,M.metal)
  }
 }
 box(C,b+23.232,Z,W+.103,1.044,D+.122,0x8a6248,M.wall);
 box(C,b+23.818,Z,W+.311,.119,D+.299,0x5c5148,M.cornice);
 box(C,b+23.112,F-.122,W+.105,1.395,.245,0x643f33,M.wood);
 box(L-.123,b+23.112,Z,.248,1.395,D+.078,0x80513d,M.wall);
 sign(C,b+23.115,F-.284,5.512,1.413,'艺 体 楼',null,'#fff4d7',0,true,true).userData.facadeSign=true;
 for(let [x,z,H] of [[134.26,102.68,3.833],[141.381,107.185,4.87]]){
  const y=b+(x<138?23.882:22.342);
  tube(x,y+H/2,z,.068,H,iron,M.rail,.05);
  tube(x-.161,y+H-.596,z,.086,1.209,0xe2e1d6,M.rail,.089);
  for(let k of [-1,1]){
   bar(x,y+H*.61,z,x+.68*k,y+.052,z+k*1.286,.015,iron,M.rail);
   box(x-.083,y+H-.627+.295*k,z,.168,.045,.054,iron,M.metal)
  }
 }
 // 入口向里收两层净高，檐下的门扇及雨棚采用酒红铁皮与窄竖棂。
 const mid=140.446;
 solid(mid,b+12.947,105.355,5.76,14.995,9.433,0xf2d7a0,M.wall);
 solid(mid,b+2.756,107.123,5.762,5.512,5.89,0xae916b,M.wall);
 box(mid,b+5.936,102.24,5.737,1.062,3.957,0x6e5a46,M.rough);
 box(mid,b+2.609,104.14,5.269,5.053,.135,0x424449,M.glass);
 box(mid,b+2.063,104.036,4.732,4.126,.153,0x484544,M.metal);
 for(let i=-11;i<=11;i++)box(mid+i*.208,b+2.574,103.891,.047,5.087,.067,0x856349,M.metal);
 for(let h of [.274,1.968,3.891,5.052])box(mid,b+h,103.867,4.86,.087,.083,0x877460,M.metal);
 for(let j of [-1,1]){
  box(mid+j*2.702,b+2.676,102.289,.34,5.452,4.237,0xe7c38a,M.wall);
  block(mid+j*2.702,b+2.676,102.289,.34,5.452,4.237);
  box(mid+j*2.702,b+2.503,100.032,.318,4.935,.14,0x87553d,M.rough)
 }
 box(mid,b+6.286,99.98,5.947,.258,1.839,0x8e4231,M.cornice,0,.403);
 box(mid,b+5.893,99.122,6.072,.182,.231,0x6b3025,M.metal);
 for(let j=0;j<=18;j++)box(mid-2.773+j*.307,b+6.427,99.983,.039,.031,1.84,0xb76846,M.metal,0,.403);
 box(mid,b+.012,101.392,5.746,.044,5.562,0xa49b8c,M.slate);
 ao(mid,b+.045,101.85,10.37,8.54);
 for(let j=0;j<4;j++){
  const y=b+7.558+j*3.313;
  artWindow(mid,y,100.64,5.245,j===0?1.54:.972,false,0,0x8d948c);
  box(mid,y-.952,100.569,5.779,.224,.236,brick,M.wall);
  artWindow(mid,y,110.089,4.987,1.163,false,PI,0x959d99)
 }
 box(mid,b+20.462,105.27,5.896,.165,9.85,brick,M.cornice);
 for(let x of [138.216,140.654,142.899])for(let s of [101.38,105.5,109.66]){
  const H=1.612+(s-105.043)*.081;
  box(x,b+20.511+H*.5,s,.124,H,.128,iron,M.rail);
  if(x===142.899)bar(x,b+20.618,s,x-.862,b+20.441+H,s,.036,iron,M.rail)
 }
 for(let z of [101.38,105.5,109.66])box(mid,b+21.952+(z-105.043)*.081,z,6.077,.143,.155,0x654430,M.rail);
 box(mid,b+22.098,105.043,6.443,.216,10.561,0x87402f,M.roof,0,.081);
 for(let i=-4;i<=4;i++)box(mid+i*.756,b+22.236,105.021,.049,.049,10.501,0x9a5240,M.metal,0,.081);
 box(C,b+23.915,Z,W-.412,.129,D-.48,0x79685d,M.rough);
 for(let p of [-1,1])box(C+p*(W/2-.134),b+23.984,Z,.213,.177,D-.074,0xaf9a80,M.rough);
 for(let z of [B-.137,F+.137])box(C,b+23.994,z,W-.247,.174,.129,0x9a8878,M.rough);
 // 矮翼两排通长窗，末层成组的拱窗，檐口条带平接入口。
 const left=143.312,right=156.78,c=(left+right)*.5,d=right-left,front=99.92,back=109.521,zc=(front+back)/2;
 solid(c,b+6.748,zc,d,13.496,back-front,ivory,M.wall);
 box(c,b+.385,zc,d+.095,.809,back-front+.099,0x948376,M.rough);
 for(let j of [0,1]){
  const y=b+1.305+j*4.723;
  for(let i=0;i<4;i++){
   const q=left+(i+.5)*d*.25;
   artWindow(q,y,front,2.944,3.056,false,0,i%2===0?0x889fb0:0x9bafb5,j===0);
   artWindow(q,y,back,2.897,2.88,false,PI,0xa6afa9)
  }
  for(let k=-1;k<=1;k++)artWindow(right,y,zc+k*3.098,2.688,2.994,false,PI/2,0x8d9b9b,j===0);
  box(c,b+4.859+j*4.754,zc,d+.125,.238,back-front+.127,brick,M.wall)
 }
 for(let i=0;i<8;i++)artWindow(left+(i+.5)*d/8,b+10.681,front,.871,1.661,true,0,i%2?0x929a9c:0x808d8f);
 for(let i=-2;i<=2;i++)artWindow(right,b+10.681,zc+i*1.748,.909,1.665,true,PI/2,0x92a6ae);
 for(let i=0;i<4;i++)artWindow(left+(i+.5)*d*.25,b+10.568,back,2.691,1.536,false,PI,0x819497);
 box(c,b+13.347,zc,d+.178,.721,back-front+.232,0x8d5039,M.wall);
 box(c,b+13.761,zc,d+.215,.114,back-front+.316,0x6c5143,M.cornice);
 box(c,b+13.854,zc,d-.664,.184,back-front-.614,0x857d70,M.rough);
 for(let i=0;i<=4;i++){
  tube(left+i*d/4,b+6.42,front-.072,.054,12.94,0xceb688);
  if(i%2===0)box(left+i*d/4,b+6.46,front-.036,.229,13.017,.162,0xf3dda7,M.wall)
 }
 for(let i=0;i<=5;i++)box(c+(i-2.5)*2.594,b+13.971,zc,.072,.077,back-front-.426,0xaea18c,M.rough);
 for(let x of [left+.169,right-.169])box(x,b+13.937,zc,.162,.356,back-front-.169,0xb58767,M.rough);
 tube(R-.583,b+10.847,B+.175,.085,21.663,0xcab394);
 tube(L+.284,b+11.263,B+.111,.063,22.515,0xc0b593);
 stoneBed(134.297,98.642,b,6.16,1.181,.332);
 stoneBed(150.856,98.936,b,10.947,1.137,.262);
 ao(C,b-.001,F,13.514,6.44);
 ao(c,b+.004,front,d+3.07,5.552);
 // 馆体长向与两楼间公路平行。门廊面向西面的音乐楼，离下口较近。
 place(143.01-124.39,123.07+142.87,-PI/2,trainingHall);

 seed=was
}

// 黄色楼以北的独立体育馆。大跨度屋顶沿南北向起拱，低层入口朝两楼之间的通道。
// 用户目前只确认用途和相对方位，屋面、窗带及尺度为估计。
function trainingHall(){
 const y=2*rise,x=142.87,s=124.39,L=131.11,R=154.63,F=112.72,B=136.06,w=R-L,d=B-F;
 const stone=0x8e8a7c,metal=0x66777a,trim=0xdcd9c8;
 zones.push([x,s,w,d,'facade']);
 solid(x,y+5.045,s,w,10.09,d,0xefe0c2,M.wall);
 box(x,y+.541,s,w+.147,1.114,d+.146,stone,M.rough);
 for(let[k,g]of [[1,F],[-1,B]]){
  const a=k===1?0:PI;
  box(x,y+4.319,g-.058*k,w+.139,.388,.432,0x9b755c,M.wall);
  box(x,y+9.327,g-.179*k,w+.219,.484,.576,0xb1b5ac,M.rough);
  box(x,y+9.707,g-.271*k,w+.366,.173,.737,metal,M.cornice);
  for(let i=0;i<7;i++){
   const z=L+.171+(i+.5)*(w-.342)/7;
   const tint=[0x8caeb5,0x8299a0,0x73939e,0x97a6ad][(i*3+(k>0?1:0))%4];
   const over=k>0&&i>=5;
   artWindow(z,y+(over?6.658:5.133),g,2.972,over?2.141:3.666,false,a,tint);
   if(k<0)artWindow(z,y+1.631,g,2.906,1.856,false,a,0x879b9e,false);
   if(!over)for(let p of [-1,1])box(z+1.051*p,y+7.058,g-.154*k,.041,3.601,.073,0x81949b,M.metal);
   if(!over)box(z,y+6.311,g-.152*k,2.957,.036,.074,metal,M.metal)
  }
  for(let i=0;i<8;i++){
   const p=L+.171+i*(w-.342)/7;
   box(p,y+4.802,g-.131*k,.302,9.639,.434,trim,M.wall);
   box(p,y+.693,g-.168*k,.42,1.396,.472,stone,M.rough);
   if(i%3===0){
    tube(p+.206,y+4.823,g-.379*k,.068,9.591,0xa19f94);
    box(p+.203,y+9.439,g-.377*k,.226,.217,.246,metal,M.metal)
   }
  }
 }
 // 体育馆西门和柱脚都落在下层通道。
 {
 const y=sportBase-.479;
 const X=x+117.07-sportDoorS;
 box(X,y+2.109,F-.23,6.488,3.858,.353,0x5c5d55,M.rough);
 box(X,y+2.133,F-.453,5.834,3.424,.128,0x6e8891,M.glass);
 for(let i=-3;i<=3;i++)box(X+i*.955,y+2.137,F-.538,.077,3.451,.066,0xc7c7bd,M.metal);
 for(let Y of [.535,2.968,3.795])box(X,y+Y,F-.541,5.815,.105,.083,0xc4bdae,M.metal);
 for(let p of [-1,1])bar(X+.126*p,y+1.405,F-.657,X+.126*p,y+2.118,F-.657,.026,0xc3bbae);
 box(X,y+4.108,F-1.137,7.127,.21,2.517,0x777c75,M.cornice);
 box(X,y+4.182,F-2.33,7.276,1.103,.231,0x38585d,M.metal);
 sign(X,y+4.157,F-2.472,3.837,.961,'体 育 馆',null,'#e8ece1',0,false,false);
 for(let p of [-1,1]){
  solid(X+3.274*p,y+2.235,F-1.881,.354,3.54,.343,trim,M.marble);
  box(X+3.274*p,y+.686,F-1.881,.398,.437,.419,stone,M.rough)
 }
 box(X,y+.461,F-.62,6.083,.088,1.34,0xc1bcb1,M.marble);
 block(X,y+1.961,F-.391,6.625,3.967,.354);
 ao(X,y+.499,F-1.75,6.237,2.483);
 }
 // 两侧山墙按相同拱度落在墙顶，彩钢板沿拱面分段，支架下留通风带。
 const H=t=>10.151+2.011*(1-t*t),D=.5*d+.498;
 for(const [k,z] of [[1,R],[-1,L]]){
  const A=k*.5*PI;
  box(z+.106*k,y+4.403,s,.433,.361,d+.26,0x957866,M.rough);
  box(z+.114*k,y+9.698,s,.485,.443,d+.27,0xaca699,M.wall);
  for(let i=0;i<5;i++){
   const q=s+(i-2)*(d-.34)/5;
   artWindow(z,y+5.412,q,3.241,3.478,false,A,i%3?0x93a5b0:0x8095a0);
   box(z+.153*k,y+6.495,q,.114,.066,3.231,metal,M.metal);
   artWindow(z,y+2.142,q,2.477,1.095,false,A,0x96a2a3)
  }
  for(let i=0;i<=5;i++)box(z+.115*k,y+4.93,s+(i-2.5)*(d-.34)/5,.407,9.918,.299,trim,M.wall);
  for(let i=-3;i<=3;i++){
   const q=s+i*1.544;
   box(z+.187*k,y+10.666,q,.107,.859,1.468,0x5f726f,M.metal);
   for(let v of [-1,0,1])box(z+.284*k,y+10.66+v*.241,q,.118,.071,1.452,0xb2b1a6,M.metal,0,0,k*-.275)
  }
 }
 for(let i=0;i<16;i++){
  const a=i/8-1,c=a+.125,A=H(a),C=H(c),len=Math.hypot(.125*D,C-A),rot=Math.atan2(C-A,D*.125);
  const Y=y+.5*(A+C),S=s+.5*D*(a+c);
  box(x,Y,S,w+1.106,.169,len+.015,i%3?0x75939a:0x79979e,M.cornice,0,rot);
  for(let j=0;j<=10;j++)box(x+(w+.925)*(j/10-.5),Y+.12,S,.057,.077,len+.053,0xa3bcc0,M.rail,0,rot);
  for(let wall of [L,R]){
   const delta=wall===L?-1:1;
   box(wall+.455*delta,Y-.093,S,.251,.405,len+.052,0xd5d2bf,M.metal,0,rot);
   const t=s+a*D,u=s+c*D;
   const pts=[[wall+.061*delta,y+9.879,t],[wall+.061*delta,y+A-.044,t],[wall+.061*delta,y+C-.044,u],[wall+.061*delta,y+9.879,u]];
   if(delta<0)pts.reverse();
   sheet(pts,M.wall,0xd8cdb1,[0,0,0,(A-9.879)/4,.307,(C-9.879)/4,.307,0])
  }
 }
 for(const z of [F-.481,B+.481])box(x,y+10.009,z,w+.891,.204,.239,metal,M.metal);
 for(let p of [L+.174,R-.17])for(let k of [1,-1]){
  const X=p<(L+R)/2?p+.438:p-.418,Z=k>0?F-.307:B+.307;
  tube(X,y+4.846,Z,.078,9.681,0xa6a49a,M.rail);
  tube(X,y+.737,Z,.092,1.477,0x717d76,M.rail);
  for(let i=0;i<4;i++)tube(X,y+1.511+i*2.334,Z,.095,.113,metal,M.metal)
 }
}

// 楼间新阶接到四平台。原西侧车道仍可走，石阶与坡道采用分开的标高函数。
function artsSteps(){
 const stair=links.arts,[l,r,b,h,c,end]=stair,m=(l+r)*.5;
 flight(stair,false,true,0xb0aaa3);
 const steel=0xd0d2cc;
 for(let j=0;j<3;j++){
  const a=c[j*14],t=j===2?end:c[j*14+13]+.411,H=b+j*2.52;
  for(let X of [l+.121,r-.121]){
   railing(X,a,H+.084,X,t,H+2.62,4,steel,.948);
   if(j<2)railing(X,t,H+2.62,X,c[j*14+14],H+2.62,2,steel,.948)
  }
 }
 for(let i=0;i<c.length;i++){
  const a=c[i],t=c[i+1]??end,Y=b+(i+1)*.18,d=t-a,z=.5*(a+t);
  for(let X of [l-.111,r+.119])box(X,Y+.028,z,.264,.279,d+.005,0xd5c4b2,M.rough);
  box(r+.453,(Y+b)*.5,z,.88,Y-b+.027,d+.006,0x978779,M.clinker);
  box(l-.12,(Y+b)*.5,z,.249,Y-b+.022,d+.005,0x978779,M.clinker);
  box(r+.523,Y+.054,z,.637,.119,d+.006,0x778849,M.grass);
  box(r+.896,Y+.064,z,.168,.239,d+.003,0xb0a597,M.rough);
  if(i%2===0)shrub(r+.55,Y+.09,z,.67,0x557034);
  if(i===13||i===27)for(let p of [-.74,.73])shrub(r+.55,Y+.097,z+p,.722,0x4b6837);
  const X=m+(i%3-1)*1.031;
  box(X,Y-.087,a-.002,.017,.169,.019,0x867f78,M.detail)
 }
 // 新阶平台接在横路前，横路穿过西侧坡道出口。侧墙接住下方院坪，不悬空。
 box(125.66,(h+b)*.5-.037,(147+end)*.5,7.601,h-b-.006,147-end,0x948777,M.clinker);
 box(125.66,h-.065,(147+end)*.5,7.601,.133,147-end,0xcdc7b9,M.paver);
 box(125.66,h*.5-.047,152,7.601,h,10,0xa99984,M.stone);
 box(125.66,h-.049,152,7.601,.11,10,0xcdc7b9,M.paver);
 box(125.66,h-.027,153.53,7.609,.088,6,0xb0acab,M.road);
 // 右手挡墙外临体育馆，左手给步行线留口，正面横穿接入上层长阶。
 railing(129.274,end,h,129.274,147.14,h,10,0xd6d6d0,1.07);
 railing(121.995,end,h,121.995,130.26,h,2,0xd6d6d0,1.07);
 box(129.244,h+.064,136.751,.279,.134,20.817,0xbab1a1,M.ashlar);
 for(let i=0;i<10;i++){
  const x=128.519,z=127.8+i*1.92;
  box(x,h+.078,z,1.148,.181,1.928,0xb4a793,M.stone);
  trimHedge(x,h+.169,z,1.019,.562,1.949,i%3?0x536d30:0x587133);
  block(x,h+.28,z,1.112,.485,1.925)
 }
 solarPole(128.632,h,143.44);
 for(let j of [0,1]){
  const X=121.966+6.751*j;
  box(X,b+.107,102.344,.559,.222,4.794,0xb8ad9e,M.rough);
  box(X,b+.178,102.344,.406,.099,4.645,0x557237,M.grass);
  for(let i=0;i<5;i++)shrub(X,b+.211,100.524+i*.918,.587,0x4a662b);
  block(X,b+.251,102.414,.552,.546,4.772)
 }
}

function artLane(){
 const lo=2*rise,hi=courtY,sl=Math.atan2(rise,23.62);
 // 石阶与侧坡抵达同一平台。长阶尽端接斜向人行路，路过教学楼右侧再上足球场。
 const rim=walkEdge,finish=rim(115.54);
 roadside(118.7,6.32,103,130.4,lo,hi,lo,M.neRoad,0xb7ada4,false);
 box(118.7,lo+.012,102.47,6.32,.035,1.07,0xb3ada7,M.neRoad);
 for(let x of [115.76,121.6]){
  box(x,lo+.039,102.47,.11,.014,1.07,white,M.mark);
  railing(x,103.05,lo+.026,x,130.39,hi+.02,13,0xbcbfbe,.84,true)
 }
 for(let i=0;i<20;i++){
  let x=78+37.54*i/20,X=x+37.54/20;
  sheet([[x,lo,123.38],[X,lo,123.38],[X,hi,rim(X)],[x,hi,rim(x)]],M.grass,0x7c9147,[x/4,0,X/4,0,X/4,(rim(X)-123.38)/4,x/4,(rim(x)-123.38)/4]);
 }
 sheet([[78,lo,123.38],[78,hi,rim(78)],[78,lo,rim(78)],[78,lo,123.38]],M.clinker,0xa09881,[0,0,6,1.78,6,0,0,0]);
 sheet([[78,hi,rim(78)],[115.54,hi,finish],[115.54,hi,157],[78,hi,157]],M.paver,0xc7bfb3,[0,rim(78)/4,9.385,finish/4,9.385,39.25,0,39.25]);
 box(118.7,(hi+lo)*.5-.041,143.7,6.32,hi-lo,26.6,0x998a79,M.stone);
 box(118.7,hi-.06,143.7,6.32,.121,26.6,0xbbb2a6,M.paver);
 box(118.7,hi-.153,(finish+130.4)/2,6.312,.273,finish-130.4,0xb4a994,M.ashlar);
 const h=hi+.025;
 sheet([[79,h,rim(79)+.76],[121.86,h,rim(121.86)+.76],[121.86,h,rim(121.86)+5.7],[79,h,rim(79)+5.7]],M.slate,0xc6baa7,[0,0,10.69,0,10.69,1.06,0,1.06]);
 box(125.31,hi+.012,130.23,6.924,.041,7.668,0xc6baa7,M.slate);
 box(79.3,hi+.01,154.56,5.77,.043,5.1,0xc6baa7,M.slate);
 railing(81,rim(81)+.09,hi,115.43,finish+.09,hi,18,0xc6c7c3,1);
 for(let side of [0,1])for(let i=0;i<14;i++){
  let x=81.479+i*2.414+(side?2.115:0),z=rim(x)+(side?6.567:.343),a=-.495;
  box(x,hi+.049,z,2.757,.193,.677,0xab9d88,M.ashlar,a);
  add(hedgeForm,x,hi+.318,z,2.753,.518,.586,i%4===1?0x557243:0x4b6333,M.hedgeLeaf,a,0,0,1.773,.56);
  if(i%6===3&&side)solarPole(x+.565,hi,z+.788)
 }
 artsSteps();
 const prev=seed;
 for(let i=0;i<19;i++){
  let x=80.26+i%6*5.56+rand(-.7,.68),z=124.73+Math.floor(i/6)*4.31+rand(-.76,.76);
  if(z>rim(x)-3.88)continue;
  tree(x,z,rand(5.37,9.45),i%5?0x486d33:0x718b31,-1,ground(x,z)-.55);
 }
 for(let i=0;i<9;i++){
  let x=89.13+i*3.869,z=x<94.8?156.37:Math.min(151.46,rim(x)+9.881);
  tree(x,z,rand(5.26,7.19),0x59703f,0,hi)
 }
 seed=prev;
 solarPole(111.61,lo,98.28);
 // 内弧只保留 places.js 里贴合路面的扁平道路标线。
}

function multipurposeCourts(){
 // 上、下整场与蓝色半场分别有独立标高，右侧体育区沿山势相继抬高。
 const y=2*rise;
 box(195.5,y-.051,112,77,.127,39.7,0xb9584c,M.paver);
 box(189.5,plazaY+.01,66,82,.038,39.4,0x387768,M.paver);
 for(let i=0;i<4;i++){
  basketCourt(166+i*18.85,112,y,0x4c9d95,0xe77658);
  basketCourt(159+i*19.6,66,plazaY+.023,0xb75242,0x489289);
  basketCourt(161.8+i*19.8,154.06,practiceY,0x426e99,0x7099b6,true)
 }
 for(let z of [90.83,134.84])for(let X of [159,168,177,186,195,204,213,222])tree(X,z,rand(6,8));
 box(195.65,.5*y-.03,141,103,y+.06,4,0xcac9af,M.paver);
 const v=practiceY;
 box(199.15,v*.5-.06,154,95.7,v,22,0xab8779,M.stone);
 box(199.15,v-.078,154,95.7,.155,22,0xaf5647,M.paver);
 box(199.15,courtY*.5-.03,166,95.7,courtY+.06,2,0x9c8874,M.stone);
 flight(links.blue,false,true);flight(links.playing,false,true);
 box(147.65,v/2-.018,151,7.3,v+.036,14,0xadac9d,M.steps);
 for(let [a,b,p,q] of [[136,139,y,treadLevel(links.blue,139)],[139,144,treadLevel(links.blue,139),v],[144,158,v,v],[158,167,v,courtY]]){
  for(let x of [144.15,151.15]){
   if(a===144&&x>151)continue;
   railing(x,a,p,x,b,q,5)
  }
 }
 railing(151.43,143.14,v,233.67,143.14,v,41);
 railing(151.43,165.13,courtY,232.3,165.13,courtY,40);
 for(let x=153;x<231;x+=9.91){
  tube(x,v+2,143.2,.051,4,0x33574d);
  box(x+4.953,v+3.98,143.2,9.92,.071,.096,0x33574d,M.metal);
  for(let k=0;k<23;k++)box(x+.43*k,v+1.97,143.22,.014,3.92,.014,0x33574d,M.detail);
  for(let k=3;k<10;k++)box(x+4.953,v+.39*k,143.22,9.91,.014,.014,0x33574d,M.detail)
 }
}
function basketCourt(x,s,b,field,key,half=false){
 const h=b+.065,d=half?18.5:33.9,w=18.48,line=(X,S,W,D)=>plate(X,h+.017,S,W,D,0xfcf5df,M.mark);
 box(x,h-.046,s,w,.084,d,field,M.paver);
 const mid=s-(half?7:0);
 if(!half&&b<rise*2){
  add(new T.CircleGeometry(1.71,44),x,h+.019,s,1,1,1,0x5395a9,M.mark,0,-PI/2);
  const star=new T.Shape();
  for(let j=0;j<10;j++){
   const a=j*PI/5,A=(j%2?.63:1.63),X=Math.sin(a)*A,Y=Math.cos(a)*A;
   if(j)star.lineTo(X,Y);else star.moveTo(X,Y)
  }
  star.closePath();add(new T.ShapeGeometry(star),x,h+.028,s,1,1,1,0xebeacf,M.mark,0,-PI/2)
 }
 for(let k of [-1,1])line(x+k*7.5,mid+(half?7:0),.084,half?14:28);
 for(let k of half?[1]:[-1,1]){
  const S=mid+k*14;
  box(x,h+.004,S-k*2.9,4.91,.01,5.8,key,M.mark);
  line(x,S,15,.084);line(x,S-5.8*k,4.94,.086);
  for(let i of [-1,1]){
   line(x+2.45*i,S-k*2.9,.072,5.85);
   line(x+6.71*i,S-k*1.4,.08,2.78)
  }
  add(new T.RingGeometry(1.72,1.8,34),x,h+.019,S-5.8*k,1,1,1,0xf3f1e3,M.mark,0,-PI/2);
  add(new T.RingGeometry(6.705,6.79,38,1,k>0?PI+.145:.145,PI-.29),x,h+.02,S-k*1.79,1,1,1,0xfaf0db,M.mark,0,-PI/2);
  const p=S+.955*k;
  tube(x,b+1.77,p,.119,3.54,0x254f48);block(x,b+1.77,p,.31,3.54,.31);
  bar(x,b+3.5,p,x,b+3.5,p-2.07*k,.088,0x234e44);
  bar(x,b+2.06,p,x,b+3.48,p-1.14*k,.045,0x234e44);
  box(x,b+3.51,p-2.1*k,1.85,1.21,.087,0x92bbb7,M.glass);
  for(let i of [-1,1]){
   box(x+i*.88,b+3.51,p-2.17*k,.073,1.2,.087,white);
   box(x,b+3.51+i*.57,p-2.17*k,1.81,.06,.087,white)
  }
  add(new T.TorusGeometry(.23,.023,6,20),x,b+3.05,p-k*2.43,1,1,1,0xe64b1f,M.base,0,-PI/2);
  for(let i=0;i<8;i++){let a=i*PI/4;bar(x+.23*Math.cos(a),b+3.05,p-k*2.43+.23*Math.sin(a),x+.146*Math.cos(a+.65),b+2.64,p-k*2.43+.146*Math.sin(a+.65),.008,white,M.detail)}
 }
 line(x,mid,15,.09);
 add(new T.RingGeometry(1.74,1.81,36,1,0,half?PI:TAU),x,h+.02,mid,1,1,1,0xfff3df,M.mark,0,-PI/2)
}

function stairFlanks(){
 const b=2*rise,top=courtY;
 // 左侧柏油支路在馆舍前左转。高墙和屋檐之间保留一段能站人的外廊。
 box(65.04,b+.017,106.2,8.74,.045,19.4,0xa19f9c,M.road);
 box(50.2,b+.015,113.94,29,.05,3.94,0xa4a19a,M.road);
 box(74.05,b+.014,97.2,10.93,.055,1.62,0x9a9388,M.road);
 const wall=0x908f88;
 box(61.625,(b+top)*.5,119.48,16.75,top-b,6.96,wall,M.stone);
 box(61.625,top-.116,119.45,16.785,.235,7.19,0xbcb1a5,M.rough);
 box(61.625,top-.27,115.93,16.76,.104,.36,0xa49382,M.rough);
 railing(53.27,116.04,top,69.9,116.04,top,8,0xede3d6,1.07);
 railing(53.27,116.04,top,53.27,122.93,top,4);
 railing(53.27,122.93,top,69.89,122.93,top,8);
 for(let i=0;i<78;i++)box(53.3+i*.215,top+.542,116.04,.027,1.06,.047,0xddd6d1,M.rail);
 const Cx=61.45;
 solid(Cx,top+1.71,121.3,16.37,3.42,2.74,0xf7ce9f,M.wall);
 box(Cx,top+3.53,119.25,16.97,.238,7.6,0xfdf2dc,M.wall);
 box(Cx,top+3.96,119.25,17.07,.725,7.67,0xbfc9ce,M.metal);
 box(Cx,top+4.25,119.33,17.17,.148,7.96,0xe6e9ea,M.cornice);
 for(let j=0;j<76;j++)box(53+j*.225,top+3.94,115.404,.032,.737,.037,0x97a1a7,M.metal);
 for(let i=0;i<5;i++){
  let X=53.73+i*3.86;
  solid(X,top+1.72,116.77,.294,3.44,.38,0xfff8ec,M.wall);
  if(i===4)continue;
  opening(X+1.92,top+1.76,119.89,2.51,1.41,0x5e767d);
  box(X+1.92,top+2.705,119.63,2.92,.32,.62,0xfad9bb,M.rough);
  tube(X+1.57,top+.35,116.76,.436,.74,0x9f604e,M.rough,.574);
  shrub(X+1.57,top+.75,116.76,1.08,0x445d31);
  for(let j=0;j<22;j++){
   let a=j*2.4,r=rand(.15,.62);
   add(sphere,X+1.57+Math.sin(a)*r,top+1.57-.78*r*r+rand(.06,.33),116.76+Math.cos(a)*r,.14,.138,.13,j%3?0xc92a60:0xf1518b,M.detail)
  }
 }
 // 右侧种植带分成毛石基座和浅色压顶，修剪树和花丛之间留空。
 for(let i=0;i<4;i++){
  const z=99.6+i*1.82,h=.72+i*.374;
  box(78.24,b+h*.5,z,1.13,h,1.84,0x917c70,M.stone);
  box(78.24,b+h,z,1.19,.129,1.84,0xe6c8aa,M.ashlar);
  shrub(78.23,b+h+.03,z,1.03,0x597537)
 }
 for(let i=0;i<3;i++){
  const x=79.6+i*2.58,z=103.42,Y=b+1.35;
  tube(x,Y+.86,z,.065,1.91,0x644122,M.wood,.045);
  shrub(x,Y+1.23,z,1.45,0x3d632d);
  for(let j=0;j<29;j++){
   let a=j*2.4,r=rand(.45,.77);
   add(sphere,x+Math.cos(a)*r,Y+2.3-r*.42+rand(-.29,.36),z+Math.sin(a)*r,.142,.11,.143,j%3?0xaf3473:0xe588a9,M.detail)
  }
 }
 tree(75.95,119.8,6.86,0x4f712f,0,top);
 stoneBed(76.29,119.8,top,1.96,4,.172);
}

// 图书馆照片里的矮石和方形树池。石侧小牌上的字看不清，保留牌面。
function libraryGarden(){
 const y=2*rise,keep=seed;seed=54813;
 const x=38.9,z=90.03;
 const g=new T.SphereGeometry(1,24,14),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const a=p.getX(i),b=p.getY(i),c=p.getZ(i);
  const f=1+.056*Math.sin(a*6.51+b*2.23+c*4.12)+.037*Math.cos(11.26*b-4.8*c);
  p.setXYZ(i,a*f,Math.max(-.83,Math.min(.92,b*f)),Math.min(.76,c*f));
 }
 g.computeVertexNormals();
 add(g,x-.36,y+.191,z+.07,1.32,.393,.64,0x765138,M.stone,-.28,0,.064);
 add(g,x,y+.55,z,1.41,.721,.739,0xc89755,M.rough,-.28,-.06,-.241);
 box(x-.13,y+.733,z-.573,.39,.148,.038,0x664531,M.metal,-.28,-.06,-.241);
 block(x,y+.52,z,2.56,1.12,1.29);ao(x,y,z,5.37,2.8);
 for(let j=0;j<4;j++){
  let X=32.2+6.19*j,S=87.78;
  box(X,y+.064,S,1.76,.136,1.76,0xe5d2b2,M.ashlar);
  box(X,y+.085,S,1.53,.107,1.53,0x6e852d,M.grass);
  tree(X,S,rand(6.8,8.52),[0x517139,0x638532,0x405a29,0x609335][j],0,y+.115)
 }
 seed=keep;
}

function clearLanding35If(open,fn){if(open)clearLanding35(fn);else fn()}

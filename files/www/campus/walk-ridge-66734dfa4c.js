// Local survey frames. Centres are read from the annotated overhead image.
// The teaching block's east stair is the datum, x = 79 m. All heights are estimates.
function survey(x,s,a){
 const c=Math.cos(a),b=Math.sin(a);
 return {x,s,a,at:(u,v)=>[x+u*c-v*b,s+u*b+v*c],local:(X,S)=>[(X-x)*c+(S-s)*b,(S-s)*c-(X-x)*b],
 build:fn=>place(x,s,a,fn)}
}
const Gate=survey(-162.7,54.25,-.823),Dorm=survey(-45.5,214.72,.36),Field=survey(229,247,.125);
// 白顶馆沿原航拍箭头平移，室内与短边门廊始终用 hallY。
const badminton=survey(-36,126.54,-.161);
const reading=survey(-40.32,93.62,-.204);
const clinicAxis=survey(-41.95,51.78,-.178);
const teachers=survey(...clinicAxis.at(-10.2,-1.18),clinicAxis.a);
// 同一处紫花木廊，局部 +s 端接图书馆石阶，−s 端是校医院前的阅亭。
const bloomFrame=survey(-30.46,69.843,-.269),bloomDeck=2*rise+.032;
function arborSurface(x,s){
 if(x< -39||x> -24.11||s<56||s>78.29)return;
 const [u,v]=bloomFrame.local(x,s);
 if(v>=-12.11&&v< -6.83&&u>=-3.16&&u<=3.315){
  const width=Math.abs(u-.46),d=Math.abs(v+9.435);
  const inner=Math.max(d,(Math.sqrt(3)*width+d)/2);
  if(inner<1.881)return bloomDeck+.301;
  if(inner<2.181&&v> -9.436&&width<1.035)return bloomDeck+.15;
  return bloomDeck
 }
 if(v>=-6.83&&v<=7.31&&u>=-3.18&&u<=2.136)return bloomDeck-.023*sat((v-7.21)/.10)
}
function readingPagoda(h){
 const x=0,s=0,y=h+.301,red=0x955033,blue=0x28637d,cream=0xf6ddad;
 const gold=0xe6b764,brown=0x753c22;
 const pad=new T.CylinderGeometry(2.17,2.17,.309,6);
 add(pad,0,h+.146,0,1,1,1,0xe9d8be,M.marble,PI/6);
 box(0,h+.075,-2.012,1.856,.15,.339,0xd9cbb2,M.steps);
 box(0,h+.27,-1.862,1.938,.055,.065,0xf2dfc4,M.rough);
 ao(0,h,-1.86,2.75,1.25);
 M.eave=setMat(std({side:T.DoubleSide,roughness:.94}),{tag:'eave'});
 for(let j=0;j<6;j++){
  const a=(j+.5)*TAU/6,b=a+TAU/6,dx=Math.sin(a),dz=Math.cos(a);
  const X=dx*2.01,S=-dz*2.01,xx=Math.sin(b)*2.01,ss=-Math.cos(b)*2.01;
  eave(x,y,s,a,b);
  tube(X,y+1.78,S,.128,3.59,red,M.wood,.136,18);
  block(X,y+1.706,S,.278,3.436,.278);
  tube(X,y+.151,S,.181,.307,0x2b8fa6,M.marble,.148,16);
  for(let [v,w,r,color] of [[.025,.051,.193,0x4e7777],[.308,.022,.157,0xdcc798],[2.402,.095,.152,blue],[2.48,.061,.158,cream],[2.507,.028,.162,gold]]){
   tube(X,y+v,S,r,w,color,M.base,r,16)
  }
  for(let k of [-1,1]){
   const x0=X+.48*(2.01*Math.sin(a+k*TAU/6)-X),z0=S+.48*(-2.01*Math.cos(a+k*TAU/6)-S);
   bar(X,y+2.428,S,x0,y+3.036,z0,.073,blue,M.base);
   bar(X,y+2.513,S,x0,y+3.121,z0,.033,cream,M.base);
  }
  for(let v of [2.53,2.62,3.025])bar(X,y+v,S,xx,y+v,ss,.038,v===3.025?blue:cream,M.base);
  // 五面木凳和靠背，第六面正对来路。
  if(j!==5){
   const A=(a+b)*.5,xc=(X+xx)*.5,sc=(S+ss)*.5;
   function p(t,l,v){return [xc+t*Math.cos(A)-l*Math.sin(A),y+v,sc+t*Math.sin(A)+l*Math.cos(A)]}
   for(const d of [-.64,.64])bar(...p(d,.18,.025),...p(d,.18,.442),.066,0x806453,M.rough);
   for(let t=0;t<4;t++)bar(...p(-.84,.038+.104*t,.43),...p(.84,.038+.104*t,.43),.057,0xab8365,M.wood);
   for(const v of [.475,.967])bar(...p(-.94,.039,v),...p(.94,.039,v),.056,0xd4cbc2,M.base);
   for(let i=0;i<13;i++){
    const t=-.808+.134*i;
    bar(...p(t,.072,.47),...p(t,-.061,.956),.021,0xd6d1c8,M.rail)
   }
   const w=.843*Math.abs(Math.cos(A))+.09,d=.843*Math.abs(Math.sin(A))+.09;
   const [cx,cy,cs]=p(0,.1,.48);
   let c=[cx-w,cx+w,cs-d,cs+d,y,y+1.04,[cx,cs,Math.cos(A),Math.sin(A),.967,.228]];
   colliders.push(c)
  }
  for(let i=0;i<=15;i++){
   const t=i/15,fx=mix(dx,Math.sin(b),t),fz=mix(dz,Math.cos(b),t);
   function P(v,dy=0){return [fx*v*3.22,y+5.364-2.04*Math.pow(v,.64)+v**4*(t-.5)**2*2.2+dy,-fz*v*3.22]}
   for(let k=0;k<6;k++){
    bar(...P(k/6),...P((k+1)/6),i===0?.132:.092,i?i%2?0xac4e26:0xcd6939:0x894127,M.base)
   }
   bar(...P(.69,-.19),...P(.99,-.164),.062,0x81462b,M.wood);
   bar(...P(.963),...P(1.02,.012),.109,0xdf854a,M.base);
   const [endX,endY,endS]=P(1.025,.005);
   add(sphere,endX,endY,endS,.106,.109,.106,0xb55426,M.base,0,0,0)
   add(sphere,endX*1.018,endY,endS*1.018,.076,.081,.076,0xac461e,M.base)
  }
 }
 for(let i=0;i<5;i++)add(sphere,x,y+5.393+i*.139,s,.247-i*.033,.137,.247-i*.033,0xad5125,M.base);
 box(0,y+2.979,-1.958,1.19,.535,.095,0x331e14,M.wood);
 panel(0,y+2.987,-2.009,1.148,.488,(g,W,H)=>{
  g.fillStyle='#231c18';g.fillRect(0,0,W,H);
  g.strokeStyle='#ad7d3b';g.lineWidth=5;g.strokeRect(9,9,W-18,H-18);
  type(g,'阅',W*.322,H*.501,293,'#e7b24f',song,700);
  type(g,'亭',W*.677,H*.501,293,'#e7b24f',song,700)
 },0,true,1024,435);
 for(const k of [-1,1]){
  box(k*1.004,y+1.435,-1.886,.254,1.947,.039,brown,M.wood);
  plaque(k*1.004,y+1.435,-1.913,.229,1.926,k>0?'松月多诗兴':'云烟入画图','#211a0e','#d68b3e');
 }
 action(0,y+1.39,.16,'在阅亭歇一会儿',()=>memory('阅亭','云烟入画图，松月多诗兴。','那年放学后，我们在亭子里等雨停。雨停了，又坐到天黑。'),2.41)
}
function clinicArbor(){
 const h=bloomDeck;
 const cedarGrain=texture(768,512,(g,w,h)=>{
  g.fillStyle='#f8d8a2';g.fillRect(0,0,w,h);
  g.globalAlpha=.26;g.drawImage(plates.wood.image,0,0,w,h);g.globalAlpha=1;
  for(let i=0;i<470;i++){
   const u=rand(0,w),v=rand(0,h),l=rand(33,576);
   g.strokeStyle=i%3===0?'#fff2dd40':'#76290620';
   g.lineWidth=rand(.4,1.51);
   g.beginPath();g.moveTo(u,v);g.bezierCurveTo(u+.21*l,v+2,u+.32*l,v-1.3,u+l,v);g.stroke()
  }
  for(let j=0;j<13;j++){
   let x=rand(40,w-40),y=rand(10,h-10),r=rand(2,6);
   for(let k=1;k<6;k++){
    g.beginPath();g.ellipse(x,y,k*r*1.19,k*r*.423,0,0,TAU);
    if(k===1){g.fillStyle='#60280b9c';g.fill()}else{g.strokeStyle='#5a291934';g.stroke()}
   }
  }
 },true);
 cedarGrain.anisotropy=4;
 const cedar=setMat(coat(cedarGrain,1.064,.56,.008),{tag:'cedar'});
 // 地面和上口平台齐平。抬梁支在旧石基上，亭子与木廊之间铺一块连续的红砖坪。
 block(-.52,h-3.342,.2045,5.292,5.901,13.997);
 box(-.52,h-3.222,.2045,5.292,6.285,13.997,0x958069,M.stone);
 block(.079,h-3.185,-9.475,6.428,6.229,5.262);
 box(.079,h-3.222,-9.475,6.428,6.285,5.262,0x988571,M.stone);
 const clayMap=texture(512,512,(g,w,h)=>{
  g.fillStyle='#d6c9bc';g.fillRect(0,0,w,h);
  g.globalAlpha=.31;g.drawImage(plates.rough.image,0,0,w,h);g.globalAlpha=1;
  grain(g,w,h,18)
 },true);
 const clay=setMat(coat(clayMap,1.274,.876,.013),{tag:'redTile'});
 const brick=(x,z,w,d,cols,rows)=>{
  box(x,h-.088,z,w,.154,d,0x613e32,M.base);
  const dx=w/cols,dz=d/rows;
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const a=x-w*.5+dx*(i+.5),b=z-d*.5+dz*(j+.5);
   let tint=C(pick([0xcc927b,0xc68e77,0xc38b78,0xc98e78,0xc88e75,0xc98870])).multiplyScalar(.97+.045*Math.cos(i+j*.92));
   box(a,h-.011+rand(-.0014,.0014),b,dx-.009,.022,dz-.008,tint,clay);
  }
 };
 brick(-.521,.19025,5.329,14.0395,16,41);
 // 石材收口在最上一级之前结束，留出扶手底座和踏面。
 box(-.521,h-.089,7.255,5.329,.11,.112,0x946a50,M.stone);
 for(let j=0;j<8;j++)box(-.521+(j-3.5)*.666,h-.037,7.26,.663,.05,.105,0xb59177,M.rough,0,-.226);
 brick(.079,-9.47,6.469,5.282,18,15);
 // 顺栏杆切分木梁，浅漆层保留底下的木纹。
 const wood=(amt=1)=>C(0xffca87).multiplyScalar(amt*.935),beam=wood(.96),seat=wood(1.08);
 const low=-3.355,high=7.039,bay=(high-low)/4,len=high-low,mid=(high+low)*.5;
 for(let k of [-1,1]){
  const x=k*1.827;
  block(x,h+.517,mid,.116,1.032,len);
  for(let j=0;j<=4;j++){
   const z=low+bay*j;
   box(x,h+1.469,z,.169,2.935,.169,wood(rand(.88,1.12)),cedar);
   box(x,h+.076,z,.204,.152,.204,0xb99a77,M.ashlar);
   box(x,h+2.701,z,.247,.155,.207,wood(),cedar);
   if(j===4)break;
   for(let i=1;i<20;i++)box(x,h+.546,z+i*bay/20,.039,.886,.05,beam,cedar);
   for(let i=0;i<7;i++)for(let d of [-1,1]){
    let b=z+.075+i*(bay-.15)/7;
    bar(x,h+2.404,b+(d<0?.339:0),x,h+2.696,b+(d>0?.339:0),.023,beam,cedar)
   }
   if(k===-1&&(j===0||j===2||j===3)){
    const l=bay-.26,B=z+bay*.5;
    // 面朝亭子时，连续花窗栏在左，三段曲背木椅在右。
    for(let t of [-1,0,1]){
     const c=B+t*l*.427;
     for(const d of [.035,.451])box(x+.168+d,h+.209,c,.105,.418,.14,beam,cedar);
     box(x+.365,h+.367,c,.62,.108,.136,beam,cedar);
     box(x+.22,h+.709,c,.059,.48,.075,beam,cedar,0,0,.164);
     for(const d of [.035,.451])box(x+.168+d,h+.022,c,.122,.044,.157,0x745341,M.metal)
    }
    for(let i=0;i<5;i++)box(x+.181+i*.11,h+.438,B,.105,.073,l,seat,cedar);
    box(x+.211,h+.97,B,.096,.092,l,seat,cedar);
    box(x+.609,h+.376,B,.048,.075,l-.045,beam,cedar);
    box(x+.253,h+.683,B,.049,.055,l-.057,beam,cedar);
    for(let t=0;t<22;t++){
     let c=B+l*((t+.5)/22-.5);
     for(let [sx,v,sl]of [[.238,.797,.219],[.312,.566,.415]])box(x+sx,h+v,c,.061,.265,.064,seat,cedar,0,0,sl)
    }
    block(x+.363,h+.485,B,.63,.97,l)
   }
  }
  for(const [a,b,c] of [[.098,.067,.068],[1.003,.108,.084],[2.39,.097,.087],[2.766,.15,.186]])box(x,h+a,mid,b,c,len+.143,beam,cedar);
  for(let j=0;j<=6;j++){
    let z=low+j*len/6;tuft(x+.29*k,h+3.193,z,k===1?.94:1.41,k===1?0x4a6736:0x3c6431,9);
    for(let l=0;l<3;l++)tuft(x+rand(-.37,.41),h+3.16+rand(-.084,.294),z+rand(-.91,.91),rand(.286,.674),pick([0x466d37,0x46732d,0x588136]),6)
  }
 }
 for(let i=0;i<=18;i++)box(0,h+2.893,low+i*len/18,4.198,.179,.097,wood(rand(.85,1.12)),cedar);
 for(const z of [low,high]){
  for(const v of [2.306,2.738])box(0,h+v,z,3.666,.092,.128,beam,cedar);
  for(let i=0;i<10;i++)for(let k of [-1,1]){
   const q=-1.778+i*.355;
   bar(q,h+(k===1?2.341:2.707),z,q+.356,h+(k===1?2.707:2.341),z,.028,beam,cedar)
  }
 }
 for(let [x,z,size]of [[2.16,-5.32,.87],[2.1,-3.48,1.16],[2.21,-1.52,.67],[2.15,1.93,1.21],[2.15,4.51,.69],[-1.688,-2.6,.82],[-1.73,4,.92]]){
  for(let i=0;i<21;i++){
    const u=rand(-1,1),v=rand(.11,1.3)*(1-.69*Math.abs(u))*size,X=x+rand(-.21,.32),Z=z+u*1.47,Y=h+3.369-v;
    tuft(X,Y,Z,rand(.246,.633),pick([0xe856ac,0xcf358d,0xf17bbf,0xb34c80,0xe63aa6]),6);
    if(i%3===0)tuft(X,Y-.176,Z,rand(.128,.313),0xdc3379,5)
  }
 }
 leaves(0,h+.003,0,3.38,12.94,36);
 // 亭外护栏连续衔接，保留沿廊抵达亭前的净宽。
 const surround=(x,z,X,Z)=>{
  let d=Math.hypot(x-X,z-Z),n=Math.ceil(d/.135);
  for(let i=0;i<=n;i++){
   const u=mix(x,X,i/n),v=mix(z,Z,i/n);
   box(u,h+.493,v,.044,.944,.044,beam,cedar);
   if(i%9===0||i===n)box(u,h+.523,v,.103,1.05,.103,wood(),cedar)
  }
  for(let H of [.1,.91,1.02])bar(x,h+H,z,X,h+H,Z,.045,beam,cedar);
  block((x+X)/2,h+.526,(z+Z)/2,Math.abs(X-x)+.07,1.053,Math.abs(Z-z)+.07)
 };
 surround(3.213,-12.009,3.213,-6.923);
 surround(3.213,-12.009,-3.086,-12.009);
 surround(-3.086,-12.009,-3.086,-6.832);
 surround(3.213,-6.923,1.827,-6.923);
 surround(1.827,-6.923,1.827,low);
 surround(-3.086,-6.832,-1.827,-6.832);
 surround(-1.827,-6.832,-1.827,low);
 for(let i=0;i<13;i++){
  const X=-2.574+rand(-.12,.16),Z=-6.025+i*.96;
  tuft(X,h+.712,Z,rand(.843,1.35),pick([0x32522a,0x517534,0x39512a]),9);
  tuft(X-.11,h+1.204,Z,rand(.672,.932),pick([0x68953f,0x426129,0x48732a]),7)
 }
 place(.46,-9.435,PI,()=>readingPagoda(h))
}


// 门洞所在黄楼保持不动。女宿和澡堂共用此局部坐标，只调整平面位置。
// 以端墙和长阶为锚点，按图中箭头在 hallY 平面平移，不改变楼层和朝向。
const bathU=3.59,girlDoor=3.59;
const girlsU=-66.05,girlsV=137.15,girlsWest=girlsU-21.25;
const girls=survey(...Gate.at(girlsU,girlsV),Gate.a);
const secondDining=survey(...Gate.at(-67,100),Gate.a);
// 百花大道岔口和至学楼内平台固定。把末端原本集中的高差分给前弯与直路。
const pitchY=43.2,junctionY=34.56,rearGain=1.44,dormRoadTop=32.88;
const dormPitch=Math.atan2(dormRoadTop-studyY-rearGain,66);
const dormLaneY=u=>mix(studyY+rearGain,dormRoadTop,sat(u/66));
let buildingGate=false;
// 西侧阶梯在坡脚收住。庭院缓坡和面向宿舍的岔路连续衔接。
const westFace=survey(-70.7,214.54,.665);
// 同一个标高从澡堂门前贯穿到乒乓球馆门口。下段沿馆前短墙收边。
const hallY=rise*2.5;
const westLower=[-6.56,30.46,rise*2,hallY,treadCuts(21,118.439,.31,11,.915),125.864];
const westUpper=[-4.37,6.4,hallY,courtY,treadCuts(21,136.99,.354,11,1.026),145.45];
const musicSteps=[schoolAxis.left,schoolAxis.right,2*rise,courtY,[...treadCuts(21,112.22,.33,11,1.18),...treadCuts(21,122.36,.315,11,1.03)],130];
const hallLanding=[musicSteps[4][20],musicSteps[4][21]],hallSideTiles=new Map();
const gymEdge=v=>30.45125-.779335*Math.max(0,v-119.89099);
// 食堂石阶。从二食堂往上，走到弯道内侧可平进女生宿舍，继续走到转角女宿。
// 转角女宿短翼的外墙为 u=-24，靠山端 v=39。楼梯沿林带外缘爬升，
// 在 v=35.6 接到平路。它和去女宿的中层横路是两个相互独立的标高。
const diningFrame=survey(...Gate.at(-95.64,110.24),Gate.a);
const diningSpine=(()=>{
 const pts=[
  diningFrame.at(0,0),diningFrame.at(0,4.59),
  ...[[-60.08,37.06],[-56.62,38.36],[-52.04,38.36],[-47.56,38.36],
   [-43.9,37.79],[-39.24,36.16],[-35.88,35.6],[-32.3,35.6]].map(p=>westFace.at(...p))
 ];
 const path=new T.CatmullRomCurve3(pts.map(([x,s])=>new T.Vector3(x,0,s)),false,'centripetal');
 path.arcLengthDivisions=(pts.length-1)*200;
 const len=path.getLength(),centre=path.getLengths(path.arcLengthDivisions)[4*200];
 function frame(t){
  const u=sat(t/len),p=path.getPointAt(u),v=path.getTangentAt(u);
  const width=2.935-.307*roadEase((t-centre-3.6)/14);
  return {x:p.x,z:p.z,c:v.z,b:-v.x,w:width,d:t}
 }
 return {len,centre,frame}
})();
const diningLanding=diningSpine.centre,diningTop=diningSpine.len;
const diningRuns=(()=>{
 const runs=[],riseA=diningLanding-3.584,riseB=diningLanding+3.584;
 for(let i=0;i<7;i++)runs.push([mix(.92,riseA-.95,i/6),3]);
 for(let i=0;i<9;i++)runs.push([mix(riseB,diningTop-1.94,i/8),i<6?4:3]);
 return runs
})();
const diningSteps=[-2.94,2.94,2*rise,studyY,diningRuns.flatMap(([a,n])=>treadCuts(n,a,.34)),diningTop];
const diningY=t=>treadLevel(diningSteps,t);
function spineAt(p,off=0,q=0){return [p.x+off*p.c-q*p.b,p.z+off*p.b+q*p.c]}
function diningCross(t,off=0){return spineAt(diningSpine.frame(t),off)}
function flightPoint(t,off=0){
 return [...diningCross(t,off),diningY(t)]
}
function stairCamera(label,t,offset,reverse,pitch){
 const p=diningSpine.frame(t);
 return [label,...spineAt(p,offset),Math.atan2(-p.b,p.c)+(reverse?PI:0),pitch]
}

const rearCorner=Gate.at(6.4,145.45);
const upperLip=x=>mix(rearCorner[1],142,sat((x-rearCorner[0])/(-42.75-rearCorner[0])));
const courtRise=s=>zhiDeckHeight(-64.6,s);
// 下操场西口。紫花廊边的横向石阶从上坡路的西侧人行道起步，接入图书馆南平台。
const libraryStair=[77.103,80.232,12.345,rise*2,treadCuts(16,23.944,.304),28.821];
function libraryApron(s){
 for(let i=1;i<westLane.length;i++){
  const [x,z,h]=westLane[i-1],[X,Z,H]=westLane[i];
  if(s>=z&&s<=Z)return mix(h,H,(s-z)/(Z-z))+.066
 }
 return libraryStair[2]
}
function libraryHeight(x,s){
 const [left,right,low,high,cuts,end]=libraryStair;
 if(s>=left&&s<=right&&x>=-end&&x<=-22.66){
  if(-x<cuts[0])return mix(libraryApron(s),low,sat((-x-22.66)/(cuts[0]-22.66)));
  return treadLevel(libraryStair,-x)
 }
 if(x<=-end&&x>=-33.93&&s>=76.949&&s<=82.497)return high;
}
// 地形只在梯井和下口让开，其它部分保留山坡的分块铺地。
function terraceCut(quad,m,tint){
 const [lo,,,,,end]=libraryStair;
 if(quad.every(p=>p[0]<=-end)||quad.every(p=>p[2]<lo-.085))return pave(quad,m,tint);
 const half=(P,index,bound,side)=>{
  const out=[];
  for(let i=0;i<P.length;i++){
   const a=P[i],b=P[(i+1)%P.length],da=(a[index]-bound)*side,db=(b[index]-bound)*side;
   if(da>=0)out.push(a);
   if(da*db<0)out.push(a.map((v,k)=>mix(v,b[k],da/(da-db))))
  }
  return out
 };
 const fill=P=>{for(let j=2;j<P.length;j++)pave([P[0],P[j-1],P[j],P[j]],m,tint)};
 for(const t of [[quad[0],quad[1],quad[2]],[quad[0],quad[2],quad[3]]]){
  fill(half(t,0,-end,-1));
  const face=half(t,0,-end,1);
  fill(half(face,2,lo-.085,-1))
 }
}
function libraryStairway(){
 const [l,r,lo,hi,cuts,end]=libraryStair,a=cuts[0],cx=(l+r)/2,w=r-l,trim=0xe1ddd2,steel=0xdadfd9;
 // 平台边缘与坡道人行道齐平。保留边沟，踏步从水平线起算。
 const ends=[l,...westLane.filter(([x,z])=>z>l&&z<r).map(([x,z])=>z),r];
 for(let i=0;i<ends.length-1;i++){
  const b=ends[i],c=ends[i+1];
  for(let j=0;j<8;j++){
   const q=(t,z)=>[mix(-22.649,-a,t),mix(libraryApron(z),lo,t)+.004,z];
   pave([q(j/8,b),q(j/8,c),q((j+1)/8,c),q((j+1)/8,b)],M.paver,0xccc5b6,4.92,false)
  }
 }
 for(let z of [l,r])slopeFace([-22.66,libraryApron(z),z],[-a,lo,z],4.1,0xa49881,M.stone);
 for(let j=0;j<26;j++)box(-a+.099,lo+.007,l+(j+.5)*w/26,.111,.014,.079,0x706e67,M.slate);
 for(let i=0;i<cuts.length;i++){
  const u=cuts[i],v=cuts[i+1]??end,h=treadLevel(libraryStair,u),x=-(u+v)/2;
  box(x,h-2.655,cx,v-u+.001,5.22,w,0x938574,M.stone);
  box(x,h-.091,cx,v-u+.003,.182,w+.018,C(0xd4ccbb).multiplyScalar(.954+.045*Math.cos(i*3.72)),M.steps);
  box(.002-u,h-.024,cx,.047,.048,w,trim,M.rough);
  box(-u-.048,h+.003,cx,.027,.006,w,0x907f66,M.mark);
  for(let j=1;j<4;j++)box(x,h+.002,l+(j-.16*(i%2))*w/4,v-u-.016,.004,.01,0x878076,M.mark);
  for(let z of [l-.082,r+.082]){
   box(x,h-2.538,z,v-u+.004,5.226,.178,0xa59b8c,M.stone);
   box(x,h+.093,z,v-u+.007,.06,.192,0xd8d3c6,M.rough)
  }
 }
 for(let z of [l-.082,r+.082]){
  stairRail(libraryStair,u=>[-u,z],.123,.916,steel,false);
  block(-(a+end)/2,13.127,z,end-a,5.1,.142)
 }
 // 接回上坡路外沿，台阶右手边的狭长三角地顺着挡墙种植。
 const save=seed;seed=544776;
 const [ex,ez]=Gate.at(72,114);
 const border=(t,z)=>{
  const L=Math.max(-end,mix(ex,-24.11,(z-ez)/(86-ez)));
  return [mix(L-.035,-24.109,t),mix(hi-.102,libraryApron(z)-.188,t),z]
 };
 for(let i=0;i<11;i++){
  const z=mix(r+.074,86,i/11),zz=mix(r+.074,86,(i+1)/11);
  pave([border(0,z),border(1,z),border(1,zz),border(0,zz)],M.green,0x678342,4,false);
  for(let j=0;j<4;j++){
   const [x,h,s]=border((j+.52)/4,(z+zz)/2+.125+.32*sat(1-i/3));
   if(s>84.799&&j%2===0)continue;
   tuft(x,h+.091,s,rand(.58,.92)*(1-.026*i)*(i?.96:.78),pick([0x49622b,0x557534,0x496932,0x64813b]),7)
  }
 }
 seed=save;
 // 上口与图书馆前铺砖台地衔接，木廊尽端留出转身的位置。
 box(-(end+33.93)/2,hi-2.877,79.723,33.93-end+.007,5.59,5.548,0x988674,M.stone);
 box(-(end+33.93)/2,hi-.067,79.723,33.93-end+.007,.15,5.548,0xc5b9a6,M.paver);
 for(let i=0;i<7;i++)box(-28.968,hi+.014,l+.211+.438*i,.083,.015,.412,0xaaa798,M.slate);
}

const groundTiles=new Map();
function cachePatch(p,tiles=groundTiles){
 for(let i=0;i<2;i++){
  let [a,b,c]=i?[p[0],p[2],p[3]]:p;
  const dx=b[0]-a[0],ds=b[2]-a[2],ex=c[0]-a[0],es=c[2]-a[2],q=dx*es-ex*ds;
  if(Math.abs(q)<1e-7)continue;
  const t=[a[0],a[2],a[1],es/q,-ex/q,-ds/q,dx/q,b[1]-a[1],c[1]-a[1]];
  for(let j=Math.floor(Math.min(a[0],b[0],c[0])/8);j<=Math.floor(Math.max(a[0],b[0],c[0])/8);j++)
   for(let k=Math.floor(Math.min(a[2],b[2],c[2])/8);k<=Math.floor(Math.max(a[2],b[2],c[2])/8);k++){
    let key=j*1024+k,cell=tiles.get(key);
    if(!cell)tiles.set(key,cell=[]);cell.push(t)
   }
 }
}
function patchY(x,s,tiles=groundTiles){
 const cell=tiles.get(Math.floor(x/8)*1024+Math.floor(s/8));if(!cell)return;
 let h;
 for(let t of cell){
  let dx=x-t[0],ds=s-t[1],u=dx*t[3]+ds*t[4],v=dx*t[5]+ds*t[6];
  if(u>=-.00001&&v>=-.00001&&u+v<=1.00001)h=Math.max(h??-1e3,t[2]+t[7]*u+t[8]*v)
 }
 return h
}
function pave(P,m,c,k=6,walk=true){
 if(walk)cachePatch(P);
 const [a,b,,d]=P;
 if((b[0]-a[0])*(d[2]-a[2])-(b[2]-a[2])*(d[0]-a[0])<0)P=[P[0],P[3],P[2],P[1]];
 sheet(P,m,c,P.flatMap(([x,y,s])=>[x/k,s/k]))
}
function slopeFace(a,b,depth=7,c=0x967e64,m=M.clinker){
 let [x,h,z]=a,[X,H,Z]=b;
 const d=Math.hypot(X-x,Z-z),v=Math.abs(X-x)>Math.abs(Z-z)?x:z;
 if(d<.001)return;
 sheet([[x,h-depth,z],[X,H-depth,Z],b,a],m,c,[v/4,(h-depth)/4,(v+d)/4,(H-depth)/4,(v+d)/4,H/4,v/4,h/4])
}
function cubicLine(nodes,step=3.1){
 const a=nodes.map(([x,s,y])=>new T.Vector3(x,y,s));
 const cv=new T.CatmullRomCurve3(a,false,'centripetal');
 let pts=[];
 for(let j=0;j+1<a.length;j++){
  let n=Math.max(1,Math.ceil(a[j].distanceTo(a[j+1])/step));
  for(let k=0;k<n;k++){let p=cv.getPoint((j+k/n)/(a.length-1));pts.push([p.x,p.z,mix(a[j].y,a[j+1].y,k/n)])}
 }
 pts.push(nodes.at(-1));return pts
}
const joinAt=(t,u,v,y)=>[...t.at(u,v),y];
const dormEnd=joinAt(Dorm,66,0,dormLaneY(66));
// 转角女宿侧的支路向上收在至学楼外廊，绕过后阶再接宿舍路。
const linkStreet=cubicLine([
 [-62.2,157.6,courtY],[-61.17,161,mix(courtY,studyY,4/15)],[-60.22,167,mix(courtY,studyY,10/15)],
 [-60,172,studyY],[-60,184,studyY],[-60,197.46,studyY],[-59.984,202.11,studyY],
 [-59.5,205.23,studyY],[-58.13,207.99,studyY],[-56,210.24,studyY],
 joinAt(Dorm,-8.4,0,studyY),joinAt(Dorm,-5.6,0,studyY),joinAt(Dorm,-2.8,0,studyY),joinAt(Dorm,0,0,studyY)
],1.29);
const splitLane=linkStreet.findIndex(([x,s])=>Dorm.local(x,s)[0]>=-8.401);
// 沿实拍中“善”字石前的横沟对齐两个坡口，末端并入男宿直路。
// 沿道路的实际里程起坡，保留至学楼背后原有的低位铺砖区。
const hillStart=linkStreet.findIndex(a=>a[1]>=199.5);
const hillTiles=new Map();
const hillDistance=[0];
for(let i=1;i<linkStreet.length;i++){
 const a=linkStreet[i-1],b=linkStreet[i];
 hillDistance.push(hillDistance[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))
}
for(let i=hillStart;i<linkStreet.length;i++){
 const t=(hillDistance[i]-hillDistance[hillStart])/(hillDistance.at(-1)-hillDistance[hillStart]);
 // 坡脚做短竖曲线，转过转角女宿后到男宿前连续抬升。
 const e=.169, rise=t<e?t*t/(2*e):t-e/2;
 linkStreet[i][2]=studyY+rearGain*Math.pow(rise/(1-e/2),1.24)
}
const dormStreet=Array.from({length:23},(_,i)=>joinAt(Dorm,i*3,0,dormLaneY(i*3)));
const flowerLower=cubicLine([dormEnd,[22.7,240.25,33.45],[30.2,241.64,33.78],[39.4,241.9,34.03],[50.5,241.43,34.1],[61.5,239.8,34.31],[66.2,238.8,34.39],[70.5,235.62,34.50],[76,234,junctionY],[79,234,junctionY]]);
// 男宿直路与坡顶弯道共用横断面，按里程逐渐收坡，到达百花大道前放平。
{
 const arc=[0],gain=junctionY-dormRoadTop;
 for(let i=1;i<flowerLower.length;i++){
  const [x,z]=flowerLower[i-1],[u,v]=flowerLower[i];
  arc.push(arc[i-1]+Math.hypot(u-x,v-z))
 }
 const span=arc.at(-2),power=span*Math.tan(dormPitch)/gain;
 flowerLower.forEach((p,i)=>{p[2]=junctionY-gain*(1-sat(arc[i]/span))**power});
}
const pitchEntrance=joinAt(Field,-90,0,pitchY);
const flowerTop=cubicLine([[79,234,junctionY],[86,234,junctionY],[96,232.5,35.9],[106,229.98,37.49],[114,230.15,38.91],[120,231.7,39.92],[129,234.5,41.92],pitchEntrance],2.48);
const highStreet=cubicLine([[120,231.7,39.92],[124.6,238.3,41.1],[128.1,248.5,43.15],joinAt(Field,-99.6,27,45.29),joinAt(Field,-98,40,47.6),joinAt(Field,-97,50,50.5),joinAt(Field,-94.1,56.9,52.07),joinAt(Field,-89.5,60,pitchY+10),joinAt(Field,-75,60,pitchY+10),joinAt(Field,-56,60,pitchY+10),joinAt(Field,-10,60,pitchY+10),joinAt(Field,44,60,pitchY+10),joinAt(Field,80,60,pitchY+10)]);
// 以东门平台为交点。弯道沿树坡斜上，跨过步行线时路面已与休息平台齐平。
const eastLanding=187.46, eastStairX=79;
const eastBank=s=>mix(courtY,studyY,sat((s-157)/11.4));
function eastGrade(x,s){
 const a=sat((s-157)/24.4),b=sat(Math.min((x-26)/7,(73-x)/8));
 return mix(eastBank(s),mix(courtY,studyY,a*a*(3-2*a)),b*b*(3-2*b))
}
const artsSpur=cubicLine([
 [32.7,130],[32.7,139.6],[32.7,144],[33.25,149],[35.8,154.8],[40.65,159.4],
 [48.5,165],[54.4,169.9],[58.1,176],[62.15,182.55],[67.4,186.28],
 [73.5,eastLanding],[eastStairX,eastLanding],[84,eastLanding]
].map(([x,s])=>[x,s,eastGrade(x,s)]),.81).map(([x,s])=>[x,x>=73.5?eastLanding:Math.min(s,eastLanding),eastGrade(x,s)]);
function bendDistance(x,s){
 let m=Infinity;
 for(let i=1;i<artsSpur.length;i++){
  const [a,b]=artsSpur[i-1],[c,d]=artsSpur[i],u=c-a,v=d-b;
  const t=sat(((x-a)*u+(s-b)*v)/(u*u+v*v));
  m=Math.min(m,(x-a-u*t)**2+(s-b-v*t)**2)
 }
 return Math.sqrt(m)
}
const lowStreet=cubicLine([[84,eastLanding,studyY],[91,eastLanding,studyY],[99,eastLanding,studyY],[112,186.3,25.28],[134,182.7,25.87],[154,179.8,26.39],[163,178,26.58],[173,175.6,27.02],[184,174,27.26],[203,173.1,27.95],[231,174.1,29.62],[247,178.38,30.35],[256,189.1,31.23],[265,193.2,31.7],[288,196.8,33.48],joinAt(Field,75,-59.7,35.39),joinAt(Field,80,-59.7,35.8)]);
// 绕田径场外侧爬升，圆弧段和两条直道共用端点及横断面。
const rimStreet=(()=>{
 const p=[[80,-59.7],[82.5,-59.7],[85,-59.7]],n=18;
 for(let j=1;j<=n;j++)p.push([85+23.5*Math.sin(j*PI/(2*n)),-36.2-23.5*Math.cos(j*PI/(2*n))]);
 for(let j=1;j<=32;j++)p.push([108.5,mix(-36.2,36.5,j/32)]);
 for(let j=1;j<=n;j++)p.push([85+23.5*Math.cos(j*PI/(2*n)),36.5+23.5*Math.sin(j*PI/(2*n))]);
 p.push([82.5,60],[80,60]);
 const length=[0];
 for(let i=1;i<p.length;i++)length.push(length[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
 return p.map(([u,v],i)=>{
  const f=length[i]/length.at(-1),a=f-.023*Math.sin(f*TAU);
  return joinAt(Field,u,v,mix(35.8,pitchY+10,a))
 })
})();
// 沿下操场外缘升到音乐楼西面，左转进入乒乓球馆前的巷道。
const westLane=cubicLine([[-30.593,32.422,9.345],[-26.94,34.19,9.602],[-22.65,37.05,9.958],[-20.92,41.95,plazaY],[-20.07,47.74,plazaY],[-19.18,58,plazaY],[-19,62.6,plazaY],[-19,69.32,10.31],[-19,74.64,10.85],[-19,77.6,11.77],[-19,81.6,13.36],[-19,86,2*rise],[-19,93.38,2*rise],[-19.66,98.72,2*rise],[-21.83,101.978,2*rise],[-25,104.024,2*rise],[-35.6,106.13,2*rise],[-49,108.43,2*rise],[-54.46,109.83,2*rise],joinAt(Gate,30.67,115.67,2*rise),joinAt(Gate,26.15,115.09,2*rise),joinAt(Gate,20.44,115.067,2*rise)],1.76);
// 女生宿舍出口沿等高平台接到两段长阶之间，出平台向右上山，向左下到二食堂。
const dormSpur=[2.923,4.52,6.15,8,9.25,10.56].map(v=>[...diningCross(diningLanding,v),hallY]);
const dormFront=[[-84.83,126.9],[-76,126.9],[girlsU+2.91,126.9],[-51.33,126.9],[-47.47,127.42],[-45.37,129.89],[-45.18,135.63]].map(p=>joinAt(Gate,...p,hallY));
const upperFlatTiles=new Map();
// 从后门沿二食堂现有平台走到楼梯下口，树带中不再留旧梯的基座。
const canteenApproach=[-66.33,-72,-78,-84,-89,-92.96,-94.51,-95.44].map((x,i)=>joinAt(Gate,x,[112.45,112.44,112.44,111.56,110.52,109.18,109.44,109.94][i],2*rise));
const diningPath=[...canteenApproach,...Array.from({length:17},(_,i)=>flightPoint(diningLanding*i/16))];
// 到教学区只用现有大台阶。女宿上层不再有下到澡堂的斜路。
const bathLane=[...diningPath,...dormSpur,...dormFront.slice(0,3),
 ...[[-51.55,129.52],[-34,129.42],[-12.7,134.19],[.72,134.1],[.72,136.83]].map(a=>joinAt(Gate,...a,hallY)),
 ...[137,140,143.5,146.82].map(v=>joinAt(Gate,.72,v,treadLevel(westUpper,v))),[-56,157.25,courtY],linkStreet[0]];
// 平路从岔口到短翼最远端；外角的圆弧只拐弯，不承担上升。
const roseLane=cubicLine([
 [-60,197.64,studyY],[-65.36,197.34,studyY],[-70.91,199.42,studyY],[-75.24,201.19,studyY],
 joinAt(westFace,-14.28,-6.66,studyY),joinAt(westFace,-18,-6.66,studyY)
],1.05);
const roseEdge=[];
for(const u of [-18,-20,-22.72])roseEdge.push([u,-6.66,0]);
for(let i=1;i<=16;i++){
 const a=i*PI/32;
 roseEdge.push([-22.72-6.66*Math.sin(a),-6.66*Math.cos(a),a])
}
for(let v=1;v<=32;v++)roseEdge.push([-29.38,v,PI/2]);
for(const v of [32.972,35.6,38.228,39.83])roseEdge.push([-29.38,v,PI/2]);
const roseWalk=roseLane.concat(roseEdge.slice(1,-2).map(([u,v])=>joinAt(westFace,u,v,studyY)));
const roseSteps=Array.from({length:27},(_,i)=>flightPoint(mix(diningLanding,diningTop,i/26)));
const roseRoad=[...roseWalk,...roseSteps.slice().reverse()];
// 短翼外为实地的平路。内侧的花坛、雨水沟和外侧挡墙都从同一条边线生成。
function rosePromenade(){
 const edge=(i,d,h=0)=>{
  const [u,v,a]=roseEdge[i];
  const [x,z]=westFace.at(u-d*Math.sin(a),v-d*Math.cos(a));
  return [x,studyY+h,z]
 };
 function strip(i,l,r,h,m,c,walk=false){
  pave([edge(i,l,h),edge(i,r,h),edge(i+1,r,h),edge(i+1,l,h)],m,c,5.2,walk)
 }
 const l=roseEdge.length-1;
 for(let i=0;i<l;i++){
  const [u,v,a]=roseEdge[i];
  if(v<25)continue;
  strip(i,-2.92,2.92,.021,M.neRoad,C(0xfff7eb).multiplyScalar(2.33),true);
  strip(i,-2.92,-2.69,.031,M.slate,0x948e7f);
  strip(i,-2.69,-2.641,.034,M.rough,0xc3b9a7);
  if(i%7===4){
   for(let k=0;k<7;k++){
    const [x,z]=westFace.at(-26.56,v+.1+k*.056);
    box(x,studyY+.04,z,.147,.012,.025,0x4a4a44,M.metal,westFace.a)
   }
  }
  const A=edge(i,2.92,.02),B=edge(i+1,2.92,.02);
  slopeFace(A,B,18.4,0x908473,M.stone);slopeFace(B,A,18.4,0x908473,M.stone);
  if(v>=32.971&&v<38.226)continue;
  const E=edge(i,2.815,.135),F=edge(i+1,2.815,.135);
  strip(i,2.706,2.939,.135,M.rough,0xd4ccc0);
  slopeFace(edge(i,2.706,.135),edge(i+1,2.706,.135),.17,0xbeb5a6,M.rough);
  slopeFace(edge(i+1,2.939,.135),edge(i,2.939,.135),.22,0xbeb5a6,M.rough);
  railing(E[0],E[2],E[1],F[0],F[2],F[1],1,0xd6d8d2,.964,false);
  railFootprint(E,F,.134,studyY+1.15,10)
 }
 const a=edge(l,2.92,.022),b=edge(l,-2.92,.022);
 slopeFace(a,b,16,0x908473,M.stone);slopeFace(b,a,16,0x908473,M.stone);
 railing(a[0],a[2],a[1],b[0],b[2],b[1],4,0xd6d8d2,1.06,false);
 railFootprint(a,b,.135,studyY+1.15,10);
}
// 左楼一侧的澡堂在下层。女宿门前一直到长阶顶共享一块完整的混凝土地坪。
function girlsForecourt(){
 const state=seed;seed=25741;
 const H=studyY+.021;
 const at=(f,u,v)=>{const [x,s]=f.at(u,v);return [x,H,s]},g=(u,v)=>at(Gate,u,v),w=(u,v)=>at(westFace,u,v);
 const east=w((6.1-3.6*Math.sin(westFace.a))/Math.cos(westFace.a),-3.6);
 const edge=[[-64.6,H,172],[-64.6,H,162.272],g(-12.49,140.95),g(-49.61,140.95),g(-49.61,142.544),g(-49.71,142.544),
  g(-82.39,142.544),w(-32.3,25),w(-27.375,25),w(-27.375,11.354),w(-24.99,11.354),w(-24.99,-1.16),w(-22.86,-3.58),east];
 const xy=edge.map(([x,h,s])=>new T.Vector2(x,s));
 for(const [a,b,c] of T.ShapeUtils.triangulateShape(xy,[])){
  const q=[edge[a],edge[b],edge[c],edge[c]];
  pave(q,M.neRoad,C(0xfff7eb).multiplyScalar(2.33),7.6,false);cachePatch(q,upperFlatTiles)
 }
 for(let i=0;i<7;i++){
  const a=edge[i],b=edge[i+1];
  slopeFace(a,b,10.05,0x978474,M.stone);slopeFace(b,a,10.05,0x978474,M.stone);
  if(i!==5)railFootprint(a,b,.067,H+.46,hallY-.3)
 }
 // 缝线只沿楼间平地延伸。横向通到女宿门洞，纵向直达下行长阶。
 westFace.build(()=>{
  for(let v=-33;v<28;v+=4.6){
   const left=v< -10?-30.33:-31.59,right=v>10?-27.39:-25.03;
   box((left+right)/2,H+.004,v,right-left,.007,.017,0xa8a193,M.rough)
  }
  for(const u of [-30.33,-27.39])box(u,H+.003,-3.08,.015,.006,61.0,0xb9b1a3,M.rough)
 });
 // 临下层的树池横向齐平，在女宿门前留出正对入口的开口。
 Gate.build(()=>{
  box(-31.05,H-.081,140.958,37.114,.194,.128,0xd4c5b0,M.rough);
  box(-31.05,hallY+.109,140.972,37.104,.211,.126,0x858071,M.stone);
  for(const x of [-43.427,-37.24,-31.05,-24.86,-18.673]){
   box(x,(H+hallY)/2,140.942,.026,H-hallY-.333,.02,0x6e6455,M.rough);
  }
  stoneBed(-31.05,141.79,H,37.05,1.56,.174,0x627d3a);
  trimHedge(-31.05,H+.229,141.5,36.96,.523,.72,0x637f32);
  for(let j=0;j<9;j++)tree(-47.763+j*4.06,141.96,rand(6.4,8.34),j%2?0x537539:0x415c32,1,H+.235);
  for(const [a,b] of [[-82.21,-65.17],[-59.69,-47.81]]){
   const u=(a+b)/2;
   stoneBed(u,143.71,H,b-a,1.31,.099,0x597332);
   trimHedge(u,H+.209,144.02,b-a-.09,.63,.614,0x849d3c);
   for(let X=a+1.87;X<b-.9;X+=5.01)tree(X,143.59,rand(7.87,9.94),0x4b7035,1,H+.217)
  }
  solarPole(-51.41,H,144.38);
  solarPole(-76.33,H,144.35);
  solarPole(-22.76,H,142.34);
  stoneBed(-13.08,143.93,H,1.065,2.7,.181,0x698638);
  trimHedge(-13.05,H+.255,143.87,.89,.67,2.87,0x657d3c);
 });
 stoneBed(-65.011,166.96,H,.732,9.23,.16);
 trimHedge(-65.013,H+.176,166.94,.714,.746,9.52,0x587332);
 const a=edge[6],b=edge[7];
 railing(a[0],a[2],H,b[0],b[2],H,3,0x829087,.98,false);
 seed=state
}
function roseBack(){
 const keep=seed;seed=70251;
 rosePromenade();

 westFace.build(()=>{
  stoneBed(-25.06,22.82,studyY+.018,1.141,33.25,.156);
  trimHedge(-25.057,studyY+.192,22.82,.986,.496,33.09,0x597339);
  for(let i=0;i<6;i++){
   tree(-25.085,8.36+i*5.54,rand(5.5,7.2),i%2?0x607833:0x637f4c,1,studyY+.23)
  }
  for(let j=0;j<3;j++)solarPole(-25.993,studyY,11.73+11.423*j)
 });

 seed=keep
}
const laneOffset=([x,s,y],a,w,h=0)=>[x-Math.sin(a)*w,y+h,s+Math.cos(a)*w];
function section(l,i,v,h=0){
 // 百花大道两段的中心线共点，端部也共用同一横断面，外弧无缝、内弧不压面。
 if(l===flowerTop&&i===0)return section(flowerLower,flowerLower.length-1,v,h);
 const p=l[i],a=l[Math.max(0,i-1)],b=l[Math.min(i+1,l.length-1)];
 const shared=(l===linkStreet&&i===l.length-1)||(l===flowerLower&&i===0);
 const pos=laneOffset(p,shared||l===linkStreet&&i>splitLane?Dorm.a:Math.atan2(b[1]-a[1],b[0]-a[0]),l===linkStreet?v*hillScale(i):v,h);
 if(l===artsSpur)pos[1]=eastGrade(pos[0],pos[2])+h;
 return pos
}
function hillScale(i){return 1+(.33/3.67)*roadEase((i-splitLane+7)/7)}
// 路面三角形与碰撞查询共用顶点。挡墙只围高差边，坡脚及男宿楼梯入口留通。
function rearRoadWalls(){
 const keep=seed;seed=290831;
 for(let i=hillStart;i<linkStreet.length-1;i++)for(const k of [-1,1]){
  if(k<0||i<hillStart+6||i>=splitLane+3)continue;
  const pt=(j,off,dy)=>section(linkStreet,j,k*(3.67+off),.025+dy);
  const a=pt(i,0,0),b=pt(i+1,0,0);
  const len=Math.hypot(b[0]-a[0],b[2]-a[2]);
  const wall=(A,B,H,c,m)=>{slopeFace(A,B,H,c,m);slopeFace(B,A,H,c,m)};
  const cap=(j,d)=>pt(j,d,.137*roadEase((j-hillStart)/4));
  const A=cap(i,.029),B=cap(i+1,.029),C=cap(i+1,-.188),D=cap(i,-.188);
  // 挡墙压顶、混凝土路缘与窄排水带。
  const topA=pt(i,0,-.115),topB=pt(i+1,0,-.115);
  const run=j=>(hillDistance[j]-hillDistance[hillStart])/3.65;
  const qa=[topA,topB,[topB[0],12,topB[2]],[topA[0],12,topA[2]]];
  const uv=[run(i),topA[1]/3.65,run(i+1),topB[1]/3.65,run(i+1),12/3.65,run(i),12/3.65];
  sheet(qa,M.stone,0x968370,uv);sheet([qa[1],qa[0],qa[3],qa[2]],M.stone,0x968370,[...uv.slice(2,4),...uv.slice(0,2),...uv.slice(6),...uv.slice(4,6)]);
  wall(A,B,.275,0xbeb7a9,M.rough);wall(D,C,.18,0xaca699,M.rough);
  pave([A,B,C,D],M.rough,i%4?0xd6d0bd:0xc9c4b7,2.4,false);
  pave([pt(i,-.19,.008),pt(i+1,-.19,.008),pt(i+1,-.37,.008),pt(i,-.37,.008)],M.slate,0x827f79,1.75,false);
  if(i>hillStart+3)railFootprint(a,b,.179,Math.max(a[1],b[1])+.418,12);
  if(i%5===0&&len>.48&&a[1]>studyY+.86){
   const angle=Math.atan2(b[2]-a[2],b[0]-a[0]),m=pt(i,.039,-.548);
   box(...m,.135,.069,.026,0x57544e,M.rough,angle)
  }
 }
 seed=keep
}
function buildLane(l,w,opts={}){
 const strip=(i,L,R,Y,col,m,walk=false)=>{
  const quad=[section(l,i,L,Y),section(l,i+1,L,Y),section(l,i+1,R,Y),section(l,i,R,Y)];
  if(walk&&(l===linkStreet&&i>=hillStart||l===dormStreet||l===flowerLower))cachePatch(quad,hillTiles);
  pave(quad,m,col,6.8,walk);
  if(m===M.neRoad&&(l===highStreet||l===rimStreet))tonePines35(l)
 };
 for(let i=0;i<l.length-1;i++){
  if(l===linkStreet&&i<hillStart||l===westLane&&i<11)continue;
  const [x,s,y]=l[i],[X,S,H]=l[i+1],ang=Math.atan2(S-s,X-x);
  // Keep the crown on the same interpolated break line as the road paint.
  const onFoot=opts.foot||l===westLane&&x< -49;
  const pineLane35=l===highStreet&&y===pitchY+10&&H===pitchY+10,curveLane35=l===rimStreet&&i>=l.length-21;
  // 急弯的内外缘里程不同。横向细分让石基、路面与脚下高度共用同一条坡线。
  const tracks=l===flowerLower||l===linkStreet&&i>=hillStart?8:1;
  for(let k=-tracks;k<tracks;k++)strip(i,w*k/tracks,w*(k+1)/tracks,.025,onFoot?0xccc5b7:opts.tint||0xbcb7ac,onFoot?M.paver:M.neRoad,true);
  if(!opts.empty?.(i,x,s)){
   strip(i,-.064,.064,.041,l===flowerTop?0xd7a558:0xe6b356,M.mark);
   if(opts.lines)for(let k of [-1,1])strip(i,k*(w-.22)-.069,k*(w-.22)+.069,.046,0xede6cf,M.mark)
  }
  for(const k of [-1,1]){
   const a=section(l,i,k*w,.026),b=section(l,i+1,k*w,.026);
   if(opts.kerb?.(k,i,x,s)===false)continue;
   slopeFace(a,b,9);
   let d=Math.hypot(b[0]-a[0],b[2]-a[2]);
   const A=Math.atan2(b[2]-a[2],b[0]-a[0]),r=Math.atan2(b[1]-a[1],d);
   function piece(o,h,D,T,col,m){
    box((a[0]+b[0])/2-k*o*Math.sin(A),(a[1]+b[1])/2+h,(a[2]+b[2])/2+k*o*Math.cos(A),Math.hypot(d,b[1]-a[1])+.044,T,D,col,m,A,0,r)
   }
   piece(.015,.044,.285,.114,0xbdb29e,M.rough);
   strip(i,k>0?w:w*-1-1,k>0?w+1:-w,.066,0xaca491,M.paver,true);
   const e=section(l,i,k*(w+1),.066),f=section(l,i+1,k*(w+1),.066);
   slopeFace(e,f,8);
   for(const [g,r] of [[a,e],[b,f]])slopeFace(g,r,1.64,0xada596,M.rough);
   if(opts.rails?.(k,i,x,s))roadTrim35((pineLane35&&k>0)||(curveLane35&&k<0),()=>railing(e[0],e[2],e[1],f[0],f[2],f[1],2,0xe4e4db,1.08));
   if(opts.garden?.(k,i,x,s)){
    piece(1.68,.077,1.46,.262,0xa3967f,M.ashlar);
    piece(1.67,.38,1.23,.56,k>0?0x657934:0x52692d,M.hedgeLeaf);
    const [a1,h1,b1]=section(l,i,k*(w+1.92),.046);
    if(i%2===0||opts.thick)juniper(a1,h1,b1,rand(7.1,11.35));
    if(i%7===4&&k>0&&l!==flowerTop&&l!==flowerLower)solarPole(a[0],a[1],a[2]);
    if(k>0&&i%3===1)flowers(a1-.74,h1+.43,b1-.96,1,.55)
   }
  }
 }
}
// 主楼东侧的绿坡与过街平台以石阶两端标高为准。
const rearShoulder=(x,s)=>x>=-34.60&&x< -10?mix(courtY,studyY,sat((s-214.74)/.94)):studyY;
const wingApron=x=>160+Math.max(0,x-30.38)*.625;
function ridgeFloor(x,s,feet){
 if(x>=-119&&x<=-64.599&&s>=159&&s<=217){
  const top=patchY(x,s,upperFlatTiles);if(top!==undefined)return top
 }
 if(x>-66&&x<79.01&&s>=195&&s<250){
  const surface=patchY(x,s,hillTiles);
  if(surface!==undefined)return surface
 }
 if(x> -60&&x<26&&s>215&&s<273){
  const [u,v]=Dorm.local(x,s),level=boysSite(u,v);
  if(level!==undefined)return level
 }
 // 转角女宿只取栈道、横路和每一级踏面注册的三角形，不延长旧平台的高度。
 if(x< -82&&x> -165&&s>174&&s<245){
  const t=patchY(x,s);if(t!==undefined)return t
 }
 if(x>=25.4 && x<74 && s>=157 && s<=213.88){

  if(x<zhiDeckEnd && s>=wingApron(x))return studyY;
  return eastGrade(x,s)
 }
 if(x>=84&&x<=99&&s>=157&&s<=194.66)return eastBank(s);
 if(x>=-64.6 && x<25.4 && s>213.88 && s<=223.27){
  if(x>=-2.1){
   const [u,v]=Dorm.local(x,s);
   if(u>=0&&u<=66&&v>=-4&&v<4)return dormLaneY(u)+.025;

  }
  if(x<=-10)return Math.max(rearShoulder(x,s),patchY(x,s)??0);
  return patchY(x,s)??studyY
 }
 if(onZhiDeck(x,s))return zhiDeckHeight(x,s);
 const deckY=arborSurface(x,s);
 if(deckY!==undefined)return deckY;
 if(s>=77&&s<82.51&&x< -22.64&&x> -34){
  const h=libraryHeight(x,s);if(h!==undefined)return h
 }
 let [u,v]=Gate.local(x,s);
 if(x>=-47.05&&x<=-21.26&&s>=122&&s<147&&badminton.local(x,s)[1]>=7.78)return courtY;
 if(x>-81&&x<-21.5&&s>22&&s<90){
  const r=patchY(x,s,clinicTiles);if(r!==undefined)return r
 }
 if(x>=musicSteps[0]&&x<=musicSteps[1]&&s>=111.8&&s<=157)return treadLevel(musicSteps,s);
 if(x>=-56&&x<musicSteps[0]&&s>=109&&s<=132){const side=patchY(x,s,hallSideTiles);if(side!==undefined)return side}
 const [bu,bv]=badminton.local(x,s);
 if(bu>=-15.795&&bu< -13.52&&bv>=-7.825&&bv<=.885)return hallY;
 if(bu>=-13.68&&bu<=13.56&&Math.abs(bv)<=7.82)return hallY;
 // 宿舍用地和澡堂门前止于挡墙，不能取到后方上坡道路或至学楼平台的高度。
 if(u>=girlsWest&&u< -47.5&&v>=118.4&&v<143.35)return hallY;
 if(u>=-47.5&&u< -7.08&&v>=118.4&&v<140.95)return hallY;
 if(u>=-12.49&&u< -7.08&&v>=140.95&&v<145.45)return courtY;
 if(x>=-128&&x< -64.6&&s>156.95&&s<246&&(s>178||x>-79)){
  const stair=patchY(x,s);if(stair!==undefined)return stair
 }
 if(u>=-88&&u<=-65.068&&v>=114&&v<118.4)return 2*rise;
 // 黄楼后沿挡墙一直走到宽阶脚下，整条通道保持下层地面标高。
 if(u>=-21.56&&u<westLower[0]&&v>=114&&v<118.4)return 2*rise;
 if(u>=westLower[0]&&u<=westLower[1]&&v>=114&&v<westLower[5]){
  if(u<=gymEdge(v)+.02)return treadLevel(westLower,v);
  return 2*rise
 }
 if(u>=-47.5&&u<westLower[0]&&v>=118.4&&v<136.99)return hallY;
 if(u>=-47.5&&u<=-4.37&&v>=136.99&&v<145.45){
  if(u>=-7.08)return courtY;
  const rh=patchY(x,s);if(rh!==undefined)return rh;
  return hallY
 }
 if(u>=-6.56&&u<=30.46&&v>=westLower[5]&&v<=145.45){
  if(u>=-4.37&&u<=6.4)return treadLevel(westUpper,v);
  if(x>=rearCorner[0]&&s>=upperLip(x))return courtY;
  if(v<126.761&&u>gymEdge(v)+.02)return 2*rise;
  if(v>=126.761&&v<129.128&&u>27.42)return 2*rise;
  return hallY
 }
 if(u< -1.09&&u> -77&&v>=114&&v<151){
  let z=patchY(x,s);if(z!==undefined)return z;
  if(u>=-52.64&&u<=-46&&v>=135.68&&v<=141.55)return hallY;
  if(u> -77&&v<120.407)return 2*rise
 }

 if(u< -58&&u>=-216&&v<=(u< -116?30:-.15)&&v>=-54)return westFloor(u,v);
 if(u>=-111&&u<=72&&v>=-37&&v<=114)return approachHeight(u,v,feet);
 if(u>=-60&&u<=26&&v< -37&&v>=-54)return streetGround(u,v);
 if(x>=-16.1&&x<6.7&&s>=56&&s<86){
  return Math.max(patchY(x,s)??plazaY,plazaY)
 }
 if(x>=-37&&x< -15.98&&s>=30&&s<86){
  const r=patchY(x,s);if(r!==undefined)return r
 }
 if(x>=-16&&s>=34&&x<=168&&s<157){
  if(s>=146&&x>=83.8){let r=patchY(x,s);if(r!==undefined)return r}
  return lowerCourtGround(x,s)
 }
 if(x>=74&&x<=84&&s>=157&&s<=226)return treadLevel(eastFlight,s);
 if(x< -41&&s>176){
  const [a,b]=westFace.local(x,s);
  if(a<=-25.6&&b>3.5&&b<48){
   const q=patchY(x,s);if(q!==undefined)return q
  }
  if(a>=-27.42&&a<=-9.65&&b>=11.38&&b<=40.26)return studyY;
  if(a>=-25&&a<=24.93&&b>=-3.6&&b<11.38)return studyY
 }
 if(x< -16&&x>=-81&&s>=134&&s<=157){
  return ((v>=145.45&&s>=upperLip(x))||x>=rearCorner[0]&&s>=upperLip(x))?courtY:2*rise
 }
 if(x>=-72&&x< -16&&s>157&&s<=193){
  const p=patchY(x,s);if(p!==undefined)return p;
  return courtRise(s)
 }
 if(x>=westEnd(s)-.02&&x< -16&&s>=86&&s<134)return 2*rise;

 let [l,k]=Field.local(x,s);
 if(Math.abs(l)<=90&&k>=-48&&k<=56)return ridgePitchGround(l,k);
 const h=patchY(x,s);if(h!==undefined)return h;
 if(x>=-83&&x< -16&&s>=153.5&&s<189)return courtY;
 if(x>=74&&x<=84&&s>226&&s<=238.04)return junctionY;
 if(x>=-16&&x<=168&&s>=157&&s<158.1)return courtY;
 if(x>=-16&&x<=168&&s>=157&&s<162&&x>94)return courtY;
}
function ground(x,s,feet=Infinity){
 if(buildingGate)return approachHeight(x,s,feet);
 return ridgeFloor(x,s,feet)??earthHeight(x,s)
}

// 校医院背坡采用原楼的轴线放样。低处接操场西口，高处收在图书馆这层。
// 同一组横断面负责曲面、挡墙、行走高度、地图和导览，不能在下面再铺整块旧平台。
const clinicTiles=new Map();
const clinicAt=(u,v,y)=>{const [x,s]=clinicAxis.at(u,v);return [x,y,s]};
const clinicHigh=2*rise;
// 路左的花池和右侧毛石墙分别占用横断面两端。前半程沿楼直上，到高处才向图书馆转。
const clinicRamp=Array.from({length:61},(_,i)=>{
 const t=i/60,d=35.5*t,u=3.82-d,bend=Math.max(0,(d-21)/14.5)**2;
 const inner=5.36+.018*d+(14.0718125-5.36-.018*35.5)*bend;
 const outer=8.08+1.96*roadEase(d/5)+.024*d+(18.4918125-10.04-.024*35.5)*bend;
 const width=outer-inner;
 // 坡脚和坡顶逐渐收坡，保留原来的两个出口。
 const e=.128,f=(t<e?t*t/(2*e):t>1-e?1-e-(1-t)**2/(2*e):t-e/2)/(1-e);
 const y=mix(plazaY,clinicHigh,1-sat(1-f)**1.29),pt=(v,h=y)=>clinicAt(u,inner+width*v,h);
 const toe=.19*(clinicHigh-y)*roadEase(d/5);
 const kerb=.82*roadEase((d-1.19)/1.18);
 const lane=(t,h=y)=>pt((kerb+(width-kerb-toe)*t)/width,h);
 return {u,y,pt,width,lane,kerb,toe,d}
});
const clinicWalkLine=clinicRamp.map(({lane})=>{const [x,,s]=lane(.5);return [x,s]});
function clinicTerraces(road,inner){
 const H=clinicHigh,h=plazaY,lev=([x,,s],y)=>[x,y,s],gate=(u,v,y=H)=>{const [x,s]=Gate.at(u,v);return [x,y,s]};
 const terrace=(q,m=M.paver,c=0xc8bdad,k=5.3)=>{
  cachePatch(q,clinicTiles);pave(q,m,c,k)
 };
 function polygon(q,m,c){
  const xy=q.map(p=>new T.Vector2(p[0],p[2]));
  for(const [i,j,k] of T.ShapeUtils.triangulateShape(xy,[]))terrace([q[i],q[j],q[k],q[k]],m,c)
 }
 function wall(a,b,c,d,mat=M.stone,color=0xab9680,reverse=false){
  const D=Math.hypot(a[0]-b[0],a[2]-b[2]),U=(Math.abs(a[0]-b[0])>Math.abs(a[2]-b[2])?a[0]:a[2])/4.6;
  const V=U+D/4.6;
  sheet([a,b,d,c],mat,color,[U,a[1]/4.6,V,b[1]/4.6,V,d[1]/4.6,U,c[1]/4.6],reverse)
 }
 // 薄护栏用定向碰撞盒，弯处尽量给行人留足净宽。
 function protect(a,b,kind=0){
  const [x,y,s]=a,[X,Y,S]=b,d=Math.hypot(X-x,S-s);
  const n=Math.ceil(d/1.91),tint=kind===1?0x667c73:0xb1beb8;
  railing(x,s,y,X,S,Y,n,tint,1.013,false);
  const m=Math.ceil(d/1.11);
  for(let j=0;j<m;j++){
   const t=(j+.5)/m,dx=(X-x)/m,dz=(S-s)/m;
   block(mix(x,X,t),mix(y,Y,t)+.49,mix(s,S,t),Math.abs(dx)+.09,1.18,Math.abs(dz)+.09);
   colliders[colliders.length-1][6]=[mix(x,X,t),mix(s,S,t),(X-x)/d,(S-s)/d,d/(2*m)+.041,.05]
  }
 }
 const lowPt=(u,v)=>clinicAt(u,v,h),highPt=(u,v)=>clinicAt(u,v,H);
 const run=clinicRamp,base=run[0],top=run[run.length-1],seam=gate(45.5,75.6),corner=gate(57.36,75.6,h);
 const eave=[-30.48,H,57.31],treeWall=[-27.5,H,61.45];
 const hiLine=run.map(r=>r.pt(1,H)),loLine=run.map(r=>r.pt(0,h));
 const lip=[base.pt(1,H),eave,treeWall,[-27.51,H,77.025],[-28.821,H,77.025]];
 polygon([seam,gate(45.5,82),gate(45.5,96),gate(72,96),gate(72,114),[-28.821,H,80.65],...lip.slice(1).reverse(),...hiLine,top.pt(0)]);
 // 图书馆平台落差明确，保留阅亭的独立台基和东侧原有石阶。
 for(let i=0;i<lip.length-2;i++)slopeFace(lip[i],lip[i+1],H-h+.11,0x968675,M.clinker);
 const returnA=gate(51.05,77.34),returnB=gate(57.36,77.34);
 // 路缘取校门弯道及操场西路的实际分段，避免铺砖伸到车道里。
 const side=[corner,lowPt(-24.7,4.62),lowPt(-24.7,-13.26)];
 const edge=Array.from({length:10},(_,i)=>section(westLane,18-i,2.66,.025));
 const lipRoad=[...road.slice(7,18).map(row=>row[1]),...inner];
 const apron=lipRoad.map(([x,y,s],i)=>{
  if(!i)return side[2];
  if(i<=9)return [x,h,side[2][2]+(x-side[2][0])*Math.tan(clinicAxis.a)];
  if(i===10)return [-33.75,h,37.9];
  const path=[[-30.63,h,38.95],[-27.87,h,40.13],[-26.43,h,41.55],[-25.88,h,42.73]],t=3*(i-11)/(inner.length-1),j=Math.min(2,Math.floor(t));
  return path[j].map((a,k)=>mix(a,path[j+1][k],t-j))
 });
 for(let j=1;j<lipRoad.length;j++){
  const pt=(i,t)=>{
   const a=lipRoad[i],b=apron[i];
   return a.map((v,q)=>mix(v,b[q],t))
  };
  const gap=i=>i<9?.76:i===9?.51:0;
  const a=pt(j-1,0),b=pt(j,0),c=pt(j,gap(j)),d=pt(j-1,gap(j-1));
  if(j<=10)terrace([a,b,c,d],M.green,0x74864d,5.43);
  terrace([d,c,apron[j],apron[j-1]],M.paver,0xc8bca9,5.3);
  if(j===1)slopeFace(a,apron[0],4.63,0x998675,M.clinker)
 }
 const lower=[...loLine.slice().reverse(),base.pt(1,h),lev(eave,h),lev(treeWall,h),[-27.5,h,67.6],[-22.39,h,67.6],...edge,...apron.slice().reverse(),side[1],side[0],lev(returnB,h),lev(returnA,h)];
 polygon(lower,M.paver,0xc8bca9);
 for(let j=0;j<2;j++)slopeFace(side[j],side[j+1],4.17,0x998675,M.clinker);
 protect(side[0],side[1]);protect(side[1],side[2]);
 const cap=top.pt(0);
 polygon([seam,lev(corner,H),returnB,returnA,cap],M.green,0x74884a);
 slopeFace(seam,lev(corner,H),8,0x94816b,M.clinker);
 protect(cap,seam);
 for(const [a,b] of [[cap,returnA],[returnA,returnB],[returnB,lev(corner,H)]]){
  protect(a,b);
  wall(a,b,lev(a,h-.02),lev(b,h-.02),M.clinker,0x968069)
 }
 // 矮花池沿低侧墙顶走，花池内缘和石墙坡脚之间就是完整的沥青面。
 const keep=seed;seed=47315;
 const bed=(r,d,h)=>r.pt(d/r.width,r.y+h);
 const face=(r,y,lift=0)=>r.pt(1-(.19*(H-y)*roadEase(r.d/5)+lift)/r.width,y);
 const stone=(l,r,b,t,c)=>sheet([r,l,t,b],M.stone,c,[r,l,t,b].flatMap(([x,y,s])=>[x/3.65,y/3.65]));
 const midPoint=(a,b)=>a.map((q,j)=>(q+b[j])*.5);
 for(let i=1;i<run.length;i++){
  const a=run[i-1],b=run[i];
  const A=a.pt(0),B=b.pt(0),R=b.pt(1),L=a.pt(1);
  terrace([A,B,R,L],M.neRoad,0x96999d,4.04);
  // 花池外侧与下层步道同一条边线，外墙面向低处。
  wall(B,A,loLine[i],loLine[i-1],M.stone,0x998c79,true);
  // 花池两面和压顶都随路面上升。路缘处不再设置白栏杆或水平分隔条。
  const kerb=.82;
  if(i>=5){
  for(const [l,r,y,m,c] of [[0,.112,.293,M.rough,0xbbb6a7],[.112,kerb-.114,.21,M.green,0x44512a],[kerb-.114,kerb,.293,M.rough,0xccc6b8]]){
   pave([bed(a,l,y),bed(b,l,y),bed(b,r,y),bed(a,r,y)],m,c,2.66,false)
  }
  for(const [offset,p,q] of [[0,b,a],[kerb,a,b]]){
   wall(bed(p,offset,-.011),bed(q,offset,-.011),bed(p,offset,.294),bed(q,offset,.294),M.rough,0xb3aa96);
  }
  if(i===5||i===60){
   const r=i===5?a:b,P=[bed(r,0,-.022),bed(r,kerb,-.022),bed(r,kerb,.293),bed(r,0,.293)];
   sheet(i===5?P.reverse():P,M.rough,0xb6b0a1)
  }
  const P=bed(a,.405,.214),Q=bed(b,.405,.214),[x,y,z]=midPoint(P,Q);
  const dir=Math.atan2(P[2]-Q[2],P[0]-Q[0]),len=Math.hypot(P[0]-Q[0],P[2]-Q[2]);
  const size=.863+.052*Math.cos(i*.469)-.24*roadEase((i-40)/9)+.092*roadEase((i-53)/7),tone=pick([0x3d642f,0x416330,0x345930,0x466637]);
  add(hedgeForm,x,y+.456*size,z,len+.152,size,.719,tone,M.hedgeLeaf,dir,0,-Math.atan2(Q[1]-P[1],len),.65,.93);
  hedgeTips(x,y,z,.83,.658,size,tone);
  for(let j=0;j<4;j++){
   const [X,Y,S]=bed(a,rand(.55,.71),.193+size*rand(.69,.98));
   add(fringe20[(i+j)%4],mix(x,X,.93),Y,S,.428,.361,.33,C(tone).multiplyScalar(1.21),M.bushLeaves,j+i,.8,i*1.072)
  }
  railFootprint(P,Q,.806,b.y+1.16,a.y-.27);
  }
  // 石墙向上略收进。墙脚与路面使用相同高程，弯段按横断面逐片拼接。
  const F=face(a,a.y),G=face(b,b.y);
  stone(F,G,hiLine[i],hiLine[i-1],0x897c68);
  if(i<=57)railFootprint(F,G,.11,H+.534,a.y-.062);
  const m=roadEase((60-i)/6);
  if(m>0){
   for(let j=i>=5?0:1;j<2;j++){
    const foot=(r,w)=>j?face(r,r.y+.01,w):bed(r,.82+w,.009);
    pave([foot(a,0),foot(b,0),foot(b,.06*m),foot(a,.06*m)],M.neRoad,0x656365,4.04,false);
   }
  }
  // 顶面树丛与垂叶遮住高侧边沿。上面平台仍有独立的阻挡边界。
  if(i<55){
   const lip=(r,t,h)=>r.pt(1+t/r.width,H+h);
   pave([lip(a,-.046,.032),lip(b,-.046,.032),lip(b,.797,.032),lip(a,.797,.032)],M.green,0x556634,3.3,false);
   railFootprint(lip(a,.281,0),lip(b,.281,0),.67,H+1.058,H-.128);
   const [X,Y,S]=lip(b,.29,.018);
   shrub(X,Y,S,rand(.81,1.24),pick([0x42662d,0x35512b,0x62713a,0x405b28]));
  }
 }
 // 交错石块沿斜墙依次放样，石缝、毛面和浅色棱线保留可见的深浅差。
 const interp=(d,method)=>{
  const f=sat(d/35.5)*60,j=Math.min(59,Math.floor(f)),u=f-j;
  const l=method(run[j]),r=method(run[j+1]);
  return l.map((v,k)=>mix(v,r[k],u))
 };
 const atFace=(d,y,offset)=>interp(d,r=>face(r,y,offset));
 for(let row=0;row<13;row++){
  const topY=H-row*.386-.016,baseY=topY-.365;
  let d=0;
  while(d<35.46){
   let next=Math.min(35.5,d+(!d&&row%2?.36:rand(.414,.858)));
   const a=d+.009,b=next-.009;d=next;
   const groundAt=u=>interp(u,r=>[r.y])[0];
   const h1=groundAt(a),h2=groundAt(b);
   if(h1>topY-.012)break;
   const front=rand(.024,.071),shade=pick([0xb19d87,0x968571,0xc0ae9f,0x988676,0xa38e73,0x968774,0x9e9687]);
   const bl=atFace(a,Math.max(baseY,h1-.008),front),br=atFace(b,Math.max(baseY,Math.min(topY-.004,h2-.008)),front);
   const tl=atFace(a,topY,front-.003),tr=atFace(b,topY,front);
   stone(bl,br,tr,tl,shade);
   const p=atFace(a,topY+.008,-.004),q=atFace(b,topY+.008,-.004);
   pave([tl,tr,q,p],M.rough,0xb3a590,3.6,false);
   for(const [x,y] of [[bl,tl],[tr,br]]){
    const back=v=>[v[0]+Math.sin(.178)*(front+.009),v[1],v[2]+Math.cos(.178)*(front+.009)];
    sheet([x,y,back(y),back(x)],M.rough,0x746b61)
   }
  }
 }
 // 爬藤聚散、长短均有变化，局部沿灰缝下垂，露出下半段石材。
 for(let i=0;i<141;i++){
  const start=rand(1.15,29.41),limit=H-interp(start,r=>[r.y])[0];
  const length=Math.min(limit-.24,rand(.28,.94)+1.66*Math.max(0,Math.sin(start*1.02)+.31*Math.cos(start*2.8))*rnd());
  if(length<.1)continue;
  const n=Math.ceil(length/.249),c=pick([0x46562e,0x4d5b28,0x303e21,0x424722,0x608138]);
  let p=atFace(start,H+.13,.081),dx=rand(-.127,.127);
  for(let j=1;j<=n;j++){
   const t=j/n,u=j*.883+start,dd=start+dx*t+.046*Math.sin(u);
   const q=atFace(dd,H-length*t,.101+.038*Math.cos(u)),[x,y,z]=midPoint(p,q),w=.622-.322*t;
   bar(...p,...q,.008,0x4d5433,M.detail);
   add(quad,x,y,z,w,.55,1,c,patch,.06+.26*Math.sin(u),-.14,.42*Math.cos(u));
   add(fringe20[(j+i)%4],x,y,z-.052,w*.87,w,w*.83,c,M.bushLeaves,u,.66,-.84);
   p=q
  }
 }
 for(const i of [7,15,23,31,39,46]){
  const r=run[i],[x,y,s]=r.pt(1+1.74/r.width,H);
  const a=Math.atan2(hiLine[i-1][2]-hiLine[i+1][2],hiLine[i-1][0]-hiLine[i+1][0]);
  place(x,s,a,()=>{
   stoneBed(0,0,y,2.5,1.78,.124,0x647942);
   if(i===23||i===39||i===46)juniper(0,y+.118,0,rand(10.8,12.7));
   else tree(0,0,rand(6.01,8.36),pick([0x526f42,0x527039,0x676b32]),1,y+.118);
   for(let j of [-1,1])shrub(.78*j,y+.116,.13*j,.83,0x5c753a)
  })
 }
 // 远端的路灯位于转角花池内，给上层横路留足通行空间。
 const [px,py,ps]=run[49].pt(.073);
 tube(px,py+2.838,ps,.058,5.53,0xf0eee2,M.metal,.034);
 tube(px,py+.68,ps,.073,1.36,0x395776,M.metal,.067);
 bar(px,py+4.5,ps,px+.085,py+4.79,ps+.672,.03,0xc8c8c1,M.metal);
 box(px+.122,py+4.83,ps+.78,.241,.078,.541,0x535764,M.metal,-.19,.016);
 for(let j=0;j<3;j++)box(px+Math.sin(j*2.094)*.214,py+5.59+Math.cos(j*2.094)*.214,ps,.066,.421,.054,0xd8e1dc,M.metal,0,0,-2.094*j);
 for(let i=0;i<9;i++){
  const [x,,s]=clinicAt(-28.61-.421*i,8.65+.357*i,H);
  shrub(x,H+.024,s,.928+.243*Math.cos(i*.53),0x577033)
 }
 seed=keep;
}

// Transition from the oblique gate terrace into the lower sports terraces.
const verge34=[];
function footOfHill(){
 verge34.length=0;
 const cross=(v,y)=>{let [x,s]=Gate.at(72,v);return [x,y,s]};
 const blend=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
 const low=drive(72),edge=schoolEdge(72),rd=roadAxis(72),st=streetY(72);
 const front=cross(low.s-5,low.h),back=cross(low.s+5,low.h);
 const endA=[-16,plazaY,34],endB=[-16,plazaY,44];
 const street=(v,y)=>cross(rd+v*roadStretch(72),st+y);
 const ease=(a,b,t)=>{let p=blend(a,b,t);p[2]-=5*Math.sin(t*PI);return p};
 function fan(a,b,c,d,m,tint,N=24,side=0,withStairwell=false){
  let rows=[];
  for(let i=0;i<=N;i++){
   let f=i/N,u=ease(a,b,f),v=ease(c,d,f);rows.push([u,v]);
   if(i){
    const [p,q]=rows[i-1];
    if(withStairwell)terraceCut([p,u,v,q],m,tint);else if(!side||i<=18)pave([p,u,v,q],m,tint,side?6.8:6);
    if(side)slopeFace(p,u,9)
   }
  }
  return rows
 }
 avenuePass33=0;
 const road=fan(front,endA,back,endB,M.neRoad,0x999b9d,22,1);
 // 坡道在校医院外转入操场西路。弧内与铺砖共边，弧外将座椅区铺至路缘。
 const left=i=>section(westLane,i,2.66,.025),right=i=>section(westLane,i,-2.66,.025);
 const bezier=(a,b,c,d,t)=>new T.CubicBezierCurve3(...[a,b,c,d].map(p=>new T.Vector3(...p))).getPoint(t).toArray();
 const inner=[],outer=[],roundN=30;
 const from=road[18][1],to=left(9);
 for(let i=0;i<=roundN;i++){
  const t=i/roundN;
  inner.push(bezier(from,blend(from,road[19][1],.91),blend(to,left(10),-2.2),to,t));
  const o=i<=7?blend(road[18][0],road[19][0],i/7):
   i<=15?blend(road[19][0],road[20][0],(i-7)/8):
   bezier(road[20][0],[-18.5,10.12,32.94],[-18.34,10.28,39.87],right(11),2*t-1);
  outer.push(o);
  if(i)pave([outer[i-1],o,inner[i],inner[i-1]],M.neRoad,0x999b9d,6.8)
 }
 for(let i=9;i<11;i++)pave([left(i),right(11),left(i+1),left(i+1)],M.neRoad,0x999b9d,6.8);
 const pad=[...outer.slice(15),[-15.93,plazaY+.008,westLane[11][1]],endB,endA,road[21][0]];
 for(const [a,b,c] of T.ShapeUtils.triangulateShape(pad.map(([x,,s])=>new T.Vector2(x,s)),[]))
  pave([pad[a],pad[b],pad[c],pad[c]],M.plaza,0xe1d9c9);
 // 边线随转角、坡度等距取点，中线与坡道虚线共用起点，路面上不再叠第二条路。
 const paint=(points,v,half)=>{
  const q=[];
  for(let i=0;i<points.length;i++){
   const p=points[i],a=points[Math.max(0,i-1)],b=points[Math.min(i+1,points.length-1)],ang=Math.atan2(b[2]-a[2],b[0]-a[0]);
   const offset=v>0?-.22-.095*(1-roadEase(i/14)):0;
   const row=[-half,half].map((w,k)=>{
    if(i===0){const [x,y,z]=blend(...road[18],(v<0?.035:v>0?.957:.496)+.011*k);return [x,y+.019,z]}
    if(i===points.length-1)return section(westLane,12,v+w,v?.046:.041);
    const x=p[0]-(offset+w)*Math.sin(ang),z=p[2]+(offset+w)*Math.cos(ang);
    return [x,(patchY(x,z)??p[1])+.019,z]
   });
   if(i)pave([q[i-1][0],row[0],row[1],q[i-1][1]],M.mark,v?0xe9e6de:0xe5b85b,1,false);
   q.push(row)
  }
 };
 const stripe=[...inner];
 for(let i=9;i<12;i++)for(let j=1;j<=5;j++)stripe.push(blend(left(i),left(i+1),j/5));
 paint(stripe,2.44,.069);
 for(const v of [-2.44,0]){
  const lane=[],point=blend(...road[18],v?.0405:.5015),start=section(westLane,0,v,.025);
  for(let i=0;i<=12;i++){
   const p=section(westLane,i,v,.025);
   lane.push(new T.Vector3(...p.map((b,k)=>b+(point[k]-start[k])*(1-roadEase(i/8)))))
  }
  const smooth=new T.CatmullRomCurve3(lane,false,'centripetal');
  paint(smooth.getPoints(60).map(p=>p.toArray()),v,v?.069:.064)
 }
 avenuePass33=4;
 for(let i=0;i<road.length-1;i++){
  const [a,b]=road[i],[A,B]=road[i+1];
  let T=(k,v)=>{let t=blend(...road[k],v);t[1]+=.019;return t};
  for(let v of i>=18?[]:i%2?[.035,.957]:[.035,.957,.496])pave([T(i,v),T(i+1,v),T(i+1,v+.011),T(i,v+.011)],M.mark,v>.4&&v<.6?0xe2ac58:0xf0efde,1,false);
  railing(a[0],a[2],a[1],A[0],A[2],A[1],2);
  if(i<18)slopeFace(b,B,8)
 }
 avenuePass33=0;
 // A continuous fence hugs the outside of the vehicle ramp.
 function border(a,b){
  const [x,h,s]=a,[X,H,S]=b,len=Math.hypot(X-x,S-s);
  slopeFace(a,b,15,0x987a60);
  box((x+X)/2,(h+H)/2-.077,(s+S)/2,Math.hypot(len,H-h)+.011,.158,.355,0xbdb39f,M.rough,Math.atan2(S-s,X-x),0,Math.atan2(H-h,len));
  railing(x,s,h,X,S,H,Math.ceil(len/2.5),0x364040,1.71);
  const n=Math.ceil(len/.245);
  for(let j=0;j<n;j++){
   const [u,r,v]=blend(a,b,j/n);
   box(u,r+.86,v,.041,1.68,.041,0x253939,M.rail)
  }
  box(x,h+.932,s,.358,1.87,.39,0xb1a38e,M.rough);
  box(x,h+1.872,s,.43,.122,.467,0xbab5a6,M.rough)
 }
 const wall=fan(cross(edge,low.h-.68),[-16,plazaY-.35,32.63],front,endA,M.green,0x62723d,22);
 for(let j=1;j<wall.length;j++)border(wall[j-1][0],wall[j][0]);
 for(let x=-16;x<168;x+=4)border([x,plazaY-.02,33.88],[x+4,plazaY-.02,33.88]);
 const edgeIn=cross(low.s+5,rise),edgeOut=[-16,plazaY,44];
 // 以下方草坡为底，经过校医院门前时先让出路缘，再接回原地面。
 for(let i=0;i<22;i++){
  const bank=j=>{
   const a=ease(edgeIn,edgeOut,j/22),b=ease(cross(75.6,rise),[-16,plazaY,67],j/22);
   if(j>=7&&j<=20)a[1]=road[j][1][1]-.066;
   if(j>=17)a[1]-=1;
   return [a,b]
  };
  const [a,b]=bank(i),[c,d]=bank(i+1);
  pave([a,c,d,b],M.green,0x6d793b);
  slopeFace(a,c,9)
 }
 clinicTerraces(road,inner);
 for(let i=0;i<westLane.length-1;i++){
  const [x,s,h]=westLane[i],[X,S,H]=westLane[i+1];if(s<43.7||s>=86)continue;
  const a=section(westLane,i,-3.61,-.044),b=section(westLane,i+1,-3.61,-.044);
  // 操场西口逐渐展开到场内。与紫花廊外的坡路共边，右侧高段才起挡墙和栏杆。
  if(s>=56&&s<74.62){
   const lip=(id,t)=>{
    const [u,v,z]=section(westLane,id,-2.66,.025);
    const f=sat((z-62)/16);
    return [mix(u,-2.4+7.8*f,t),mix(Math.max(v,plazaY+.016),plazaY+.012,t*t*(3-2*t)),z];
   };
   for(let j=0;j<12;j++){
    const p=lip(i,j/12),q=lip(i+1,j/12),r=lip(i+1,(j+1)/12),t=lip(i,(j+1)/12);
    pave([p,q,r,t],M.plaza,0xe1d9c9,6.74);
    if(S>=74.62)slopeFace(q,r,3.1,0xb08258,M.clinker);
   }
  }else if(s>=74.62){
   const r=section(westLane,i,-3.66,.064),t=section(westLane,i+1,-3.66,.064);
   slopeFace([r[0]+.012,r[1],r[2]],[t[0]+.012,t[1],t[2]],5.25,0xbc8f69,M.clinker)
  }else if(s>42){
   pave([section(westLane,i,-2.66,.019),section(westLane,i+1,-2.66,.019),[-15.93,plazaY+.008,S],[-15.93,plazaY+.008,s]],M.plaza,0xe1d9c9)
  }
  if(s>65.5){
   const A=section(westLane,i,3.61,-.043),B=section(westLane,i+1,3.61,-.043);
   const f=z=>mix(plazaY-.33,2*rise,sat((z-67)/19));
   if(s>=libraryStair[1]-.01||S<=libraryStair[0])pave([A,B,[-24.12,f(S),S],[-24.12,f(s),s]],M.green,0x687b47,5.2,false);
   else if(s<libraryStair[0]){
    const z=libraryStair[0],y=mix(A[1],B[1],(z-s)/(S-s));
    pave([A,[-22.61,y,z],[-24.12,f(z),z],[-24.12,f(s),s]],M.green,0x687b47,5.2,false)
   }
  }
 }
 // 右侧的斜栏杆从低处石台延伸到音乐楼前。内侧与车道相连。
 const join=westLane.findIndex(p=>p[1]>=74.63),out=westLane.findIndex(p=>p[1]>=86);
 for(let i=join;i<out;i++){
  const outer=j=>{
   const [u,v,z]=section(westLane,j,-3.66,.073);
   const t=sat((z-74.64)/11.36);
   return [u+14.9*t,v,z]
  };
  const a=outer(i),b=outer(i+1),c=section(westLane,i+1,-3.66,.066),e=section(westLane,i,-3.66,.066);
  pave(i===join?[e,b,c,e]:[e,c,b,a],M.paver,0xc1baa7);
  slopeFace(a,b,5.23,0xbd8c64,M.clinker);
  const w=Math.hypot(a[0]-b[0],a[2]-b[2]),v=Math.ceil(w/2.53);
  if(i!==join)railing(a[0],a[2],a[1],b[0],b[2],b[1],v,0xf6f6ef,1.13);
  bar(a[0],a[1],a[2],b[0],b[1],b[2],.102,0xe3d6c4,M.rough);
  if(i>join+1)for(let k=0;k<3;k++){
   const t=(k+.5)/3;
   bush(mix(a[0],b[0],t)-1.09,mix(a[1],b[1],t)+.012,mix(a[2],b[2],t),1.36,0x537c31)
  }
 }
 for(let j=2;j<18;j++){
  const [x,h,s]=road[j][1],b=patchY(x,s+3.35);
  if(b!==undefined){
   if(x>-65.9)continue;
   if(j%2)tree(x,s+3.35,rand(7.2,10.5),0x547133,0,b);
   trimHedge(x,b+.06,s+2.55,3.39,.48,1.08,0x587036)
  }
 }
 const N=30,R=15.8;
 function pt(i,d,h){
  const t=i/N;
  return ease(street(d,h),[-16,4.31+h,R+d],t)
 }
 for(let i=0;i<N;i++){
  verge34.push([pt(i,-28,-1.1),pt(i+1,-28,-1.1)]);
  avenuePass33=5;
  for(let [l,r,y,Y,m,c] of [[-28,-13,-1.1,0,M.green,0x677947],[-13,-7,0,0,M.paver,0xbab4aa],[-7,7,-.08,-.08,M.neRoad,0x979696],[7,14,0,0,M.paver,0xc2bcb3]]){
   pave([pt(i,l,y),pt(i+1,l,y),pt(i+1,r,Y),pt(i,r,Y)],m,c)
  }
  for(let l of (i%3===0?[-6.8,-3.41,0,3.41,6.8]:[-6.8,0,6.8]))pave([pt(i,l,-.056),pt(i+1,l,-.056),pt(i+1,l+.114,-.056),pt(i,l+.114,-.056)],M.mark,l===0?0xe6bd50:0xe4ddcf,1,false);
  avenuePass33=0;
  if(i%4===1)for(let k of [-1,1]){const [x,h,s]=pt(i,k*10,0);streetTree(x,h,s,rand(9.1,12.6),0)}
 }
 fan(street(14,0),[-16,4.31,R+14],cross(edge,st),[-16,4.31,32.7],M.paver,0xc2bcb3,N);
 for(let n=0;n<40;n++)rnd();
 eastBed(false);
}
function westEnd(s){return Gate.x+(114-(s-Gate.s)*Math.cos(Gate.a))/-Math.sin(Gate.a)}

function westWing(){
 const y=2*rise;

 const edge=(z)=>[westEnd(z),z];
 function room(a,b,h,l,r,m=M.plaza,col=0xcfbfae){
  const L=a=>l===null?westEnd(a):l;
  const p=[[L(a),h,a],[r,h,a],[r,h,b],[L(b),h,b]];
  pave(p,m,col);for(let i=0;i<4;i++)slopeFace(p[i],p[(i+1)%4],13)
 }
 // the inner corner where the passage under the main building meets the steps
 const [l,s]=Gate.at(72,114);
 let q=[[l,y,s],[-24.11,y,86],[-24.11,y,134],[westEnd(134),y,134]];
 pave([[-24.11,y,86],[-16,y,86],[-16,y,134],[-24.11,y,134]],M.paver,0xc5b9a6);
 pave(q,M.paver,0xc5b9a6);slopeFace(q[0],q[1],8);
// 从黄色主楼往上，后门、平台和楼梯共用同一条斜轴。
 room(134,157,y,null,-16,M.paver);
 const apron=(l,r,a,b,y,h,c,m=M.neRoad)=>{
  const A=[l,y,a],B=[r,y,a],C=[r,h,b],D=[l,h,b];
  pave([A,B,C,D],m,c);slopeFace(A,D,13);slopeFace(B,C,13)
 };
 const upperEdge=[[-62,157],Gate.at(-4.37,145.45),Gate.at(6.4,145.45),[-47.05,upperLip(-47.05)],[-42.75,142],[-21.26,142],[musicSteps[0],142]];
 for(let i=1;i<upperEdge.length;i++){
  const [x,s]=upperEdge[i-1],[X,S]=upperEdge[i],A=[x,courtY,s],B=[X,courtY,S];
  pave([A,B,[X,courtY,157],[x,courtY,157]],M.plaza,0xdfd8cc);
  slopeFace(A,B,7.62,0x92785f,M.stone);
  if(i===3||i===6){
   const len=Math.hypot(X-x,S-s);
   railing(x,s,courtY,X,S,courtY,Math.ceil(len/1.95),0x7d8682);
   for(let q=1;q<len-1;q+=1.8){
    const u=mix(x,X,q/len),z=mix(s,S,q/len);
    trimHedge(u,courtY+.02,z+.84,1.83,.77,1.11,0x547136);
    tuft(u,courtY-.07,z-.07,1.32,0x4c6629,8)
   }
  }
 }
 // 馆后绿化平台接上方广场。只有下方短边设主入口。
 const gymBack=x=>badminton.s+Math.tan(badminton.a)*(x-badminton.x)+7.78/Math.cos(badminton.a);
 const verts=[-47.05,-42.75,-21.26];
 for(let i=0;i<2;i++){
  const x=verts[i],X=verts[i+1];
  const A=[x,courtY,gymBack(x)],B=[X,courtY,gymBack(X)],C=[X,courtY,upperLip(X)],D=[x,courtY,upperLip(x)];
  pave([A,B,C,D],M.plaza,0xc8bca9);
  const P=i===0?A:B,Q=i===0?D:C;
  if(i===0)slopeFace(Q,P,7.68,0xa18d7a,M.stone);
  else slopeFace(P,Q,7.68,0xa18d7a,M.stone);
  railing(P[0],P[2],courtY,Q[0],Q[2],courtY,8,0x9b9f9b)
 }
 for(let i=0;i<6;i++){
  const x=-45.58+4.496*i,z=gymBack(x)+5.79;
  stoneBed(x,z,courtY,2.55,2.73,.24);
  tree(x,z,rand(6.5,8.3),0x53733d,0,courtY+.32)
 }
 for(let j=0;j<2;j++){
  const x=-29.07+j*4.15,h=rand(8.4,10.7);
  const state=seed;
  stoneBed(x,144.12,courtY,2.28,2.16,.165);
  seed=state;
  tree(x,144.12,h,0x506633,0,courtY+.23)
 }
 // 下长阶、广场和门厅的横坐标由 schoolAxis 统一定义。
 flight(musicSteps,false,false,0xdcd6c9);
 const [L,R,lo,hi,cuts,top]=musicSteps;
 pave([[L,hi,top],[-16,hi,top],[-16,hi,157],[L,hi,157]],M.plaza,0xdfd8cc);
 slopeFace([L,hi,142],[L,hi,top],hi-lo+.16,0x998571,M.stone);
 railing(L+.102,top,hi,L+.102,141.928,hi,7,0xacb5b2,1.036);
 for(const k of [-1,1]){
  const X=k<0?L-.148:R+.148;
  for(let i=0;i<cuts.length;i++){
   const a=cuts[i],b=cuts[i+1]??top,z=(a+b)*.5,h=treadLevel(musicSteps,a);
   if(k<0&&i===20)continue;
   box(X,(lo+h)/2+.046,z,.324,h-lo+.133,b-a+.006,0xaa9176,M.stone);
   box(X,h+.128,z,.342,.052,b-a+.008,0xe1d7c7,M.rough);
   if([0,10,11,20,21,31,32,41].includes(i))box((L+R)*.5,h+.004,a+.079,R-L,.012,.056,0xd7bd76,M.rough)
  }
  if(k>0)stairRail(musicSteps,s=>[X,s],.154,.934,0xa5afac);
  else{
   stairRail([L,R,lo,hallY,cuts.slice(0,21),hallLanding[0]+.151],s=>[X+.223,Math.min(s,hallLanding[0]-.073)],.154,.934,0xa5afac);
   stairRail([L,R,hallY,hi,cuts.slice(21),top],s=>[X,s],.154,.934,0xa5afac)
  }
  for(let s of [113.38,119.22,125.08]){
   const x=k<0?(s===119.22?-20.308:s===113.38?-20.099:-23.53):-9.231;
   const z=k<0?(s===119.22?114.56:s===113.38?110.321:111.246):s;
   const len=k<0?(s===125.08?3.28:s===119.22?2.582:5.702):5.829;
   stoneBed(x,z,y,1.925,len,.24);
   trimHedge(x,y+.268,z,1.782,.683,len-.081,0x597436);
   if(s===119.22)tree(x,z,k<0?3.62:7.17,0x4e6634,1,y+.32)
  }
 }
 // 餐厅一侧到球馆短墙，连续石阶占满原车坡的位置。
 Gate.build(()=>{
  const keep=seed;seed=276938;
  const first=westLower[4],startOfLanding=westLower[5],endOfLanding=westUpper[4][0];
  for(let i=0;i<first.length;i++){
   const z=first[i],e=first[i+1]??startOfLanding,h=treadLevel(westLower,z);
   const left=westLower[0],r=gymEdge(z),w=r-left;
   // 梯段的斜向外缘与平台相接。
   box(left+w/2,(y+h)/2-.023,(z+e)/2,w+.008,h-y+.046,e-z+.002,C(0xe6dfd3).multiplyScalar(.903+.078*Math.sin(i*3.81)**2),M.steps);
   box(left+w/2,h-.025,z,w,.05,.04,0xe3e0d4,M.rough);
   box(left+w/2,h+.002,z+.06,w,.006,.022,0x8e877e,M.mark);
   if(i===0||i===11||i===20)box(left+w/2,h+.005,z+.091,w,.007,.074,0xd3ae5f,M.mark)
  }
  const slab=(l,r,a,b,h,col=0xd8d4ca)=>{
   box((l+r)/2,(y+h)/2-.094,(a+b)/2,r-l,h-y+.003,b-a,0x94836f,M.stone);
   box((l+r)/2,h-.043,(a+b)/2,r-l,.098,b-a,col,M.paver)
  };
  slab(-6.56,25.13,startOfLanding,145.45,hallY);
  slab(25.13,27.42,126.761,132.42,hallY);
  slab(25.13,25.817,startOfLanding,126.762,hallY);
  flight(westUpper,false,false,0xc5c1b8);
  for(const j of [0,10,20]){
   const z=westUpper[4][j], h=treadLevel(westUpper,z);
   for(let i=0;i<50;i++)box(-4.37+(i+.5)*10.77/50,h-.061,z-.022,10.77/50,.109,.009,i%2?0x514d40:0xddba58,M.mark)
  }
  // 上段止于平台北缘，防护栏仅在梯段外沿。两扇门之间无栏杆、绿篱和高差。
  for(const f of [westLower,westUpper]){
   for(const k of [-1,1]){
    if(f===westLower&&k>0)continue;
    if(f===westUpper&&k>0){const save=seed;seed=152711;
     for(let i=0;i<21;i+=3){
      const a=f[4][i],b=f[4][i+3]??f[5],h=treadLevel(f,f[4][i+2]),z=(a+b)/2;
      solid(7.211,(hallY+h+.1)/2,z,1.622,h-hallY+.1,b-a+.002,0xcbc4b7,M.rough);
      box(7.215,h+.095,z,1.643,.068,b-a+.009,0xdad2c4,M.rough);
      trimHedge(7.216,h+.147,z,1.524,.546,b-a-.046,[0x587934,0x663948,0x8d9c43,0x60323f,0x5d7834,0x748a34,0x623447][i/3]);}
     seed=save;continue}
    const u=k<0?f[0]-.193:f[1]+.194;
    for(const [i,a] of f[4].entries()){
     const b=f[4][i+1]??f[5],h=treadLevel(f,a),z=(a+b)/2;
     box(u,(y+h)/2+.043,z,.393,h-y+.219,b-a+.002,0xa59076,M.stone);
     box(u,h+.184,z,.408,.068,b-a+.006,0xd1c5b8,M.rough);
     block(u,h+.162,z,.39,1.591,b-a)
    }
    stairRail(f,s=>[u,s],.218,.865,0x899693,false);
   }
  }
  // 同一铺装横跨楼梯、澡堂和球馆。保留青灰色嵌条和沿缘排水沟。
  for(const x of [-5.89,5.884]){
   box(x,hallY+.012,131.36,.146,.018,10.978,0x999a96,M.slate)
  }
  for(const v of [126.06,136.79]){
   box(9.285,hallY+.015,v,30.07,.019,.102,0xb3aea4,M.slate)
  }
  const upperL=[-7.08,-4.37],upperR=[8.024,11.31];
  slab(...upperL,endOfLanding,145.45,courtY);
  slab(-12.49,-7.08,140.95,145.45,courtY);
  slab(...upperR,142.657,145.45,courtY);
  // 原来的直挡墙退成折角，避开澡堂短边门及雨棚。
  railing(-12.34,141.24,courtY,-7.024,141.24,courtY,4,0x97a4a2);
  railing(-7.024,141.24,courtY,-7.024,137.086,courtY,3,0x97a4a2);
  railing(-7.024,137.086,courtY,-4.732,137.086,courtY,2,0x97a4a2);
  for(let a=-6.814;a< -5.2;a+=.86)for(let j=0;j<3;j++)
   tuft(a,hallY+2.55+j*.48,136.923,rand(.87,1.26),pick([0x4d6e32,0x57712c,0x68843d]),8);
  railing(-4.664,137.136,courtY,-4.664,143.286,courtY,4,0x97a4a2);
  stoneBed(9.647,138.714,hallY+.014,3.022,3.421,.24,0x64803b);
  tree(9.587,138.854,9.76,0x517037,1,hallY+.258);
  for(let i=0;i<4;i++)shrub(8.58+i*.714,hallY+.384,137.474,.958,i%2?0x638036:0x4c7026);
  for(let x of [-4.95,7.42]){
   stoneBed(x,127.29,hallY+.015,2.39,1.79,.171,0x668135);
   tree(x,127.26,9.45,x<0?0x516c34:0x496731,1,hallY+.206);
   trimHedge(x,hallY+.215,126.68,2.339,.411,.478,0x547432)
  }
  solarPole(-4.844,hallY,136.418);
  tube(-4.844,hallY+1.549,136.418,.102,3.022,0x385f86,M.metal);

  // 在长阶顶保留一整块水平铺地，走到临边才开始下行。
  for(let i=0;i<165;i++)rnd();
  for(let k of [-1,1]){
   if(k<0)continue; // 西树池原位为连接主路的切角。
   const u=9.126,z=143.709;

   stoneBed(u,z,courtY+.033,k<0?4.842:4.289,1.609,.177,0x637943);
   for(let j=0;j<2;j++){
    const x=u+(-1.45+3.012*j)*k;
    tree(x,z,rand(8.78,11.35),j?0x536c37:0x6d8d41,2,courtY+.275)
   }
   trimHedge(u,courtY+.321,z+.699,4.253,.56,.538,0x577334)
  }
  seed=keep
 });
 const corner=(x,s)=>[x,zhiDeckHeight(-64.6,s)+.014,s];
 for(let [s,S] of [[157,172],[172,213.88]]){
  const a=corner(-64.6,s),b=corner(-54.6,s),c=corner(-54.6,S),d=corner(-64.6,S);
  pave([a,b,c,d],M.neRoad,0xd3c9ba,6.8,false);
  if(s===157){slopeFace(b,c,2.267);slopeFace(d,a,2.267)}
 }
 // 坡顶主路、左侧转角女宿入口、至学楼外沿共享地面，西侧为食堂支路出口。
 const front=(u,v)=>{const [x,s]=westFace.at(u,v);return [x,studyY,s]};
 girlsForecourt();
 // 贴着转角女宿花池的窄走道，斜接侧路，楼梯出口和路面采用同一个局部基准。
 const arrival=[front(-18,-9.29),front(10,-9.29),front(10,-3.59),front(-18,-3.59)];
 for(let q of arrival)q[1]+=.009;
 pave(arrival,M.neRoad,0xd3c9ba);slopeFace(arrival[0],arrival[1],13);
 const deck=[front(-22.86,-3.6),front(24.93,-3.6),front(24.93,11.38),front(-22.86,11.38)];
 const clipped=[front(-25,-1.16),front(-22.86,-3.6),front(-22.86,11.38),front(-25,11.38)];
 for(const p of clipped)p[1]+=.014;
 pave(clipped,M.paver,0xb9aca0);slopeFace(clipped[0],clipped[1],13);slopeFace(clipped[0],clipped[3],13);
 for(let q of deck)q[1]+=.014;
 pave(deck,M.paver,0xb9aca0);
 for(let i=0;i<4;i++)slopeFace(deck[i],deck[(i+1)%4],13);
 const turn=[front(-27.42,11.38),front(-9.65,11.38),front(-9.65,40.26),front(-27.42,40.26)];
 for(let P of turn)P[1]+=.015;
 pave(turn,M.paver,0xb9aca0);
 for(let i=0;i<4;i++)slopeFace(turn[i],turn[(i+1)%4],13);
 westCourt();westPlaques();roseBack();
 // 校医院位于教师宿舍首层西端。台地紧挨校门上坡路。
 teachers.build(()=>{
  place(-27,-76.04,0,staffHome);
  for(let x of [-5.1,1.08,7.12]){
   stoneBed(x,-10.82,plazaY,4.228,1.835,.156);
   tree(x,-10.82,rand(4.456,6.738),0x496234,1,plazaY+.136)
  }
 });
 girls.build(residenceCourt);
 westSwitchback();
 whiteRoof();hallPromenade();
 reading.build(()=>place(-54.3,-105,0,libraryHall));lowerArbor();libraryStairway();
 // 主楼后的黄墙沿坡向西北收住，与乒乓球馆的短边分离。
 // 白顶馆与图书馆之间的坡道贯通至黄楼背面。
 for(let i=0;i<6;i++){
  const [x,z]=badminton.at(-11.46+i*4.695,-13.628);
  shrub(x,y+.038,z,.67,i%2?0x4a6836:0x516c39);
 }
}
function residenceCourt(){
 const y=hallY;
 zones.push([0,0,32.68,10.74,'facade']);
 solid(0,y+3*levelH,0,32.68,6*levelH,10.74,0xbce1ee,M.wall);
 for(const k of [-1,1]){
  for(let j=0;j<6;j++){
   const H=y+j*levelH;
   box(0,H+.086,5.415*k,32.775,.178,.194,0xe3f0f1,M.cornice);
   for(let i=0;i<9;i++){
    const x=(i-4)*3.59;
    box(x,H+levelH/2,k*5.387,3.593,levelH,.084,[3,4,5].includes(i)?0xffebba:(i%2?0xc6e6f1:0xb4def0),M.wall);
    if(i===5&&(k<0&&!j||k>0&&(j===1||j===2)))continue;
    opening(x,H+1.989,k*5.49,2.438,1.716,0x74949f,false,k);
    box(x,H+1.116,k*5.638,2.619,.106,.34,0xe9f3f3,M.rough);
   }
   box(16.382*k,H+levelH/2,0,.115,levelH,10.74,0x94ccdf,M.wall);
   box(16.39*k,H+levelH/2,-3.509,.209,levelH,3.81,0xffe6b4,M.wall);
   endLight(k*16.499,H+2.056,-.075,2.648,1.971,k);
  }
  for(let i of [-4.5,-2.5,-1.5,1.5,2.5,4.5])box(i*3.59,y+3*levelH,k*5.511,.218,6*levelH,.225,0xe5f0ed,M.wall);
 }
 for(let i of [2,4,6])drainLine((i-4.5)*3.59,y,5.692,levelH*6,1,.36);
 for(let i of [0,3,7])for(let j of [1,3,5])condenser(i*3.59-14.21,y+levelH*j+.481,5.562,1);
 for(const [x,k,l,txt] of [[bathU,-1,y,'澡　堂'],[girlDoor,1,studyY,'女生宿舍']]){
  place(x,k*5.49,k>0?PI:0,()=>{
   box(0,l+1.655,0,3.858,3.333,.292,0xf5edd7,M.wall);
   box(0,l+1.504,-.158,3.347,2.997,.097,0x416471,M.glass);
   for(let i=-2;i<=2;i++)box(i*.835,l+1.505,-.237,.061,2.994,.079,0xd5dbdb,M.metal);
   for(const h of [.099,.933,2.416,2.974])box(0,l+h,-.238,3.378,.069,.083,0xe4e7e2,M.rail);
   for(const j of [-1,1]){
    box(j*1.249,l+1.211,-.245,.759,2.315,.035,0x7797a3,M.wall);
    tube(j*.155,l+1.241,-.344,.036,.539,0xe6d7bb,M.metal);
    bar(j*1.828,l+4.07,-.061,j*1.828,l+3.229,-1.518,.036,0x72818a,M.rail)
   }
   box(0,l+3.148,-.829,4.205,.154,1.813,0xb2cece,M.metal);
   box(0,l+3.378,-1.731,4.223,.641,.131,0x235754,M.metal);
   sign(0,l+3.378,-1.823,k<0?2.296:2.751,.554,txt,null,'#fff4df',0,false,true);
   box(0,l+.027,-.719,3.355,.041,1.403,0xb7b4aa,M.slate)
  })
 }
 const H=y+6*levelH;
 box(0,H+.086,0,32.89,.186,10.968,0x79797b,M.roof);
 for(let j=0;j<3;j++){
  let z=-3.56+3.526*j;
  for(let i=0;i<18;i++){
   let x=-14.68+i*1.519;
   box(x,H+.649,z,1.47,.081,2.665,0x385165,M.metal,0,.271);
   for(let l of [-.483,0,.483])box(x+l,H+.7,z,.018,.023,2.661,0xb4cccd,M.rail,0,.271)
  }
  bar(-15.49,H+1.023,z+1.326,11.982,H+1.023,z+1.326,.218,0xc0c5c6,M.metal)
 }
 box(14.048,H+1.136,2.29,3.61,2.244,4.97,0xe4d4bd,M.wall);
 box(14.04,H+2.295,2.29,3.84,.159,5.129,0x727c81,M.roof)
}
function westSwitchback(){
 const y=2*rise;
 // 女宿舍与澡堂共用二层平台，低一层是二食堂后门。
 Gate.build(()=>{
  box(-52.50,y-1.828,116.2,71,3.641,4.4,0x8f7d67,M.stone);
  box(-52.50,y-.048,116.2,71,.115,4.4,0xb9b19f,M.paver);
  box(-50.991,y-1.68,103.56,2.914,3.253,20.829,0xb8aa90,M.rough);
  box(-9.07,y-1.073,117.245,15.952,2.136,6.331,0x9f8d79,M.stone);
  box(-9.04275,y-.043,117.245,15.9145,.101,6.342,0xbdb6aa,M.paver);

  // 整块平台沿女生宿舍长边延伸，短边直接接球馆。挡墙在宽阶左侧转角。
  const pad=(l,r,a,b,h=hallY)=>{
   box((l+r)/2,(y+h)/2-.092,(a+b)/2,r-l,h-y+.008,b-a,0x95826d,M.stone);
   box((l+r)/2,h-.043,(a+b)/2,r-l,.098,b-a,0xd8d4ca,M.paver)
  };
  // 西延平台和上一版的中层共用标高，西侧仅在小径接入处断开栏杆。
  pad(girlsWest,-47.5,118.4,143.35);
  pad(-47.5,-6.56,118.4,136.99);
  pad(-47.5,-7.08,136.99,140.95);

  const fence=(a,b,c,d,h=hallY,H=h)=>railing(a,b,h,c,d,H,Math.ceil(Math.hypot(a-c,b-d)/1.56),0x788785,.99);
  fence(girlsWest+.14,118.501,-6.784,118.501);
  fence(-6.784,118.501,-6.784,125.739);
  const west=girlsWest+.14;
  for(const [a,b] of [[118.5,123.98],[129.96,143.21]]){
   fence(west,a,west,b);
   const A=Gate.at(west,a),B=Gate.at(west,b);
   railFootprint([A[0],hallY,A[1]],[B[0],hallY,B[1]],.1,hallY+1.02,hallY-.21)
  }
  fence(west,143.21,-82.52,143.21);
  for(let i=0;i<17;i++){
   const u=-43.67+i*1.314;
   if(i%3===1)tree(u,117.31,rand(5.344,7.167),0x496036,1,y+.09);
   box(u,y+.094,117.31,1.316,.18,1.702,0xad9278,M.rough);
   trimHedge(u,y+.183,117.31,1.30,.446,1.559,0x596c35)
  }
  for(let i=0;i<4;i++){
   const u=-42.43+i*6.609;
   stoneBed(u,119.21,hallY+.011,2.881,1.129,.183,0x617839);
   tree(u,119.32,rand(5.74,7.22),0x567238,1,hallY+.21)
  }
  const old=seed;seed=421018;
  for(let j=0;j<7;j++){
   let x=-84.62+j*6.008;
   stoneBed(x,119.37,hallY+.01,3.12,1.44,.21,0x526e37);
   tree(x,119.41,rand(6.01,8.32),pick([0x43613b,0x617439,0x5b6738]),1,hallY+.207)
  }
  seed=old;
 });
 // 转角女宿基座已跟随西侧折角台地移动，避免旧地台留在教学楼内。
}
// 同一份横断面绘制踏步和侧墙，同时登记可踏面。每组踏步中间以扇形平台转向。
function railFootprint(a,b,w,top,low){
  const dx=b[0]-a[0],dz=b[2]-a[2],size=Math.hypot(dx,dz),c=dx/size,k=dz/size;
  const x=(a[0]+b[0])/2,s=(a[2]+b[2])/2,r=(size+.01)/2,g=w/2;
  const h=r*Math.abs(c)+g*Math.abs(k),d=r*Math.abs(k)+g*Math.abs(c);
  colliders.push([x-h,x+h,s-d,s+d,low,top,[x,s,c,k,r,g]])
 }
function curvedStairs(){
 const save=seed;seed=414062;
 const run=diningSpine.frame,mid=run(diningLanding),all=[];
 function addEdge(p,d,h,rise=false,band=false,index=-1){
  all.push({...p,d,h,rise,band,index})
 }
 addEdge(run(0),0,2*rise);
 for(let i=0;i<diningRuns.length;i++){
  const [d,n]=diningRuns[i],centre=d+(n-1)*.17,p=run(centre);
  for(let j=0;j<n;j++){
   const t=d+j*.34,[x,z]=spineAt(p,0,t-centre);
   addEdge({...p,x,z},t,diningY(t),true,j===n-1,i)
  }
  if(i===6){
   for(const q of [-3.105,0,3.105]){
    const [x,z]=spineAt(mid,0,q);
    addEdge({...mid,x,z},diningLanding+q,hallY)
   }
  }
 }
 addEdge(run(diningTop),diningTop,studyY);
 const xyz=(r,u,y)=>[r.x+u*r.c,y,r.z+u*r.b];
 const centre=(a,b,u)=>a.map((h,i)=>mix(h,b[i],u));
 function face(a,b,c,d,m,col){
  const l=Math.hypot(b[0]-a[0],b[2]-a[2])/3.4,z=(c[1]-b[1])/3.4;
  sheet([a,b,c,d],m,col,[0,0,l,0,l,z,0,z])
 }
 const edge=(p,k,offset,h)=>xyz(p,k*(p.w+offset),h);
 function finish(a,b,k,inside,outside,h,c,m){
  pave([edge(a,k,inside,h),edge(a,k,outside,h),edge(b,k,outside,h),edge(b,k,inside,h)],m,c,2.5,false)
 }
 function cheek(a,b,k,h,lo,hi,thick,col,m){
  const A=edge(a,k,lo,h),B=edge(b,k,lo,h),C=edge(a,k,hi,h),D=edge(b,k,hi,h);
  finish(a,b,k,lo,hi,h,col,m);
  slopeFace(...(k<0?[A,B]:[B,A]),thick,col,m);
  slopeFace(...(k<0?[D,C]:[C,D]),thick,col,m);
  slopeFace(...(k<0?[C,A]:[A,C]),thick,col,m);
  slopeFace(...(k<0?[B,D]:[D,B]),thick,col,m)
 }
 // 内弯的石挡墙沿踏步边线向上收分。纵向贴图按通长里程放样，石缝在转弯处连续。
 function bankH(t){
  if(t<diningLanding)return 2*rise+.66+.244*t+3.075*roadEase((t-6.01)/4.88);
  const k=roadEase((t-diningLanding-3.1)/4.83);
  return mix(hallY+.74,studyY+.56,k)
 }
 function batter(a,b){
  const cap=p=>bankH(p.d);
  const flank=(p,y,add=0)=>edge(p,1,.024+add+.208*(y-p.h),y);
  const uv=(p,y)=>[p.d/4.48,y/4.48];
  const to=(p,bottom)=>flank(p,bottom?p.h-.247:cap(p));
  const front=[to(b,true),to(a,true),to(a,false),to(b,false)];
  const color=0xb0b2a8;
  sheet(front,M.stone,color,front.flatMap((P,j)=>uv(j===0||j===3?b:a,P[1])));
  const h1=cap(a),h2=cap(b),w=.19;
  const band=[flank(a,h1,-.066),flank(b,h2,-.066),flank(b,h2,w),flank(a,h1,w)];
  pave(band,M.rough,0xc3bfac,2,false);
  sheet([flank(b,h2-.152,-.041),flank(a,h1-.152,-.041),band[0],band[1]],M.rough,0xaba694);
  const r=edge(a,1,2.104,h1-.028),z=edge(b,1,2.104,h2-.028);
  pave([band[3],band[2],z,r],M.green,0x61723e,3.46,false);
  slopeFace(z,r,12.2,0xa29986,M.stone);slopeFace(r,z,12.2,0xa29986,M.stone);
  railFootprint(edge(a,1,.18,a.h),edge(b,1,.18,b.h),.296,Math.max(h1,h2),2);
  if(a.band||a.d===0||b.d-a.d>1.06){
   const len=Math.max(1,Math.ceil((b.d-a.d)/.7));
   for(let i=0;i<len;i++){
    const p=centre(flank(a,h1,.463),flank(b,h2,.463),(i+.5)/len);
    shrub(p[0],p[1]+.098,p[2],1.091,i%2?0x405f32:0x5b733d)
   }
  }
  if(Math.abs(a.d-diningLanding-3.105)<.011||Math.abs(b.d-diningLanding+3.105)<.011||!a.d||b.d>=diningTop-.05){
   const p=Math.abs(b.d-diningLanding+3.105)<.011||b.d>=diningTop-.05?b:a;
   const a0=flank(p,cap(p)),b0=edge(p,1,2.104,cap(p));
   slopeFace(a0,b0,14,0x949482,M.stone);slopeFace(b0,a0,14,0x949482,M.stone)
  }
 }
 // 侧墙与踏面分开，伸缩缝及防滑线沿转折的踏鼻排列。
 for(let i=0;i<all.length-1;i++){
  const a=all[i],b=all[i+1],h=a.h,hh=b.h,len=b.d-a.d;
  const L=xyz(a,-a.w,h),R=xyz(a,a.w,h),U=xyz(b,-b.w,h),V=xyz(b,b.w,h);
  pave([L,R,V,U],M.steps,0xb8b2a5,3.7);
  const pt=(u,v,e)=>{const w=centre(centre(L,R,u),centre(U,V,u),v);w[1]+=e;return w};
  function strip(l,r,v,t,e,col,m=M.rough){
   pave([pt(l,v,e),pt(r,v,e),pt(r,t,e),pt(l,t,e)],m,col,3.7,false)
  }
  const gap=.006/len,rows=Math.max(1,Math.round(len/.428));
  for(let j=0;j<rows;j++){
   const low=j/rows+gap,top=(j+1)/rows-gap;
   for(let c=0;c<9;c++){
    const d=.5*(j%2),l=Math.max(0,(c-d)/8),r=Math.min(1,(c+1-d)/8);
    if(r-l>.025)strip(l+.0008,r-.0008,low,top,.008,C(0xdedacc).multiplyScalar(rand(.906,1.024)),M.steps)
   }
  }
  if(a.rise){
   const v=i?all[i-1].h:h-.18;
   face(xyz(a,-a.w,v-.012),xyz(a,a.w,v-.012),R,L,M.steps,0xbcb5a8);
   strip(0,1,0,.027/len,.012,0xeae7d9);
   if(a.band){
    strip(.001,.997,.02/len,.168/len,.014,0xffca42,M.mark);
    face(xyz(a,-a.w,h-.065),xyz(a,a.w,h-.065),R,L,M.rough,0xd8a435);
    if(a.index%3===1&&len>.748)strip(.041,.137,.116/len,.625/len,.014,0x838985,M.slate)
   }else strip(.002,.998,.058/len,.078/len,.014,0x9d978b,M.mark)
  }
  for(const k of [-1,1]){
   // 中段的宿舍岔口全宽留空。
   if(k===1&&Math.abs((a.d+b.d)*.5-diningLanding)<3.08)continue;
   const A=edge(a,k,0,h),B=edge(b,k,0,h);
   slopeFace(...(k>0?[A,B]:[B,A]),21.5,0x96836e,M.stone);
   if(k<0){
    const segment=diningRuns.findLastIndex(([d])=>a.d>=d-.001);
    const cap=segment>=0?diningY(diningRuns[segment][0])+2.115:2*rise+1.98;
    cheek(a,b,k,h+.012,-.003,.394,19.81,0x888781,M.slate);
    finish(a,b,k,.034,.212,h+.017,0x66685e,M.slate);
    finish(a,b,k,.226,.319,h+.022,0x908f83,M.stone);
    cheek(a,b,k,h+.207,.27,.343,.239,0xaaa795,M.stone);
    if(a.band&&a.index%2===1)for(let j=0;j<10;j++){
     const f=j*.023/len;
     if(f+.016/len>1)break;
     const p=edge(a,k,.033,h+.028),q=edge(b,k,.033,h+.028),s=edge(a,k,.228,h+.028),t=edge(b,k,.228,h+.028);
     pave([centre(p,q,f),centre(p,q,f+.014/len),centre(s,t,f+.014/len),centre(s,t,f)],M.metal,0x52534e,1,false)
    }
    cheek(a,b,k,cap,.325,.594,20.7,0xf2f0e5,M.wall);
    cheek(a,b,k,cap+.088,.291,.643,.109,0xfcf7ee,M.cornice);
    railFootprint(edge(a,k,.463,h),edge(b,k,.463,h),.316,cap,2);
    const joint=segment>=0&&Math.abs(a.d-diningRuns[segment][0])<.03;
    if(joint||!i){
     const [x,z]=spineAt(a,-a.w-.462),ang=Math.atan2(a.b,a.c);
     box(x,cap-1.16,z,.419,2.76,.365,0xf5f3e8,M.wall,ang);
     box(x,cap+.262,z,.472,.12,.429,0xfffdef,M.cornice,ang)
    }
   }else if(k>0){
    batter(a,b)
   }else{
    cheek(a,b,k,h+.123,-.005,.343,20.65,0x91816c,M.stone);
    cheek(a,b,k,h+.177,-.018,.364,.084,0xc6bfb0,M.rough);
    const x=edge(a,k,.144,h+.147),z=edge(b,k,.144,hh+.147);
    railFootprint(x,z,.254,hh+1.07,2);
    for(const dy of [.31,.63,.98])bar(x[0],x[1]+dy,x[2],z[0],z[1]+dy,z[2],dy===.98?.049:.028,0xe9eee8,M.rail);
    if(a.band||len>1||b.band||i===all.length-2||a.index<0)tube(x[0],x[1]+.498,x[2],.044,.996,0xdbe3df,M.rail);
    if(i===all.length-2)tube(z[0],z[1]+.49,z[2],.045,.98,0xdbe3df,M.rail)
   }
  }
 }
 // 大树根系退到石墙后。低处留出二食堂的转弯口和中段宿舍横路。
 for(const [d,r,ht] of [[2.65,1.45,6.104],[8.84,1.61,6.79],[12.38,1.44,5.86],[25.77,1.61,6.64],[32.06,1.55,6.214],[35.57,1.48,7.85]]){
  const p=run(d),[x,s]=spineAt(p,p.w+r);tree(x,s,ht,0x3d6437,1,bankH(d)-.067)
 }
 for(let j=-5;j<7;j++){
  const d=j<0?14.29+j*.973:diningLanding+5.72+j*1.217,p=run(d),[X,S]=spineAt(p,p.w+.291+(bankH(d)-diningY(d))*.195);
  tuft(X,bankH(d)+.351,S,1.166,j%2?0x476d34:0x3e692d,8);
 }
 diningFrame.build(()=>{
  const y=2*rise;
  stoneBed(-6.778,-.876,y,6.99,4.291,.246,0x597931);
  tree(-5.87,-.867,12.66,0x396640,1,y+.334);
  tree(-4.23,.174,10.59,0x306236,1,y+.218);
  tree(-8.847,-1.588,8.672,0x466736,1,y+.334);
  for(let i=0;i<5;i++)shrub(-4.044-1.16*i,y+.52,.67,1.37,i%2?0x49602a:0x3c5b35);
  for(const x of [-3.22,2.90])tube(x,y+.504,-4.29,.058,1.008,0xcc9d3d);
  box(-.16,y+.989,-4.29,6.21,.084,.104,0xe7b23f,M.metal);
  for(let i=0;i<4;i++)box(-2.53+1.51*i,y+.99,-4.29,.18,.086,.11,0x605748,M.metal);
  block(-.16,y+.491,-4.29,6.3,1.005,.112)
 });
 for(const t of [6.684,diningLanding-.796,diningTop-3.81]){
  const p=run(t),[x,s]=spineAt(p,-p.w+.047),h=diningY(t);
  tube(x,h+3.33,s,.083,6.662,0xf0efe9,M.metal,.055);
  tube(x,h+.715,s,.098,1.427,0x234e76,M.metal);
  const X=x+p.c*1.08,Z=s+p.b*1.08;
  bar(x,h+5.37,s,X,h+6.08,Z,.043,0xf6f4ef);
  bar(x,h+6.06,s,X,h+6.08,Z,.031,0xdddddf);
  box(X,h+6.091,Z,.753,.115,.249,0xb1b6b6,M.rail,Math.atan2(p.b,p.c))
 }
 const posts=[.4,diningLanding-.811,diningTop-1.36].map(t=>{
  const p=run(t),[x,z]=spineAt(p,-p.w-1.078),h=diningY(t)+7.45;
  tube(x,h/2-.23,z,.102,h+.55,0xa6a99f,M.rough);
  box(x,h-.24,z,1.76,.09,.124,0x737475,M.rail,Math.atan2(p.b,p.c));return [p,h]
 });
 for(let j=1;j<posts.length;j++)for(let k of [-1,0,1]){
  const p=([f,h])=>edge(f,-1,1.078+k*.638,h-.112);
  const pos=t=>{const a=centre(p(posts[j-1]),p(posts[j]),t);a[1]-=2.212*t*(1-t);return a};
  for(let z=0;z<10;z++)bar(...pos(z/10),...pos((z+1)/10),.013,0x3e4040,M.rail)
 }
 seed=save
}
function diningStairway(){
 const saved=seed;seed=581799;
 const y=2*rise,d=diningTop;
 buildLane(dormSpur,2.817,{kerb:()=>false,foot:true,empty:()=>true});
 for(let i=0;i<dormSpur.length-1;i++)for(let k of [-1,1]){
  const edge=(j,w,h)=>section(dormSpur,j,k*w,h);
  const a=edge(i,2.816,.022),b=edge(i+1,2.816,.022);
  slopeFace(a,b,12,0x9e8b76,M.stone);
  const A=edge(i,2.775,.12),B=edge(i+1,2.775,.12),C=edge(i+1,3.016,.12),D=edge(i,3.016,.12);
  pave([A,B,C,D],M.rough,0xc9bfab,3.4,false);
  slopeFace(A,B,.19,0xa79983,M.stone);slopeFace(B,A,.19,0xa79983,M.stone);
  slopeFace(C,D,13.76,0x93806e,M.stone);
  railing(A[0],A[2],A[1],B[0],B[2],B[1],1,0xdadbd3,.958,false);
  railFootprint(A,B,.098,A[1]+1.02,A[1]-.33)
 }
 curvedStairs();
 seed=saved
}
// 至学楼的东侧门廊一直连通山腰路口，前场与车行道分开。
function terraceVerge(){
 const oldSeed=seed;seed=840286;
 function band(x,X,z,Z,y,Y,m,c,walk=false){
  const v=[[x,y,z],[X,y,z],[X,Y,Z],[x,Y,Z]];
  pave(v,m,c,5.33,walk);
  return v
 }
 const palette=[0x4e7438,0x3f6938,0x6a843d,0x4a6837,0x56753f];
 function pocket(x,s,y,w,d,n){
  stoneBed(x,s,y,w,d,.17,0x728146);
  for(let j=0;j<n;j++){
   const a=x-w/2+1.35+((j+rand(.29,.72))/n)*(w-2.7),b=s+rand(-.32,.32)*(d-2.5);
   tree(a,b,rand(6.47,11.6),pick(palette),j%2,y+.19);
   for(let k=0;k<3;k++)shrub(a+rand(-1.13,1.13),y+.142,b+rand(-.77,.77),rand(.66,1.42),pick(palette))
  }
 }
 // 楼侧步道、斜向车道和长阶共用上下两层标高。横向的旧车道退回树坡。
 const L=zhiDeckEnd,R=74;
 // 延长的平层前缘顺着斜路收窄，到东门和旧平台平接。
 const edge=x=>[x,studyY,wingApron(x)];
 for(const [a,b] of [[25.4,30.38],[30.38,L]]){
  const A=edge(a),B=edge(b);
  pave([A,B,[b,studyY,213.88],[a,studyY,213.88]],M.paver,0xc9bfb2,5.33,false);
  slopeFace(A,B,7.3,0xa89a89,M.stone);
  slopeFace([a,studyY,213.88],[b,studyY,213.88],11.5,0x9d8f7c,M.stone);
  const pt=(x,v,h)=>[x,studyY+h,wingApron(x)+v*(4-(x-25.4)*.132)];
  for(const [t,u,mat,c,h] of [[0,1,M.grass,0x76873f,.029],[1.05,1.72,M.plaza,0xae725e,.033]])
   pave([pt(a,t,h),pt(b,t,h),pt(b,u,h),pt(a,u,h)],mat,c,5,false);
  bar(...pt(a,0,.042),...pt(b,0,.042),.113,0xbfb7aa,M.rough);
  bar(...pt(a,1,.053),...pt(b,1,.053),.076,0xd3cbbe,M.rough);
  for(let x=a+.65;x<b-.3;x+=1.32){
   const [X,Y,Z]=pt(x,.49,.033);
   shrub(X,Y,Z,Math.min(1.12,(4-(x-25.4)*.132)*.77),pick(palette))
  }
 }
 slopeFace(edge(L),[L,studyY,181.4],5,0xa89a89,M.stone);
 bar(...edge(L),L,studyY,181.4,.086,0xbfb39f,M.rough);
 function field(x,X,z,Z,mat,tint,delta=0){
  const m=Math.ceil((X-x)/1.28),n=Math.ceil((Z-z)/1.09);
  const pt=(i,j)=>{
   const a=mix(x,X,i/m),b=mix(z,X<=L?wingApron(a):Z,j/n);
   return [a,eastGrade(a,b)+delta,b]
  };
  for(let i=0;i<m;i++)for(let j=0;j<n;j++)
   pave([pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)],mat,tint,6,false)
 }
 field(25.4,30.38,157,183.65,M.paver,0xc7bbae);
 field(30.38,L,157,183.65,M.green,0x738446,-.011);
 field(L,52.7,157,183.65,M.paver,0xc7bbae);
 field(52.7,71.36,157,183.65,M.green,0x738446,-.011);
 field(71.36,R,157,183.65,M.paver,0xc7bbae);
 for(const [a,b,y,Y] of [[157,168.4,courtY,studyY],[168.4,183.65,studyY,studyY]]){
  slopeFace([R,y,a],[R,Y,b],8,0xa89a89,M.stone);
  slopeFace([25.4,y,a],[25.4,Y,b],6,0xa89a89,M.stone)
 }
 // 下行一侧树带连续至台阶边，收出斜角，留出体育馆北沿步道。
 const outline=[[39.8,136.26],[71.36,136.26],[71.36,157],[46.87,157],[41.35,152.21],[39.8,148.5]];
 for(let i=0;i<outline.length;i++){
  const [u,v]=outline[i],[U,V]=outline[(i+1)%outline.length];
  if(i===2)continue;
  bar(u,courtY+.144,v,U,courtY+.144,V,.101,0xc5b9a9,M.rough);
  slopeFace([u,courtY+.169,v],[U,courtY+.169,V],.21,0xb3a593,M.rough)
 }
 for(const Q of [[0,1,2,3],[0,3,4,5]])pave(Q.map(i=>[outline[i][0],courtY+.114,outline[i][1]]),M.green,0x748342,5.4,false);
 for(const x of [52.7,71.36]){
  for(let j=0;j<27;j++){
   const a=157+j*(26.65/27),b=a+26.65/27;
   if(bendDistance(x,a)<4.94)continue;
   bar(x,eastGrade(x,a)+.079,a,x,eastGrade(x,b)+.079,b,.087,0xbfb39f,M.rough)
  }
 }
 band(L,R,183.65,191.27,studyY,studyY,M.paver,0xc6bcae);
 band(L,R,191.27,213.88,studyY,studyY,M.green,0x697f43);
 for(const [x,X] of [[L,52.7],[71.36,74]])band(x,X,191.27,213.88,studyY+.009,studyY+.009,M.paver,0xcabfad);
 slopeFace([R,studyY,183.65],[R,studyY,213.88],10);
 slopeFace([L,studyY,213.88],[R,studyY,213.88],11.5,0x9d8f7c,M.stone);
 for(const [x,X,z] of [[L,54,184.08],[L,74,190.94]]){
  box((x+X)/2,studyY+.006,z,X-x,.015,.118,0x797b73,M.slate);
  for(let j=x+3;j<X;j+=12.62)box(j,studyY+.013,z,1.008,.021,.173,0x757774,M.rail)
 }
 function bankPlant(a,b,tall){
  const low=b<157;
  if(!low&&a<53.6)return;
  if(bendDistance(a,b)<(tall?6.06:5.37)||low&&(a<40.47||b>149&&a<47.39))return;
  const h=eastGrade(a,b)+(low?.11:-.01);
  if(tall){
   tree(a,b,rand(6.48,10.75),pick(palette),rnd()>.75?1:0,h-.063);
   bush(a+.45,h-.045,b-.42,rand(1.28,1.96),pick(palette))
  }else shrub(a,h+.024,b,rand(.87,1.47),pick(palette))
 }
 for(let j=0;j<8;j++)for(let i=0;i<7;i++){
  const a=31.82+6.06*i+rand(-.73,.73),b=138.72+j*6+rand(-1.03,1.03);
  bankPlant(a,b,true)
 }
 for(let j=0;j<78;j++)bankPlant(rand(31.4,70.1),rand(137.4,182.7),false);
 for(let j=0;j<26;j++)bankPlant(40.86+j*1.14,137.13+rand(-.28,.23),false);
 for(let j=0;j<20;j++)bankPlant(70.36,139.33+j*2.09,false);
 for(let j=0;j<14;j++){
  const a=54.6+(j%3)*7.16+rand(-.73,1.06),b=192.97+(Math.floor(j/3)+rand(.01,.83))*3.87;
  const shift=(j>=3&&j<6?195.68:j>=6&&j<9?209.25:j>=9&&j<12?211.56:b)-b;
  const plant=()=>setBackTree35(shift,()=>tree(a,b,rand(7.87,13.63),pick(palette),j%3?0:1,studyY-.08));
  if(j===1||j===3||j===4||j===5){
   const f=littoral32.length;
   clearLanding35(plant);littoral32.length=f
  }else plant();
  if(j%2===0)bush(a,studyY-.074,b,rand(.89,1.8),pick(palette))
 }
 for(let j=0;j<9;j++)shrub(53.7+j*2.09,studyY+.02,192.09+Math.sin(j*.45)*.21,rand(1.18,1.94),pick(palette));
 // 保留原后阶落脚处。宿舍道路经过阶下挡墙高侧，独立铺设路基。
 const D=213.88,T=223.27;
 for(let [x,X] of [[-64.6,-34.6],[-34.6,-10],[-10,25.4]]){
  for(let [z,Z] of [[D,214.74],[214.74,215.68],[215.68,T]]){
   const y=rearShoulder((x+X)/2,z),Y=rearShoulder((x+X)/2,Z);
   const p=band(x,X,z,Z,y-.016,Y-.016,z===D?M.paver:M.green,z===D?0xc2b7a8:0x748348);
   if(Z===T)slopeFace(p[2],p[3],12);
   if(x===-64.6||x===-10)slopeFace(p[3],p[0],10);
   if(X===25.4||X===-34.6)slopeFace(p[1],p[2],10)
  }
 }
 for(let i=0;i<7;i++){
  const x=-33.08+i*3.53;
  trimHedge(x,studyY-.076,215.617,3.48,.56,.83,0x4d682e);
  block(x,studyY-.59,215.31,3.53,3.758,.72)
 }
 seed=oldSeed
}
function schoolRoads(){
 terraceVerge();
 buildLane(linkStreet,3.67,{kerb:()=>false,empty:(i,x,s)=>true,tint:0xd2c7b6});
 rearRoadWalls();
 buildLane(dormStreet,4,{kerb:(k,i)=>k<0&&i>=3,empty:i=>i===0});
 dormJunction();
 buildLane(flowerLower,4,{garden:(k,i,x)=>x>34&&x<68,kerb:(k,i,x)=>x<70});
 buildLane(flowerTop,4,{garden:(k,i,x)=>x>=88&&(k<0?x<134:x<113),thick:true,kerb:(k,i,x)=>x>=86&&x<135&&(k<0||x<113)});
 buildLane(highStreet,3.35,{empty:i=>i<5,rails:(k,i,x,s)=>k>0&&s>245||k<0&&s>253&&s<286,kerb:(k,i,x,s)=>s>239&&(k>0||s<284)});
 diningStairway();
 buildLane(westLane,2.66,{tint:0x999b9d,kerb:(k,i,x,s)=>(s>=74.62||k>0&&s>=47.4)&&s<85,rails:(k,i,x,s)=>k>0&&s>=libraryStair[1]-.01&&s<85,empty:(i,x,s)=>s<45||x< -49,lines:true});
 // 弯道内侧的平台留出通往音乐楼正门的入口。
 pave([[-22.25,15.129,87.58],[-15.92,15.129,87.58],[-15.92,15.129,93.89],[-22.25,15.129,93.89]],M.neRoad,0xb4afa4);
 buildLane(artsSpur,3.16,{
  kerb:(k,i,x,s)=>s>=(k>0?154.4:143.2)&&x<(k>0?55.2:65),
  empty:(i,x,s)=>s<150||x>56,tint:0xb4aaa0
 });
 buildLane(lowStreet,3.35,{lines:true,rails:(k,i,x)=>k<0&&x>163,kerb:(k,i,x)=>x>96,empty:(i,x)=>x<96});
 buildLane(rimStreet,3.35,{lines:true,rails:(k,i,x,s)=>k<0||s>261});
 eastJunction();
 for(let i=2;i<rimStreet.length-1;i+=5){
  const [x,h,z]=section(rimStreet,i,5.62,-.18);
  juniper(x,h,z,rand(6.15,8.38));
  if(i%15===2){const [a,b,c]=section(rimStreet,i,4.09,.036);solarPole(a,b,c)}
 }
 // 长阶顶端。承台在面砖底面结束，砖面从最后一级的边线开始，横路抬高 25 mm。
 // 砖边仅伸至最外侧弯道边缘下方，面砖标高、行走高度和花池坐标不变。
 {
  const edge=eastFlight[5],base=junctionY-.1,far=234.41,lip=230.42;
  box(79,base/2,(edge+far)/2,10,base,far-edge,0x8b7966,M.clinker);
  box(79,junctionY-.05,(edge+lip)/2,10,.1,lip-edge,0xb4aa98,M.slate)
 }
 for(let k of [-1,1])for(let i=0;i<2;i++)stoneBed(79+k*4.3,226.68+1.46*i,junctionY,1.35,1.36);
 for(let x of [63,94,108]){
  const ln=x<78?flowerLower:flowerTop,idx=ln.findIndex(p=>p[0]>=x);
  let [a,h,z]=section(ln,idx,5.18,.12);
  solarPole(a,h,z)
 }
 for(let i=0;i<lowStreet.length;i+=3){
  const [x,h,z]=section(lowStreet,i,5.29,.044);
  if(x>99){juniper(x,h,z,rand(6.7,9.1));if(i%12===0)solarPole(x,h,z)}
 }
 for(let i=0;i<6;i++){
  const [x,h,s]=section(flowerTop,4+i,0,.036);
  leaves(x,h,s,4.8,.49,14)
 }
}


// A freestanding gate at the end of 百花大道. Its two leaves open into the field.
function buildField(){
 Field.build(()=>{
  const h=pitchY;
  ridgePitch();
  box(0,h-13.11,0,179.97,25.86,95.98,0x887961,M.clinker);
  box(0,h-2.32,52,180,4.6,8,0x8e806d,M.stone);
  for(let k of [-1,1]){
   let x=k*89.993;
   sheet([[x,h-.08,48],[x,h-.08,56],[x,h+10,56],[x,h+10,55.999]],M.clinker,0xb5ab99,[0,0,2,0,2,2.5,2,2.5])
  }
  const weave=fieldWeave35=fieldScreen35();
  function fence(x,s,X,S,n,H=3.97,clr=0x41665a){
   const span=Math.hypot(X-x,S-s);
   for(let i=0;i<=n;i++){
    const a=mix(x,X,i/n),b=mix(s,S,i/n);
    fenceUpright35(a,h+H/2,b,H+.066,clr);
    tube(a,h+.148,b,.082,.292,0xbcbcb8,M.rough)
   }
   for(let y of [.13,H*.55,H])fenceRail35(x,h+y,s,X,h+y,S,clr);
   sheet([[x,h+.14,s],[X,h+.14,S],[X,h+H,S],[x,h+H,s]],weave,0xe5e4de,[0,0,span*.66,0,span*.66,H*.66,0,H*.66]);
   block((x+X)/2,h+H*.51,(s+S)/2,Math.abs(X-x)+.1,H,Math.abs(S-s)+.1)
  }
  fence(-89.84,-47.83,89.84,-47.83,46);
  fence(89.84,-47.83,89.84,47.92,24,3.28);
  for(let k of [-1,1]){
   if(k<0)fence(-89.84,-4.32,-89.84,-47.83,12,3.09,0x94a19d);
   else{
    fence(-89.84,4.32,-89.84,6.84,1,3.09,0x94a19d);
    fence(-89.84,18.32,-89.84,47.83,8,3.09,0x94a19d);
   }
   fence(-89.83,4.32*k,-85.57,4.32*k,3,3.09,0xa4aaa6);
   bar(-89.83,h+.17,4.32*k,-85.58,h+3.07,4.32*k,.047,0xc2c6bd);
   box(-89.83,h+1.69,4.39*k,.187,3.38,.21,0xd0caba,M.metal);
  }
  retirePitchLamps35(h)
  // Façade visible just beyond the crest, on the left of the opening.
  box(-89.43,h+1.836,12.6,.643,3.671,11.54,0xffecbf,M.wall);
  box(-89.44,h+3.742,12.6,1.41,.23,12.31,0x9e664b,M.roof);
  box(-89.63,h+.166,12.58,.32,.34,11.56,0x968b79,M.rough);
  box(-90.08,h+.078,12.61,.95,.163,3.12,0xbcb099,M.rough);
  solid(-86.49,h+1.83,12.6,5.29,3.66,11.56,0xf4e3b7,M.wall);
  box(-86.49,h+3.75,12.6,5.93,.24,12.29,0x986044,M.roof);
  box(-86.5,h+.166,12.58,5.38,.34,11.65,0x968b79,M.rough);
  for(let j of [-1,1]){
   box(-89.764,h+1.644,12.64+j*3.93,.077,1.82,2.21,0x757e77,M.glass);
   for(let n of [-1,0,1])box(-89.818,h+1.644,12.64+j*3.93+n*.73,.047,1.9,.045,0xe4e3da,M.rail)
  }
  sign(-89.802,h+3.074,12.65,6.05,1.02,'体育器材室',null,'#533b27',-PI/2,false,true);
  box(-89.874,h+2.569,12.61,.82,.107,7.42,0x897463,M.rough);
  for(let k of [-1,1])box(-89.776,h+1.17,12.5+k*.589,.098,2.34,1.154,0x776e5b,M.wood);
 });
 // The northern road is above the concrete retaining lattice; the southern road stays below.
 for(let k of [-1,1]){
  const vert=(u,v,H)=>{const [x,s]=Field.at(u,v);return [x,H,s]};
  pave([vert(-90,4*k,pitchY-.016),vert(-90,17*k,pitchY-.016),vert(-95,16*k,pitchY-.16),vert(-94,3.7*k,pitchY-.54)],M.green,0x6f7842);
  if(k>0){
   let [a,b]=Field.at(-92.4,5.75);
   shrub(a,pitchY-.34,b,1.27,0x536739);
   let [c,d]=Field.at(-92.41,15.79);
   juniper(c,pitchY-.283,d,6.78)
  }
  for(let i=0;i<4;i++){
   if(k>0)continue;
   let [x,s]=Field.at(-91.78,(5.7+i*2.5)*k);
   juniper(x,pitchY-.45,s,rand(5.68,8.635))
  }
 }
 // Plant into the uphill verge on the far side of the net, just beyond the end line.
 const vergePoint=(u,v,Y)=>{const [x,s]=Field.at(u,v);return [x,pitchY+Y,s]};
 const shoulder=[vergePoint(90,-30,-.12),vergePoint(93.6,-30,-1.152),vergePoint(93.6,26,-1.152),vergePoint(90,26,-.12)];
 pave(shoulder,M.green,0x697736);for(let i=0;i<3;i++)slopeFace(shoulder[i],shoulder[i+1],11);
 for(let j=-7;j<=6;j++){
  const [x,s]=Field.at(91.46,3.85*j+.37*Math.sin(4*j));
  if(j===-1||j===2||j===-6)continue;
  juniper(x,pitchY-.69,s,7.7+2.4*Math.sin(2.29*j+.92))
 }
 const corners=[[-90,56],[90,56],[90,56.78],[-90,56.78]].map(([x,s])=>{let [a,b]=Field.at(x,s);return [a,pitchY+10,b]});
 pave(corners,M.rough,0xada491);
 slopeFace(corners[3],corners[2],10);
}
const mountain={x:-270,s:-95,n:273,m:209,d:2.5,grid:null};
function earthHeight(x,s){
 const {x:a,s:b,d,n,m,grid}=mountain;
 if(!grid)return -1;
 const i=sat((x-a)/d,0,n-1.0001),j=sat((s-b)/d,0,m-1.0001);
 const r=Math.floor(i),k=Math.floor(j),u=i-r,v=j-k,l=r+k*n;
 return u+v<1?grid[l]*(1-u-v)+grid[l+1]*u+grid[l+n]*v:
 grid[l+n+1]*(u+v-1)+grid[l+1]*(1-v)+grid[l+n]*(1-u)
}
function earthMargin(x,s){
 const t=s-190;
 return Math.min(x-93.08+.118*t,137.24-.094*t-x,s-190.91+.105*(x-107),222.25+.00195*(x-107)**2-s)
}
function layHill(){
 const {x:a,s:b,n,m,d}=mountain;
 const heights=mountain.grid=new Float32Array(n*m),pos=[],uv=[],index=[];
 const bell=(a,b)=>Math.exp(-(a*a+b*b));
 // Interpolate in the unbuilt spaces. Preserve the survey planes by constraining
 // every triangle meeting a deck, including triangles which just graze a bend.
 const caps=new Float32Array(n*m).fill(90);
 for(const ln of [roseRoad,bathLane,westLane,lowStreet,highStreet,artsSpur,rimStreet,flowerTop,flowerLower,dormStreet,linkStreet]){
  for(const [x,z,h] of ln){
   const i=Math.round((x-a)/d),j=Math.round((z-b)/d);
   for(let q=j-11;q<=j+11;q++)for(let l=i-11;l<=i+11;l++){
    const r=Math.hypot(x-(a+l*d),z-(b+q*d));
    caps[q*n+l]=Math.min(caps[q*n+l],h-1.03+.66*Math.max(0,r-7.3))
   }
  }
 }
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const s=b+j*d,x=a+i*d,U=i+j*n,[u,v]=Gate.local(x,s),[w,k]=Field.local(x,s);
  let y=-2.75+Math.max(0,s-18)*.146+3.5*roadEase((x+23)/112)+17*bell((x+66)/95,(s-284)/75)
       +9.17*bell((x-233)/135,(s-289)/86)+12*bell((x-175)/181,(s-349)/55);
  const noise=Math.sin(.065*x+.023*s)*1.88+Math.sin(.027*x-.121*s)*.91+.47*Math.cos(.36*s+.13*x)+.14*Math.sin(x+.41*s);
  y+=noise;
  if(u>-158&&u<95)y=Math.min(y,streetY(u)-.43+.219*Math.max(0,v-14));
  if(x< -92&&s<216)y=Math.min(y,Math.max(0,.214*(s-160))-1.44);
  // 女生宿舍下行视野里的山脚向城区倾斜。
  if(x< -110&&s>=205&&s<301){
   const fall=roadEase((-x-110)/36)*roadEase((s-205)/11)*roadEase((301-s)/68);
   y=mix(y,Math.min(y,4.2+noise),fall)
  }
  if(s<36)y=Math.min(y,1.51+.47*noise+Math.max(0,x-54)*.02);
  if(s>193&&s<234&&x> -22&&x<65)y=Math.min(y,studyY-.19+.22*Math.max(0,s-208));
  if(k< -45&&w> -95&&w<94)y+=5*sat((k+70)/24);
  if(k>55&&w> -95&&w<94)y=Math.max(y,pitchY+9+.094*(k-55)+noise*.64);
  if(x>-139&&x< -67&&s>174&&s<249){
   const w=roadEase((s-174)/12)*roadEase((249-s)/28)*roadEase((x+139)/21)*roadEase((-67-x)/18);
   const grade=13.52+(x+119)*.204+noise*.38+Math.max(0,s-208)*.168;
   y=mix(y,grade,w)
  }
  y=Math.min(y,caps[U]);
  let bound=Infinity;
  for(let q of [-1,0,1])for(let l of [-1,0,1]){
   const h=ridgeFloor(x+l*d,s+q*d,Infinity);
   if(h!==undefined)bound=Math.min(bound,h)
  }
  if(Number.isFinite(bound)){
   let delta=bound-y;
   y=bound-.29-sat(delta*.15,0,2.83)
  }
  // 仅重塑长阶内外的土坡。女宿横路截住半坡，短翼通道在坡顶。
  if(x< -80&&s>157&&s<251){
   const [u1,v1]=westFace.local(x,s);
   const w1=roadEase((u1+73)/8)*roadEase((-25-u1)/6)*roadEase((v1+11)/9)*roadEase((53-v1)/13);
   if(w1>0){
    const mid=-38.35-13.69*roadEase((v1+2)/31);
    const slope=u1<mid?mix(2*rise,hallY,sat((u1+65.6)/(mid+65.6))):mix(hallY,studyY,sat((u1-mid)/(-32.3-mid)));
    const bank=Math.min(bound-.31,slope-.61+.14*noise);
    y=mix(y,bank,w1)
   }
  }
  // 宿舍只占一道窄台，后山在墙脚以上缓缓升高，不向下切一圈深沟。
  if(x>-72&&x<41&&s>213&&s<302){
   const [a,r]=Dorm.local(x,s),h=boysHill(a,r,y,noise);
   y=Math.min(h,bound-.135)
  }
  y=mix(y,-3.21,roadEase(Math.max((Math.abs(x-70)-279)/60,(s-347)/62,(-58-s)/35)));// 道路边缘的山体不能穿过下坡路面。保持坡顶校内原有地形。
  if(u< -15.5&&u> -396&&v<97&&v> -176)y=Math.min(y,streetY(u)-.46);
  if(u< -60&&v<100&&v> -170)y=Math.min(y,-13.45);
  if(x> -17&&s<eastAxis(x)-5){
    const distance=eastAxis(x)-s;
    const cap=eastY(x)-.71-11.7*sat((distance-6.5)/33)-3.6*roadEase((distance-41)/26);
    y=Math.min(y,cap)
  }
  if(x>167&&s<eastAxis(x)+40)y=Math.min(y,eastY(x)-.67+.17*Math.max(0,s-eastAxis(x)-8));
  heights[U]=y;
  pos.push(x,y,-s);uv.push(.083*x+.066*Math.sin(.12*s),.083*s+.044*Math.sin(.25*x));
  if(i<n-1&&j<m-1)index.push(U,U+1,U+n,U+1,U+n+1,U+n)
 }
 // Blend the old single, sharp bench on the bank above the ball courts
 // into its neighbours. Reuse exactly this surface for grass, feet and roots.
 for(let i=1;i<n-1;i++){
  const x=a+i*d,alpha=roadEase((x-124)/12)*roadEase((171-x)/8);
  if(!alpha)continue;
  for(const [s,offset] of [[157.5,.182],[160,.584],[162.5,1.397],[165,.104],[167.5,-.036]]){
   const k=Math.round((s-b)/d)*n+i;
   const drift=.026*Math.sin(.93*x+.73*s)+.035*Math.sin(.45*x-1.06*s);
   const corrected=heights[k]+alpha*(offset+drift+.147*Math.sin(.42*x+.27*s)*Math.sin((s-157.5)*.314));
   pos[3*k+1]=heights[k]=Math.min(corrected,s<=157.5?courtY-.061:caps[k])
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(index);g.computeVertexNormals();
 const bank=setMat(M.green.clone(),{reach:681,nocast:true,hillGrass:true});
 banks32(bank);
 const N=g.getAttribute('normal').array;
 for(let j=0;j<m-1;j+=16)for(let i=0;i<n-1;i+=16){
  const P=[],V=[],I=[],U=[];
  for(let v=0;v<=16;v++)for(let u=0;u<=16;u++){
   const k=(j+v)*n+i+u,r=v*17+u;
   P.push(pos[k*3],pos[k*3+1],pos[k*3+2]);V.push(N[k*3],N[k*3+1],N[k*3+2]);U.push(uv[k*2],uv[k*2+1]);
   if(v<16&&u<16)I.push(r,r+1,r+17,r+1,r+18,r+17)
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('normal',new T.Float32BufferAttribute(V,3));geo.setAttribute('uv',new T.Float32BufferAttribute(U,2));geo.setIndex(I);
  // Vertex tint follows actual height and normal. Shared vertices get the same colour across tiles.
  const binsRGB=bin(0,0,bank).c,off=binsRGB.length;
  add(geo,0,0,0,1,1,1,0x79834d,bank);
  for(let t=0;t<P.length;t+=3){
   const x=P[t],y=P[t+1],z=P[t+2],grade=1.-sat(V[t+1]);
   const contour=.51*Math.cos(z*.344+x*.126)+.34*Math.sin(.273*y+x*.129)+.15*Math.sin(.81*z-.307*x);
   const wet=.87+contour*.125+.053*Math.sin(z*.98+x*.671);
   binsRGB.data[off+t]*=wet*(1.-.18*grade);
   binsRGB.data[off+t+1]*=wet*(1.059-.39*grade);
   binsRGB.data[off+t+2]*=wet*(1.17-.21*grade);
   if(x>85&&x<142&&z< -182&&z> -229){
    const s=-z,amt=roadEase((earthMargin(x,s)+2.7+.52*Math.sin(s*.83+x*.49)+.29*Math.sin(2.9*x+s))/2.69);
    const shade=1+.107*Math.sin(.805*s-.235*x+.7*Math.sin(.27*x))+.113*Math.cos(x*.313+s*.504);
    binsRGB.data[off+t]*=mix(1,3.11*shade,amt);
    binsRGB.data[off+t+1]*=mix(1,1.265*shade,amt);
    binsRGB.data[off+t+2]*=mix(1,1.119*shade,amt)
   }
  }
 }
}
// A soft footprint per root is baked onto the terrain itself, including the lower
// rendering tiers. A horizontal shadow quad would cut through a steep bank.
function settleWoods32(start){
 const {n,m,x:a,s:b,d}=mountain,shadow=new Float32Array(n*m);
 for(let k=start;k<littoral32.length;k++){
  const [x,s,h]=littoral32[k],u=(x-a)/d,v=(s-b)/d,R=Math.max(1.13,h*.144);
  for(let j=Math.max(0,Math.floor(v-2));j<=Math.min(m-1,v+2);j++)
   for(let i=Math.max(0,Math.floor(u-2));i<=Math.min(n-1,u+2);i++){
    const t=((i-u)*(i-u)+(j-v)*(j-v))*d*d/(R*R);
    shadow[j*n+i]=Math.max(shadow[j*n+i],.31*Math.exp(-t))
   }
 }
 for(const mesh of objects)if(mesh.material.userData.hillGrass){
  const {position:p,color:c}=mesh.geometry.attributes;
  for(let i=0;i<p.count;i++){
   const q=1-shadow[Math.round((p.getX(i)-a)/d)+n*Math.round((-p.getZ(i)-b)/d)];
   c.setXYZ(i,c.getX(i)*q,c.getY(i)*q,c.getZ(i)*(.21+.79*q))
  }
 }
}
function ridgeWoods(){
 const roots32=littoral32.length;
 const state=seed;seed=6971;
 const shades=[0x667538,0x486043,0x4e6a39,0x546e30,0x6c7833,0x516f52];
 // 食堂外墙下的树根跟随坡脚，树梢伸过白墙。
 function diningTree(u,v,top){
  const [x,s]=v<0?diningFrame.at(u,v):diningCross(v,u);
  const foot=earthHeight(x,s)-.31;
  tree(x,s,sat(top-foot,6.1,12.6),0x45663a,1,foot)
 }
 for(let i=0;i<11;i++){
  let t=1.87+(diningTop-3.74)*i/10;
  diningTree(-9.42-i%2*1.26-(i===2?2.38:0),t,22.65+.258*t+Math.cos(i*2.51)*1.47)
 }
 // 两条等高通道之间、女宿背后为成片乔木。枝冠可以探到路上，树根不落在踏步或平台上。
 seed=18466;
 for(const [u,v,H] of [
   [-33.79,5.15,4.9],[-34.24,10.7,5.5],[-34.68,15.67,5.9],[-35.09,19.42,6.28],
   [-35.38,23.12,6.78],[-35.62,27.82,7.6],[-36.81,31.26,8.56],
   [-39.3,31.38,10.31],[-43,29.95,9.15],[-46.16,31.31,7.85],
   [-57.5,31.7,7.95],[-61.43,32.14,9.42]
 ]){
  const [x,s]=westFace.at(u,v),h=earthHeight(x,s);
  if(ridgeFloor(x,s,Infinity)!==undefined)continue;
  tree(x,s,H,pick(shades),0,h-.26);
  for(let j=0;j<4;j++){
   const a=j*1.57+rand(0,.7),r=rand(.85,2.34),X=x+Math.cos(a)*r,S=s+Math.sin(a)*r;
   if(ridgeFloor(X,S,Infinity)===undefined)shrub(X,earthHeight(X,S)-.13,S,rand(.73,1.57),pick(shades))
  }
 }
 seed=6971;
 // Place trees only on soil. Keep the centre line and all landings unobstructed.
 // 靠食堂白墙的下坡侧收一道树冠，避免低枝伸进踏步。
 const whiteEdge=Array.from({length:21},(_,i)=>diningCross(i*.9,-3.31));
 function grove(a,b,c,d,n,full=false){
  for(let j=0;j<n;j++){
   const x=rand(a,b),s=rand(c,d);
   if(x>168&&s<eastAxis(x)+38)continue;
   if([[0,0],[3,0],[-3,0],[0,-3],[0,3]].some(([p,q])=>ridgeFloor(x+p,s+q,Infinity)!==undefined))continue;
   if(x>=-122&&x<73&&s>155&&s<225||x>82&&x<96&&s<228||x< -16&&x>westEnd(s)-2&&s<193&&s>106)continue;
   let y=earthHeight(x,s),h=rand(7.2,13.3),clr=pick(shades);
   if(x< -130&&s>185&&s<230)for(const [u,v] of whiteEdge)
    h=Math.min(h,Math.max(4.4,1.34*Math.hypot(x-u,s-v)));
   if(earthMargin(x,s)>-1.6){if(full&&j%2===0)for(let t=0;t<126;t++)rnd();continue}
   if(full&&j%2===0)tree(x,s,h,clr,-1,y-.34);
   else{
    groveStem32(x,y,s,h,clr)
   }
  }
 }
 grove(-181,340,300,389,728);grove(158,353,52,245,123);grove(-237,-85,75,276,129);grove(-90,144,195,315,285,true);grove(80,344,265,341,200);
 grove(92,334,151,205,178,true);grove(162,239,30,162,93,true);
 grove(319,367,210,322,73);grove(-168,229,-43,9,141);
 grove(-151,-16,-2,81,74);grove(92,144,170,266,62,true);
 for(let k=0;k<20;k++){
  let [x,s]=Field.at(-82.4+8.48*k,-49.56);
  const z=earthHeight(x,s);
  if(ridgeFloor(x,s,Infinity)===undefined)juniper(x,z-.19,s,rand(7.5,11.75))
 }
 settleWoods32(roots32);seed=state
}
function buildWest(){
 buildingGate=true;Gate.build(()=>{
  entranceTerrain();flush();gate();garden();flush();architecture();flush();streetDetails()
 });buildingGate=false;
 footOfHill();flush()
}
function buildStudy(){
 buildLowerCourt();flush();place(zhiDX,0,0,()=>{classroomTerrace();upperSchool()});
 eastWalk();studyRooms();flush();westWing();flush();Dorm.build(boysApproach);Boys.build(boysResidence)
}
function buildMountain(){
 schoolRoads();laneGardens();junctionPlanting();flush();buildField();flush();layHill();flush();ridgeWoods();flush();surroundings();flush();lifeSchool20();Gate.build(buildWashSteps35);flush();crestFence35();
 buildDoor35();Gate.build(()=>buildTrough35(-66.86,rise,74.85,32.2,0));
 buildSmallHall35();buildGallery35();buildBridge35();flush();
 buildStone35();buildConifers35();buildLamps35();buildTower35();buildSign35();flush();
 Gate.build(()=>{diningFront36(2*rise);diningYard36(2*rise);diningTables36(2*rise)});
 Gate.build(westStreet);flush();eastBed(true);flush()
}

// Compact planted shoulders. The verge, wall and hedge use the road's own
// cross-sections, so their bases follow the slope even around a bend.
function laneGardens(){
 const state=seed;seed=16281;
 const fill=(l,i,k,a,b,dy,c=0x73783d)=>{
  const L=section(l,i,k*a,dy),R=section(l,i,k*b,dy),X=section(l,i+1,k*a,dy),Z=section(l,i+1,k*b,dy);
  pave([L,X,Z,R],M.green,c,5.6);slopeFace(R,Z,8);if(i===0)slopeFace(L,R,6);
  return [R,Z]
 };
 for(let i=3;i<dormStreet.length-1;i++){
  const [P,Q]=fill(dormStreet,i,-1,4.98,i===3?6.04:i<9?7.8:9.1,.043);
  const [x,h,s]=section(dormStreet,i,-6.16,.069);
  if(i==3||i==4){
   const a=section(dormStreet,i,-4.98,.043);
   slopeFace(a,P,8);slopeFace(P,a,8)
  }
  if(i===4||i>=5&&i%2===1){
   tree(x,s,rand(6.08,8.45),pick([0x62733a,0x526329,0x385733]),1,h-.19);
   for(let k of [-1,0,1])shrub(x+k*.86,h-.04,s+k*.46,.87,0x51612e)
  }
  {
   const [u,H,z]=section(dormStreet,i,-5.48,.012);
   box(u+1.26,H+.14,z+.82,3.11,.33,1.02,0x837756,M.rough,Dorm.a,0,dormPitch);
   box(u+1.26,H+.371,z+.82,3.12,.352,.98,0x475d26,M.hedgeLeaf,Dorm.a,0,dormPitch)
  }
 }
 // 从楼前拾级上行时，树带下方需顺着山坡收回至学楼后墙，避免悬空与裸露路基。
 for(let j=6;j<dormStreet.length-1;j++){
  const a=section(dormStreet,j,-(j<9?7.8:9.1),.016);
  const b=section(dormStreet,j+1,-(j<9?7.8:9.1),.016);
  const edge=([x,h,s])=>[x,studyY-.02,Math.max(216.22,s-(h-studyY)*1.51)];
  const A=edge(a),B=edge(b);
  pave([A,B,b,a],M.green,0x6c8145,5.6,false);
  for(let k=0;k<3;k++){
   const t=.13+.318*k,z=.44+.26*Math.sin(k*5.17+j);
   const x=mix(a[0],b[0],t),y=mix(studyY-.02,mix(a[1],b[1],t),z),s=mix(mix(A[2],B[2],t),mix(a[2],b[2],t),z);
   shrub(x,y-.27,s,1.37+.29*Math.sin(x),0x47662e)
  }
 }
 // Frame the corner of the teaching block with the stone bed seen from the slope.
 // Use a continuous displaced boulder, then dress just the inscription face.
 const rock=new T.IcosahedronGeometry(1,13);
 let v=rock.attributes.position;
 for(let n=0;n<v.count;n++){
  let x=v.getX(n),y=v.getY(n),z=v.getZ(n);
  const q=1+.088*Math.cos(4.45*x+1.12*y)*Math.sin(3.32*z+2.8*y)+.037*Math.sin(12.7*x+3.9*y)*Math.cos(6.2*z-y)+.013*Math.sin(14.7*y+9.3*z-23.6*x);
  const X=x*q*(1.-.105*y)+.051*y, Y=(y*q+.073*x-.018*z)*.984;
  v.setXYZ(n,X,Y,Math.min(.845+Math.min(.03,.024*(X*X+Y*Y)),z*q*1.045));
 }
 rock.computeVertexNormals();
 const axis=rock.attributes.normal;
 for(let j=0;j<axis.count;j++){
  if(v.getZ(j)<.819){
   const t=V().fromBufferAttribute(axis,j).lerp(V().fromBufferAttribute(v,j).normalize(),.55).normalize();
   axis.setXYZ(j,t.x,t.y,t.z)
  }
 }
 // 把题字石和树池抬到支路与主路会合的坡口，背面保留教学楼的低位走道。
 const bed=boysRoad(3)+.285;
 solid(-38.17,(studyY+bed)*.5,208.965,6.26,bed-studyY,5.19,0xb89372,M.stone);
 box(-38.17,bed-.185,208.965,6.32,.381,5.25,0xc18e69,M.rough);
 box(-38.17,bed+.018,208.965,6.23,.043,5.14,0x536533,M.green);
 for(let i=1;i<13;i++)box(-41.324,bed-.182,206.36+i*.403,.022,.354,.018,0x88553c,M.detail);
 // 砾石的正面朝向来路。嵌字放在独立切面上，避免笔画陷进岩石。
 const a=-1.92;
 const xx=-38.92,zz=210.207;
 add(rock,xx,bed+.967,zz,1.747,1.462,1.534,0x776e63,M.stone,a);
 place(xx,zz,a,()=>{
  sign(0,bed+1.123,-1.33,1.038,1.2,'善',null,'#be4734',0,false,true)
 });
 tree(-37.65,209.56,7.49,0x4b612c,2,bed-.1);
 tree(-37.31,207.58,6.39,0x526f36,1,bed-.087);
 tree(-37.58,211.98,6.18,0x465828,1,bed-.08);
 for(let i=0;i<10;i++){
  shrub(-40.984,bed+.033,206.516+i*.516,.713,i%3===1?0x6b702e:0x485628);
  shrub(-40.552+i*.537,bed+.047,206.73,.818,0x425823)
 }
 for(let i=0;i<6;i++)shrub(-40.6+i*.899,bed+.019,211.186,.742,0x4d6327);
 // 贴在教学楼背面西端的短雨棚与门侧立牌。
 place(zhiDX,0,0,()=>{
 box(13.43,studyY+2.23,204.16,1.27,.081,4.53,0x456684,M.metal,0,0,.11);
 for(const z of [202.1,204.21,206.22])bar(13.92,studyY+1.61,z,12.87,studyY+2.132,z,.026,0x4e626b,M.metal);
 box(13.95,studyY+1.5,203.64,.132,.49,.83,0x7b786a,M.rough);
 });
 for(let i=1;i<3;i++){
  const p=j=>section(dormStreet,j,-4,.025),a=p(i),b=p(i+1);
  slopeFace(a,b,9);slopeFace(b,a,9);
  const A=section(dormStreet,i,-3.73,.035),B=section(dormStreet,i+1,-3.73,.035);
  pave([a,b,B,A],M.slate,0x8b857d,1.7,false);
  railFootprint(a,b,.115,b[1]+.42,12)
 }
 for(const u of [11,16,21,26,31,36]){
  const [x,z]=Dorm.at(u,0),h=dormLaneY(u);
  box(x,h+.032,z,.021,.011,7.98,0x746c62,M.rough,Dorm.a,0,dormPitch)
 }
  // Retaining bed at the football entrance. Dark old cypresses merge into a
 // looser canopy above the clipped roadside plants.
 for(let l of [flowerTop,flowerLower]){
  for(let i=0;i<l.length-1;i++){
   const a=l[i][0];
   if(l===flowerTop&&(a<86||a>134)||l===flowerLower&&(a<35||a>68))continue;
   for(let k of [-1,1]){
    if(l===flowerTop&&k>0&&a>116)continue;
    fill(l,i,k,4.99,7.66,.023);
    const [x,h,s]=section(l,i,7.19*k,-.129);
    if((i+(k>0?1:0))%4===0)tree(x,s,rand(9.27,13.13),pick([0x4c6336,0x476733,0x5c703c]),1,h);
    if(k>0&&i%3!==2){
     const [X,H,S]=section(l,i,5.27,.364);
     recordBloom33(X,H+.17,S+.30,.88,.52,15,i%3);
     for(let m=0;m<3;m++)hideBloom33(sphere,X+rand(-.5,.5),H+rand(.13,.46),S+rand(-.13,.34),.095,.094,.104,pick([0xab4466,0xbe6c84,0xe19baf]),M.detail)
    }
   }
  }
 }
 // Light fallen petals are attached to the pavement instead of animated sprites.
 const petal=new T.CircleGeometry(1,5);
 for(let j=0;j<353;j++){
  const x=88+rand(0,7)+rand(0,9),s=233.11+rand(-3.36,2.6),h=patchY(x,s);
  if(!h||s>235.71||s<229.6)continue;
  const r=rand(.009,.032);
  add(petal,x,h+.009,s,r*.68,r*.448,1,pick([0xb9a69b,0xd8c1b8,0xc2a993,0xdfd4c5]),M.detail,rand(-3.12,3.12),-PI/2,0)
 }
 for(let s of [173.52,179.35,185.16]){
  for(let j=0;j<4;j++){
   const x=-26.5+j*2.45;
   if(j===0&&s>180)continue;
   shrub(x,courtY,s,1.18,0x637635)
  }
 }
 seed=state
}

function eastJunction(){
 // 台阶以东没有第二段平行上坡车道。恢复绿地、临步道的树列与通往横路的开口。
 const saved=seed;seed=7830182;
 for(const [a,b] of [[157,168.4],[168.4,183.78],[183.78,191.04],[191.04,194.66]]){
  const path=a>=183.78,y=eastBank(a),Y=eastBank(b);
  for(const [l,r] of [[84,85.3],[85.3,99]]){
   const pts=[[l,y,a],[r,y,a],[r,Y,b],[l,Y,b]],walk=path||l===84;
   pave(pts,walk?M.paver:M.green,walk?0xb9b2a6:0x70824a,6,false);
   if(r===99)slopeFace(pts[1],pts[2],11);
   if(b===194.66)slopeFace(pts[2],pts[3],9);
   if(!walk&&r===99)bar(l,y+.069,a,l,Y+.069,b,.101,0xc5b5a1,M.rough)
  }
 }
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){
  const x=87.8+j*6.72+rand(-1,1),z=159.4+i*5.08+rand(-.8,.8);
  tree(x,z,rand(6.8,10.01),pick([0x4a7439,0x53703c,0x6f8439]),0,eastBank(z)-.052);
  for(let k=0;k<3;k++){
   const a=x+rand(-1,2.3),b=z+rand(-1.38,1.38);
   shrub(a,eastBank(b),b,rand(.81,1.47),0x557334)
  }
 }
 for(let j=0;j<21;j++){
  const s=157.81+j*1.246;
  shrub(86.02,eastBank(s)+.026,s,1.017,j%2?0x4b642e:0x607638)
 }
 for(let x of [86.5,91.6,96.7]){
  stoneBed(x,192.91,studyY,5.04,2.62,.205);
  if(x!==91.6)tree(x,193.42,7.92,0x455732,0,studyY+.27)
 }
 // 使下游其他路段的旧树位不受局部种植改动影响。
 seed=saved===3578877116?1901301470:saved
}
function junctionPlanting(){
 // The branch starts flush with the main carriageway. Retain its cut on the uphill side.
 for(let i=1;i<10;i++){
  let r=section(highStreet,i,3.35,.02),q=section(highStreet,i+1,3.35,.02);
  let a=section(highStreet,i,4.36,.005),b=section(highStreet,i+1,4.36,.005);
  if(i<4)pave([r,q,b,a],M.paver,0xada592);
  slopeFace(a,b,8);
  const u=section(highStreet,i,8.5,-1.77),v=section(highStreet,i+1,8.5,-1.77);
  pave([a,b,v,u],M.green,0x657240);
  if(i<2)slopeFace(a,u,6);
  slopeFace(u,v,6);
  if(i<8){
   const [x,h,s]=section(highStreet,i,4.95,-.336);
   shrub(x,h,s,1.18,i%2?0x586c2e:0x627837);
   if(i===3||i===6)juniper(x,h-.21,s,rand(6.7,9.5))
  }
 }
 for(let i=3;i<12;i++){
  const l=section(highStreet,i,-4.37,.04),r=section(highStreet,i+1,-4.37,.04);
  slopeFace(l,r,8);
  if(i%2===0){const [x,h,s]=l;trimHedge(x,h-.09,s,.72,.49,1.87)}
 }
 // Round the planted corner where the upper access road leaves the avenue.
 const bed=[[112.34,38.70,234.12],[113.37,38.98,234.32],[114.54,39.155,234.62],[116.18,39.54,234.97],[117.78,39.99,236.54],[118.96,40.45,238.19],[119.51,40.62,239.51]];
 for(let i=0;i<bed.length-1;i++){
  const u=bed[i],v=bed[i+1],a=[u[0]-.92,u[1]-.129,u[2]+1.42],b=[v[0]-.92,v[1]-.129,v[2]+1.42];
  pave([u,v,b,a],M.green,0x627632);slopeFace(u,v,3.2,0xb2a087,M.rough);
  bar(...u,...v,.086,0xc6b9a5,M.rough);
  if(i<4){
   const curb=pt=>[pt[0],pt[1]-.174,pt[2]-.69];
   pave([curb(u),curb(v),v,u],M.paver,0xae9c80,4,false);
   slopeFace(curb(u),curb(v),2,0x9f957d,M.rough)
  }
  for(let j of [0,.5]){
   shrub(mix(u[0],v[0],j)-.26,mix(u[1],v[1],j)-.114,mix(u[2],v[2],j)+.44,1.026,0x506529)
  }
 }
 // A small edging strip follows the break between the curved walk and upper garden.
 const edge=section(flowerTop,17,4.052,.096);
 bar(...edge,...bed[2],.085,0xc5b59d,M.rough);
 juniper(115.86,39.16,236.51,8.22);
 juniper(117.3,39.55,237.89,7.87);
 const nearTree=section(flowerTop,17,5.86,.056);
 juniper(...nearTree,9.09);

}

// 风情庭院。展板顺绿岛外缘排列，走道从两边接上宿舍坡和教学楼。
function westPlaques(){place(-48.6,0,0,()=>{
 const saved=seed;seed=74125;
 const dark=0x4b514a,stone=0xa89983;
 const island=[[-21.96,172.06],[-17.02,172.94],[-16.35,173.61],[-16.35,185.9],[-17.53,186.9],[-18.32,186.67],[-20.7,181.93],[-23.25,177.34],[-23.67,174.21],[-23.32,172.84]];
 const body=(x,s)=>[x,courtRise(s)+.213,s];
 for(let i=0;i<island.length;i++){
  const [x,s]=island[i],[u,v]=island[(i+1)%island.length],n=Math.ceil(Math.hypot(u-x,v-s)/.74);
  for(let j=0;j<n;j++){
   const p=t=>body(mix(x,u,t/n),mix(s,v,t/n)),a=p(j),b=p(j+1),mid=p(j+.5);
   slopeFace(a,b,.37,stone,M.rough);bar(...a,...b,.085,0xc2b198,M.rough);
   block(mid[0],mid[1]+.063,mid[2],.53,.54,.53);
   const r=body(-19.11,178.45),l=body(-19.11+.01,178.45);
   pave([a,b,r,l],M.green,0x728141,4,false);
   if(i!==0)shrub(mid[0],mid[1]-.02,mid[2],.85,0x435f2e)
  }
 }
 for(const [x,z,h] of [[-22.03,174.64,5.17],[-18.04,175.3,4.66],[-19.9,180.12,5.88],[-17.8,183.71,5.8]])tree(x,z,h,0x496034,1,courtRise(z)+.13);
 for(let i=0;i<4;i++)trimHedge(-20.65+i*.9,courtRise(173.96)+.13,173.96,.99,1.64,1.42,0x415c36);
 place(-19.54,172.18,.18,()=>{
  const y=courtRise(172.18);
  for(let j=-3;j<=3;j++){
   box(j*.722,y+1.05,0,.074,2.12,.118,dark,M.metal);
   if(j<3){
    const x=(j+.5)*.722;
    box(x,y+1.294,0,.716,1.125,.111,0x685c47,M.wood);
    box(x,y+1.316,-.064,.631,.993,.021,j%2?0xc8c8aa:0xd1bd98,M.wall);
    box(x,y+1.676,-.08,.609,.095,.02,j%2?0x557074:0x8a674f,M.detail);
    for(let q=0;q<7;q++)box(x,y+1.517-.073*q,-.078,rand(.384,.623),.018,.02,0x706754,M.detail)
   }
  }
  box(0,y+1.943,0,4.76,.13,.43,0x736047,M.wood,0,.12);
  box(0,y+.66,0,4.53,.076,.173,dark,M.metal);
  block(0,y+1,0,4.54,2.19,.2)
 });
 // 弧廊前的景石与冬青收住坡道右侧。
 const Y=studyY;
 for(let j=0;j<7;j++){
  const s=165.8+j*1.084,h=mix(courtY,studyY,sat((s-157)/15));
  solid(-7.28,h+.039,s,2.18,.406,1.105,0xb8aa8a,M.rough);
  box(-7.28,h+.246,s,2.065,.067,1.109,0x828c49,M.grass);
  trimHedge(-7.988,h+.264,s,.768,.55,1.15,0x657438);
  if(j!==4)shrub(-6.79,h+.248,s,1.085,0x50672f)
 }
 const rock=new T.DodecahedronGeometry(1,1);
 add(rock,-7.12,Y+.795,169.81,1.32,1.05,.835,0x999184,M.rough,.162,-.12,.067);
 // 景石后的冬青树冠以阔叶枝束交叠。原花池、石头和树干位置不动。
 {
  const x=-7.21,s=171.561,y=Y+.212,H=6.63;
  const leader=leader32(x,y,s,H,.19,.09,.024,5.6,1.063,1);
  block(x,y+1.5,s,.412,3,.412);
  const canopy=tree50('holly',x,y,s,H,0x466332);
  for(let i=0;i<74;i++){
   const f=(i+.5)/74,a=i*2.39996,b=(2*f-1),q=Math.sqrt(1-b*b);
   const r=q*(1.325+.119*Math.sin(a*5)),u=x+r*Math.cos(a),v=s+r*Math.sin(a);
   const z=y+4.656+b*2.577,scale=.92+q*.41,clr=pick([0x395831,0x37582e,0x55743c,0x4f733b,0x374d29]);
   if(i%4===1){
    const p=leader((z-y-1.42)/H);
    branch(p[0],p[1],-p[2],u,z,v,.044-.019*f);
    for(let l=0;l<4;l++)canopy.shoot([u,z,-v],-a+l*1.9,.89*b+.31*Math.sin(l),.75+.15*q,.79+.39*f)
   }
  }
  ao(x,y,s,5,5)
 }

 for(const [x,z,h] of [[-20.713,177.746,5.882],[-18.138,178.932,6.24],[-17.648,181.633,5.718]])tree(x,z,h,0x415c2d,1,courtRise(z)+.152);
 seed=saved
})}

// v20 · 校园近景
function lifeSchool20(){
 // 只在已经建成的橱窗、门框、地面和雨水沟上加细节，不参与地形和碰撞。
 let q=49651;
 const next=()=>((q=Math.imul(1664525,q)+1013904223>>>0)/4294967296);
 const one=a=>a[Math.floor(next()*a.length)];
 // 旧照中的橱窗是金属方管框和多行蓝色胶片格。格内采用自绘校园小景，不嵌入学生照片。
 const boards=objects.filter(o=>o.material.userData.label&&o.material.map?.image.width===1024&&o.material.map.image.height===350);
 const spots=[[-12.23,0,9.71],[-21,rise,45],[15,2*rise,90]];
 for(const o of boards){
  const b=o.geometry.boundingSphere.center;
  const k=spots.findIndex(([u,h,v])=>{const [x,s]=Gate.at(u,v-.135);return Math.abs(x-b.x)<.08&&Math.abs(s+b.z)<.08&&Math.abs(h+1.55-b.y)<.08});
  if(k<0)continue;
  const tex=o.material.map,g=tex.image.getContext('2d');
  const fill=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const dot=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill()};
  const blue=['#19618d','#457a7c','#38617b'][k],carmine=['#b02824','#284f60','#9a3824'][k];
  g.save();
  fill(0,0,1024,350,'#efe4cf');fill(2,2,1020,3,blue);fill(3,345,1018,2,blue);
  for(const x of [0,785])for(let i=0;i<5;i++){
   const h=24+15*next();
   g.beginPath();g.moveTo(x,345);g.quadraticCurveTo(x+45+i*30,328-h,x+175+i*28,345);g.fillStyle=i%2?'#80a19b':'#7aa6ad';g.fill();
  }
  fill(205,16,614,40,carmine);dot(206,36,20,carmine);dot(818,36,20,carmine);
  type(g,['创建文明校园　我们在行动','书香校园　传统文化','社团风采　艺术节'][k],512,36,27,'#ffefd3',song,600,.105);
  for(let j=0;j<4;j++){
   const n=[9,8,8,9][j],x0=30+(9-n)*53,y=68+j*60;
   for(let i=0;i<n;i++){
    const x=x0+i*107;fill(x,y,106,58,blue);
    for(let u=4;u<103;u+=7){fill(x+u,y+2,4,2,'#d3dbc9');fill(x+u,y+54,4,2,'#d3dbc9')}
    g.save();g.translate(x+5,y+6);g.beginPath();g.rect(0,0,96,46);g.clip();
    const dark=one(['#244353','#3b5f63','#214363','#655439']);
    fill(0,0,96,46,one(['#9abac8','#d1d6c8','#f6ebca','#769cae']));
    fill(0,34,96,12,one(['#9c786c','#b89566','#678d71','#496e64']));
    const off=-17+next()*36,h=next()*10+7;
    fill(off,h,76,33-h,one(['#d2ae91','#c4bbab','#edc4a5','#b69889']));
    for(let m=0;m<11;m++)for(let r=h+2;r<30;r+=5)fill(off+2+6.7*m,r,5,3,dark);
    for(let t=0;t<5;t++){
     const u=next()*96,a=24+next()*6;fill(u,a,1.2,13,'#4c4232');dot(u,a,4+next()*7,one(['#384e36','#547457','#355c48']));
    }
    if(j===3||next()<.26){
     fill(4,11,88,19,'#ecdbc0');fill(4,10,88,2,carmine);type(g,one(['至学楼','玉溪师院附中','图书馆','聂耳东路','书香校园']),49,21,10,carmine);
    }
    g.restore()
   }
  }
  type(g,'玉溪师院附中　宣',516,327,18,'#483b36');
  const glare=g.createLinearGradient(0,0,850,330);
  for(let [s,a] of [[0,.02],[.31,.12],[.34,.05],[.54,.025],[.7,.19],[.79,.04],[1,.12]])glare.addColorStop(s,'rgba(248,253,255,'+a+')');
  fill(0,0,1024,350,glare);g.restore();tex.needsUpdate=true;
 }
 // 同一张流挂贴花，按每处檐下的遮雨深度裁切。随机流独立于主场景。
 const drips=texture(512,256,(g,w,h)=>{
  const img=g.createImageData(w,h),a=img.data;
  let sm=Array.from({length:w},()=>next()),coarse=Array.from({length:18},()=>next());
  for(let x=0;x<w;x++){
   const p=x/32,i=p|0;
   const run=.09+.33*mix(coarse[i],coarse[i+1],p-i)+.19*(sm[x]+sm[(x+1)%w])+.37*next()**12;
   const bleed=.28+.53*next();
   for(let y=0;y<h;y++){
    let u=y/h,f=4*(x/w)*(1-x/w);
    const z=Math.exp(-u*5.8)+bleed*Math.max(0,1-u/run)**3;
    const o=4*(w*y+x);
    a[o]=52;a[o+1]=47;a[o+2]=36;
    a[o+3]=Math.round((28+36*next())*z*Math.min(1,f*9))
   }
  }
  g.putImageData(img,0,0)
 });
 const streak=setMat(basic({map:drips,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),{reach:38,nocast:true});
 function run(x,y,s,w,h,angle=0,foot=false){
  add(quad,x,foot?y+h*.5:y-h*.5,s,w,h,1,0xffffff,streak,angle,0,foot?PI:0)
 }
 // 低多边形叶片用中央主脉起伏，边缘翘起，贴地小阴影仅到近景。
 const dry=new T.BufferGeometry();
 dry.setAttribute('position',new T.Float32BufferAttribute([
   0,.024,-.54,-.177,.071,-.16,.167,.045,-.11,-.033,0,.006,-.149,.062,.218,.162,.095,.219,.045,.031,.466
 ],3));
 dry.setAttribute('uv',new T.Float32BufferAttribute([.5,1,0,.75,1,.75,.5,.5,0,.25,1,.25,.5,0],2));
 dry.setIndex([0,1,3,0,3,2,1,4,3,3,4,6,3,6,5,3,5,2]);dry.computeVertexNormals();
 const autumn=[0x958642,0x8d682e,0xa55826,0xab8939,0xc1a068,0x70682b,0x766636];
 function litter(x,h,s,n,w,d,size=1,colors=autumn){
  for(let i=0;i<n;i++){
   const u=x+(next()-.5)*w,v=s+(next()-.5)*d,r=(.056+next()*.102)*size,b=next()*TAU;
   add(dry,u,h+.004,v,r,r,r,one(colors),M.detail,b);
   plate(u,h+.002,v,r*.72,r*1.29,0xffffff,M.ao,b)
  }
 }
 Gate.build(()=>{
  // 门楣滴水之后的灰痕与贴地飞溅。
  for(const [x,s,w,h] of [[-4.84,-.543,1.18,5],[4.73,-.543,.968,4.1],[-7.21,-.318,3.69,4],[8.41,-.503,1.526,4.23]]){
   run(x,h,s,w,1.6+next()*.9);run(x,.018,s,w,.45+next()*.34,0,true);
   run(x,.018,-s+(x< -6?.26:0),w,.74,PI,true);
   litter(x,0,s-.274,5,w+.26,.395)
  }
  for(let i=0;i<4;i++)run(-4.16+i*2.786,6.546,-.709,2.788,.549+next()*.47);
  for(let x of [-4.047,-2.509,-.826,3.723,4.097]){
   for(let j of [-1,1]){
    const r=x+.085*j;
    box(r,.018,0,.023,.003,.117,0x776254,M.detail);
    tube(r,.02,-.051,.013,.007,0x443d37,M.detail,.012,6);
   }
  }
  // 沿用老橱窗柱位，补铝合金边条、拼角、锁芯与错落的横梁。
  for(const [x,y,s] of spots){
   const a=s-.177;
   for(const k of [-1,1]){
    box(x,y+1.55+.871*k,a,5.11,.087,.107,0xc8c5bd,M.metal);
    box(x+2.503*k,y+1.55,a,.086,1.682,.105,0xbebdb6,M.metal);
    box(x+2.503*k,y+.421,s,.18,.841,.177,0x938e83,M.metal);
    box(x+2.503*k,y+.061,s,.29,.122,.29,0x8c8377,M.rough);
    run(x+2.503*k,y+.011,s-.091,.175,.385,0,true);
    box(x+1.179*k,y+2.853+.093*k,s-.033,2.748,.106,.123,0xbcb9ae,M.metal);
    box(x+2.503*k,y+2.612+.0465*k,s-.033,.109,.535+.093*k,.123,0xbcb9ae,M.metal);
    for(const v of [.683,2.42])box(x+2.494*k,y+v,a-.057,.029,.028,.023,0x6a6254,M.detail);
    ao(x+2.47*k,y,s,.74,.71)
   }
   box(x+.036,y+.672,a-.051,.201,.079,.033,0x776c57,M.detail);
   box(x+.036,y+.672,a-.069,.024,.037,.012,0x403c31,M.detail)
  }
  // 原雨水篦子的固定件。保留原槽宽，横纹沿市政路面微坡旋转。
  for(const v of [-1,1])for(const x of [-11.7,-4.23,3.38,11.54]){
   if(v<0&&Math.abs(x)<10)continue;
   const z=v>0?14.43:roadAxis(x)+7.6*roadStretch(x);
   for(const k of [-1,1]){
    box(x+k*.568,.012,z,.043,.016,.413,0x625f55,M.detail);
    for(const u of [-1,1])tube(x+k*.568,.023,z+.172*u,.019,.008,0x908775,M.detail,.017,6)
   }
   litter(x+.411,0,z+.338,4,.524,.218)
  }
  // 平台两边既有沿缘沟槽上的短盖板与纵向排水缝。
  for(const x of [-5.89,5.884]){
   for(const v of [129.117,133.872]){
    box(x,hallY+.023,v,.118,.013,.823,0x55544c,M.detail);
    for(const k of [-1,1])box(x+k*.051,hallY+.03,v,.013,.01,.816,0x968e80,M.detail);
    for(let i=0;i<14;i++)box(x,hallY+.029,v-.388+i*.0595,.096,.008,.024,i%3?0x9c9689:0x8c8c85,M.detail)
   }
  }
  for(const [x,z] of [[-4.11,128.5],[-5.06,134.89],[7.64,128.46],[7.98,136.34]]){
   litter(x,hallY+.006,z,8,.95,.49)
  }
  for(const f of [westLower,westUpper]){
   for(const i of [2,7,10,12,16,18]){
    const a=f[4][i],d=f[4][i+1]-a;
    const h=treadLevel(f,a);
    litter(f[0]+.281,h,a+d*.62,2,.32,.059,.87);
    if(f===westUpper)litter(f[1]-.196,h,a+d*.667,2,.23,.068,.9)
   }
  }
 });
 // 至学楼檐口、展板、院内落叶和善字石台的细节与楼体共用坐标。
 place(zhiDX,0,0,()=>{
 const y=studyY;
 for(const k of [-1,1]){
  run(34+5.67*k,y+19.62,165.424,2.174,3.09);
  run(34+5.762*k,y+5.96,165.422,1.738,.675);
  const u=34+5.72*k;
  litter(u,y+.015,165.694,7,.89,.639);
  for(let j=0;j<3;j++){
   const x=34+k*(13.15+j*8.04);
   for(let d of [-1,1]){
    box(x,courtY+1.13+d*.612,159.671,4.707,.058,.105,0xb1ab9c,M.metal);
    box(x+d*2.321,courtY+1.13,159.671,.065,1.208,.103,0xb9b3a5,M.metal);
   }
   for(let i=-2;i<=2;i++){
    const X=x+.882*i;
    for(let n of [-1,1])box(X+n*.34,courtY+1.524,159.655,.019,.02,.014,0x7b7460,M.detail);
    for(let n=0;n<4;n++){
     const w=n===3?.49:.59+next()*.065;
     box(X-.324+w*.5,courtY+.751+n*.046,159.673,w,.012,.009,0x958e7d,M.detail)
    }
    box(X,courtY+1.179,159.67,.6,.34,.019,one([0x697e88,0xb28266,0x698181,0x417466,0xb69875]),M.detail);
    for(let m=-1;m<=1;m++)box(X+.153*m,courtY+1.184,159.656,.111,.232,.019,one([0xcac1a8,0xbfb692,0xc4ceca]),M.detail)
   }
  }
 }
 for(let j=0;j<4;j++)run(28.96+j*3.36,y+19.576,165.421,3.349,.964+next()*.44);
 // 水泥院道边缘与主树池。
 const deck=y+.017;
 for(let [x,z] of [[6.7,187.98],[8.24,188.143],[17.64,188.01],[19.27,187.514],[20.15,188.18],[23.38,186.631],[42.61,186.462],[55.238,188.509]]){
  litter(x,deck,z,9,.531,.205)
 }
 for(const x of [25.1,29.25,46.42,51.34]){
  // 保持后续落叶、花廊等细节的随机序列。
  for(let n=0;n<8;n++)next();
  litter(x,deck,197.51,5,2.563,.531)
 }
 flush();
 });
 Dorm.build(()=>{
  const h=dormLaneY(1.3);
  for(let i=-5;i<=5;i++){
   const z=i*.738;
   box(1.30,h+.049,z,.154,.008,.04,0x6b6155,M.detail,0,0,dormPitch);
   for(const k of [-1,1])tube(1.3+k*.055,h+.057+k*.006,z,.011,.006,0xa19b8b,M.detail,.01,6)
  }
 });
 // 木廊柱脚薄尘、曲背椅上的圆钉，落花分簇留在栏杆侧。
 bloomFrame.build(()=>{
  const h=bloomDeck,spacing=2.5985;
  for(let j=0;j<5;j++){
   const z=-3.355+j*spacing;
   for(const k of [-1,1]){
    ao(k*1.827,h-.011,z,.543,.499);
    for(let r of [-1,1]){
     run(k*1.827,h+.157,z-.086*r,.167,.263,r>0?0:PI,true);
     run(k*1.827-.086*r,h+.157,z,.167,.243,r>0?-PI/2:PI/2,true)
    }
   }
   if(j===1||j===4)continue;
   for(const t of [-1,0,1])for(let n=0;n<5;n++){
    tube(-1.646+.11*n,h+.476,z+spacing/2+t*(spacing-.26)*.427,.011,.006,0x845631,M.detail,.01,6)
   }
  }
  for(let [u,v] of [[1.612,-3.86],[1.46,-.667],[-1.122,2.474],[1.137,4.259],[-1.371,-1.046],[-.19,-5.638],[-1.07,6.689]]){
   litter(u,h,v,4,.59,.69,.85);
   litter(u,h,v,4,.613,.721,.52,[0x9a3c6b,0xbf587f,0xd57898])
  }
 });
 flush()
}

// v20 · 近景结束

// 侧门、两侧外廊和大阶中段共用同一个水平面。坡脚落在图书馆旁的低路面。
function hallPromenade(){
 const y=hallY,lo=2*rise,L=musicSteps[0],rail=0xa1aeaa,d=badminton;
 const point=(u,v,h=y)=>{const [x,s]=d.at(u,v);return [x,h,s]};
 const edge=(v,x=L)=>point((x-d.x+Math.sin(d.a)*v)/Math.cos(d.a),v);
 const p=(x,s)=>[x,y,s];
 function deck(q){pave(q,M.paver,0xdbd2c3,4.8,false);cachePatch(q,hallSideTiles)}
 function rim(a,b,bars=false){
  const [x,,s]=a,[X,,S]=b,len=Math.hypot(X-x,S-s),angle=Math.atan2(S-s,X-x);
  box((x+X)/2,y-.049,(s+S)/2,len+.032,.208,.211,0xd9cebc,M.rough,angle);
  railing(x,s,y,X,S,y,Math.ceil(len/1.56),rail,1.105,false);
  if(bars)for(let i=1;i<len/.18;i++)bar(mix(x,X,i*.18/len),y+.19,mix(s,S,i*.18/len),mix(x,X,i*.18/len),y+1.07,mix(s,S,i*.18/len),.014,rail,M.rail);
  railFootprint(a,b,.125,y+1.144,y-.223)
 }
 const A=point(-15.79,-10.88),B=point(13.55,-10.88),C=point(15.89,-10.88);
 const F=edge(-6.78),G=edge(5.28),H=point(13.504,5.28);
 const near=point(13.55,-6.78),left=point(-15.79,-7.794);
 deck([A,B,point(13.55,-7.794),left]);deck([B,C,F,near]);deck([point(13.501,-6.78),F,G,H]);
 const toe=v=>point(v,-13.82,lo-.055);
 const T=toe(-15.79),U=toe(15.89),V=[F[0],lo-.054,F[2]];
 function stone(a,b,c,e){
  const len=Math.hypot(b[0]-a[0],b[2]-a[2]),height=Math.hypot(a[1]-c[1],a[2]-c[2],a[0]-c[0]);
  const top=t=>[t[0],t[1]-.104,t[2]];
  sheet([c,e,top(b),top(a)],M.clinker,0xb5a088,[0,0,len/3.66,0,len/3.66,height/3.66,0,height/3.66]);railFootprint(c,e,.089,y-.077,lo-.126)
 }
 stone(A,C,T,U);stone(C,F,U,V);stone(left,A,[left[0],lo-.04,left[2]],T);
 slopeFace(G,H,3.858,0xa08d76,M.clinker);slopeFace(F,G,3.81,0x9d8970,M.clinker);
 railFootprint(G,H,.115,y-.09,lo-.166);
 rim(point(-15.65,-7.819),point(-15.65,-10.789));
 rim(point(-15.65,-10.789),point(15.846,-10.789),true);rim(point(15.846,-10.789),edge(-6.77,L-.15),true);
 rim(edge(-6.77,L-.15),p(L-.15,hallLanding[0]-.073));rim(edge(5.16,L-.154),point(13.612,5.16))
}

// 乒乓球馆短边与后方树池台基相错约 15 厘米。沿馆轴补上转角的竖向收口。
// 内端咬进馆基，外端止于原平台，保持音乐楼长阶侧巷的净宽与原有通行面。
function sealDorm34(){
 const low=2*rise-.026, hi=courtY-.006;
 const u=(-21.26-badminton.x+7.78*Math.sin(badminton.a))/Math.cos(badminton.a);
 badminton.build(()=>box((13.494+u)/2,(low+hi)/2,7.889,u-13.494,hi-low,.242,0x9c876f,M.stone));
}

// 善字石西南角的窄花池沿支路下探，末端超出主石座约半米。按原斜面收口到低位铺砖，保留原路面和地面采样。
function sealStudy34(){
 const [x,y,z]=section(dormStreet,1,-4,.025);
 const foot=t=>[mix(-41.14,x,t),mix(studyY+.018,y,mix(t,roadEase(t),.53))+.257,mix(199.7,z,t)];
 const a=foot(.5),b=foot(.7),outer=([u,h,s])=>[u+.55,h,s];
 slopeFace(a,outer(a),2.48,0xb89273,M.stone);
 slopeFace(outer(a),outer(b),2.48,0xb89273,M.stone)
}

// 紫花木廊台基下的六段绿篱。根颈在铺砖上方，窄石条和土层收在原有种植轮廓内。
function sealGate34(){
 const x=-23.452,y=plazaY,s0=54.82+4*1.52-.76,span=6*1.52,mid=s0+.5*span;
 const w=1.15,rim=.081;
 box(x,y+.038,mid,w-rim,.128,span-rim,0x65563c,M.rough);
 box(x,y+.102,mid,w-2*rim+.008,.026,span-2*rim+.008,0x51452f,M.rough);
 for(const d of [-1,1]){
  box(x,y+.064,mid+d*(span-rim)/2,w,.17,rim,0xb5a896,M.rough);
  for(let j=0;j<6;j++){
   const run=(span-2*rim)/6;
   box(x+d*(w-rim)/2,y+.064,s0+rim+(j+.5)*run,rim,.17,run-.005,j%3===1?0xb2a694:0xb8ad9c,M.rough)
  }
 }
 // 六处绿植在石坡斜面上生根。土层向外收薄到原砖面，宽度限制在原有枝叶下。
 for(let i=0;i<6;i++){
  const u=-11.46+i*4.695;
  function point(j,k){
   const d=(j-5)*.2,t=k/4,r=Math.max(.05,1-d*d);
   const [x,s]=badminton.at(u+d*.41,-13.59-t*(.251+.147*r+.014*Math.sin(i*2+j)));
   const h=2*rise+(1-t*t)*r*(.183+.014*Math.cos(i+j))-.013;
   return [x,h,s]
  }

  const g=new T.BufferGeometry(),verts=[],uv=[],index=[];
  for(let j=0;j<=10;j++)for(let k=0;k<=4;k++){
   const [x,y,s]=point(j,k),n=5*j+k;
   verts.push(x,y,-s);uv.push(x/.83,s/.83);
   if(j<10&&k<4)index.push(n,n+1,n+6,n,n+6,n+5)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(index);g.computeVertexNormals();
  add(g,0,0,0,1,1,1,0x594e35,M.rough)
 }
}

// 上操场入口及百花大道外缘。接缝按原坡道横断面落到山体，不改铺装、树位和行走高度。
function sealField34(){
 const bank=([x,y,s],[X,Y,S],color=0x96836c)=>{
  // 量取地表到路面的最大落差，让石基压入山体。两端使用同一条路缘线。
  const n=Math.max(2,Math.ceil(Math.hypot(x-X,s-S)/.5));
  let drop=0;
  for(let i=0;i<=n;i++){
   const t=i/n;
   drop=Math.max(drop,mix(y,Y,t)-earthHeight(mix(x,X,t),mix(s,S,t)))
  }
  slopeFace([x,y,s],[X,Y,S],drop+.72,color,M.clinker)
 };
 // 操场门两边的绿化带原本只画了顶面。临坡的三个面均按现有边界收口。
 for(const k of [-1,1]){
  const rim=[[-90,4,-.016],[-94,3.7,-.54],[-95,16,-.16],[-90,17,-.016]].map(([u,v,z])=>{
   const [x,s]=Field.at(u,k*v);return [x,pitchY+z,s]
  });
  for(let i=0;i<3;i++)bank(rim[i],rim[i+1],0x907e68)
 }
 // 后山支路口弧形树池的背面。上边沿与 junctionPlanting 中的种植面逐点对应。
 const lip=[[112.34,38.70,234.12],[113.37,38.98,234.32],[114.54,39.155,234.62],[116.18,39.54,234.97],[117.78,39.99,236.54],[118.96,40.45,238.19],[119.51,40.62,239.51]];
 const outer=lip.map(([x,y,s])=>[x-.92,y-.129,s+1.42]);
 for(let j=1;j<outer.length;j++)bank(outer[j-1],outer[j]);
 for(const j of [0,lip.length-1])bank(outer[j],lip[j]);
 // 器材室外弯的草坡在第十个断面收住，补上原坡顶和坡趾之间的端面。
 bank(section(highStreet,10,4.36,.005),section(highStreet,10,8.5,-1.77));
 // 后山弯道在球场后侧收掉人行道。封住其尽端的完整断面，并让内侧路基随弯道落地。
 for(let i=1;i<highStreet.length-1;i++){
  if(highStreet[i][1]<284)continue;
  const a=section(highStreet,i,-3.35,.025),b=section(highStreet,i+1,-3.35,.025);
  if(highStreet[i-1][1]<284){
   // 原人行道的单面封板只下翻 1.64 米。向内退两厘米，避免与原封板同面闪烁。
   const back=(w,h)=>{
    const end=section(highStreet,i,w,h),prev=section(highStreet,i-1,w,h);
    return end.map((v,k)=>mix(v,prev[k],.01))
   };
   bank(back(-3.35,.026),back(-4.35,.066))
  }
  bank(a,b)
 }
 // 只补留空的侧面。保留既有路沿、出入口和人行道。
 for(const l of [flowerLower,flowerTop]){
  const high=l===flowerTop;
  for(let i=0;i<l.length-1;i++){
   const x=l[i][0];
   if(!high&&x<34)continue;
   for(const k of [-1,1]){
    const pt=(j,w,h)=>section(l,j,k*w,h);
    const edge=x=>(high?x>=86&&x<135&&(k<0||x<113):x<70);
    const bed=x=>(high?x>=86&&x<=134&&(k<0||x<=116):x>=35&&x<=68);
    if(!edge(x))bank(pt(i,4,.025),pt(i+1,4,.025));
    if(!bed(x))continue;
    if(!edge(x))bank(pt(i,4.99,.023),pt(i+1,4.99,.023));
    if(i===0||!bed(l[i-1][0]))bank(pt(i,4.99,.023),pt(i,7.66,.023));
    if(i===l.length-2||!bed(l[i+1][0]))bank(pt(i+1,4.99,.023),pt(i+1,7.66,.023))
   }
  }
 }
}

// 校外路的草肩沿既有横断面落地。石基只补垂直切口，保留路肩顶面、路口开度、标线和碰撞。
function sealStreet34(){
 function face(a,b,tint=0x948269){
  // 沿实测的地形三角网向下取样，端点和中部都压入山体，避免跨凹地悬空。
  const n=Math.ceil(Math.hypot(b[0]-a[0],b[2]-a[2])/.4);
  let depth=.15;
  for(let j=0;j<=n;j++){
   const t=j/n;
   depth=Math.max(depth,mix(a[1],b[1],t)-earthHeight(mix(a[0],b[0],t),mix(a[2],b[2],t)))
  }
  slopeFace(a,b,depth+.5,tint,M.clinker)
 }
 for(const [a,b] of verge34)face(a,b);
 // 道路折向正东时，原两片草肩宽度和高度不同，要把台差的断面一起收住。
 const A=[-16,3.21,-12.2],C=[-16,4.29,-9.2],J=[-16,4.29,2.8-.02*15/1.1];
 const E=[-16,3.43,-9.2];
 face(A,E);
 sheet([E,J,C,E],M.clinker,0x948269,[0,0,2.93,.215,0,.215,0,0]);
 // 聂耳东路两套坐标在 72 米桩交接。校外弯段的坡脚比另一片草地高约一米。
 const curb=(u,d,h)=>{
  const [x,s]=Gate.at(u,roadAxis(u)+d*roadStretch(u));
  return [x,h,s]
 };
 const base=roadsideY(72),level=streetY(72);
 for(let k=0;k<9;k++)face(curb(72,-109+9*k,base),curb(72,-100+9*k,base));
 face(curb(72,-28,level-1.1),curb(72,-13,level));
 // 草坪远端也与现有地表相接，飞行回望时不会看见草皮底面。
 for(let u=-192;u<72;){
  const v=u+(u< -128?4:u< -10?1:2);
  const a=curb(u,-109,roadsideY(u)),b=curb(v,-109,roadsideY(v));
  if(Math.max(a[0],b[0])>=-245&&Math.max(a[2],b[2])>=-60)face(a,b);
  u=v
 }
 // 弯坡与校墙相接处露出不到两米宽的侧切面。
 face([-16,plazaY-.35,32.63],[-16,plazaY,34],0x987a60)
}

// 至学楼后阶的西平台补立面，宿舍路末端草坡的开放横断面沿原坡线封口。
function sealStudyEnds34(){
 const x=zhiDX+links.behind[0],h=studyY-.097;
 slopeFace([x,h,209.88],[x,h,213.88],studyY-courtY+.11,0xa79683,M.stone);
 const j=dormStreet.length-1,b=section(dormStreet,j,-9.1,.016);
 const a=[b[0],studyY-.02,Math.max(216.22,b[2]-(b[1]-studyY)*1.51)];
 slopeFace(a,b,9.2,0x967e64,M.clinker);
 slopeFace(section(dormStreet,j,-9.1,.043),section(dormStreet,j,-4.98,.043),9.2,0x967e64,M.clinker)
}

// 后山格梁顶边的窄压顶原先只有顶面和长边。沿球场本身的坐标系补齐两端。
function sealFieldEnds34(){
 for(const u of [-90,90]){
  const top=v=>{const [x,s]=Field.at(u,v);return [x,pitchY+10,s]};
  slopeFace(top(56),top(56.78),10,0x96836c,M.clinker)
 }
 // 百花大道弯角处接回花池前壁，人行道短边落在原路面的边界上。
 const inner=section(highStreet,1,3.35,.02),outer=section(highStreet,1,4.36,.005);
 const lip=[117.78,39.99,236.54],toe=[lip[0],lip[1]-.174,lip[2]-.69];
 slopeFace(inner,outer,3,0x96836c,M.clinker);
 // 接合支路花池压边和原铺砖的四个角点，避免转角留下可俯视的凹缝。
 pave([toe,inner,outer,lip],M.paver,0xae9c80,4,false);
 slopeFace(toe,inner,2,0x9f957d,M.clinker);
 slopeFace(lip,outer,2,0x96836c,M.clinker);
 // 两条曲线在此分别和原花池边、支路边相交。按低侧的高程封住下面的短缝。
 const a=section(flowerTop,19,4,.025),b=section(flowerTop,20,4,.025);
 const at=t=>a.map((v,k)=>mix(v,b[k],t));
 const left=at(.0040268),right=at(.90436);
 left[1]=mix(39.54-.174,toe[1],.414816);
 pave([left,right,inner,toe],M.paver,0xae9c80,4,false);
 // 支路外缘下翻至原沥青路面以下，覆盖两条路面交叠时的高差。
 for(const k of [-1,1]){
  const pt=j=>section(highStreet,j,k*3.35,.025);
  slopeFace(pt(0),pt(1),2,0x96836c,M.clinker)
 }
}

// 补面在原有光照贴合后统一提交，无额外的行走面、阻挡和导航点。
function sealBanks34(){
 sealDorm34();sealStudy34();sealGate34();sealField34();
 sealStudyEnds34();sealFieldEnds34();sealStreet34()
}

// 场内外共用一张透光菱形网。缩小时保留细铁丝在每个像素中的覆盖率。
function fieldScreen35(){
 const grid=texture(512,512,(g,w)=>{
  g.scale(2,2);
  for(let e of [-1,1]){
   for(const [ink,width,offset] of [['#455b56',2.67,0],['#85938a',.62,-.63]]){
    g.beginPath();
    for(let j=-256;j<=512;j+=32){
     g.moveTo(j+offset,0);g.lineTo(j+offset+256*e,256)
    }
    g.strokeStyle=ink;g.lineWidth=width;g.stroke()
   }
  }
 },true);
 grid.anisotropy=8;
 const m=new T.MeshLambertMaterial({map:grid,vertexColors:true,alphaTest:.018,
  side:T.DoubleSide,transparent:true,depthWrite:false});
 m.forceSinglePass=true;
 return setMat(m,{nocast:true,reach:410,fieldScreen:true})
}

// 保持小门处的管径与框架比例。只加长球场围网的绘制距离。
const fencePipe35=new T.CylinderGeometry(1,1,1,8),fenceBar35=rod.clone();
fencePipe35.userData.viewRange=fenceBar35.userData.viewRange=410;
function fenceUpright35(x,y,s,H,c){
 add(fencePipe35,x,y,s,.054,H,.054,c,M.rail)
}
function fenceRail35(x,y,s,X,Y,S,c){
 const d=V(X-x,Y-y,s-S);
 add(fenceBar35,(x+X)*.5,(y+Y)*.5,(s+S)*.5,.035,d.length(),.035,c,M.rail,
  new T.Quaternion().setFromUnitVectors(AXIS,d.normalize()))
}

// 南侧与两端沿用原有场边网。坡顶网落在原格梁压顶上，两端顺边梁回接。
let fieldWeave35;
function crestFence35(){
 Field.build(()=>{
  const xEnd=89.84,crest=55.73,h=pitchY+10.231,H=3.09,steel=0xa4aaa6;
  const mesh=(x,y,s,X,Y,S,h1=H,h2=H)=>{
   const span=Math.hypot(X-x,S-s);
   const P=[[x,y+.14,s],[X,Y+.14,S],[X,Y+h2,S],[x,y+h1,s]];
   const u0=x===X?s:x,u1=u0+span;
   // 纹理在端梁上保持竖直的菱形。把纵向起点设在同一标高，斜面上也不拉伸。
   sheet(P,fieldWeave35,0xe5e4de,P.flatMap(([a,b],i)=>[(i===0||i===3?u0:u1)*.66,(b-pitchY)*.66]));
   for(const r of [0,.55,1]){
    const up=t=>r===0?.13:r*t;
    fenceRail35(x,y+up(h1),s,X,Y+up(h2),S,steel)
   }
  };
  const post=(x,y,s)=>{
   fenceUpright35(x,y+H/2,s,H+.066,steel);
   tube(x,y+.112,s,.082,.355,0xbcbcb8,M.rough);
   tube(x,y+.022,s,.137,.054,0x89918e,M.metal);
   tube(x,y+H+.038,s,.058,.038,0xc1c7c2,M.rail,.042)
  };
  // 两道相邻的格梁之间排两跨，角柱共用。背后原有灯杆与行车路缘均不动。
  const at=i=>mix(-xEnd,xEnd,i/60);
  for(let i=0;i<=60;i++){
   post(at(i),h,crest);
   if(i<60&&i%4===0)mesh(at(i),h,crest,at(i+4),h,crest)
  }
  block(0,h+H/2,crest,2*xEnd+.1,H,.1);
  for(const k of [-1,1]){
   const x=k*xEnd;
   let s=k<0?47.83:47.92,y=pitchY,height=k<0?3.09:3.28;
   for(let j=1;j<=4;j++){
    // 斜边梁沿表面法线偏出 0.359 m，竖向高度按坡角换算。
    const S=mix(48,crest,j/4),Y=j===4?h:pitchY+(S-48)*1.25+.359*Math.hypot(8,10)/8;
    if(j<4)post(x,Y,S);
    mesh(x,y,s,x,Y,S,height,H);
    for(let r=0;r<4;r++){
     const b=mix(y,Y,r/4),t=mix(y+height,Y+H,(r+1)/4);
     block(x,(t+b)/2,mix(s,S,(r+.5)/4),.1,t-b,(S-s)/4+.003)
    }
    s=S;y=Y;height=H
   }
  }
 })
}

// 一食堂背面洗碗区。门占用一层后立面的中间一跨，外框收进原有窗间墙。
// 沿用整栋楼的碰撞，不改动原来参与静态采光的立面批次。
function buildDoor35(){
 Gate.build(()=>{
  const x=-70,y=rise,s=63.1,alu=0xd3d1c8,seal=0x323d3e;
  const piece=(u,v,z,w,h,d,col,m=M.metal)=>box(x+u,y+v,s+z,w,h,d,col,m);
  // 把旧窗台连同侧边封在门套内，门套和墙交接处没有开口。
  piece(0,1.53,.296,3.5,3.06,.028,seal);
  piece(0,3.034,.185,3.55,.092,.395,0xccbfa6,M.marble);
  piece(0,.025,.251,3.52,.056,.529,0xac9f89,M.rough);
  for(const side of [-1,1]){
   piece(side*1.7,1.524,.176,.13,2.93,.389,0xd5c7ab,M.marble);
   piece(side*1.6,1.521,.352,.084,2.933,.066,alu);
   piece(side*1.046,1.523,.349,.078,2.936,.064,alu);
  }
  piece(0,2.948,.341,3.14,.088,.064,alu);
  piece(0,2.364,.347,3.15,.096,.072,alu);
  // 上亮和两侧固定扇。留出深色压胶线，铝门扇与门框分层。
  for(const side of [-1,1]){
   const u=side*1.322;
   piece(u,1.211,.325,.456,2.185,.019,0x93aeb4,M.glass);
   piece(u,.093,.349,.488,.074,.064,alu);
   piece(u,2.635,.324,.452,.481,.019,0xa6bdc7,M.glass);
   piece(side*.51,2.635,.324,.949,.481,.019,0xadbfc2,M.glass);
   const a=side*.501;
   piece(a,1.271,.332,.825,1.871,.024,0x8fa8b2,M.glass);
   piece(a,1.103,.348,.832,.064,.006,0xb6c3bf);
   piece(a,.207,.344,.863,.278,.039,0xa1a6a3);
   for(const t of [.099,.338,2.26])piece(a,t,.365,.973,.079,.057,alu);
   for(const dx of [.047,.954])piece(side*dx,1.18,.366,.079,2.247,.063,alu);
   // 双侧不锈钢拉手，铰链和门轴。
   const U=x+side*.158;
   for(const t of [.862,1.383]){
    bar(U,y+t,s+.342,U,y+t,s+.363,.032,0x8b928f);
    bar(U,y+t,s+.361,U,y+t,s+.449,.013,alu);
   }
   tube(U,y+1.122,s+.446,.017,.663,0xfffcec,M.metal,.017,12);
   for(const t of [.33,1.97])tube(x+.996*side,y+t,s+.397,.016,.113,0x8e8a82);
  }
  piece(0,2.633,.349,.058,.531,.064,alu);
 });
}


// 食堂后院洗碗槽。中心落在铺砖面，开口朝局部 -s，每组槽共用供水干管。
function buildTrough35(x,y,s,len,angle){
 place(x,s,angle,()=>{
  const L=len*.5,units=Math.max(1,Math.round(len/2.54)),pitch=len/units;
  const n=Math.max(1,Math.round(pitch/.822));
  // 独立的拉丝纹理和局部色差。闭合的槽身截面从折边到内壁、槽底和挡水板连续展开。
  const grain=texture(512,256,(g,w,h)=>{
   let k=1067;const noise=()=>((k=(Math.imul(k,1664525)+1013904223)>>>0)/4294967296);
   g.fillStyle='#f6f8fa';g.fillRect(0,0,w,h);
   for(let i=0;i<2100;i++){
    const a=w*noise(),b=h*noise(),d=11+noise()*154;
    g.fillStyle=i%4?'rgba(102,108,123,.045)':'rgba(255,255,255,.19)';
    g.fillRect(a,b,d,.41+noise()*.55);
    if(a+d>w)g.fillRect(a-w,b,d,.57)
   }
  },true);
  const sheetMetal=setMat(std({map:grain,metalness:.62,roughness:.273}),{reach:122});
  const chrome=setMat(std({metalness:.78,roughness:.178}),{reach:78});
  const bright=0xd5dfea,alloy=0xd8e1e9,dull=0xacb5bb,dark=0x414f5c;
  const profile=[
   [-.350,.542,.48],[-.356,.551,.55],[-.356,.579,.79],[-.356,.754,1.02],
   [-.356,.826,.91],[-.356,.843,.87],[-.352,.85,1.17],[-.344,.853,1.14],
   [-.304,.853,1.07],[-.296,.851,1.06],[-.291,.846,.90],[-.289,.839,.76],
   [-.289,.807,1.04],[-.284,.659,.70],[-.281,.635,.62],[-.276,.623,.71],
   [-.265,.611,.75],[-.251,.604,.89],[-.231,.602,.85],[-.16,.602,.90],
   [-.023,.602,1.03],[.093,.602,.98],[.175,.602,.75],[.20,.605,.73],
   [.215,.614,.76],[.224,.629,.81],[.228,.646,.83],[.231,.801,1.04],
   [.232,.839,.76],[.234,.846,.89],[.24,.851,1.06],[.25,.853,1.05],
   [.321,.853,.99],[.326,.857,.94],[.329,.864,.78],[.329,.997,1.04],
   [.333,1.004,1.14],[.34,1.006,1.05],[.35,1.006,.95],[.356,1.001,.89],
   [.356,.557,.78],[.35,.542,.61],[-.350,.542,.48]
  ];
  function body(){
   const p=[],uv=[],index=[],tint=[];let u=0;
   profile.forEach(([z,h,k],i)=>{
    const b=2*i;
    if(i)u+=Math.hypot(z-profile[i-1][0],h-profile[i-1][1]);
    for(const side of [-1,1]){
     p.push((pitch-.002)*.5*side,h,-z);uv.push(side*pitch*.56,u*1.39);tint.push(k)
    }
    if(i)index.push(b-2,b-1,b,b-1,b+1,b)
   });
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(index);
   g.computeVertexNormals();g.patina=tint;return g
  }
  const skin=body();
  // 鹅颈弯管沿真实曲线扫掠，一次生成，逐个复用。
  const bend=new T.CurvePath();
  bend.add(new T.LineCurve3(V(0,.967,-.281),V(0,1.132,-.281)));
  bend.add(new T.CubicBezierCurve3(V(0,1.132,-.281),V(0,1.325,-.281),V(0,1.325,-.021),V(0,1.132,-.021)));
  bend.add(new T.LineCurve3(V(0,1.132,-.021),V(0,1.089,-.021)));
  const neck=new T.TubeGeometry(bend,17,.0138,8,false);
  const ferrule=(u,h,z,r,H,c=alloy)=>tube(u,y+h,z,r,H,c,chrome,r,10);
  function tap(u,i){
   add(neck,u,y,0,1,1,1,0xc1cbd2,chrome);
   for(const [h,r,b,c] of [[.86,.044,.014,dull],[.904,.032,.084,alloy],[.949,.034,.012,dark],[.973,.031,.036,bright],[.996,.023,.018,dull]])
    ferrule(u,h,.281,r,b,c);
   ferrule(u,1.091,.021,.021,.038,alloy);
   ferrule(u,1.071,.021,.019,.006,dark);
   // 侧阀、拨杆和蓝色冷水记号。
   bar(u,y+.922,.281,u+.056,y+.922,.281,.0205,dull,chrome);
   const v=.145+.018*Math.sin(i*3.32);
   box(u+.054,y+.926,(v+.281)/2,.02,.017,.31-v,bright,chrome);
   box(u+.054,y+.935,v+.008,.017,.003,.023,0x256a96,chrome)
  }
  function drain(u){
   const z=-.02;
   tube(u,y+.603,z,.064,.005,alloy,chrome,.068,20);
   tube(u,y+.606,z,.053,.003,dark,chrome,.053,20);
   tube(u,y+.608,z,.036,.004,0x727c80,chrome,.022,16);
   for(let j=0;j<13;j++){
    const a=TAU*j/13;
    box(u+Math.cos(a)*.038,y+.609,z+Math.sin(a)*.038,.032,.003,.0074,alloy,chrome,a)
   }
   ferrule(u,.611,z,.018,.007,alloy);
   ferrule(u,.29,z,.039,.55,0x91999c);
   ferrule(u,.465,z,.051,.127,dull);
   ferrule(u,.022,z,.064,.044,dark)
  }
  const beam=(z,h,r,c)=>bar(-L,y+h,z,L,y+h,z,r,c,chrome);
  beam(.295,.487,.026,dull);beam(-.221,.271,.015,dull);beam(.225,.271,.015,dull);
  for(let i=0;i<=units;i++){
   const edge=-L+i*pitch,end=!i||i===units;
   const a=edge+(!i?.049:i===units?-.049:0);
   for(let z of [-.221,.225]){
    ferrule(a,.283,z,.022,.544,dull);
    ferrule(a,.036,z,.026,.061,dull);ferrule(a,.006,z,.031,.023,dark);
    ao(a,y,z,.47,.47)
   }
   bar(a,y+.271,-.226,a,y+.271,.23,.016,dull,chrome);
   box(a,y+.533,0,.047,.033,.59,dull,chrome);
   const d=edge+(!i?.011:i===units?-.011:0);
   box(d,y+.6965,-.023,.019,.306,.589,0xd5dfe7,sheetMetal);
   box(d,y+.852,-.026,end?.045:.057,.011,.568,alloy,sheetMetal);
   if(end)box(d,y+.692,0,.022,.30,.702,alloy,sheetMetal);
   if(i===units)break;
   const mid=edge+.5*pitch;
   add(skin,mid,y,0,1,1,1,bright,sheetMetal);
   drain(mid);
   for(let j=0;j<n;j++)tap(edge+(j+.5)*pitch/n,i*n+j)
  }
  block(0,y+.505,0,len,1.01,.712)
 })
}


// 局部坐标按食堂门前实拍估放。两个餐区共用桌椅色板，白桌保留蓝色椅壳。
const diningPalette37=[
  [0x9d462b,0xe94c23], [0x96cedc,0x83c7dd], [0xa65332,0xca5b39],
  [0x49bfad,0x4dbda9], [0xc74021,0xdf4321], [0xbc8b35,0xd8a73b]
 ];

// 回族食堂门前。桌组靠边，门口的横向通道和直通大台阶的中部留空。
function smallTables37(y){
 const emit=tableKit36();
 const [orange,,clay,mint,red,gold]=diningPalette37;
 const white=undefined;
 // 由远到近，最后一排沿平台前沿转向。
 const groups=[
  [-97.19,98.54,white, .016],[-97.16,96.12,white,-.029],
  [-84.11,98.34,white,-.021],[-84.26,96.02,gold,.035],
  [-84.17,93.76,red,-.058],[-84.39,91.33,orange,.047],[-84.43,89.20,gold,1.60],
  [-88.42,95.57,gold,.066],[-88.16,93.23,orange,-.052],
  [-88.32,90.90,clay,.015],[-90.53,90.99,mint,-.084],
  [-97.21,85.96,white,1.58],[-95.02,86.05,red,1.63],
  [-92.14,85.79,mint,1.52],[-90.00,85.98,clay,1.59],
  [-87.86,85.91,red,1.54]
 ];
 groups.forEach(([u,v,finish,angle],i)=>emit(u,y,v,i,0,finish,angle))
}

// 二号食堂门前。贴窗一排两段，护栏一侧错开布置，保留中间的门前纵向通道。
function diningTables36(y){
 const palette=diningPalette37;
 const emit=tableKit36();
 const front=[[-81.65,0],[-79.81,1],[-77.66,2],[-75.30,3],[-73.40,4],[-71.47,5],
              [-62.42,5],[-59.74,2],[-57.13,0]];
 for(const [u,k] of front)emit(u,y,88.27,0,0,palette[k]);
 const rail=[
   [-83.12,77.94,4,.07],[-81.08,78.12,3,-.05],[-78.74,77.87,2,.05],
   [-76.49,79.45,0,1.52],[-74.43,77.94,5,-.08],[-72.54,79.32,2,1.65],[-70.61,77.97,5,.04],
   [-63.41,78.02,4,.05],[-61.36,77.94,0,-.04],[-59.40,79.37,0,1.54],[-57.44,77.99,3,.03]
 ];
 for(const [u,v,k,rot] of rail)emit(u,y,v,0,0,palette[k],rot)
}

// 两处餐区复用同一套模型与材质。旋转仅影响摆放，桌脚、座位、接触阴影一同转向。
const tableKits36=new WeakMap();
function tableKit36(){
 if(tableKits36.has(M.paver))return tableKits36.get(M.paver);
  const enamel=setMat(std({roughness:.302,metalness:.035}),{reach:145}),
   laminate=setMat(std({roughness:.338,metalness:.022}),{reach:145}),
   frame=setMat(std({roughness:.494,metalness:.42}),{reach:145});
  // 一次制模，所有餐桌共用弧形座壳和圆角桌板，在校园静态批次内合并。
  function geo(p,i,k){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));
   g.setAttribute('uv',new T.BufferAttribute(new Float32Array(k.length*2),2));
   g.setIndex(i);g.computeVertexNormals();g.patina=k;
   return g
  }
  function chair(terrace=false){
   // 深度、标高、半宽、座面横向包裹量、靠背内收量、局部暗度。
   let sections=[
    [.367,.421,.164,.007,0,.71],[.363,.433,.190,.010,0,.87],
    [.370,.449,.204,.012,0,.98],[.393,.457,.213,.012,0,1],
    [.459,.454,.215,.016,0,.98],[.566,.443,.212,.020,0,.85],
    [.633,.441,.210,.020,.002,.85],[.683,.447,.207,.018,.007,.90],
    [.718,.463,.202,.014,.014,.83],[.744,.491,.200,.008,.023,.85],
    [.758,.529,.194,.003,.027,.92],[.765,.585,.190,0,.032,.97],
    [.767,.635,.194,0,.035,.99],[.778,.704,.205,0,.037,1],
    [.793,.770,.208,0,.038,1],[.800,.799,.201,0,.038,1],
    [.806,.816,.184,0,.037,1.02],[.813,.824,.158,0,.033,1.08],
    [.816,.827,.144,0,.032,1.09]
   ];
   if(terrace)sections=[0,2,3,5,7,8,9,10,11,14,16,18].map(j=>sections[j]);
   const p=[],i=[],k=[],w=terrace?[-1,-.89,-.53,0,.53,.89,1]:[-1,-.966,-.88,-.64,-.32,0,.32,.64,.88,.966,1],m=w.length,N=m*sections.length;
   for(const back of [0,1]){
    sections.forEach(([d,h,r,c,t,a],j)=>{
     const tilt=Math.min(1,Math.max(0,terrace?(j-4)/4:(j-7)/4));
     w.forEach((q,b)=>{
      const lip=Math.abs(q)===1?.004:0;
      const offset=back?.016-lip:lip;
      const u=p.length/3;
      p.push(q*r,h+c*q*q-offset*(1-tilt),-(d-t*q*q+offset*tilt));
      k.push((back?.75+.19*tilt:a)*(lip?1.3:1));
      if(b&&j){
       if(back)i.push(u-m-1,u-1,u-m,u-m,u-1,u);
       else i.push(u-m-1,u-m,u-1,u-m,u,u-1)
      }
     })
    })
   }
   function edge(a,b){i.push(a,b,a+N,b,b+N,a+N)}
   for(let j=0;j<N-m;j+=m){edge(j,j+m);edge(j+2*m-1,j+m-1)}
   for(let j=0;j<m-1;j++){edge(j+1,j);edge(j+N-m,j+1+N-m)}
   return geo(p,i,k)
  }
  function slab(){
   const p=[],i=[],k=[],m=20;
   for(const [h,r,f] of [[.725,.024,.66],[.725,.030,.73],[.729,.035,.92],[.756,.035,.97],[.760,.032,1.04],[.761,.026,1]]){
    const base=k.length;
    for(let j=0;j<m;j++){
     const q=Math.floor(j/5),a=(q+j%5/4)*Math.PI*.5;
     p.push((q===0||q===3?.59:-.59)+r*Math.cos(a),h,-((q<2?.302:-.302)+r*Math.sin(a)));
     k.push(f);
     const a0=base+j,b0=base+(j+1)%m;
     if(base)i.push(a0-m,b0-m,a0,b0-m,b0,a0)
    }
   }
   for(let j=1,q=k.length-m;j<m-1;j++)i.push(0,j+1,j,q,q+j,q+j+1);
   return geo(p,i,k)
  }
  const seat=chair(),sideSeat=chair(true),top=slab(),steel=0x262d31;
  function emit(u,y,v,a,b,colour,angle=0){
   const c=Math.cos(angle),r=Math.sin(angle);
   const X=(x,s)=>c*x-r*s,S=(x,s)=>r*x+c*s;
   function strut(x,h,s,w,H,d,tint=steel){box(u+X(x,s),y+h,v+S(x,s),w,H,d,tint,frame,angle)}
   add(top,u,y,v,1,1,1,colour?colour[0]:0xf6f6f0,laminate,angle);
   if(colour)box(u,y+.762,v,.087,.003,.087,0xe4dfd3,M.detail,angle);
   strut(0,.688,0,.987,.052,.063);
   strut(0,.317,0,.971,.043,.041);
   ao(u,y,v,2.2,2.48);
   for(const side of [-1,1]){
    const l=.438*side;
    strut(l,.034,0,.058,.051,1.228);
    strut(l,.379,0,.061,.641,.069);
    strut(l,.704,0,.070,.042,.526);
    strut(l,.350,0,.051,.054,1.109);
    strut(0,.377,.557*side,.971,.046,.053);
    for(const dir of [-1,1]){
     strut(l,.032,dir*.609,.074,.064,.096,0x191d23);
     ao(u+X(l,dir*.609),y,v+S(l,dir*.609),.38,.34);
     strut(.30*dir,.415,side*.556,.213,.035,.210,0x262c33);
     const tone=colour?colour[1]:[0x247fa8,0x247799,0x207fa1,0x257599][(a*7+b*3+(dir===1?1:0)+(side===1?2:0))%4];
     add(colour?sideSeat:seat,u+X(.30*dir,0),y,v+S(.30*dir,0),1,1,1,tone,enamel,angle+(side>0?0:Math.PI))
    }
   }
   const ca=Math.abs(c),sa=Math.abs(r);
   block(u,y+.414,v,1.25*ca+1.65*sa,.828,1.65*ca+1.25*sa)
  }
  tableKits36.set(M.paver,emit);
  return emit
}

// 二食堂侧面台地上的小食堂，单层、沿山布置。餐桌与楼梯口之间留出整条横向通道。
function buildSmallHall35(){
 const y=2*rise;
 Gate.build(()=>{
  place(-105.28,94.88,PI/2,()=>{
   const w=17.9,d=6.96,F=-d*.5,ice=0xd7d8cc,grey=0x758085,green=0x315854,
    B=(x,h,s,l,a,b,c,m=M.wall)=>box(x,y+h,s,l,a,b,c,m);
   solid(0,y+1.81,0,w,3.64,d,0xf5e4c5,M.wall);
   B(0,.244,0,w+.1,.49,d+.11,0x948f86,M.stone);
   B(0,.519,0,w+.125,.07,d+.13,0xc9c0a9,M.cornice);
   B(0,3.19,0,w+.126,.155,d+.095,0xb99272);
   B(0,3.574,0,w+.38,.205,d+.495,0xf0ebdc,M.cornice);
   B(0,3.716,0,w+.51,.103,d+.56,green,M.metal);
   for(let k of [-1,1]){
    B(0,3.911,k*1.866,w+.46,.117,3.783,0x98a5a3,M.metal);
    for(let j=0;j<=34;j++)B(-9.03+j*18.06/34,3.98,k*1.866,.038,.045,3.76,0xbac2be,M.metal);
    B(0,3.839,k*3.748,w+.48,.226,.088,0x879391,M.metal);
    B(k*9.123,3.93,0,.128,.332,7.67,0xdfdac9,M.cornice);
    for(let i=-1;i<2;i++){
     const z=i*2.12;
     B(k*8.984,1.909,z,.086,1.674,1.687,0x6c838a,M.glass);
     for(let c of [-1,0,1])B(k*9.032,1.91,z+c*.835,.063,1.74,.06,ice,M.metal);
     for(let t of [1.091,2.335,2.745])B(k*9.034,t,z,.076,.061,1.746,ice,M.metal);
     B(k*9.035,1.036,z,.177,.088,1.86,0xc3b59e,M.cornice)
    }
   }
   B(0,3.955,0,w+.46,.117,.185,0x899793,M.metal);
   // 窗台内缩，台沿包不锈钢，出挑檐下方保留阴影。
   for(let i=-2;i<=2;i++){
    let x=i*3.49,l=i===-2?.055:.904,H=(2.745-l)/2;
    B(x,l+H,F-.04,3.09,2*H,.11,0x526970,M.glass);
    for(let t of [l,2.224,2.745])B(x,t,F-.123,3.132,.065,.075,ice,M.metal);
    for(let k of [-1.533,-.76,0,.76,1.533])B(x+k,l+H,F-.117,.056,2*H,.082,0xc6c9c1,M.metal);
    if(i===-2){
     for(let k of [-1,1])tube(x+k*.109,y+1.155,F-.25,.022,.562,0xcaced0,M.rail)
    }else{
     B(x,.858,F-.246,3.24,.115,.5,0x899390,M.metal);
     B(x,.926,F-.247,3.264,.031,.518,0xd1d6d1,M.rail);
     for(let k of [-1,1])bar(x+k*1.129,y+.57,F-.089,x+k*1.129,y+.81,F-.407,.022,grey,M.metal)
    }
   }
   B(0,2.951,F-.626,w+.225,.14,1.367,0xd8d7c8,M.cornice);
   B(0,3.074,F-1.244,w+.241,.142,.16,green,M.metal);
   for(let i=-5;i<=5;i++)bar(i*1.71,y+3.5,F-.035,i*1.71,y+3.05,F-1.18,.019,grey,M.metal);
   B(.03,3.438,F-1.255,4.615,.855,.17,green,M.metal);
   sign(.03,y+3.44,F-1.346,4.45,.745,'回 族 食 堂','#215749','#fff7da',0,true);
   for(let k of [-1,1]){
    tube(k*8.856,y+1.805,F-.103,.058,3.58,0xc3b6a4,M.rough);
    for(let h of [.51,2.84])tube(k*8.856,y+h,F-.103,.067,.044,grey,M.metal)
   }
   for(let i=-4;i<=4;i++)ao(2*i,y,F,3.64,1.71)
  });
  smallTables37(y)
 })
}


// 至学楼东翼。二层连桥与原有外廊相通，楼下留出步道和东门。
function buildGallery35(){
 const y=studyY,h=levelH,Y=y+h,ceiling=Y+2.62;
 const cream=H38.band,blush=H38.trim,pale=0xf0dcb8,trim=H38.trim,steel=H38.rail;
 const mid=(a,b)=>(a+b)*.5;
 const A=195.02,B=197.35,I=68.016+zhiDX+zhiExtension,L=I-4.0315,R=I+4.0315;
 function wall(a,b,H,K){
  solid(I,mid(H,K),mid(a,b),8.063,K-H,b-a,cream,M.wall)
 }
 wall(189.26,A,y,ceiling);wall(B,210.881,y,ceiling);wall(A,B,y,Y);
 floor(I,mid(A,B),8.103,B-A,Y+.013);
 box(I,Y+.003,mid(A,B),8.071,.02,B-A,0xc3b8a8,M.paver);
 for(const t of [-1,1]){
  const v=t===1?B:A;
  box(I,Y+.274,v-t*.013,8.073,.55,.035,0xb0a995,M.rough);
  box(I,Y+.574,v-t*.02,8.073,.05,.054,0xc7b9ac,M.marble);
  for(const X of [L-.04,R+.066]){
   box(X,Y+1.327,v,.217,2.654,.146,0xad9a88,M.marble);
   box(X,Y+2.626,mid(A,B),.216,.094,B-A+.21,0xd8c8b2,M.marble)
  }
 }
 for(const X of [L+1.186,I,R-1.186]){
  box(X,ceiling-.046,mid(A,B),.245,.096,1.096,0xf2f2df,M.lit);
  box(X,ceiling-.061,mid(A,B),.175,.072,.938,0xf2f2df,M.lightbox)
 }
 for(let s of [A+.176,B-.176])box(I,Y+.014,s,8.08,.009,.053,0x7b7065,M.slate);
 // 原先一楼窗格内侧保留，外边增设栏栅。二层侧面开口正对桥头。
 const low=194.05,x=49.9,r=3.35,start=207.39,X=x-r;
 const doorL=202.85,doorR=205.177,roof=y+3*h;
 const arcPoint=a=>[X+r*Math.cos(a),start+r*Math.sin(a)];
 // 以切线分段保证各层弧线同心，薄板收边留出轻微压叠。
 const rim=[];
 const part=(a,b,gate=false)=>rim.push({a,b,gate});
 part([R,low],[x,low]);
 const bays=[low,198.48,doorL,doorR,start];
 for(let j=1;j<bays.length;j++)part([x,bays[j-1]],[x,bays[j]],j===3);
 for(let k=0;k<24;k++)part(arcPoint(PI*k/48),arcPoint(PI*(k+1)/48));
 for(let j=1;j<=3;j++){
  const H=y+h*j;
  const length=start-low, edge=R-.026;
  box(mid(x,edge),H-.114,mid(low,start),x-edge,.228,length+.008,0xddd1ba,M.paver);
  const g=new T.CylinderGeometry(r,r,.228,24,1,false,PI/2,PI/2);
  add(g,X,H-.114,start,1,1,1,0xddd1ba,M.paver);
  box(mid(X,edge),H-.116,start+.5*r,X-edge,.219,r,0xddd1ba,M.paver);
  box(mid(x,edge),H-.237,mid(low,start),x-edge,.025,length+.008,0xf8f0dc,M.wall);
  add(g,X,H-.237,start,1,.107,1,0xf8f0dc,M.wall);
  {
   floor(mid(x,edge),mid(low,start),x-edge,length+.014,H+.004);
   block(mid(x,edge),H-.12,mid(low,start),x-edge,.224,length);
   for(let k=0;k<24;k++){
    const [u,v]=arcPoint(k*PI/48),[U,V]=arcPoint((k+1)*PI/48);
    floor(mid(u,edge),mid(v,V),u-edge,V-v+.007,H+.004);
    block(mid(u,edge),H-.12,mid(v,V),u-edge,.224,V-v+.007)
   }
  }
  for(let z of [195.25,199.74,204.4,208.41]){
   const q=z>start?47.855:48.17;
   box(q,H-.261,z,.205,.069,1.194,0x9f9f91,M.metal);
   box(q,H-.299,z,.166,.03,1.1,0xf1edd6,M.lit)
  }
 }
 for(const {a:[u,v],b:[U,V],gate} of rim){
  const ang=Math.atan2(V-v,U-u),span=Math.hypot(U-u,V-v),cx=mid(u,U),cs=mid(v,V);
  const line=(H,bottom,top,width,c,mat=M.wall)=>box(cx,H+mid(bottom,top),cs,span+.018,top-bottom,width,c,mat,ang);
  const picket=(H,first,last,n,radius,c)=>{
   for(let i=0;i<n;i++){
    const f=i/n;
    tube(mix(u,U,f),H+mid(first,last),mix(v,V,f),radius,last-first,c,M.metal,radius,6)
   }
  };
  for(let j=0;j<=3;j++){
   const H=y+j*h;
   if(j){
    line(H,-.437,-.277,.285,0xc79883,M.wall);
    line(H,-.296,-.012,.307,blush);
   }
   if(j===3){
    line(H,-.029,.164,.3,blush);
    for(let k of [.392,.646])line(H,k,k+.038,.046,steel,M.metal);
    picket(H,.139,.678,Math.max(1,Math.round(span/1.46)),.023,steel);
    continue
   }
   if(gate&&j===1)continue;
   if(gate&&!j){
    // 一层为关闭的双扇铁栅门，紧靠连桥支点下方。
    line(H,.008,.089,.226,pale,M.marble);
    for(const q of [.116,1.081,1.283,2.661,3.341])line(H,q,q+.057,.066,steel,M.metal);
    for(let i=0;i<=24;i++){
     const v=mix(doorL,doorR,i/24),w=i%6?.022:.048;
     box(x,H+1.77,v,.049,3.34,w,steel,M.metal);
     if(i%6)box(x+.027,H+1.165,v,.027,.123,.095,0x909797,M.metal)
    }
    for(let v of [cs-.082,cs+.082])bar(x+.071,H+.903,v,x+.071,H+1.34,v,.019,0xc4c1b4);
    block(x,H+1.66,cs,.137,3.32,span);continue
   }
   const cap=j===2?.815:.91;
   line(H,-.018,cap,.218,cream);
   line(H,cap-.008,cap+.063,.248,pale,M.marble);
   if(!j)line(H,.005,.263,.236,0x958e80,M.rough);
   {
    const n=Math.ceil(span/.38);
    for(let k=0;k<n;k++)block(mix(u,U,(k+.5)/n),H+(j===2?.59:1.68),mix(v,V,(k+.5)/n),.224,j===2?1.19:3.36,.224)
   }
   if(j===2){
    for(const q of [.974,1.188])line(H,q,q+.048,.058,steel,M.metal);
    picket(H,cap,1.218,Math.ceil(span/1.35),.024,steel);
   }else{
    for(const q of [cap+.09,2.16,2.952,3.333])line(H,q,q+.037,.051,steel,M.metal);
    picket(H,cap+.045,h-.414,Math.ceil(span/.125),.015,0xa3a8a4);
    picket(H,cap+.045,h-.414,Math.ceil(span/1.5),.026,0x919593);
   }
  }
 }
 for(let v of [low+.063,198.48,doorL-.148,doorR+.148]){
  const a=v<199?.366:.27;
  solid(x-.018,y+1.5*h,v,.379,3*h,a,blush,M.wall);
 }
 tube(50.192,y+1.5*h,198.48,.068,3*h,0xb68a78,M.rough);
 for(let i=0;i<7;i++)tube(50.192,y+.74+i*1.724,198.48,.078,.088,0xa17f72,M.metal);
 for(let q of [low+.27,start+2.9])tube(R+.09,y+1.5*h,q,.091,3*h,blush,M.rough);
 box(R+.105,y+3.46*h,210.64,.284,1.21*h,.529,blush,M.wall);
 box(R+.112,y+3.975*h,196.68,.367,.432,28.63,blush,M.wall);
}


// 桥面从二楼圆廊微降，到长阶第 30 级已有的大平台。桥下和桥上分层碰撞。
function buildBridge35(){
 const c=eastFlight[4],a=c[29]+.013,b=c[30]-.013,s=(a+b)/2,L=49.887,R=74.015,x=(L+R)/2,
  y=studyY+levelH,Y=treadLevel(eastFlight,s),h=u=>mix(y,Y,sat((u-L)/(R-L))),
  len=Math.hypot(R-L,Y-y),slope=Math.atan2(Y-y,R-L),silver=0xc1c9ca;
 const span=(v,d,e,z,color,mat)=>box(x,h(x)+e,v,len,d,z,color,mat,0,0,slope);
 span(s,.195,-.101,b-a,0xa4adb0,M.rough);
 span(s,.05,-.025,b-a-.023,0xcfc9bf,M.paver);
 floor(x,s,R-L+.08,b-a,h);
 for(let j=0;j<18;j++){
  const u=mix(L,R,(j+.5)/18);
  block(u,h(u)-.277,s,(R-L)/18+.01,.46,b-a)
 }
 for(let k of [-1,1]){
  const v=s+k*((b-a)/2-.048);
  span(v,.207,-.106,.109,0xbac0c2,M.metal);
  span(v-k*.182,.261,-.312,.183,0x636d74,M.metal);
  span(v,.069,.026,.129,0x9b9b92,M.rough);
  for(let [t,r] of [[.142,.021],[.942,.022],[1.078,.037]])
   bar(L,h(L)+t,v,R,h(R)+t,v,r,silver,M.rail);
  const n=15;
  for(let i=0;i<=n;i++){
   const u=mix(L+.025,R-.025,i/n),g=h(u);
   tube(u,g+.554,v,.036,1.06,silver,M.rail);
   tube(u,g+.087,v,.067,.076,0x92a3ab,M.metal);
   tube(u,g+1.133,v,.041,.058,0x9a9387,M.metal);
   if(i===n)break;
   block(mix(L,R,(i+.5)/n),g+.57,v,(R-L)/n+.012,1.12,.085);
   for(let r=1;r<11;r++){
    const z=mix(L+.025,R-.025,(i+r/11)/n);
    tube(z,h(z)+.545,v,.014,.80,0xa4afb4,M.rail)
   }
  }
 }
 for(let i=1;i<=3;i++){
  const u=mix(L,R,i/4),t=h(u),g=studyY;
  box(u,t-.44,s,.404,.28,b-a-.07,0x939ba1,M.metal);
  for(let k of [-1,1]){
   const v=s+k*.847;
   tube(u,(t-.55+g)/2,v,.126,t-.55-g+.042,0xcbcfd0,M.metal,.126,14);
   box(u,t-.58,v,.42,.08,.416,0x848d8e,M.metal);
   box(u,g+.139,v,.496,.29,.49,0xb1aea2,M.rough);
   block(u,(g+t-.37)/2,v,.43,t-.37-g,.43);
   ao(u,g+.023,v,1.36,1.36)
  }
 }
 // 两端压缝缝条。现有台阶保持同一梯段，只有一侧花池让出桥宽。
 for(const u of [L+.04,R-.08])box(u,h(u)+.002,s,.046,.009,b-a-.12,0x797f7e,M.rail);
 box(74.551,Y-.025,s,1.115,.05,b-a+.028,0xbeb7ac,M.paver)
}
// 旧花池移除其绘制索引和碰撞。原有的顶点顺序与其余踏步的烘焙对应。
function clearLanding35(emit){
 const begin=colliders.length,leaves=shrubs33.length,saved=new Map(),trees50=canopies50.length;
 for(const b of bins.values())saved.set(b,[b.i.length,b.parts.length]);
 emit();colliders.length=begin;shrubs33.length=leaves;canopies50.length=trees50;
 for(const b of bins.values()){
  const [end,start]=saved.get(b)||[0,0];
  b.i.length=end;
  for(let j=start;j<b.parts.length;j+=3)b.parts[j]=end
 }
}
// 将落在桥面上的几棵树连同树穴平移，保持原有树形、随机序列和旧光照索引。
function setBackTree35(distance,plant){
 if(!distance)return plant();
 const old=new Map(),n=colliders.length,m=littoral32.length,trees50=canopies50.length;
 for(const b of bins.values())old.set(b,b.p.length);
 plant();
 for(const b of bins.values()){
  for(let i=(old.get(b)||0)+2;i<b.p.length;i+=3)b.p.data[i]-=distance
 }
 for(let i=n;i<colliders.length;i++){colliders[i][2]+=distance;colliders[i][3]+=distance}
 transformCanopies50(trees50,0,distance,0);
 for(let i=m;i<littoral32.length;i++)littoral32[i][1]+=distance
}


// 上操场后山林荫道。沿用原人行道边界和挡石的碰撞，退掉临山一侧白栏的索引，
// 保留顶点的原有顺序，避免同批其它路段失去烘焙光照。
function roadTrim35(retire,emit){
 if(!retire){emit();return}
 const saved=new Map();
 for(const b of bins.values())if(b.m===M.rail||b.m===M.metal)saved.set(b,[b.i.length,b.parts.length]);
 emit();
 for(const b of bins.values())if(b.m===M.rail||b.m===M.metal){
  const [count,start]=saved.get(b)||[0,0];
  b.i.length=count;
  for(let j=start;j<b.parts.length;j+=3)b.parts[j]=count
 }
}
// 逐顶点向树荫里的灰色沥青渐变，避免入口断面突变。
function tonePines35(lane){
 const {p,c}=bin(0,0,M.neRoad),target=C(0x898b8e);
 for(let j=p.length-12;j<p.length;j+=3){
  const [u,v]=Field.local(p.data[j],-p.data[j+2]);
  const f=lane===highStreet?roadEase((u+89)/14):roadEase((v-38)/19);
  c.data[j]=mix(c.data[j],target.r,f);
  c.data[j+1]=mix(c.data[j+1],target.g,f);
  c.data[j+2]=mix(c.data[j+2],target.b,f)
 }
}
function buildStone35(){
 const old=seed;seed=270531;
 const stone=setMat(coat(plates.rough,1.96,.945),{reach:149});
 surface(stone,'rock',1.22);
 // 旧毛石错缝砌筑。用共享切角形成不规则节理，给每块石头保留独立的顶面。
 const chips=Array.from({length:21},()=>{
  const g=new T.BoxGeometry(1,1,1,3,2,2),{position:p,uv,normal:n}=g.attributes;
  const cut=new Map(),offset=rand(.18,.37),slope=rand(-.22,.22),tilt=rand(-.17,.17),grain=rand(0,.84);
  for(let i=0;i<p.count;i++){
   let x=p.getX(i),y=p.getY(i),z=p.getZ(i),key=[x,y,z].join();
   if(!cut.has(key)){
    const a=Math.max(0,Math.abs(x)+Math.abs(z)+Math.abs(y)-.78)*offset+rand(-.066,.07);
    cut.set(key,[x*(1-a*.78)+rand(-.045,.045),y*(1-a)+slope*x+tilt*z+rand(-.08,.08),z*(1-a)+rand(-.064,.064)])
   }
   const [X,Y,Z]=cut.get(key);
   p.setXYZ(i,X,Y,Z);
   uv.setXY(i,grain+(n.getX(i)?Z:X)*.445,(n.getY(i)?Z:Y)*.409)
  }
  const split=g.toNonIndexed();split.computeVertexNormals();return split
 });
 const h=pitchY+10;
 // 从弯道与平直段的真实横截面开始，转弯处的石坎、路缘和落叶使用同一条轴线。
 const tones=[0xb5afa3,0xadafab,0xc2c1b9,0xa5a6a3,0xc7c6bf,0x999c9b,0xbbbbb6,0xb9b8ac,0x939692];
 const leaf=new T.BufferGeometry();
 leaf.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,-.12,.21,.47,.5,.1,0,.13,.19,-.47,-.012,.02,0],3));
 leaf.setAttribute('uv',new T.Float32BufferAttribute([0,.5,.4,1,1,.5,.6,0,.5,.5],2));
 leaf.setIndex([0,1,4,1,2,4,2,3,4,3,0,4]);leaf.computeVertexNormals();leaf.userData.viewRange=23;
 const colors=[0x8c643d,0xae894b,0xb99c69,0x8f803b,0xc0a77c,0x776038,0xbf874f,0x70543c];
 for(const road of [highStreet,rimStreet])for(let i=0;i<road.length-1;i++){
  const side=road===highStreet?1:-1;
  if(side>0?(road[i][2]!==h||road[i+1][2]!==h):i<road.length-21)continue;
  const Y=t=>mix(road[i][2],road[i+1][2],t);
  const at=(k,q)=>{
   const a=section(road,i,q*side,0),b=section(road,i+1,q*side,0);
   return [mix(a[0],b[0],k),mix(a[2],b[2],k)]
  };
  const [x,s]=at(0,4.29),[X,S]=at(1,4.29),len=Math.hypot(X-x,S-s),dir=Math.atan2(S-s,X-x);
  const pitch=Math.atan2(Y(1)-Y(0),len);
  box((X+x)*.5,Y(.5)+.179,(S+s)*.5,Math.hypot(len,Y(1)-Y(0))+.012,.515,.259,0x646461,M.rough,dir,0,pitch);
  const amp=Math.sin(.42*x)*.034+Math.cos(.17*s)*.018;
  for(let j=0;j<2;j++){
   const n=Math.max(1,Math.round(len/rand(.425,.681)));
   let a=0;
   for(let k=0;k<n;k++){
    const b=k===n-1?1:(k+rand(-.22,.22))/n;
    const [u,v]=at(.5*(a+b),4.275+rand(-.048,.048));
    const width=len*(b-a);
    const z=j===0?.148:.398+amp*.6;
    const dy=(j===0?.376:.318+amp)+rand(-.037,.042);
    add(pick(chips),u,Y(.5*(a+b))+z,v,width*1.129,dy,rand(.425,.57),pick(tones),stone,dir+rand(-.145,.145),rand(-.13,.13),pitch+rand(-.054,.054));
    a=b
   }
  }
  for(let j=0;j<3;j++){
   if(side<0)break;
   const [u,v]=at((j+.5)/3,4.02);
   add(quad,u,Y((j+.5)/3)+.075,v,len*.59,.79,1,0xffffff,M.ao,dir,-PI/2,0)
  }
  for(const k of [-1,1]){
   const count=Math.floor(len*rand(4.9,16.2));
   for(let j=0;j<count;j++){
    const bank=k===1&&rnd()>.61;
    const t=rnd(),[u,v]=at(t,k*(bank?rand(3.575,4.02):3.141-(rnd()**3)*rand(.49,2.12)));
    const w=rand(.035,.108);
    add(leaf,u,Y(t)+(bank?.072:.031)+rand(0,.004),v,w,.035,w*rand(.34,.72),pick(colors),M.base,rand(-PI,PI))
   }
  }
 }
 seed=old
}


// 上操场后山。这一排柏树沿护网外侧生长，近地枝条按石坎、灯具和网片的净空修剪。
// 复用枝梢图集和树皮批次。造型只在创建场景时完成，漫游时沿用树叶风场与分级剔除。
function buildConifers35(){
 const keep=seed,base=pitchY+10,view=canopyDist;
 seed=990137;
 const fir=(x,y,s,H,r,cut,tone,road)=>{
  const lean=rand(-.16,.16),aspect=rand(.82,1.25),ph=rand(0,15),c=C(tone);
  const foot=leader32(x,y,s,H,Math.min(.147,.049+H*.0066),lean*.61,.064*Math.sin(ph),ph,road?.82:1.03,-1);
  block(x,y+1.6,s,.35,3.4,.35);
  const canopy=tree50('cypress',x,y,s,H,tone);
  spire50(canopy,foot,r,cut,lean,road);
  for(let k=0;k<24*3;k++)rnd();
 };
 Field.build(()=>{
  const begin=objects.length;
  // 右侧。灯杆迁到对面石坎，树干在窄植床中发根。
  const inside=[0x445332,0x455735,0x435433,0x4b6036,0x445631],outside=[0x49623a,0x385638,0x41603c,0x374e36];
  box(0,base+.042,56.164,178.7,.116,.65,0x655a46,M.green);
  for(let i=0;i<105;i++){
    const x=-88.4+i*1.699+rand(-.086,.086),v=56.16+rand(-.038,.045),H=rand(4.86,6.13)+.32*Math.sin(.21*x);
    fir(x,base+.085,v,H,rand(.84,1.05),rand(1.33,1.47),pick(inside),true);
    ao(x,base+.101,v,1.67,.63);
    if(i%3!==0)tuft(x+.67,base+rand(.18,.3),56.19,rand(.26,.44),pick([0x46603c,0x456239,0x354e36,0x515d32]),7)
  }
  flush();
  // 在局部坐标内顺着网片和道路边界收枝。
  for(const m of objects.slice(begin)){
   if(m.material!==mLeaves&&m.material!==M.crown&&m.material!==mBark)continue;
   const p=m.geometry.attributes.position;
   for(let i=0;i<p.count;i++){
    const v=-p.getZ(i),h=p.getY(i)-base;
    const edge=56.158,r=v<edge?.32+sat((h-3.61)/1.15)*1.55:.417+sat((h-2.43)/.98)*1.41;
    p.setZ(i,-edge-r*Math.tanh((v-edge)/r))
   }
  }
  // 左侧。根颈埋入山体，石坎后是枝下涂白的尖柏，后排高树错落。
  const terrain=(x,s)=>earthHeight(...Field.at(x,s));
  for(let i=0;i<99;i++){
   const x=-87.5+i*1.694+rand(-.12,.12),v=rand(65.36,65.93),y=terrain(x,v)-.05;
   fir(x,y,v,rand(7.63,9.43)+.48*Math.sin(x*.28),rand(1.03,1.31),rand(1.75,2.03),pick(outside),false)
  }
  for(let x=-87;x<79;x+=rand(3.97,6.92)){
   const v=rand(67.96,69.57),y=terrain(x,v)-.11;
   fir(x,y,v,rand(9.82,15.68)+1.23*Math.cos(.28*x),rand(1.55,2.26),rand(2.46,3.94),pick(outside),false)
  }
  // 直道接四分之一弧。沿两侧曲线分别均匀分布，外弧株数更多。
  const existing=[52,57,62,67].map(j=>{const [x,,s]=section(rimStreet,j,5.62);return Field.local(x,s)});
  for(const k of [-1,1]){
   const nodes=[];
   for(let i=k<0?72:66;i>=52;i--){
    const [x,y,s]=section(rimStreet,i,k<0?-5.71:5.21),[u,v]=Field.local(x,s);
    nodes.push([u,v])
   }
   let gap=k<0?1.17:.51;
   for(let i=1;i<nodes.length;i++){
    const [x,s]=nodes[i-1],[X,S]=nodes[i],L=Math.hypot(X-x,S-s);
    for(;gap<=L;gap+=rand(1.62,1.93)){
     const u=mix(x,X,gap/L),v=mix(s,S,gap/L),y=terrain(u,v)-.06;
     if(k>0&&existing.some(([a,b])=>Math.hypot(a-u,b-v)<1.13))continue;
     if(k<0)fir(u,y,v,rand(7.98,10.46),rand(1.08,1.44),rand(2.29,2.55),pick(outside),false);
     else fir(u,y,v,rand(5.59,6.52),rand(.86,1.01),rand(1.99,2.2),pick(inside),true)
    }
    gap-=L
   }
  }
 });
 seed=keep;canopyDist=view
}


// 保留灯具所在批次的旧静态光照索引。撤去场地侧旧杆的图元及碰撞。
function retirePitchLamps35(h){
 const saved=new Map(),count=colliders.length;
 for(const b of bins.values())saved.set(b,[b.i.length,b.parts.length]);
 for(let i=-11;i<12;i+=2)solarPole(i*7.73,h+10,56.29);
 colliders.length=count;
 for(const b of bins.values()){
  const [k,n]=saved.get(b)||[0,0];
  b.i.length=k;
  for(let j=n;j<b.parts.length;j+=3)b.parts[j]=k
 }
}
// 场地后山路的风光互补灯。双联板、向心悬臂及转子分开制作。
function buildLamps35(){
 const stem=0xf5f1e6,slate=0x4c5c6b,alu=0xb3bbc3,base=pitchY+10+.066;
 const enamel=setMat(std({metalness:.18,roughness:.44}),{reach:162});
 const pts=[];
 Field.build(()=>{
  for(let i=-11;i<12;i+=2){
   const x=Math.min(80,i*7.73),s=i===-11?64.126:63.75,y=base;
   const arm=(h,v,H,V,r)=>bar(x,y+h,s+v,x,y+H,s+V,r,stem,enamel);
   // 锥形漆杆下端嵌入现有铺砖，杆底与检修盒统一朝向。
   tube(x,y+4.48,s,.082,9.34,stem,enamel,.043,10);
   tube(x,y+.665,s,.098,1.39,0x2b5380,enamel,.086);
   tube(x,y+.091,s,.151,.274,0xaaa9a1,M.rough,.145);
   block(x,y+1,s,.184,2,.184);
   box(x+.097,y+4.52,s,.159,.492,.329,0xa4acb0,M.metal);
   for(const h of [4.376,4.666,7.98,8.09,9.098])tube(x,y+h,s,.084,.044,alu,M.metal);
   arm(7.32,0,7.883,-2.11,.049);
   arm(6.76,0,7.645,-1.245,.024);
   for(let k=0;k<8;k++){
    const a=k*PI/8,b=(k+1)*PI/8;
    arm(6.82+.49*Math.cos(a),.306*Math.sin(a),6.82+.49*Math.cos(b),.306*Math.sin(b),.022)
   }
   add(sphere,x,y+7.94,s-2.331,.191,.107,.537,0x2f497b,enamel,0,-.228);
   add(sphere,x,y+7.88,s-2.358,.15,.069,.423,0xe3ecf2,enamel,0,-.228);
   // 单晶电池板带框及背部拉撑。
   arm(8.046,-.826,8.046,.826,.037);
   for(const d of [-1,1]){
    const c=d*.596,tilt=.588,C=Math.cos(tilt),S=Math.sin(tilt);
    arm(7.76,0,8.046,c,.019);
    box(x-.055,y+8.147,s+c,.045,.452,.822,alu,enamel,0,0,tilt);
    box(x-.055-.026*C,y+8.147-.026*S,s+c,.012,.402,.765,0x243458,enamel,0,0,tilt);
    for(let j=-2;j<3;j++)box(x-.055-.033*C,y+8.147-.033*S,s+c+j*.128,.005,.402,.008,0x7e92af,M.metal,0,0,tilt);
    box(x-.055-.034*C,y+8.147-.034*S,s+c,.006,.007,.761,0x7e92af,M.metal,0,0,tilt)
   }
   bar(x-.22,y+9.156,s-.145,x+.19,y+9.156,s+.125,.086,stem,enamel);
   bar(x+.12,y+9.156,s+.079,x+.569,y+9.156,s+.375,.024,stem,enamel);
   box(x+.515,y+9.156,s+.341,.264,.247,.018,stem,enamel,.584,0,-.32);
   add(sphere,x-.239,y+9.156,s-.158,.102,.092,.104,stem,enamel);
   pts.push([...Field.at(x-.222,s-.146),y+9.156])
  }
 });
 // 所有小风车共享一份叶轮，按局部风速有轻微相位差。
 const v=[],index=[];
 for(let j=0;j<5;j++){
  const a=j*TAU/5,i=v.length/3;
  for(const [x,y,z] of [[-.016,.046,0],[-.066,.296,.022],[-.017,.604,.007],[.029,.593,-.009],[.044,.26,-.015],[.019,.046,0]]){
   v.push(x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),z)
  }
  for(const k of [0,1,4,0,4,5,1,2,3,1,3,4])index.push(i+k)
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));
 g.setAttribute('uv',new T.BufferAttribute(new Float32Array(v.length*2/3),2));
 g.setIndex(index);g.computeVertexNormals();
 const paint=new T.MeshLambertMaterial({color:stem,side:T.DoubleSide});
 for(const [i,[x,s,h]] of pts.entries()){
  const o=moving(g,paint,x,h,s,(m,t)=>{m.rotation.z=i*2.137-t*(.428+.065*Math.sin(i*1.16))});
  o.rotation.set(0,Field.a+.584-PI/2,i*2.137,'YXZ')
 }
}


// 球场背坡外的远景。四个脚点各自落在原山面上，顺山脊向两侧隐去的细线仅作为背景轮廓。
function buildTower35(){
 const u=138.42,v=56.95,[x,s]=Field.at(u,v), y=earthHeight(x,s)+2.25,a=Field.a-.49;
 const c=Math.cos(a),d=Math.sin(a),foot=(l,r)=>earthHeight(x+c*l-d*r,s+d*l+c*r)-y;
 const frame=unit.clone(),wire=rod.clone();
 frame.userData.viewRange=wire.userData.viewRange=440;
 const metal=setMat(new T.MeshLambertMaterial({vertexColors:true}),{nocast:true});
 place(x,s,a,()=>{
  const stone=0x858984,steel=0x7e8889,web=0x737e80,lead=0x4c595b;
  function line(A,B,w,col=steel,g=frame){
   const [x,h,z]=A,[X,H,Z]=B,D=V(X-x,H-h,z-Z);
   add(g,(x+X)/2,y+(h+H)/2,(z+Z)/2,w,D.length(),w,col,metal,new T.Quaternion().setFromUnitVectors(AXIS,D.normalize()))
  }
  const bands=[[2.26,2.69],[5.25,2.19],[9.4,1.55],[12.9,1.13],[16,.91],[18.45,.82],[20.24,.74],[22.31,.67],[23.98,.59],[26,.44],[27.38,.36]];
  const ring=([h,r])=>[[-r,h,-r],[r,h,-r],[r,h,r],[-r,h,r]];
  const corners=ring(bands[0]);
  for(const [l,h,r] of corners){
   const p=foot(l,r);
   box(l,y+p-.57,r,.93,1.98,.93,stone,M.rough);
   line([l,p+.34,r],[l,h,r],.21,web)
  }
  for(let j=0;j<bands.length-1;j++){
   const low=ring(bands[j]),high=ring(bands[j+1]);
   for(let i=0;i<4;i++){
    const next=(i+1)%4;
    if(!j){ const [X,,Z]=low[i];line([X,foot(X,Z)+.3,Z],low[next],.095,web) }
    line(low[i],high[i],j>4?.104:.145);
    line(high[i],high[next],.088);
    line(low[i],high[next],.069,web);
    if(j<6)line(low[next],high[i],.063,web)
   }
  }
  for(let k of [-1,1])for(const [h,r,w] of [[16,.91,6.68],[20.24,.74,6.4],[23.98,.59,5.78],[27.38,.36,2.78]]){
   const peak=h>27,E=[0,h,k*w],off=peak?0:1.14;
   for(let l of [-1,1]){
    const base=[l*r,h,k*r];
    line(base,E,.117);
    line([l*r,h+(peak?-.86:1.41),k*r],E,.095);
    if(!peak){
     line([l*r*.51,h,k*w*.57],[l*r,h+1.4,k*r],.071,web);
     line([l*r*.51,h+.72,k*w*.57],base,.065,web)
    }
   }
   const P=[0,h-off,k*w];
   if(!peak)line(E,P,.174,0x445657);
   // 远方低垂线顺着山势收在林带的背面。
   for(let t of [-1,1]){
    let A=P;
    for(let i=1;i<=13;i++){
     const f=i/13,B=[t*226*f,h-off-18.5*f-9.3*f*(1-f),k*w+49*f];
     line(A,B,(peak?.025:.036)*(1-.91*f),lead,wire);
     A=B
    }
   }
  }
 })
}


// 校门外西向指路牌。杆基设在路缘内侧，双悬臂从人行道探至同向车道上方。
function buildSign35(){
 const u=-15.28,s=roadAxis(u)+7.68*roadStretch(u);
 const [X,S]=Gate.at(u,s),angle=Gate.a+Math.atan2(roadAxis(u+.5)-roadAxis(u-.5),1)+PI/2;
 place(X,S,angle,()=>{
  const h=streetY(u),H=h+6.62,w=4.26,d=2.52,x=-3.63,z=-.282;
  const steel=0xb2bdc7,shade=0x657785,edge=0xd0d6d6;
  // 锚板、地脚螺栓、加强筋与带帽的渐缩钢杆。
  box(0,h+.03,0,.57,.1,.57,0x9a9b98,M.rough);
  box(0,h+.10,0,.473,.05,.473,shade,M.metal);
  tube(0,h+3.63,0,.149,7.16,steel,M.metal,.118,20);
  tube(0,h+7.22,0,.123,.028,edge,M.metal,.12,20);
  for(const i of [-1,1])for(const j of [-1,1]){
   tube(i*.185,h+.154,j*.185,.032,.063,shade,M.metal,.032,6);
   tube(i*.185,h+.18,j*.185,.017,.055,edge,M.metal)
  }
  for(let i=0;i<4;i++){
   const a=i*PI/2;
   box(.172*Math.cos(a),h+.227,.172*Math.sin(a),.041,.224,.021,0x93a1ac,M.metal,a,0,.245)
  }
  ao(0,h,0,1.06,1.06);
  block(0,h+3.62,0,.327,7.25,.327);
  function profile(a,b,r){
   const l=-a/2,t=-b/2,R=a/2,B=b/2,g=new T.Shape();
   g.moveTo(l+r,t);g.lineTo(R-r,t);g.quadraticCurveTo(R,t,R,t+r);
   g.lineTo(R,B-r);g.quadraticCurveTo(R,B,R-r,B);
   g.lineTo(l+r,B);g.quadraticCurveTo(l,B,l,B-r);
   g.lineTo(l,t+r);g.quadraticCurveTo(l,t,l+r,t);
   const geom=new T.ExtrudeGeometry(g,{depth:.061,bevelEnabled:false,curveSegments:6});
   geom.translate(0,0,-.0305);return geom
  }
  add(profile(w,d,.141),x,H,z,1,1,1,0xb5c0cc,M.metal);
  for(const v of [-1,1]){
   const y=H+v*.617;
   bar(-5.55,y,0,-.11,y,0,.087,steel);
   tube(0,y,0,.146,.199,0x909ca5,M.metal,.146,18);
   box(-.217,y,0,.054,.342,.301,shade,M.metal);
   box(-.104,y,0,.208,.228,.234,steel,M.metal);
   for(const j of [-1,1]){
    box(-.225,y+j*.091,0,.078,.035,.325,edge,M.metal);
    tube(-.304,y+j*.093,0,.027,.101,shade,M.metal,.027,6)
   }
   for(const t of [-1.88,-.626,.626,1.88]){
    box(x+t,y,-.135,.127,.335,.199,0x8493a2,M.metal);
    box(x+t,y,.025,.11,.225,.151,0x98a4a7,M.metal);
    for(const k of [-1,1])bar(x+t,y+.117*k,-.19,x+t,y+.117*k,.084,.015,edge)
   }
  }
  for(let i=-2;i<=2;i++)box(x,H+i*.508,z+.058,w-.138,.058,.068,edge,M.metal);
  block(x,H,z,w,d,.23);
  block(-.8,H,0,1.5,1.5,.26);
  // 按实拍排版，中英文字和箭头绘制到同一块反光膜上。
  const face=panel(x,H,z-.032,w,d,(g,W,D)=>{
   g.scale(W/1352,D/800);
   function round(a,b,c,r,e){
    g.beginPath();g.moveTo(a+e,b);g.lineTo(c-e,b);g.quadraticCurveTo(c,b,c,b+e);
    g.lineTo(c,r-e);g.quadraticCurveTo(c,r,c-e,r);g.lineTo(a+e,r);
    g.quadraticCurveTo(a,r,a,r-e);g.lineTo(a,b+e);g.quadraticCurveTo(a,b,a+e,b);g.closePath()
   }
   const ground=g.createLinearGradient(0,0,40,800);
   ground.addColorStop(0,'#0951ce');ground.addColorStop(1,'#03349b');
   round(1,1,1351,799,45);g.fillStyle=ground;g.fill();
   const snow='#f7fbff',blue='#143c89';
   g.fillStyle=snow;g.strokeStyle=snow;g.lineWidth=13;
   round(18,18,1334,782,39);g.stroke();
   round(16,14,143,147,11);g.fill();
   const label=(s,a,b,px,color=snow,latin=false)=>{
    g.save();g.textBaseline='middle';g.textAlign='center';g.fillStyle=color;
    const font=latin?'Arial,"Liberation Sans",sans-serif':'"Noto Sans CJK SC","Microsoft YaHei","PingFang SC",sans-serif';
    g.font=(latin?'600 ':'bold ')+px+'px '+font;
    g.fillText(s,a,b);
    g.restore()
   };
   label('西',80,56,56,blue);label('W',80,117,34,blue,true);
   label('东风中路',680,125,119);label('Dong Feng Lu',680,234,62,snow,true);
   label('凤凰路',271,354,113);label('Feng Huang Lu',271,459,56,snow,true);
   label('玉兴路',1081,354,113);label('Yu Xing Lu',1081,459,56,snow,true);
   function path(coords,outline=false){
    g.beginPath();coords.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();
    if(outline){g.lineWidth=13;g.stroke()}else g.fill()
   }
   path([[659,565],[659,477],[626,507],[626,461],[676,412],[726,461],[726,507],[693,477],[693,565]]);
   for(const k of [-1,1])path([[202,620],[263,620],[233,589],[280,589],[330,638],[280,687],[233,687],[263,656],[202,656]].map(([a,b])=>[676+k*a,b]));
   path([[508,563],[845,563],[896,638],[845,713],[508,713],[457,638]],true);
   label('环山路',676,632,90)
  },0,true,1536,912);
  face.userData.reach=230;face.map.anisotropy=8;
 })
}

// 2号食堂。采用原有29米立面和蓝色屋面，五跨共享同一窗洞比例。
function diningFront36(y){
 const c=-67,frame=0xdbe3e7,inner=0x819199,trim=0xf5f6f4,wall=0xd3e1ef,plinth=0x52646a;
 const B=(x,h,s,w,H,d,col,m=M.base,angle=0)=>box(c+x,y+h,s,w,H,d,col,m,0,0,angle);
 const profile=setMat(std({roughness:.65}),{reach:185});
 // 局部窗帘的每道褶都带有曲面法线和顶沿阴影，和窗框有实际进深。
 const cloth=setMat(std({roughness:.64,side:T.DoubleSide}),{reach:110});
 function curtain(x,l,r,b,h,phase,blue){
  const n=Math.ceil((r-l)*15),rows=5,pt=[],uv=[],idx=[],shade=[];
  for(let i=0;i<=n;i++){
   const t=i/n,a=t*(r-l)*28+phase+.31*Math.sin(t*4+phase);
   for(let j=0;j<rows;j++){
    const f=j/(rows-1),fold=a+.29*Math.sin(f*5+phase+t*3);
    const disp=.026*Math.cos(fold)+.009*Math.sin(fold*2+.73);
    pt.push(l+t*(r-l)+.018*(1-f)*Math.sin(a*.22),h*f+.017*(1-f)*Math.sin(a*.54),disp);
    uv.push(t,f);shade.push((.81+.195*Math.cos(fold)+.039*Math.sin(a*.27))*(j===4?.51:1));
    const k=i*rows+j;if(i&&j)idx.push(k-rows-1,k-1,k,k-rows-1,k,k-rows)
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pt,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();g.patina=shade;
  add(g,c+x,y+b,89.646,1,1,1,blue?0x6494ce:0xd1dcd7,cloth)
 }
 function window36(i,upper){
  const x=i*5.71,w=upper?3.17:4.71,b=upper?5.17:1.019,h=upper?1.91:2.357,
   panes=upper?4:6,barY=b+h*(upper?.701:.716);
  B(x,b+h*.5,89.763,w+.21,h+.19,.144,0x6e7e89);
  B(x,b+h*.5,89.69,w,h,.033,upper?0x879aa8:0x495761,M.glass);
  const t=upper?.5+.13*Math.sin(i*86):.322+.075*Math.sin(i*112);
  const open=upper?.034+.09*(i===-1||i===2):.16+.12*Math.abs(Math.sin(i*40));
  curtain(x,-w*.5+.029,w*(Math.min(t,1-open)-.5),b+.044,h-.054,i*1.74,!upper);
  curtain(x,w*(Math.min(t,1-open)+open-.5),w*.5-.029,b+.042,h-.057,i*2.01+2.4,!upper);
  for(let j=0;j<=panes;j++){
   let X=x+w*(j/panes-.5);
   B(X,b+h/2,89.572,j===0||j===panes?.075:.048,h+.081,.076,frame,profile)
  }
  for(let t of [b,barY,b+h])B(x,t,89.565,w+.092,.064,.083,frame,profile);
  B(x,b-.093,89.604,w+.228,.108,.367,upper?0xb8bab7:0xd3d6d1,M.marble);
  B(x,b+h+.118,89.61,w+.204,.128,.353,0xe4ebed,M.marble);
  B(x,b+h+.036,89.545,w+.102,.03,.077,inner,profile)
 }
 function fan(i){
  const x=i*5.71,r=1.574,center=9.096,b=7.627;
  // 扇形上亮分四格，下面是一对浅色通风百叶。
  B(x,8.344,89.752,3.22,1.535,.116,0xa8a8a1);
  add(new T.CircleGeometry(r+.012,42,0,PI),c+x,y+center,89.657,1,.953,1,0x253544,profile);
  add(new T.RingGeometry(r-.022,r+.086,42,1,0,PI),c+x,y+center,89.581,1,.953,1,0xe1e5e3,profile);
  for(let j=1;j<=3;j++){
   let a=j*PI/4,xx=Math.cos(a)*r,hh=Math.sin(a)*r*.953;
   B(x+xx*.5,center+hh*.5,89.582,Math.hypot(xx,hh),.047,.053,0xd7e0df,profile,Math.atan2(hh,xx))
  }
  for(let j=0;j<14;j++){
   let h=b+.048+j*.102;
   box(c+x,y+h,89.647,3.126,.095,.072,j%3?0xe0d9cd:0xd8d2c7,profile,0,-.29)
  }
  for(let u of [-1,0,1])B(x+r*u,(b+center)*.5,89.574,.056,center-b,.074,trim,profile);
  for(let h of [b,center])B(x,h,89.573,3.248,.072,.088,frame,profile)
 }
 B(0,5.89,89.884,29.29,11.786,.31,0xe9eef2);
 B(0,.252,89.70,29.29,.519,.13,plinth,M.marble);
 B(0,11.35,89.661,29.28,1.16,.229,wall);
 B(0,11.731,89.647,30.054,.554,.689,0xe6eff1);
 B(0,12.057,89.445,30.416,.128,.621,0xc8d3d6,M.cornice);
 B(0,12.16,89.33,30.54,.088,.453,0xf3f3e9,M.cornice);
 for(let k of [-1,1]){
  for(let j=0;j<=58;j++)box(c-15.09+j*.52,y+12.611,100+k*5.37,.042,.042,11.27,0x7299bd,M.metal,0,-k*.085);
  B(k*14.811,11.723,100,.338,.516,20.66,0xd3dee2);
  B(k*14.822,12.07,100,.41,.173,20.864,0xdadfe3,M.cornice)
 }
 B(0,13.09,100,30.5,.101,.19,0x8eb1c4,M.metal);
 for(let i=-2;i<=2;i++){
  let x=i*5.71;
  if(i!==0)window36(i,false);
  window36(i,true);fan(i);
  B(x,10.777,89.599,5.24,.063,.112,0xb2c1c8,M.cornice)
 }
 for(let i=-2.5;i<3;i++){
  const x=i*5.71;
  B(x,5.747,89.628,.632,11.488,.587,wall);
  B(x,.255,89.625,.64,.52,.599,plinth,M.marble);
  if(i!==-.5&&i!==.5){
   const a=x+(i<0?.222:-.222);
   tube(c+a,y+5.917,89.282,.06,10.968,0xd3dadc,profile,.06,12);
   for(let h of [.66,3.79,7.24,10.73])tube(c+a,y+h,89.282,.071,.057,0x8c999c,M.rail);
   bar(c+a,y+.445,89.282,c+a,y+.188,89.134,.062,0xb4bcbe,M.rail)
  }
 }
 // 原正门的门楣做成浅三角山花。台地及左侧用餐区均露天。
 B(0,1.41,89.658,3.88,2.84,.169,0x43464a);
 B(0,1.283,89.563,3.78,2.526,.06,0x455159,M.glass);
 for(let j=-2;j<3;j++)B(.936*j,1.278,89.49,.062,2.548,.073,0x989998,M.rail);
 for(let h of [.092,1.052,1.115,2.54])B(0,h,89.49,3.831,h<.12?.173:.058,.081,0xafb5b2,M.rail);
 for(const k of [-1,1]){
  B(k*2.246,1.629,89.659,.632,3.264,.172,0xf0f0e9);
  B(k*2.207,1.921,89.533,.409,.499,.055,0x256999,M.metal);
  B(k*2.207,1.812,89.5,.351,.019,.023,0xe2eff1);
  B(k*1.958,1.455,89.563,.105,2.904,.16,0xcbc9bd,M.marble);
  tube(c+k*.082,y+1.176,89.368,.02,.512,0xc4c9bf,M.rail);
  for(let h of [.953,1.405])B(k*.082,h,89.418,.037,.037,.123,0xbac0b8,M.rail);
  let X=c+2.793*k;
  tube(X,y+1.55,88.928,.199,3.103,0xeef0ed,M.base,.193,18);
  tube(X,y+.061,88.928,.239,.12,0xcfcec5,M.marble,.229,18);
  tube(X,y+3.072,88.928,.237,.14,trim,M.cornice,.257,18);
  block(X,y+1.54,88.928,.401,3.1,.401);ao(X,y,88.928,1.097,1.097)
 }
 B(0,2.881,89.592,4.276,.19,.222,0xe5e7df);
 B(0,3.199,89.214,6.862,.21,1.322,0xe7e9e7,M.marble);
 B(0,3.493,89.198,6.537,.477,1.102,0xf5f5ef);
 const ped=new T.Shape();
 ped.moveTo(-3.278,0);ped.lineTo(3.278,0);ped.lineTo(0,.642);ped.closePath();
 const wedge=new T.ExtrudeGeometry(ped,{depth:1.116,bevelEnabled:false});
 add(wedge,c,y+3.701,89.759,1,1,1,0xf5f5ef,M.base);
 for(let k of [-1,1]){
  B(k*1.624,4.062,89.161,3.464,.131,1.255,0xc0c0ba,M.marble,-k*.196);
  B(k*1.623,4.142,89.165,3.456,.048,1.264,0xeae7df,M.cornice,-k*.196)
 }
 B(.77,.015,88.828,1.279,.026,.716,0x81403a,M.rough);
 block(c,y+1.55,89.804,29.15,3.101,.678)
}
function diningYard36(y){
 // 用同一种铺砖接到原栏杆。等高替换局部贴面，两侧仍是原来的草带。
 for(const [l,r,m,tint] of [[-110,-87,M.grass,0x627243],[-87,-51.5,M.paver,0xbdb6a8],[-51.5,-3.704,M.grass,0x627243]]){
  box((l+r)/2,y-.06,78.8,r-l,.12,6.4,tint,m)
 }
 for(let x of [-87,-51.5])box(x,y+.016,78.984,.121,.055,6.03,0xbcb9a9,M.marble);
 // 不移动栏杆及原边界，仅补齐金属竖杆。
 for(let i=0;i<218;i++){
  let x=-86.96+i*.162;
  if(Math.abs((x+110)/2.99952-Math.round((x+110)/2.99952))>.026)
   tube(x,y+.695,75.73,.014,.748,0x787e80,M.rail)
 }
 solarPole(-51.978,y,77.15);ao(-51.978,y,77.15,1.56,1.56)
}
// 2号食堂。内嵌书法字体仅收录“食堂”，前两字用手绘轮廓以便离线也能显示。
function diningSign36(y){
 panel(-67,y+3.684,88.611,3.08,.786,(g,w,h)=>{
  const ink='#48352e';
  g.scale(w/512,h/131);g.fillStyle=ink;
  g.beginPath();g.moveTo(59,51);
  g.bezierCurveTo(64,10,127,15,123,50);
  g.bezierCurveTo(121,68,99,77,73,94);
  g.lineTo(108,93);g.quadraticCurveTo(118,93,122,84);
  g.lineTo(128,85);g.lineTo(121,106);g.lineTo(57,106);g.lineTo(57,100);
  g.bezierCurveTo(79,78,103,68,104,46);
  g.bezierCurveTo(105,25,81,24,73,35);
  g.bezierCurveTo(100,53,56,66,59,51);g.fill();
  function mark(list){
   g.beginPath();g.moveTo(...list[0]);for(let p of list.slice(1))g.lineTo(...p);g.closePath();g.fill()
  }
  mark([[166,24],[178,27],[211,22],[216,20],[226,26],[221,32],[216,43],[218,48],[182,51],[177,55],[173,52]]);
  g.globalCompositeOperation='destination-out';mark([[180,32],[211,29],[209,42],[182,45]]);g.globalCompositeOperation='source-over';
  mark([[145,61],[188,57],[229,52],[237,51],[247,56],[246,61],[223,60],[190,63],[155,69]]);
  mark([[179,62],[190,63],[187,69],[182,76],[210,72],[219,69],[228,76],[224,81],[215,103],[208,111],[201,113],[187,98],[202,101],[207,97],[213,79],[183,83],[175,86],[169,79],[174,76]]);
  type(g,'食堂',367,66,108,ink,'Ink',400,3)
 },0,true,1024,262)
}

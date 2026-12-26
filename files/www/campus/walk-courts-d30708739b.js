// 下操场以东的长阶。上行时，至学楼在左，三层球场在右。
// 仅在蓝色半场的出入口留出一处横向平台。主阶逐级等分，渲染、扶手与行走共用每级踏鼻位置。
const courtRun=(lo,hi,n,start,end)=>[75.1,82.9,lo,hi,treadCuts(n,start,(end-start)/n),end];
const southStairs = {
 lower:[75.1,82.9,plazaY,2*rise,treadCuts(27,86,.305,14,.965),95.2],
 first:courtRun(2*rise,practiceY,28,110.24,122),
 last:courtRun(practiceY,courtY,56,128.41,157),
 back:[164.58,167.88,2*rise,practiceY,treadCuts(20,113,.373,10,1.54),122]
};

// 体育馆西门的门槛、馆前通道和下方路口共用一个基准面。
// 仅车道向至学楼广场上升。栏杆、石挡墙和行走高度使用相同折线。
const sportDoorS=108.86,sportBase=2*rise;
function sportRoadEdge(z){
 const t=sat((z-112)/18);
 return 39.4-3.54*t*t*(3-2*t)
}
function sportRampY(z){return sportBase+rise*sat((z-103)/27)}
function sportBoundary(s){
 const a=Math.floor(2*s)*.5;
 return mix(sportRoadEdge(a),sportRoadEdge(a+.5),2*(s-a))
}
function lowerCourtGround(x,s){
 const f=southStairs,mid=2*rise;
 if(s<86)return plazaY;
 if(x>=74.2&&x<83.8){
  if(s<95.2)return treadLevel(f.lower,s);
  if(s<f.first[4][0])return mid;
  if(s<f.first[5])return treadLevel(f.first,s);
  if(s<f.last[4][0])return practiceY;
  return treadLevel(f.last,s)
 }
 if(s>=145)return courtY;
 if(x<74.2){
  if(s>=130)return courtY;
  if(x>=29.54&&x<=sportBoundary(s))return sportRampY(s);
  return mid
 }
 if(s<122&&x>=164.58&&x<167.88)return treadLevel(f.back,s);
 return s<122?mid:practiceY;
}

function buildLowerCourt(){
 const prevSeed=seed;
 seed=626275;
 const f=southStairs,mid=2*rise,lo=plazaY,hi=courtY,blueY=practiceY;
 // 地台采用薄面层加整块基座。与楼侧台阶接缝统一设在 s=157。
 function slab(l,r,a,b,y,c,m,base=0){
  const x=(l+r)/2,s=(a+b)/2,w=r-l,d=b-a;
  if(y-base>.14)box(x,(base+y)/2-.09,s,w,y-base-.02,d,0xab917e,M.stone);
  box(x,y-.055,s,w,.11,d,c,m);
 }
 function cap(l,r,a,b,y,c,m,h=.012){
  box((l+r)*.5,y+(h-.035)*.5,(a+b)*.5,r-l,.035+h,b-a,c,m)
 }
 function posts(l,r,s,y,color=0xc5c6bd){
  railing(l,s,y,r,s,y,Math.ceil((r-l)/2.14),color,1.085);
 }
 // 台边的深色石砌挡墙、横向压顶、泄水孔与顶部边沟。
 function revetment(l,r,s,y,Y,tint,hand=true){
  const x=(l+r)*.5,H=Y-y,d=r-l;
  box(x,y+H*.5-.08,s-.042,d,H+.12,.087,tint,M.stone);
  box(x,Y-.112,s-.03,d,.226,.291,0xcbbca4,M.rough);
  box(x,Y-.339,s-.079,d,.063,.135,0x866e55,M.ashlar);
  for(let u=l+1.08;u<r-.6;u+=3.26){
   const Z=s-.09,v=y+.62+H*.125;
   box(u,v,Z,.116,.091,.023,0x62544a,M.detail);
   tube(u,v+.009,Z-.036,.052,.03,steel,M.detail);
   box(u,Y-.113,s-.179,.012,.224,.014,0x92795f,M.detail)
  }
  if(hand)posts(l+.034,r-.034,s+.137,Y);
 }
 slab(-16,168,34,86,lo,0xe1d9c9,M.plaza);
 slab(-16,74.2,86,95.2,mid,0xcac5b9,M.paver);
 slab(83.8,168,86,95.2,mid,0xcac5b9,M.paver);
 slab(74.2,83.8,86,95.2,lo,0xd6c8b9,M.plaza);
 slab(-16,168,95.2,157,mid,0xcac5b9,M.paver);
 slab(-16,74.2,130,157,hi,0xdfd8cc,M.plaza,mid);
 slab(83.8,88.3,122,145,blueY,0xbeb6a9,M.slate,mid);
 slab(88.3,168,122,145,blueY,0xad6157,M.paver,mid);
 slab(83.8,168,145,157,hi,0xcac6b9,M.plaza,mid);
 slab(74.2,83.8,122,157,blueY,0xd0c8bb,M.paver,mid);
 cap(74.2,88.3,122.01,f.last[4][0],blueY,0xe4ddce,M.plaza,.01);
 revetment(-16,74.2,86,lo,mid,0xad9176);
 revetment(83.8,168,86,lo,mid,0xa57e61);
 revetment(musicSteps[1],29.54,130,mid,hi,0x938b72);
 revetment(sportRoadEdge(130),74.2,130,mid,hi,0x92816c);
 revetment(83.8,164.58,122,mid,blueY,0x927965);
 revetment(83.8,168,145,blueY,hi,0x94816b);
 // 在低位操场保留开阔铺地，树木、宣传栏、石砌看台集中在周边。
 for(let j=0;j<9;j++){
  const x=-10.2+j*9.97;
  box(x,lo+.055,36.397,2.51,.113,2.45,0x948775,M.rough);
  box(x,lo+.094,36.397,2.23,.065,2.164,0x516f3e,M.grass);
  if(j%3===2)juniper(x,lo+.094,36.397,rand(8.6,11.2));
  else tree(x,36.397,rand(7.23,9.34),0x496233,0,lo+.113);
  if(j%3===0)solarPole(x+2.35,lo,36.42)
 }
 for(let z=38.7;z<70;z+=4.91)juniper(85.57,lo,z,rand(9.84,15.23));
 for(let z of [38.13,42.36,65.59,69.75]){
  solid(83.77,lo+1.47,z,.131,1.73,3.64,0x526557,M.rough);
  for(let k of [-1,1])box(83.79,lo+1.24,z+k*1.74,.186,2.36,.095,0x9b9e95,M.rail);
  box(83.77,lo+2.38,z,.406,.121,4.061,0xc9c5ae,M.rail)
 }
 mural(83.71,lo,53.93);
 railing(86.39,36,lo,86.39,72.13,lo,15,0x48605d,1.47);
 // 操场一侧的窄缝排水，不穿过校门接入线。
 for(let x=-10.6;x<71.5;x+=2.58){
  box(x+1.277,lo+.007,78.06,2.576,.014,.098,0x554f45,M.detail);
  for(let k=0;k<10;k++)box(x+.071+k*.261,lo+.017,78.06,.018,.01,.119,0xa29a8d,M.detail)
 }
 // 旗台在音乐楼右侧端部投影下，避开正对艺体楼的大门。
 const flagX=26.1;
 for(let [l,r] of [[-.1,flagX-4.44],[flagX+4.44,74.05]]){
  for(let i=0;i<4;i++){
   const z=83.26+i*.685,h=(i+1)*.302;
   box((l+r)/2,lo+h*.5,z+.34,r-l,h,.69,0xaca395,M.rough);
   box((l+r)/2,lo+h-.039,z+.327,r-l+.008,.079,.728,0xd9d2c2,M.steps);
   floor((l+r)/2,z+.34,r-l,.69,lo+h);
   for(let q=l+2.4;q<r-.44;q+=2.4)box(q,lo+h-.132,z-.014,.018,.263,.047,0x917e72,M.detail)
  }
 }
 lowerFlagDeck(flagX);
 for(let j=0;j<9;j++){
  const x=-10.92+j*9.99;
  box(x,mid+.103,86.849,9.893,.207,.876,0xaca38d,M.rough);
  for(let k of [-1,0,1])trimHedge(x+3.254*k,mid+.192,86.849,3.245,.419,.726,j%2?0x60773a:0x556c35)
 }
 // 车行线沿音乐楼弯入两楼间的单一道路，右手为下层体育馆门前通道。
 cap(-16,21.5,87.582,93.894,mid,0xb1aa9e,M.neRoad,.024);
 for(let z of [87.698,93.769])box(2.75,mid+.028,z,37.5,.012,.099,0xe6e4db,M.mark);
 for(let i=0;i<7;i++)box(-14.12+5.3*i,mid+.028,90.74,2.592,.014,.084,0xd2ac62,M.mark);
 // 弯道向外展宽，体育馆门口设宽路面，上端在接弯处收回原来路幅。
 const bendPt=(j,r,y=.024)=>{
   const A=j*PI/48,u=sat((r-8.04)/6.32),R=r+u*3.54*Math.pow(Math.sin(A),6);
   return [21.5+R*Math.sin(A),mid+y,101.938-R*Math.cos(A)]
  };
 function bend(i,a,b,y,m,c){
  const pt=(j,r)=>bendPt(j,r,y);
  const p=[pt(i,b),pt(i+1,b),pt(i+1,a),pt(i,a)];
  sheet(p,m,c,p.flatMap(([x,_,s])=>[x/7.77,s/7.77]))
 }
 for(let i=0;i<24;i++){
  bend(i,8.04,14.36,.024,M.neRoad,0xb1aa9e);
  bend(i,8.16,8.253,.037,M.mark,0xe9e4d9);

  if(i%7<3)bend(i,11.16,11.24,.037,M.mark,0xd2ac62)
 }
 const laneRight=sportRoadEdge;
 const roadPiece=(a,b,l,r,off,material,tint)=>{
  const pt=(f,z)=>{const x=f(z);return [x,sportRampY(z)+off,z]};
  const p=[pt(l,a),pt(r,a),pt(r,b),pt(l,b)];
  const tile=material===M.paver?5.65:7.77;
  sheet(p,material,tint,p.flatMap(([x,_,s])=>[x/tile,s/tile]))
 };
 const laneDash=z=>(29.54+laneRight(z))*.5;
 for(let i=0;i<56;i++){
  const a=102+i*.5-(i?0:.062),b=102+(i+1)*.5;
  roadPiece(a,b,z=>29.54,laneRight,.024,M.neRoad,0xb1aa9e);
  roadPiece(a,b,z=>29.673,z=>29.777,.039,M.mark,0xe9e4d9);
  roadPiece(a,b,z=>laneRight(z)-.218,z=>laneRight(z)-.114,.039,M.mark,0xe9e4d9);
  if(i%10<5&&i<55)roadPiece(a,b,z=>laneDash(z)-.049,z=>laneDash(z)+.049,.039,M.mark,0xd3b471);
  if(i>=2){

   const h=sportRampY(a),H=sportRampY(b);
   sheet([[29.54,mid-.12,b],[29.54,mid-.12,a],[29.54,h+.025,a],[29.54,H+.025,b]],M.clinker,0x918774,[b/4,0,a/4,0,a/4,(h-mid)/4,b/4,(H-mid)/4])
  }
 }
 railing(29.67,103,mid+.014,29.55,130,hi+.014,12,0xb6b7b3,.93);
 // 删去原来覆盖下层的斜铺装。底板已经与艺体楼前车道同高。
 // 车道收窄时，顶石和护栏随之转弯。分段碰撞体从墙根延伸至上扶手。
 const railColour=0xd2d7d2;
 for(let i=0;i<54;i++){
  const a=103+i*.5,b=a+.5,x=laneRight(a),X=laneRight(b),h=sportRampY(a)+.024,H=sportRampY(b)+.024;
  const r=[x,h,a],t=[X,H,b],lo=mid-.07;
  sheet([[x,lo,a],[X,lo,b],t,r],M.clinker,0x968371,[a/4.4,0,b/4.4,0,b/4.4,(H-lo)/4.4,a/4.4,(h-lo)/4.4]);
  const v=(c,y,z)=>[c,y,z];
  const p=(d,o)=>v(x+d,h+o,a),q=(d,o)=>v(X+d,H+o,b);
  for(const [l,u,L,U] of [[-.085,.086,.099,.086],[.099,.086,.099,-.116],[.099,-.116,-.085,-.116],[-.085,-.116,-.085,.086]]){
   sheet([p(l,u),q(l,u),q(L,U),p(L,U)],M.rough,0xbab5a8,[a/3,0,b/3,0,b/3,.064,a/3,.064])
  }
  for(const d of [.332,.708,1.1])bar(...p(-.014,d),...q(-.014,d),d===1.1?.044:.027,railColour,M.rail);
  if(i%3===0||i===53){
   for(const [u,y,z] of i===53?[t]:[r]){
    tube(u-.014,y+.571,z,.038,1.049,railColour,M.rail,.038,10);
    tube(u-.014,y+.11,z,.079,.07,0x787976,M.metal,.079,12);
   }
  }
  const dx=X-x,len=Math.hypot(dx,.5),xx=(x+X)*.5,ss=(a+b)*.5,up=H+1.108;
  block(xx,(lo+up)*.5,ss,Math.abs(dx)+.23,up-lo,.69);
  colliders.at(-1)[6]=[xx,ss,dx/len,.5/len,len*.5+.01,.077]
 }
 // 墙脚为下层路面的收边，通道一直平至馆墙和西门。
 for(let i=0;i<27;i++){
  for(let k=0;k<2;k++){
   const a=103+i+k*.5,b=a+.5,x=laneRight(a),X=laneRight(b);
   const P=[[x,mid+.012,a],[x+.25,mid+.012,a],[X+.25,mid+.012,b],[X,mid+.012,b]];
   sheet(P,M.slate,0x877e74,P.flatMap(([u,y,s])=>[u/2.6,s/2.6]));
  }
 }
 // 保留贴馆墙的窄花槽，与入口门槛同层。
 for(let i=0;i<15;i++){
  const z=114.80+i;
  box(43.97,mid+.083,z,.973,.17,1.0,0xb8ada1,M.rough);
  box(43.97,mid+.168,z,.807,.067,1.0,0x657a4d,M.grass);
  block(43.97,mid+.25,z,.973,.59,1.0);
  const state=seed;shrub(43.97,mid+.195,z,.84,i%3?0x587035:0x687955);seed=state;
 }
 // 艺体楼前弯道与横路连成完整的沥青面。边线沿实际铺装边界，无花池。
 const roadPoint=(x,z,h=.024)=>[x,mid+h,z];
 const corner=(i,delta=0)=>{
  const a=i*PI/48;
  return roadPoint(45-(5.6+delta)*Math.sin(a),101.938-(9.948+delta)*Math.cos(a),delta?.038:.024)
 };
 const junction=[...Array.from({length:25},(_,i)=>bendPt(i,14.36)),...Array.from({length:25},(_,i)=>corner(24-i)),roadPoint(74.18,91.99),roadPoint(74.18,87.578)];
 const xy=junction.map(([x,y,z])=>new T.Vector2(x,z));
 for(const [i,j,k] of T.ShapeUtils.triangulateShape(xy,[])){
  pave([junction[i],junction[j],junction[k],junction[k]],M.neRoad,0xb1aa9e,7.77,false)
 }
 box(47.84,mid+.032,87.698,52.68,.011,.099,0xf0efde,M.mark);
 box(59.59,mid+.032,91.824,29.18,.011,.104,0xf0efde,M.mark);
 for(let i=0;i<24;i++){
  const line=[corner(i,.114),corner(i,.218),corner(i+1,.218),corner(i+1,.114)];
  pave(line,M.mark,0xe9e4d9,7.77,false)
 }
 for(let x=44.89;x<73;x+=5.23)box(x,mid+.032,89.914,2.61,.011,.094,0xcea55b,M.mark);
 cap(74.2,83.8,95.2,f.first[4][0],mid,0xcac5b9,M.paver,.008);
 for(let z of [91.87,95.95]){
  box(70.18,mid+.023,z,7.16,.025,.145,0x645f57,M.detail)
 }
 for(let x of [-10.37,-2.3,22.27,40.08,64.2,72.24])solarPole(x,mid, x<30?96.443:87.397);
 for(let x of [-12.82,-2.65,25.53,72.27]){
  const z=x===72.27?108.6:97.67;
  stoneBed(x,z,mid,2.261,2.277,.173);
  tree(x,z,rand(5.69,7.46),0x416234,0,mid+.24)
 }
 place(-86,0,0,roundArts);

 // 音乐楼后缘至前场台地。坡脚顺着圆楼外墙退让，留出楼后小路。
 // 台地和道路原标高不变。坡肩藏在原有栏杆下方，楼梯和公路各自留出净空。
 {
  const before=seed;
  seed=962241;
  const leaf=[0x466b3f,0x617d38,0x4d7132,0x718934,0x5e8037,0x3d6342];
  const W=-8.08,E=29.14,lip=129.932;
  const foot=x=>121.98+3.47*Math.exp(-((x-10.60)**2)/41.5)+.12*Math.sin(x*.82);
  const bank=(x,t)=>[x,mix(mid+.287,hi-.354,t)+Math.sin(t*PI)*(.252+.14*Math.sin(.754*x+7*t)),mix(foot(x),lip,t)];
  function land(p){
   sheet(p,M.grass,0x749151,p.flatMap(([x,h,z])=>[x/4.01,(z*.58+(h-mid)*.818)/4.01]))
  }
  function endFacia(a,b){
   const [x,y,s]=a,[X,Y,S]=b;
   sheet([[x,mid-.043,s],[X,mid-.043,S],b,a],M.stone,0x8f866d,
    [(x+s)/3,0,(X+S)/3,0,(X+S)/3,(Y-mid)/3,(x+s)/3,(y-mid)/3])
  }
  for(let i=0;i<28;i++){
   const x=mix(W,E,i/28),X=mix(W,E,(i+1)/28);
   for(let j=0;j<5;j++){
    const t=j/5,T=(j+1)/5,a=bank(x,t),b=bank(X,t),c=bank(X,T),d=bank(x,T);
    land([a,b,c,d]);
    if(!i)endFacia(d,a);
    if(i===27)endFacia(b,c);
    if(!j){
     endFacia(a,b);
     const bottom=Math.min(a[2],b[2]);
     block((x+X)*.5,(mid+hi)*.5,(bottom+lip)*.5,X-x+.004,hi-mid+.045,lip-bottom)
    }
    const [u,h,z]=bank(rand(x,X),rand(t,T));
    tuft(u,h+.25,z,rand(.83,1.72),pick(leaf),7)
   }
  }
  // 倾斜土面用埋根的分叉树干，避免将平地树池阴影悬空贴在坡面。
  for(let [x,t,H] of [[-5.32,.53,10.7],[-1.57,.33,8.75],[2.13,.72,11.23],[6.45,.46,9.53],
                     [11.51,.61,11.37],[15.58,.31,7.64],[18.02,.78,9.8],[22.21,.38,11.27],[26.05,.67,9.15]]){
   const [u,y,z]=bank(x,t),r=H*.019,phase=x*2.78+z*.358;
   const a=x+.33*Math.sin(phase),b=z+.18;
   const canopy=tree50('bank',x,y,z,H,0x557432);
   branch(x,y-.56,z,a,y+H*.43,b,r);
   branch(a,y+H*.42,b,a+.22,y+H*.715,b-.18,r*.55);
   for(let j=0;j<8;j++){
    const q=phase+j*2.399,R=H*(.22-.013*j),Z=b+Math.sin(q)*R,X=a+Math.cos(q)*R;
    const h=y+H*(.494+.038*j);
    branch(a,y+H*(.281+.039*j),b,X,h,Z,r*(.39-.022*j));
    pick(leaf);for(let i=0;i<49;i++)rnd();
    for(let j=0;j<6;j++)canopy.shoot([X,h,-Z],-q+j*2.4,-.32+.265*j,.138*H,.87+.088*j)
   }
   pick(leaf);
   for(let t=0;t<6;t++)canopy.shoot([a+.22,y+H*.715,-b+.18],phase+2.4*t,.36+.21*t,H*.176,1.32)
  }
  // 栏杆上方保留座椅、人行带。高低树冠错开，台缘两端留出视线。
  for(let [l,r,a,b,trees] of [
    [-6.97,7.09,135.86,139.82,[[-4.7,137.4,8.42],[-.86,138.06,12.59],[4.68,137.52,10.6]]],
    [9.45,27.62,135.97,139.63,[[11.47,138.09,11.64],[16.49,137.27,8.33],[20.77,138.15,12.88],[25.53,137.35,8.55]]]
  ]){
   const x=(l+r)/2,z=(a+b)/2;
   stoneBed(x,z,hi,r-l,b-a,.17,0x728745);
   for(let [u,v,h] of trees)tree(u,v,h,pick(leaf),1,hi+.288);
   for(let u=l+.81;u<r-.52;u+=rand(.75,1.58)){
    shrub(u,hi+.296,rand(z,b-.63),rand(.7,1.51),pick(leaf));
    tuft(u,hi+.76,rand(a+.59,z),rand(.66,1.18),pick(leaf),7)
   }
  }
  seed=before
 }

 place(-86,-6,0,gymHall);

 // 同轴楼梯边缘保留分段种植槽，最下段层高与挡土墙一致。
 function stairEdge(q,cover,plant){
  const [l,r,base,top,run,end]=q;
  const main=q===f.first||q===f.last;
  flight(q,false,!main,0xc6b9a9);
  let x1=typeof cover==='number'?cover:cover[0],x2=typeof cover==='number'?cover:cover[1];
  for(const u of [l+.102,r-.102])stairRail(q,z=>[u,z],0,1.02,0xc4c5bd);
  for(let i=0;i<run.length;i++){
   const a=run[i],b=run[i+1]??end,d=b-a,y=base+(top-base)*(i+1)/run.length,z=(a+b)/2;
   for(const [x,t,w] of [[l,-1,x1],[r,1,x2]]){
    if(!w)continue;
    let X=x+t*w*.5;
    box(X,(y+base)/2,z,w,y-base,d+.002,0x90877a,M.stone);
    box(x+.094*t,y+.067,z,.194,.171,d+.003,0xcbc1b1,M.steps);
    if(plant&&w>.64){
     box(x+t*(w-.069),y+.054,z,.138,.18,d+.003,0xac9988,M.rough);
     box(X,y+.068,z,w-.15,.087,d+.001,0x6b7738,M.grass);
     if(!(i%2)||d>.74){
      const N=Math.max(1,Math.ceil(d/.831));
      for(let j=0;j<N;j++)shrub(X,y+.112,a+d*(j+.5)/N,.742,i%3===0?0x749440:0x4e7130)
     }
    }
   }
   if(d>.64)for(let k=0;k<2;k++)box((l+r)*.5,y+.006,b-.083-k*.027,r-l,.011,.014,0x887d73,M.detail);
   if(!main&&i%3===0)box(l+(r-l)*(.31+.32*(i%2)),y-.092,a-.004,.013,.164,.016,0x857d73,M.detail)
  }
 }
 stairEdge(f.lower,.9,false);
 stairEdge(f.first,.9,true);
 stairEdge(f.last,.9,true);
 stairEdge(f.back,[0,0],false);
 // 平台侧墙。西侧缓坡、右侧通往蓝色半场的横道均可以横穿。
 for(let x of [74.2,83.8])box(x,mid-.5*(mid-lo),90.6,.1,mid-lo,9.2,0x9c876f,M.stone);
 // 阶梯凹口高侧接续上层栏杆，保留顶部水平出口。
 for(let x of [74.09,83.91])railing(x,86.14,mid,x,95.12,mid,4,0xb6b9b7,1.065);
 for(let x of [73.49,84.53]){
  box(x,mid+.098,90.467,.889,.196,6.29,0xada28f,M.rough);
  for(let k of [-1,0,1])trimHedge(x,mid+.185,90.467+2.087*k,.736,.458,2.099,0x59713d)
 }
 // 球场与台阶正交，侧边不设凸台。踢脚线与栏杆跟着外侧的高位地坪走。
 railing(74.36,122,blueY,74.36,f.last[4][0],blueY,4,0xbabdb4);
 for(const [x,start] of [[74.086,130],[83.91,145]]){
  railing(x,start+.068,hi,x,155.83,hi,Math.ceil((155.83-start)/1.868),0xc0c2bd,1.06);
  box(x,hi-.062,(start+156.61)/2,.225,.173,156.61-start,0xc6bfb1,M.rough);
  box(x,hi-.301,(start+156.48)/2,.199,.077,156.48-start,0x8a8375,M.stone)
 }
 // 北侧退台在楼前形成横向广场，灌木和树池只沿临空一侧布置。
 for(let [L,R] of [[-10.27,28.82],[44.35,73.49]]){
  const count=Math.ceil((R-L)/3.5),w=(R-L)/count;
  for(let i=0;i<count;i++){
   const x=L+(i+.5)*w;
   solid(x,hi+.12,131.43,w,.253,1.633,0xb5a485,M.rough);
   box(x,hi+.251,131.43,w,.061,1.371,0x637b36,M.grass);
   trimHedge(x,hi+.283,131.203,w-.018,.546,.821,i%5?0x496432:0x566831);
   if(i%3===1){
    const z=131.86;
    tree(x,z,rand(5.43,7.2),i%5?0x506635:0x657b43,0,hi+.263);
    box(x,hi+.208,z,.97,.11,.883,0x665743,M.grass)
   }
  }
 }
 // 满铺石板。首末两级用窄黄线标出，内部踏面仅做防滑槽和板缝。
 for(const flight of [f.first,f.last]){
  const cuts=flight[4];
  for(let i=0;i<cuts.length;i++){
   const a=cuts[i],b=cuts[i+1]??flight[5],h=treadLevel(flight,a),run=b-a;
   const mid=(a+b)*.5;
   box(79,h+.006,mid,7.699,.011,run-.01,0xe1ddd4,M.steps);
   box(79,h+.012,b-.033,7.688,.005,.038,0x989285,M.steps);
   if(i===0||i===cuts.length-1)box(79,h+.014,a+.073,7.655,.006,.076,0xe9b748,M.steps);
   else for(let k of [0,1])box(79,h+.013,a+.049+k*.035,7.657,.005,.016,0x91897e,M.detail);
   for(let j=0;j<6;j++)box(76.115+j*1.168,h+.012,mid,.009,.003,run-.068,0xa8a69b,M.detail)
  }
 }
 for(const x of [-7.66,27,48,70.5])solarPole(x,hi,132.91);
 for(let x of [-14.34,3.74,21.82,39.9,57.98]){
  for(let z of [135.17,148.8])box(x+8.98,hi+.008,z,18.12,.016,.143,0xb9b2a5,M.slate)
 }
 // 各排场地使用自己的独立标高，侧向楼梯向两层人行平台开口。
 cap(87.02,166.15,43.95,84.07,lo,0x68b6aa,M.paver,.013);
 cap(87.02,166.15,81.67,85.37,lo,0x519cc3,M.paver,.024);
 cap(87.02,166.15,85.37,85.74,lo,0xe2dad1,M.paver,.024);
 cap(88.31,165.93,86.8,121.8,mid,0xbf6454,M.paver,.013);
 for(let i=0;i<4;i++){
  const X=[97.55,116.21,136.97,155.63][i];
  basketCourt(X-1.035,64.01,lo,0xd9604e,0x8fd3c4);
  basketCourt(X,104.02,mid,0x4eae9e,0xd98b6d);
  basketCourt(X-.093,133.74,blueY,0x6ba6d2,0x9fcee3,true);
  add(new T.CircleGeometry(1.725,36),X,mid+.078,104.02,1,1,1,0xd98b6d,M.mark,0,-PI/2);
  // 高空仍能辨认下层四个场芯的五角星。
  const star=new T.Shape();
  for(let m=0;m<10;m++){
   const a=m*PI/5,R=m%2?.621:1.612;
   star[m?'lineTo':'moveTo'](R*Math.sin(a),R*Math.cos(a))
  }
  star.closePath();
  const icon=new T.ShapeGeometry(star);icon.userData.viewRange=238;
  add(icon,X-1.035,lo+.096,64.01,1,1,1,0xe2e9da,M.mark,0,-PI/2);
  for(const [z,Y] of [[64.01,lo],[104.02,mid]]){
   const u=X-(Y===lo?1.035:0);
   for(let j of [-1,1])plate(u+j*7.5,Y+.087,z,.113,28.07,0xecebdd,M.mark);
   for(let k of [-1,0,1])plate(u,Y+.087,z+k*14,15.1,.106,0xecebdd,M.mark)
  }
  floor(X-1.035,64.01,18.48,33.9,lo+.061,'石');
  floor(X,104.02,18.48,33.9,mid+.061,'石');
  floor(X-.093,133.74,18.48,18.5,blueY+.061,'石')
 }
 // 三块台地的种植带沿场地边缘和两两球场的间隙排布。
 for(let [Z,Y,D,N,H] of [[104.02,mid,29.87,7,4.69],[133.8,blueY,16.95,4,3.83]]){
  const x=126.54;
  for(let i=0;i<N;i++){
   const z=Z-D/2+D*(i+.54)/N;
   box(x,Y+.105,z,1.327,.21,1.302,0xb38b73,M.rough);
   box(x,Y+.191,z,1.126,.113,1.116,0x58603d,M.green);
   tree(x,z,H+rand(-.72,.87),pick([0x415b35,0x607e38,0x526532]),-1,Y+.218)
  }
 }
 for(let i=0;i<16;i++){
  let x=91.03+i*4.71;
  for(let [Y,z] of [[lo,45.05],[blueY,123.49]]){
   if(Y===blueY&&i%2===0)continue;
   box(x,Y+.137,z,1.266,.27,1.148,0xb5ac90,M.rough);
   box(x,Y+.267,z,1.076,.09,.968,0x59643e,M.green);
   tree(x,z,rand(3.03,4.61),pick([0x5c773d,0x526931,0x4a6237]),-1,Y+.22)
  }
 }
 for(let q=0;q<8;q++){
  const x=93.13+q*9.379;
  tree(x,40.63,rand(5.37,8.82),0x415b30,-1,lo);
  tree(x,146.876,rand(5.91,9.246),0x496d3d,-1,hi);
  if(q%3===0){solarPole(x+2.219,hi,146.876);solarPole(x+2.219,lo,40.49)}
 }
 // 篮球场背网沿挡墙布设。保留西端和东端的出口。
 for(let k=0;k<14;k++){
  const x=89.3+k*5.35,z=122.243;
  tube(x,blueY+1.984,z,.05,3.974,0x375750,M.rail);
  if(k===13)continue;
  for(let i=0;i<19;i++)box(x+(i+.5)*5.35/19,blueY+2.37,z,.014,3.17,.012,0x445851,M.detail);
  for(let j=0;j<7;j++)box(x+2.675,blueY+1.252+j*.45,z,5.36,.017,.017,0x41554c,M.detail);
  box(x+2.675,blueY+3.971,z,5.37,.074,.074,0x375750,M.rail)
 }
 for(let x of [89.62,103.7,122.474,141.819,160.363]){
  box(x,lo+.062,84.941,2.67,.145,.848,0xb5a68c,M.rough);
  trimHedge(x,lo+.136,84.94,2.54,.683,.714,0x537237)
 }
 railing(167.79,34.03,lo,167.79,85.8,lo,23);
 railing(167.77,86.2,mid,167.77,112.84,mid,13);
 railing(167.75,122.1,blueY,167.75,144.9,blueY,10);
 // 贴住边线的篮球，可以从左侧平台过来拍一下。
 const bx=89.72,bs=99.411,g=new T.Group();
 g.position.set(bx,mid+.2,-bs);
 g.add(new T.Mesh(new T.SphereGeometry(.134,24,18),new T.MeshStandardMaterial({color:0xc5571c})));
 for(let k=0;k<3;k++){
  let ring=new T.Mesh(new T.TorusGeometry(.134,.004,4,28),new T.MeshStandardMaterial({color:black}));
  ring.rotation.set(k===1?PI/2:0,k===2?PI/2:0,.2);g.add(ring)
 }
 scene.add(g);ao(bx,mid+.069,bs,.58,.56);
 let start=-10;
 action(bx,mid+1.55,bs,'拍一下篮球',()=>{start=t;Sound.ball(bx,bs,1)},4);
 animated.push(()=>{const n=t-start;g.position.y=mid+.2+(n>1.8?0:Math.abs(Math.sin(n*PI/.6))*1.6*Math.max(0,1-n/1.8))});
 seed=prevSeed
}

function lowerFlagDeck(X){
 const y=plazaY;
 const stage=y+1.08;
 box(X,y+.54,84,8.88,1.08,4.02,0xb4ada0,M.ashlar);
 box(X,stage-.078,84,9.01,.156,4.11,0xe6dcd1,M.steps);
 floor(X,83.995,8.89,4.04,stage);
 for(let i=0;i<6;i++){
  let z=79.96+i*.34,h=.18*(i+1);
  box(X,y+h*.5,z+.17,3.86,h,.341,0xc7c3b8,M.steps);
  floor(X,z+.17,3.86,.341,y+h)
 }
 for(let k of [-1,1]){
  let x=X+k*4.37;
  railing(x,81.998,stage,x,85.86,stage,4);
  railing(x,82,stage,X+2*k,82,stage,3);
  block(x-k*1.229,y+.54,81.998,2.47,1.14,.21)
 }
 tube(X,stage+6.83,83.96,.087,13.66,0xf1f3f5,M.metal,.05);
 block(X,stage+.64,83.96,.83,1.29,.83);
 box(X,stage+.18,83.96,.85,.36,.85,0xe0dbce,M.marble);
 const flag=texture(300,200,g=>{
  g.fillStyle='#db231c';g.fillRect(0,0,300,200);
  for(let [x,b,r] of [[50,50,30],[100,20,10],[120,40,10],[120,70,10],[100,90,10]]){
   g.fillStyle='#ffde3b';g.beginPath();
   for(let i=0;i<10;i++){let a=i*PI/5+(x===50?-PI/2:Math.atan2(50-b,50-x)),R=i%2?r*.382:r;g.lineTo(x+R*Math.cos(a),b+R*Math.sin(a))}g.fill()
  }
 });
 tube(X,stage+13.66,83.96,.085,.15,0xe1ded7,M.metal,.077,12);
 add(sphere,X,stage+13.784,83.96,.094,.094,.094,0xc6b17a,M.metal);
 bar(X+.08,stage+1.34,83.96,X+.08,stage+13.527,83.96,.009,0xe5d7ca,M.rail);
 const g=new T.PlaneGeometry(2.94,1.96,30,12),p=g.attributes.position,uv=g.attributes.uv;
 function ripple(o,t){
  for(let i=0;i<p.count;i++){
   const u=uv.getX(i),v=uv.getY(i),phase=t*3.15-7.01*u+.77*v;
   const wave=.26*Math.sin(phase)+.09*Math.sin(phase*2.42+1.3*v);
   const lift=.14*Math.sin(phase+.72)-.38+.045*Math.sin(phase*2.39+v);
   p.setXYZ(i,.066+2.94*u-.24*u*u-.072*u*Math.sin(phase),1.96*(v-.5)+lift*Math.pow(u,1.35),u*wave+.118*u*u)
  }
  p.needsUpdate=true;g.computeVertexNormals()
 }
 const cloth=moving(g,new T.MeshLambertMaterial({map:flag,side:T.DoubleSide}),X,stage+12.42,83.96,ripple);
 ripple(cloth,.44);
}

const starts=[21,64,139,208],rise=7.56,stairW=9.6;
const cream=0xf9efdc,white=0xfaf8ee,blue=0x7fb6c5,steel=0xa0a9aa,red=0xaf4634,tile=0xa3452b,black=0x344049;
const decks=[[0,21],[39,64],[82,139],[157,208],[226,350]],spines=[0,0,2,79],halves=[5.1,3.7,6.98,3.9],lanes=[98,98,87,99];
const ranges=[-130,247],cuts=[[],[],[],[]];
for(let j=0;j<4;j++){
 let N=j===1?22:42,run=j===1?2:j===0?1:j===2?2:3;
 for(let i=0;i<N;i++)cuts[j].push(18/run*Math.floor(i/(N/run))+i%(N/run)*(j===1?.54:j===0?18/N:j===2?.353:.344))
}
function climbs(j,k){let h=j===1?3.6:0;for(let v of cuts[j])if(k+.0001>=v)h+=.18;else break;return h}
function splitHeight(x){return Math.min(3.6,Math.max(0,Math.ceil((11.7-Math.abs(x))/.4)*.18))}
// 一食堂右侧外梯接二食堂。踏步、扶手和落脚高度共用一组尺寸。
const diningLink={left:-47.01,right:-44.59,start:63.295,edge:75.6,flights:[64.54,70.42],n:11,run:.401};
function diningLinkHeight(s){
 const {flights,n,run}=diningLink;
 let count=0;
 for(const a of flights)if(s>=a)count+=Math.min(n,1+Math.floor((s-a)/run));
 return rise+levelH+count*(rise-levelH)/(2*n)
}
function approachHeight(x,s,feet=Infinity){
 if(x>=dishSteps35.x0&&x<diningLink.left&&s>=dishSteps35.a&&s<=dishSteps35.b)return dishSteps35.height(x,s);
 if(x>=diningLink.left&&x<=diningLink.right&&s>=diningLink.start&&s<=diningLink.edge)return diningLinkHeight(s);
 if(s<schoolEdge(x))return streetGround(x,s);
 if(x>=14&&s<drive(x).s+5)return drive(x).h;
 if(x>=14&&s<39)return rise;
 const a=Math.abs(x);
 if(s>67.54&&s<71.06&&a<=3.72&&feet<rise+3.4)return rise;
 if(s>=57+wingArc(a)&&s<64&&a<=11.7)return rise+splitHeight(x);
 if(s<21)return 0;
 if(s<39)return a<=5.102?climbs(0,s-21):s<29?0:rise;
 if(s<64)return rise;
 if(s<82)return a<=3.704?rise+climbs(1,s-64):s<75.6?rise:2*rise;
 return 2*rise
}
function balustrade(x,y,s,X,Y,S,segments=7){
 let l=Math.hypot(x-X,s-S),w=l/segments,H=(Y-y)/segments;
 let angle=Math.atan2(S-s,X-x),pitch=Math.atan2(Y-y,l);
 for(let j=0;j<=segments;j++){
 let a=mix(x,X,j/segments),b=y+H*j,c=mix(s,S,j/segments);
 box(a,b+.55,c,.218,1.11,.218,0xf7f5ef,M.marble);
 box(a,b+.14,c,.27,.28,.27,white,M.marble);tube(a,b+1.22,c,.107,.24,white,M.marble,.108,12);
 for(let i=0;i<2;i++)tube(a,b+1.11+i*.2,c,.117,.034,white,M.marble);
 if(j===segments)break;
 a+=(X-x)/(2*segments);b+=H*.5;c+=(S-s)/(2*segments);
 let f=Math.hypot(w,H);
 for(let [h,d,e] of [[.12,.24,.21],[.56,.15,.14],[.93,.14,.125]])box(a,b+h,c,f,d,e,0xfffcf2,M.marble,angle,0,pitch);
 box(a,b+.394,c,f*.49,.37,.146,0xf7f4ea,M.marble,angle,0,pitch);
 box(a,b+.76,c,.13,.34,.145,white,M.marble,angle);
 for(let k of [-1,1]){
 let m=a+(X-x)/segments*.362*k,n=c+(S-s)/segments*.362*k;
 box(m,b+.367+k*H*.362,n,w*.126,.31,.13,white,M.marble,angle,0,pitch)
 }
 add(new T.CylinderGeometry(.194,.194,.173,16),a,b+.378,c,1,1,1,0xcac1b1,M.marble,angle,PI/2);
 add(new T.CylinderGeometry(.157,.157,.193,16),a,b+.378,c,1,1,1,white,M.marble,angle,PI/2);
 block(a,b+.55,c,Math.abs(x-X)/segments+.09,1.3+Math.abs(H),Math.abs(s-S)/segments+.09)
 }
}
function wingArc(a){return .038*sat(a-3.7,0,8)**2}
function drive(x){const t=sat((x-14)/84);return {s:13.3+22.1*t*t,h:t*rise}}
function splitStair(){
 let y=rise;
 box(0,y+1.8,60.5,7.4,3.6,7,white,M.marble);
 box(0,y+3.577,60.5,7.4,.06,7,0xe3ddd3,M.paver);
 block(0,y+1.84,57,7.4,3.68,.16);
 // 中间为浮雕与浅池，左右两股转向中轴
 block(0,y+.23,55.46,15.3,.46,3.09);
 box(0,y+.186,54.05,15.15,.364,.272,0xcdcabe,M.marble);
 for(let i=-6;i<=6;i++){
  const x=i*1.164;
  box(x,y+.394,54.05,1.16,.071,.299,i%3===0?0xddd8cd:0xe1ded4,M.marble);
  box(x,y+.435,54.05,1.16,.012,.276,0xebe7dc,M.marble);
  for(let k of [-1,1])box(x,y+.429,54.05+k*.141,1.16,.016,.016,0xe0dcd1,M.marble,0,k*.785);
  box(x,y+.042,53.911,1.16,.084,.008,0xaba89e,M.rough)
 }
 for(let i=0;i<38;i++){
  let x=-7.4+i*.4,a=57.18-2.99*(x/7.6)**6;
  let f=X=>57.18-2.99*(X/7.6)**6,l=x-.2,r=x+.2,H=y+.39;
  sheet([[l,H,54.16],[r,H,54.16],[r,H,f(r)],[l,H,f(l)]],M.water,0xe7eef2,[l/4,13.54,r/4,13.54,r/4,f(r)/4,l/4,f(l)/4]);
  sheet([[l,y+.08,54.16],[r,y+.08,54.16],[r,y+.08,f(r)],[l,y+.08,f(l)]],M.slate,0x969c9a,[l/3,18.053,r/3,18.053,r/3,f(r)/3,l/3,f(l)/3]);
  sheet([[l,y+.035,f(l)],[r,y+.035,f(r)],[r,y+.432,f(r)],[l,y+.432,f(l)]],M.marble,0xb6b3a6,[l/2,0,r/2,0,r/2,.19,l/2,.19]);
  bar(x-.201,y+.42,f(x-.201),x+.201,y+.42,f(x+.201),.12,0xe6e4da,M.marble)
 }
 for(let k of [-1,1])box(k*7.61,y+.228,54.21,.21,.442,.53,white,M.marble);
 box(0,y+1.97,56.93,6.15,2.8,.22,0xb5c5ac,M.rough);
 for(let i=0;i<85;i++){
 let x=-2.93+i*.069, h=1.72+.36*Math.sin(i*.097)+.31*Math.sin(i*.2)+.19*Math.sin(i*.49)+.087*Math.cos(i*.65);
 box(x,y+1.11+(h-1)/2,56.809,.07,h-1,.055,0xb1c3ac,M.marble)
 }
 for(let j=0;j<4;j++)for(let i=0;i<18;i++){
 let x=-2.88+i*.32;
 const h=n=>y+.83+.088*Math.sin(2.1*n+j)+.195*j;
 bar(x,h(x),56.75,x+.32,h(x+.32),56.75,.028,0xe1debf,M.marble)
 }
 balustrade(-3.7,y+3.6,57,3.7,y+3.6,57,4);
 for(let k of [-1,1]){
 for(let i=0;i<20;i++){
 let x=k*(11.5-.4*i),h=.18*(i+1);
 let sag=wingArc(Math.abs(x));
 box(x,y+h/2,60.5+sag*.5,.4,h,7-sag,0xe4ded5,M.marble);
 box(x,y+h-.042,60.5+sag*.5,.401,.085,6.92-sag,0xd8d3c9,M.steps)
 }
 balustrade(k*11.7,y,63.9,k*3.7,y+3.6,63.9,5);
 for(let i=0;i<4;i++){let a=11.7-2*i;balustrade(k*a,y+.9*i,57+wingArc(a),k*(a-2),y+.9*(i+1),57+wingArc(a-2),1)}
 }
}
function entranceTerrain(){
 nieer();
 // 南门建筑以门洞为局部原点，两个台地沿进校长阶排列。
 for(let j=0;j<2;j++){
  const [a,b]=decks[j],y=rise*j,A=0,r=halves[j];
  for(let k of [-1,1]){
   const l=k===-1?-110:r,R=k===-1?-r:j===0?14:72;
   const edge=j?75.6:29;
   box((l+R)/2,y-5.02,(a+edge)/2,R-l,10,edge-a,0x938270,M.stone);
   box((l+R)/2,y-.06,(a+edge)/2,R-l,.12,edge-a,0xbdb9ae,M.paver);
   const topEnd=j===1&&k===1?45.5:R;
   box((l+topEnd)/2,y+rise-4.1,(edge+b+18)/2,topEnd-l,8.16,b+18-edge,0x9b8770,M.clinker);
   const turf=()=>box((l+topEnd)/2,y+rise-.06,(edge+b+18)/2,topEnd-l,.12,b+18-edge,0x627243,M.grass);
   if(j===1&&k===-1)clearLanding35(turf);else turf();
   // 在两食堂连通梯的上口分开压顶和护栏。
   for(const [L,H] of j===1&&k===-1?[[l,diningLink.left],[diningLink.right,R]]:[[l,topEnd]]){
    box((L+H)/2,y+rise+.03,edge+.15,H-L,.17,.4,0xbdb5a7,M.rough);
    railing(L,edge+.13,y+rise,H,edge+.13,y+rise,Math.ceil((H-L)/3),0xbac0ba,1.08,false)
   }
  }
  box(0,y-4.02,(a+b)/2,2*r,8,b-a,0x928877,M.stone);
  box(0,y-.049,(a+b)/2,2*r,.098,b-a,0xc1bdb5,M.paver);
  if(j===1)box(0,y-4.005,69.8,2*r,8,11.6,0x978780,M.rough);
 for(let [i,k] of cuts[j].entries()){
 let d=(cuts[j][i+1]??18)-k,h=climbs(j,k),s=b+k+d/2;
 const bottom=j===1?h-.244:0;
 box(A,y+(h+bottom)/2-.05,s,r*2,h+.1-bottom,d+.002,j===1?0xe2dbcd:0xcec7bb,M.steps);
 box(A,y+h-.024,b+k+.026,r*2,.044,.06,j===0?0xbdb5af:j===2?0xaba8a0:0xe5e0da,M.marble);
 if(j===2&&(i===0||i===21||i===41))box(A,y+h-.093,b+k-.012,r*2,.15,.026,0xffd23f,M.steps);
 if(j===0)for(let a of [-1,1])box(a*(r-.76),y+h+.005,s,1.5,.012,d,0xd3c8bd,M.rough)
 }
 for(let k of [-1,1]){
 let X=A+r*k;
 if(j===1){
 for(let i=0;i<2;i++){
 let h=y+3.6+1.98*i,s=b+i*9;
 balustrade(X,h,s,X,h+1.98,s+5.94,4);balustrade(X,h+1.98,s+5.94,X,h+1.98,s+9,2)}
 }else{
 for(let i=0;i<18;i++){
 let v=climbs(j,i+.5),s=b+i+.5;
 solid(X+k*.19,y+v*.5+.12,s,.39,v+.45,1.03,0x969584,M.marble);
 trimHedge(X+k*.208,y+v+.323,s,.478,.32,1.06,0x607338)
 }}
 }
 }

 // 校医院后面切开的部分由 clinicTerraces 和弯坡共同封边。
 for(const [a,b,c,d] of [[-110,45.5,82,114],[45.5,72,96,114]]){
  box((a+b)/2,7.5,(c+d)/2,b-a,15.1,d-c,0x988571,M.stone);
  box((a+b)/2,2*rise-.06,(c+d)/2,b-a,.12,d-c,0xbdb6a8,M.paver)
 }
 splitStair();stoneBridge();driveWay();campusShelter();plantedBanks()
}
function lamp(x,s,y=ground(x,s)){
 tube(x,y+2.62,s,.102,5.24,0x374852,M.metal,.057);tube(x,y+.42,s,.17,.84,0x2c373e);
 tube(x,y+5.02,s,.38,.14,0x323b43);tube(x,y+5.35,s,.235,.57,0xffffff,M.lit,.31);
 tube(x,y+5.69,s,.44,.21,0x37454a,M.metal,.12);tube(x,y+5.88,s,.05,.19,0x293740);
 block(x,y+2.55,s,.24,5.1,.24);ao(x,y,s,1.9,1.9);
 plate(x,y+.032,s,10,10,0xffffff,M.pool);
 if(!lamp.mat)lamp.mat=new T.SpriteMaterial({map:M.pool.map,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 let sp=new T.Sprite(lamp.mat);sp.position.set(x,y+5.35,-s);sp.scale.set(3,3,1);scene.add(sp);glows.push(sp)
}
function notice(x,y,s,j){
 solid(x,y+1.55,s,5.08,1.81,.26,0x293d44,M.metal);
 for(let k of [-2.1,2.1])tube(x+k,y+1.29,s,.091,2.58,steel);
 box(x,y+2.58,s,5.6,.13,.85,0x516c6b,M.metal,0,.09);
 panel(x,y+1.55,s-.135,4.93,1.68,(g,w,h)=>{
 g.fillStyle='#f8edd8';g.fillRect(0,0,w,h);g.fillStyle=['#a03629','#205572','#376458','#3c628b'][j];g.fillRect(0,0,w,81);
 type(g,['校园宣传栏  ·  党建文化','书香校园  ·  传统文化','社团风采  ·  艺术节','校园科技节  ·  探索'][j],w/2,41,43,'#fffae8');
 for(let i=0;i<4;i++){
 let a=24+i*250;g.fillStyle=['#e4b265','#7eaba1','#aac1cc','#d98c71'][i];g.fillRect(a,103,225,116);
 g.fillStyle='#f6eaca';g.beginPath();g.arc(a+156,146,28,0,TAU);g.fill();
 for(let k=0;k<6;k++){g.fillStyle='#786855';g.fillRect(a,242+k*15,rand(140,220),4)}
 }},0,false,1024,350)
}
function bike(x,y,s){
 const tire=new T.TorusGeometry(.35,.035,6,30);
 for(let u of [-.59,.59]){
 add(tire,x+u,y+.37,s,1,1,1,0x242b2e,M.base);
 for(let i=0;i<5;i++)bar(x+u-.34*Math.cos(i*.63),y+.37-.34*Math.sin(i*.63),s,x+u+.34*Math.cos(i*.63),y+.37+.34*Math.sin(i*.63),s,.009,steel,M.detail)
 }
 let c=pick([0x458b9c,0x93362c,0x475355]);
 for(let [a,b,d,e] of [[-.59,.37,-.22,.88],[-.59,.37,.04,.38],[.04,.38,-.22,.88],[.04,.38,.38,.88],[.59,.37,.34,1.13],[.38,.88,-.22,.88]])bar(x+a,y+b,s,x+d,y+e,s,.03,c);
 box(x-.21,y+.93,s,.3,.07,.16,black);box(x+.34,y+1.11,s,.075,.042,.56,black);ao(x,y,s,2.4,.63)
}

function plaque(x,y,s,w,h,txt,c='#1c2020',bg='#d0b187'){
 panel(x,y,s,w,h,(g,W,H)=>{
 let grad=g.createLinearGradient(0,0,0,H);grad.addColorStop(0,'#f9f3df');grad.addColorStop(.46,bg);grad.addColorStop(1,'#897456');g.fillStyle=grad;g.fillRect(0,0,W,H);
 let a=[...txt];a.forEach((v,j)=>type(g,v,W/2,51+(H-102)*j/(a.length-1),Math.min(78,920/a.length),c,song,700))
 },0,false,112,1024)
}
function gate(){
 let pink=0xf5e6e3,trim=0xb7b2ae,G=0xc5c6c1;
 schoolBoundary();
 // 聂耳东路一侧近景是浅赭色台墙和带尖顶的白色栏杆。
 const spindle=new T.LatheGeometry([[.092,0],[.092,.11],[.068,.16],[.057,.59],[.083,.62],[.083,.679],[.06,.69],[.092,.726],[.092,.778],[.046,.85],[.001,.935]].map(([r,y])=>new T.Vector2(r,y)),8);
 for(let x=15;x<110;x+=5){
 if(x<50){
  solid(-x-2.5,.757,0,5,1.516,.532,0xd8bf9f,M.stone);
  box(-x-2.5,1.543,0,5,.103,.573,0xf2debb,M.rough);
  for(let j=1;j<17;j++)add(spindle,-x-j*5/17,1.582,0,1,1,1,white,M.wall);
  for(let y of [1.79,2.17])box(-x-2.5,y,0,5,.053,.09,white,M.metal);
  block(-x-2.5,2.035,0,5,.963,.14);
  tube(-x,2.135,0,.171,1.156,white,M.wall,.131,12);
  for(let y of [1.643,2.676])tube(-x,y,0,.225,.108,cream,M.rough,.229,12);
  if(x%10===5){
   tube(-x,2.865,0,.092,.295,black,M.metal);
   tube(-x,3.148,0,.152,.357,0xf5ecce,M.glass,.209,6);
   tube(-x,3.404,0,.261,.155,black,M.metal,.06,6);
   for(let j=0;j<6;j++){
    const a=j*PI/3;
    bar(-x+.152*Math.cos(a),2.975,.152*Math.sin(a),-x+.209*Math.cos(a),3.332,.209*Math.sin(a),.012,black,M.metal)
   }
  }
  continue
 }
 const k=-1;
 let X=k*x;solid(X,1.25,0,.42,2.5,.65,0xd5c2a4,M.stone);box(X,2.55,0,.61,.12,.71,cream);
 solid(X+2.5*k,.43,0,4.98,.86,.47,0xcebca8,M.stone);
 for(let j=1;j<17;j++)box(X+k*j*.297,1.53,0,.04,1.54,.045,black,M.metal);
 for(let y of [1.1,2.11])box(X+2.5*k,y,0,5,.07,.1,black,M.metal);
 block(X+2.5*k,1.5,0,5,1.45,.1)
 }
 // 以旧合影中左右门柱内缘为基准，门洞净高 / 净宽约为 0.64。
 // 门轨、路面与通道不变，主梁、侧梁和门扇从同一标高计算。
 const clear=5.50,faceH=1.39,beamW=10.73,lintel=clear+faceH*.5,top=clear+faceH;
 const walkClear=clear-.922;
 solid(-4.84,top/2,0,1.19,top,1.08,pink,M.gateStone);
 solid(4.73,lintel/2,0,.98,lintel,1.08,pink,M.gateStone);
 solid(-.061,lintel,0,beamW,faceH,1.41,pink,M.gateStone);
 box(-4.88,top+.09,0,1.23,.324,.99,pink,M.gateStone);
 solid(6.83,walkClear+.412,0,4.75,.824,1.01,pink,M.gateStone);
 solid(8.41,(walkClear+.082)/2,0,1.54,walkClear+.082,1,pink,M.gateStone);
 solid(-7.21,2.115,.13,3.71,4.23,.89,pink,M.gateStone);
 solid(-8.44,5.23,.12,1.29,2.06,.9,pink,M.gateStone);
 solid(-7.11,top-.39,.11,4.57,.893,.97,pink,M.gateStone);
 box(-8.55,top+.082,.13,1.74,.343,.93,pink,M.gateStone);
 // 侧门压顶与阴角。门洞下缘沿一条水平线收口。
 for(const k of [-1,1]){
  box(6.87,walkClear+.013,k*.507,4.599,.031,.025,0xa5998d,M.rough);
  box(-6.63,top-.822,k*.482+.11,2.421,.031,.031,0xaa9d92,M.rough)
 }
 box(6.86,walkClear+.835,0,4.787,.036,1.067,0xf5ece3,M.marble);
 for(let k of [-1,1]){
 solid(k*12,1.53,.13,6.3,3.06,.53,k<0?0xf5e9df:0xefe0d7,M.wall);
 if(k<0){
  for(let i=0;i<5;i++)box(-9.56-i*1.11,1.28+(i%2)*.57,-.216,.633,.89,.214,i%2?0xf4dcc2:cream,M.gateStone);
  continue
 }
 for(let i=0;i<9;i++){
 let x=(9.34+.63*i)*k;
 add(new T.CylinderGeometry(.27,.27,.102,22),x,.8+(i%3)*.83,-.18,1,1,1,i%2?0x91adba:cream,M.wall,0,PI/2);

 }
 }
 for(let i=0;i<5;i++)for(let x of [-8.39,-4.9]){
 const w=i===3?.426:.914,h=i===3?.748:.446;
 const dy=.628+i*1.018;
 box(x,dy,x<-6?-.418:-.648,w,h,.224,trim,M.wall);
 box(x,dy+h*.5-.002,x<-6?-.442:-.679,w+.016,.012,.188,0xc9c3bc,M.rough)
 }
 gateScript(lintel,beamW,faceH);
 for(let i=0;i<3;i++){
 let x=7.97+i*.541;
 box(x,2.535,-.554,.496,2.94,.09,G,M.metal);
 plaque(x,2.535,-.604,.477,2.91,['中共玉溪师范学院附属中学委员会','玉溪师范学院附属中学','玉溪师范学院附属中学教育集团'][i],i?'#16191d':'#903d31')
 }
 panel(-6.23,1.78,-.335,.79,.94,(g,w,h)=>{g.fillStyle='#175782';g.fillRect(0,0,w,h);g.strokeStyle='#faf6df';g.lineWidth=3;g.strokeRect(8,9,w-16,h-18);type(g,'聂耳东路',w/2,61,43,'white');type(g,'5',w/2,203,166,'white','Arial')},0,true,290,346);
 sign(-6.28,.79,-.49,2.27,.47,'平安校园　文明出行','#1c5c84');
 // 门柱石板分缝和门楣下沿的滴水槽。
 for(const [x,w,h,s] of [[-4.84,1.192,clear,-.543],[4.73,.982,walkClear,-.543],[-7.21,3.713,4.20,-.318]]){
  for(let i=1;i<h/1.034;i++){
   box(x,i*1.034,s,w,.009,.009,0xb4a8a1,M.rough)
  }
  box(x,.057,s,w,.114,.019,0xaa9587,M.rough);
 }
 for(let i=1;i<9;i++)box(-.061-beamW/2+i*beamW/9,lintel,-.707,.006,faceH-.014,.007,0xc7bab2,M.rough);
 for(const k of [-1,1]){
  box(-.061,clear+.006,.649*k,beamW-.018,.021,.031,0x937d74,M.metal);
  box(-.061,top-.033,.697*k,beamW+.027,.044,.048,0xe1d8d0,M.rough)
 }
 box(-.061,top+.014,0,beamW+.056,.036,1.468,0xe7dfd6,M.rough);
 // 滑动大门在同一条地轨上。侧门使用合页。
 box(.007,.007,0,8.49,.021,.152,0x545455,M.metal);
 box(.007,.023,0,8.49,.014,.048,0x9b9286,M.metal);
 for(let a of [-4.047,-2.509,-.826,3.723,4.097]){
  const wheel=new T.CylinderGeometry(.098,.098,.057,16);
  add(wheel,a,.126,0,1,1,1,0x4e4640,M.metal,0,PI/2);
  for(let k of [-1,1]){
   box(a,.186,.043*k,.137,.17,.021,0xafa99e,M.metal);
   add(wheel,a,.129,.059*k,.241,.244,.241,0x64594e,M.metal,0,PI/2);
  }
 }
 for(let x of [-.715,3.617]){
  box(x,1.263,-.066,.123,.302,.074,0x8e8d87,M.metal);
  box(x,1.247,-.116,.043,.064,.042,0x393535,M.metal);
  for(let k of [-1,1])box(x,1.074+k*.132,-.159,.035,.033,.15,0x95958f,M.metal);
  tube(x,1.073,-.226,.023,.29,0xbbbab6,M.metal,.023,12)
 }
 for(const h of [.487,2.10,walkClear-.374])tube(7.604,h,0,.046,.167,0xaba299,M.metal,.046,12);
 // 门扇分区复原，六角花格夹在上下两道扁钢之间。底轮、拉手沿用原标高。
 for(const [a,w,h] of [[-4.22,3.54,clear*.786],[3.58,.67,clear*.786],[5.24,2.37,walkClear-.068]]){
  block(a+w/2,h/2,0,w,h,.17);
  const x=a+w*.5,low=.223,mid=h*.555,high=h-.724,web=h-.041,span=h-.21;
  for(const t of [low,.548,1.45,mid-.174,mid+.174,high,web])box(x,t,0,w,.047,.083,G,M.metal);
  const bars=Math.round(w/.174);
  for(let i=1;i<bars;i++){
   const X=a+w*i/bars;
   for(const [b,e] of [[.538,mid-.168],[mid+.164,high]])box(X,(b+e)*.5,0,.032,e-b,.066,i%5===1?0xaaaead:G,M.metal);
   box(X,.231,-.057,.049,.044,.012,0x95958c,M.metal)
  }
  for(let i=0,n=Math.ceil(w/1.775);i<=n;i++)box(a+.028+(w-.056)*i/n,.162+span/2,-.004,.063,span,.112,G,M.metal);
  box(x,.193,0,w,.071,.11,0xb0a99d,M.metal);
  const ring=new T.RingGeometry(.157,.193,6);
  for(const z of [.382,mid,high+.174,web-.173]){
   const n=Math.max(2,Math.round(w/.363));
   for(let i=0;i<n;i++){
    const u=a+w*(i+.5)/n;
    for(const k of [-1,1])add(ring,u,z,k*.017,w/n/.372,1,1,0xe1e1d8,M.metal,k===1?PI:0)
   }
  }
 }
 // 保留门内隔离栏和抬起的道闸，门外留出通行空间。
 for(let y of [.14,.94])box(-1.42,y,5,.064,.064,9.6,white,M.metal);
 for(let i=0;i<47;i++)box(-1.42,.51,.3+i*.207,.038,.85,.041,white,M.metal);
 block(-1.42,.5,5,.1,1,9.6);
 solid(3.94,.64,8,.57,1.28,.57,0xf3a432,M.metal);
 box(3.56,3.36,8,.11,4.5,.12,white);for(let i=0;i<6;i++)box(3.56,1.52+i*.7,8,.127,.283,.129,red);
 for(let i=0;i<3;i++){solid(5.66+i*.74,.51,2.3,.26,1.02,1.22,steel,M.metal);box(5.66+i*.74,1.17,1.96,.2,.32,.12,black)}
 solid(12.2,2.54,4.2,7.7,5.08,7.2,0xfff8d4,M.wall);
 box(12.2,4.96,4.2,8.5,.39,7.85,0xfcf9df,M.wall);
 for(let h of [2.89,3.21])box(12.2,h,4.2,7.77,.223,7.31,0x21457a);
 box(12.2,3.92,.51,5.82,1.04,.17,0x80989b,M.glass);
 box(8.31,1.88,4.2,.16,1.46,6,0xabcbd3,M.glass);
 for(let j=-13;j<=13;j++)box(12.2+j*.22,3.91,.38,.031,1.14,.032,white);
 for(let z=1;z<=7;z+=.2)box(8.21,1.9,z,.048,1.54,.043,white);
 for(let k of [0,1]){let z=.61+k*7;bar(8.3,6,z,16,6,z,.042,white);for(let x=8.3;x<16;x+=.22)box(x,5.52,z,.033,.94,.042,white)}
 ao(-7,0,0,16,5);ao(8,0,0,15,6);
}
function cedar(x,y,s,h){
 const phase=x*1.26+s*7.18,r=h*(.0193+.0026*Math.cos(phase));
 const dx=.013*h*Math.sin(phase),ds=.014*h*Math.cos(phase);
 const stem=(u,w)=>[x+dx*Math.sin(u*5),y+h*u,-s-ds*Math.sin(u*4.2),r*w];
 barkTube32([[x,y-.26,-s,r*1.36],[x,y+.08,-s,r*1.26],stem(.047,1.05),
  stem(1.084/h,.972),stem(1.108/h,.971),stem(.226,.84),stem(.363,.737),stem(.51,.613),
  stem(.644,.49),stem(.78,.345),stem(.92,.198),stem(1,.068)],13,395,phase,3,true);
 block(x,y+h*.36,s,h*.043,h*.72,h*.043);ao(x,y,s,11,10);
 const canopy=tree50('cedar',x,y,s,h,0x405930);
 const reach50=.96+.13*Math.cos(phase*2.013);
 for(let i=0;i<41;i++){
  const t=i/41,r=h*rand(.185,.30)*Math.pow(1-t,.68)*reach50;
  const a=phase+i*2.39996+.23*Math.sin(i*3.7+phase);
  const u=.236+.748*t+.017*Math.sin(a),origin=stem(u,1),z=origin[1];
  const X=origin[0]+r*Math.cos(a),S=-origin[2]+r*Math.sin(a),H=z+r*rand(-.25,.11)+.087*h*t*t*t;
  const R=.082-.051*t;
  const knee=[mix(origin[0],X,.52)+r*.046*Math.sin(a),mix(z,H,.55)-r*.073,
              mix(origin[2],-S,.52)+r*.046*Math.cos(a),R*.66];
  barkTube32([[origin[0],z,origin[2],R],knee,[X,H,-S,R*.21]],5,124,a);
  for(let k of [.55,1]){
   const m=k===1?X:knee[0],q=k===1?S:-knee[2],Z=k===1?H:knee[1];
   const tone=pick([.93,1.12,.96,.84]),pitch=rand(-.18,.14),roll=rand(-.25,.25);
   const W=(r*.32+.32)*(.94+.13*Math.cos(a));
   canopy.shoot([m,Z,-q],-a,pitch+.62*t*t,W*1.18,tone*(.74+.55*t),1.14,roll);
   for(let sign of [-1,1]){
    const b=a+sign*(1.02+.38*Math.cos(phase+7.2*i)),l=(r*.31+.09)*(1+.18*Math.sin(b));
    const X1=m+l*Math.cos(b),S1=q+l*Math.sin(b),H1=Z+l*(.12+.33*Math.sin(a+sign));
    barkTube32([[m,Z,-q,R*.23],[X1,H1,-S1,R*.063]],3,76,b);
    canopy.shoot([X1,H1,-S1],-b+.49*sign,pitch-.16+.73*t*t+.14*Math.sin(a),W*.96,tone*(.85+.53*t),1.08,roll)
   }
  }
 }
}
function garden(){
 const gardenSeed=seed;seed=120481;
 streetTree(-13.8,0,-5.37,14.13,2);streetTree(15,0,-6.5,13.89,2);
 seed=gardenSeed;for(let j=0;j<3908;j++)rnd();
 for(let k of [-1,1]){
  tree(k*11.1,k>0?16.81:6.8,12.9,0x567031,2);
  tree(k*16.51,k>0?6.42:8.7,10.4,0x65863f,1)
 }
 for(let k of [-1,1]){
  let x=k*9.89;
  box(x,.082,19.54,6.75,.17,1.16,0xaaa190,M.ashlar);
  trimHedge(x,.154,19.54,6.57,.53,1.04,0x506333)
 }
 for(let x of [-12,-20,-31])tree(x===-12?-15.3:x,x===-12?19.72:16.87,rand(9,12),undefined,2);
 for(let k of [-1,1]){
 for(let i=0;i<5;i++){const s=19.1+i*4.2,x=k*(7.56+rnd()),h=rand(8,12);
  // The two upper pairs root on the terrace behind the white railing.
  tree(x,s,h*(s>29?.74:1),undefined,1,s>29?rise:0)}
 for(let j=0;j<6;j++){
 let x=k*(7.5+j*6.8);if(k===1&&j===5)continue;
 tree(x,42,rand(6.8,9.5),undefined,1);
 if(k===-1)sign(x,9.26,40.2,1.81,1.1,['爱国','敬业','诚信','友善','文明','和谐'][j],'#8d3034','#ffedd9',0,true);
 if(j!==0)hedge(x,7.56,40.18,6.76,1.23);
 }
 for(let x=7.32;x<49;x+=7.4)cedar(k*x,15.12,82.18+rand(-1.6,1.32),rand(10.1,13.53));
 for(let z of [45,84])lamp(k*8.39,z);
 if(k===1)for(let s of [18,47,85])for(let x of [-64,68])if(x===-64&&s===85){
  clearLanding35(()=>lamp(x,s));scene.remove(glows.pop())
 }else if(x<0||s!==18&&s!==128)lamp(x,x===68&&s===85?94:s);
 }
 for(let x of [-48,-40,-31,-18,-10,9,18,31,42,62])tree(x,89,rand(7,10.4),undefined,1);
 for(let x of [-68,-74])for(let z of [93]){if(z>=132&&x>0||z===159&&Math.abs(x-2)<12)continue;bush(z===80&&x===66?69:x,ground(x,z),z,1.7)}
 for(let x of [-1.55,1.55]){let y=rise*2;tube(x,y+.091,83,.42,.18,white,M.marble,.35,20);add(sphere,x,y+.505,83,.37,.37,.37,0xdbd2c2,M.rough);block(x,y+.44,83,.68,.88,.68)}
 for(let j=0;j<4;j++){let x=[-11,-21,15,12][j],s=[12,45,90,162][j];if(j===3)continue;if(!j){x=-12.23;s=9.71}notice(x,rise*j,s,j);action(x,rise*j+1.5,s-1.4,'阅读宣传栏',()=>openPanel('source'))}
 for(let n=0;n<9;n++)bike(19+2.37*n,rise,59.1);
 block(28.49,rise+.51,59.1,21,1.02,.67);
 for(let x of [17.7,28.6,39])tube(x,rise+1.45,60.3,.071,2.9,black);box(28.5,rise+2.78,59.38,22.78,.15,4.44,0x5b90ac,M.metal,0,.125);

 for(let z of [7,17,41,47,53,81,86,91]){leaves(0,ground(0,z)+.008,z,11,4,54);if(z>37)leaves(19,ground(19,z)+.008,z,14,4,44)}
 leaves(-6,0,-7,19,12,94);
 for(let z of [3,11])for(let x of [-5,6])ao(x,0,z,6,4);
}


// 靠近人眼的场景细节与路面排水
function streetDetails(){
 const oldSeed=seed,fallen=new T.SphereGeometry(1,4,2);seed=201115;
 let grass=new T.BufferGeometry();
 grass.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.17,.66,-.1,-.21,.66,-.1,.16,1,-.47],3));
 grass.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.9,.66,.1,.66,.5,1],2));grass.setIndex([0,1,2,0,2,3,3,2,4]);grass.computeVertexNormals();
 const blade=setMat(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),{fine:true,nocast:true});
 for(let v of [-14.4,14.43])for(let x of [-24,-11.7,-4.23,3.38,11.54,24]){
 if(v>0&&x>=14||v<0&&Math.abs(x)<10)continue;
 const z=v>0?v:roadAxis(x)+7.6*roadStretch(x),Y=v>0?0:streetY(x);
 const p=v<0?streetTilt(x):0;
 box(x,Y-.006,z,1.16,.027,.411,0x2e302e,M.metal,0,0,p);
 for(let i=-10;i<=10;i++)box(x+i*.053,Y+.011+i*.053*Math.tan(p),z,.025,.016,.416,0x737169,M.metal,0,0,p);
 for(let k of [-1,1])box(x,Y+.011,z+k*.193,1.2,.018,.037,0x86857e,M.metal,0,0,p)
 }
 for(let x of [-13.8,15]){
 let s=x<0?-5.37:-6.5;
 box(x,.038,s,2.76,.081,2.76,0x5d5338,M.grass);
 for(let k of [-1,1]){
 box(x+k*1.43,.085,s,.157,.21,3,0xc3b8a5,M.rough);
 box(x,.085,s+k*1.43,2.76,.21,.157,0xc3b8a5,M.rough)
 }
 for(let i=0;i<16;i++)bush(x+rand(-1.02,1.02),.06,s+rand(-1.05,1.05),rand(.22,.52))
 }
 for(let x of [-11.25,12.19]){
 if(x<0){
  const prev=seed;seed=1147;
  const a=-10.224,z=-1.06,flower=new T.IcosahedronGeometry(1,0);
  flower.userData.viewRange=54;
  solid(a,.242,z,9.44,.484,1.22,0xb7a590,M.rough);
  box(a,.494,z,9.51,.076,1.26,0xd8c7b3,M.rough);
  box(a,.532,z,9.27,.041,1.058,0x645434,M.grass);
  for(let j=0;j<3;j++)trimHedge(a+(j-1)*3.044,.524,z,3.119,.347,1.035,0x657837);
  for(let j=0;j<48;j++){
   const xx=a+(j%24-11.5)*.386,zz=z+(j<24?-.223:.223),r=rand(.467,.591);
   bush(xx,.704,zz,r,pick([0x597329,0x647828,0x799136]));
   recordBloom33(xx,.698+r*.66-.072,zz,.31,.30,7,6);
   for(let i=0;i<8;i++){
    const dx=rand(-.161,.161),dz=rand(-.151,.151),y=.698+r*.66-2.46*(dx*dx+dz*dz),size=rand(.034,.062);
    hideBloom33(flower,xx+dx,y,zz+dz,size,size*.807,size,pick([0xf5c029,0xffdf30,0xffed62,0xfcd03b]),M.detail,i)
   }
  }
  seed=prev;continue
 }
 let s=-.855;
 solid(x,.283,s,4.83,.566,1.11,0xbba891,M.marble);
 box(x,.586,s,4.98,.093,1.24,0xc7b7a5,M.rough);box(x,.643,s,4.69,.048,1.04,0x5d4534,M.grass);
 for(let i=0;i<17;i++){let X=x-2.16+i*.27;bush(X,.691,s,.52,0x678146)}
 flowers(x,.937,s,4.2,.87)
 }
 for(let [x,s] of [[-10.5,-3],[6,-7],[11,-3],[-7.7,12.5],[6.6,14],[1.1,42],[-4,44],[2,81],[7,89],[51,89],[61,91],[75,92],[53,44]]){
 let y=ground(x,s);
 for(let i=0;i<138;i++){
 let X=x+rand(-2,2),S=s+rand(-1,1),z=rand(.017,.055);
 if(Math.abs(ground(X,S)-y)>.02)continue;
 add(fallen,X,y+.019,S,z,.007,z*1.7,pick([0x987835,0xa78b41,0x63391a,0xd5a453,0xb1ac65]),M.detail,rnd()*PI,rand(-.2,.2))
 }
 }
 // 石阶两边的枝条在栏杆边缘垂下
 for(let j of [-1,1])for(let i=0;i<90;i++){
 let k=rand(4.8,46),x=k*j,s=75.54,y=15.24;
 if(j<0&&x<diningLink.right+.57)x+=3.31;
 for(let m=0;m<5;m++){
 let b=rand(-.124,.124),d=rand(.29,.79);
 bar(x,y,s,x+b,y-d,s-.056,.011,0x586133,M.detail);
 add(quad,x,y-d*.51,s-.056,.52,.72,1,0x91a952,patch,.1,.07,rand(-.46,.46));
 x+=b;y-=d;s-=.056
 }}
 // 主楼门檐下的灯罩及水落管
 for(let i=0;i<4;i++)tube(-2.17+i*2.22,2*rise+3.881,89.71,.179,.066,cream,M.lit,.186,18);
 for(let x of [-42,-34,-22,15,26]){
 let y=2*rise;tube(x,y+9.45,97.26,.086,18.91,0xebe4d7,M.metal);
 for(let k=0;k<6;k++)tube(x,y+1.32+3.15*k,97.26,.111,.134,0x8c8881,M.metal);
 }
 seed=oldSeed
}


// 聂耳东路的平曲线和纵坡按航拍估计，门前留一段平坡。道路、标线和步行查询使用同一条轴线。
function roadEase(v){v=sat(v);return v*v*(3-2*v)}
// 保卫室外向内收边，弯坡与下操场共用挡墙。横断面从外到内依次为车道、人行道、校墙和窄绿带。
function schoolEdge(x){return x<=16?0:(drive(x).s-6.43)*sat((x-16)/5)}
function rimHeight(x){return drive(x).h+sat((x-103)/8)*(plazaY-rise)}
function rimDrop(x){return .68*roadEase((x-18)/19)}
function roadAxis(x){if(x< -58)return x< -180?westBeyond(x):westCurve(lowerW,-x);
 const bend=x<86?22.1*sat((x-14)/84)**2:22.1-(22.1*6/(7*84*26))*Math.max(0,112-x)**2;
 return -16.84+2.1*roadEase((-x-10)/69)+12.38*roadEase((x-14)/35)+bend-3.2*roadEase((x-128)/122)
}
function roadStretch(x){return Math.hypot(1,(roadAxis(x+1)-roadAxis(x-1))*.5)}
// 正对校内时沿街左手方向下坡。保留平曲线和门前坪，出坪后用两端竖曲线过渡，实坡度为估计值。
function streetY(x){if(x< -58)return westCurve(lowerSlopeW,-x);
 if(x>=-15.5)return 4.49*roadEase((x-16)/116);
 const r=-x-15.5;
 // 8 m 的坡顶缓和段、80 m 的主坡、22 m 的坡底缓和段。
 return -.066*(r<8?r*r/16:r<88?r-4:r<110?95-(110-r)**2/44:95)
}
function roadsideY(x){return -.106+Math.min(streetY(x),0)}
function streetTilt(x){return Math.atan2(streetY(x+.5)-streetY(x-.5),1)}

// 街景小地图的 P 位于校门对面偏西北侧，20 米比例尺量得长边约 75 米。
// 停车台的横坐标沿聂耳东路，纵坐标在校门外为负。路缘开口与通行高度共用这组数据。
const gateParking={left:-56,right:22,front:-28.75,rear:-47.25,drives:[[-52,-46],[16,22]]};
function onGateApron(x,s){
 const a=gateParking;
 return x>=a.left&&x<=a.right&&s<=a.front&&s>=a.rear
}
function lotOpening(x){return gateParking.drives.some(([a,b])=>x>=a&&x<=b)}
function streetGround(x,s){
 if(x< -58)return westFloor(x,s);
 const y=streetY(x),d=(s-roadAxis(x))/roadStretch(x);
 if(Math.abs(x)<10&&d>6.7&&d<7.29)return y-.13*(7.29-d)/.59;
 if(d<=-6.7&&d>=-7.31&&lotOpening(x))return y-.13*(7.31+d)/.61;
 if(Math.abs(d)<7)return y-.134+.087*(1-Math.abs(d)/7);
 if(x>=gateParking.left&&x<=gateParking.right&&s<gateParking.front){
  return s>=gateParking.rear?y:mix(y,roadsideY(x),sat((gateParking.rear-s)/(gateParking.rear-roadAxis(x)+109*roadStretch(x))))
 }
 if(d< -15)return mix(y,roadsideY(x),sat((-15-d)/10));
 return y
}
function schoolBoundary(){
 const prev=seed;seed=54728;
 // 校门右侧的黑色铁栏沿缓坡延伸，栏下毛石墙直接落到聂耳东路人行道。
 function row(x){
  let s=schoolEdge(x),b=streetY(x),p=rimHeight(x),h=p-rimDrop(x);
  return {x,s,b,h,p,t:drive(x).s-5}
 }
 function panel(u,v){
  const {x,s,b,h,p,t}=u,{x:X,s:S,b:B,h:H,p:P,t:T}=v;
  const w=Math.hypot(X-x,S-s),center=(x+X)*.5,front=(s+S)*.5;
  sheet([[x,b-.11,s],[X,B-.11,S],[X,H+.24,S],[x,h+.24,s]],M.clinker,0x98816a,[x/4,b/4,X/4,B/4,X/4,H/4,x/4,h/4]);
  sheet([[x,h,s],[X,H,S],[X,P,T],[x,p,t]],M.green,0x6c8746,[x/4,s/4,X/4,S/4,X/4,T/4,x/4,t/4]);
  const angle=Math.atan2(S-s,X-x),roll=Math.atan2(H-h,w);
  const lo=Math.min(b,B),hi=Math.max(h,H)+1.91;
  const cols=Math.ceil(w/.69);
  for(let i=0;i<cols;i++){
   const f=(i+.5)/cols;
   block(mix(x,X,f),(lo+hi)/2,mix(s,S,f),(X-x)/cols+.23,hi-lo,Math.abs(S-s)/cols+.23)
  }
  if(x>=149){
   box(center,(h+H)*.5+.38,front,w+.012,.79,.28,0xaf9e8b,M.stone);
   bar(x,h+1.538,s,X,H+1.538,S,.042,0x364647,M.rail);
   tube(x,h+1.115,s,.046,.91,0x354445,M.rail);
   return
  }
  box(center,(h+H)*.5+.172,front,Math.hypot(w,H-h)+.015,.34,.324,0xbead96,M.rough,angle,0,roll);
  if(Math.round(x)%4===2||x<=22){
   box(x,h+.971,s,.317,2.02,.42,0xb5a287,M.stone);
   box(x,h+1.993,s,.426,.082,.474,0xdfd9ca,M.rough)
  }
  for(let y of [.549,1.69])bar(x,h+y,s,X,H+y,S,.032,0x313937,M.rail);
  let bars=Math.ceil(w/.219);
  for(let i=0;i<bars;i++){
   let r=i/bars;
   box(mix(x,X,r),mix(h,H,r)+1.093,mix(s,S,r),.035,1.501,.038,0x243233,M.metal,angle)
  }
  if(x>=21){
   const r=rand(.64,.99),z=(t+T)*.5-.72;
   const Y=(h+H+p+P)*.25;
   const c=pick([0x587535,0x4f6a31,0x526e37,0x6f8534]);
   add(quad,center,Y+.25,z,w*1.62,.98*r,1,c,M.crown,angle,-.53,roll);
   add(quad,center+.17,Y+.32,z-.04,w*1.35,1.18*r,1,c,M.crown,angle+.073,-1.15,roll);
  }
 }
 const knots=[14,16,18,20,21,22];
 for(let x=24;x<=72;x+=2)knots.push(x);
 knots.sort((a,b)=>a-b);
 for(let i=1;i<knots.length;i++)panel(row(knots[i-1]),row(knots[i]));
 seed=prev
}
function nieer(){
 const old=seed;seed=910483;
 // 路面在中线起拱，外侧有排水沟和独立的花岗岩平缘、立缘。
 const tar=M.neRoad=setMat(coat(plates.road,1.145,.944),{reach:468,nocast:true,tag:'road'});
 surface(tar,'asphalt',.82);
 const anchors=[];
 for(let i=-58;i<=72;i+=i< -128?4:i< -10?1:2)anchors.push(i);
 anchors.push(21);anchors.sort((a,b)=>a-b);
 function strip(from,to,v1,v2,col,m,repeat=6){
  const g=new T.BufferGeometry(),p=[],uv=[],id=[];
  for(let j=0;j<anchors.length;j++){
   const x=anchors[j],mid=roadAxis(x),y=streetY(x),i=2*j;
   for(let [d,v] of [[from,v1],[to,v2]]){
    const edge=x>=gateParking.left&&x<=gateParking.right;
    const s=edge&&d===-25?gateParking.rear:edge&&d===-15?gateParking.front:
     d===null?schoolEdge(x):mid+d*roadStretch(x);
    p.push(x,edge&&d===-25?y:v===null?roadsideY(x):y+v,-s);
    uv.push(x/repeat,s/repeat)
   }
   const entry=x> -10&&x<=10&&(from>=6.49);
   const grid=x> -10&&x<=16&&(from===.103||to===-.103);
   const apron=from===-25&&x>gateParking.left&&x<=gateParking.right;
   const bevel=from>=-7.29&&to<=-6.7&&gateParking.drives.some(([l,r])=>x>l&&x<=r);
   if(j&&!entry&&!grid&&!apron&&!bevel)id.push(i-2,i,i+1,i-2,i+1,i-1)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();
  const a=g.attributes.position,n=g.attributes.normal;
  // 长条横跨多个分块，使用真实宽度确定剔除半径。
  for(let i=0;i<a.count;i++){a.setX(i,a.getX(i)/456);n.setX(i,n.getX(i)*456)}
  add(g,0,0,0,456,1,1,col,m)
 }
 strip(-109,-25,null,null,0x6b8254,M.grass,4);
 strip(-25,-15,null,0,0x65814b,M.grass,4);
 strip(-15,-7.28,0,0,0xb7b1a7,M.paver,4);
 strip(7.28,null,0,0,0xc8c1b6,M.paver,4);
 avenuePass33=1;
 for(let k of [-1,1]){
  const a=(from,to,v1,v2,col,m)=>k===1?strip(from,to,v1,v2,col,m):strip(-to,-from,v2,v1,col,m);
  a(0,6.7,-.047,-.13,0xa49fa0,tar);
  a(6.7,7,-.13,-.134,0x787772,M.rough);
  a(7,7.005,-.134,-.011,0x848177,M.rough);
  a(7.28,7.29,.006,0,0xcfc8b7,M.rough);
  a(7.005,7.04,-.011,.009,0xeee5d7,M.rough);
  a(7.04,7.28,.009,.006,0xd6cdbf,M.rough);
  a(.103,.23,-.043,-.045,0xe8bd4f,M.mark);
  a(6.49,6.59,-.122,-.123,0xe9e5dc,M.mark)
 }
 // 沿街保留人行道，两端降低路缘。停车场内侧与外侧均按道路纵坡铺装。
 avenuePass33=0;
 gateParkingLot(tar);
 avenuePass33=3;
 // 门前铺装直接接到车道上。将人行道分成两块，沿车行口两边收窄。
 const r0=roadAxis(0)+6.7,r1=roadAxis(0)+7.29;
 function paving(P,m,c,k){sheet(P,m,c,P.flatMap(([x,y,s])=>[x/k,s/k]))}
 paving([[-10,-.13,r0],[10,-.13,r0],[10,0,r1],[-10,0,r1]],tar,0xa49fa0,6);
 paving([[-10,0,r1],[10,0,r1],[7.64,0,0],[-5.46,0,0]],tar,0xb1a8a2,6);
 for(let k of [-1,1]){
  const x=k*10,x2=k<0?-5.46:7.64;
  const tri=[[x,0,r1],[x,0,r1*.5],[x,0,0],[x2,0,0]];
  paving(k>0?tri.slice(1).concat([tri[0]]):tri.reverse(),M.paver,0xc8c1b6,4);
  const lane=[[x,.009,r1],[x2,.009,0],[x2-.13*k,.009,0],[x-.13*k,.009,r1]];
  sheet(k>0?lane:lane.reverse(),M.mark,0xe6dfd2)
 }
 for(let x=-58;x<=68;x+=9){
  if(x> -14&&x<16)continue;
  const dx=3.44,angle=Math.atan2(roadAxis(x+dx)-roadAxis(x),dx);
  for(let k of [-1,1]){
   const s=roadAxis(x+dx/2)+k*3.36*roadStretch(x+dx/2);
   if(x< -10){
    const pt=(u,d)=>[u,streetY(u)-.047-.087*Math.abs(d)/7+.008,roadAxis(u)+d*roadStretch(u)];
    for(let j=0;j<4;j++){
     const a=x+j*dx/4,b=a+dx/4,d=k*3.36;
     sheet([pt(a,d-.0625),pt(b,d-.0625),pt(b,d+.0625),pt(a,d+.0625)],M.mark,0xe4e2dd)
    }
   }else box(x+dx/2,streetGround(x+dx/2,s)+.008,s,dx/Math.cos(angle),.009,.125,0xe4e2dd,M.mark,angle,0,Math.atan2(streetY(x+dx)-streetY(x),dx))
  }
 }
 // 网状禁停线随路拱分半绘制，斑马线在保卫室一侧。
 function stripe(x1,d1,x2,d2,w,c){
  const u=x2-x1,v=d2-d1,q=w*.5/Math.hypot(u,v);
  const p=[[x1+v*q,d1-u*q],[x2+v*q,d2-u*q],[x2-v*q,d2+u*q],[x1-v*q,d1+u*q]].map(([x,d])=>{
   const z=roadAxis(x)+d*roadStretch(x);
   return [x,streetGround(x,z)+.01,z]
  });
  sheet(p,M.mark,c)
 }
 for(let k of [-1,1]){
  const color=0xefbd51;
  stripe(-9.084,6.24*k,9.084,6.24*k,.17,color);
  for(let t of [-1,1]){
   stripe(9*t,0,9*t,6.24*k,.17,color);
   stripe(0,0,9*t,6.24*k,.154,color)
  }
  for(let j=0;j<6;j++)stripe(10.66,k*(.562+j*1.059),15.07,k*(.562+j*1.059),.485,0xece9df)
 }
 avenuePass33=0;
 // 西侧校墙向下延伸，挡住路面降低后露出的台基。
 for(let x=-57;x< -15;x+=2){
  const h=streetY(x)-.08,H=streetY(x+2)-.08;
  const z=-.226;
  sheet([[x,h,z],[x+2,H,z],[x+2,.045,z],[x,.045,z]],M.clinker,0xa89376,[x/4,h/4,(x+2)/4,H/4,(x+2)/4,.01125,x/4,.01125]);
  block(x+1,h*.5,-.105,2.012,.19-h,.228)
 }
 // 避开斑马线，树木种在两侧缘石外的树池中，稀疏布置弧臂路灯。
 jacarandaMaterial();
 function line(x,k){
  if(x< -41)return;
  if(k<0){
   if(x>-54&&x< -44)x=-43.6;
   if(x>-2&&x<2)x=-5.6;
   if(x>9&&x<16)x=7.62;
   if(x>=16&&x<24)x=24.4
  }
  const s=roadAxis(x)+k*(k>0?9.16:9.45)*roadStretch(x),h=streetY(x);
  const a=Math.atan((roadAxis(x+1)-roadAxis(x-1))*.5),p=Math.atan((streetY(x+1)-streetY(x-1))*.5);
  box(x,h+.018,s,2.28,.062,1.98,0x7a7549,M.grass,a,0,p);
  for(let j of [-1,1]){
   box(x+j*1.19*Math.cos(a),h+.048+j*1.19*p,s+j*1.19*Math.sin(a),.108,.134,2.26,0xbdb4a3,M.rough,a);
   box(x-j*1.05*Math.sin(a),h+.048,s+j*1.05*Math.cos(a),2.29,.134,.12,0xafa99b,M.rough,a,0,p)
  }
  const H=rand(8.9,12.61);
  streetTree(x,h,s,H,Math.abs(x)<37?2:Math.abs(x)<114?1:0)
 }
 for(let i=-10;i<=5;i++){
  let x=i*11.7+rand(-1.18,1.21);
  if(i>1||i< -1)line(x,1);
  if(Math.abs(x+1.1)>2.7)line(x+1.1,-1);
  else line(-1,-1)
 }
 for(let i=-4;i<=5;i++){
  const x=i*12.72+rand(-2,2),back=x>=-57&&x<24;
  const s=back?-50.64:roadAxis(x)-13.6*roadStretch(x);
  let y=streetY(x);
  if(i!==0){
   tree(x,s,rand(7.69,11.71),pick([0x495d34,0x4b6837,0x537244,0x506c4a]),-1,streetGround(x,s))
  }
  for(let k=0;k<6;k++){
   const X=x-6+2*k,r=rand(1.01,1.48),S=(X>=-57&&X<24?-48.64:roadAxis(X)-13.55*roadStretch(X))+rand(-.47,.47);
   const c=pick([0x466235,0x536839,0x354e30,0x445530]);
   add(sphere,X,streetY(X)+.34,S,1.47,r*.51,r*.81,c,M.grass);
   add(quad,X,streetY(X)+.75,S,3.81,r*1.58,1,c,M.crown,-.46,.11,.04)
  }
 }
 for(let k of [-1,1]){
  for(let q=-102+(k>0?0:13);q<63;q+=35){
   const x=k<0&&q===16?22.73:q;
   if(Math.abs(x)<15||x<0)continue;
   let s=roadAxis(x)+k*7.88*roadStretch(x),y=streetY(x);
   tube(x,y+3.87,s,.112,7.79,0x989b95,M.metal,.059,9);
   tube(x,y+.27,s,.19,.54,0x656962,M.metal,.14,9);
   bar(x,y+7.51,s,x,y+8.32,s-k*.95,.058,0xaeafaa);
   bar(x,y+8.32,s-k*.95,x,y+8.57,s-k*2.63,.055,0xacaeac);
   add(sphere,x,y+8.52,s-k*2.72,.197,.104,.55,0x868a88,M.metal);
   box(x,y+8.457,s-k*2.83,.263,.074,.63,0xfff4de,M.lit);
   block(x,y+2.8,s,.25,5.7,.25);
   add(quad,x,y+.016,s,.97,.97,1,0xffffff,M.ao,new T.Quaternion().setFromAxisAngle(V(0,0,1),streetTilt(x)).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-PI/2)))
  }
 }
 seed=old;
 // 保持后续校内树阵的伪随机序列，校外树木另用独立种子。
 for(let j=0;j<11432;j++)rnd()
}
// 用实拍羽状复叶和一组有深浅差异的筒状花簇生成枝梢材质，花冠由多向分叉组成。
function jacarandaMaterial(){
 const size=touch?768:1536;
 const map=texture(size,size,(g,w,h)=>{
  g.scale(w/768,h/768);
  const fern=plates.jacaranda_tree.image;
  function bushlet(x,y,len,ang,flowers){
   const X=x+len*Math.cos(ang),Y=y+len*Math.sin(ang);
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+X)/2+len*.08,(y+Y)/2+len*.09,X,Y);
   g.lineWidth=len*.016;g.strokeStyle='#5b493c';g.stroke();
   for(let j=0;j<5;j++){
    let f=rand(.35,.86),L=len*rand(.31,.58);
    g.save();g.translate(mix(x,X,f),mix(y,Y,f));g.rotate(ang+(j%2?1:-1)*rand(.4,1.04));
    g.drawImage(fern,30,15,736,376,-.14*L,-.25*L,1.25*L,.61*L);
    if(j%2===0){
     g.rotate(-.48-.22*Math.sin(x+y));
     g.drawImage(fern,30,15,736,376,-.03*L,-.185*L,.876*L,.39*L)
    }
    g.restore()
   }
   for(let j=0;j<flowers;j++){
    const t=rand(-3.14,3.14),r=Math.sqrt(rnd())*len*.342,dx=X+Math.cos(t)*r*.77,dy=Y+Math.sin(t)*r*1.12;
    const ex=dy-Y+.24*r;
    g.save();g.translate(dx,dy);g.rotate(t+rand(-.46,.46));
    for(let l=0;l<7;l++){
     const tx=rand(-7,7),ty=rand(-10,11),R=rand(2.51,5.03),d=rand(-1.1,1.1);
     // 下垂的钟状花萼，花束之间透出羽状叶。仍然每朵只消费一次调色随机数。
     const ink=ex>0?pick(['#574574','#7e70aa','#705d9f','#674c8a','#9e91ce']):pick(['#a28ed4','#c3ade9','#8973be','#9485cb','#b296d3','#b6abe6']);
     if(l>3&&Math.sin(X*1.64+Y*.91+j*3.93)>.13)continue;
     g.save();g.translate(tx,ty);g.rotate(d);g.scale(R,R);
     g.fillStyle=ink;
     g.beginPath();g.moveTo(-1.62,0);g.quadraticCurveTo(-.37,-.62,.42,-.37);
     g.bezierCurveTo(1.54,-1.49,1.76,.62,.84,.58);
     g.quadraticCurveTo(-.27,.51,-1.62,0);g.fill();
     g.fillStyle='rgba(65,42,111,.56)';g.beginPath();g.ellipse(.929,0,.256,.43,-.3,0,TAU);g.fill();
     g.fillStyle='rgba(252,230,250,.61)';g.beginPath();g.ellipse(.48,-.42,.474,.12,-.51,0,TAU);g.fill();
     g.restore()
    }
    g.restore()
   }
  }
  for(let j=0;j<17;j++){
   let a=j*2.4,r=rand(96,175),X=380+r*Math.cos(a),Y=396+r*Math.sin(a);
   bushlet(380+Math.sin(j*3.18)*43,396+Math.cos(j*5.62)*46,r,a,0);
   for(let k=0;k<5;k++){
    let f=rand(.57,1.09);
    bushlet(mix(380,X,f),mix(396,Y,f),rand(91,168),a+rand(-.84,.84),k===1||k===3||j%4===1?0:Math.floor(rand(18,31)))
   }
  }
 });
 M.jacaranda=setMat(new T.MeshLambertMaterial({map,vertexColors:true,alphaTest:.31,side:T.DoubleSide}),{reach:241,tag:'leaves'});
 M.jacaranda.map.anisotropy=4;foliageLight(M.jacaranda,.043);
 // 微微向外拱起，侧视树冠时枝叶有体积。
 const spray=streetTree.spray=new T.PlaneGeometry(1,1,3,3);
 const p=spray.attributes.position;
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),y=p.getY(j);
  p.setZ(j,.14-.46*x*x-.386*y*y+.27*x*y+.036*Math.sin(j*2.1));
  p.setY(j,y-.18*x*x)
 }
 spray.computeVertexNormals()
}
// Each tree has one tapered leader. Limbs share exact rings with their parent
// path, even on the steep approach where the gate is in its own survey frame.
function jacaranda49(x,y,s,h,n){
 const hero=buildingGate&&x===-13.8&&s===-5.37&&n===2;
 const bt={x,y,s,h,n,hero,gate:buildingGate,tips:[],laterals:[]};
 const top50=hero?null:tree50('jacaranda',x,y,s,h,0x588035);
 avenueTrees33.push(bt);avenueTree33=49;
 const rndBefore=seed;
 seed=Math.abs(Math.round(x*1327+s*13341+h*63));
 const ht=h*rand(.219,.349),a=rand(-PI,PI),lean=rand(-.73,.66),tilt=rand(-.42,.53);
 block(x,y+ht*.5,s,h*.041,ht,h*.041);
 // Working points are local XYZ throughout. Only the records passed on to
 // plant33 and the compatibility mesh use the campus convention (x,y,s).
 const root=[x,y,-s],tiers=7;
 const step=(p,az,l,v,r)=>[p[0]+l*Math.cos(az),p[1]+v,p[2]+l*Math.sin(az),r];
 const trunk=[[x,y-.275,-s,h*.031],[x,y+.118,-s,h*.027],[x+.08*lean,y+.54,-s-.09*tilt,h*.0231],
  [x+lean*.38,y+ht*.57,-s-tilt*.51,h*.0203],[x+lean,y+ht,-s-tilt,h*.0176]];
 let yaw=a;
 for(let j=1;j<tiers;j++){
  const t=j/(tiers-1);
  yaw+=rand(-1.48,1.48);
  trunk.push(step(trunk[trunk.length-1],yaw,h*rand(.011,.039),h*(.616-ht/h)/(tiers-1),h*(.0176-.0107*t)));
 }
 // Close the leader just above its final crotch (also seen from the roof).
 trunk.push(step(trunk[trunk.length-1],yaw,.031,.104,.001));
 barkTube32(archLimb51(archLimb51(trunk)),24,395,a,-1,true);
 ao(x,y+.051,s,2.39,2.11);
 for(let k=0;k<5;k++){
  const A=a+1.26*k+rand(-.28,.29);
  barkTube32([step(root,A,.069,.46,h*.009),step(root,A,.237,.138,h*.008),
   step(root,A+.12,.47,.064,h*.005),step(root,A+.21,.76,-.046,.021)],7,57,A)
 }
 // Rising forks become shallower towards their tips. A displaced elbow
 // gives each side of a bough a different profile and a different height.
 function arc(p,A,L,H,r,end,bow,rise,count,sides,reach){
  const path=[],phase=rand(-PI,PI),c=Math.cos(A),b=Math.sin(A);
  for(let i=0;i<=count;i++){
   const t=i/count,arch=Math.sin(t*PI),run=L*t*(.67+.33*t),
    off=arch*(bow+.058*L*Math.sin(phase+6.5*t)),z=H*t+arch*rise;
   path.push([p[0]+run*c-off*b,p[1]+z,p[2]+run*b+off*c,mix(r,end,t*(.78+.22*t))]);
  }
  if(!hero){
   // Vary the collar and the distal taper while keeping every leaf socket.
   for(let i=0;i<path.length;i++)path[i][3]*=1+.238*Math.exp(-i*1.7)+.066*Math.sin(phase+1.37*i)
  }
  barkTube32(archLimb51(path),sides+3,reach,phase);
  return path
 }
 function rosette(p,Z,t,rank,w){
  const [X,Y,z]=p;
  bt.tips.push({x:X,y:Y,s:-z,w,Z,t,rank});
  if(top50){
   const hue=.86+.32*t,span=h*(rank===4?.096:.134)*(1+.128*Math.sin(x*2.12+s+rank*.264+Z*.842));
   top50.shoot(p,Z,.08+.2*t,span,hue);
   top50.shoot(p,Z+(rank%2?1.83:-1.82),.41-.34*Math.cos(t*9),span*.91,hue*.89);
   top50.shoot(p,Z+.84,.77+.47*Math.cos(t*7),span*.92,hue*1.03);
  }
  // The stem RNG remains independent of the bud and flower topology.
  for(let j=0;j<9;j++)rnd()
 }
 const orientation=hero?.39:a;
 for(let j=0;j<tiers;j++){
  const t=j/(tiers-1),A=orientation+j*2.4+rand(-.27,.27),p=trunk[4+j];
  const L=h*rand(.272,.353)*(1-.66*t*t);
  const H=Math.max(h*.095,y+h*(.504+.294*t+rand(-.037,.044))-p[1]);
  const count=8,side=rnd()>.5?1:-1;
  const branch=arc(p,A,L,H,h*(.0115-.0059*t),h*.0038,L*side*rand(.07,.19),
    L*rand(.085,.22),count,9,171);
  for(const i of [3,6]){
   const [X,Y,z]=branch[i];
   bt.laterals.push([X,Y,-z,A,rand(-PI,PI)])
  }
  const w=h*rand(.321,.411);
  // Terminal fork, inner spur and oppositely facing side branches. Keep
  // the rank order stable so the independent scatter stream is unchanged.
  const az=A-side*rand(.25,.79),k=4;
  const leader=arc(branch[count],az,h*rand(.087,.15),h*rand(.024,.109),h*.0039,h*.00132,
   -.019*h*side,h*.022,k,5,132);
  {
   const Z=az+side*rand(1.03,1.84);
   const spur=arc(leader[2],Z,h*rand(.048,.092),h*rand(.014,.089),h*.00268,h*.00095,
    h*.006,h*.009,3,4,106);
   rosette(spur[3],Z,t,4,h*.23)
  }
  rosette(leader[k],az,t,0,w);
  for(let b=0;b<2;b++){
   const Z=A+side*(b?1:-1)*rand(.83,1.61);
   const arm=arc(branch[b?7:5],Z,h*rand(.116,.179),h*rand(.006,.138),
    h*(b?.0038:.005),h*.00126,side*h*rand(-.031,.029),h*.026,4,5,132);
   rosette(arm[4],Z,t,b?2:3,w*(b?1:.82));
   if(!b){
    const az2=Z+side*rand(.77,1.56);
    const spur=arc(arm[2],az2,h*rand(.092,.14),h*rand(.022,.111),h*.0032,h*.00107,
     -side*h*.014,h*.012,3,4,113);
    rosette(spur[3],az2,t,1,w)
   }
  }
 }
 // A pair of epicormic shoots below the lower forks also keeps the former
 // sixteen lateral records, preserving the adjoining trees' private streams.
 for(const i of [4,5]){
  const [X,Y,z]=trunk[i];
  bt.laterals.push([X,Y,-z,orientation+(i-4)*2.38,rand(-PI,PI)])
 }
 avenueTree33=false;seed=rndBefore
}

// 主干分段收细。交错分杈从不同高度伸出，避免所有枝条聚在树干的一个端点。
function streetTree(x,y,s,h,n){
 return jacaranda49(x,y,s,h,n)
}

// 停车场设在校外。沿路的蓝花楹和人行道保持连续，过街后从树池间进入。
function gateParkingLot(tar){
 const state=seed;seed=71237;
 const {left,right,front,rear,drives}=gateParking;
 const curb=0xbab7ad,ink=0xedece1;
 // 车漆和曲面车窗共用校园本身生成的反射探针；车窗背后是座椅和仪表台。
 const enamel=setMat(std({metalness:.26,roughness:.285,side:T.DoubleSide}),{tag:'carPaint',reach:155});
 const screens=setMat(std({metalness:.09,roughness:.17,transparent:true,opacity:.68}),{tag:'carWindow',fieldScreen:true,reach:155,nocast:true});
 for(const finish of [enamel,screens]){
  const pane=finish===screens;
  finish.customProgramCacheKey=()=>pane?'windshield48':'clearCoat48';
  finish.onBeforeCompile=a=>{
   Object.assign(a.uniforms,courtyardLight.uniforms);
   a.vertexShader='varying vec3 carP;\n'+a.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncarP=(modelMatrix*vec4(position,1.)).xyz;');
   a.fragmentShader='#define CLOSE_GLASS\nvarying vec3 carP;\n'+courtyardLight.shader+'\n'+a.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 carN=inverseTransformDirection(normal,viewMatrix);
    vec3 carI=normalize(carP-cameraPosition),carR=reflect(carI,carN);
    float carF=pow(1.-clamp(abs(dot(carI,carN)),0.,1.),4.);
    vec3 sceneLight=scenery(carP,carR,dayDir);
    vec3 carEnv=courtyardView(carP,carN,carR,sceneLight);
    ${pane?`outgoingLight=.31*outgoingLight+carEnv*vec3(.36,.395,.412)*(.36+carF);
     diffuseColor.a=.634+.326*carF;`:`vec3 softPaint48=mix(vec3(.05,.054,.058),mix(hillSky,topSky,smoothstep(.03,.85,carR.y))*.63,smoothstep(-.2,.21,carR.y))*(1.-.89*late);
     outgoingLight=mix(outgoingLight,mix(softPaint48,carEnv,.62),.071+.407*carF);`}
    #include <opaque_fragment>`)
  }
 }
 const numberPlate=setMat(std({map:texture(384,1792,g=>{
  g.scale(.5,1);
  for(let i=0;i<16;i++){
   const y=112*i,green=i>=8;
   g.fillStyle=green?'#7fd6b4':'#155492';g.fillRect(0,y,768,112);
   g.strokeStyle=g.fillStyle=green?'#122b28':'#eaefef';g.lineWidth=3;g.strokeRect(8,y+6,752,100);
   g.textAlign='center';g.font='bold 79px sans-serif';g.textBaseline='middle';
   const chars='云F·'+(green?'D':'')+['Z67M2','92J65','75H08','PN236','8P2L5','K2397','X1M52','96F31'][i%8];
   for(let j=0;j<chars.length;j++){
    g.save();g.translate((j+.5)*690/chars.length+39,y+59);g.scale(1.46,1);g.fillText(chars[j],0,0,56);g.restore()
   }
  }
 })}),{nocast:true,reach:42});
 const rubber=setMat(std({roughness:.89}),{tag:'tread',reach:87});
 const fitting=setMat(std({metalness:.33,roughness:.4}),{nocast:true,reach:62});
 const stripe=setMat(M.mark.clone(),{nocast:true,reach:184,tag:'mark'});
 const tarmac=(p,col,m=tar)=>sheet(p,m,col,p.flatMap(([x,y,s])=>[x/6,s/6]));
 const grade=x=>Math.atan2(streetY(x+.75)-streetY(x-.75),1.5);
 function slab(x,s,w,d,h,y,c,m=M.rough){box(x,streetY(x)+y,s,w,h,d,c,m,0,0,grade(x))}
 function mark(x,s,w,d,col=ink){slab(x,s,w,d,.008,.012,col,stripe)}
 for(let x=left;x<right;x+=2){
  const P=(x,z)=>[x,streetY(x),z];
  tarmac([P(x,rear),P(x+2,rear),P(x+2,front),P(x,front)],0xc0bbb3);
  slab(x+1,rear+.18,1.99,.35,.22,.09,curb);
  if(x>=-44&&x<10){
   slab(x+1,front-.143,1.99,.276,.19,.071,curb);
   slab(x+1,front-.31,1.98,.052,.02,.011,0x6a6863)
  }
 }
 for(let x=left;x<right;x+=2){
  const h=streetY(x),H=streetY(x+2);
  block(x+1,(h+H)*.5+.27,rear-.36,2,.84+Math.abs(h-H),1.07)
 }
 for(const [l,r] of drives){
  for(const x of [l,r]){
   slab(x+(x===l?-.63:.63),-27.15,.94,2.49,.15,.055,curb);
   slab(x+(x===l?-.63:.63),-27.15,.75,2.3,.07,.134,0x6d7544,M.grass)
  }
  for(let a=l;a<r;a++){
   const P=(q,v,h)=>[q,streetY(q)+h,roadAxis(q)+v*roadStretch(q)];
   tarmac([P(a,-7.29,.001),P(a+1,-7.29,.001),P(a+1,-6.7,-.13),P(a,-6.7,-.13)],0xc4bfb3,M.rough)
  }
  for(let x of [l+.18,r-.18])mark(x,-32.54,.095,7.42);
  for(let j=0;j<3;j++){
   const x=(l+r)/2+1.8*(j-1);
   slab(x,-29.22,1.64,.19,.016,.015,0x33383c);
   for(let i=-6;i<=6;i++)mark(x+i*.118,-29.22,.036,.183,0x858987)
  }
 }
 // 斑马线对面留出独立步行口。护桩在通道两边。
 for(const x of [10.77,14.96]){
  for(let z of [-28.37,-30.08,-34.73]){
   const y=streetY(x);
   tube(x,y+.391,z,.084,.78,0x454c50,fitting,.084,10);
   for(const a of [.52,.698])tube(x,y+a,z,.087,.068,0xffd46b,fitting,.087,10);
   tube(x,y+.04,z,.144,.08,0x363c41,fitting);
   block(x,y+.38,z,.17,.79,.17)
  }
 }
 for(let j=0;j<6;j++)mark(12.88,-35.51-.938*j,3.37,.417,0xd8d6c6);
 // 牌面朝向校门，字和边框使用矢量绘制。
 function parkingSign(x,z,h){
  const y=streetY(x);
  tube(x,y+h*.5,z,.056,h,0x7f8b93,M.metal,.052,12);tube(x,y+.102,z,.136,.2,curb,M.rough);
  box(x,y+h,z,1.18,1.54,.08,0x7d8989,M.metal);
  panel(x,y+h,z+.048,1.18,1.54,(g,w,b)=>{
   g.fillStyle='#f3f6f3';g.fillRect(0,0,w,b);
   g.fillStyle='#1762a4';g.fillRect(9,9,w-18,w-14);
   g.fillStyle='#fff';g.fillRect(76,51,37,158);
   g.beginPath();g.moveTo(110,51);g.lineTo(147,51);g.bezierCurveTo(225,51,225,159,147,159);g.lineTo(110,159);g.fill();
   g.fillStyle='#1762a4';g.beginPath();g.moveTo(113,82);g.lineTo(143,82);g.bezierCurveTo(174,82,174,128,143,128);g.lineTo(113,128);g.fill();
   type(g,'停车场',w/2,289,51,'#194562','"Microsoft YaHei","Noto Sans CJK SC",sans-serif',700,5)
  },PI,false,256,334);
  block(x,y+1,z,.144,2,.144)
 }
 parkingSign(4.17,-27.96,2.79);parkingSign(-45.03,-28.13,2.57);
 // 车辆通道两侧的车格与限位器。车位数、车色和当天占用情况为示意。
 const bay=2.63,first=-42.42,slots=20;
 for(let row of [0,1]){
  const s=row?-43.59:-32.42,dir=row?-1:1;
  for(let j=0;j<=slots;j++){
   const x=first+bay*j;
   mark(x,s,.089,5.21);
   mark(x,s-dir*2.566,j>0&&j<slots?.75:.14,.098);
   if(j===slots)continue;
   const X=x+bay*.5;
   mark(X,s+dir*2.56,bay,.073);
   for(const k of [-1,1]){
    const Z=s+dir*1.86,u=X+k*.68;
    slab(u,Z,.55,.161,.106,.053,0x242930,rubber);
    for(const t of [-1,1])slab(u+t*.135,Z,.099,.165,.11,.055,0xf6bb44,fitting)
   }
  }
 }
 for(const a of [-22.68,-5.3]){
  for(const dir of [1,-1]){
   const z=-37.99+1.36*dir;
   mark(a,z,1.69,.178);
   for(const k of [-1,1]){
    const x=a+.641*dir;
    const rot=new T.Quaternion().setFromAxisAngle(V(0,0,1),grade(x)).multiply(new T.Quaternion().setFromAxisAngle(AXIS,-dir*k*.529));
    box(x,streetY(x)+.013,z+k*.172,.75,.01,.158,0xe5e4d8,stripe,rot)
   }
  }
 }
 // 外侧矮挡墙顺地势下降，绿植集中在车尾和两个街角。
 for(const [x,w] of [[-54.26,2.8],[-44.13,2.34],[18.12,6.9]]){
  const long=x===-54.26;
  const z=long?-38.03:-43.67,d=long?17.25:5.79;
  slab(x,z,w,d,.213,.08,curb);
  slab(x,z,w-.3,d-.29,.188,.125,0x788948,M.grass);
  hedge(x,streetY(x)+.17,z,w-.54,d-.58,0x546935);
  for(const off of (long?[-5.7,0,5.7]:[0]))tree(x,z+off,rand(6.24,8.28),0x50663a,1,streetY(x)+.19)
 }
 const cars=[
  [0,0,0,1],[0,1,2,0],[0,3,4,2],[0,5,1,0],[0,6,5,1],[0,9,0,2],[0,10,3,0],
  [0,12,2,0],[0,13,6,1],[0,15,0,0],[0,17,4,2],[0,19,1,1],
  [1,1,0,0],[1,2,6,2],[1,5,2,1],[1,7,0,2],[1,8,1,0],[1,11,3,1],[1,13,5,2],
  [1,14,0,1],[1,16,2,0],[1,17,1,2],[1,18,4,0]
 ];
 const colours=[0xeeeee9,0xa2b2bb,0x2a333e,0x953933,0x3a5877,0xe6e2d8,0x727a77];
 for(const [r,j,paint,model] of cars){
  const X=first+(j+.5)*bay+rand(-.104,.106),S=(r?-43.59:-32.42)+rand(-.097,.082);
  parkedCar(X,S,model,colours[paint],(j*3+model+r)%4!==1)
 }
 for(let i=0;i<12;i++){
  const x=-66+i*9.27+rand(-1.9,1.9);
  tree(x,-56.8-i%3*2.5,rand(7.2,11.7),pick([0x51673b,0x4a643a,0x536b38]),-1,streetGround(x,-56.8-i%3*2.5))
 }
 seed=state;


// 由校门面向大阶梯，树下的校内车位和门外公共停车带各自留有进出通道。
function entryBays(){
 const h=.011;
 const line=(x,z,w,d,c=0xeae6da,a=0)=>box(x,h,z,w,.013,d,c,stripe,a);
 for(let j=0;j<4;j++){
  const x=-16.22+2.76*j;
  line(x,15.96,.081,5.22);line(x,13.39,.45,.075)
 }
 line(-12.08,18.52,8.34,.077);
 for(let j=0;j<=5;j++){
  const x=-7.94+j*.47;
  line(x,15.96,.069,5.14,0xdaa743);
  if(j<5)for(const z of [13.41,18.47])line(x+.235,z,.478,.077,0xdaa743)
 }
 for(let j=0;j<=7;j++)line(-6.76,13.92+j*.58,2.43,.073,0xdaa743,-.34);
 parkedCar(-9.3,15.99,1,0xeeeae1,false);
 parkedCar(-14.85,15.94,0,0x30414b,false);
 parkedCar(-29.82,45.17,1,0xf3f1ea,true,rise);
 for(const X of [-14.86,-12.08,-9.32])for(let k of [-1,1]){
  box(X+.679*k,.057,17.841,.52,.12,.149,0x30363a,rubber);
  box(X+.679*k,.061,17.841,.138,.124,.153,0xdab050,fitting)
 }
}
entryBays();
 westCarry=parkedCar;


 // 车身由横截面放样。三种轮廓共用车轮和细节材质，静态合批。
 function parkedCar(x,s,model,paint,facesGate,base){
  const roll=s<0&&base==null?streetTilt(x):0;
  const start=roll?new Map([...bins.values()].map(b=>[b,b.p.length])):null;
  const suv=model===1,hatch=model===2,dir=facesGate?1:-1;
  const h=base??streetY(x),L=hatch?.899:suv?1.014:1,W=suv?1.026:hatch?.97:.992,H=suv?1.102:hatch?1.01:.989;
  const dark=0x20262a,chrome=0xb8c1c4,glass=0x344858;
  const A=(u,v,z)=>[x+dir*u*W,h+v*H,s+dir*z*L];
  const detail=(u,v,z,w,b,d,col,mat=fitting,ry=0)=>box(...A(u,v,z),w*W,b*H,d*L,col,mat,ry);
  function link(a,b,r,c,m=fitting){bar(...A(...a),...A(...b),r,c,m)}
  function loft(rings,c,m){
   const xyz=[],uv=[],idx=[],n=rings[0].length;
   for(let i=0;i<rings.length;i++){
    for(let j=0;j<n;j++){
     const [u,v,z]=rings[i][j];xyz.push(dir*u,v,-dir*z);uv.push(j/n,i/rings.length);
     if(i){
      const a=(i-1)*n+j,b=(i-1)*n+(j+1)%n;
      idx.push(a,b,b+n,a,b+n,a+n)
     }
    }
   }
   for(const off of [0,(rings.length-1)*n]){
    const center=xyz.length/3,V=[0,0,0];
    for(let j=0;j<n;j++)for(let b=0;b<3;b++)V[b]+=xyz[3*(off+j)+b]/n;
    xyz.push(...V);uv.push(.5,.5);
    for(let j=0;j<n;j++){
     const a=off+j,b=off+(j+1)%n;
     if(off)idx.push(center,a,b);else idx.push(center,b,a)
    }
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
   add(g,x,h,s,W,H,L,c,m)
  }
  const back=hatch||suv?-2.046:-1.706,rearTop=hatch||suv?-1.648:-.978;
  const slope=hatch?.48:suv?.57:.366;
  const R=suv?.348:hatch?.305:.322,axles=[-1.421,1.427];
  const variant=Math.abs(Math.round(x*6.788+s*9.144));
  const sport=hatch||(!suv&&variant%3===1),luxury=!sport&&variant%2===1;
  const led=sport?0xd6e7ed:0xe8e3cd;
  // 带轮拱的双曲率翼子板，保险杠圆角沿车宽逐段收窄。
  const body=[[-2.321,.495,.779],[-2.3,.667,.858],[-2.266,.756,.898],[-2.18,.845,.92],[-2.039,.898,.938],[-1.92,.903,.948],[-.72,.905,.948],
    [.38,.899,.913],[1.924,.892,.797],[2.024,.886,.781],[2.143,.862,.75],[2.226,.825,.722],[2.291,.754,.695],[2.322,.666,.667],[2.337,.537,.632],[2.34,.391,.612]];
  const arch=(R+.052)/L;
  for(const axle of axles){
   for(let j=-12;j<=12;j++){
    const a=j*PI/24;
    const z=axle+Math.sin(a)*arch;
    body.push([z,.909+.011*Math.cos(a),axle<0?.952-.011*(z+1):.87-.071*(z-1),R/H+(R+.051)*Math.cos(a)/H]);
   }
   for(let side of [-1,1])body.push([axle+side*(arch+.048),.902,axle<0?.953:side>0?.805:.864]);
  }
  body.sort((a,b)=>a[0]-b[0]);
  loft(body.map(([z,w,y,l=.166])=>{
   const b=Math.min(y-.082,Math.max(l+.034,.51));
   const end=Math.min(1,Math.max(0,(Math.abs(z)-1.92)*2.43));
   const low=l+end*end*.052;
   const arc=end*end*Math.sign(z)*.48,shoulder=y-.051;
   const strip=[[w*.828,low,z-.124*arc],[w*.959,low+.03,z-.042*arc],
    [w*.99,b*.62+low*.38,z+.005*arc],[w,b+.008,z+.009*arc],
    [w*.992,.39*b+.61*shoulder,z],[w*.986,shoulder,z-.012*arc],
    [w*.941,y-.018,z-.023*arc],[w*.81,y+.006,z-.033*arc],
    [w*.69,y+.006,z-.036*arc],[w*.619,y+.014,z-.036*arc]];
   return [...strip.map(([u,v,z])=>[-u,v,z]),[0,y+.034,z-.03*arc],...strip.reverse()]
  }),paint,enamel);
  const panes=[[back,.82,.935,.968],[rearTop-.14,.834,.934,1.313],[rearTop,.837,.932,1.396],
   [-.48,.852,.91,1.454],[.18,.852,.884,1.441],[slope-.092,.842,.871,1.407],[slope,.835,.868,1.379],[slope+.209,.829,.858,1.275],[1.217,.797,.845,.916]];
  loft(panes.map(([z,w,v,y])=>
    [[-w,v-.067,z],[-w,v,z],[-w*.86,y-.047,z],...Array.from({length:9},(_,i)=>{const u=(i-4)*.25,q=1-u*u;return [w*.773*u,y+.033*q,z+.028*q*(z<-.8?-1:1)]}),[w*.86,y-.047,z],[w,v,z],[w,v-.067,z]]),0x253641,screens);
  loft([[rearTop-.063,1.388],[rearTop+.037,1.428],[-.48,1.486],[.18,1.473],[slope-.094,1.449],[slope+.04,1.402],[slope+.085,1.364]].map(([z,y])=>
   [[-.735,y-.091,z],[-.716,y-.056,z],...Array.from({length:9},(_,i)=>{const u=(i-4)*.25;return [.665*u,y+.014-.032*u*u,z]}),[.716,y-.056,z],[.737,y-.091,z]]),paint,enamel);
  const rim=new T.CylinderGeometry(1,1,1,32),cap=new T.CircleGeometry(1,32),lentil=new T.SphereGeometry(1,10,6);
  const tire=new T.LatheGeometry([[.695,-.105],[.88,-.106],[.946,-.097],[.992,-.074],[1,-.054],[1,.054],[.992,.074],[.951,.098],[.896,.109],[.718,.114],[.691,.098]].map(([r,u])=>new T.Vector2(r*R,u)),36);
  const fabric=variant%4===2?0x615953:0x25272b;
  detail(0,.94,-.104,1.494,.066,2.04,0x16191d);
  detail(0,.967,.818,1.39,.074,.253,0x23292b);
  detail(0,1.26,.589,.235,.067,.045,dark);
  link([0,1.263,.59],[0,1.373,.476],.012,dark);
  add(new T.TorusGeometry(.175,.021,6,18),...A(-.391,.964,.516),1,1,1,dark,fitting,0,-dir*.52);
  const ellipse=(u,v,z,w,y,d,c,m=fitting)=>add(lentil,...A(u,v,z),w*W,y*H,d*L,c,m);
  for(const k of [-1,1]){
   detail(k*.398,.96,-.145,.448,.292,.127,fabric,fitting,0);
   for(const z of [-.142,-.954]){
    detail(k*.398,1.095,z,.032,.11,.015,chrome);
    ellipse(k*.398,1.164,z,.15,.117,.089,fabric);
   }
   // 连续的 A/C 柱包入侧窗、车顶与翼子板内，压条沿挡风玻璃弧线走向。
   const pillar=(stations,c)=>loft(stations.map(([u,v,z,w])=>[
    [k*(u-w),v-.052,z-.036],[k*(u-w),v+.021,z+.024],[k*(u+.012),v+.027,z+.04],
    [k*(u+w),v+.012,z+.025],[k*(u+w),v-.046,z-.057],[k*(u-.008),v-.064,z-.067]]),c,enamel);
   pillar([[.738,1.375,slope-.026,.034],[.742,1.341,slope+.088,.04],
    [.745,1.257,slope+.227,.046],[.763,1.091,.954,.051],[.786,.935,1.228,.064],[.79,.844,1.292,.071]],paint);
   pillar([[.773,.881,back-.026,.093],[.754,1.037,back+.098,.096],
    [.744,1.346,rearTop-.086,.078],[.734,1.415,rearTop+.032,.052]],paint);
   link([k*.86,.907,-.338],[k*.728,1.412,-.311],.044,0x13171a);
   link([k*.733,1.354,slope+.034],[k*.734,1.254,slope+.24],.011,0x17191d);
   link([k*.734,1.254,slope+.24],[k*.741,.948,1.227],.013,0x161a20);
   if(hatch||suv)detail(k*.375,1.385,rearTop-.121,.765,.039,.218,paint,enamel);
   link([k*.846,.952,back],[k*.865,.919,-.3],.017,chrome);
   link([k*.865,.919,-.3],[k*.825,.874,1.176],.014,chrome);
   link([k*.908,.208,-1.023],[k*.908,.208,1.031],suv?.047:.022,dark);
   // 引擎盖接缝沿每个翼子板的实际肩线收拢到前格栅。
   let previous=null;
   for(const [z,w,y] of body){
    if(z<1.19||z>2.323)continue;
    const point=[k*.619*w,y+.0145,z-.01728*Math.min(1,Math.max(0,(z-1.92)*2.43))**2];
    if(previous)link(previous,point,.0037,0x30363a);
    previous=point
   }
   link([k*.894,.816,-1.145],[k*.886,.797,.856],.006,0x82878a);
   link([k*.907,.26,-.972],[k*.902,.262,.899],.008,suv?chrome:paint);
   for(const z of [-.345,.951]){
    link([k*.891,.208,z],[k*.903,.561,z],.006,0x393e45);
    link([k*.903,.561,z],[k*.894,z<0?.901:.83,z],.006,0x393e45);
   }
   if(suv)link([k*.607,1.454,-1.58],[k*.607,1.477,.35],.029,chrome);
   for(const z of [-.162,-1.262]){
    ellipse(k*.904,.774,z,.024,.028,.094,variant%2?chrome:paint);
   }
   link([k*.815,.925,.802],[k*.949,.969,.777],.03,dark);
   ellipse(k*.991,.999,.801,.134,.077,.091,dark);
   ellipse(k*.991,1.015,.816,.132,.063,.09,paint,enamel);
   ellipse(k*.99,.994,.746,.099,.046,.022,0x758389);
   for(const Z of axles){
    const cylinder=(t,r,w,c,m)=>w>.026?
     add(rim,x+k*W*t,h+R,s+dir*Z*L,r,w,r,c,m,0,0,PI/2):
     add(cap,x+k*(W*t+.5*w),h+R,s+dir*Z*L,r,r,1,c,m,k*PI*.5);
    // 单独建轮拱内唇。阴影内衬只覆盖轮眉，避免黑圆盘穿透地面。
    const lip=[];
    for(let j=-12;j<=12;j++){
     const a=j*PI/24,sn=Math.sin(a),cs=Math.cos(a),u=.909+.011*cs;
     const pt=(dx,d)=>[k*(u+dx),(R+(R+d)*cs)/H,Z+(R+d)*sn/L];
     lip.push([pt(-.103,.015),pt(.006,.029),pt(.013,.045),pt(.008,.053),pt(-.015,.069)]);
    }
    loft(lip,suv?0x2b3035:paint,enamel);
    cylinder(.764,R*.954,.038,0x0c1014,rubber);
    add(tire,x+k*W*.817,h+R,s+dir*Z*L,1,W,1,0x1f2225,rubber,0,0,-k*PI/2);
    cylinder(.932,R*.722,.021,0x9da3a6,fitting);
    cylinder(.944,R*.65,.012,0x22282c,fitting);
    cylinder(.951,R*.496,.007,0x535960,fitting);
    // 轮毂的轮缘、制动盘和变截面辐条分别建模，截面略有内凹。
    const count=sport?5:luxury?9:7;
    for(let i=0;i<count;i++){
     const a=TAU*i/count+.18;
     const strip=(rr,twist,d,width)=>{
      const b=a+twist,sn=Math.sin(b),cs=Math.cos(b);
      return [[-.011,-width],[-.011,width],[.004,width*.79],[.004,-width*.79]].map(([q,w])=>
       [dir*k*(d+q),(R+R*rr*sn+w*cs)/H,Z+(R*rr*cs-w*sn)/L])
     };
     loft([strip(.107,0,.969,.029),strip(.428,sport?.102:.052,.961,luxury?.014:.019),
           strip(.699,sport?.205:.071,.949,sport?.036:.022)],chrome,enamel)
    }
    cylinder(.965,R*.186,.022,0xacb1b5,fitting);
    cylinder(.977,R*.099,.009,0x474e51,fitting);
    for(let j=0;j<5;j++){
     const a=.2+j*TAU/5;
     add(lentil,x+k*(W*.965+.012),h+R+.044*Math.sin(a),s+dir*Z*L+.044*Math.cos(a),.006,.009,.009,0x313438,fitting)
    }
    ao(x+k*W*.835,h+.011,s+dir*Z*L,.716,1.098)
   }
   // 封闭灯腔跟随保险杠包角，投射透镜与折线灯带嵌入腔体。
   const clusters=[[.412,.607,2.351,.039],[.496,.596,2.353,.067],[.638,.603,2.337,.076],
    [.748,.625,2.309,.073],[.826,.658,2.221,.063],[.872,.691,2.084,.025]];
   const shell=(offset,scale,c)=>loft(clusters.map(([u,v,z,r])=>{
    r*=scale;z+=offset;
    return [[k*u,v-r,z-.05],[k*u,v+r,z-.07],[k*u,v+r*.96,z-.012],[k*u,v+r*.65,z+.004],
    [k*u,v-r*.72,z+.011],[k*u,v-r,z-.007]]
   }),c,enamel);
   shell(.008,1,0x18222c);
   // 两束投射灯有独立底碗、银色包圈、深色镜芯及侧边琥珀色反光齿。
   for(const [u,v,f,r] of [[.521,.596,2.371,.049],[.647,.604,2.356,.055]]){
    ellipse(k*u,v,f,r*1.1,r,.014,0x939fa8);
    ellipse(k*u,v,f+.008,r*.89,r*.79,.015,0x18272f);
    ellipse(k*u,v,f+.014,r*.634,r*.56,.014,0x516778,enamel);
    ellipse(k*(u-.007),v+.011,f+.028,.013,.008,.003,0xc7dade);
   }
   for(let j=0;j<4;j++){
    const u=.714+j*.019,z=2.339-j*.014;
    link([k*u,.59+j*.008,z],[k*(u+.01),.646+j*.007,z-.007],.0055,j===3?0xe28737:0x82949c)
   }
   link([k*.435,.591,2.377],[k*.503,.545,2.377],.0058,0x838f93);
   link([k*.503,.545,2.377],[k*.681,.551,2.352],.006,0x798997);
   link([k*.446,.648,2.372],[k*.65,.667,2.351],.009,led);
   link([k*.65,.667,2.351],[k*.78,.69,2.287],.009,led);
   link([k*.804,.658,2.267],[k*.838,.685,2.2],.009,0xca722b);
   ellipse(k*.665,.336,2.277,.163,.073,.068,dark);
   if(sport)link([k*.557,.334,2.356],[k*.763,.356,2.303],.011,0xa5b0bb);
   else ellipse(k*.685,.344,2.329,.038,.03,.022,0xb9c5c7);
   loft([[.407,.691,-2.323,.039],[.544,.698,-2.321,.071],[.679,.708,-2.309,.085],
    [.784,.724,-2.273,.081],[.875,.761,-2.209,.069],[.911,.798,-2.064,.023]].map(([u,v,z,r])=>
    [[k*u,v-r,z+.058],[k*u,v+r,z+.065],[k*u,v+r*.94,z],[k*u,v,z-.014],[k*u,v-r*.94,z]]),0xa91e2c,enamel);
   link([k*.491,.711,-2.343],[k*.716,.739,-2.319],.012,0xe6a9a7);
   link([k*.449,.629,-2.309],[k*.782,.646,-2.302],.015,0xd4453b);
   link([k*.681,.889,1.251],[k*.518,.931,1.118],.009,dark);
   link([k*.612,.93,1.147],[k*.09,.952,1.156],.012,dark)
  }
  detail(0,.216,0,1.486,.16,4.336,dark,rubber);
  const jaw=sport?.705:suv?1.081:.926;
  const grill=(v,b,width,boxColor,edge)=>{
   loft([[2.288,1],[2.353,.983],[2.369,.921]].map(([z,m])=>
    [[-.79,-1],[-1,.81],[-.96,1],[0,1.08],[.96,1],[1,.81],[.79,-1],[0,-1.05]].map(([u,t])=>[u*m*width*.5,v+t*b*.5,z-.014*u*u])),boxColor,enamel);
   for(const k of [-1,1]){
    link([k*width*.484,v+b*.46,2.358],[k*width*.386,v-b*.463,2.367],.011,edge);
    link([k*width*.484,v+b*.46,2.358],[0,v+b*.525,2.379],.009,edge)
   }
  };
  grill(sport?.576:.548,sport?.145:.203,jaw,dark,chrome);
  grill(.312,sport?.164:.121,sport?1.097:.944,0x161b20,suv?chrome:dark);
  for(let i=0;i<3;i++)detail(0,.27+i*.034,2.375,sport?.857:.72,.006,.007,0x40494d);
  for(let k of [-1,1])link([k*.404,.201,2.276],[k*.785,.21,2.175],.021,dark);
  if(luxury)for(let i=-6;i<=6;i++)detail(i*.057,.551,2.374,.01,.151,.008,0x87919a);
  else for(let i=0;i<(sport?2:4);i++)detail(0,(sport?.55:.482)+.041*i,2.375,jaw*.779,.01,.007,i%2?0x50565b:0x959fa6);
  for(const z of [2.387,-2.331]){
   detail(0,.404,z,.471,.157,.02,dark);
   const sign=Math.sign(z),face=new T.PlaneGeometry(1,1),row=(hatch?8:0)+variant%8;
   const uv=face.attributes.uv;
   for(let i=0;i<4;i++)uv.setY(i,1-(row+1-uv.getY(i))/16);
   add(face,...A(0,.405,z+sign*.013),.443,.139,1,0xffffff,numberPlate,sign*dir===1?PI:0)
  }
  detail(0,.747,-2.317,.871,.033,.027,chrome);
  ellipse(0,.576,2.386,.068,.045,.019,chrome);
  ellipse(0,.576,2.397,.05,.031,.012,0x202933);
  ellipse(0,.682,-2.314,.068,.045,.015,chrome);
  ao(x,h+.009,s,W*3.72,L*6.86);
  for(const z of [-1.32,0,1.32])ao(x,h+.013,s+z*L,W*3.338,L*4.322);
  // 胎面、车身和投影共用车位横坡，绕车位中心转动，避免一侧车轮悬空。
  if(roll){
   const c=Math.cos(roll),d=Math.sin(roll);
   for(const b of bins.values())for(let i=start.get(b)||0;i<b.p.length;i+=3){
    const p=b.p.data,n=b.n.data,u=p[i]-x,v=p[i+1]-h,nx=n[i],ny=n[i+1];
    p[i]=x+c*u-d*v;p[i+1]=h+d*u+c*v;
    n[i]=c*nx-d*ny;n[i+1]=d*nx+c*ny
   }
  }
  block(x-Math.sin(roll)*.69*H,h+.69*H,s,1.86*W+Math.abs(roll)*1.414*H,1.414*H+Math.abs(roll)*1.86*W,4.561*L)
 }
}


// 医务室左前方的蓝灰色雨棚，两端开敞，外侧不堵人行通道。
function campusShelter(){
 const Y=rise,S=63.73,X=55.8,prev=seed;
 seed=82491;
 const post=0xaab2b1;
 for(let i=-2;i<=2;i++){
  const u=i*4.19+X;
  box(u,Y+1.52,S+1.45,.13,3.03,.13,post,M.rail);
  box(u,Y+.153,S+1.45,.28,.306,.28,0xb39f91,M.rough);
  bar(u,Y+2.14,S+1.46,u,Y+2.727,S-1.69,.064,post,M.metal);
  bar(u,Y+3.018,S+1.85,u,Y+2.653,S-2.26,.074,post,M.rail);
  block(u,Y+1.46,S+1.45,.18,2.94,.18)
 }
 box(X,Y+2.938,S-.05,17.55,.137,4.42,0x7491a8,M.metal,0,.087);
 for(let j=-31;j<=31;j++)box(X+j*.277,Y+3.021,S-.05,.054,.034,4.435,0x9daeba,M.metal,0,.087);
 box(X,Y+2.71,S-2.266,17.57,.158,.089,0x697886,M.rail);
 box(X,Y+3.092,S+2.162,17.57,.183,.091,0xacb9bf,M.rail);
 for(let j=0;j<12;j++){
  if(j===3||j===8)continue;
  place(X-7.47+j*1.349,S+.012,1.36+rand(-.07,.11),()=>bike(0,Y,0));
 }
 block(X,Y+.54,S,15.83,1.12,1.785);
 ao(X,Y+.022,S,24,5.58);
 seed=prev
}
// 中央阶梯两边的护坡和树带。树干避开通行面，主楼大门前留出视廊。
// 根植在食堂门前原有 40 丛的枝端，按坡地样板保留两组花色及无花的间隙。
function bankFlowers33(i,first){
 const garden={0:0,2:3,5:0,6:3,7:0,10:3,11:0,13:3,14:0,16:0,17:0,19:3,20:0,22:3,26:3,28:0,31:0,35:3,38:0};
 if(!(i in garden))return;
 const r=stream33(4519+i*557),dense=[5,7,11,16,20].includes(i),q=new T.Quaternion();
 for(let j=first;j<shrubs33.length;j++){
  const v=shrubs33[j],[k,x,h,z,w,b]=v;
  if(r()<(dense?.22:.38))continue;
  q.fromArray(v,6);
  const tip=V((r()-.5)*.21*w,(.77+.14*r())*b,.059*Math.min(w,b)).applyQuaternion(q);
  recordBloom33(x+tip.x,h+tip.y-.028,-z-tip.z,.204,.17,dense?5:3,garden[i])
 }
}
function plantedBanks(){
 const prev=seed;seed=86956;
 for(const k of [-1,1]){
  for(let i=0;i<(k<0?8:9);i++){
   const bankEnd=k<0&&i===7,half=bankEnd?(-42.71-diningLink.right)*.5:2.15;
   const x=bankEnd?diningLink.right+half:k*((k>0?20.82:14.9)+4.28*i),a=66.82,b=75.69;
   const pt=(s,u)=>[x+u*half/2.15,rise+(rise-.11)*(s-a)/(b-a)+.087,s];
   const p=[pt(a,-2.15),pt(a,2.15),pt(b,2.15),pt(b,-2.15)];
   sheet(p,M.green,0x829359,[0,0,1,0,1,2.3,0,2.3]);
   for(let u of [-2.15,2.15])sheet([pt(a,u),pt(b,u),[pt(b,u)[0],rise,b],[pt(a,u)[0],rise,a]],M.stone,0x92785b,[0,0,2,2,2,0,0,0],u>0);
   for(let j=0;j<5;j++){
    const s=a+1+j*1.59,xx=rand(-1.66,1.66);
    const [u,y,z]=pt(s,xx);
    const cut=shrubs33.length;
    shrub(u,y-.31,z,rand(1.36,2.43)*(bankEnd?.67:1),pick([0x5e7639,0x52663a,0x6c812e]));
    if(k<0)bankFlowers33(i*5+j,cut)
   }
   block(x,11.23,71.2,half*2-.05,7.61,8.74);
   trimHedge(x,2*rise,76.43,half*2-.03,.66,1.03,0x587133)
  }
 }
 for(let j=0;j<9;j++){
  const x=41.45+3.5*j;
  hedge(x,rise+.027,42.87,3.46,1.58,0x526c30);
  if(j%2===0)tree(x,42.914,rand(6.98,9.12),0x58733a,0,rise+.04)
 }
 // 门前平台还原为露天用餐区，保留外梯旁第一棵树。继续使用原有随机序列。
 for(let j=0;j<6;j++){
  const plant=()=>tree(-49.13-j*4.54,83.3,rand(4.31,5.33),0x506232,0,2*rise-.043);
  if(j===0)plant();
  else{const n=littoral32.length;clearLanding35(plant);littoral32.length=n}
 }
 for(const k of [-1,1]){
  for(let i=0;i<4;i++){
   const x=k*(6.35+i*1.9);
   trimHedge(x,.056,21.937,1.96,1.3,1.3,0x658939);
   box(x,.112,21.937,1.956,.235,1.398,0x938a76,M.stone)
  }
 }
 seed=prev
}


// Keep the original coordinates for the compatibility renderer. Only the surveyed
// strips and the branch cards of the original avenue trees receive an override.
let avenueTree33=false;
const jacTips49=[];
const avenueTrees33=[],edits33=[],bouquets33=new T.Group(),mini33=[],pairs33=[];
function saveChanges33(g,ptr,records,pos,uv,tint,linear){
 for(const record of records){
  const j=record.start+ptr,n=record.len,t=record.tree;
  const u0=uv.slice(j*2,(j+n)*2),u1=t?new Float32Array(n*2):new Float32Array(record.uv);
  if(u1.length!==u0.length)throw Error("Road cross-section length");
  const a=t?pos:tint,b=a.slice(j*3,(j+n)*3),c=b.slice();
  for(let i=0;i<n*3;i++)
   c[i]=t?b[i%3]:Math.min(255,Math.round(255*linear[record.start*3+i]*record.ratio[i%3]));
  edits33.push([g,t?'position':'color',j,n,u0,u1,b,c,record.solid49])
 }
}
function activate33(on){
 const mod=new Map();
 for(const [g,k,j,n,u0,u1,b,c] of edits33){
  for(let [a,nm,data] of [[g.attributes.uv,2,on?u1:u0],[g.attributes[k],3,on?c:b]]){
   a.array.set(data,j*nm);
   const z=mod.get(a)||[Infinity,0];
   z[0]=Math.min(z[0],j*nm);z[1]=Math.max(z[1],(j+n)*nm);mod.set(a,z);
  }
 }
 for(const [a,z] of mod){a.clearUpdateRanges?.();a.addUpdateRange?.(z[0],z[1]-z[0]);a.needsUpdate=true}
 bouquets33.visible=on;
 renderer.shadowMap.needsUpdate=true;viewDirty=true;startray.x=999;
}
function stream33(k){return ()=>((k=Math.imul(k,1664525)+1013904223>>>0)/4294967296)}
function plant33(){
 const fallen={"p":[-0.035507,0.003687,-0.010876,-0.035622,0.002944,-0.009651,-0.035509,0.001782,-0.009561,-0.035291,0.00076,-0.010221,-0.035025,0.00044,-0.01166,-0.034815,0.000603,-0.013077,-0.034771,0.001432,-0.013919,-0.034824,0.002419,-0.014266,-0.035033,0.003302,-0.013566,-0.035293,0.003918,-0.012367,-0.030111,0.004577,-0.009645,-0.030309,0.003275,-0.007519,-0.030109,0.001248,-0.007376,-0.029728,0.0,-0.00854,-0.029265,0.0,-0.011052,-0.028901,0.0,-0.01352,-0.028827,0.000668,-0.014977,-0.028921,0.00239,-0.015569,-0.029287,0.003925,-0.014338,-0.02974,0.004989,-0.012241,-0.024607,0.004064,-0.009444,-0.024777,0.002926,-0.007604,-0.024601,0.001165,-0.007492,-0.024268,0.0,-0.008514,-0.023867,0.0,-0.010701,-0.023552,0.0,-0.012843,-0.023489,0.000685,-0.0141,-0.023573,0.002183,-0.014604,-0.023892,0.003512,-0.013525,-0.024286,0.004431,-0.011697,-0.013248,0.006043,-0.006714,-0.013495,0.004907,-0.004393,-0.013487,0.003022,-0.003154,-0.013223,0.000985,-0.003402,-0.012869,0.0,-0.004317,-0.012393,0.0,-0.006419,-0.011944,0.0,-0.009024,-0.011552,0.0,-0.011549,-0.011319,0.0,-0.013691,-0.011301,0.000246,-0.014886,-0.011354,0.001929,-0.015703,-0.011613,0.003725,-0.015322,-0.012011,0.005145,-0.013814,-0.012455,0.006368,-0.011879,-0.012915,0.006719,-0.009254,0.001125,0.010499,-0.001692,0.000732,0.008607,0.002056,0.000758,0.005514,0.004015,0.001197,0.002197,0.003546,0.001782,0.0,0.001993,0.002561,0.0,-0.001475,0.00329,0.0,-0.005733,0.003923,0.0,-0.009846,0.004295,0.0,-0.013307,0.004314,0.001193,-0.015205,0.004216,0.003951,-0.016483,0.003787,0.00687,-0.015803,0.003134,0.009158,-0.013299,0.002406,0.011119,-0.010104,0.00166,0.011645,-0.005813,0.012871,0.014088,0.002345,0.01245,0.011984,0.00641,0.012488,0.008584,0.008498,0.012978,0.004964,0.007926,0.013624,0.001634,0.006175,0.014478,0.0,0.002347,0.015271,0.0,-0.002317,0.01596,0.0,-0.00681,0.016357,0.001192,-0.010565,0.01637,0.004045,-0.012595,0.016253,0.007071,-0.013944,0.015776,0.010256,-0.013149,0.015059,0.012733,-0.01037,0.014261,0.014845,-0.006842,0.013448,0.01538,-0.002141,0.01833,0.015973,0.004396,0.020145,0.015589,0.009082,0.021402,0.013954,0.012553,0.020214,0.010377,0.012223,0.01836,0.006609,0.010261,0.021094,0.004403,0.01046,0.023196,0.002414,0.008903,0.022434,0.001012,0.00443,0.021275,0.001163,-0.000336,0.024195,0.001598,-0.003097,0.026175,0.002749,-0.006046,0.024779,0.004407,-0.008666,0.022408,0.006259,-0.010066,0.024764,0.009258,-0.011076,0.026079,0.012332,-0.011191,0.024063,0.013899,-0.009882,0.020409,0.01439,-0.008292,0.022103,0.0174,-0.00518,0.022908,0.019343,-0.001342,0.020899,0.018166,0.001802,0.020358,0.018342,0.00657,0.022623,0.018718,0.01123,0.025475,0.018945,0.016245,0.0267,0.017582,0.019199,0.025539,0.014446,0.018927,0.02274,0.010467,0.016149,0.020309,0.006893,0.013995,0.023386,0.005137,0.015044,0.027109,0.003548,0.01587,0.029055,0.001961,0.014488,0.028289,0.000575,0.010545,0.025559,0.0,0.005242,0.024304,0.000922,0.000852,0.027633,0.001209,-0.001064,0.031554,0.001928,-0.003055,0.03336,0.003037,-0.005414,0.032043,0.004323,-0.007745,0.028517,0.00555,-0.009553,0.025644,0.007052,-0.010069,0.028567,0.009691,-0.011067,0.03201,0.012946,-0.011815,0.033262,0.015606,-0.011778,0.031427,0.016791,-0.010812,0.027519,0.016607,-0.009271,0.022756,0.016129,-0.008486,0.025057,0.01931,-0.005975,0.02782,0.022821,-0.002652,0.028647,0.024504,0.000699,0.026808,0.023459,0.003221,0.02322,0.020476,0.004685,0.020794,0.019321,0.007438,0.023419,0.019912,0.01279,0.026715,0.02035,0.01861,0.02813,0.018925,0.021987,0.026786,0.015409,0.021546,0.02355,0.010888,0.018154,0.020715,0.006845,0.015632,0.024254,0.004892,0.017025,0.028539,0.003109,0.018193,0.030763,0.001343,0.016765,0.029844,0.0,0.012304,0.026649,0.0,0.006215,0.025149,0.000561,0.001212,0.028995,0.00081,-0.000818,0.033538,0.001536,-0.002977,0.035622,0.00273,-0.005557,0.03407,0.004154,-0.008084,0.029948,0.005523,-0.00999,0.026577,0.007197,-0.01034,0.029997,0.010116,-0.011543,0.034026,0.01378,-0.012508,0.035506,0.016736,-0.012529,0.033394,0.017944,-0.011419,0.028873,0.017534,-0.009615,0.023372,0.01681,-0.008796,0.026079,0.020505,-0.006082,0.029314,0.024634,-0.002417,0.030308,0.026598,0.00127,0.028213,0.025328,0.003977,0.024092,0.021767,0.005441,0.01891,0.014586,0.00334,0.01866,0.011365,0.007103,0.01904,0.007164,0.007611,0.019905,0.003588,0.004668,0.020924,0.002003,-0.000602,0.021708,0.003015,-0.006184,0.021957,0.006236,-0.009948,0.021577,0.010437,-0.010455,0.020713,0.014013,-0.007512,0.019694,0.015598,-0.002243,0.014311,0.009652,-0.001406,0.014317,0.006463,0.00074,0.015134,0.004028,-0.002687,0.015633,0.005713,-0.006951,0.015124,0.009188,-0.006159,0.011857,0.006104,-0.00427],"c":[115,94,103,121,98,108,113,92,101,115,94,103,107,87,95,116,94,103,107,87,95,119,97,106,112,91,99,124,101,110,114,93,102,121,99,108,113,92,101,118,96,105,107,87,95,117,95,104,109,89,97,121,98,107,110,90,98,123,100,109,87,69,134,94,75,146,85,67,132,89,70,138,83,66,128,88,69,136,80,64,124,92,73,143,87,69,134,94,75,146,114,91,177,118,93,182,117,92,180,111,88,171,114,90,177,112,89,174,104,82,161,110,87,171,110,87,170,104,82,160,116,92,179,117,93,181,108,86,168,115,91,178,119,94,184,126,102,192,137,111,208,132,107,202,122,99,187,134,109,204,126,102,193,119,96,181,127,103,194,127,103,194,118,96,180,132,107,201,131,106,199,128,104,195,133,108,203,133,108,203,123,98,191,128,101,198,131,104,203,120,95,186,126,100,195,124,98,192,116,92,180,121,96,188,119,94,184,112,89,173,123,98,191,123,98,191,118,94,183,125,99,194,131,103,202,125,101,191,133,108,203,139,113,213,132,107,202,127,103,194,126,102,192,129,105,197,129,105,197,122,99,187,121,98,185,129,104,196,122,99,187,119,97,182,127,103,194,129,105,198,130,106,198,127,103,194,128,104,196,135,109,206,136,110,207,174,151,232,176,153,234,182,158,243,186,161,247,174,151,231,171,148,227,166,144,221,168,146,224,178,154,237,179,155,238,169,146,225,159,138,212,155,134,206,159,138,212,168,145,223,171,149,228,164,142,218,164,142,218,162,141,216,164,142,218,169,146,225,179,156,239,171,148,228,166,144,220,166,144,220,174,150,231,181,157,241,180,156,239,184,160,245,172,149,229,174,151,232,170,147,226,182,158,243,182,158,243,181,157,241,167,145,223,165,143,220,171,148,227,171,149,228,179,155,238,170,147,226,159,138,212,158,137,211,160,139,213,172,149,229,172,149,229,170,147,226,157,137,210,162,141,216,165,143,220,171,149,228,174,151,232,170,147,226,165,143,219,167,145,223,170,148,227,176,153,235,178,154,237,184,159,244,171,148,227,157,138,199,176,155,223,157,138,199,176,155,223,192,177,215,216,199,242,192,177,215,176,155,223,157,138,199,176,155,223,233,215,249,233,215,249,253,231,161,253,231,161,233,215,249,75,60,116],"i":[0,1,10,1,11,10,1,2,11,2,12,11,2,3,12,3,13,12,3,4,13,4,14,13,4,5,14,5,15,14,5,6,15,6,16,15,6,7,16,7,17,16,7,8,17,8,18,17,8,9,18,9,19,18,9,0,19,0,10,19,10,11,20,11,21,20,11,12,21,12,22,21,12,13,22,13,23,22,13,14,23,14,24,23,14,15,24,15,25,24,15,16,25,16,26,25,16,17,26,17,27,26,17,18,27,18,28,27,18,19,28,19,29,28,19,10,29,10,20,29,20,31,30,20,21,31,21,32,31,21,22,32,22,33,32,22,34,33,22,23,34,23,35,34,23,24,35,24,36,35,24,37,36,24,25,37,25,38,37,25,26,38,26,39,38,26,40,39,26,27,40,27,41,40,27,28,41,28,42,41,28,43,42,28,29,43,29,44,43,29,20,44,20,30,44,30,31,45,31,46,45,31,32,46,32,47,46,32,33,47,33,48,47,33,34,48,34,49,48,34,35,49,35,50,49,35,36,50,36,51,50,36,37,51,37,52,51,37,38,52,38,53,52,38,39,53,39,54,53,39,40,54,40,55,54,40,41,55,41,56,55,41,42,56,42,57,56,42,43,57,43,58,57,43,44,58,44,59,58,44,30,59,30,45,59,45,46,60,46,61,60,46,47,61,47,62,61,47,48,62,48,63,62,48,49,63,49,64,63,49,50,64,50,65,64,50,51,65,51,66,65,51,52,66,52,67,66,52,53,67,53,68,67,53,54,68,54,69,68,54,55,69,55,70,69,55,56,70,56,71,70,56,57,71,57,72,71,57,58,72,58,73,72,58,59,73,59,74,73,59,45,74,45,60,74,60,76,75,60,61,76,61,77,76,61,62,77,62,78,77,62,63,78,63,79,78,63,80,79,63,64,80,64,81,80,64,65,81,65,82,81,65,66,82,66,83,82,66,84,83,66,67,84,67,85,84,67,68,85,68,86,85,68,69,86,69,87,86,69,88,87,69,70,88,70,89,88,70,71,89,71,90,89,71,72,90,72,91,90,72,92,91,72,73,92,73,93,92,73,74,93,74,94,93,74,60,94,60,75,94,75,96,95,75,76,96,76,97,96,76,77,97,77,98,97,77,99,98,77,78,99,78,100,99,78,79,100,79,101,100,79,102,101,79,80,102,80,103,102,80,81,103,81,104,103,81,105,104,81,82,105,82,106,105,82,83,106,83,107,106,83,108,107,83,84,108,84,109,108,84,85,109,85,110,109,85,111,110,85,86,111,86,112,111,86,87,112,87,113,112,87,114,113,87,88,114,88,115,114,88,89,115,89,116,115,89,117,116,89,90,117,90,118,117,90,91,118,91,119,118,91,120,119,91,92,120,92,121,120,92,93,121,93,122,121,93,123,122,93,94,123,94,124,123,94,75,124,75,95,124,95,96,125,96,126,125,96,97,126,97,127,126,97,98,127,98,128,127,98,99,128,99,129,128,99,100,129,100,130,129,100,101,130,101,131,130,101,102,131,102,132,131,102,103,132,103,133,132,103,104,133,104,134,133,104,105,134,105,135,134,105,106,135,106,136,135,106,107,136,107,137,136,107,108,137,108,138,137,108,109,138,109,139,138,109,110,139,110,140,139,110,111,140,111,141,140,111,112,141,112,142,141,112,113,142,113,143,142,113,114,143,114,144,143,114,115,144,115,145,144,115,116,145,116,146,145,116,117,146,117,147,146,117,118,147,118,148,147,118,119,148,119,149,148,119,120,149,120,150,149,120,121,150,121,151,150,121,122,151,122,152,151,122,123,152,123,153,152,123,124,153,124,154,153,124,95,154,95,125,154,125,126,155,126,127,155,127,128,155,128,156,155,128,129,156,129,130,156,130,131,156,131,157,156,131,132,157,132,133,157,133,134,157,134,158,157,134,135,158,135,136,158,136,137,158,137,159,158,137,138,159,138,139,159,139,140,159,140,160,159,140,141,160,141,142,160,142,143,160,143,161,160,143,144,161,144,145,161,145,146,161,146,162,161,146,147,162,147,148,162,148,149,162,149,163,162,149,150,163,150,151,163,151,152,163,152,164,163,152,153,164,153,154,164,154,125,164,125,155,164,155,156,165,156,157,165,157,166,165,157,158,166,158,159,166,159,167,166,159,160,167,160,161,167,161,168,167,161,162,168,162,163,168,163,169,168,163,164,169,164,155,169,155,165,169,169,165,170,165,166,170,166,167,170,167,168,170,168,169,170]};
 const ranges=[],twig=[],dropped33=[];
 // Freeze the accepted specimen's three independent streams at the first
 // branch, regardless of how many other trees were planted before it.
 const nearRand=stream33(2423473137),sprout49=stream33(3675923677);
 const groundPetal=stream33(92573),buds=stream33(1229566400);
 let rng=groundPetal;
 const R=(a,b)=>a+rng()*(b-a);
 const gateSpace=(x,y,s)=>{let [X,S]=Gate.at(x,s);return V(X,y,-S)};
 function seg(p,q,r,top){
  const axis=q.clone().sub(p).normalize(),a=axis.clone().cross(V(0,0,1)).normalize(),b=axis.clone().cross(a),base=twig.length/6;
  for(let i=0;i<4;i++){
   let j=i%3,A=TAU*j/3,n=a.clone().multiplyScalar(Math.cos(A)).addScaledVector(b,Math.sin(A));
   for(let l=0;l<2;l++){
    let v=(l?q:p).clone().addScaledVector(n,l?top:r);twig.push(v.x,v.y,v.z,n.x,n.y,n.z)
   }
  }
 }
 // Advance the flowering rhythm, retaining the same offsets as the
 // original plant. No textures or meshes are allocated by these samplers.
 const spray=()=>{for(let n=0;n<6;n++)rng()};
 const atom=()=>{};
 jacTips49.length=0;
 // Endpoints are written only after Gate.at() placement, in world XYZ.
 // All child geometry takes its origin from one of these exact twig rings.
 const bud49=(p,parent,scale,flower)=>{
   const dir=p.clone().sub(parent).normalize();
   const light=sat(.49+.056*p.y+.075*dir.y,.55,1.18);
   jacTips49.push({p,parent,dir,scale,light,flower,hero:true})
 };
 for(const tree of avenueTrees33){
  const solid49=tree.hero;rng=tree.hero?buds:groundPetal;
  const world=tree.gate?gateSpace:((x,y,s)=>V(x,y,-s));
  const startT=twig.length/6;
  const {x,y,s,h,n,tips}=tree;
  const trunk=world(x,y,s),phase=R(0,6.28),season=R(-.23,.27),lum=R(.83,1.15);
  if(tree.hero){
  tree.anchors=[];
  // Alternate short snapped shoots and hanging forks at the actual bark ring.
  for(const [X,Y,S,A,k] of tree.laterals){
   const p=world(X,Y,S),ang=A+(tree.gate?-Gate.a:0)+(Math.sin(k)<0?-1:1)*(.7+.64*sprout49());
   const side=V(-Math.sin(ang),0,Math.cos(ang)),d=V(Math.cos(ang),.24+sprout49()*.64,Math.sin(ang));
   const L=.39+.91*sprout49(),a=p.clone().addScaledVector(d,L*.55),e=a.clone().addScaledVector(d,L*.46);
   e.y-=L*.29;e.addScaledVector(side,.19*Math.sin(k));
   seg(p,a,.038,.023);seg(a,e,.023,.011);
   if(sprout49()<.16)continue;
   const u=a.clone().addScaledVector(side,.43);u.y+=.2;
   seg(a,u,.019,.006);
   if(solid49){bud49(u,a,.59,.12);bud49(e,a,.71,.14)}
   for(const q of [u,e]){
    for(let l=0;l<5;l++)atom(8,q,-ang+1.48*l,1.53*sprout49()-.77,sprout49()*1.56-.76,
      .69+.74*sprout49(),.69+.59*sprout49())
   }
  }
  for(let {x:X,y:Y,s:S,w,Z,t,rank} of tips){
   let root=world(X,Y,S),A=Math.atan2(root.z-trunk.z,root.x-trunk.x),spread=w*.335;
   if(solid49)A=Z-Gate.a;
   const power=(.89+.23*t)*lum;
   const shoots=rank===4?4:rank===3?5:n===0?11:8;
   const burst=R(-.16,.23)+season;
   for(let j=0;j<shoots;j++){
    let angle=A+j*2.399+R(-.48,.48);
    if(solid49)angle=A+Math.atan2(Math.sin(angle-A),Math.cos(angle-A)+.47);
    const v=V(Math.cos(angle),0,Math.sin(angle));
    const L=spread*R(.28,.93),up=j===0?R(.23,.67):R(-.55,.55);
    const d=root.clone().addScaledVector(v,L*.49);d.y+=L*(up*.34+R(.08,.29));
    const e=root.clone().addScaledVector(v,L);e.y+=L*up;
    const Q=R(.008,.023);
    if(solid49){
     const stem=archLimb51(archLimb51([[root.x,root.y,root.z,Q],[d.x,d.y,d.z,Q*.59],[e.x,e.y,e.z,Q*.24]]));
     for(let h=1;h<stem.length;h++){
      const a=stem[h-1],b=stem[h];seg(V(a[0],a[1],a[2]),V(b[0],b[1],b[2]),a[3],b[3])
     }
    }else{seg(root,d,Q,Q*.59);seg(d,e,Q*.59,Q*.24)}
    if(n&&j%3===1){
     const a=angle+.8*Math.sin(A+j),b=e.clone().add(V(.47*Math.cos(a),.52*sprout49()-.36,.47*Math.sin(a)));
     seg(e,b,Q*.25,Q*.09);
     for(let l=0;l<3;l++)atom(8,b,-a+1.57*(l-1),sprout49()*2.-1.,sprout49()-.62,
       .83+.82*sprout49(),.84+.53*sprout49())
    }
    let fork49;
    if((j&1)===1){
     const f=d.clone().lerp(e,.37).add(V(-v.z*.12,-.091,v.x*.12));
     seg(d,f,.012,.005);
     fork49=f;
     spray(f,angle+.84,-.42+up*.5,spread*R(.55,.91),rng()<.48?3:2,power*.84)
    }
    const bud=(rng()+burst),petal=bud<.26?3:bud<.42?2:bud<.69?1:0;
    if(solid49){
     const f=petal===3?.05:petal===2?.34:petal===1?.69:.93;
     bud49(e,d,sat(.6+.34*L,.66,1.15),f);
     if(fork49)bud49(fork49,d,.65+.145*L,f*.48)
    }
    const ll=spread*R(.68,1.09);
    spray(d,angle+R(-.6,.6),up+R(.05,.76),ll,petal,power*R(.78,1.16));
    spray(e,angle+R(-1.61,1.5),up+R(-.56,.82),ll*R(.55,.95),rng()<.36?3:petal,power*R(.73,1.23));
    if(j%2===0)spray(root,angle+R(.1,.84),R(.22,1.6),ll*1.08,(petal+1)%4,power*R(.61,.92));
    for(let k=0;k<3;k++){
     const origin=k===0?d:e,a=angle+(k===1?-.88:k===2?.89:0)+.63*(nearRand()-.5);
     atom(4,origin,-a,(nearRand()-.5)*2,up+nearRand()*.74-.21,1.12+.59*nearRand(),.75+.66*nearRand());
     if(petal<3&&k!==1)atom(Math.floor(nearRand()*3),origin,-a-.15,(nearRand()-.5)*4,up+.46*(nearRand()-.5),.91+.5*nearRand(),.79+.39*nearRand(),true)
    }
    if(petal!==3&&j%2===0){
      const roll=up+R(-.88,.48);
      atom((j+rank)%3,e,-angle,R(-1.7,1.6),roll,R(.77,1.26),R(.81,1.14));
      tree.anchors.push(e)
    }
   }
  }
  if(tree.gate&&n){
   let seen=[];
   const sign=s<roadAxis(x)?1:-1;
   const lobes=tree.anchors.slice().sort((a,b)=>a.y-b.y);
   for(const elbow of lobes.slice(1)){
    if(seen.length>=3)break;
    if(seen.some(v=>v.distanceTo(elbow)<2.42)||elbow.y-y<3.67)continue;
    seen.push(elbow);
    const trial=seen.length===1;
    const az=Gate.a+sign*PI*.5+(trial?0:nearRand()*2.46-1.23);
    const direction=V(Math.cos(az),0,-Math.sin(az)),cross=V(direction.z,0,-direction.x);
    const a=elbow.clone().addScaledVector(direction,.52).addScaledVector(cross,.09);
    a.y+=.098;
    const b=a.clone().addScaledVector(direction,.56).addScaledVector(cross,-.13);b.y-=.29;
    const f=b.clone().addScaledVector(direction,.46).addScaledVector(cross,.06);
    f.y-=Math.min(.434,elbow.y-y-3.5);
    seg(elbow,a,.021,.015);seg(a,b,.015,.0092);seg(b,f,.0092,.006);
    if(solid49){bud49(a,elbow,.86,.36);bud49(b,a,.87,.72);bud49(f,b,.98,.97)}
    for(let j=0;j<4;j++){
     let origin=[a,a,b,f][j],ang=az+(j<2?j?-.81:.69:j===2?-.38:.42),tilt=[-.32,-.57,-.83,-.69][j];
     spray(origin,-ang,tilt,.94,j===0?3:1,.89);
     atom(4,origin,ang+.82,.32,tilt-.31,1.19,.85);
     atom(4,origin,ang-.83,.12,tilt-.18,.91,.91);
     const rep=j===3?8:4;
     for(let k=0;k<rep;k++){
      const ro=tilt+(nearRand()-.5)*.85,angle=ang+(nearRand()-.5)*1.66;
      atom(5+(k+j)%3,origin,angle,nearRand()*3.23,ro-.23,.82+.48*nearRand(),.82+.37*nearRand(),k>=2)
     }
    }
   }
  }
  ranges.push([0,0,startT/8*18,(twig.length/6-startT)/8*18,trunk.clone().add(V(0,h*.67,0)),Math.max(9,h*.93)]);
  }
  if(!tree.gate)continue;
  const side=Math.sign(s-roadAxis(x));
  // Several small pockets along the downhill edge, leaving the traffic markings clear.
  for(let k=0;k<114;k++){
   const gutter=k<45;
   let X=x+R(-3.8,3.8)*(k%3?1:.47),l=gutter?R(6.15,6.917):R(7.395,11.24);
   if(Math.abs(X)>65||Math.abs(X)<9.55&&side>0||X>10&&X<16||lotOpening(X)&&side<0)continue;
   let S=roadAxis(X)+side*l*roadStretch(X);
   if(Math.abs(X-x)<1.49&&Math.abs(S-s)<1.53||S>schoolEdge(X)-.525)continue;
   const a=streetTilt(X),height=streetGround(X,S);
   const G=world(X,height+.0035,S),q=new T.Quaternion().setFromAxisAngle(V(0,1,0),Gate.a);
   q.multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),a)).multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),R(0,TAU)));
   const sc=R(.71,1.28);
   dropped33.push([new T.Matrix4().compose(G,q,V(sc,sc,sc)),R(.68,1.08),G]);
  }
 }
 const t=new T.BufferGeometry(),ti=[];
 const ar=new T.InterleavedBuffer(new Float32Array(twig),6);
 t.setAttribute('position',new T.InterleavedBufferAttribute(ar,3,0));
 t.setAttribute('normal',new T.InterleavedBufferAttribute(ar,3,3));
 for(let i=0;i<ar.count;i+=8)for(let j=i;j<i+6;j+=2)ti.push(j,j+2,j+1,j+1,j+2,j+3);
 t.setIndex(ti);
 const woodMat=new T.MeshLambertMaterial({color:0x594437,side:T.DoubleSide});
 function section(src,start,count,mat,p,r,casts){
  const piece=new T.BufferGeometry();
  for(const [key,val] of Object.entries(src.attributes))piece.setAttribute(key,val);
  piece.setIndex(src.index);piece.setDrawRange(start,count);
  piece.boundingSphere=new T.Sphere(p,r);
  const m=new T.Mesh(piece,mat);m.castShadow=casts;m.receiveShadow=true;bouquets33.add(m)
 }
 for(let i=0;i<ranges.length;){
  let [cnt,first,ti,tn,p,r]=ranges[i++];
  let shell=new T.Sphere(p,r);
  while(i<ranges.length&&shell.center.distanceTo(ranges[i][4])<29&&shell.radius<23){
   let [k,a,b,j,x,h]=ranges[i++];
   shell.union(new T.Sphere(x,h));cnt+=k;tn+=j
  }
  p=shell.center;r=shell.radius;
  section(t,ti,tn,woodMat,p,r,false)
 }
 const dropped=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
 {
  const v=fallen,sp=new T.BufferGeometry(),rgb=[];
  for(let i=0;i<v.c.length;i+=3){
   let c=C().setRGB(v.c[i]/255,v.c[i+1]/255,v.c[i+2]/255,T.SRGBColorSpace);
   rgb.push(c.r,c.g,c.b)
  }
  sp.setAttribute('position',new T.Float32BufferAttribute(v.p,3));sp.setAttribute('color',new T.Float32BufferAttribute(rgb,3));sp.setIndex(v.i);sp.computeVertexNormals();
  const records=dropped33,inst=new T.InstancedMesh(sp,dropped,records.length);
  inst.frustumCulled=false;inst.receiveShadow=true;inst.count=0;
  inst.instanceMatrix.setUsage(T.DynamicDrawUsage);inst.setColorAt(0,C(0xffffff));inst.instanceColor.setUsage(T.DynamicDrawUsage);
  bouquets33.add(inst);
  let oldYaw=1000,oldPitch=1000,oldF=0,oldAspect=0,oldQ=-1,oldR=-1;
  const extent=new T.Box3();
  for(const v of records)extent.expandByPoint(v[2]);
  const origin=V(9000,9000,9000),tmp=new T.Matrix4(),white=C();
  animated.push(()=>{
   if(!bouquets33.visible||compatibility.active)return;
   if(extent.distanceToPoint(cam.position)>23){inst.visible=false;inst.count=0;oldF=0;return}
   if((quality===oldQ&&relax===oldR&&cam.aspect===oldAspect&&origin.distanceToSquared(cam.position)<.008&&Math.abs(oldYaw-cam.rotation.y)<.025&&Math.abs(oldPitch-cam.rotation.x)<.025&&oldF===cam.fov))return;
   origin.copy(cam.position);oldPitch=cam.rotation.x;oldYaw=cam.rotation.y;oldF=cam.fov;oldQ=quality;oldR=relax;oldAspect=cam.aspect;
   let n=0;
   const forward=cam.getWorldDirection(V()),vf=cam.fov*PI/360;
   const ca=Math.cos(Math.atan(Math.tan(vf)*Math.hypot(1,cam.aspect)));
   const rel=V();
   for(const [m,power,p,near] of records){
    let r=15;
    r*=(quality===2?1:quality===1?.82:.59)*(relax?.9:1);
    const a=p.distanceToSquared(origin);
    if(a>=r*r||rel.copy(p).sub(origin).dot(forward)<Math.sqrt(a)*ca-0.88)continue;
    let d=sat((r-Math.sqrt(a))/(r*.36));d=d*d*(3-2*d);
    tmp.copy(m).scale(V(d,d,d));
    inst.setMatrixAt(n,tmp);inst.setColorAt(n,white.setRGB(power,power,power));n++
   }
   inst.count=n;inst.visible=n>0;
   if(n){inst.instanceMatrix.needsUpdate=true;inst.instanceColor.needsUpdate=true}
  });
 }
 scene.add(bouquets33);
 flowering49(jacTips49);
}

// 聂耳东路，校门西北坡。d=-x 向下坡递增，v 向校园侧增加。用同一套插值样条放样路面、标线与碰撞。
let westCarry,streetW;
function streetSurfaces(){return streetW??=westSurfaces()}
function westCurve(q,t){
 const end=q.length-1;
 if(t<=q[0][0])return q[0][1];
 if(t>=q[end][0])return q[end][1];
 let i=1;while(q[i][0]<t)i++;
 const [a,A,m]=q[i-1],[b,B,n]=q[i],p=b-a,r=(t-a)/p,s=1-r;
 return A+(B-A)*r*r*(3-2*r)+p*r*s*(s*m-r*n)
}
const lowerW=[[58,-15.20515164,.043],[72,-15.14,-.015],[83,-15.89,-.188],[96,-20.18,-.379],[112,-25.48,-.207],[124,-26.56,.037],[144,-23.04,.258],[166,-16.92,.258],[180,-14,.136]];
const upperW=[[58,-10.029,.043],[75,-10.73,-.033],[83,-10.84,.011],[95,-10.21,.085],[112,-9.46,.028],[123,-8.32,.222],[134,-4.58,.48],[152,5.41,.545],[167,12.71,.382],[179,14.85,-.052],[188,13.44,-.257],[199,10.65,-.184]];
const lowerSlopeW=[[58,-2.541,-.066],[97,-5.175,-.073],[128,-8.96,-.128],[153,-11.73,-.066],[163,-12,0]];
const highSlopeW=[[96,-5.103,-.073],[109,-5.72,-.022],[134,-6.14,-.024],[146,-6.89,-.119],[166,-10.05,-.168],[187,-12,0]];
const crossingW=[[-145,-120,-.08],[-76,-137,-.39],[-40,-161,-.77],[-14,-180,-.708],[12,-199,-.601],[34,-208,-.33],[80,-223,-.411]];
const outgoingW=[[180,-14,-.44],[212,-26.83,-.29],[242,-31.32,-.026],[274,-30.67,-.022],[312,-35,-.16]];
function dongX(v){return westCurve(crossingW,v)}
function westBeyond(x){return westCurve(outgoingW,-x)}
function westBranch(x){return westCurve(upperW,-x)}
function westHigh(x){return x>=-96?streetY(x):westCurve(highSlopeW,-x)}
function westHalf(x){return 7-.68*roadEase((-x-75)/23)+.55*roadEase((-x-122)/36)}
function westBWidth(x){return 2.36+.32*roadEase((-x-113)/27)+.68*roadEase((-x-153)/38)}
function westInside(x){return westBranch(x)-westBWidth(x)}
function westEdge(x){return x>=-58?roadAxis(x)+7*roadStretch(x):westBranch(x)+westBWidth(x)-.50*(1-roadEase((-x-58)/12))}
function westWall(x){return x>=-58?-.31:westEdge(x)+7.60-3.45*roadEase((-x-88)/24)+1.72*roadEase((-x-137)/22)}
function westOpen(x,s){
 const [u,v]=Gate.local(x,s);
 return u>=-209.5&&u<=-55&&v>=-51&&v<=(u<-116?29:-.25)
}
function westPark(x,v){return 1.86*roadEase((-x-58)/18)*roadEase((150+x)/31)*roadEase((roadAxis(x)-v-11.7)/6)}
function westFloor(x,v){
 const m=roadAxis(x),lo=streetY(x),h=westHigh(x),d=v-m,B=westEdge(x),w=westHalf(x);
 if(x<=-163&&v<m+w+.04)return x< -180?-12.11:-12.105;
 if(x<=-188)return -12.11;
 if(d< -w)return lo+westPark(x,v);
 if(v>B)return h;
 if(x<=-96&&v>=westInside(x))return h-.107;
 if(d>w&&x<=-96)return lo+.053;
 return lo+mix(-.047-.087*Math.min(1,Math.abs(d)/w),-.105,sat(-x-162))
}
function westStreet(){
 const back=seed;seed=6572195;
 const white=0xf6f3ed,yellow=0xf8c250;
 const far=(m,k={})=>setMat(m.clone(),{...m.userData,reach:518,nocast:true,...k});
 const {masonry:ash,asphalt:road,sidewalk:pave}=streetSurfaces();
 const paint=far(M.mark),stone=far(M.rough),grass=far(M.grass);
 const metal=far(M.metal),curb=0xd7d1c7;
 // A continuous cross-section with joins at the divider noses. Batch by material.
 const binsW=new Map();
 function face(p,m,col,side=1){
  let g=binsW.get(m);
  if(!g){g={p:[],t:[],idx:[],c:[]};binsW.set(m,g)}
  const i=g.p.length/3,t=C(col);
  for(let [x,y,v] of p){
   g.p.push(x,y,-v);g.c.push(t.r,t.g,t.b);
   if(m===ash)g.t.push(x/4.08,y/4.08);
   else g.t.push(x/4.08,v/4.08)
  }
  if(side>0)g.idx.push(i,i+1,i+2,i,i+2,i+3);
  else g.idx.push(i,i+2,i+1,i,i+3,i+2)
 }
 function emit(){
  for(const [mat,f] of binsW){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(f.p,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(f.t,2));g.setIndex(f.idx);g.computeVertexNormals();
   const b=bin(0,0,mat),beg=b.c.length;
   add(g,0,0,0,1,1,1,0xffffff,mat);
   b.c.data.set(f.c,beg);
  }
  binsW.clear()
 }
 function line(x1,v1,x2,v2,w,c,fn=westFloor,dy=.019,m=paint){
  const a=x2-x1,b=v2-v1,r=w*.5/Math.hypot(a,b);
  face([[x1+b*r,v1-a*r],[x2+b*r,v2-a*r],[x2-b*r,v2+a*r],[x1-b*r,v1+a*r]].map(([x,v])=>[x,fn(x,v)+dy,v]),m,c)
 }
 const p=(x,d,h=.019)=>[x,westFloor(x,roadAxis(x)+d)+h,roadAxis(x)+d];
 function segment(x,X){
  const A=roadAxis(x),B=roadAxis(X),y=streetY(x),Y=streetY(X),hi=westHigh(x),HI=westHigh(X);
  const a=westHalf(x),b=westHalf(X),l=A-a,L=B-b,r=A+a,R=B+b,q=westEdge(x),Q=westEdge(X),split=X<=-96;
  const j=westInside(x),J=westInside(X),t=westWall(x),T=westWall(X);
  function band(z,Z,e,E,s,S,y1,y2,m,c,side=1){face([[x,e,z],[X,E,Z],[X,y2,S],[x,y1,s]],m,c,side)}
  const tar=C(0xc3c8cb).lerp(C(0xffffff),roadEase((-x-58)/16));
  const py=x<=-163?-.105:-.047,py1=X<=-163?-.105:-.047;
  const ry=x<=-163?-.105:-.134,ry1=X<=-163?-.105:-.134;
  if(X> -180){
   band(l,L,y+ry,Y+ry1,A,B,y+py,Y+py1,road,tar);
   band(A,B,y+py,Y+py1,r,R,y+ry,Y+ry1,road,tar)
  }
  if(split){
   if(x>=-165){
    const lb=r+.27,LB=R+.27,z=Math.min(lb+2.88,j-.448),Z=Math.min(LB+2.88,J-.448);
    band(r,R,y+ry,Y+ry1,r+.035,R+.035,y+.053,Y+.053,stone,0x867d71);
    band(r+.035,R+.035,y+.053,Y+.053,lb,LB,y+.053,Y+.053,stone,curb);
    band(lb,LB,y+.053,Y+.053,z,Z,y+.053,Y+.053,pave,0xf3ede3);
    band(z,Z,y+.053,Y+.053,j-.42,J-.42,y+.068,Y+.068,grass,0x749448)
   }else if(x>=-182){
    const w=roadEase((-x-165)/17),W=roadEase((-X-165)/17);
    const left=mix(roadAxis(-165)+westHalf(-165),12.2,w),Left=mix(roadAxis(-165)+westHalf(-165),12.2,W);
    band(left,Left,y-.115,Y-.115,left+.12,Left+.12,y+.053,Y+.053,stone,curb);
    band(left+.12,Left+.12,y+.053,Y+.053,j-.4,J-.4,y+.048,Y+.048,grass,0x758e42)
   }
   if(x>=-186){
    const cap=.46*roadEase((-x-96)/8)*roadEase((x+186)/12),Cap=.46*roadEase((-X-96)/8)*roadEase((X+186)/12);
    band(j-.431,J-.431,y-.155,Y-.155,j-.405,J-.405,hi+.099+cap,HI+.099+Cap,ash,0xe2dbd1);
    band(j-.405,J-.405,hi+.099+cap,HI+.099+Cap,j,J,hi+.099+cap,HI+.099+Cap,stone,curb);
    band(j,J,hi+.099+cap,HI+.099+Cap,j,J,hi-.107,HI-.107,ash,0xfaf2e8,-1)
   }
   band(j,J,hi-.107,HI-.107,q,Q,hi-.107,HI-.107,road,0xf6f7f6);
   if(x>=-185){
    for(const [d,D] of [[j+.31,J+.31],[q-.51,Q-.51]])band(d,D,hi-.087,HI-.087,d+.128,D+.128,hi-.087,HI-.087,paint,white);
    if(x< -118&&x%6< -3)band(q-1.47,Q-1.47,hi-.088,HI-.088,q-1.36,Q-1.36,hi-.088,HI-.088,paint,white)
   }
  }else band(r,R,y-.134,Y-.134,q,Q,hi-.134,HI-.134,road,tar);
  for(let k of [-1,1]){
   if(k<0&&x< -153||k>0&&x< -187)continue;
   const s=k<0?l:q,S=k<0?L:Q,h=k<0?y:hi,H=k<0?Y:HI;
   const lip=split&&k>0?-.107:-.134;
   band(s,S,h+lip,H+lip,s+.025*k,S+.025*k,h+.014,H+.014,stone,0x948c85,k);
   band(s+.025*k,S+.025*k,h+.014,H+.014,s+.295*k,S+.295*k,h+.01,H+.01,stone,curb,k);
   if((k<0||x>=-67||split)&&x>=-158){
    face([p(x,k*(a-.55)),p(X,k*(b-.55)),p(X,k*(b-.40)),p(x,k*(a-.40))],paint,white,k)
   }
   if(x>=-96&&x< -67&&k>0)band(q-.5,Q-.5,hi-.115,HI-.115,q-.37,Q-.37,hi-.115,HI-.115,paint,white)
  }
  if(x>=-148){
   band(l-4.94,L-4.94,y,Y,l-.295,L-.295,y+.01,Y+.01,pave,0xf5f3ed);
   band(l-5.05,L-5.05,y+.12,Y+.12,l-4.94,L-4.94,y,Y,stone,curb);
   const parkL=u=>{
    let lo=-119,hi=-26;
    for(let k=0;k<12;k++){let v=(lo+hi)*.5;if(dongX(v)+15>u)lo=v;else hi=v}
    return Math.min(roadAxis(u)-westHalf(u)-5.06,hi)
   };
   function verge(d,D,c,m=grass,h=0){
    const h0=(u,w)=>streetY(u)+westPark(u,w)+h;
    const w=(u,v)=>Math.max(parkL(u),v===-12.05?roadAxis(u)-westHalf(u)-5.05:roadAxis(u)+v);
    const z=w(x,d),Z=w(X,d),r=w(x,D),R=w(X,D);
    band(z,Z,h0(x,z),h0(X,Z),r,R,h0(x,r),h0(X,R),m,c)
   }
   verge(-16.6,-12.05,0x809745);verge(-18.8,-16.6,0x91ad53);verge(-21.38,-18.8,0xe6d3ab,stone);verge(-34,-21.38,0x7a9648);verge(-125,-34,0x768843);
   band(parkL(x),parkL(X),-12.31,-12.31,parkL(x),parkL(X),y+westPark(x,parkL(x)),Y+westPark(X,parkL(X)),stone,0x685945,-1)
  }
  if(x>=-187){
   band(q+.295,Q+.295,hi+.012,HI+.012,t,T,hi,HI,pave,0xfbfbfb);
   band(q+2.26,Q+2.26,hi+.02,HI+.02,q+2.48,Q+2.48,hi+.02,HI+.02,pave,0x888987);
   band(t-1.32,T-1.32,hi+.091,HI+.091,t,T,hi+.091,HI+.091,grass,0x70803e);
   band(t-1.37,T-1.37,hi,HI,t-1.32,T-1.32,hi+.091,HI+.091,stone,curb);
   const top=x=>-.12-2.5*roadEase((-x-84)/33)-3.31*roadEase((-x-135)/38);
   const a=top(x),b=top(X);
   band(t,T,hi-.25,HI-.25,t,T,a,b,ash,0xffffff);
   band(t,T,a,b,t+.72,T+.72,a,b,stone,0xe3d6bc);
   if(x< -107){
    band(t+.72,T+.72,a,b,t+7,T+7,0,0,grass,0x768d44);
    band(t+7,T+7,0,0,61,61,-.04,-.04,grass,0x758946)
   }else band(t+.72,T+.72,a,b,2.26,2.26,0,0,grass,0x657843);
   if(x%1===0){
    const z=(T+t)/2,slope=Math.atan2(T-t,1);
    block(x+.5,hi+1.41,z,1.01,4.42,.256+Math.abs(T-t));
    if(x%4===0){box(x,a+.706,t,.289,1.436,.34,0xfff9f1,stone,slope);box(x,a+1.417,t,.366,.16,.39,0xfff9f1,stone,slope)}
    for(let [lev,w] of [[.108,.19],[.286,.13],[1.18,.142]])bar(x,a+lev,t,X,b+lev,T,w*.67,0xfaf5e9,stone);
    for(let i=0;i<5;i++){
     const r=(i+.5)/5,v=mix(t,T,r),y0=mix(a,b,r);
     tube(x+r,y0+.736,v,.069,.93,0xfffdf7,stone,.061,6);
     tube(x+r,y0+.593,v,.107,.441,0xfffdf7,stone,.072,6);
     tube(x+r,y0+.972,v,.084,.25,0xfffdf7,stone,.103,6)
    }
   }
  }
 }
 for(let i=-199;i< -58;i++)segment(i,i+1);
 const y0=streetY(-96),nose=westInside(-96);
 face([[-96,y0-.136,roadAxis(-96)+westHalf(-96)],[-96,y0-.136,nose],[-96,y0+.095,nose],[-96,y0+.095,roadAxis(-96)+westHalf(-96)]],stone,curb);
 for(let i=0;i<7;i++)box(-95.968,y0+.014+i*.108,nose-.23,.13,.11,.41,i%2?0xf2be36:0x272826,metal,0,-.12);
 for(let i=0;i<10;i++){
  const x=-63.8-9.41*i;
  for(const k of [-1,1]){
   if(k<0&&x< -144)continue;
   const side=u=>k>0?westEdge(u)-.162:roadAxis(u)-westHalf(u)+.165;
   const v=side(x),y=westFloor(x,v),a=Math.atan2(side(x+.5)-side(x-.5),1);
   const t=Math.atan2(westFloor(x+.5,side(x+.5))-westFloor(x-.5,side(x-.5)),1);
   box(x,y+.012,v,.78,.022,.254,0x63635b,metal,a,0,t);
   for(let j=-4;j<=4;j++)box(x+j*.076,y+.026+j*.076*t,side(x+j*.076),.043,.006,.195,0x26292b,metal,a,0,t)
  }
 }
 for(let x=-155;x< -58;x++){
  for(const k of [-1,1]){
   const z=westHalf(x)*k*.49,Z=westHalf(x+1)*k*.49;
   if((x+190)%9<3&&!(x< -80&&x> -99&&k===1))
    face([p(x,z-.07),p(x+1,Z-.07),p(x+1,Z+.07),p(x,z+.07)],paint,white);
  }
  if(x>=-67||x< -152){
   for(const k of [-1,1])face([p(x,k*.11),p(x+1,k*.11),p(x+1,k*.23),p(x,k*.23)],paint,yellow,k)
  }else if((x+192)%8<4)face([p(x,-.096),p(x+1,-.096),p(x+1,.096),p(x,.096)],paint,yellow)
 }
 for(const [x,d,dir] of [[-128,-1.71,1],[-138,1.71,-1],[-145,4.8,-1]]){
  const f=(a,b,A,B,w)=>line(x+dir*a,roadAxis(x+dir*a)+d+b,x+dir*A,roadAxis(x+dir*A)+d+B,w,white);
  f(-2,0,1.9,0,.24);for(let k of [-1,1])f(.51,k*.56,2.09,0,.26)
 }
 for(const [x,d] of [[-73.5,-2.27],[-80.5,2.06],[-122,-1.71],[-132,1.71]]){
   for(let a of [-1,1])for(let b of [-1,1])line(x+a*1.14,roadAxis(x+a*1.14)+d,x,roadAxis(x)+d+.52*b,.106,white)
 }
 // 分岔口的斜向条纹，隔离墙端头向上展开，保留弯道内侧视距。
 for(let i=0;i<7;i++){
  const x=-86.8-1.02*i,v=westEdge(x)-.61-.287*i;
  line(x,v,x+1.95,v-1.35,.395,white)
 }
 for(let x=-97;x< -88;x++){
  const delta=u=>westHalf(u)-.43-.047*(97+u);
  face([p(x,delta(x)),p(x+1,delta(x+1)),p(x+1,delta(x+1)+.135),p(x,delta(x)+.135)],paint,white)
 }
 function fence(a,b,Z,H,isHigh){
  const N=Math.ceil((b-a)/2.16);
  for(let j=0;j<N;j++){
   const u=mix(a,b,j/N),U=mix(a,b,(j+1)/N),z=Z(u),Z1=Z(U),y=H(u),Y=H(U);
   if(isHigh){
    for(let n=0;n<2;n++){
     const c=(j*2+n)%2===0?0xf2bd3e:0x38383a;
     const half=t=>[mix(u,U,t),mix(y,Y,t)+.581,mix(z,Z1,t)];
     bar(...half(n/2),...half((n+1)/2),.065,c,metal)
    }
    box(u,y+.28,z,.09,.62,.103,0x4c4c47,metal)
   }else{
    for(let [h,w] of [[.18,.035],[.855,.047]])bar(u,y+h,z,U,Y+h,Z1,w,0xece9df,metal);
    box(u,y+.467,z,.081,.973,.09,0xe7e6df,metal);
    box(u,y+.913,z,.095,.142,.106,0x366081,metal);
    box(u,y+.041,z,.28,.18,.35,0x52565a,metal);
    for(let j=1;j<=6;j++){
     let t=j/7;box(mix(u,U,t),mix(y,Y,t)+.511,mix(z,Z1,t),.029,.671,.029,0xefece5,metal)
    }
   }
   for(let n=0;n<3;n++){
    let t=(n+.5)/3;
    block(mix(u,U,t),mix(y,Y,t)+.28,mix(z,Z1,t),(U-u)/3+.025,1.55,(isHigh?.35:.107)+Math.abs(Z1-z)/3)
   }
  }
 }
 fence(-153,-103,roadAxis,u=>streetY(u)-.047,false);
 fence(-182,-96.45,x=>westInside(x)-.224,x=>westHigh(x)+.099+.46*roadEase((-x-96)/8)*roadEase((x+186)/12),true);
 const floor=(x,X,v,V,y,m,c)=>face([[x,y,v],[X,y,v],[X,y,V],[x,y,V]],m,c);
 floor(-387,-81,-161,99,-12.32,grass,0x637c42);
 for(let x=-81;x< -58;x++){
  const a=u=>streetY(u)+westPark(u,-119);
  face([[x,-12.4,-119],[x+1,-12.4,-119],[x+1,a(x+1),-119],[x,a(x),-119]],stone,0x91745c,-1)
 }
 for(let k=0;k<21;k++){
  const v=westWall(-187)+(62-westWall(-187))*k/21,V=westWall(-187)+(62-westWall(-187))*(k+1)/21;
  const y=z=>mix(-5.93,0,sat((z-westWall(-187))/7));
  face([[-187,-12.4,v],[-187,-12.4,V],[-187,y(V),V],[-187,y(v),v]],ash,0xaaa18a,-1)
 }
 emit();
 if(typeof westCross==='function')westCross(streetSurfaces());
 westGreen();westLighting();westCity();
 seed=back
}
function westMapFork(){return Array.from({length:40},(_,i)=>{const x=-81-i*3;return Gate.at(x,westBranch(x))})}
function westMapCross(){return Array.from({length:35},(_,i)=>{const v=-65+4*i;return Gate.at(dongX(v),v)})}


// 聂耳东路的行道树、校墙花带、开放绿地与沿街停靠车辆。
function westGreen(){
 const leaf=M.crown,steel=setMat(M.rail.clone(),{reach:384});
 const grass=[0x617d32,0x627d36,0x4c7532,0x406530,0x597e31,0x769136];
 const shapes=[0x698740,0x729c39,0x5c7839,0x4a7c3c,0x628140];
 const soil=0x6e654b,shrubCore=setMat(std({roughness:.94}),{reach:328,nocast:true});
 function tilted(x,y,v,width,depth,c,m,roll,height=.045){
  box(x,y,v,width,height,depth,c,m,0,0,roll)
 }
 function bed(x,v,y,level){
  const r=Math.atan((level(x+.5)-level(x-.5)));
  tilted(x,y+.015,v,1.35,1.36,soil,M.grass,r);
  for(const k of [-1,1]){
   tilted(x,y+.059,v+k*.72,1.53,.088,0xd6cdb5,M.rough,r,.105);
   tilted(x+k*.716,y+.059+k*.716*Math.tan(r),v,.099,1.35,0xcac8bc,M.rough,r,.105)
  }
  block(x,y+1.56,v,.273,3.3,.273);
  add(quad,x,y+.046,v,1.68,1.61,1,0xffffff,M.ao,new T.Quaternion().setFromAxisAngle(V(0,0,1),r).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),-PI/2)))
 }
 function shrub(x,v,y,w,h,bloom=false){
  const green=pick(grass);
  add(sphere,x,y+h*.31,v,w*.321,h*.351,Math.min(w*.36,.398),0x314d24,shrubCore);
  for(let k=0;k<3;k++){
   let a=k*2.112+x*.61;
   add(quad,x+Math.cos(a)*w*.19,y+h*.49,v+Math.sin(a)*.29,w*1.15,h*1.16,1,green,leaf,a+1.5,-.27,.11*Math.cos(x))
  }
  for(let i=0;i<4;i++)add(quad,x+.16*Math.sin(i*5),y+h*.66,v+.17*Math.cos(i*5),w*1.47,h*1.42,1,green,leaf,i*1.466,.07+.18*Math.sin(i),.16*Math.cos(x-i));
  if(bloom)for(let i=0;i<8;i++){
   const a=rand(.55,PI-.4),f=rand(.59,1.339),r=rand(.059,.116),col=pick([0xffca36,0xf6c655,0xeab22e,0xffed98]);
   const X=x+Math.cos(a)*w*.45,Y=y+h*(.44+.52*Math.cos(f)),S=v-.62*Math.sin(a)*Math.sin(f);
   add(quad,X,Y,S,r,r*.93,1,col,M.crown,a-.47,-.46,0);add(quad,X,Y,S,r,r,1,col,M.crown,a-1.8,-.45,.36)
  }
 }
 function canopy(x,v,y,h){
  const color=pick(shapes),r=rand(.38,.519)*h;
  tube(x,y+h*.29,v,h*.016,h*.63,0x675645,M.rough,h*.011,5);
  for(let j=0;j<5;j++){
   let az=rand(0,6.28),a=x+Math.cos(az)*r*.41,b=v+Math.sin(az)*r*.46,o=y+h*(.61+.047*j);
   add(quad,a,o,b,r*2.17,r*1.79,1,color,leaf,j*.725,.11+j*.22-.41,.13*Math.sin(x+j));
   add(quad,a,o+.082,b,r*2.11,r*1.86,1,color,leaf,j*.725+1.47,-.334,.19*Math.cos(v-j))
  }
 }

 // 由墙脚铺开不同宽度的草带，路肩的行道树保留通往远处的视线。
 for(let j=0;j<12;j++){
  let u=-101-j*5.47;
  const inner=roadAxis(u)+westHalf(u)+3.54,outer=westInside(u)-.62,room=outer-inner;
  if(room<1)continue;
  for(let a=0;a<3;a++){
   let X=u-a*1.82;shrub(X,roadAxis(X)+westHalf(X)+3.83,streetY(X)+.098,1.8,.65,j%2===1)
  }
  if(room>4&&j%2!==0)groveStem32(u,streetY(u)+.025,inner+1.48,rand(4.9,6.3),pick(grass));
  if(room>6)for(let a=0;a<3;a++)shrub(u-1.65*a,westInside(u-1.65*a)-1.56,streetY(u-1.65*a),3.2,1.15)
 }
 for(let k of [-1,1]){
  const points=k<0?[-61,-69,-77,-85,-96,-104,-113,-120,-130,-138,-145]:[-61,-70,-83,-93,-102,-115,-125,-135,-148,-157,-170,-177];
  for(let u of points){
   let v=k>0?westEdge(u)+1.25:roadAxis(u)-westHalf(u)-1.33,t=k>0?westHigh:streetY;
   const h=k>0?rand(5.6,7.78):rand(4.54,5.86);
   bed(u,v,t(u),t);groveStem32(u,t(u),v,h,pick(shapes))
  }
 }
 for(let j=0;j<76;j++){
  const x=-59-j*1.642;
  if(j%9===5||j%13===7)continue;
  shrub(x,westWall(x)-.71,westHigh(x)+.06,rand(1.49,2.05),rand(.68,1.21),j%3!==1)
 }
 for(let j=0;j<11;j++){
  const u=-67-j*6.48,v=roadAxis(u)-17.75;
  if(j%3!==0)groveStem32(u,westFloor(u,v),v,rand(6.1,9.5),pick(grass));
  if(j%3===1)for(let k=0;k<4;k++){
   const x=u+1.69*k,s=roadAxis(x)-17.8;
   shrub(x,s,westFloor(x,s),2.11,rand(.63,.96),false)
  }
  const z=roadAxis(u)-24.62;
  if(u>dongX(z)+15)groveStem32(u,westFloor(u,z)-.08,z,rand(7.4,10.2),pick(grass));
 }
 for(let j=0;j<98;j++){
  const x=rand(-145,-64),v=rand(-112,roadAxis(x)-27.3);
  if(x>dongX(v)+16)canopy(x,v,streetY(x)+westPark(x,v)-.18,rand(7.2,14.9))
 }
 for(let j=0;j<8;j++){
  const x=-62-j*6.23,v=westWall(x);
  groveStem32(x,0,v+2.52,rand(8.57,12.84),pick(grass))
 }
 for(const [x,v,h] of [[-138.3,16.5,7.35],[-135.6,23.2,6],[-118,23.7,6.31],[-112.6,25.27,5.27],[-109.73,5.7,5.6],[-139.1,52.4,7.2],[-132.1,34.58,7.24],[-115.58,35.23,8.1]]){
  groveStem32(x,-.125,v,h,pick(grass))
 }
 // 院子保留楼前采光，乔木分组藏掉后沿断崖。树篱顺墙退入缓坡，坡脚留白。
 const saveYard=seed;seed=563112;
 for(const [x,v,h] of [[-177.2,31.1,6.7],[-169.5,31.8,5.7],[-161,27.07,8.5],[-164,29,4.91],[-154.2,21,5],[-147,17,4.94],[-143.1,16.87,5.9],[-136,12.4,5.47],[-129,35.5,7.26],[-124.9,38,5.42],[-120,51.5,9.77],[-116.2,46.7,8.1],[-111.6,42,6.3]]){
  groveStem32(x,-.128,v,h,pick(grass));
  for(const k of [-1,1])shrub(x+.48*k,v-.64,-.045,rand(1.32,2.26),rand(.78,1.45),x<-140)
 }
 for(let i=0;i<27;i++){
  const x=-182+2.62*i,v=rand(58.95,60.23);
  canopy(x,v,-.21,rand(6,13));
 }
 for(let i=0;i<4;i++)for(let k=0;k<6;k++){
  const x=-176+i*10+k*1.46,v=westWall(x)+6.44;
  shrub(x,v,-.5,2.11,.97+Math.sin(k)*.19,false)
 }
 seed=saveYard;
 // 墙头与建筑基座之间的绿篱及花簇。
 for(let i=0;i<42;i++){
  const u=-108.7-i*1.84,v=westWall(u)+1.67;
  let t=-.12-2.5*roadEase((-u-84)/33)-3.31*roadEase((-u-135)/38);
  shrub(u,v,t*.846,2.62,1.14,i%4===1)
 }
 for(const [a,b,c,d,w] of [[-139,27,-117.3,27,2.045],[-117.7,27.8,-119.73,20.13,2.36],[-138.79,27,-138.79,50,1.2]]){
  box((a+c)/2,-.072,(b+d)/2,Math.hypot(c-a,d-b)+.18,.318,w,0xb6ad9e,M.rough,Math.atan2(d-b,c-a))
 }
 for(let j=0;j<9;j++){
  const x=-163-j*1.9,v=westInside(x)-2.46;
  if(x> -178)shrub(x,v,-12,2.65,1.07,j%2!==1)
 }
 // A second sign at the actual fork, lighter than the large gate placard.
 let x=-133,v=roadAxis(x),y=streetY(x);
 tube(x,y+3.5,v+7.72,.138,7.16,0xa5a5a1,steel,.126);
 bar(x,y+6.78,v+7.72,x,y+6.78,v+.75,.101,0xaeada7,steel);
 bar(x,y+5.61,v+7.72,x,y+5.61,v+.86,.089,0xaeada7,steel);
 box(x+.14,y+6.21,v+3.58,.114,2.44,5.34,0x435767,steel);
 const signMap=texture(1024,464,(g,w,h)=>{
  g.fillStyle='#1c62a9';g.fillRect(0,0,w,h);g.strokeStyle='#f8fbff';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);
  const tx=(str,x,y,n)=>type(g,str,x,y,n,'#f7ffff','"Microsoft YaHei",sans-serif',600,2);
  tx('聂耳东路',512,76,65);tx('东风中路',196,215,56);tx('东风中路',823,215,56);tx('DONGFENG ZHONGLU',194,276,26);tx('DONGFENG ZHONGLU',827,276,26);
  g.lineCap='round';g.lineJoin='round';g.lineWidth=17;
  for(const a of [[[512,405],[512,139]],[[432,279],[593,279]],[[442,249],[404,279],[442,308]],[[585,249],[623,279],[585,308]],[[481,169],[512,130],[543,169]]]){
   g.beginPath();for(const v of a)g.lineTo(...v);g.stroke()
  }
 });
 const citySign=setMat(basic({map:signMap,side:T.FrontSide}),{nocast:true,reach:518});
 add(quad,x+.264,y+6.21,v+3.58,5.32,2.42,1,0xffffff,citySign,PI/2);
 // Park to the edge of the slip road, leaving the driving corridor free.

 function atCar(x,offset,model,col,dir,upper=false){
  const lane=u=>upper?westBranch(u)+offset:roadAxis(u)+offset;
  const z=lane(x),y=westFloor(x,z);
  const az=Math.atan2(lane(x+.5)-lane(x-.5),1);
  const slope=Math.atan2(westFloor(x+.75,lane(x+.75))-westFloor(x-.75,lane(x-.75)),1.5/Math.cos(az));
  place(x,z,dir*PI/2+az,()=>{
   westCarry(0,0,model,col,true,y);
   for(const b of bins.values()){
    const c=Math.cos(slope),d=Math.sin(slope)*dir;
    for(let i=0;i<b.p.length;i+=3){
     const p=b.p.data,n=b.n.data,w=p[i+2],k=p[i+1]-y,e=n[i+2],f=n[i+1];
     p[i+2]=c*w-d*k;p[i+1]=y+d*w+c*k;n[i+2]=e*c-d*f;n[i+1]=e*d+f*c
    }
   }
  })
 }
 atCar(-91,-4.91,0,0x526985,-1);
 atCar(-125,-4.97,2,0x7d929d,-1);
 atCar(-151,5.06,1,0xb6aea6,1);
 atCar(-98,1.01,2,0xa2a59e,1,true);
 atCar(-127,1.22,0,0xe4e4db,1,true);

 // 路口两侧的街区步道和成片香樟。保留三个方向的过街视距。
 const paving=setMat(M.rough.clone(),{reach:490,nocast:true});
 function walk(a,b,c,d,w,col=0xbaab96){
  box((a+c)/2,-12.258,(b+d)/2,Math.hypot(c-a,d-b)+.38,.182,w,col,paving,Math.atan2(d-b,c-a))
 }
 for(const [x,v,w,d] of [[-269,-91,106,94],[-281,37,124,75],[-331,-49,36,114]]){
  box(x,-12.38,v,w,.33,d,0xa6a291,paving)
 }
 walk(-216,-44,-213,-7,3.1);
 walk(-214,0,-214,-7,2.7);
 walk(-217,-47,-180,-47,2.7);
 walk(-205,-37,-205,-47,2.2);
 walk(-216,-77,-166,-77,3.3);
 walk(-214,-123,-144,-123,2.9);
 walk(-216,-118,-188,-90,2.8);
 walk(-188,-90,-166,-77,2.8);
 walk(-198,-77,-183,-47,2.7);
 walk(-183,-47,-216,-63,2.7);
 walk(-215,-5,-300,-18,3.5);
 for(let i=0;i<177;i++){
  const v=rand(-143,-38),x=rand(-213,dongX(v)-17);
  if(Math.abs(v+77)<2.2||Math.abs(v+47)<1.65||Math.abs(v+123)<1.6)continue;
  canopy(x,v,-12.36,rand(5.57,12.41))
 }
 for(let i=0;i<69;i++){
  const x=rand(-301,-206),v=rand(westBeyond(x)+10.21,x> -218?-4:1);
  canopy(x,v,-12.33,rand(4.83,10.51))
 }
 for(let i=0;i<48;i++){
  const x=rand(-297,-209);
  canopy(x,westBeyond(x)-rand(10.5,14.4),-12.25,rand(6.5,9.75))
 }
 for(let i=0;i<36;i++){
  canopy(rand(-218,-197),rand(40,85),-12.31,rand(6.15,12.61));
  canopy(rand(-162,-113),rand(-160,-139),-12.31,rand(8.8,17.4))
 }
 for(let i=0;i<38;i++){
  canopy(rand(-301,-220),rand(69,95),-12.3,rand(9,14.7))
 }
 for(const [v,k,id,col] of [[-49,5,1,0x4b565e],[-63,4.8,0,0xeee9d9],[-89,-5,0,0x3f5053],[27,-5,2,0x9e3934],[44,-5,0,0xc2c8c6]]){
  const x=dongX(v)+k,yaw=-Math.atan2(dongX(v+1)-dongX(v-1),2)+(k<0?PI:0);
  place(x,v,yaw,()=>westCarry(0,0,id,col,true,-12.121))
 }
 atCar(-213,-4.55,0,0x9a3c2e,-1);
 atCar(-237,4.31,2,0xe9e4da,1)
}


// 校门往西，下坡方向为 -u，面朝下坡的右手为 +v。沿用现有材质和地块合批。
function westLighting(){
 const paint=0xf5f6f2,zinc=0xb0b7bc,frame=setMat(M.rail.clone(),{reach:218});
 const left=u=>roadAxis(u)-westHalf(u);
 const tangent=(fn,x)=>Math.atan(fn(x+.5)-fn(x-.5));
 // 弧臂在竖直平面内向两侧挑出，主车道一侧更高、伸得更远。
 const arms=[[7.37,1.92,3.25,.065],[6.72,1.13,1.64,.051]].map(([h,rise,span,r])=>{
  const curve=new T.QuadraticBezierCurve3(V(),V(0,rise-.105,-span*.16),V(0,rise,-span));
  return {h,rise,span,geo:new T.TubeGeometry(curve,9,r,7,false)}
 });
 const hood=new T.CylinderGeometry(.78,1,1,12);
 function lampAt(u,v,y,inward,bearing){
  const cos=Math.cos(bearing),sin=Math.sin(bearing);
  box(u,y+.045,v,.49,.16,.49,0xa0a5a6,frame,bearing);
  for(const a of [-1,1])for(const b of [-1,1])
   tube(u+.175*(a*cos-b*sin),y+.138,v+.175*(a*sin+b*cos),.021,.04,zinc,frame,.02,6);
  tube(u,y+.55,v,.178,.91,paint,frame,.137,10);
  tube(u,y+4.22,v,.132,6.58,paint,frame,.074,10);
  tube(u,y+.965,v,.153,.084,zinc,frame,.15,10);
  tube(u,y+6.77,v,.106,.17,paint,frame,.105);
  block(u,y+3.77,v,.29,7.55,.29);
  for(const [i,{h,rise,span,geo}] of arms.entries()){
   const dir=i?-inward:inward,k=i?.79:1,Y=y+h+rise;
   const X=d=>u-sin*dir*(span+d*k),S=d=>v+cos*dir*(span+d*k);
   add(geo,u,y+h,v,1,1,1,paint,frame,bearing+(dir>0?0:PI));
   // 蓝色压铸外壳、银边、下向的乳白色发光面。
   add(hood,X(.237),Y+.021*k,S(.237),.231*k,.116*k,.522*k,0x2179ba,frame,bearing);
   add(hood,X(.237),Y-.046*k,S(.237),.213*k,.041*k,.503*k,0x0b5594,frame,bearing);
   add(hood,X(.293),Y-.073*k,S(.293),.179*k,.022*k,.37*k,0xdce6ee,frame,bearing);
   box(X(.323),Y-.094*k,S(.323),.235*k,.026*k,.478*k,0xe5f8ff,M.lit,bearing)
  }
 }
 for(const u of [-91,-124,-154])lampAt(u,left(u)-1.1,streetY(u),1,tangent(left,u));
 for(const u of [-78.2,-109,-142,-163])lampAt(u,westEdge(u)+.9,westHigh(u),-1,tangent(westEdge,u));

 // 锥形角钢架。每一跨的四根线按两端实际高程插值，垂度在跨中最大。
 const poles=[-17,-55,-74,-106,-139,-162],H=11.54,lines=[-1.14,-.48,.48,1.14];
 const mast=u=>u> -58?-3.6:westEdge(u)+2.85;
 for(const [j,u] of poles.entries()){
  const v=mast(u),y=westHigh(u),top=y+H;
  box(u,y+.11,v,.93,.36,.93,0xa4a09a,frame);
  block(u,y+H*.5,v,.77,H,.77);
  const w=t=>.344-.204*t;
  for(const a of [-1,1])for(const b of [-1,1])
   bar(u+a*w(0),y+.2,v+b*w(0),u+a*w(1),top,v+b*w(1),.038,zinc,frame);
  for(let n=0;n<10;n++){
   const a=w(n/10),b=w((n+1)/10),lo=y+.22+(H-.22)*n/10,hi=lo+(H-.22)/10;
   const q=n%2?-1:1;
   for(const k of [-1,1]){
    bar(u+k*a,lo,v-q*a,u+k*b,hi,v+q*b,.019,0x8d99a1,frame);
    bar(u+q*a,lo,v+k*a,u-q*b,hi,v+k*b,.019,0x8d99a1,frame);
    bar(u+k*b,hi,v-b,u+k*b,hi,v+b,.019,zinc,frame);
    bar(u-b,hi,v+k*b,u+b,hi,v+k*b,.019,zinc,frame)
   }
  }
  box(u,top,v,.167,.123,2.61,zinc,frame);
  for(const k of [-1,1])bar(u,top-.85,v+k*.156,u,top,v+k*1.04,.032,zinc,frame);
  for(const d of lines){
   tube(u,top+.196,v+d,.047,.31,0x647781,frame,.045,6);
   for(const h of [.142,.243])tube(u,top+h,v+d,.093,.065,0xafd0cb,frame,.061,7);
   if(!j)continue;
   const U=poles[j-1],V0=mast(U),Y=westHigh(U)+H;
   const sag=(.64+.06*Math.abs(d))*((U-u)**2+(V0-v)**2)/1024;
   const at=t=>[mix(U,u,t),mix(Y,top,t)+.313-4*sag*t*(1-t),mix(V0,v,t)+d];
   for(let n=0;n<10;n++)bar(...at(n/10),...at((n+1)/10),.015,0x414851,frame)
  }
 }

 // 沿行车方向回望上坡来车，略向内偏转。金属背板与两道抱箍保留反向观感。
 const x=-79,s=westEdge(x)+.46,Y=westHigh(x),theta=Math.atan2(westEdge(x+14)-s-4.6,14);
 const X=(d,l=0)=>x+d*Math.cos(theta)-l*Math.sin(theta),S=(d,l=0)=>s+d*Math.sin(theta)+l*Math.cos(theta);
 tube(x,Y+1.47,s,.061,2.99,zinc,frame,.05,9);
 tube(x,Y+.115,s,.116,.25,0x838e92,frame,.105,8);
 block(x,Y+1.48,s,.15,3,.15);
 const face=Y+2.83,disc=new T.CircleGeometry(1,56),yaw=PI/2+theta;
 for(const h of [-.187,.187]){
  box(X(.071),face+h,S(.071),.048,.054,.628,0x989fa3,frame,theta);
  tube(x,face+h,s,.073,.043,zinc,frame,.073,12);
  for(const k of [-1,1])box(X(.034,k*.23),face+h,S(.034,k*.23),.041,.026,.025,0x707679,frame,theta)
 }
 const coat=setMat(basic(),{nocast:true,reach:145});
 add(new T.CylinderGeometry(.45,.45,.04,56),X(.112),face,S(.112),1,1,1,zinc,frame,theta,0,-PI/2);
 add(disc,X(.136),face,S(.136),.448,.448,1,0xfafbfc,coat,yaw);
 add(disc,X(.143),face,S(.143),.412,.412,1,0x0f65c6,coat,yaw);
 const arrow=new T.Shape();
 arrow.moveTo(-.199,-.289);arrow.lineTo(-.199,.014);
 arrow.quadraticCurveTo(-.199,.144,-.069,.144);
 arrow.lineTo(.097,.144);arrow.lineTo(.097,.257);
 arrow.lineTo(.327,.077);arrow.lineTo(.097,-.103);
 arrow.lineTo(.097,.01);arrow.lineTo(-.046,.01);
 arrow.quadraticCurveTo(-.066,.01,-.066,-.01);
 arrow.lineTo(-.066,-.289);arrow.closePath();
 add(new T.ShapeGeometry(arrow,6),X(.154),face,S(.154),1,1,1,0xffffff,coat,yaw)
}


// 聂耳东路西侧街区。由 Gate.build 调用，沿用校门局部坐标。
// 房屋分开排布，前后错位，留出路口与巷口，仅用于远景。
function westCity(){
 const far={reach:550,nocast:true};
 const trim=setMat(M.cornice.clone(),far);
 const flats=setMat(M.skyline.clone(),far);
 // 八层一组的淡青玻璃、窗间梁和半卷的百叶。只在建模时生成一次。
 const officeMap=texture(384,512,(g,w,h)=>{
  for(let j=0;j<8;j++)for(let i=0;i<8;i++){
   const x=i*48,y=j*64;
   const tone=Math.sin(i*5.76+j*.73)+.67*Math.sin(i*.7-j*1.45);
   const grad=g.createLinearGradient(x,y,x+17,y+58);
   grad.addColorStop(0,'#cbe4e6');grad.addColorStop(.58,'#74a8b7');grad.addColorStop(1,'#42768c');
   g.fillStyle=grad;g.fillRect(x,y,48,64);
   g.fillStyle=tone>.3?'#d7eef03b':tone<-.4?'#1d475535':'#56798b29';
   g.fillRect(x,y,48,54);
   if(tone>1.03){g.fillStyle='#f2ebd4a3';g.fillRect(x+1,y+6,46,14+14*tone)}
   g.fillStyle='#2d4651';g.fillRect(x,y,2,64);g.fillRect(x,y+52,48,11);
   g.fillStyle='#bbd3d4';g.fillRect(x+2,y,1,64);
   g.fillStyle='#73939c';g.fillRect(x+2,y+54,46,8);
   g.fillStyle='#d2ddda';g.fillRect(x,y+63,48,1)
  }
 },true);
 const offices=setMat(std({map:officeMap,roughness:.48,metalness:.05}),far);
 const wall=(x,y,z,w,h,d,c)=>box(x,y,z,w,h,d,c,trim);
 function building(x,z,w,d,n,kind){
  const glass=kind===3,old=kind===0,near=x>-220,high=n>=10;
  const floor=glass?3.35:3.06,base=near?0:streetY(-200)-.11,plinth=base+(glass?4.19:3.24);
  const H=(n-1)*floor,top=plinth+H,skirt=base-4.15;
  const white=[0xf1dfbc,0xdcd9c9,0xe7d8c6,0xe8eeea][kind];
  const accent=[0xb17f62,0x8c9498,0x947569,0x668590][kind];
  const tint=[0xffedcc,0xf2f5f6,0xf4dfcd,0x92dfd6][kind];
  // 窗带本身封闭四个立面，不在相同深度叠加两层平面。
  const skin=glass?offices:flats;
  function face(X,Z,span,angle,c){
   const cols=Math.max(3,Math.round(span/(glass?1.76:3.03)));
   add(quad,X,plinth+H*.5,Z,span,H,1,c,skin,angle,0,0,cols/(glass?8:6),(n-1)/(glass?8:12))
  }
  for(const k of [-1,1]){
   face(x+k*w/2,z,d,k*PI/2,tint);
   face(x,z+k*d/2,w,k>0?PI:0,C(tint).multiplyScalar(.88))
  }
  wall(x,(skirt+plinth)*.5,z,w,plinth-skirt,d,0x777974);
  wall(x,plinth-.16,z,w+.87,.44,d+.87,white);
  wall(x,top+.24,z,w+.62,.51,d+.62,white);
  wall(x,top+.54,z,w-.76,.15,d-.76,0x868889);
  const band=high?1.39:.83;
  for(const a of [-1,1])for(const b of [-1,1]){
   wall(x+a*(w/2-band*.26),plinth+H/2,z+b*(d/2-band*.26),band,H+.92,band,white)
  }
  const core=x+(kind%2?1:-1)*w*.19;
  // 各屋面采用不同顶冠，以免树冠上方的轮廓排成一条直线。
  if(old||kind===2){
   const r=old?.53:.35;
   for(const k of [-1,1]){
    box(x+k*w*.25,.5+top+w*.057,z,w*.527,.24,d+.9,old?0x976454:0x627481,trim,0,0,-k*.225);
    wall(x+k*(w/2+.08),top+.41,z,.37,.27,d+1,0x584f45)
   }
   wall(x,top+.5+w*.114,z,.46,.25,d+.86,0x776557);
   for(let j=0;j<3;j++){
    const t=z+d*(.09+.133*j);
    tube(x+.34*w,top+.92+w*.037,t,r,1.32,0xb5c5c8,trim,r,8)
   }
  }else if(glass){
   const a=x+w/2+.078,shade=0x365f73;
   for(let j of [-1,1]){
    wall(a,plinth+H*.47,z+d*j*.347,.79,H*.95,1.02,shade);
    wall(a,top+.32,z+d*j*.28,.89,2.34,d*.41,white)
   }
  }
  wall(core,top+(high?2.08:1.7),z+.07*d,w*.3,high?3.17:2.29,d*.43,white);
  wall(core,top+(high?3.75:2.93),z+.07*d,w*.32,.22,d*.45,accent);
  if(high||glass){
   // 竖向楼梯间和退台的机房凸出裙线，勾勒天际线。
   const side=x+w*.5;
   wall(side,plinth+H*.5+.55,z+d*.14,1.26,H+1.6,1.91,accent);
   wall(x-w*.12,plinth+H*.5,z-d*.5,2.4,H+2.7,1.2,white);
   for(let j=4;j<n-1;j+=5)wall(x,plinth+j*floor,z,w+.48,.37,d+.48,white);
   if(glass){
    wall(x,top+1.14,z,w-.8,1.25,d-1,accent);
    wall(x,top+1.9,z,w+.2,.26,d+.2,white);
    wall(side+.08,plinth+H*.5,z-d*.27,.73,H+.58,.48,white)
   }
  }else{
   for(const side of [-1,1]){
    wall(x+w*.5,plinth+H*.46,z+side*d*.25,.77,H*.94,.68,white);
    wall(x+w*.21*side,top+1,z-d*.29,1.82,.85,1.1,0xb7b9b4)
   }
  }
  if(near||x>-255){
   // 两个街面留出骑楼般的柱距与深色首层橱窗，檐口规模小于街巷退距。
   const dir=z>-10?-1:1;
   const window=(X,Z,width,angle)=>add(quad,X,base+1.55,Z,width*.92,2.86,1,0x597180,offices,angle,0,0,width/12,.12);
   window(x+w/2+.11,z,d,PI/2);window(x,z+dir*(d/2+.11),w,dir<0?0:PI);
   for(const i of [-.45,-.15,.15,.45]){
    wall(x+i*w,base+1.51,z+dir*(d/2+.24),.56,3.08,.62,white);
    wall(x+w/2+.24,base+1.51,z+i*d,.62,3.08,.56,white)
   }
   wall(x,base+3,z+dir*(d/2+.43),w+.52,.37,1.61,old?0xa46947:accent);
   wall(x+w/2+.43,base+3.03,z,1.55,.34,d,accent)
  }
 }
 // 老城一侧，近景沿路退让，远景只在几处露出玻璃楼的顶冠。
 for(const p of [
  [-227,-63,18,26,3,0],[-229,-93,21,22,4,2],[-228,-122,19,25,3,1],
  [-232,19,17,23,3,2],[-239,46,16,25,4,0],
  [-251,-59,17,17,5,1],[-254,-79,20,16,7,3],
  [-251,-97,18,14,8,3],[-253,-119,19,17,6,1],
  [-255,28,12,35,5,1],[-255,56,10,12,4,2],
  [-274,-66,13,28,8,3],[-276,-95,15,25,6,1],[-276,-119,16,16,4,0],
  [-273,18,19,22,5,2],[-273,46,18,25,7,1],
  [-296,-56,17,15,6,2],[-294,-80,13,24,4,0],[-298,-113,16,34,6,1],
  [-297,13,18,14,5,1],[-298,42,19,22,4,0],
  [-324,-74,13,32,4,1],[-321,-111,15,24,7,2],
  [-323,-8,20,21,8,1],[-323,16,19,16,7,3],[-324,49,15,27,6,0],
  [-346,-57,18,18,8,1],[-343,-24,15,15,10,1],[-345,19,14,29,5,0],
  [-344,-89,15,33,7,2]
 ])building(...p);
 const groundLevel=streetY(-200)-.11;
 // 左侧楼群半圆玻璃窗带与机房收顶。窗带上分格的竖梃伸向顶层采光棚。
 const gx=-246,gz=-97,gy=groundLevel+27.64;
 for(let j=0;j<10;j++){
  const a=(j+.5)*PI/10,k=Math.sin(a),m=Math.cos(a);
  add(quad,gx+6.25*k,gy-9.63,gz+6.25*m,2.02,21.01,1,0x5eb5ae,offices,PI-a,0,0,.135,.79);
  wall(gx+6.37*k,gy-9.39,gz+6.37*m,.23,21.62,.23,0xc4d5d4);
  if(j%2===0)bar(gx+6.31*k,gy+1.28,gz+6.31*m,gx-1,gy+4.4,gz,.122,0xe6e7da,trim)
 }
 tube(gx,gy+1.06,gz,6.79,.53,0xdce7e7,trim,6.72,20);
 tube(gx,gy+2.62,gz,6.3,2.61,0x839c9e,trim,1.95,20);
 tube(gx,gy+4.05,gz,2.12,.35,0xe1e6e0,trim,2.14,20);
 // 坡底街口以外，低横楼的柱廊和两个错开的楼顶塔尖。
 const a=-324,b=-38,L=groundLevel+16.8;
 wall(a,groundLevel+7.66,b,16,18.5,33,0xcebfae);
 for(let i=0;i<4;i++){
  const y=L-1.72-i*3.1;
  add(quad,a+8.077,y,b,31.63,2.31,1,0x6e9aae,offices,PI/2,0,0,2.06,.115);
  wall(a+8.24,y-1.24,b,.96,.48,33.22,0xeee9dc)
 }
 for(let i=-6;i<=6;i++)wall(a+8.26,L-6.4,b+2.5*i,.53,12.81,.27,0xe2e1dc);
 wall(a,L+.25,b,17.01,.62,34.1,0xf1e7da);
 wall(a,L+.64,b,16.1,.32,33.35,0xae7160);
 for(const k of [-1,1]){
  const z=b+10.46*k;
  wall(a+2.4,L+1.62,z,6.39,2.87,5.66,0xece6d9);
  tube(a+2.4,L+4.56,z,4.8,3.26,0xa35b50,trim,.31,4);
  tube(a+2.4,L+6.82,z,.156,2.16,0x947962,trim,.03)
 }
 // 通信线架与远处的水箱只保留金属轮廓。开阔处能从框架间看到山线。
 for(let j=0;j<3;j++){
  const x=-318.4,z=-15+j*5.47,y=groundLevel+24.64;
  for(const k of [-1,1]){
   bar(x,y,z+k*1.17,x,y+7.36,z+k*.14,.106,0x53646c,trim);
   bar(x,y+2,z-k*.92,x,y+4.85,z+k*.37,.084,0x7f9192,trim)
  }
  bar(x,y+7,z,x,y+10.74-j*.87,z,.087,0x586675,trim)
 }
 for(const h of [1.2,4.86])bar(-318.4,groundLevel+24.64+h,-17,-318.4,groundLevel+24.64+h,-2,.163,0x7c7b78,trim);
 // 墙后同一座住宅院落。近处的楼沿路转角向内退，后排沿院内支路布置。
 westResidence();
 westCourtyard()
}


// 校墙内侧弯角住宅。楼座、门廊、四层窗台、屋面和女儿墙共用一条圆角轮廓。
function westResidence(){
 const restore=seed; seed=98112;
 const stone=streetSurfaces().masonry;
 const stucco=setMat(coat(plates.plaster,2.08,.84,.014),{reach:410});
 const trim=setMat(std({roughness:.79}),{reach:410});
 const iron=setMat(std({roughness:.53,metalness:.27}),{reach:286,nocast:true});
 const paper=0xfff3d9,ivory=0xeed5ac,oxide=0xa45f43,tea=0x814e39,ink=0x3d5156,seal=0x765343;
 // 真正的窗框和阳台栏板在玻璃外，玻璃里的层次只用于纱帘及天空的倒影。
 const panes=[];
 for(let j=0;j<4;j++){
  const map=texture(128,192,(g,w,h)=>{
   const fade=g.createLinearGradient(0,0,0,h);
   fade.addColorStop(0,'#263b48');fade.addColorStop(.17,'#547488');fade.addColorStop(.63,'#7b96a1');fade.addColorStop(1,'#3a5258');
   g.fillStyle=fade;g.fillRect(0,0,w,h);
   for(let k=0;k<w;k+=2){
    const a=.055+.032*Math.sin(k*.28);
    g.fillStyle='rgba(246,246,238,'+a+')';g.fillRect(k,0,1,h);
    if(j!==3&&(k<9+j*16||k>108-7*j)){
     g.fillStyle='rgba(254,238,210,'+(.21+.13*Math.sin(k*.53)+.1*Math.sin(k*.27))+')';
     g.fillRect(k,6,2,h-10)
    }
   }
   g.fillStyle='#23303874';g.fillRect(0,0,w,9);g.fillRect(0,0,6,h);
   g.fillStyle='#27363c47';g.beginPath();g.moveTo(0,133+j*5);
   for(let i=0;i<=16;i++)g.lineTo(i*8,143+Math.sin(i*.76+j)*8+Math.sin(i*1.62)*4);
   g.lineTo(w,h);g.lineTo(0,h);g.fill();
  });
  panes.push(setMat(std({map,roughness:.34,metalness:.04}),{reach:392,nocast:true}))
 }
 const panel=(x,y,s,w,h,d,c,m=trim,ang=0)=>box(x,y,s,w,h,d,c,m,ang);
 const garden=[0x4c7239,0x567e3e,0x69823e,0x86a14e];
 const rosette=(x,y,s,w,flower)=>{
  for(let i=0;i<6;i++){
   const a=i*2.38+.03*x,k=w*(.25+.11*Math.sin(a)),b=y+Math.sin(a)*w*.15;
   add(sphere,x+k*Math.cos(a),b,s+k*Math.sin(a),.26*w,.28*w,.24*w,pick(garden),trim);
   if(flower&&i%2===0)for(let j=0;j<2;j++)add(sphere,x+(k+w*.13)*Math.cos(a+j*.32),b+w*(.11+.093*j),s+(k+w*.12)*Math.sin(a+j*.29),w*.096,w*.102,w*.098,pick([0xba4659,0xb53c53,0xf28070,0xce5959]),trim)
  }
 };
 // 转角沿护坡切线向内退让，最低层石座始终落到原坡面下。
 place(-122,12.65,-.295,()=>{
  const W=10.2,D=6.3,R=3.45,C=W-R,K=R-D;
  const outline=d=>{
   const p=[[-W-d,-D-d]];
   for(let i=0;i<=16;i++){const a=PI*i/32;p.push([C+(R+d)*Math.sin(a),K-(R+d)*Math.cos(a)])}
   p.push([W+d,D+d],[-W-d,D+d]);return p
  };
  function level(bottom,top,d,col,mat=trim,cap=col){
   const p=outline(d);
   for(let i=0;i<p.length;i++){
    const [x,s]=p[i],[X,S]=p[(i+1)%p.length];
    const len=Math.hypot(X-x,S-s),u=i>=1&&i<=16?i*len/4:0,v=u+len/4;
    sheet([[x,bottom,s],[X,bottom,S],[X,top,S],[x,top,s]],mat,col,[u,bottom/4,v,bottom/4,v,top/4,u,top/4]);
   }
   // Triangle fan for the single continuous roof and slab soffits.
   const face=new T.BufferGeometry(),q=p.map(([x,z])=>[x,top,-z]);
   face.setAttribute('position',new T.Float32BufferAttribute([0,top,0,...q.flat()],3));
   face.setAttribute('uv',new T.Float32BufferAttribute([0,0,...p.flatMap(([u,v])=>[u/4,v/4])],2));
   face.setIndex(p.flatMap((v,i)=>[0,i+1,(i+1)%p.length+1]));face.computeVertexNormals();
   add(face,0,0,0,1,1,1,cap,mat);
   if(bottom>.6){
    face.setIndex(p.flatMap((v,i)=>[0,(i+1)%p.length+1,i+1]));face.computeVertexNormals();
    add(face,0,bottom-top,0,1,1,1,0xb6aa98,trim)
   }
  }
  function rim(d,y,h,w,col,m=trim){
   const p=outline(d);
   for(let i=0;i<p.length;i++){
    const [x,s]=p[i],[X,S]=p[(i+1)%p.length];
    panel((x+X)/2,y,(s+S)/2,Math.hypot(X-x,S-s)+.021,h,w,col,m,Math.atan2(S-s,X-x))
   }
  }
  level(-3.38,.066,1.93,0xd7ccba,stone,0xe5ddc9);
  level(.071,.146,1.99,0xaca595,trim,0xc6c0b5);
  level(.15,.71,.19,0x847463);
  const roof=13.33;
  level(.694,roof,0,ivory,stucco);
  level(.70,1.036,.122,0xb77550);
  level(.99,1.12,.184,paper);
  for(let f=1;f<=3;f++){
   const y=.45+f*3.2;
   level(y-.196,y-.095,.087,0x96745a);
   level(y-.095,y+.115,.218,paper);
   level(y+.114,y+.266,.07,0xc28259)
  }
  // 屋檐、雨槽及真正下凹的上人屋面。
  level(roof-.28,roof-.155,.116,seal);
  level(roof-.154,roof+.064,.59,0xffefd5,trim,0xb6aa98);
  level(roof+.065,roof+.178,.6,0x5d696a,trim,0x96958c);
  rim(.025,roof+.478,.61,.244,0xe8d7bf);
  rim(.027,roof+.814,.093,.34,0x747775,iron);
  for(let i=-8;i<10;i+=2){
   const a=i>6.74?K-Math.sqrt(R*R-(i-C)**2):-D;
   panel(i,roof+.189,(a+D)/2,.026,.012,D-a-.27,0x7a7975)
  }
  for(let i=-5;i<6;i+=2){
   const a=i<K?C+Math.sqrt(R*R-(i-K)**2):W;
   panel((a-W)/2,roof+.192,i,W+a-.24,.012,.025,0x777876)
  }
  // 切向墙面局部坐标，正的 out 指向室外。
  function side(x,s,a){
   const ca=Math.cos(a),sa=Math.sin(a);
   return (u,y,out,w,h,t,c,m=trim)=>panel(x+ca*u+sa*out,y,s+sa*u-ca*out,w,h,t,c,m,a)
  }
  function pane(b,p,y,w,h,idx,deep=false){
   const edge=.062;
   b(p,y,.028,w+.23,h+.22,.075,0x8e7c69);
   b(p,y,.084,w,h,.064,0xffffff,panes[idx%4]);
   const metal=deep?0x42535b:0xf9edd6;
   for(let k of [-1,1]){
    b(p+k*(w*.5-.018),y,.136,.075,h+.095,.1,metal);
    b(p,y+k*h*.5,.136,w+.094,.085,.097,metal);
   }
   b(p,y+.285*h,.142,w,.047,.074,metal);
   if(w>1.04)b(p,y,.144,.053,h,.08,metal);
   if(w>2)for(let k of [-1,1])b(p+k*w*.25,y,.139,.047,h,.06,metal);
   b(p,y-.5*h-.095,.16,w+.29,.111,.385,paper);
   b(p,y+.5*h+.105,.173,w+.316,.114,.39,0xf5e7d2)
  }
  function balcony(b,u,py,w,d,f){
   b(u,py-.048,.5*d,w+.18,.146,d+.12,0xe8d9c3);
   b(u,py-.126,.5*d,w+.14,.056,d+.084,tea);
   b(u,py+.145,d-.037,w,.302,.137,0xb96545);
   b(u,py+.327,d-.037,w+.072,.06,.168,paper);
   b(u,py+.991,d-.037,w+.077,.071,.081,ink,iron);
   b(u,py+.862,d-.037,w+.047,.03,.044,ink,iron);
   const n=Math.ceil(w/.182);
   for(let k=0;k<=n;k++)b(u+w*(k/n-.5),py+.652,d-.037,k%5===0?.043:.024,.66,.043,ink,iron);
   for(let k of [-1,1]){
    b(u+k*w*.5,py+.53,d*.48,.095,1.02,d-.039,0xd7b79a);
    b(u+k*(w*.5-.085),py+1.55,d-.102,.18,3.14,.193,0xf1e2c6)
   }
   if(f===3)b(u,py+3.123,d*.5,w+.33,.139,d+.28,0xf7e6c9);
  }
  const front=side(0,-D,0),right=side(W,0,PI/2),back=side(0,D,PI),left=side(-W,0,-PI/2);
  for(let f=0;f<4;f++){
   const y=.52+3.2*f;
   for(let j=0;j<5;j++){
    const u=-8.42+j*3.336,bay=j===0||j===3;
    if(bay){
     front(u,y+1.57,.018,3.08,2.95,.055,0x937d65);
     pane(front,u,y+1.36,2.55,2.35,3+f+j,true);
     balcony(front,u,y,3.066,1.18,f);
     if((f+j)%3!==2){
      front(u-.366,y+.43,1.067,1.53,.215,.32,0x9c4e3b);
      for(let t=0;t<3;t++)rosette(u-.84+t*.47,y+.62,-D-1.119,.55,true)
     }
    }else pane(front,u,y+1.635,2.06,1.666,2*f+j,j===1);
   }
   for(let j=0;j<3;j++){
    const u=-1.202+j*2.924;
    pane(right,u,y+1.63,1.72,1.735,f+j*3);
    pane(left,(j-1)*3.84,y+1.57,1.94,1.77,1+f+j);
   }
   for(let j=-2;j<=2;j++){
    if(!f&&j===0)continue;
    pane(back,j*3.868,y+1.552,j===0?1.48:2.51,j===0?2.15:1.72,f+j+4,true)
   }
   // 转角落地弧窗，底下陶砖窗槛与腰线顺接，玻璃按圆弧分格。
   for(let j=0;j<8;j++){
    const a=(j+.5)*PI/16,b=side(C+R*Math.sin(a),K-R*Math.cos(a),a);
    b(0,y+1.63,.052,.704,1.92,.069,0xf5f8f1,panes[(f+j%2)%3]);
    b(-.344,y+1.63,.12,.054,1.987,.08,ink,iron);
    b(0,y+2.158,.12,.721,.053,.068,ink,iron);
    for(let k of [-1,1])b(0,y+1.63+k*.992,.104,.741,.1,.192,0xe5d9bc);
    b(0,y+.498,.062,.739,.185,.147,oxide);
    b(0,y+.627,.162,.761,.092,.375,0xffedd5);
    b(0,y+2.71,.193,.774,.126,.43,paper)
   }
  }
  for(let u of [-10,-6.78, -3.402,-.087,3.25,6.635]){
   front(u,6.99,.109,.196,12.54,.192,u===-3.402||u===-.087?0xb8784d:paper)
  }
  for(let q of [-2.782,6.101])right(q,6.99,.127,.227,12.54,.159,paper);
  // 窄山墙的落水管和空调机托架。
  for(let x of [-W-.185,W+.191]){
   tube(x,6.99,5.637,.057,13.32,0xb4ae9e,iron);
   for(let j=0;j<4;j++)panel(x,2.3+j*3.22,5.637,.14,.088,.17,ink,iron);
  }
  for(const [y,z] of [[4.47,1.79],[7.66,1.79],[10.86,4.59]]){
   right(z,y,.373,.98,.58,.465,0xe7e3d7);
   right(z,y-.325,.36,1.12,.085,.64,0x8c8f87);
   for(let k=0;k<7;k++)right(z-.308+k*.098,y,.622,.051,.435,.043,0x999e94);
  }
  // 楼后入户雨篷和台阶，朝向院内通道。
  back(0,1.76,.16,2.82,2.87,.32,0x695843);
  back(0,1.76,.345,2.31,2.55,.112,0x334751);
  for(let j of [-1,0,1])back(1.07*j,1.75,.445,.071,2.59,.065,0xddc8ab);
  back(0,3.12,1.032,3.89,.204,2.131,0xf6e8d1);
  back(0,3.262,1.032,4.066,.087,2.226,0x515c5c);
  for(let i=0;i<3;i++)back(0,.18+i*.104,1.8-i*.305,3.51,.148,.64,0xdfd1b9);
  for(let k of [-1,1])back(1.63*k,1.59,1.794,.213,2.89,.213,0xe6d0ae);
  // 小型楼梯间，带泛水的瓦顶和百叶窗。屋面保留检修通道。
  const h=roof+.18;
  panel(-6.16,h+1.258,2.45,4.92,2.53,3.93,0xe5c8a5,stucco);
  panel(-3.665,h+1.06,2.1,.15,2.11,1.32,0x446064);
  for(let j=0;j<8;j++)panel(-6.94+j*.177,h+1.52,.455,.098,.673,.131,ink);
  for(let k of [-1,1]){
   box(-6.16,h+2.767,2.45+1.096*k,5.65,.133,2.284,0x54636a,trim,0,-k*.233);
   for(let i=0;i<9;i++){
    const z=.164+i*.255;
    panel(-6.16,h+3.082-.239*z,2.45+z*k,5.712,.063,.118,0x73818a)
   }
  }
  bar(-9.046,h+3.082,2.45,-3.272,h+3.082,2.45,.103,0x485c62,iron);
  for(let k=0;k<5;k++)panel(-6.16,h+2.552+k*.101,2.45,4.92,.12,3.917-.791*k,0xe8d2ae);
  // 屋顶两组真空管太阳能及支架。
  for(let x of [-.99,1.68]){
   bar(x-1.02,h+1.402,1.94,x+1.02,h+1.402,1.94,.283,0xdcdcd6,iron);
   for(let k of [-1,1]){
    const u=x+k*.87;
    bar(u,h+.014,1.94,u,h+1.416,1.94,.039,0x57595a,iron);
    bar(u,h+.014,.227,u,h+1.398,1.94,.038,0xb3afa7,iron);
    bar(u,h+.014,.227,u,h+.014,2.019,.051,0x515759,iron)
   }
   for(let j=0;j<16;j++)bar(x-.783+j*.104,h+.163,.286,x-.783+j*.104,h+1.28,1.834,.047,0x2f455c,iron);
   panel(x,h+.108,.279,1.933,.163,.136,0xadb4b4,iron)
  }
  for(let x of [5.21,7.56]){
   panel(x,h+.32,4.106,.723,.659,.71,0xc7b8a5);
   panel(x,h+.7,4.106,.55,.17,.55,0x464c4a);
   panel(x,h+.845,4.106,.85,.12,.85,0xe3dfce)
  }
  for(const [u,s] of [[-8,7.48],[-5.46,7.5],[5.32,7.48],[8.79,7.51],[11.33,3.72],[11.37,-1.75]]){
   tube(u,.356,s,.343,.447,0xab6347,trim,.438);rosette(u,.87,s,1.04,true)
  }
  // 护坡边缘矮栏，前沿的花带略有高低变化。
  rim(1.82,.271,.251,.162,0x938879);
  panel(-1.71,.324,-D-1.53,17.12,.28,.53,0x456137,trim);
  for(let j=0;j<19;j++){
   const x=-9.9+j*.91;
   rosette(x,.464,-D-1.581,.91,j%4===1||j%5===3)
  }
 });
 seed=restore
}


// 临山家属院。平地边界按辅路护墙顶部外偏 7.5 m 留空。
// 从校内支巷走进院内，两组楼沿中庭立面展开，靠坡的一幢顺等高线落位。
function westCourtyard(){
 const previous=seed;seed=381274;
 const light=0xeee6d6,ink=0x445158,edge=0x6c6254;
 const board=M.cornice;
 const wet=setMat(M.rough.clone(),{reach:389,nocast:true});
 const plaster=setMat(M.wall.clone(),{reach:423});
 const glass=setMat(M.windows.clone(),{reach:423,nocast:true});
 const bed=setMat(M.green.clone(),{reach:389,nocast:true});
 const stone=setMat(M.paver.clone(),{reach:398,nocast:true});
 // 按垄、按行排瓦。将光暗与落灰压入小尺寸重复纹理，屋顶无需堆放大量瓦片。
 const enamel=texture(256,256,g=>{
  for(let row=0;row<8;row++)for(let k=0;k<16;k++){
   const x=k*16,y=row*32;
   const t=g.createLinearGradient(x,0,x+16,0);
   t.addColorStop(0,'#a39b95');t.addColorStop(.19,'#e6dfd9');t.addColorStop(.4,'#fffdfb');t.addColorStop(.69,'#e8e5de');t.addColorStop(1,'#afa69e');
   g.fillStyle=t;g.fillRect(x,y,16,32);
   g.fillStyle='rgba(60,50,42,'+rand(.01,.22)+')';g.fillRect(x,y,16,32);
   g.fillStyle='#493d386b';g.fillRect(x,y,16,2);
   g.fillStyle='#fffaf935';g.fillRect(x,y+28,16,2)
  }
 },true);
 enamel.anisotropy=4;
 const tiles=setMat(std({map:enamel,roughness:.72,side:T.DoubleSide}),{reach:434,nocast:true});
 const group=[0x557539,0x667e35,0x4f743e,0x728944,0x597849];
 const shrub=(x,y,s,w=.91,h=.67)=>{
  const c=pick(group);
  add(sphere,x,y+h*.33,s,.425*w,.468*h,.37*w,c,bed);
  for(let i=0;i<4;i++)add(quad,x+.11*Math.sin(i),y+h*.55,s+.13*Math.cos(i),w*1.38,h*1.23,1,c,M.crown,i*.973,-.3+.21*i,.22*Math.cos(i+x));
 };
 // k=0 靠坡小楼，k=1 北侧长楼，k=2 西侧短楼。
 function home(x,s,w,d,f,rot,k){
  const co=Math.cos(rot),sn=Math.sin(rot);
  const U=(u,v)=>x+u*co-v*sn,Z=(u,v)=>s+u*sn+v*co;
  const B=(u,y,v,a,b,c,C,m=board,rx=0)=>box(U(u,v),y,Z(u,v),a,b,c,C,m,rot,rx);
  const pt=(u,y,v)=>[U(u,v),y,Z(u,v)];
  const beam=(u,y,v,a,b,c,h,col)=>bar(...pt(u,y,v),...pt(a,b,c),h,col,board);
  const slab=(u,y,v,a,b,c,C,m=board)=>B(u,y+b*.5,v,a,b,c,C,m);
  const A=w*.5,L=d*.5,H=.49+3.11*f;
  const cladding=[0xe6ccb0,0xe3e0cf,0xd8c7b2][k],paint=[0xa86147,0x66787b,0x987158][k];
  const ridge=[0xbf6549,0x7b715f,0x718392][k];
  // 接地带与出入口抬高 49 cm，首层窗台下的勒脚绕楼连续。
  slab(0,-.62,0,w+1.91,.732,d+2.01,0xb4aa96,wet);
  slab(0,.106,0,w+.83,.149,d+.81,0x857767,wet);
  slab(0,.246,0,w+.26,.49,d+.26,0x8a7969,M.clinker);
  slab(0,.646,0,w,H-.646,d,cladding,plaster);
  slab(0,.729,0,w+.24,.091,d+.24,light);
  const rails=0x4f5f61;
  for(let a of [-1,1]){
   for(let b of [-1,1]){
    B(a*(A-.18),H*.5+.24,b*(L-.18),.47,H-.37,.47,0xece4d6);
    // 外檐端头雨落管接到水簸箕，根部压深色。
    const u=a*(A-.49),v=b*(L+.122);
    beam(u,.25,v,u,H-.06,v,.062,0xb4afa3);
    beam(u,H-.06,v,u,H+.24,v+b*.42,.055,0x83837d);
    B(u,.23,v+b*.09,.22,.18,.42,0x85786a)
   }
  }
  // 主面住宅开间，左右大窗前的外挑阳台和中间的封闭梯间。
  B(0,H*.5+.27,-L,2.45,H-.37,1.13,0xb4a894,plaster);
  for(const sign of [-1,1])B(sign*1.17,H*.5+.36,-L-.53,.22,H-.44,.34,paint);
  for(let j=0;j<f;j++){
   const y=.49+j*3.11,high=j*29+k;
   B(0,y+3.005,0,w+.18,.19,d+.18,0xeaddc3);
   B(0,y+2.862,0,w+.05,.102,d+.05,0xa5937e);
   for(let b of [-1,1]){
    const v=b*L;
    if(b===1||j>0){
     B(0,y+1.47,v+b*(b<0?.55:0),1.52,2.21,.18,ink);
     B(0,y+1.57,v+b*(b<0?.65:.103),1.37,1.89,.11,0x879995,glass);
     B(0,y+1.32,v+b*(b<0?.73:.18),1.57,.085,.13,light);
     B(0,y+.41,v+b*(b<0?.72:.14),1.72,.13,.27,0xccc6b6)
    }
    for(let sign of [-1,1]){
     for(let side of [0,1]){
      const u=sign*(side?A-1.99:2.93),porch=!side&&b===-1;
      const size=porch?2.44:2.18,ht=porch?2.28:1.56,T=y+(porch?1.32:1.65);
      B(u,T,v+b*.068,size+.19,ht+.21,.172,0x797b75);
      B(u,T,v+b*.155,size+.07,ht+.078,.073,0xe3e2ce);
      B(u,T,v+b*.201,size,ht,.048,pick([0x8aa0af,0x708898,0xaab4b2,0x6b8295,0x627d8b]),glass);
      B(u,T+ht/2+.075,v+b*.134,size+.27,.123,.43,light);
      B(u,T-ht/2-.065,v+b*.16,size+.21,.107,.523,0xdecebb);
      if(porch){
       const R=L+1.42,wide=3.094;
       B(u,y-.045,-L-.76,wide,.171,1.52,0xc5b5a1);
       B(u,y+.15,-R,wide,.39,.169,paint);
       B(u,y+.966,-R,wide,.083,.086,rails);
       for(let t of [-1,1]){
        B(u+t*1.45,y+.476,-L-.73,.155,.963,1.442,0xe4d8c7);
        B(u+t*1.45,y+.982,-L-.73,.198,.079,1.419,0xb6b5a8)
       }
       for(let t=-5;t<=5;t++)B(u+t*.248,y+.612,-R,.038,.659,.041,rails);
       if((sign+high+3)%3===0){
        const c=u+sign*.81;
        B(c,y+.198,-R+.29,.92,.37,.41,0x90482e);
        shrub(U(c,-R+.29),y+.39,Z(c,-R+.29),.917,.54)
       }
      }else if((high+side+sign+4)%3===1){
       const r=u+sign*.78;
       B(r,y+.54,v+b*.259,.79,.458,.479,0xebe4ce);
       B(r,y+.544,v+b*.511,.548,.31,.042,0x829198)
      }
     }
    }
    // 两端窗扇和外露雨棚，山墙只开两组窗。
    for(let sign of [-1,1]){
     const u=A*sign,t=b*d*.216;
     B(u+sign*.028,y+1.584,t,.115,1.75,1.86,0x796d5d);
     B(u+sign*.114,y+1.587,t,.065,1.573,1.722,sign<0?0x84989d:0x92a7ad,glass);
     B(u+sign*.21,y+.69,t,.431,.104,2.021,light);
     B(u+sign*.168,y+2.48,t,.39,.119,2.053,0xece8d1)
    }
   }
  }
  // 单元门、门头、三道台阶。
  B(0,1.66,-L-.607,1.87,2.353,.193,0x333f40);
  B(0,1.64,-L-.726,1.692,2.22,.081,0x58726a);
  B(0,1.99,-L-.799,1.52,1.231,.091,0x879693,glass);
  B(0,1.618,-L-.86,.053,2.21,.06,0xa0ac9e);
  B(0,3.127,-L-.937,2.87,.214,2.121,0xe4d5be);
  B(0,3.257,-L-.954,2.75,.057,2.063,paint);
  for(let side of [-1,1])B(side*1.11,1.709,-L-1.53,.19,2.62,.219,0xd9c9b4);
  for(let i=0;i<3;i++)slab(0,.09,-L-1.37-.169*i,2.66,.42-.143*i,1.558+.338*i,i?0xc7bba5:0xdfd4bd,wet);
  // 分层挑檐。带阳台的一侧檐口出挑，阳台正上方设顶板。
  B(0,H+.014,0,w+.71,.287,d+.76,0x786758);
  B(0,H+.161,0,w+1.04,.18,d+1.08,light);
  for(let sign of [-1,1])B(sign*2.93,H+.02,-L-.74,3.39,.238,1.637,0xdbd4c4);
  if(k!==1){
   // 四坡瓦屋面，前后梯形与两端三角面共用四条斜脊。
   const a=A+.65,l=L+.67,t=a-l+.99,Y=H+.286,top=Y+1.796;
   for(let b of [-1,1]){
    const a0=pt(-a,Y,b*l),a1=pt(a,Y,b*l),p0=pt(-t,top,0),p1=pt(t,top,0);
    sheet([a0,a1,p1,p0],tiles,ridge,[-a*.38,0,a*.38,0,t*.38,2.36,-t*.38,2.36],b===1);
    const c=pt(a*b,Y,-l),e=pt(a*b,Y,l),peak=pt(t*b,top,0);
    sheet([c,e,peak,peak],tiles,ridge,[-l*.38,0,l*.38,0,0,1.96,0,1.96],b===-1);
    B(0,Y-.08,b*(l-.06),a*2,.159,.133,edge);
    B(b*(a-.06),Y-.079,0,.125,.156,l*2,edge);
    for(const h of [-1,1])beam(h*a,Y,b*l,h*t,top,0,.128,ridge)
   }
   beam(-t-.236,top,0,t+.236,top,0,.16,ridge)
  }else{
   slab(0,H+.236,0,w,.113,d,0x928b80,wet);
   for(let sign of [-1,1]){
    B(A*sign,H+.535,0,.202,.626,d+.2,light);
    B(0,H+.535,L*sign,w-.2,.626,.197,light)
   }
   B(0,H+1.37,1.01,3.7,2.148,3.71,0xc3b598,plaster);
   B(0,H+2.48,1.01,4.22,.185,4.151,0x685e55);
   B(0,H+1.36,-.913,1.042,1.96,.19,0x62685e);
   // 屋顶两套太阳能热水器。
   for(const side of [-1,1]){
    const u=side*5.054;
    for(let a of [-1,1])B(u+a*.856,H+.982,.302,.067,1.324,.072,ink);
    B(u,H+.978,-.532,2.173,.131,2.283,0x364c5d,board,.566);
    for(let q=-4;q<=4;q++)beam(u+q*.219,H+.476,-1.452,u+q*.219,H+1.626,.321,.054,0x47728a);
    beam(u-1.224,H+1.747,.373,u+1.224,H+1.747,.373,.249,0xd6d7cc);
    for(let q of [-1,1])B(u+q*1.196,H+1.744,.369,.088,.392,.392,0x5a6e82)
   }
  }
 }
 home(-150.5,30,16,9,3,-.39,0);
 home(-149.5,50.32,16.8,10.21,4,0,1);
 home(-173.45,45.68,16.76,10,4,-.046,2);

 // 入院支巷。路面整体略高于院落，树池前后均留出门前空地。
 const link=(x,s,u,v,w,h=.091,c=0xb6ad9e)=>{
  const a=Math.atan2(v-s,u-x),len=Math.hypot(u-x,v-s);
  box((x+u)/2,h-.155,(v+s)/2,len+.11,.31,w,c,stone,a)
 };
 link(-139,27,-140.1,27,2.045,.093);
 link(-140.05,26,-140.05,40.6,1.958,.081);
 link(-139.11,40.7,-164.5,40.7,3.23,.091);
 link(-163.05,34.86,-163.05,53.62,3.11,.096);
 link(-182.3,35.75,-162.01,35.75,2.098,.094);
 link(-173.54,36.57,-173.69,39.03,2.412,.098);
 link(-149.5,41.6,-149.5,44.08,2.624,.101);
 link(-140.05,26.46,-143.01,19.33,1.942,.085);
 link(-142.17,19.73,-154.15,24.65,1.951,.094);
 link(-163.04,53.39,-158,53.39,1.79,.087);
 function planter(x,v,w,d,n,h){
  box(x,.081,v,w,.38,d,0xc3b69e,wet);
  box(x,.28,v,w-.32,.08,d-.32,pick(group),bed);
  for(let i=0;i<n;i++){
   const t=(i+.5)/n-.5,u=x+(w>d?w*t:0),z=v+(w>d?0:d*t);
   shrub(u,.308,z,1.31,.714);
   if(h&&i%3===0)groveStem32(u,.29,z,h*rand(.87,1.157),pick(group))
  }
 }
 planter(-178.96,38.34,4.93,1.58,3,4.8);
 planter(-168.36,38.14,4.51,1.376,3,0);
 planter(-154.73,43.09,4.06,1.32,3,0);
 planter(-144.42,43.18,4.046,1.29,3,0);
 planter(-160.3,46.76,1.412,8.05,5,5.6);
 planter(-172.31,33.15,11.56,1.88,7,5.4);
 for(const [x,v,h] of [[-183.76,33.64,6.4],[-183.83,52.74,7.5],[-167.56,54.53,6.84],[-159.67,57.32,6.18],[-147.36,57.98,5.35],[-182.76,57.21,7.18],[-150.57,21.22,4.36],[-142.52,37.84,4.35]]){
  groveStem32(x,-.083,v,h,pick(group));
  shrub(x,-.02,v,1.51,.873)
 }
 for(let [x,v] of [[-161.22,38.23],[-174.99,37.03],[-146.97,38.62]]){
  tube(x,1.816,v,.064,3.612,0x536460,board,.054,6);
  tube(x,3.673,v,.313,.117,0x33433f,board,.13,8);
  tube(x,3.538,v,.182,.187,0xffeaca,board,.266,8)
 }
 seed=previous
}


// 聂耳东路市政铺装。4.08 米一张纹理，亮度为日照前的 sRGB。局部随机源不挪动校园里的树。
function westSurfaces(){
 const N=512, mask=N-1, area=N*N;
 let state=0xb7b1330b;
 const roll=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)-.5;
 // 圆环插值。道路上连续的细颗粒、石材风化和路砖斑驳共用两个频段。
 const base=new Float32Array(area),fleck=new Float32Array(area);
 function octave(out,step,gain){
  const n=N/step,grid=new Float32Array(n*n),k=n-1;
  for(let i=0;i<grid.length;i++)grid[i]=roll()*gain;
  for(let y=0;y<N;y++){
   const row=(y/step)|0,v=row*n,V=((row+1)&k)*n;
   let t=y/step-row;t=t*t*(3-2*t);
   for(let j=0;j<n;j++){
    const l=(j+1)&k;
    const a=grid[v+j]*(1-t)+grid[V+j]*t,b=grid[v+l]*(1-t)+grid[V+l]*t;
    let off=y*N+j*step;
    for(let i=0;i<step;i++){
     const u=i/step;
     out[off++]+=a+(b-a)*u*u*(3-2*u)
    }
   }
  }
 }
 octave(base,128,1.03);octave(base,32,.85);octave(base,16,.63);
 octave(fleck,8,.87);octave(fleck,4,.95);octave(fleck,2,1.02);
 function paint(fn){
  const map=texture(N,N,g=>{
   const pixels=g.createImageData(N,N),b=pixels.data;
   fn(b);
   g.putImageData(pixels,0,0)
  },true);
  map.anisotropy=slow?4:8;
  return map
 }
 const options=()=>({reach:518,nocast:true});
 // 错缝石砌面，保留凹灰缝、窄凿边和略微凸起的粗糙石芯。
 const wall=paint(b=>{
  const shades=Array.from({length:32},()=>[roll()*21,roll()*15,roll()*.62]);
  for(let y=0;y<N;y++){
   const row=y>>6,dy=(y&63)+.5,ey=Math.min(dy,64-dy);
   for(let x=0;x<N;x++){
    const i=y*N+x,off=i*4,u=(x+64*(row&1))&mask,dx=(u&127)+.5,ex=Math.min(dx,128-dx);
    const stone=shades[4*row+(u>>7)],n=base[i],f=fleck[i],grit=roll()+roll();
    const a=Math.min(ex,ey),rim=a+f*.83+grit*.24;
    let brightness=0,hue=0;
    if(rim<=1.04){
     brightness=-39+16*f+14*grit;
    }else if(rim<2.5){
     brightness=(ey<ex?(dy<32?37:-34):(dx<64?18:-23))+n*10+grit*14;
    }else if(rim<4.4+1.1*n){
     brightness=stone[0]*.48+9+12*n+f*14+grit*12;
     hue=stone[1]*.5;
    }else{
     const stain=stone[2]+base[(((y+211)&mask)<<9)+((x+191)&mask)];
     const chip=Math.max(0,1.45-Math.abs(rim-5.7-n*1.1-f))*(ey<ex?(dy<32?-13:10):(dx<64?-7:7));
     brightness=stone[0]+21*n+25*f+grit*18+chip+Math.min(0,(stain+.35)*19);
     hue=stone[1]+stain*11;
     if(grit<-.79)brightness-=28;
    }
    b[off]=171+brightness+hue*.6;b[off+1]=152+brightness;b[off+2]=132+brightness-hue;b[off+3]=255
   }
  }
 });
 const masonry=setMat(coat(wall,1,.89,.052),options());
 masonry.side=T.DoubleSide;
 // 日晒后的浅暖灰沥青。沿车流方向保留弱抛光带，骨料的细节由旧版沥青法线补足。
 const tar=paint(b=>{
  for(let y=0;y<N;y++){
   const h=y/N*Math.PI*2;
   const wear=-2.9*Math.cos(2*h+.84)+1.4*Math.cos(h+1.1)+.88*Math.cos(7*h);
   for(let x=0;x<N;x++){
    const i=y*N+x,d=i*4;
    const f=fleck[i],dust=base[i],speck=roll()+roll();
    const grain=speck*25+(speck<-.85?-32:speck>.84?34:0);
    const c=135+wear+grain+9*f+8*dust+4*fleck[(y<<9)+(Math.min(x,N-x)>>3)];
    b[d]=c+4+dust*2;b[d+1]=c;b[d+2]=c-2-dust;b[d+3]=255
   }
  }
 });
 const asphalt=setMat(coat(tar,1,.938),{...options(),tag:'road'});
 surface(asphalt,'asphalt',.49);
 // 255 mm 方砖，深浅配色以两砖为一个单元，边缘有水磨倒角。
 const pavers=paint(b=>{
  const shade=Array.from({length:256},()=>roll()*10);
  for(let y=0;y<N;y++){
   const row=y>>5,v=(y&31)+.5;
   for(let x=0;x<N;x++){
    const i=y*N+x,d=i*4,u=(x&31)+.5,col=x>>5;
    const a=Math.min(u,32-u),e=Math.min(v,32-v),edge=Math.min(e,a)+.36*fleck[i];
    const bevel=edge<.48?-32:edge<1.14?(e<a?(v<16?13:-15):(u<16?10:-11)):0;
    const tint=((col>>1)^(row>>1))&1;
    const c=(tint?156:133)+shade[row*16+col]+12*base[i]+9*fleck[i]+12*roll()+bevel;
    b[d]=c+2*tint;b[d+1]=c;b[d+2]=c+2-4*tint;b[d+3]=255
   }
  }
 });
 const sidewalk=setMat(coat(pavers,1,.874,.019),options());
 return {masonry,asphalt,sidewalk}
}


// 坡底十字口。两条路按各自的曲线展开，保留靠右辅路从东侧接入的开口。
function westCross(materials){
 const {asphalt,sidewalk}=materials||streetSurfaces();
 const Y=-12.121,H=Y+.158,P=Y+.032;
 const metal=setMat(M.rail.clone(),{nocast:true,reach:493});
 const mark=setMat(M.mark.clone(),{nocast:true,reach:493});
 const edge=setMat(M.rough.clone(),{nocast:true,reach:493,side:T.DoubleSide});
 const chalk=0xf1eee6,gold=0xf9c039,silver=0xbdc8ce;
 // 以米展开 UV，沿长边连续。远处细分车道与弧形路缘各合成一个网格。
 const batches=new Map();
 function surfaceQuad(points,m,c,h){
  if(!batches.has(m))batches.set(m,{p:[],u:[],i:[],c:[]});
  const b=batches.get(m),n=b.p.length/3,col=C(c);
  let a=0;
  for(let j=0;j<4;j++){
   const [x,v]=points[j],[X,V]=points[(j+1)%4];
   a+=x*V-X*v;
   b.p.push(x,Array.isArray(h)?h[j]:h,-v);
   b.u.push(x/4.08,v/4.08);
   b.c.push(col.r,col.g,col.b)
  }
  if(a<0)b.i.push(n,n+2,n+1,n,n+3,n+2);
  else b.i.push(n,n+1,n+2,n,n+2,n+3)
 }
 const cross=(t,d)=>[dongX(t)+d,t],out=(t,d)=>[t,westBeyond(t)+d];
 function strip(axis,t,T,d,D,m,c,h){
  surfaceQuad([axis(t,d),axis(T,d),axis(T,D),axis(t,D)],m,c,h)
 }
 function curb(axis,t,T,k,d){
  const b=k*d;
  strip(axis,t,T,b,b+k*.012,edge,0x8e8b85,[Y-.045,Y-.045,H,H]);
  strip(axis,t,T,b+k*.012,b+k*.29,edge,0xddd6cb,H);
  strip(axis,t,T,b+k*.29,b+k*3.58,sidewalk,0xe2e0db,H-.005);
  strip(axis,t,T,b+k*3.58,b+k*3.6,edge,0x847f73,[H,H,Y-.24,Y-.24]);
  strip(axis,t,T,b-k*.49,b-k*.36,mark,chalk,P)
 }
 // 沿弯道两个方向各三股，十字口内不画车道线。
 for(let v=-144;v<82;v+=2){
  const V=v+2,t=v+1;
  strip(cross,v,V,-10.9,10.9,asphalt,0xeeeeea,Y);
  for(const k of [-1,1]){
   if(t< -28||t>1){
    strip(cross,v,V,.083*k,.22*k,mark,gold,P);
    if(t< -28||t>18||k<0){
     for(const d of [3.54,7.08])if((v+144)%8===0||Math.abs(t+14)<29)
      strip(cross,v,V,(d-.072)*k,(d+.072)*k,mark,chalk,P)
    }
   }
   const a=dongX(t)-12.5;
   if(k<0?Math.abs(t-westBeyond(a))>10:t< -36||t>18)curb(cross,v,V,k,10.9)
  }
 }
 // 过路口往旧城的延长段。微小标高差用来隔开路口下方的同色底面。
 for(let x=-312;x< -180;x+=2){
  const X=x+2;
  strip(out,x,X,-6.94,6.94,asphalt,0xf2f0ee,Y+.013);
  for(const k of [-1,1]){
   if(x< -198){
    strip(out,x,X,.071*k,.205*k,mark,gold,P);
    if(x%8===0||x> -218)strip(out,x,X,3.34*k,3.51*k,mark,chalk,P)
   }
   if(X<dongX(westBeyond(X)+k*8.8)-13.5)curb(out,x,X,k,6.94)
  }
 }
 // 三个转角按切线圆顺，路缘与人行区跟随弧线转弯。高速辅道汇入处留开。
 function turn(A,B,C,focus,outA,outB){
  const pt=(t,j=0)=>{
   const k=1-t;
   return A.map((v,i)=>k*k*v+2*k*t*B[i]+t*t*C[i]+j*(k*outA[i]+t*outB[i]))
  };
  for(let i=0;i<9;i++){
   const t=i/9,T=(i+1)/9;
   surfaceQuad([pt(t),pt(T),focus,focus],asphalt,0xf4f4f1,Y-.009);
   surfaceQuad([pt(t),pt(T),pt(T,.014),pt(t,.014)],edge,0x848583,[Y-.04,Y-.04,H,H]);
   surfaceQuad([pt(t,.014),pt(T,.014),pt(T,.28),pt(t,.28)],edge,0xe2ded4,H);
   surfaceQuad([pt(t,.28),pt(T,.28),pt(T,3.58),pt(t,3.58)],sidewalk,0xe2e0dc,H-.011);
   surfaceQuad([pt(t,3.58),pt(T,3.58),pt(T,3.595),pt(t,3.595)],edge,0x948c81,[H,H,Y-.24,Y-.24])
  }
 }
 turn(cross(-26,-10.9),[-184.53,-22.83],out(-186,-6.94),[-181,-20],[-1,0],[0,-1]);
 turn(cross(-10,-10.9),[-191.03,-11.83],out(-196,6.94),[-189,-15],[-1,0],[0,1]);
 const q=roadAxis(-153)-westHalf(-153),Z=streetY(-153)+.014;
 turn(cross(-36,10.9),[-160,-27.83],[-153,q],[-163,-23],[1,0],[0,-1]);
 surfaceQuad([[-153,q-.284],[-148,roadAxis(-148)-westHalf(-148)-.29],[-148,roadAxis(-148)-westHalf(-148)-4.94],[-153,q-3.58]],sidewalk,0xefece7,[Z-.013,streetY(-148)+.009,streetY(-148),Z-.018]);
 surfaceQuad([[-153,q],[-153,q-3.58],[-153.017,q-3.58],[-153.017,q]],edge,0x978e81,[Z,Z,H-.024,H-.024]);
 // 人行横道，停车线与转向箭头。
 for(const [axis,t,width,dir] of [[cross,-26,10.4,-1],[cross,-2.2,10.4,1],[out,-200,6.6,-1]]){
  const n=Math.floor(width/.86);
  for(let j=-n;j<n;j++)strip(axis,t-1.64,t+1.64,j*.86+.12,j*.86+.58,mark,chalk,P+.009);
  strip(axis,t+dir*2.68,t+dir*3.05,-dir*.22,-dir*width,mark,chalk,P+.009)
 }
 function line(a,b,w){
  const [x,v]=a,[X,V]=b,r=w*.5/Math.hypot(X-x,V-v),dx=r*(V-v),ds=r*(x-X);
  surfaceQuad([[x+dx,v+ds],[X+dx,V+ds],[X-dx,V-ds],[x-dx,v-ds]],mark,chalk,P+.022)
 }
 function arrow(axis,t,d,dir,turn){
  const pt=(a,b)=>axis(t+dir*a,d+dir*b);
  const tail=pt(-2.1,0),neck=pt(1.56,0);
  line(tail,neck,.255);
  for(const k of [-1,1])line(pt(.35,k*.58),neck,.252);
  if(turn){
   line(pt(-.95,0),pt(.13,.87*turn),.232);
   line(pt(-.53,.87*turn),pt(.18,.87*turn),.24)
  }
 }
 for(const [t,dir] of [[-37,1],[-70,1],[8,-1],[39,-1]]){
  for(const d of [1.74,5.27,8.75])arrow(cross,t,dir*d,dir,d>7||d<2)
 }
 for(const t of [-210,-261])for(const k of [-1,1])for(const d of [1.75,5.15])arrow(out,t,-d*k,k,d>4);
 // 地面标线的单独批次，不向行走或行车登记新障碍。
 for(const [m,b] of batches){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));
  g.setIndex(b.i);g.computeVertexNormals();
  const binC=bin(0,0,m).c,start=binC.length;
  add(g,0,0,0,1,1,1,0xffffff,m);
  binC.data.set(b.c,start)
 }
 // 过街灯架。纵向灯箱、帽檐和倒计时杆均有真实体积。
 function signal(axis,t,k,w){
  const [x,v]=axis(t,k*(w+.75)),[X,V]=axis(t,k*.54),top=H+6.73;
  tube(x,H+.53,v,.184,1.14,0x70818c,metal,.18);
  tube(x,H+3.5,v,.132,6.92,silver,metal,.102);
  bar(x,top,v,X,top,V,.126,silver,metal);
  bar(x,top+.24,v,mix(x,X,.56),top,V+(v-V)*.44,.069,silver,metal);
  for(let j=0;j<(w>8?3:2);j++){
   const [a,b]=axis(t,k*(1.78+3.42*j)),front=axis===out;
   const dx=front?1:0,dv=front?0:1;
   box(a,top-.38,b,front?.296:.54,1.29,front?.54:.296,0x1a2323,metal);
   for(let i=0;i<3;i++){
    const y=top+.036-i*.39;
    for(let e of [-1,1]){
     const ax=a+e*dx*.159,bz=b+e*dv*.159;
     const c=front?i===2?0x66e6aa:0x304142:i===0?0xf44d39:0x23312f;
     add(disc,ax,y,bz,.14,.14,1,c,i===(front?2:0)?lit:metal,front?e*PI/2:e>0?PI:0);
     box(ax,y+.153,bz,.35,.047,.35,0x20292d,metal)
    }
   }
  }
 }
 const disc=new T.CircleGeometry(1,12),lit=setMat(basic({vertexColors:true}),{reach:480,nocast:true});
 signal(cross,-29,-1,10.9);signal(cross,-1,-1,10.9);signal(out,-204,1,6.94);
 // 可见车道外的路灯、行道树，路口留出观察空隙。
 function lamp(x,v,a,b){
  const c=0xe4e3da;
  tube(x,H+3.85,v,.105,7.7,c,metal,.072,7);
  tube(x,H+.48,v,.164,.96,0x7b8a9b,metal,.148);
  bar(x,H+7.51,v,x+a*.62,H+8.2,v+b*.62,.068,c,metal);
  bar(x+a*.62,H+8.2,v+b*.62,x+a,H+8.29,v+b,.05,c,metal);
  box(x+a,H+8.28,v+b,a?.75:.31,.146,b?.75:.31,0x537b99,metal);
  box(x+a,H+8.18,v+b,a?.61:.26,.078,b?.61:.26,0xe8eee6,M.lit)
 }
 const foliage=M.crown;
 function tree(x,v,i){
  const h=6.68+Math.sin(i*1.65)*1.46,r=h*.66;
  const color=[0x598442,0x608b42,0x61904c,0x6f9440,0x4d7439][Math.abs(i)%5];
  tube(x,H+1.95,v,.124,4.01,0x75634e,metal,.054,5);
  tube(x,H+.63,v,.128,1.26,0xd9d8ca,metal,.111,5);
  for(let j=0;j<4;j++){
   let a=j*1.57+.3*i,u=x+.65*Math.cos(a),w=v+.65*Math.sin(a),y=H+h*.7+(j-1.5)*.27;
   if(j%2===0)bar(x,H+2.44,v,u,y,w,.05,0x6b563c,metal);
   add(quad,u,y,w,r*1.35,r*1.14,1,color,foliage,.73*j+i*.16,.28-.183*j,.18*Math.cos(i))
  }
 }
 for(let k of [-1,1]){
  for(let j=0;j<26;j++){
   const v=-138+8.35*j;
   if(v> -37&&v<19)continue;
   tree(dongX(v)+12.93*k,v,j+k);
   if(j%4===1)lamp(dongX(v+2)+11.67*k,v+2,-k*2.92,0)
  }
  for(let j=0;j<12;j++){
   const x=-302+j*7.8;
   tree(x,westBeyond(x)+k*8.36,j+k);
   if(j%4===1)lamp(x+2,westBeyond(x+2)+k*7.64,0,-2.22*k)
  }
 }
}


// 下操场以东。沿校墙收成双向两车道，再循坡势转入远处树林。
// 路基、路面和路网图共用一条中线。远端的弯道只补视野。
function eastAxis(x){
 return 15.8+6.03*roadEase((x-46)/83)-1.42*roadEase((x-129)/39)
  +5.56*roadEase((x-168)/71)+2.85*roadEase((x-242)/62)
  +4.37*roadEase((x-304)/48)
  -47*roadEase((x-338)/123)-17*roadEase((x-426)/74)
}
function eastY(x){
 return 4.31+2.6*roadEase((x-29)/169)+2.44*roadEase((x-171)/75)
  +3.76*roadEase((x-253)/93)-12.2*roadEase((x-351)/109)
}
function eastRoadMap(){return Array.from({length:65},(_,i)=>{const x=-16+6*i;return [x,eastAxis(x)]})}
const eastEstate=[];
function eastBed(draw){
 const initial=seed;seed=589103;
 const {masonry,sidewalk,asphalt}=draw?streetSurfaces():{};
 const bone=0xe2dfd3,coal=0x3e484a,chalk=0xf5f2ec,gold=0xf1bf54;
 const width=x=>7-2.83*roadEase((x+1)/76)+.71*roadEase((x-331)/56);
 const X=eastAxis,H=eastY,A=x=>Math.atan2(X(x+1)-X(x-1),2);
 const rim=(x,j)=>X(x)+j*(width(x)+3.7+(j<0?2.3:6.2)*(1-roadEase((x+16)/93)));
 const wall=x=>x<=168?33.66:mix(33.66,rim(x,1)+.85,roadEase((x-168)/27));
 const fill=(P,m,col=0xffffff,k=4.08,walk=true)=>{
  if(!draw){if(walk)cachePatch(P);return}
  pave(P,m,col,k,false)
 };
 const mat=draw?setMat(M.mark.clone(),{nocast:true,reach:455}):null;
 const dark=draw?setMat(M.metal.clone(),{nocast:true,reach:237}):null;
 const grove=[0x617e45,0x728846,0x506b3b,0x4b6b38,0x72904b,0x557d49];
 const plant=(x,y,s,h)=>groveStem32(x,y,s,h,pick(grove));
 const tilt=x=>Math.atan2(H(x+1)-H(x-1),2);
 // 稳定的横断面。外缘落到山谷，近端与校门转角最后一排顶点重合。
 const fall=x=>mix(1.1,11.5,roadEase((x+16)/64));
 const valley=x=>x<=-16?-12.2:mix(-12.2,X(x)-41,roadEase((x+16)/32));
 const riseE=x=>3.7*roadEase((x-266)/53)+1.8*roadEase((x-172)/49)*(1-roadEase((x-206)/10));
 for(let a=-16;a<484;a+=4){
  const b=a+4,m=a+2,u=X(a),v=X(b),y=H(a),Y=H(b),r=width(a),R=width(b);
  const gate=a>=232&&b<=248;
  function strip(p,q,f,g,material,tint=0xffffff,h=0,w=h,l=h,t=w,walk=true,k=4.08){
   fill([[a,y+h,p],[b,Y+w,q],[b,Y+t,g],[a,y+l,f]],material,tint,k,walk)
  }
  function beam(p,q,h,d,z,col,Mt=dark,o=h){
   const n=Math.hypot(q-p,4);
   box(m,(y+Y+h+o)/2,(p+q)/2,Math.hypot(n,Y+o-y-h)+.006,d,z,col,Mt,Math.atan2(q-p,4),0,Math.atan2(Y+o-y-h,n))
  }
  const L=rim(a,1),l=rim(b,1),D=rim(a,-1),d=rim(b,-1),B=wall(a),C=wall(b);
  strip(u-r,v-R,u+r,v+R,asphalt,0xf7f6f5,-.08);
  strip(D,d,u-r,v-R,sidewalk,0xe1dfdd);
  strip(u+r,v+R,L,l,sidewalk,0xece8e0);
  strip(L,l,B,C,gate?sidewalk:M.green,gate?0xebe7df:0x739553);
  const V=valley(a),Z=valley(b);
  strip(V,Z,D,d,M.green,0x678149,-fall(a),-fall(b),0,0,false,10);
  if(a>=168){
   strip(B,C,B+43,C+43,a>=216&&a<268?M.neRoad:M.green,a>=216&&a<268?0xa3a29d:0x667e42,0,0,riseE(a),riseE(b),true,10);
   if(!draw)verge34.push([[a,y+riseE(a),B+43],[b,Y+riseE(b),C+43]]);
  }
  if(!draw){
   verge34.push([[b,Y-fall(b),Z],[a,y-fall(a),V]]);
   continue
  }
  if(!gate)strip(u-.073,v-.073,u+.073,v+.073,mat,gold,-.066,undefined,undefined,undefined,false);
  for(let j of [-1,1]){
   if(j===1&&gate)continue;
   const p=u+j*r,q=v+j*R;
   strip(p-.062-.31*j,q-.062-.31*j,p+.062-.31*j,q+.062-.31*j,mat,chalk,-.065,undefined,undefined,undefined,false);
   beam(p+.092*j,q+.092*j,-.064,.15,.192,0xd2cabe,M.rough);
   if(a<32&&a%8===0)
    strip(u+j*r*.491-.062,v+j*R*.491-.062,u+j*r*.491+.062,v+j*R*.491+.062,mat,chalk,-.066,undefined,undefined,undefined,false);
  }
  if(gate)beam(u+r,v+R,-.045,.096,.129,0xa69a86,M.rough);
  // 浅色花岗石护墙，低脚及排水孔。上沿与原球场栏杆相接。
  if(a<168){
   const top=plazaY-.07;
   sheet([[a,y-.13,B],[b,Y-.13,C],[b,top,C],[a,top,B]],masonry,0xfff5eb,[a/4.08,(y-.13)/4.08,b/4.08,(Y-.13)/4.08,b/4.08,top/4.08,a/4.08,top/4.08]);
   const ht=top-y;
   box(a,y+ht*.5,B-.115,.38,ht+.03,.31,0xbfa990,M.rough);
   beam(B,C,.15,.31,.17,0x908471,M.rough);
   beam(B,C,top-y-.035,.19,.44,0xd6cab3,M.rough,top-Y-.035);
   box(m,H(m)+.68,B-.018,.141,.098,.06,coal,dark);
   block(m,y+1,B-.08,4.01,2.15,.23)
  }else if(!gate){
   beam(B,C,.5,1.07,.29,0xe8d5b4,M.rough);
   beam(B,C,1.09,.13,.396,0xf2e5cf,M.rough);
   box(a,y+1.31,B,.41,2.69,.43,0xe5d4b7,M.rough);
   box(a,y+2.7,B,.55,.14,.55,bone,M.rough);
   if(a<356){
    for(let k of [1.32,2.37])beam(B,C,k,.053,.056,chalk);
    for(let i=1;i<16;i++)box(a+.25*i,mix(y,Y,i/16)+1.82,mix(B,C,i/16),.037,1.31,.038,bone,dark)
   }
   block(m,H(m)+1,(B+C)/2,4,2.6,.36+Math.abs(C-B))
  }
  // 山谷侧的矮栏、砖院墙和球场边界。
  if(a<188||a>=300){
   beam(D,d,.074,.166,.32,0xaaa499,M.rough);
   for(let h of [.33,.8,1.14])beam(D,d,h,.051,.054,coal);
   for(let k of [0,.5])box(a+k*4,mix(y,Y,k)+.58,mix(D,d,k),.089,1.19,.089,coal,dark)
  }else{
   const ht=a>=216&&a<268?.49:1.83;
   beam(D,d,ht/2-.11,ht+.22,.24,0xb8765a,M.clinker);
   beam(D,d,ht,.13,.39,bone,M.rough);
   box(a,y+ht/2,D,.4,ht+.23,.4,0xb88265,M.clinker)
  }
  block(m,H(m)+.46,(D+d)/2,4,1.28,.23+Math.abs(D-d))
 }
 if(!draw){seed=initial;return}
 for(let i=-8;i<430;i+=8){
  const y=H(i),u=X(i),r=width(i),ang=A(i);
  for(let j of [-1,1]){
   if(j===1&&i>=232&&i<=248)continue;
   const s=u+j*(r+1.06);
   if(i<43)streetTree(i,y,s,rand(7.8,9.72),0);
   else{
    plant(i,y,s,rand(5.2,7.3));
    block(i,y+1,s,.3,2,.3);
    tube(i,y+.51,s,.123,1.07,0xe1dccc,M.rough,.115)
   }
   box(i,y+.025,s,1.25,.073,1.18,0x716b57,M.rough,ang,0,tilt(i));
   for(let k of [-1,1]){
    box(i-.58*k*Math.sin(ang),y+.058,s+.58*k,1.28,.086,.084,bone,M.rough,ang,0,tilt(i));
    box(i+.605*k,y+.058+tilt(i)*.605*k,s+.605*k*Math.sin(ang),.085,.093,1.23,bone,M.rough,ang,0,tilt(i))
   }
   if(i%24===0&&i<360){
    const w=i+3,t=X(w)+j*(width(w)-.17);
    box(w,H(w)-.072,t,.73,.022,.25,coal,dark,A(w),0,tilt(w));
    for(let k=-5;k<=5;k++)box(w+.063*k,H(w)-.055+tilt(w)*.063*k,t+Math.sin(A(w))*.063*k,.028,.017,.245,0x85817a,dark,A(w),0,tilt(w))
   }
  }
  if(i<158&&wall(i)-rim(i,1)>1.65){
   plant(i+3.6,y-.06,wall(i)-1.14,rand(6.6,9.3));
   for(let k=0;k<5;k++)bush(i+1.54*k,H(i+1.54*k),wall(i)-1.1,1.94,pick(grove))
  }
 }
 // 校外照明灯的挑臂朝路心。电线两端共用同一根横担，逐跨下垂。
 let prior;
 for(let i=4;i<403;i+=28){
  const j=i%56===4?-1:1,y=H(i),s=X(i)+j*(width(i)+.64),base=0xb9c3c6;
  tube(i,y+4.19,s,.111,8.38,base,dark,.057);
  tube(i,y+.63,s,.16,1.26,0x41628a,dark,.14);
  block(i,y+1,s,.32,2,.32);
  bar(i,y+7.67,s,i,y+8.44,s-.63*j,.057,base,dark);
  bar(i,y+8.44,s-.63*j,i,y+8.75,s-1.99*j,.051,base,dark);
  box(i,y+8.78,s-2.15*j,.38,.159,.91,0x53789c,dark);
  box(i,y+8.697,s-2.15*j,.31,.057,.78,chalk,dark);
  const d=rim(i,-1)+.57;
  tube(i,y+4.66,d,.186,9.35,0xc3bdb2,M.rough,.111);
  block(i,y+1,d,.41,2,.41);
  box(i,y+9.1,d,.117,.126,1.63,coal,dark);
  for(let k of [-.67,0,.67]){
   tube(i,y+9.23,d+k,.068,.24,0x364d5c,dark);
   if(prior){
    const [a,b,c]=prior;
    let p=[a,b+9.35,c+k];
    for(let j=1;j<=8;j++){
     const f=j/8,n=[mix(a,i,f),mix(b,y,f)+9.35-3.2*f*(1-f),mix(c,d,f)+k];
     bar(...p,...n,.014,0x413f3d,dark);p=n
    }
   }
  }
  prior=[i,y,d]
 }
 // 次入口。黄网格跟随主路的纵坡，在门内接铺地和停车位。
 function stripe(a,p,b,q,w,c,k=-.058){
  const u=X(a)+p,v=X(b)+q,e=.5*w/Math.hypot(b-a,v-u),dx=(v-u)*e,dv=(b-a)*e;
  fill([[a+dx,H(a)+k,u-dv],[b+dx,H(b)+k,v-dv],[b-dx,H(b)+k,v+dv],[a-dx,H(a)+k,u+dv]],mat,c,2,false)
 }
 for(let j of [-1,1]){
  stripe(232,j*3.83,248,j*3.83,.144,gold);
  stripe(240+8*j,-3.83,240+8*j,3.83,.144,gold);
  for(let t=-6;t<=22;t+=2.8){
   const p=Math.max(0,t),q=Math.min(16,t+7.66);
   if(p<q)stripe(232+p,j*(p-t-3.83),232+q,j*(q-t-3.83),.09,gold)
  }
 }
 for(let a of [232,248]){
  const b=wall(a),y=H(a);
  solid(a,y+1.87,b,.92,3.74,.98,0xe8dbc3,M.rough);
  box(a,y+3.77,b,1.13,.17,1.21,bone,M.rough);
  box(a,y+3.89,b,.85,.09,.98,0x617279,dark);
  box(a,y+.32,b,1.07,.64,1.11,0x746654,M.rough)
 }
 const gateX=231,gateS=wall(gateX)+4,gateY=H(gateX);
 solid(gateX,gateY+1.56,gateS,4.65,3.15,3.32,0xe4d3ba,M.rough);
 box(gateX,gateY+1.99,gateS,4.69,1.34,3.41,0x466273,M.glass);
 box(gateX,gateY+3.33,gateS,5.44,.42,4.07,0x4e636a,dark);
 box(gateX,gateY+3.54,gateS,5.57,.11,4.19,bone,M.rough);
 for(let i=-2;i<=2;i++)box(gateX+i*1.132,gateY+1.94,gateS,.105,1.51,3.49,bone,dark);
 for(let x of [234,242]){
  solid(x,H(x)+.56,wall(x)+3,.37,1.11,.49,gold,dark);
  for(let j=0;j<9;j++)box(x+.357+j*.657,H(x)+.91,wall(x)+3,.66,.14,.111,j%2===0?chalk:0xb43728,dark);
  block(x+3,H(x)+.76,wall(x)+3,6.11,1.47,.13)
 }
 for(let j=0;j<12;j++){
  const x=221+j*3.61;
  stripe(x,21.4,x,27.35,.095,chalk,.033)
 }
 if(typeof westCarry==='function'){
  for(let [i,color] of [[0,0xc6bfad],[2,0x37475a],[3,0xe5e6e3],[6,0x7e3929],[10,0x969b9e]]){
   const x=222.8+3.61*i;
   westCarry(x,X(x)+24.34,i%3,color,false,H(x)+.016)
  }
 }
 // 对侧运动场：稳固的高台、浅色钢网，拱形蓝灰顶棚和桁架。
 const wire=texture(128,128,g=>{
  g.clearRect(0,0,128,128);g.lineWidth=2;g.strokeStyle='#f3f4ef';
  g.beginPath();
  for(let j=0;j<=128;j+=16){
   g.moveTo(j,0);g.lineTo(j,128);g.moveTo(0,j);g.lineTo(128,j)
  }
  g.stroke()
 },true);
 const mesh=setMat(std({map:wire,alphaTest:.17,side:T.DoubleSide}),{nocast:true,reach:159});
 const sportsY=H(240)-.35,mid=rim(240,-1)-13.5;
 box(242,sportsY-6,mid,52,12,23,0xbca78f,M.rough);
 box(242,sportsY+.03,mid,52.24,.09,23.38,0x658b80,M.rough);
 for(let a=216;a<268;a+=4){
  const b=a+4,S=rim(a,-1),s=rim(b,-1),y=H(a),z=H(b);
  fill([[a,sportsY,mid+10],[b,sportsY,mid+10],[b,z-.03,s],[a,y-.03,S]],sidewalk,0xd3d2ca,4.08,false);
  sheet([[a,y+.48,S],[b,z+.48,s],[b,z+4.03,s],[a,y+4.03,S]],mesh,0xffffff,[0,0,4,0,4,3.55,0,3.55],true);
  box(a,y+2.27,S,.117,3.64,.117,chalk,dark);
  for(let k of [2.14,4.05])bar(a,y+k,S,b,z+k,s,.044,chalk,dark)
 }
 const crown=v=>sportsY+9.24-.022*v*v;
 for(let a=218;a<=266;a+=6){
  for(let j of [-1,1]){
   box(a,sportsY+3.6,mid+10*j,.19,7.2,.22,bone,dark);
   bar(a,sportsY+5.87,mid+10*j,a,crown(8)-.35,mid+8*j,.087,bone,dark)
  }
  for(let t=-10;t<10;t+=2){
   bar(a,crown(t)-.32,mid+t,a,crown(t+2)-.32,mid+t+2,.062,chalk,dark);
   bar(a,crown(t)-.32,mid+t,a,crown(t+1),mid+t+1,.045,bone,dark)
  }
 }
 for(let k=-11;k<11;k++){
  const h=crown(k),f=crown(k+1),s=mid+k+.5;
  box(242,(f+h)/2,s,49.8,.106,Math.hypot(1,f-h)+.015,k%7===0?0xb3d1d6:0x648c9a,M.metal,0,Math.atan2(f-h,1));
  for(let x of [217.09,266.91])box(x,(f+h)/2-.09,s,.157,.32,Math.hypot(1,f-h)+.017,bone,dark,0,Math.atan2(f-h,1))
 }
 // 操场外的住宅沿等高线错开，低处临街楼梯间、阳台挑板和落水管。
 function house(x,y,s,w,f,col,rot=0){
  const h=f*3.04,d=11.5;
  box(x,y-6,s,w+.54,12,d+.74,0x867967,M.rough,rot);
  add(unit,x,y+h/2,s,w,h,d,col,M.skyline,rot,0,0,Math.round(w/3)/6,f/12);
  box(x,y+h+.18,s,w+.62,.39,d+.87,0xd2d1c9,M.cornice,rot);
  box(x,y+h+1.21,s,w*.24,2.01,d*.63,col,M.cornice,rot);
  box(x,y+h+2.3,s,w*.25,.2,d*.689,0x798588,M.cornice,rot);
  for(let j of [-1,1]){
   const c=Math.cos(rot),sn=Math.sin(rot),xp=x+.305*j*w*c,sq=s+.305*j*w*sn;
   box(xp,y+h*.49,sq,1.13,h*1.04,d+.68,0xd5c4ac,M.cornice,rot);
   for(let r=1;r<=f;r++){
    const height=y+r*3.04;
    box(xp-1.42*c+sn*(d/2+.34),height,sq-1.42*sn-c*(d/2+.34),3.73,.16,1.26,bone,M.cornice,rot);
    if(x<361)box(xp-1.42*c+sn*(d/2+.75),height-.044,sq-1.42*sn-c*(d/2+.75),3.73,.34,.32,0xa6aba5,M.cornice,rot)
   }
  }
  if(x<357)block(x,y+4,s,w,12,d+1)
 }
 const fronts=[0xe8dec8,0xe7dbcf,0xf0eede,0xdedccf,0xe6d5bd];
 for(let [x,q,w,f] of [[195,29,23,5],[227,39,24,5],[256,40,26,5],[291,25,28,6],[321,39,22,6],[352,29,27,5],[398,36,25,7],[438,64,27,8]]){
  house(x,H(x)+riseE(x)*(q-8)/43,X(x)+q,w,f,pick(fronts),A(x)+rand(-.15,.15))
 }
 // 小街向谷底绕行。避免把整个片区铺成整齐的草地和单排塔楼。
 const low=x=>X(x)-48-5.53*Math.sin((x-22)/39)-27*roadEase((71-x)/69);
 const base=x=>H(x)-fall(x)-.25;
 for(let a=4;a<480;a+=4){
  const b=a+4,y=base(a),z=base(b);
  const p=low(a),q=low(b);
  const band=(s,S,t,F,j,k,m,c)=>{
   fill([[a,y+j,s],[b,z+j,S],[b,z+k,F],[a,y+k,t]],m,c,8,false)
  };
  if(a<160||a>=340)band(p-27,q-27,p-4.4,q-4.4,-3,0,M.green,0x5d773c);
  band(p-4.4,q-4.4,p+4.4,q+4.4,0,0,asphalt,0xc7cacb);
  band(p-.072,q-.072,p+.072,q+.072,.032,.032,mat,0xdec995);
  band(p+4.4,q+4.4,valley(a),valley(b),0,.25,M.green,0x738951)
 }
 for(let [a,w,n] of [[31,19,4],[81,22,6],[115,26,4],[147,20,5],[349,17,6],[386,32,5],[419,18,5],[467,28,6]]){
  house(a,base(a)-.85,low(a)-13.4,w,n,pick(fronts),A(a)-.127)
 }
 // 收束到远端的树丘。机位升高时，避免看到切断的街面截口。
 for(let i=0;i<34;i++)cover(rand(469,490),-.58,X(477)+rand(-19,29),rand(10.4,18.2));
 for(let i=0;i<21;i++)cover(rand(3,18),base(6)-.63,low(7)+rand(-12,14),rand(7.4,12.2));
 // 近景用完整的分叉树。谷地混交树冠用同一套叶片，仅保留主干。
 function cover(x,y,s,h){
  const canopy=tree50('grove',x,y,s,h,pick(grove));
  tube(x,y+.257*h,s,.021*h,.676*h,0x685542,M.rough,.01*h,5);
  for(let n=0;n<11;n++){
   const r=h*.19*(1-n/14),a=n*2.406+x;
   canopy.shoot([x+r*Math.cos(a),y+h*(.48+.038*n),-s+r*Math.sin(a)],a,.49+n*.044,.257*h,.86+.038*n,1.27)
  }
 }
 for(let x=1;x<472;x+=4.27){
  const y=H(x),d=rim(x,-1);
  for(let j=0;j<4;j++){
   let q=rand(.035,.99),s=mix(d,valley(x),q);
   if(x>211&&x<273&&s>mid-15)continue;
   const h=rand(6.7,13.2),Y=y-q*fall(x)-.56;
   if(q<.18&&x<337)plant(x,Y,s,h);
   else cover(x+rand(-2,2),Y,s,h)
  }
  if(x<168||x>214&&x<269)continue;
  for(let j=0;j<3;j++){
   const q=rand(2,34),s=wall(x)+q;
   if(q>=12&&q<27&&x<354)continue;
   cover(x+rand(-1.4,1.4),y+riseE(x)*q/43-.3,s,rand(6.3,12.2))
  }
 }

 // 谷底住宅共用台地，随主楼实际落点布置单元入口、步道、坡道和小花园。
 // 路旁下缘沿用小街所有断面，下面的模型只补景，不注册行走面、碰撞或导航。
 const deck=-1.55,avenue=x=>-39+1.33*Math.sin((x-155)/18);
 const entries=[192,280,332];
 const garden=(x,s,w,d,c,h=.19)=>{
  box(x,deck+h*.5,s,w,h,d,0xc7bbac,M.cornice);
  box(x,deck+h,s,w-.33,.06,d-.33,c,M.green)
 };
 for(let a=160;a<340;a+=4){
  const b=a+4,u=avenue(a),v=avenue(b),y=base(a),z=base(b);
  const P=low(a),Q=low(b),roadway=entries.some(x=>Math.abs(x-a-2)<4);
  function belt(s,S,h,H,t,T,k,K,m,c){
   fill([[a,h,s],[b,H,S],[b,K,T],[a,k,t]],m,c,6,false)
  }
  belt(-109,-109,deck,deck,u-4,v-4,deck,deck,M.green,0x638044);
  belt(u-4,v-4,deck,deck,u-2.45,v-2.45,deck,deck,sidewalk,0xf6f2ec);
  belt(u-2.45,v-2.45,deck,deck,u+2.45,v+2.45,deck,deck,asphalt,0xb5babd);
  belt(u+2.45,v+2.45,deck,deck,u+4,v+4,deck,deck,roadway?asphalt:sidewalk,roadway?0xb5babd:0xf3ede4);
  belt(u+4,v+4,deck,deck,P-6.3,Q-6.3,y,z,roadway?asphalt:M.green,roadway?0xc7cacb:0x769548);
  belt(P-6.3,Q-6.3,y,z,P-4.4,Q-4.4,y,z,roadway?asphalt:sidewalk,0xe6e6df);
  if(!roadway&&a%8===0){
   const t=rand(.17,.53),s=mix(u+4,P-6.3,t),h=mix(deck,y,t);
   cover(a,h-.25,s,rand(5.4,9.8))
  }
  if(a%8===0)cover(a,deck-.22,rand(-106,-101),rand(9.2,15.2));
  if(a%16===0&&!roadway){
   tube(a,deck+2.33,u+3,.114,4.68,0xe3dfd4,dark,.067,5);
   box(a,deck+4.69,u+3,.52,.21,.52,bone,dark)
  }
 }
 // 台沿石基与低处分车道的高差，掩住远眺时裸露的侧面。
 for(let x of [160,340]){
  const side=avenue(x)+4,k=low(x)-6.3;
  box(x,deck-6,(-109+side)/2,.08,12,109+side,0xa39780,M.rough);
  sheet([[x,deck-12,side],[x,base(x)-12,k],[x,base(x),k],[x,deck,side]],masonry,0xb6b6ab,[0,0,4,0,4,3,0,3]);
  for(let j=0;j<18;j++){
   const s=rand(-106,-41);
   cover(x+rand(-1.9,1.9),deck-.37,s,rand(5.6,11.8))
  }
 }
 box(250,deck-4,-109,180,8,.2,0x8b7c6b,M.rough);
 for(let [x,s,w,d] of eastEstate){
  const door=s+d*.5,lip=avenue(x)-3.5,end=door+2.31,len=lip-end;
  box(x,deck-.14,s,w+4.15,.48,d+5.14,0xd6c9b4,M.rough);
  box(x,deck+1.41,door+.68,4.05,2.81,1.45,0x344551,M.glass);
  box(x,deck+3.01,door+1.6,5.46,.32,3.53,0xe2d8c4,M.cornice);
  for(let k of [-1,1])box(x+k*2.25,deck+1.53,door+3,.29,2.98,.31,bone,M.cornice);
  if(len>0)box(x,deck+.03,(end+lip)/2,3.86,.09,len+1.15,0xd9c9ac,M.rough);
  for(let j of [-1,1]){
   const edge=x+j*(w/2+1.36);
   for(let k=0;k<3;k++)cover(edge,deck-.32,s+(k-1)*d*.42,rand(5.2,9.1));
   if(len>3.9){
    const lane=x+j*(w*.28+1);
    garden(lane,(lip+end)*.5,w*.34,len-1.53,0x719349);
    const n=Math.max(1,Math.round(len/7));
    for(let k=0;k<n;k++){
     const t=(k+.5)/n;
     if(j>0||len<22||mix(end,lip,t)<lip-8.8)cover(lane+rand(-.93,.93),deck+.075,mix(end,lip,t),rand(5.8,10.6))
    }
   }
   if(len<16){
    for(let k=0;k<6;k++){
     const px=x+rand(-10,10),ps=s-d/2-3.5-6.1*k;
     if(ps> -105)cover(px,deck-.2,ps,rand(6.3,11.4))
    }
   }
  }
  // 每隔一排楼都有小型树荫泊位，远景车辆只保留上下车身两层。
  if(len>22){
   const px=x-7.31,ps=avenue(px)-7.92;
   box(px,deck+.234,ps,9.86,.093,6.46,0x888785,M.rough);
   for(let k=-1;k<=1;k++){
    const a=px+2.89*k;
    box(a-1.39,deck+.31,ps,.109,.037,5.72,chalk,M.cornice);
    if(k===1&&x<220)continue;
    const col=pick([0x8c3c2c,0xe3dfd7,0x465363,0x627984,0xb3aba6]);
    box(a,deck+.79,ps,1.88,.84,4.34,col,M.cornice);
    box(a,deck+1.43,ps-.13,1.61,.53,2.43,0x344653,M.glass);
    box(a,deck+1.71,ps-.18,1.54,.1,1.8,col,M.cornice)
   }
  }
 }
 // 沿小街补一条连续的行道树，疏密随支路开口变化。
 for(let x=28;x<415;x+=6.74){
  if(entries.some(a=>Math.abs(x-a)<6)||x>211&&x<270)continue;
  const s=low(x)+5.3;
  cover(x,base(x)-.19,s,rand(5.6,8.3))
 }
 seed=initial
}


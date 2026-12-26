const player={x:0,s:-12,y:0,vy:0,yaw:0,pitch:.08,viewY:0,walking:0,fly:false,grounded:true,grace:0,queued:0,launch:false,airTime:0};
const viewIn=(name,frame,u,v,yaw,pitch,height)=>[name,...frame.at(u,v),yaw-frame.a,pitch,height];
const atGate=(name,...coords)=>viewIn(name,Gate,...coords);
const atPitch=(name,...coords)=>viewIn(name,Field,...coords);

const zhiPin=(name,x,...view)=>[name,x+zhiDX,...view];
const points=[
 atGate('学校正门',.93,-12,-.063,.226),atGate('中央长阶',.32,14,0,.265),atGate('浮雕前',.08,43,.025,.18),atGate('主楼',.1,84,0,.26),
 zhiPin('一楼教室',44.5,206.38,1.57,-.085,studyY+.015),zhiPin('二楼走廊',46.4,200.46,1.38,-.01,studyY+levelH+.015),viewIn('阅亭',bloomFrame,.432,-3.63,PI,.133,bloomDeck),
 viewIn('图书馆',reading,-.14,-15,.01,.191),atGate('一食堂',-26.444,55.57,-1.566,.197),['音乐楼',10.6,89,0,.4],viewIn('男生宿舍',Dorm,-10.55,-2.45,PI/2-.155,.281),
 zhiPin('至学楼台阶',34,151.5,0,.34),atPitch('后山足球场',-42,-12,1.31,.024),['篮球场',86,97,1.276,.024],
 ['校园全景',53,-46,.044,-.972,320],atPitch('足球场航拍',137,1,-PI/2,-.61,135),
 zhiPin('教学楼中庭',26.68,185.38,.795,-.256,studyY+9.36),
 atGate('石拱门',17.34,68.49,-1.563,.175),atGate('西侧长阶',.42,114.94,.003,.30),['下操场',49.8,55,-.05,.24],
 ['体育馆旁上坡路',39.3,94.5,0,.226],atGate('门内弯坡',17.76,13.73,1.354,.128),
 ['楼群俯瞰',-18,11,.19,-.856,163],atGate('石阶俯瞰',4.9,72.2,-1.57,-1.406,43.92),
 ['平台高差',88.5,142,-1.78,-.22,38.6],['升旗台',25.1,71,0,.38],
 ['音乐楼天井',10.52,111.42,.14,-.97,40.4],zhiPin('中庭外廊',31.8,200.34,2.68,-.185,studyY+3*levelH+.014),
 viewIn('乒乓球馆正门',badminton,-24.6,6.65,2.09,.195),['蓝色半场',119,123,.22,.01],
 ['球场俯瞰',126,94,PI/2,-1.57,154],['艺体楼',60,54,-.135,.31],zhiPin('至学楼航拍',34.1,113,.001,-.574,79.35),
 ['两楼间坡道',32.7,99,0,.215],
 atGate('聂耳东路',12.8,-18.35,-1.21,.069),viewIn('校医院',teachers,-10.03,-11.522,.37,.156),viewIn('教师宿舍',teachers,-10.735,-11.447,1.025,.422),
 atGate('浮雕浅池',-4.3,52.72,.884,-.397),zhiPin('教学楼前广场',34,139.2,0,.237),atGate('弯坡下望',71,drive(71).s,-2.57,-.21),
 ['艺体楼旁长阶',79,97,0,.256],['体育馆西门',40.126,106.68,1.144,.302],
 ['两楼正面',37,60,-.13,.255],
 ['风情庭院坡口',-62.2,157.6,.085,.205],
 ['操场右侧长阶',79,73,0,.23],
 ['教学楼侧长阶',79,155.6,0,.214],
 ['长阶回望',79,209.44,3.132,-.232],
 ['艺体楼前车道',40.4,89.97,1.565,.065],
 viewIn('宿舍上山路',Dorm,.3,0,PI/2,.134),['百花大道',88,233.7,1.66,.104],
 ['足球场入口',110.19,228.63,1.298,.098],atPitch('菱形护坡',-29,23,.64,.14),
 ['低处弯路',155,179.6,1.734,.069],atPitch('护坡上方',-46,59.6,1.91,-.155),
 ['百花大道岔口',79,231.76,1.423,.114],['后山全景',174,96,.134,-.703,158],
 ['后山弯道',127.98,248.5,.239,.169],zhiPin('至学楼庭院',32.65,180.4,.22,.38),
 atPitch('球场西端',-84.5,0,1.56,.025),['上山路回望',105,230.2,-1.59,-.163],
 zhiPin('至学楼东门',68.225+zhiExtension,eastLanding,PI/2,.029),
 zhiPin('中庭西口',-4.04,205.66,.875,.138),
 atPitch('球场东端环路',161,-4,-PI/2,-.852,118),
 ['乒乓球馆俯瞰',-4.815,74.82,-.696,-.882,80],
 zhiPin('中庭折返梯',34,185.81,-.054,-.268,studyY+12.3),
 ['两侧馆舍俯瞰',16,117,.003,-1.54,183],
 ['音乐楼与艺体楼',29.1,32,-.012,.012,20.8],
 zhiPin('至学楼俯视',34.1,189.5,-PI,-1.56,125),
 ['艺体楼上坡路口',105.3,182.73,-1.432,-.57,45.6],
 ['黄楼后通道',...Gate.at(6.5,114.91),PI/2-Gate.a,.047],
 ['全校总览',10,118,0,-1.557,281],
 ['球场东弯',...Field.at(108.5,-29),-Field.a,.078],
 atGate('二食堂',-64.668,81.48,-.257,.298),
 viewIn('澡堂与女生宿舍',girls,12,-15.72,-.675,.147),
 ['校园布局',-12,118.45,0,-1.565,289],
 ['图书馆后巷',-20.48,99.64,-.973,.106],
 ['宿舍区上空',-76,122,-.117,-.994,105],
 stairCamera('二食堂阶下',.436,.21,false,.184),
 ['教学区与下操场',19.9,15,.007,-.517,91],
 zhiPin('至学楼西侧',-9.36,191.64,-.414,.125),
 atGate('校门外望',.93,-6.85,PI,-.052),
 atGate('校外停车场',12.825,-38,-1.418,.019),
 atGate('校门两侧俯瞰',-14,-16.91,0,-1.56,68),
 ['风情庭院',-62.2,164.25,-.422,.226],
 ['庭院回望',-60.9,185.72,-2.861,-.065],
 zhiPin('至学楼内院',31.85,194.96,-2.021,-.452,studyY+12.28),
 zhiPin('南翼折返梯',19.94,187.41,2.461,.254),
 atGate('正面航拍',-.73,-29,.001,-.166,36.2),
 atGate('阶梯旁车位',2.07,9.28,-1.103,.066),
 atGate('医务室旁车棚',51.3,56.61,.493,.094),
 atGate('食堂一门前',-15.74,55.6,-PI/2,.087),
 viewIn('操场看图书馆',reading,56.51,-19.92,-1.3698,.098),
 atGate('下阶看黄楼',1.26,141.98,PI-.026,-.201),
 atGate('黄楼穿楼口',.08,107.49,.021,.109),
 atGate('长阶上平台',.58,153.19,PI+.006,-.326),
 viewIn('乒乓球馆内',badminton,-10.35,.04,PI/2,.118),
 atGate('二层平台',2.48,129.9,1.60,.081),
 atGate('黄楼两段楼梯',26.9,127.67,-1.391,-.891,50.4),
 ['音乐楼旁长阶',zhiEntryX,100.36,0,.23],
 viewIn('转角女宿转角',westFace,-26,-20,.634,-1.089,82),
 ['图书馆与音乐楼',-15.14,43.1,-.033,-.608,63.5],
 atGate('二层回望黄楼',.671,127.43,PI+.012,-.257),
 atGate('球馆看澡堂',14.46,132.69,-1.473,.067),
 viewIn('澡堂看球馆',girls,bathU,-7.88,1.569,.048),
 atGate('黄楼后宽阶',3.51,114.9,1.126,.23),
 stairCamera('女生宿舍下阶',diningLanding-3.19,.428,true,-.231),
 ['二食堂长阶俯瞰',-158.9,176.6,.733,-.839,59.17],
 atGate('同层平台俯瞰',6.78,121.7,-.113,-1.413,67.3),
 ['紫花廊旁楼梯',-18.767,78.691,-1.568,.103],
 ['图书馆下阶',-30.605,78.834,1.594,-.477],
 ['木廊与图书馆',-12.37,68.931,-.94,-.166,17.68],
 ['转角女宿长阶全景',-139.17,183.946,.477,-.673,46.95],
 stairCamera('转角女宿下阶',diningTop-2.36,-.14,true,-.318),
 stairCamera('宿舍岔口看转角女宿',diningLanding,.096,false,.276),
 stairCamera('长阶中段',diningLanding+5.072,-.278,true,-.28),
 atGate('校门外下坡',1.6,-13.6,-1.545,-.112),
 atGate('食堂间楼梯',-45.83,63.61,.002,.191),
 atGate('一食堂右侧',-32.7,55.53,-.971,.179),
 viewIn('乒乓球馆入口',badminton,-19.4,-.23,1.53,.322),
 viewIn('馆内球桌',badminton,-11.23,1.01,2.07,-.241),
 viewIn('从木廊望阅亭',bloomFrame,.375,5.46,PI,-.061,bloomDeck),
 atGate('沿街坡顶',-12,-15.7,-1.54,-.071),
 ["长阶与至学楼", -14.6, 60.4, 0, -0.705, 83.5],
 ["音乐楼上空", -12.5397, 84.69957, 0.386013, -0.777322, 67.79697999999999],
 ["长阶下望正门", -14.6, 108.82, 0, 0.205],
 ["长阶顶望正门", -14.6, 131.6, 0, 0.14],
 ["体育馆旁上坡", 32.7, 102, 0, 0.198],
 ["门前回望长阶", -14.6, 156.85, 3.14159, -0.115],
 ["两段楼梯俯视", -14.6, 136, 0, -1.5707, 163.3],
 ["东侧路口俯瞰",43.59,117.6,-.0404,-1.0944,117.019],
 ["广场东侧弯道",32.7,139,.31,.023],
 ["东侧长阶上口",79,180.5,.19,.04],
 ["沿横路看东门",92.5,eastLanding,-1.563,.003],
 ["至学楼东翼",30.9154,95.4053,-.06,-.399,70.093],
 ["校医院与图书馆",-101.735,74.967,1.65,-.715,55.588],
 ["校医院正面",-78.349,-1.104,.43,-.605,53.272],
 ["校医院后坡下口",-24.27,55.08,-1.389,.06],
 ["校医院后坡上口",-70.52,74.05,2.285,-.17],
 ["音乐楼正面",7.0919,48.0005,.076,-.3217,42.2384],
 ["两栋楼与中层平台",-20.69956,96.33981,-.575,-.839,77.46419],
 ["体育馆门前俯瞰",26.11218,92.0807,.621,-.547,34.61815],
 ["艺体楼前弯道",11.854,82.768,1.205,-.943,48.04736],
 ["体育馆门前平路",40.95,97.15,.07,.13],
 ["女宿平台俯瞰", -164.15641, 198.395517, 1.675, -0.855, 97.6457],
 ["转角女宿与长阶", -141.423995, 187.187322, 0.910032, -0.943792, 56.3],
 ["至学楼后坡", -101.037926, 145.144257, 0.839, -0.723, 119.3889],
 ["后坡与石台", -55.3, 196.54, 0.528004, -0.377226, 31.8],
 ["转角女宿沿墙平路", -115.492882, 224.147297, 2.476593, -0.02051],
 ["长阶岔口望女宿", -133.287337, 209.73693, 2.492, 0.041],
 ["上山路俯瞰", -85.22, 187.77, 0.093, -1.57079, 152.3],
 viewIn('女生宿舍门前',girls,girlDoor,10.58,PI,.071),
 ["男宿与至学楼",-29,192.7,-.17,-1.09,91.3],
 viewIn("男宿路口",Dorm,-3.56,1.63,PI/2-.329,.216),
 viewIn("男宿近梯",Dorm,1.82,7.51,PI/2-.062,.28),
 ["木廊石阶上口",-30.05,79.56,2.592,-.284],
 atGate("校门正面",.12,-13.62,-.008,.159),
 ["木廊入口",-29.34,78.471,2.93,-.027],
 viewIn("男宿坡地俯瞰",Dorm,-8,-13.6,PI/2-.872,-.493,44.3),
 viewIn("男宿旁的上坡路",Dorm,1.3,.74,PI/2-.252,.143),
 viewIn("至学楼后的弯道",Dorm,-10.55,-2.45,PI/2-.155,.281),
 viewIn("男宿远梯",Dorm,32.1,.25,PI/2-.312,.154),
 ["善字石旁的路口",-45.9,201.4,.245,.147],
 viewIn("楼前向下看",Dorm,13.87,8.2,PI/2-3.281,-.414),
 ["球馆全貌", -8.61, 103.267, -0.661, -0.462, 33.29],
 ["侧门平台", -15, 121.41, -1.256, 0.026, null],
 ["石坡外廊", -24.641, 115.385, -1.41, -0.052, null],
 ["至学楼前广场", -81.765, 129.703, 0.618, -0.874, 75.212],
 ["转角女宿岔口", -57, 190, 0.33, -0.94, 43.3],
 ["澡堂前平台", -78.137, 155.936, -0.751, -0.747, 47.3],
 ["两栋女宿之间", -65.585, 178.162, -1.261, -0.42, 44.925],
 ["女宿入口", -94.754, 203.263, 3.923, 0.05, null],
 ["澡堂入口", -115.283, 184.223, 0.823, 0.1, null],
 ["跑道旁黄土坡", 148.084, 247.138, -2.885, -0.84, 93.619],
 ["阶边看球馆", -63.65712365, 148.293396, 2.2657963, 0.024, null],
 ["至学楼门头", -18.22, 150.74, 0.24, 0.536, null],
 ["树带挡墙", -95.44449702123798, 156.31833847513016, 0.9079999999999999, -0.454, 32.1],
 ["平台俯瞰", -89.38037047651329, 166.6618566990985, 0.993, -1.18, 58.17],
 ["平台横望", -69.146, 165.804, -0.663, -0.107, null],
 ["澡堂侧看台地", -96.9439272044844, 175.52259084603932, 1.9829999999999999, 0.037, null],
 ["女宿路口", -81.931, 183.875, -0.543, 0.181, null],
 ["楼前平路", -88.73, 189.855, -0.665, 0.035, null],
 ["女宿看向食堂", -95.54, 199.383, -0.672, -0.018, null],
 ["门前与长阶", -84.677, 182.612, -0.633, -1.024, 52.8],
 ["长阶往下看", -136.74788090667113, 211.58185795679648, 3.847, -0.334, null],
 ["白墙与石坡", -125.45728016473349, 218.22224762075294, 4.12, -0.382, null],
 ["体育馆与球场", 123.7, 84.4, -0.87, -0.539, 59.3],
 ["球场长阶俯瞰", 106.1, 130, -1.54, -1.273, 81],
 ["从蓝场看入口", 92.24, 133.72, -2.283, -0.054, null],
 ["沿主阶上行", 79.19, 102.2, -0.036, 0.16, null],
 ["从长阶向下看", 79.27, 158.14, 3.141592653589793, -0.37, null],
 ["正对树带挡墙", -94.595, 159.902, 0.823, -0.031, 21.75],
 ["蓝场两段长阶", 76.9094, 88.2685, 0.093897, -0.795991, 55.8742],
 ["中段平台望上阶", 79.55, 125.25, -0.011, 0.041, null],
 ["后坡石墙与绿篱", -42.962517, 59.875946, -1.388, 0.389, null],
 ["沿校医院后坡上行", -38.387976, 58.194401, -1.364, 0.114, null],
 ["树荫下的上坡路", -42.962517, 59.875946, -1.335, 0.126, null],
 atGate("黄楼后平路",3,113,-1.03,-.77,26),
 ["食堂门前 · 树荫",-132.024,108.521,.4364,.104,null],
 ["后山 · 弯道",14.44,242.157,1.185,-.1145,40.885]
];
const keys={},stick={x:0,y:0},grid=new Map();
let autoRun=false,lookID=null,stickID=null,cameraGrab=false,lastX,lastY,lastZone='',nearest=null;
function indexSolids(){
 for(let ob of colliders)for(let i=Math.floor(ob[0]/8);i<=Math.floor(ob[1]/8);i++)for(let k=Math.floor(ob[2]/8);k<=Math.floor(ob[3]/8);k++){
 let hash=i*1024+k;if(!grid.has(hash))grid.set(hash,[]);grid.get(hash).push(ob)}
}
function clearAt(x,y,s){
 const R=.242;
 for(let i=Math.floor((x-R)/8);i<=Math.floor((x+R)/8);i++)for(let k=Math.floor((s-R)/8);k<=Math.floor((s+R)/8);k++){
 let b=grid.get(i*1024+k);if(!b)continue;
 for(let a of b){if(y+(a.tread?.209:.07)>=a[5]||y+1.79<=a[4])continue;
 if(a[6]){
 let [X,S,c,b,u,v]=a[6],m=(x-X)*c+(s-S)*b,n=(s-S)*c-(x-X)*b;
 if((m-sat(m,-u,u))**2+(n-sat(n,-v,v))**2<R*R)return false;continue}
 if((x-sat(x,a[0],a[1]))**2+(s-sat(s,a[2],a[3]))**2<R*R)return false}
 }
 return true
}
function floorAt(x,s,y){
 let v=ground(x,s,y),[l,k]=Field.local(x,s),kind=Math.abs(l)<54&&Math.abs(k)<33?'草':s>39&&s<221?'石':'路';
 for(let f of floors)if(x>=f[0]&&x<=f[1]&&s>=f[2]&&s<=f[3]){
 if(f[6]){
  const [X,S,c,b,u,r]=f[6];if(Math.abs((x-X)*c+(s-S)*b)>u||Math.abs((s-S)*c-(x-X)*b)>r)continue
 }
 let h=typeof f[4]==='function'?f[4](x,s):f[4];
 if(h>=v-.01&&h<=y+.41){v=h;kind=f[5]}
 }
 return [v,kind]
}
function walkTo(x,s){
 let p=player;
 if((x< -244&&!westOpen(x,s))||x>354||s< -58||s>363)return false;
 if(p.fly){
 let v=Math.max(p.y,ground(x,s,p.y)+.08);
 if(!clearAt(x,v,s))return false;
 p.x=x;p.s=s;p.y=v;return true
 }
 let y=floorAt(x,s,p.y)[0];
 if(y>p.y+.395||!clearAt(x,Math.max(y,p.y),s))return false;
 if(Math.abs(ground(x,s,p.y)-ground(p.x,p.s,p.y))>.8&&p.y-y>1.6)return false;
 // Stepping on the ground and meeting a tread in the air are distinct contacts.
 if(!p.grounded&&p.vy>0&&y>p.y+.235)return false;
 p.x=x;p.s=s;
 if(p.grounded){
  if(p.y-y<.42)p.y=y;
  else{p.grounded=false;p.grace=.085;p.vy=0;p.airTime=0}
 }else if(p.y<y){
  // A small riser at take-off must not consume the upward impulse.
  if(p.vy>0&&p.airTime<.082)p.y=y;
  else land56(p,y);
 }
 return true
}
function land56(p,y){
 p.y=y;p.vy=0;p.grounded=true;p.grace=0;p.airTime=0;p.launch=false;
}
function beginJump56(p){
 p.vy=4.6;p.grounded=false;p.grace=p.queued=p.airTime=0;p.launch=true;
}
function jump(){
 if(mode!=='play'||player.fly)return;
 guided=null;
 const p=player;
 if(p.grounded||p.grace>0)beginJump56(p);
 else if(p.vy<=0)p.queued=.125;
}
function takeoff56(p,dx,ds,dt){
 // Measure only walkable ground in the direction of travel. Walls and
 // isolated ledges are not slopes. No extra momentum on level ground.
 p.launch=false;
 const d=Math.hypot(dx,ds);
 if(d<1e-6)return;
 let y=p.y,steps=0,up=0;
 for(let j=1;j<=5;j++){
  const x=p.x+dx*.145*j/d,s=p.s+ds*.145*j/d,level=floorAt(x,s,y)[0];
  if(level-y>.231||y-level>.066||!clearAt(x,level,s))break;
  if(level>y+.0001)up++;
  y=level;steps++;
 }
 if(steps>=3&&up>=2)p.vy+=sat((y-p.y)/(.145*steps)*(d/dt)*.86,0,1.74);
}
function air56(p,dt){
 const next=p.y+(p.vy-6*dt)*dt;
 p.airTime+=dt;p.grace=Math.max(0,p.grace-dt);
 if(next>p.y&&!clearAt(p.x,next,p.s)){p.vy=0;return}
 p.vy-=12*dt;p.y=next;
}
function clearJump56(p){
 p.grace=p.queued=p.airTime=0;p.launch=false;
}
function fly(){
 if(Kart58.driving()){Kart58.remove();return}
 Kart58.remove();
 clearJump56(player);
 if(Reunion.photo())Reunion.togglePhoto();
 guided=null;
 let p=player;
 if(!p.fly){p.fly=true;if(clearAt(p.x,p.y+1.25,p.s))p.y+=1.25;p.vy=0;p.grounded=false;tip('自由飞行　'+(touch?'按住升降键调整高度':'空格上升 · C 下降 · F 落地'),4500)}
 else{
 let ok=false;
 for(let r=0;r<16&&!ok;r+=.5)for(let j=0;j<16&&!ok;j++){
 let x=sat(p.x+r*Math.sin(j*.393),-350,354),s=sat(p.s+r*Math.cos(j*.393),-58,363),y=floorAt(x,s,p.y)[0];
 if((x>=-244||westOpen(x,s))&&clearAt(x,y,s)){p.x=x;p.s=s;p.y=p.viewY=y;ok=true}
 }
 if(!ok){tip('请飞到空旷处落地');return}
 p.fly=false;p.vy=0;p.grounded=true;tip('已回到步行模式')
 }
 $('#down').hidden=!p.fly;$('#jump').setAttribute('aria-label',p.fly?'上升':'跳跃');lastZone=''
}
function teleport(id){
 if(typeof Kart58!=='undefined')Kart58.remove();
 clearJump56(player);
 guided=null;
 let [n,x,s,a,b,y]=points[id];
 const flying=[14,15,16,22,23,24,26,30,32,55,62,63,64,65,66,67,68,70,74,76,78,82,85,87,97,99,100,106,107,110,111,122,123,128,129,133,134,135,138,139,140,141,143,144,145,146,149,151,157,163,166,167,168,169,172,175,176,182,185,186,190,191,198].includes(id);
 Object.assign(player,{frameAspect:id===191?306/691:16/9,names:id===74||id===82,lens:({197:66,198:66,30:45,32:38.8,74:47,76:53,78:51,48:49,66:36,67:37,63:51,65:49,70:44,80:53,81:64,82:52,83:48,84:60,43:48,85:57,87:55,88:59,89:57,90:46,8:58,91:42,92:49.4,93:58,28:56,94:54,95:62,96:60,97:48,98:59,99:57,100:42,101:57,102:55,103:53,104:65,105:62,106:52,107:47,108:58,109:58,110:38,111:60.45,112:62,113:60,114:60,115:59,116:61,117:56,118:55,119:62,120:65,121:54,122:51.5,123:47.34635,124:61,125:59,126:65,127:59,128:58,129:35.15,130:63,131:67,132:66,133:35.7,134:43,135:31,136:60,137:58,138:27.2,139:58.3,140:44.5,141:30,142:65,143:41.2,144:58,145:50.4,146:33,147:58,148:67,149:43.6,150:61,10:65.6,151:59,152:66,153:64,154:56,155:41.7,156:69,157:58,158:59,159:65.6,160:57,161:69,162:62,163:68.453,164:68,165:66,166:54.599,167:58,168:62,169:38.243,170:65,171:65,172:55.444,173:32,174:72,175:48.8,176:50.5,177:61,178:65.4,179:56.2,180:66,181:58,182:52,183:64,184:51,185:52,186:47,187:69,188:59,189:67,190:61.5,191:41.2021,192:59,193:66,194:65,195:66,6:69})[id]||0,x,s,y:y??ground(x,s),viewY:y??ground(x,s),vy:0,yaw:a,pitch:b,grounded:!flying,fly:flying,walking:0,sway:0});
 $('#down').hidden=!player.fly;$('#jump').setAttribute('aria-label',player.fly?'上升':'跳跃');lastZone='';startray.x=999;clearTimeout(tipclock);$('#tips').style.opacity=0;$('#tips').textContent='';nearest=null;$('#use').textContent='';
}
function positionName(p){
 const {x,s,y}=p,[u,v]=Gate.local(x,s),[d,z]=Dorm.local(x,s),[l,k]=Field.local(x,s);
 const [gx,gs]=badminton.local(x,s);
 const [au,av]=bloomFrame.local(x,s);
 if(u< -86.5&&u> -110&&v>82.08&&v<105.3&&y<22)return '回族食堂';
 if(p.fly&&y>=22&&y<42&&u< -86.5&&u> -101.8&&v>=75.6&&v<105.3)return '回族食堂 · 露天餐区';
 if(u< -37&&u>=-93&&v>63.1&&v<75.6&&p.fly)return '一食堂 · 后院';
 if(x>49.82&&x<78.9&&s>=202.79&&s<=205.24&&y>27.85&&y<29.52)return '至学楼 · 二层连桥';
 if(!p.fly){
  const A=x-zhiDX-1,B=s-173.5,hallAngle=Math.atan2(-6.2,26.18),C=Math.cos(hallAngle),S=Math.sin(hallAngle);
  const U=A*C+B*S,V=B*C-A*S;
  if(y>studyY-.15&&y<studyY+18.9){
   const storey='一二三四五'[Math.round((y-studyY)/levelH)]+'楼';
   if((U>=-4.7&&U<.27&&V>=3.57&&V<12.86||U>=-10&&U< -4.7&&V>6.12&&V<10.43&&y<studyY+2))
    return y<studyY+2?'至学楼 · 圆廊入口':'至学楼 · '+storey+'圆弧阳台';
   if(U>=13.39&&U<=21.53&&V>10.12&&V<14.58)return '至学楼 · 西楼梯间';
   if(y>studyY+4*levelH-.04&&y<studyY+4*levelH+.26){
    const east=x-zhiDX;
    if(east>=68.82&&east<95.12&&s>=167.31&&s<182.5||east>=83.1&&east<=95.21&&s>=182.5&&s<210.9&&(east>87||s<198.79))return '至学楼 · 五楼露台'
   }
   if(U>=0&&U<13.09&&V>10.12&&V<12.75)return '至学楼 · '+storey+'卫生间';
   if(U>=.27&&U<26.83&&V>=6.41&&V<10.12)return '至学楼 · '+storey+(U<13.09?'圆廊通道':U<15.45?'西梯口':'外走廊');
  }
  if(x>=38.4&&x<=49.93&&s>194.05&&s<210.68&&y>28.31&&y<29.52)return '至学楼 · 二层东廊';
  if(u>=dishSteps35.x0&&u<diningLink.left&&v>=dishSteps35.a&&v<=dishSteps35.b)return '一食堂 · 后院楼梯';
  if(u< -47.01&&u>=-93&&v>63.1&&v<75.6&&y<rise+2.1)return v>69.9?'一食堂 · 洗碗区':'一食堂 · 后院'
 }
 if(!p.fly&&au> -3.18&&au<3.31&&av> -12.16&&av<7.69)return av< -6.68?'校医院前 · 阅亭':'图书馆旁 · 紫花木廊';
 if(!p.fly&&x>=-56&&x<musicSteps[0]&&s>=109&&s<=132&&patchY(x,s,hallSideTiles)!==undefined)return gs< -7.72?'乒乓球馆 · 外廊':'乒乓球馆 · 侧门平台';
 if(!p.fly&&x>musicSteps[0]-.23&&x<musicSteps[1]+.23&&s>100&&s<130)return '音乐楼旁长阶';
 if(!p.fly&&x> -160&&x< -72&&s>178&&s<243){
  for(const [X,S] of roseSteps)if(Math.hypot(X-x,S-s)<3.5)return Math.hypot(roseSteps[0][0]-x,roseSteps[0][1]-s)<3.66?'长阶中段 · 女生宿舍岔口':'山边石阶 · 转角女宿方向';
  for(const [X,S] of diningPath.slice(4))if(Math.hypot(X-x,S-s)<3.61)return '山边石阶 · 二食堂方向'
 }
 if(!p.fly&&s>196&&s<250&&x>=-65&&x<66&&patchY(x,s,hillTiles)!==undefined)return z< -4.01?'善字石旁 · 路口':d<0?'至学楼后 · 上山路':'男生宿舍 · 上山路';
 if(!p.fly&&d>=0&&d<boysEnd&&z>=4&&z<26.1){
  if(z>=apronEdge)return '男生宿舍';
  if(d>=highFlight.turn&&d<=highFlight.end)return '男生宿舍 · 远梯';
  return d<nearFlight.end?'男生宿舍 · 近梯':'男生宿舍 · 坡道'
 }
 if(!p.fly&&x<-63&&s>157&&s<240){
  const [ru,rv]=westFace.local(x,s);
  if(Math.abs(u-girlsU-girlDoor)<3.41&&v>=142.45&&v<=147.75)return '女生宿舍 · 上层入口';
  if(ru>=-24.6&&ru< -19&&rv>=-5.7&&rv<=2.14)return '女生宿舍 · 转角门廊';
  if(ru>=-32.4&&ru< -26.4&&rv>=7.2&&rv<40)return '女宿楼边 · 二食堂方向';
  if(patchY(x,s,upperFlatTiles)!==undefined)return '女生宿舍 · 上层平台';
  if(ru>=-32.4&&ru<25&&rv>=-9.38&&rv<41)return '女生宿舍 · 转角'
 }
 if(!p.fly&&u> -22.1&&u< -3&&v>=114&&v<118.4)return "黄楼后通道";
 if(!p.fly&&u>=westLower[0]&&u<30.46&&v>118.439&&v<125.864&&u<gymEdge(v))return '黄楼后宽阶';
 if(!p.fly&&Math.abs(u-girlsU-bathU)<5.4&&v>girlsV-12.5&&v<girlsV-5)return '二层平台 · 澡堂';
 if(!p.fly&&Math.abs(u-girlsU-girlDoor)<3.35&&v>=girlsV+5.31&&v<girlsV+12.37)return '女生宿舍 · 上层入口';
 if(!p.fly&&u>=girlsWest&&u<girlsU+16&&v>=118.4&&v<143.35)return '二层平台 · 澡堂一侧';
 if(!p.fly&&u<girlsWest&&u> -94.5&&v>124.2&&v<130.1)return '女生宿舍 · 长阶岔口';
 if(!p.fly&&u>=-4.37&&u<18.8&&v>=westLower[5]&&v<westUpper[4][0])return '二层平台 · 乒乓球馆入口';
 if(!p.fly&&Math.abs(gs)<7.82&&gx>=-26.9&&gx<13.6)return gx< -13.53?'乒乓球馆正门':'乒乓球馆';
 if(!p.fly&&x< -22.66&&x>=-28.821&&s>=77.103&&s<=80.232)return '紫花廊旁 · 图书馆石阶';
 if(!p.fly&&x>=-23&&x< -14.65&&s>60&&s<96)return '下操场西口 · 紫花木廊';
 if(!p.fly&&u>=-4.37&&u<6.4&&v>=145.45&&v<=158)return '西侧长阶 · 上平台';
 if(!p.fly&&u>=-5.94&&u<7.64&&v>105&&v<146)return v<112?'黄楼穿楼口':v<118.439?'黄楼后通道':v<125.864?'西侧长阶 · 下段':'西侧长阶 · 上段';
 if(p.fly&&y>64)return '校园上空';
 if(l>87&&l<116&&Math.abs(k)<66)return '后山球场 · 东侧弯道';
 const zx=x-zhiDX;
 if(s>184&&s<191&&zx>62+zhiExtension&&zx<80+zhiExtension)return '至学楼东门';
 if(s>184&&s<191&&zx>=80+zhiExtension&&x<=74)return '至学楼东侧通道';
 if(s>184&&s<191&&x>74&&x<98)return '至学楼东门 · 山腰路口';
 if(s>183&&s<200&&zx<8&&zx>-9)return '至学楼 · 中庭西口';
 if(x>28&&x<74&&s>=130&&s<184&&bendDistance(x,s)<4.36)return '至学楼东侧弯道';
 if(x>=84&&x<99&&s>=157&&s<184)return '东侧长阶旁';
 const [a,b]=teachers.local(x,s);
 if(x>-81&&x<-22&&s>40&&s<88&&patchY(x,s,clinicTiles)!==undefined){
  if(y>plazaY+.04&&y<clinicHigh-.04)return '校医院后坡';
  if(y>=clinicHigh-.04)return '图书馆平台';
  if(b>6.1||a>15.1)return '校医院后坡 · 操场西口'
 }
 if(a>=-14.5&&a<=15.1&&b>=-12.09&&b<6.1)return a< -4&&y<plazaY+3?'教师宿舍 · 校医院':'教师宿舍';
 if(u>=diningLink.left&&u<=diningLink.right&&v>=diningLink.start&&v<82)return '一食堂通往二食堂的楼梯';
 if(u< -49&&u>=-88&&v>79&&v<112.3||!p.fly&&u< -51.5&&u>=-87&&v>=75.6&&v<=79&&y>14.9)return '二食堂';
 if(u< -4&&u>=girlsWest&&v>121&&v<=140.95)return '黄楼后 · 二层平台';
 if(u< -37&&v>=112.3&&v<151)return '二食堂 · 上山路';
 if(x< -16&&s<134&&s>106&&v>112.39)return v<117?'黄楼后通道':'乒乓球馆';
 if(s>76&&s<106&&x< -24&&x>-56)return '图书馆';
 if(u< -56&&u>=-211&&v<(u< -116?29:0)&&v>-52)return u< -173&&v<westInside(u)?'聂耳东路 · 坡底路口':u< -96&&v>=westInside(u)?'聂耳东路 · 沿墙辅路':'聂耳东路 · 下坡段';
 if(!p.fly&&x>0&&Math.abs(s-eastAxis(x))<8.25)return x>234?'聂耳东路 · 东段':x>91?'聂耳东路 · 篮球场外':'聂耳东路 · 下操场外';
 if(onGateApron(u,v))return '聂耳东路 · 校外停车场';
 if(u>=-111&&u<=72&&v>=-37&&v<=114){
  if(v<Math.max(1,schoolEdge(u)))return '聂耳东路 · 校门';
  if(u< -4.7&&u> -16.32&&v>=8.8&&v<=18.57)return '校门内 · 阶梯旁车位';
  if(v<40&&u>=14&&Math.abs(v-drive(u).s)<5.3)return '校墙内侧 · 弯坡';
  if(y<rise+3.4&&v>66&&v<72&&Math.abs(u)<20)return '石拱门 · 林荫小路';
  if(u>=46&&u<66&&v>=56&&v<68)return '医务室旁车棚';
  if(u>=-47.1&&u< -13&&v>44.6&&v<66.6){
   if(u< -38.9&&y>rise+3.61)return '食堂一 · 二层平台';
   if(u< -38.9&&y>rise+.12)return '食堂一 · 外楼梯';
   return '食堂一门前'
  }
  if(u< -31&&v>39&&v<67)return '食堂一';
  if(v>39&&v<59.4&&u>39)return '主楼前广场';
  if(v>50&&v<64&&Math.abs(u)<13)return '浮雕 · 双向石阶';
  if(v>82&&Math.abs(u)<15)return '主楼';
  if(v>85&&u>33)return '主楼东侧';
  if((v>21&&v<39||v>64&&v<82)&&Math.abs(u)<6.3)return '校园石阶';
  return v<21?'校门内':v<64?'林荫道':'主楼前'
 }
 if(Math.abs(l)<=90&&k>=-48&&k<=64)return k>=56?'护坡上方':k>40?'看台 · 菱形护坡':l< -79?'足球场西入口':'后山足球场';
 if(d>=0&&d<boysEnd&&z>=4&&z<=26.1)return '男生宿舍';
 if(d>=-2&&d<65&&Math.abs(z)<6.5)return '男生宿舍 · 上山路';
 if(x>74&&x<84&&s>=110.24&&s<122)return '体育馆长阶 · 下段';
 if(x>74&&x<84&&s>=128.41&&s<157)return '体育馆长阶 · 上段';
 if(x>74&&x<88.28&&s>=122&&s<128.41)return '体育馆长阶 · 蓝色半场入口';
 if(x>74&&x<84.6&&s>=85&&s<=226)return s<97?'下操场 · 右侧阶梯':s<=155?'通往教学区的长阶':'至学楼侧长阶 · 通往足球场';
 if(s>225&&s<247&&x<145)return x>119?'百花大道 · 足球场入口':x<70?'百花大道':x<85?'百花大道 · 岔口':'百花大道 · 上山路';
 if(x>114&&s>240)return '后山 · 护坡上方道路';
 if(s>146&&x>84)return '足球场下方 · 盘山路';
 if(x>=84&&s>=86&&s<=146)return s>=122?'蓝色半场':'篮球场';
 if(x>=-16&&s>=34&&s<=86)return x<84?'下操场':'红色球场';
 if(s>=153&&s<211&&zx< -6)return '风情庭院';
 if(s>=211&&s<222&&zx>=-16&&zx<70+zhiExtension)return '至学楼后路';
 if(s>=133&&s<155&&zx< -6)return '西侧长阶';
 if(s>198.88&&s<210.88&&zx>43&&zx<63&&y<studyY+levelH*2-.1)return (y>studyY+levelH-.2?'二楼':'一楼')+(s>202.69?'教室':'走廊');
 if(s>169&&s<211&&zx>-6&&zx<74+zhiExtension)return '至学楼内院';
 if(s>=130&&s<211&&zx>=-16&&zx<=74+zhiExtension)return s<158.84?'教学楼前广场':s<164&&Math.abs(x-zhiEntryX)<8?'至学楼台阶':'至学楼';
 if(s>=130&&s<211&&zx>74+zhiExtension&&x<=74)return s<157?'体育馆旁公路':'至学楼东侧';
 if(x>=39.95&&x<=45.4&&Math.abs(s-sportDoorS)<3.6)return '体育馆西门';
 if(s>=103&&s<130&&x>sportBoundary(s)&&x<45.34)return '体育馆门前通道';
 if(x>=29.54&&x<45.34&&s>=97)return '两楼间坡道';
 if(x>=45.34&&s>92&&s<130)return s<105?'艺体楼':'体育馆';
 if(x<29&&x>=-16&&s>=86)return '音乐楼';
 if(x< -16&&s>=90)return '乒乓球馆';
 if(s<33)return '聂耳东路';
 return '校园步道'
}
const flatRoad=arr=>arr.map(([x,s])=>[x,s]);
const upCampus=[...flatRoad(linkStreet.slice(hillStart-2)),...flatRoad(dormStreet.slice(1)),...flatRoad(flowerLower.slice(1))];
const crest=[...flatRoad(flowerTop.slice(1)),Field.at(-64,0),Field.at(-57,-7),Field.at(-43,-7)];
const fieldWalk=[[49.8,55],[79,75],[79,151],[79,190],[79,234],...crest];
const gateWalk=[...[ [.93,-12],[.38,4],[0,20],[0,41],[13.28,48.3],[13.28,61],[0,61],[0,84],[0,114] ].map(a=>Gate.at(...a)),
 Gate.at(.38,119),Gate.at(.72,127.3),Gate.at(.72,146.82),[-56,157.25],...flatRoad(linkStreet),...flatRoad(dormStreet.slice(1)),...flatRoad(flowerLower.slice(1)),...crest];
const ridgeWalk=[...flatRoad(flowerTop.filter(v=>v[0]<119)),...flatRoad(highStreet).slice(0,-3)];
// 东门与山腰路口保持在同一条横向通道上。
const classroomCrossing=[[zhiEntryX,eastLanding],[68.42+zhiDX+zhiExtension,eastLanding],[68,eastLanding]];
const valleyWalk=[...classroomCrossing,...flatRoad(lowStreet),...flatRoad(rimStreet.slice(1)),...flatRoad(highStreet.slice(0,-1)).reverse()];
const studyWalk=[[zhiEntryX,151.55],[zhiEntryX,eastLanding],[5+zhiDX,eastLanding],[-2.51+zhiDX,190.67],[-5.04+zhiDX,196.06],[-59.96,197.46],...flatRoad(linkStreet.slice(hillStart-1)),Dorm.at(18,0)];
// 进中庭从弯道内侧切入东门步道。去山腰路才从平台上穿过长阶。
const artsWalk=[[32.7,101.96],[32.7,103],...flatRoad(artsSpur.filter(p=>p[1]<=178.45)),
 [59.82,180.85],[59.78,182.53],[58.32,184.89],[55.14,186.84],[51.6,eastLanding],
 ...classroomCrossing.slice(0,2).reverse()];
const bendWalk=flatRoad(artsSpur.concat(lowStreet.slice(1,4)));
const gateDrive=[...[ [1.1,-12],[1.1,9],[14,13.3],...Array.from({length:29},(_,i)=>[16+i*2,drive(16+i*2).s]) ].map(a=>Gate.at(...a)),
 ...Array.from({length:22},(_,i)=>{let t=(i+1)/22,[x,s]=Gate.at(72,drive(72).s);return [mix(x,-16,t),mix(s,39,t)-5*Math.sin(t*PI)]}),[18,44],[49.8,55]];
const westWalk=[...gateDrive.slice(0,-7),...flatRoad(westLane),Gate.at(11.742,115.29),Gate.at(11.74,128.2),Gate.at(1.26,129.3),Gate.at(1.26,146.73),[-49.4,152.6],[-34.5,152.6],[zhiEntryX,151.55],[zhiEntryX,172.14]];
const hallSideWalk=[[-15.846,110.6],[-15.846,120.18],[-16.15,121.13],[-18.9,121.13],[-20.245,121.57],badminton.at(15.2,-.12),badminton.at(13.2,0),badminton.at(9.81,0)];
const bridgeWalk=[girls.at(girlDoor,6.7),westFace.at(-29.38,5),...roseEdge.filter(([u,v])=>v>5&&v<=35.6).map(([u,v])=>westFace.at(u,v)),...flatRoad(roseSteps).reverse().slice(1),...flatRoad(diningPath).reverse().slice(1)];
const hallWalk=[Gate.at(.58,153.19),Gate.at(.73,145.45),Gate.at(1.26,130.12),Gate.at(14.68,130),badminton.at(-18.3,1.6),badminton.at(-16.48,.32),badminton.at(-9.93,0)];
// 从音乐楼西侧长阶上去，直穿广场，接入至学楼门厅。
const musicWalk=[95.84,109.63,130.62,145.33,151.55,172.14].map(s=>[zhiEntryX,s]);
const yellowWalk=[Gate.at(.08,107.49),Gate.at(.44,116.33),Gate.at(.82,125.98),Gate.at(.82,136.77),Gate.at(.82,146.54),Gate.at(.82,153.28)];
const libraryWalk=[[3.76,65.7],[-8.66,70.46],[-14.36,73.41],[-18.72,76.56],[-19.99,78.22],[-21.645,78.66],[-23.87,78.66],[-29.52,78.66],[-31.221,79.311],reading.at(5.01,-11.716),reading.at(.23,-11.674),reading.at(.23,-9.09)];
const arborWalk=[...libraryWalk.slice(0,8),[-29.69,78.494],bloomFrame.at(-.61,7.26),bloomFrame.at(.06,5.91),bloomFrame.at(.10,1.054),bloomFrame.at(.29,-5.76),bloomFrame.at(.46,-7.211),bloomFrame.at(.46,-8.33),bloomFrame.at(.46,-9.38)];
const clinicWalk=[[-19.4,54.02],clinicAxis.at(16,6.2),clinicAxis.at(10.1,6.31),clinicAxis.at(6,6.51),
 ...clinicWalkLine.filter((_,i)=>i%3===0),clinicAxis.at(-32.54,17.9),clinicAxis.at(-32.12,19.63),
 clinicAxis.at(-30.05,23.52),[-62.4,80.73],[-57.05,80.77],[-46.66,81.3],reading.at(.23,-11.674)];
const hillStreetWalk=Array.from({length:34},(_,i)=>{const x=3-i*3;return Gate.at(x,roadAxis(x)+2.84*roadStretch(x))});
const acrossWalk=[girls.at(bathU,-7.39),Gate.at(-51.55,129.52),Gate.at(-34,129.42),Gate.at(-12.7,134.19),Gate.at(1.28,133.84),Gate.at(15.165,132.39),badminton.at(-18.3,1.6),badminton.at(-16.51,.27),badminton.at(-9.91,.06)];
const pinkWalk=[...flatRoad(diningPath),...flatRoad(roseSteps).slice(1),...flatRoad(roseWalk).reverse()];
const toCanteen=[girls.at(2.91,-6.98),...flatRoad(dormFront.slice(0,3)).reverse(),...flatRoad(dormSpur).reverse(),...flatRoad(diningPath).reverse()];
const bathWalk=[...flatRoad(bathLane),...flatRoad(linkStreet.slice(1)),Dorm.at(12,0)];
const alongDorm=p=>p.map(([u,v])=>Dorm.at(u,v));
const boysWalk=alongDorm([[-.22,.84],[1.58,4.31],[2.76,7.95],[nearFlight.start,7.95],[nearFlight.top,7.95],[15.55,7.95],[15.95,11.48],[16,13.1]]);
const farWalk=alongDorm([[28,.75],[34.8,2.74],[36.64,4.71],[36.94,6.05],[highFlight.start,6.05],[highFlight.top,6.05],[44.92,6.05],[44.92,11.73],[38,11.8],[18.36,11.8],[16,12.27],[16,13.1]]);
const rockWalk=[[-38.8,199.27],[-42.85,199.82],[-45.62,202.46],[-46.33,206.89],Dorm.at(-2,-3.58),Dorm.at(-1.2,-1.58),Dorm.at(1.87,-.29),Dorm.at(7.7,0),Dorm.at(19,0),Dorm.at(40,0)];
const diningLinkWalk=[[-36.1,55.72],[-40.216,56.74],[-40.216,61.986],[-45.985,61.986],[-45.83,64.11],[-45.80,75.84],[-45.80,85.76],[-66.9,86.03],[-66.9,88.21]].map(p=>Gate.at(...p));
// 横向走进蓝场、从两栋宿舍间走到长阶，均使用实际地面和碰撞体。
const courtFlightsWalk=[[79,105.61],[79,109.67],[79,122],[79,128.41],[79,154],[79,158.25]];
const blueWalk=[[79,98.54],[79,109.6],[79,122.38],[79.13,123.81],[79.69,124.85],[80.62,125.36],[82.11,125.51],[88.59,125.54],[92.03,126.24],[94.34,127.58],[97.27,130.66]];
const upperDormWalk=[...[-38.1,-24.12,-16.45,-8.71,1.69,5].map(v=>westFace.at(-29.38,v)),...bridgeWalk.slice(2)];
let guided=null;
function fieldTour(reverse,route=fieldWalk){
 const path=reverse?route.slice().reverse():route;
 teleport(19);autoRun=false;
 const [[x,s],[X,S]]=path;
 const y=ground(x,s);
 Object.assign(player,{x,s,y,viewY:y,yaw:Math.atan2(X-x,S-s),pitch:route===boysWalk?(reverse?-.086:.058):route===upCampus?(reverse?-.136:.06):route===pinkWalk?(reverse?-.023:.057):route===toCanteen&&!reverse?-.095:route===hallWalk&&!reverse?-.215:reverse?-.085:.135});
 const start=route===courtFlightsWalk?'体育馆旁阶下':route===blueWalk?'体育馆东侧':route===upperDormWalk?'女宿上层平台':route===bridgeWalk?'女生宿舍':route===hallSideWalk?'音乐楼旁长阶':route===farWalk?'半坡路口':route===rockWalk?'至学楼西端':route===boysWalk?'男宿路口':route===upCampus?'转角女宿岔口':route===acrossWalk?'澡堂':route===clinicWalk?'操场西口':route===bendWalk?'广场东侧':route===arborWalk?'下操场西口':route===hillStreetWalk?'校门口':route===diningLinkWalk?'一食堂':route===pinkWalk?'二食堂':route===libraryWalk?'下操场西口':route===acrossWalk?'澡堂':route===toCanteen?'澡堂侧平台':route===musicWalk?'音乐楼西侧':route===yellowWalk?'黄楼穿楼口':route===hallWalk?'长阶上平台':route===bathWalk?'二食堂后门':route===ridgeWalk?'百花大道岔口':route===valleyWalk?'至学楼中庭':route===studyWalk?'楼前广场':route===artsWalk?'两楼间坡道':route===fieldWalk?'下操场':'学校正门';
 const end=route===courtFlightsWalk?'教学区路口':route===blueWalk?'蓝色半场':route===upperDormWalk?'二食堂':route===bridgeWalk?'二食堂':route===hallSideWalk?'乒乓球馆':route===rockWalk?'男宿上坡路':route===farWalk||route===boysWalk?'男生宿舍':route===upCampus?'百花大道岔口':route===acrossWalk?'乒乓球馆':route===clinicWalk?'图书馆平台':route===bendWalk?'山腰路':route===arborWalk?'阅亭':route===hillStreetWalk?'下坡路':route===diningLinkWalk?'二食堂':route===pinkWalk?'至学楼岔口':route===libraryWalk?'图书馆':route===acrossWalk?'乒乓球馆':route===toCanteen?'二食堂':route===musicWalk?'至学楼':route===yellowWalk?'长阶上平台':route===hallWalk?'乒乓球馆':route===westWalk?'至学楼':route===bathWalk?'宿舍上山路':route===ridgeWalk?'护坡上方':route===valleyWalk?'百花大道岔口':route===studyWalk?'宿舍上山路':route===artsWalk?'至学楼中庭':route===gateDrive?'下操场':'后山足球场';
 guided={path,i:1,reverse,stairs:route===courtFlightsWalk,bend:route===upperDormWalk||route===blueWalk||route===bridgeWalk||route===pinkWalk||route===upCampus||route===toCanteen||route===clinicWalk,arrive:reverse?start:end};
 tip('自动漫游中　Shift 加速　·　按 WASD 接管',3500);
}
function followStairs(p,dt,pace){
 const {i,path,reverse}=guided,[X,S]=path[i];
 let dx=X-p.x,ds=S-p.s,d=Math.hypot(dx,ds);
 const a=Math.atan2(dx,ds);
 const next=path[i+1];
 const b=next?Math.atan2(next[0]-X,next[1]-S):a;
 const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
 const turn=wrap(b-a),u=sat(1-d/4.35);
 const target=a+turn*u*u*(1.65-1.1*u);
 const peek=Math.min(4.75,d);
 let grade=Math.atan2(ground(p.x+Math.sin(a)*peek,p.s+Math.cos(a)*peek)-p.y,Math.max(peek,1.45));
 p.yaw+=wrap(target-p.yaw)*(1-Math.exp(-dt*5.9));
 if(guided.bend){
  const ahead=path[Math.min(i+3,path.length-1)],dist=Math.hypot(ahead[0]-p.x,ahead[1]-p.s);
  grade=Math.atan2(ground(...ahead)-p.y,Math.max(dist,1.7))
 }
 p.pitch+=((guided.stairs?(reverse?-.294:-.113):reverse?-.08:.037)+sat(.66*grade,-.248,.236)-p.pitch)*(1-Math.exp(-dt*3.3));
 const travel=Math.min(d,dt*(pace?5.7:2.27)*(1-u*Math.min(.55,.37*Math.abs(turn))));
 let n=Math.max(1,Math.ceil(travel/.087));
 let x=p.x,s=p.s;
 for(let k=1;k<=n;k++){
  let f=(travel/(d||1))*k/n;
  if(!walkTo(x+dx*f,s+ds*f)){guided=null;tip('已切换到自由行走');return}
 }
 if(travel>=d-.00001){
  guided.i++;
  if(!next){tip("已抵达"+guided.arrive);guided=null}
 }
}
function step(dt){
 if(Table62.active())return;
 if(typeof Kart58!=='undefined'&&Kart58.driving()){Kart58.step(dt);return}
 let p=player;
 let side=(+!!keys.KeyD-!!keys.KeyA)+stick.x,fwd=(+!!keys.KeyW-!!keys.KeyS)-stick.y;
 if(keys.ArrowLeft)p.yaw-=dt*1.67;if(keys.ArrowRight)p.yaw+=dt*1.67;
 p.pitch=sat(p.pitch+((+!!keys.ArrowUp)-!!keys.ArrowDown)*dt*1.32,p.fly?-1.5706:-1.47,1.47);
 let run=keys.ShiftLeft||keys.ShiftRight||autoRun;
 let speed=(p.fly?run?27:12:run?5.44:2.02)*dt/Math.max(1,Math.hypot(side,fwd));
 let dx=speed*(Math.cos(p.yaw)*side+Math.sin(p.yaw)*fwd),dz=speed*(Math.cos(p.yaw)*fwd-Math.sin(p.yaw)*side);
 let x=p.x,s=p.s,k=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.11));
 if(guided&&(side||fwd||keys.ArrowLeft||keys.ArrowRight||keys.ArrowUp||keys.ArrowDown||p.fly))guided=null;
 if(guided){followStairs(p,dt,run);k=0}
 if(p.fly){
 let ny=sat(p.y+dt*10*(!!keys.Space-!!keys.KeyC),ground(x,s,p.y)+.08,360);
 if(clearAt(x,ny,s))p.y=ny
 }
 // Integrate height before horizontal collision. Short time steps keep
 // the same trajectory across 15–144 Hz, even over a sharp stair edge.
 if(!p.fly&&k>0&&!p.grounded)k=Math.max(k,Math.ceil(dt*72));
 for(let i=0;i<k;i++){
  const slice=dt/k;
  if(!p.fly&&slice>0){
   if(p.queued>0&&p.grounded)beginJump56(p);
   if(p.launch)takeoff56(p,dx,dz,dt);
   if(!p.grounded){
    air56(p,slice);
    if(p.vy<=0){
     const y=floorAt(p.x,p.s,p.y)[0];
     if(p.y<=y+.00001)land56(p,y);
    }
   }
   p.queued=Math.max(0,p.queued-slice);
  }
  if(dx)walkTo(p.x+dx/k,p.s);
  if(dz)walkTo(p.x,p.s+dz/k)
 }
 let move=Math.hypot(p.x-x,p.s-s);Reunion.motion(dx,dz,move,run,dt);
 if(!p.fly){
 if(move>.001&&p.grounded){
 p.walking+=move*5.98;
 }
 }else p.y=Math.max(ground(p.x,p.s,p.y)+.08,p.y);
 // 碰撞仍逐阶计算，相机跟随落脚点，慢走时平滑约两级踏步。
 p.viewY=mix(p.viewY,p.y,1-Math.exp(-dt*(p.grounded?(run?13:9.7):24)));
 p.sway=mix(p.sway||0,p.grounded&&move>.001?1:0,1-Math.exp(-dt*8.1));
 cam.position.set(p.x,p.viewY+1.7+p.sway*(.012*Math.sin(p.walking)+.002*Math.sin(p.walking*.5)),-p.s);
 cam.rotation.set(p.pitch,-p.yaw,0,'YXZ');
 let loc=(p.fly?'飞行中 · ':'')+positionName(p);
 if(lastZone!==loc){
 lastZone=loc;$('#where').textContent=loc;$('#where').style.opacity=1;clearTimeout(step.timeout);step.timeout=setTimeout(()=>{$('#where').style.opacity=0},3400)
 }
 let best=10,obj=null;
 if(!p.fly)for(let o of interact){
 let d=Math.hypot(o.x-p.x,o.s-p.s,o.y-p.y-1.55);
 if(d<o.r&&d<best){obj=o;best=d}
 }
 if(obj!==nearest){nearest=obj;$('#use').textContent=obj?(touch?'':'E　')+obj.label:''}
}
let tipclock;
function tip(txt,duration=3500){let a=$('#tips');a.textContent=txt;a.style.opacity=1;clearTimeout(tipclock);tipclock=setTimeout(()=>{a.style.opacity=0},duration)}
function use(){if(nearest&&mode==='play')nearest.fn()}
function resetControls(){
 player.queued=0;player.grace=0;
 guided=null;
 for(let k in keys)keys[k]=false;
 lookID=stickID=null;stick.x=stick.y=0;$('#stick i').style.transform='';autoRun=false;$('#run').classList.remove('active')
}
function aim(dx,dy){if(Table62.active())return;if(Kart58.look(dx,dy))return;if(Reunion.looking(dx,dy))return;if(dx||dy)guided=null;player.yaw+=dx*.0032;player.pitch=sat(player.pitch-dy*.0031,player.fly?-1.5706:-1.47,1.47)}
function controls(){
 document.addEventListener('keydown',e=>{
 if(Table62.key(e)||Kart58.key(e)||Reunion.key(e))return;
 if(e.code==='Escape'){
 if(mode==='play')openPanel('pause');else if(mode==='panel')closePanel(false);return
 }
 if(e.code==='KeyB'&&!e.repeat&&mode==='panel'&&activePanel==='sound'){closePanel();return}
 if(mode==='panel'&&e.code==='KeyM'&&activePanel==='map'){closePanel(true);return}
 if(mode!=='play')return;
 e.preventDefault();keys[e.code]=true;if(e.repeat)return;
 if(e.code==='Space')jump();
 if(e.code==='KeyF')fly();
 if(e.code==='KeyM')openPanel('map');
 if(e.code==='KeyB')openPanel('sound');
 if(e.code==='KeyL'&&player.fly){
  player.names=!player.names;
  if(player.names&&(player.y<65||player.pitch>-.46))tip('升高并向下看，即可查看楼名',2400)
 }
 if(e.code==='KeyE')use()
 });
 document.addEventListener('keyup',e=>{keys[e.code]=false});
 document.addEventListener('pointerlockchange',()=>{
 let old=cameraGrab;cameraGrab=document.pointerLockElement===screen3;
 if(!cameraGrab&&old&&mode==='play'&&!Table62.active()){if(Reunion.photo())Reunion.togglePhoto();else openPanel('pause')}
 });
 document.addEventListener('mousemove',e=>{if(mode==='play'&&cameraGrab)aim(e.movementX,e.movementY)});
 screen3.onpointerdown=e=>{if(mode!=='play'||cameraGrab||Table62.active())return;lookID=e.pointerId;lastX=e.clientX;lastY=e.clientY;screen3.setPointerCapture(e.pointerId)};
 screen3.onpointermove=e=>{if(mode==='play'&&e.pointerId===lookID&&!cameraGrab){let k=e.pointerType==='touch'?1.59:1;aim((e.clientX-lastX)*k,(e.clientY-lastY)*k);lastX=e.clientX;lastY=e.clientY}};
 let joy=$('#stick');
 function joystick(e){let b=joy.getBoundingClientRect(),r=b.width*.38;let x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2;let l=Math.max(r,Math.hypot(x,y));
 stick.x=x/l;stick.y=y/l;$('#stick i').style.transform='translate('+stick.x*r+'px,'+stick.y*r+'px)'}
 joy.onpointerdown=e=>{e.preventDefault();stickID=e.pointerId;joy.setPointerCapture(stickID);joystick(e)};
 joy.onpointermove=e=>{if(e.pointerId===stickID)joystick(e)};
 const up=e=>{if(e.pointerId===lookID)lookID=null;if(e.pointerId===stickID){stickID=null;stick.x=stick.y=0;$('#stick i').style.transform=''}};
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 $('#run').onclick=()=>{autoRun=!autoRun;$('#run').classList.toggle('active',autoRun)};
 for(let [sel,key] of [['#jump','Space'],['#down','KeyC']]){
 let a=$(sel);a.onpointerdown=e=>{e.preventDefault();a.setPointerCapture(e.pointerId);keys[key]=true;if(key==='Space')jump()};
 a.onpointerup=a.onlostpointercapture=a.onpointercancel=()=>keys[key]=false
 }
 $('#use').onclick=use;
 addEventListener('blur',resetControls);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')openPanel('pause');Sound.volume()})
}
function grab(){
 if(touch||!screen3.requestPointerLock)return;
 try{let p=screen3.requestPointerLock();p?.catch(()=>tip(player.names?'按住画面拖动视角　·　L 楼名　·　M 地图':'按住画面拖动视角 · M 地图 · Esc 暂停'))}catch{}
}


// 楼名跟随屋顶在屏幕上的位置。进入近景时收起，保持步行和教学楼内的视野。
const campusAnchors=[
 zhiPin('至学楼',34,173,44),['音乐楼',10.47,110,35],['艺体楼',54,97,35],
 ['乒乓球馆',...badminton.at(0,0),31.25],['图书馆',...reading.at(0,0),28],
 ['体育馆',57.01,117.07,31],['黄色主楼',...Gate.at(-7.5,105),38],
 ['澡堂 · 女生宿舍',...girls.at(0,0),hallY+24.55],['教师宿舍 · 校医院',...teachers.at(-2,0),22],
 ['一食堂',...Gate.at(-70,55.6),20],['二食堂',...secondDining.at(0,0),28],
 ['下操场',32,57,plazaY],['校门',...Gate.at(0,0),6.8],
 ['风情庭院',-70,171,24],['校外停车场',...Gate.at(-17,-38),1.58],['篮球场',123,116,16],['男生宿舍',...Boys.at(26,14),52],['后山足球场',...Field.at(0,0),pitchY]
];
function paintCampusNames(g,w,h){
 const areas=[],sz=sat(Math.round(Math.min(w/88,h/49)),12,20),hh=sz+11;
 g.save();g.textBaseline='middle';g.textAlign='center';
 g.font='600 '+sz+'px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
 cam.updateMatrixWorld();
 for(const [title,x,s,y] of campusAnchors){
  const p=new T.Vector3(x,y,-s).project(cam);
  const X=Math.round((1+p.x)*w/2),Y=Math.round((1-p.y)*h/2);
  const ww=Math.ceil(g.measureText(title).width)+sz+14;
  if(Math.abs(p.z)>1||X-ww/2<6||X+ww/2>w-6||Y<hh/2+7||Y>h-hh/2-7)continue;
  if(areas.some(([u,v,d])=>Math.abs(Y-v)<hh+4&&Math.abs(X-u)<(ww+d)/2+5))continue;
  areas.push([X,Y,ww]);
  g.beginPath();g.roundRect(X-ww/2,Y-hh/2,ww,hh,hh/2);
  g.fillStyle='rgba(16,39,36,.87)';g.fill();
  g.lineWidth=1;g.strokeStyle='rgba(252,247,224,.62)';g.stroke();
  g.fillStyle='#ffcf83';g.beginPath();g.arc(X-ww/2+sz*.71,Y,sz*.19,0,TAU);g.fill();
  g.fillStyle='#fffdf4';g.fillText(title,X+sz*.34,Y+.5)
 }
 g.restore();return areas.length
}
let anchorStamp='';
function updateCampusNames(){
 const layer=$('#campusNames');
 const active=mode==='play'&&player.fly&&player.names&&player.y>=65&&player.pitch<=-.46;
 if(!active){if(!layer.hidden)layer.hidden=true;return}
 const w=innerWidth,h=innerHeight,d=Math.min(2,devicePixelRatio||1);
 const hash=[w,h,d,player.x,player.viewY,player.s,player.yaw,player.pitch,cam.fov].join('/');
 if(!layer.hidden&&hash===anchorStamp)return;
 layer.hidden=false;anchorStamp=hash;
 const W=Math.round(w*d),H=Math.round(h*d);
 if(layer.width!==W||layer.height!==H){layer.width=W;layer.height=H}
 const g=layer.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
 paintCampusNames(g,w,h)
}

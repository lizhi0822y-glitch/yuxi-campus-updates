// Identical analytic trajectory in the room, each viewer and the local practice partner.
// The field is in metres: u along the table, x across it and h above its playing surface.
const TTCore62=(()=>{
 const radius=.034, reach=1.44, gravity=5.85; // relaxed play, about 0.77x natural speed
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
 const mm=n=>Math.round(n*1000)/1000;
 function create(id){
  return {id,seats:[null,null],pads:[[0,.26],[0,.26]],shot:null}
 }
 function serve(t,from,start){
  t.strokes=0;
  const [x,h]=t.pads[from];
  // A short centre serve is always reachable at the neutral mouse position.
  return {from,start,duration:1150,bounce:760,sx:mm(clamp(x,-.72,.72)),sh:mm(h),
    tx:mm(.055*Math.sin(start*.003)),th:.258,serve:true}
 }
 // Pick a lane only when the bat hits. For a room this runs on the host;
 // every client draws the same immutable flight and never re-rolls its aim.
 function lane(t,s,bot){
  const prev=s.sx, contact=s.tx, early=t.strokes<=2;
  const edge=early ? .30 : bot ? .444 : .392;
  const far=bot ? .55 : .50;
  const min=early ? .208 : bot ? .187 : .158;
  const short=!early&&Math.random()<(bot ? .22 : .245);
  // The first two returns ease into the rally. After that mix changes of
  // side, shorter adjustments and a few down-the-line shots on the same side.
  let choice=0,best=-Infinity;
  for(let i=0;i<9;i++){
   const x=(2*Math.random()-1)*edge;
   const move=Math.abs(x-prev), travel=Math.abs(x-contact);
   const score=Math.min(0,move-(short ? .075 : min)) - Math.max(0,move-(short ? .24 : far))
     +.77*Math.min(0,travel-(short ? .055 : .165)) +.32*Math.min(0,Math.abs(x)-.07);
   if(score>best){best=score;choice=x}
   if(score===0)break;
  }
  return clamp(choice,prev-far,prev+far)
 }
 function returnShot(t,s,pad,at){
  const dx=s.tx-pad[0],dh=s.th-pad[1],from=1-s.from;
  const bot=t.bot===from;
  t.strokes++;
  // Centred blocks get gentle variation. Hit off centre on purpose and
  // the horizontal contact offset takes priority (including mirrored seats).
  const natural=lane(t,s,bot);
  const blend=bot?0:clamp((Math.abs(dx)-.019)/.071,0,1);
  const steer=blend*blend*(3-2*blend);
  const aim=clamp(dx*3.35,-.535,.535);
  const tx=natural*(1-steer)+aim*steer;
  const th=clamp(.269+.030*Math.cos(at*.0041)+.23*dh,.20,.35);
  return {from,start:at,duration:1150,bounce:760,sx:s.tx,sh:s.th,tx:mm(tx),th:mm(th)}
 }
 function advance(t,now){
  if(t.seats[0]==null||t.seats[1]==null){t.shot=null;return t}
  const s=t.shot;
  if(!s){t.shot=serve(t,1,now+750);return t}
  const at=s.start+s.duration;
  if(now<at)return t;
  const pad=t.pads[1-s.from];
  const onFace=Math.hypot(s.tx-pad[0],s.th-pad[1])<=.198;
  // Allow one late input packet. Never simulate a queue of exchanges after a suspended tab.
  if(now-at>500)t.shot=serve(t,s.from,now+650);
  else if(onFace)t.shot=returnShot(t,s,pad,at);
  else if(now-at>=90)t.shot=serve(t,s.from,at+870);
  return t
 }
 function ball(t,now){
  const s=t?.shot;
  if(!s||now<s.start)return null;
  const ms=clamp(now-s.start,0,s.duration),k=ms/s.duration;
  const first=ms<s.bounce;
  const dt=first?ms:ms-s.bounce,span=first?s.bounce:s.duration-s.bounce;
  const a=first?s.sh:radius,b=first?radius:s.th;
  // Each arc hits its endpoints exactly, with an upward impulse on the rubberised deck.
  const h=a+(b-a)*(dt/span)+.5*gravity*(dt/1000)*((span-dt)/1000);
  return {u:(s.from?1:-1)*reach*(1-2*k),x:s.sx+(s.tx-s.sx)*k,h}
 }
 return {create,advance,ball}
})();

// Six existing tables. The match view, controls and paddle models exist only while needed.
const Table62=(()=>{
'use strict';
const centers=Array.from({length:6},(_,i)=>[[-7.62,.26,8.14][i%3],i<3?-3.44:3.44]);
const deck=hallY+.051,top=deck+.760,half=1.44;
const pool=new Map(),held=new Map(),figures=new Map(),reserved=new Set();
let game=null,available=[],tables=[],people=[],offset=0,synced=false,received=0,lastNet=0;
let hud,prompt,strip,label,info,action,ready,hand,justLeft=0;
const active=()=>!!game, seated=i=>reserved.has(i);
const idText=id=>String(id+1).padStart(2,'0')+' 号台';
function hold(mat){
 if(!held.has(mat))held.set(mat,mat.clone());
 return held.get(mat)
}
function point(id,u,x,h){
 const [a,b]=centers[id],[X,S]=badminton.at(a+u,b+x);
 return V(X,top+h,-S)
}
function poseAt(id,side,behind=1.94){
 const d=side?-1:1,pos=point(id,-behind*d,0,-.76);
 return {x:pos.x,s:-pos.z,y:deck,viewY:deck,pitch:-.27,yaw:d*PI/2-badminton.a,fly:false,grounded:true,vy:0,sway:0,walking:0,lens:0}
}
function near(){
 if(mode!=='play'||player.fly||!player.grounded||Reunion.photo()||Kart58.driving()||Math.abs(player.y-deck)>.46)return -1;
 const [u,x]=badminton.local(player.x,player.s);
 let best=-1,dd=Infinity;
 for(const [id,[a,b]] of centers.entries()){
  const z=Math.abs(u-a),v=Math.abs(x-b),d=Math.hypot(Math.max(0,z-1.37),Math.max(0,v-.7625));
  if(d<1.42&&d<dd){best=id;dd=d}
 }
 return best
}
function arrive(id,side){
 Kart58.remove();resetControls();clearJump56(player);
 Object.assign(player,poseAt(id,side,2.46));
 Reunion.kartFace(player.yaw);lastZone='';nearest=null;
 $('#use').textContent='';$('#down').hidden=true;$('#jump').setAttribute('aria-label','跳跃');
 hideTips();invalidate()
}
function roomDoor(){
 if(!Reunion.inRoom()||Kart58.driving()||game)return;
 const open=available.find(a=>a[1]>=0);
 const id=open?.[0]??[4,3,1,2,5,0].find(i=>!available.some(t=>t[0]===i))??4;
 previousPanel='';closePanel(false);arrive(id,open?.[1]||0)
}
function hideTips(){
 clearTimeout(tipclock);$('#tips').style.opacity=0;$('#where').style.opacity=0
}
function start(){
 if(Reunion.inRoom()||game)return;
 enter(0,false);arrive(4,0);begin(4)
}
function seat(side){
 game.side=side;Object.assign(player,poseAt(game.id,side));Reunion.kartFace(player.yaw);
 game.x=0;game.h=.26;invalidate()
}
function begin(id){
 if(game||id<0||near()!==id||mode!=='play')return;
 const live=Reunion.inRoom(),t=tables.find(q=>q.id===id);
 if(live&&t&&t.seats.every(Boolean)){tip('这张球台已坐满，旁边还有空台',1800);return}
 const [u]=badminton.local(player.x,player.s);
 let side=u<centers[id][0]?0:1;
 if(live&&t&&t.seats[side])side=1-side;
 const saved={};
 for(const k of Object.keys(poseAt(id,side)))saved[k]=player[k];
 Kart58.remove();resetControls();clearJump56(player);hideTips();
 game={id,live,saved,side,accepted:!live,ack:0,prevLock:cameraGrab||document.pointerLockElement===screen3,joined:performance.now(),ready:false};
 if(game.prevLock)document.exitPointerLock?.();
 seat(side);nearest=null;$('#use').textContent='';
 hud.classList.add('ttPlaying62');document.body.classList.add('ttPlaying62');
 prompt.hidden=true;strip.hidden=false;label.textContent='乒乓球馆　·　'+idText(id);
 if(!live){
  const p=pool.get(id);
  if(p){p.last=p.bounced=-1;for(const bat of p.bats){bat.last=0;bat.hit=-5000}}
  const t=TTCore62.create(id);t.seats[side]=-1;t.seats[1-side]=-2;t.bot=1-side;
  game.local=t;game.time=0;game.first=true;game.readyAt=0;
  tables=[t];people=[];reserved.clear();
 }
 const local=game;
 Reunion.kartEnsure().then(()=>{if(game===local)local.ready=true}).catch(()=>{
  if(game===local){finish(false);tip('小动物暂时没有加载好，请重新进入校园')}
 });
 if(live)Reunion.ping62();
 updateHint()
}
function finish(lock=true){
 if(!game)return;
 const g=game;game=null;
 if(!g.live){tables=[];reserved.clear()}
 else {
  for(const t of tables)if(t.id===g.id)t.seats[g.side]=null;
  reserved.delete(Reunion.kartSkin());
 }
 hud.classList.remove('ttPlaying62');document.body.classList.remove('ttPlaying62');
 strip.hidden=true;prompt.hidden=true;justLeft=performance.now();
 Object.assign(player,g.saved);resetControls();clearJump56(player);Reunion.kartFace(player.yaw);lastZone='';invalidate();
 if(g.live&&Reunion.inRoom())Reunion.ping62();
 if(lock&&g.prevLock&&mode==='play')grab()
}
function clear(){
 if(game)finish(false);
 tables=[];people=[];available=[];reserved.clear();synced=false;lastNet=0;
 for(const p of pool.values())p.root.visible=false;
 for(const f of figures.values())f.root.visible=false;
 for(const m of held.values())m.visible=true
}
function wire(){
 if(!game?.live)return null;
 return {id:game.id,x:+game.x.toFixed(3),h:+game.h.toFixed(3)}
}
function receive(msg,r){
 const now=performance.now();received=now;
 const sample=msg.now-now+sat((r.rtt||0)*.5,0,160);
 offset=!synced||Math.abs(sample-offset)>400?sample:offset+.13*sat(sample-offset,-28,28);
 synced=true;available=msg.open62||[];people=msg.members;tables=msg.tables||[];reserved.clear();
 // A previous tick may still have been in flight when the local player left.
 tables=tables.filter(t=>{
  const seat=t.seats.indexOf(msg.you);
  if(seat<0||game?.live&&t.id===game.id)return true;
  t.seats=t.seats.slice();t.seats[seat]=null;t.shot=null;
  return t.seats[1-seat]!=null
 });
 for(const t of tables)for(const id of t.seats){
  if(id==null)continue;
  const p=people.find(m=>m.id===id);if(p&&id!==msg.you)reserved.add(p.animal)
 }
 if(!game?.live)return;
 const t=tables.find(t=>t.id===game.id),i=t?.seats.indexOf(msg.you)??-1;
 if(i>=0){
  if(i!==game.side)seat(i);
  game.accepted=true;game.ack=now;
 }else if((t?.seats.every(Boolean)&&now-game.joined>140)||now-(game.ack||game.joined)>1600){
  finish(false);tip('球台暂时无法加入，请靠近空台再试',2500)
 }
}
function key(e){
 if(mode!=='play'||e.altKey||e.metaKey||e.ctrlKey)return false;
 if(game){
  if(!['KeyF','Escape'].includes(e.code)&&!['KeyR','KeyM','KeyE','KeyB','KeyW','KeyS','KeyA','KeyD','KeyV','KeyP','KeyH','Space','KeyK','KeyX','KeyT'].includes(e.code))return false;
  e.preventDefault();if(!e.repeat&&(e.code==='KeyF'||e.code==='Escape'))finish(e.code==='KeyF');return true
 }
 if(e.code!=='KeyE')return false;
 const id=near();if(id<0)return false;
 e.preventDefault();if(!e.repeat)begin(id);return true
}
function camera(){
 const d=game.side?-1:1;
 const p=point(game.id,-3.21*d,0,1.59),focus=point(game.id,-.38*d,0,.14);
 cam.position.copy(p);cam.lookAt(focus);cam.updateMatrixWorld();
}
function fov(){return Math.max(39,Math.atan(.56/Math.max(.3,cam.aspect))*360/PI)}
function setHand(e){
 if(!game||mode!=='play'||!game.ready||e.target!==screen3||document.pointerLockElement)return;
 const d=game.side?-1:1;
 // Cast the cursor onto the actual paddle plane, in either camera orientation.
 const b=screen3.getBoundingClientRect(),x=2*(e.clientX-b.left)/b.width-1,y=1-2*(e.clientY-b.top)/b.height;
 const v=V(x,y,.5).unproject(cam).sub(cam.position).normalize();
 const normal=V(Math.cos(badminton.a),0,-Math.sin(badminton.a));
 const g=point(game.id,-d*half,0,0),k=g.clone().sub(cam.position).dot(normal)/v.dot(normal);
 if(!Number.isFinite(k)||k<=0)return;
 const p=cam.position.clone().addScaledVector(v,k),[u,xp]=badminton.local(p.x,-p.z);
 game.x=sat(xp-centers[game.id][1],-.86,.86);
 game.h=sat(p.y-top,.125,.56);
 if(!game.live&&!game.readyAt)game.readyAt=performance.now();
 if(e.type==='pointerdown'&&Sound.enabled)Sound.start()
}
function practice(dt){
 const g=game,t=g.local,ai=1-g.side;
 t.pads[g.side]=[g.x,g.h];
 if(!g.ready||!g.readyAt)return;
 // A local rehearsal runs on rendered game time, even on a slow first visit.
 g.time+=Math.min(85,dt*1000);
 if(g.first){
  g.first=false;TTCore62.advance(t,g.time);
  if(g.side===1){t.shot.from=0;t.shot.sx=0;t.shot.sh=.26}
 }
 const s=t.shot,aim=s&&s.from!==ai,carry=t.pads[ai],k=1-Math.exp(-8*dt);
 carry[0]=mix(carry[0],aim?s.tx:0,k);
 carry[1]=mix(carry[1],aim?s.th:.266,k);
 TTCore62.advance(t,g.time)
}
function updateHint(){
 if(!game)return;
 const table=tables.find(t=>t.id===game.id);
 let message=game.live?'正在入座':'单人陪练';
 if(game.live&&game.accepted){
  const rival=people.find(m=>m.id===table?.seats[1-game.side]);
  message=rival?'和 '+rival.name+' 对打':'等同学在这张台按 E 加入';
 }
 if(!game.ready)message='球拍准备中';
 else if(game.live&&performance.now()-received>2000)message='等待重新连接';
 const hint=!game.live&&!game.readyAt?'移动鼠标开始':touch?'滑动控拍':'移动鼠标控拍';
 if(info.textContent!==message)info.textContent=message;
 if(ready.textContent!==hint)ready.textContent=hint
}
function textUI(){
 if(game){updateHint();return}
 const id=near();
 prompt.hidden=id<0||performance.now()-justLeft<460;
 if(prompt.hidden)return;
 const t=tables.find(o=>o.id===id),full=!!t?.seats.every(Boolean);
 const code=Reunion.inRoom()?(full?'两人对打中':t?'加入对打':'等同学打球'):'单人陪练';
 const text=idText(id)+'　'+code;
 if(action.textContent!==text)action.textContent=text;
 prompt.disabled=full;prompt.querySelector('kbd').hidden=full
}
function init(){
 hud=$('#hud');
 const root=document.createElement('div');root.id='tt62';
 root.innerHTML='<button id="ttJoin62" hidden><kbd>E</kbd><span></span></button>'+
 '<div id="ttStrip62" hidden><div class="ttBadge"><svg viewBox="0 0 32 32" fill="none"><path d="M9 22l-6 6M7 18c-2-4 0-10 5-13s10-1 12 3 0 10-5 13c-4 2-8 1-12-3zM7 14l9 8" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="25" cy="23" r="3.6" fill="currentColor"/></svg><b></b><i></i><span></span></div>'+
 '<button id="ttStop62" type="button"><kbd>F</kbd>离开球台</button>'+
 '<div class="ttHow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="5.5" y="1.5" width="13" height="21" rx="6.5"/><path d="M12 6v4"/></svg><strong></strong><i></i>碰球自动回击</div></div>';
 hud.append(root);prompt=$('#ttJoin62');action=prompt.querySelector('span');
 strip=$('#ttStrip62');label=strip.querySelector('b');info=strip.querySelector('span');ready=strip.querySelector('strong');
 prompt.onclick=()=>{prompt.blur();if(Sound.enabled)Sound.start();begin(near())};
 $('#ttStop62').onclick=()=>finish();
 screen3.addEventListener('pointermove',setHand);
 screen3.addEventListener('pointerdown',setHand);
 screen3.addEventListener('wheel',e=>{if(game)e.stopImmediatePropagation()},{capture:true});
 const btn=$('#ttPractice62');if(btn)btn.onclick=start
}
function mesh(parent,geo,material,x=0,y=0,z=0){
 const o=new T.Mesh(geo,material);parent.add(o);o.position.set(x,y,z);return o
}
function material(color,shine=18){
 return new T.MeshPhongMaterial({color,emissive:new T.Color(color).multiplyScalar(.18),shininess:shine,specular:0x202024})
}
const canvasTex=(n,fn)=>{
 const c=document.createElement('canvas');c.width=c.height=n;
 fn(c.getContext('2d'),n);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
};
let mats;
function rubber(near){
 const map=canvasTex(512,(g,n)=>{
  const grad=g.createLinearGradient(95,0,404,490);
  grad.addColorStop(0,near?'#ff6353':'#20888e');grad.addColorStop(.64,near?'#ee3439':'#0c525c');grad.addColorStop(1,near?'#c1232c':'#073845');
  g.fillStyle=grad;g.fillRect(0,0,n,n);
  g.fillStyle='#fff5cc1d';
  for(let y=0;y<512;y+=7)for(let x=y%2*3;x<512;x+=7)g.fillRect(x,y,2,2);
  g.strokeStyle='#ffe5bdaf';g.lineWidth=3;g.beginPath();g.arc(256,256,245,0,2*PI);g.stroke();
  g.lineCap='round';g.lineJoin='round';g.lineWidth=5;g.strokeStyle='#fff6d6';
  g.beginPath();g.moveTo(198,385);g.lineTo(237,345);g.lineTo(261,370);g.lineTo(284,353);g.lineTo(314,385);g.stroke();
  g.fillStyle='#fff6d6';g.beginPath();g.arc(272,330,8,0,PI*2);g.fill();
  g.font='bold 26px sans-serif';g.textAlign='center';g.fillText('Y U X I',256,422);
 });
 return new T.MeshBasicMaterial({map})
}
function materials(){
 if(mats)return;
 const shadow=canvasTex(96,g=>{
  const grad=g.createRadialGradient(48,48,0,48,48,48);grad.addColorStop(0,'rgba(2,16,32,.85)');grad.addColorStop(.52,'rgba(2,16,32,.46)');grad.addColorStop(1,'rgba(2,16,32,0)');
  g.fillStyle=grad;g.fillRect(0,0,96,96)
 });
 mats={wood:material('#e7ae64'),rim:material('#2d2530'),rubber:[rubber(true),rubber(false)],shaft:material('#234053'),light:material('#ffd58a'),shadow,
  ball:new T.MeshPhongMaterial({color:0xffb813,emissive:0xed7908,shininess:48,specular:0xffffda}),
  sphere:new T.SphereGeometry(.0375,28,18),circle:new T.CircleGeometry(.147,60),plane:new T.PlaneGeometry(1,1)}
}
function shade(parent,size){
 const s=mesh(parent,mats.plane,new T.MeshBasicMaterial({map:mats.shadow,transparent:true,depthWrite:false}));
 s.scale.set(size,size,1);s.rotation.x=-PI/2;return s
}
function bat(parent,side){
 const root=new T.Group(),stem=new T.Group();
 parent.add(root);root.add(stem);
 stem.rotation.z=.39;
 const handle=mesh(stem,new T.CylinderGeometry(.026,.033,.219,16),mats.wood,0,-.213,-.021);
 handle.rotation.x=.19;
 const grip=mesh(stem,new T.CylinderGeometry(.022,.033,.166,16),mats.shaft,0,-.231,-.027);
 grip.scale.z=1.26;grip.rotation.x=.19;
 mesh(stem,new T.BoxGeometry(.014,.164,.015),mats.light,0,-.23,-.06).rotation.x=.19;
 const blade=mesh(stem,new T.CylinderGeometry(.151,.151,.023,56),mats.wood);
 blade.rotation.x=PI/2;
 for(const j of [-1,1]){
  const pad=mesh(stem,new T.CylinderGeometry(.148,.148,.008,56),mats.rim,0,0,j*.015);
  pad.rotation.x=PI/2;
  const face=mesh(stem,mats.circle,mats.rubber[j===-1?0:1],0,0,.0196*j);
  if(j<0)face.rotation.y=PI;
 }
 const shadow=shade(parent,.35);
 return {root,stem,shadow,x:0,h:.26,hit:-5000,last:0}
}
function make(id){
 materials();
 const root=new T.Group();root.rotation.y=badminton.a;root.position.copy(point(id,0,0,0));scene.add(root);
 root.name='乒乓球台 '+(id+1);
 const bats=[bat(root,0),bat(root,1)];
 const ball=mesh(root,mats.sphere,mats.ball),shadow=shade(root,.18);
 const glow=mesh(root,new T.RingGeometry(.018,.024,48),new T.MeshBasicMaterial({color:0xffe290,transparent:true,depthWrite:false}));
 glow.rotation.x=-PI/2;glow.visible=false;
 const trail=Array.from({length:4},(_,i)=>{
  const p=mesh(root,mats.sphere,new T.MeshBasicMaterial({color:0xffca35,transparent:true,opacity:.23-i*.05,depthWrite:false}));
  p.scale.setScalar(.87-i*.16);return p
 });
 return {root,bats,ball,shadow,glow,trail}
}
function actor(index){
 if(figures.has(index))return figures.get(index);
 const asset=Reunion.kartModels()?.[index];if(!asset)return;
 const root=new T.Group(),body=asset.model.clone();
 body.position.set(0,0,0);body.rotation.set(0,0,0);body.visible=true;body.scale.setScalar(1);
 body.traverse(n=>{if(n.name.endsWith('-down'))n.visible=false});
 root.add(body);
 const joint=name=>body.getObjectByName(name);
 const foot=shade(root,.88);foot.position.y=.009;
 const f={root,body,arm:joint('Arm.R'),other:joint('Arm.L'),head:joint('Head'),torso:joint('Torso')};
 if(f.torso){f.torso.rotation.set(0,0,0);f.torso.position.set(0,.25,0)}
 for(const n of ['Foot.R','Foot.L'])joint(n)?.rotation.set(0,0,0);
 if(f.other)f.other.rotation.set(-.42,0,.21);
 figures.set(index,f);return f
}
const downArm=V(-.082,-.285,.058).normalize();
function partner(root,i,d,b,ball,now,kick){
 const f=actor(i);if(!f)return;
 if(f.root.parent!==root)root.add(f.root);
 f.root.visible=true;
 f.root.position.set(-1.814*d,-.76,-b.x-.31*d);
 f.root.rotation.y=d*PI/2;
 const idle=.012*Math.sin(now*.004+i);
 f.body.position.y=idle;
 if(f.head){
  const look=ball?(ball.x-b.x)*d:0;
  f.head.rotation.set(.052-.04*kick,.11+sat(-look*.53,-.45,.45),idle);
 }
 if(f.arm){
  // Track the handle with the original rig, in shoulder-local coordinates.
  const target=b.stem.localToWorld(V(0,-.245,-.033));
  const delta=f.arm.parent.worldToLocal(target).sub(f.arm.position);
  f.arm.scale.y=sat(delta.length()/.30,.9,1.93);
  f.arm.quaternion.setFromUnitVectors(downArm,delta.normalize())
 }
}
function tap(bounce,dist){
 const c=Sound.context;if(!c||!Sound.enabled||!Sound.toggles[1]||c.state!=='running'||dist>14)return;
 const t=c.currentTime;
 for(const [freq,level] of (bounce?[[812,.16],[1470,.07]]:[[509,.18],[1075,.12],[2210,.052]])){
  const n=c.createOscillator(),gain=c.createGain();n.type='sine';
  n.frequency.setValueAtTime(freq,t);n.frequency.exponentialRampToValueAtTime(.85*freq,t+.041);
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(level*Sound.level/(1+dist*.32)+.0001,t+.0015);gain.gain.exponentialRampToValueAtTime(.0001,t+.066);
  n.connect(gain);gain.connect(c.destination);n.start(t);n.stop(t+.07)
 }
}
function render(t,now,dt){
 let p=pool.get(t.id);if(!p){p=make(t.id);pool.set(t.id,p)}
 const s=t.shot,root=p.root,here=game?.id===t.id;
 root.visible=true;
 const dist=here?0:cam.position.distanceTo(root.position);
 const waiting=here&&!game.live&&(!s||!game.readyAt);
 const ball=waiting?{u:game.side?-1.34:1.34,x:0,h:.48+.022*Math.sin(performance.now()*.004)}:TTCore62.ball(t,now);
 if(s&&s.start<=now&&p.last!==s.start){
  p.last=s.start;p.bats[s.from].hit=s.start;if(now-s.start<220)tap(false,dist)
 }
 const age=s?now-s.start-s.bounce:-1;
 if(age>=0&&p.bounced!==s.start){
  p.bounced=s.start;if(age<180)tap(true,dist);
  const at=TTCore62.ball(t,s.start+s.bounce);if(at)p.glow.position.set(at.u,.006,-at.x)
 }
 p.glow.visible=age>=0&&age<225;
 if(p.glow.visible){p.glow.scale.setScalar(1+age*.029);p.glow.material.opacity=.82*(1-age/225)}
 p.ball.visible=!!ball;p.shadow.visible=!!ball&&Math.abs(ball.u)<1.36;
 if(ball){
  p.ball.position.set(ball.u,ball.h,-ball.x);
  p.shadow.position.set(ball.u,.006,-ball.x);p.shadow.material.opacity=.88-.64*ball.h;
  const k=.13+.22*ball.h;p.shadow.scale.set(k,k,1)
 }
 for(let j=0;j<p.trail.length;j++){
  const a=p.trail[j],at=now-(j+1)*12;
  const b=ball&&s&&at>=s.start&&now<s.start+s.duration?TTCore62.ball(t,at):null;
  a.visible=!!b;if(b)a.position.set(b.u,b.h,-b.x)
 }
 for(let side=0;side<2;side++){
  const b=p.bats[side],id=t.seats[side],own=here&&game.side===side;
  b.root.visible=id!=null||own;
  if(!b.root.visible){b.last=0;b.shadow.visible=false;continue}
  const d=side?-1:1;
  const [x,h]=own?[game.x,game.h]:t.pads[side];
  const k=own||b.last!==id?1:1-Math.exp(-26*dt);
  b.last=id;b.h=mix(b.h,h,k);b.x=mix(b.x,x,k);
  const kick=sat(1-(now-b.hit)/180);
  b.root.position.set(-d*(half+.050-.068*kick),b.h,-b.x);
  b.root.rotation.set(0,d*PI/2+.18*d*b.x,0);
  b.stem.rotation.set(-.21+.24*kick,0,.35+.14*b.x*d);
  b.shadow.position.set(-d*1.32,.005,-b.x);
  b.shadow.scale.set(.072,.30,1);b.shadow.material.opacity=.4;
  b.shadow.visible=Math.abs(b.x)<.6;
  if(!own){
   const index=id===-2?(Reunion.kartSkin()===1?0:1):people.find(m=>m.id===id)?.animal;
   if(index!=null)partner(root,index,d,b,ball,now,kick);
  }
 }
}
function update(dt){
 for(const p of pool.values())p.root.visible=false;
 for(const f of figures.values())f.root.visible=false;
 for(const m of held.values())m.visible=!tables.some(t=>t.id===0);
 if(mode!=='play'){prompt.hidden=true;return}
 textUI();
 if(!tables.length)return;
 if(game&&!game.live)practice(dt);
 else if(performance.now()-received>5000){clear();return}
 const now=game&&!game.live?game.time:Math.max(lastNet,performance.now()+offset);
 if(!game||game.live)lastNet=now;
 if(!player.fly)for(const t of tables)render(t,now,dt)
}
return {init,active,seated,hold,wire,receive,clear,start,roomDoor,finish,update,camera,key,fov};
})();

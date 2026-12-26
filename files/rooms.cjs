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

/* Shared room rules. The room service keeps these objects in RAM. Clients receive only a view. */
function campusRooms52(){
 const durations=[309289.796,202422.857];
 const ttl=82000; // Reserve seats during brief network interruptions.
 const tokenPattern=/^[a-f0-9]{32}$/;
 const int=(n,length)=>Number.isInteger(n)&&n>=0&&n<length;
 function cleanName(text){
  if(typeof text!=='string')return '';
  return text.normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff<>]/g,'').replace(/\s+/g,' ').trim();
 }
 // Same survey frame and six table centres as tableTennisRoom(). The existing room
 // sequence number covers poses, seats and mouse input, including delayed leave packets.
 const cs=Math.cos(-.161),sn=Math.sin(-.161);
 function local(p,id){
  const x=p[0]+36,s=p[2]-126.54;
  return [x*cs+s*sn-[-7.62,.26,8.14][id%3],s*cs-x*sn-(id<3?-3.44:3.44)]
 }
 function release(room,id){
  for(const [key,t] of room.tables){
   const i=t.seats.indexOf(id);
   if(i<0)continue;
   t.seats[i]=null;t.pads[i]=[0,.26];t.shot=null;
   if(t.seats[1-i]==null)room.tables.delete(key);
   break;
  }
 }
 function playerInput(room,me,input){
  const p=me.state;
  if(!input||p[6]||p[4]===3||me.kart||!int(input.id,6)||!Number.isFinite(input.x)||!Number.isFinite(input.h)||
   Math.abs(input.x)>.88||input.h<.10||input.h>.64||Math.abs(p[1]-18.951)>.52)return release(room,me.id);
  const [u,x]=local(p,input.id);
  if(Math.abs(u)>3.26||Math.abs(x)>2)return release(room,me.id);
  let t=room.tables.get(input.id),i=t?t.seats.indexOf(me.id):-1;
  if(i<0){
   release(room,me.id);
   if(!t){t=TTCore62.create(input.id);room.tables.set(input.id,t)}
   i=u>0?1:0;
   if(t.seats[i]!=null)i=1-i;
   if(t.seats[i]!=null)return;
   t.seats[i]=me.id;t.shot=null;
  }
  t.pads[i]=[input.x,input.h].map(v=>Math.round(v*1000)/1000);
 }
 function nearbyTables(room,me,now){
  const out=[],p=me.state;
  for(const t of room.tables.values()){
   TTCore62.advance(t,now);
   if(!p||p[6])continue;
   const [u,x]=local(p,t.id);
   if(u*u+x*x+(p[1]-18.951)**2>=42**2)continue;
   out.push({id:t.id,seats:t.seats.slice(),pads:t.pads.map(a=>a.slice()),shot:t.shot&&{...t.shot}})
  }
  return out
 }
 function alive(room,now){
  if(!room)return false;
  if(room.tables.size)for(const m of room.people)if(now-m.stamp>=4200)release(room,m.id);
  room.people=room.people.filter(m=>now-m.seen<ttl);
  for(const [token,until] of room.removed)if(until<=now)room.removed.delete(token);
  return !!room.people.length;
 }
 function settings(r,now){
  const a=r.audio,delta=Math.max(0,(a.playing?now:a.at)-a.start);
  const span=a.repeat?durations[a.song]:durations[0]+durations[1];
  const elapsed=delta%span, advance=elapsed>=durations[a.song];
  return {period:r.period,song:advance?1-a.song:a.song,ms:Math.round(advance?elapsed-durations[a.song]:elapsed),playing:a.playing,repeat:a.repeat,rev:r.rev};
 }
 function change(r,opt,now){
  if(!opt||typeof opt!=='object')return false;
  if(int(opt.period,4)){r.period=opt.period;r.rev++;return true}
  const current=settings(r,now);
  if(!int(opt.song,2)&&typeof opt.playing!=='boolean'&&typeof opt.repeat!=='boolean')return false;
  const restart=int(opt.song,2);
  r.audio={song:restart?opt.song:current.song,playing:restart|| (opt.playing??current.playing)===true,
   repeat:typeof opt.repeat==='boolean'?opt.repeat:current.repeat,at:now,start:now-(restart?0:current.ms)};
  r.rev++;return true;
 }
 // The existing bounds plus the west approach, in the same frame as Gate.
 function onWest(x,z){
  const a=-.823,c=Math.cos(a),s=Math.sin(a),u=(x+162.7)*c+(z-54.25)*s,v=(z-54.25)*c-(x+162.7)*s;
  return u>=-211&&u<=-54&&v>=-53&&v<=(u< -115?30:1)
 }
 function pose(v){
  if(!Array.isArray(v)||v.length!==7||!v.every(Number.isFinite)||(v[0]< -245&&!onWest(v[0],v[2]))||v[0]>355||v[2]<-59||v[2]>364||v[1]<-60||v[1]>363||!int(v[4],5)||!int(v[5],65536)||!int(v[6],2))return null;
  return v.map((x,i)=>i<4?Math.round((i===3?x%(2*Math.PI):x)*1000)/1000:x);
 }
 function vehicle(a,p){
  if(p[6]||!Array.isArray(a)||a.length!==12||!a.every(Number.isFinite)||![1,2].includes(a[0]))return null;
  if(a[0]===1){
   // Returning to the wall is required for unattended vehicles.
   if(Math.hypot(a[1]+145,a[3]-54)>10||Math.abs(a[2])>1||Math.hypot(p[0]-a[1],p[2]-a[3])>43)return null;
   return [1,a[1],a[2],a[3],a[4]%(2*Math.PI),0,0,0,0,0,0,0];
  }
  if(Math.abs(a[5])>23||Math.abs(a[6])>1||Math.abs(a[7])>1||Math.abs(a[10])>.51)return null;
  return [2,p[0],p[1],p[2],p[3],a[5],a[6],a[7],+!!a[8],+!!a[9],a[10],+!!a[11]];
 }
 function sampleClock63(m,t,now){
  const prev=m.motionAt,elapsed=t-m.localAt;
  let at=now;
  if(Number.isSafeInteger(t)&&t>=0&&Number.isSafeInteger(m.localAt)&&elapsed>0&&elapsed<600&&
     now>m.stamp&&now-m.stamp<600&&Math.abs(elapsed-(now-m.stamp))<=125){
   const projected=prev+elapsed;
   const correction=Math.max(-56,Math.min(56,Math.round(.963*(projected-now))));
   if(now+correction>prev)at=now+correction;
  }
  m.motionAt=at;m.localAt=Number.isSafeInteger(t)&&t>=0?t:null;
 }
 function handle(db,q,now,generate){
  const err=error=>({error});
  if(!q||typeof q!=='object'||typeof q.op!=='string')return err('请求无效');
  let code=q.code,op=q.op;
  const create=op==='create';
  if(!create&&(typeof code!=='string'||!/^\d{6}$/.test(code)))return err('请输入六位房间号');
  if(create){
   for(let j=0;j<100;j++){
    code=generate();if(!db.has(code))break;
   }
   if(db.has(code)||db.size>=150)return err('房间暂时已满');
  }
  let room=db.get(code);
  if(!create&&!alive(room,now)){db.delete(code);return {error:'房间不存在或已关闭',gone:true}}
  if(op==='check')return {code,locked:room.locked,taken:room.people.map(p=>p.animal)};
  if(typeof q.token!=='string'||!tokenPattern.test(q.token))return err('请重新进入');
  if(create){
   room={next:1,tables:new Map(),serial:0,locked:false,removed:new Map(),people:[],period:int(q.period,4)?q.period:1,rev:1,audio:{song:int(q.song,2)?q.song:0,start:now,at:now,playing:true,repeat:false}};
  }
  if(room.removed.has(q.token))return {gone:true,error:'房主已将你移出房间'};
  let me=room.people.find(p=>p.secret===q.token);
  if(op==='create'||op==='join'){
   if(!me){
    if(room.locked)return err('房间已锁，请联系房主解锁');
    if(room.people.length>=5)return err('房间已满，最多五位同学');
    const name=cleanName(q.name);
    if(!name||[...name].length>10)return err('昵称请用 1 至 10 个字');
    if(!int(q.animal,5))return err('请先选一只小动物');
    if(room.people.some(p=>p.animal===q.animal))return err('这只小动物已被选走，换一只吧');
    if(room.people.some(p=>p.name===name))return err('房间里已有人使用这个昵称');
    me={id:room.next++,secret:q.token,name,animal:q.animal,seen:now,seq:-1,state:null};
    room.people.push(me);db.set(code,room);
   }
  }
  if(!me)return {error:'连接已过期，请重新加入',gone:true};
  if(op==='leave'){
   release(room,me.id);
   room.people=room.people.filter(m=>m!==me);
   if(!room.people.length)db.delete(code);
   return {left:true};
  }
  if(!['tick','create','join','set'].includes(op))return err('操作无效');
  me.seen=now;
  if(op==='set'){
   if(me!==room.people[0])return err('只有房主可以修改房间设置');
   const options=q.options;
   if(typeof options?.locked==='boolean'){
    room.locked=options.locked;
   }else if(Number.isSafeInteger(options?.kick)){
    // Never target by nickname, model or slot. IDs are not reused in this room.
    const target=room.people.find(m=>m.id===options.kick);
    if(!target||target===me)return err('请选择房间中的另一位同学');
    room.removed.set(target.secret,now+ttl);
    release(room,target.id);
    room.people=room.people.filter(m=>m!==target);
   }else if(!change(room,options,now))return err('无效的房间设置');
  }
  if(q.pose&&Number.isSafeInteger(q.seq)&&q.seq>me.seq){
   const v=pose(q.pose);
   if(v){sampleClock63(me,q.sample63,now);me.state=v;me.kart=vehicle(q.kart,v);me.seq=q.seq;me.stamp=now;playerInput(room,me,q.kart?null:q.tt)}
  }
  return {code,you:me.id,serial:++room.serial,locked:room.locked,owner:room.people[0].id,settings:settings(room,now),now,
   tables:nearbyTables(room,me,now),open62:Array.from(room.tables.values(),t=>[t.id,t.seats.indexOf(null)]),
   members:room.people.map(m=>{
    const item={id:m.id,name:m.name,animal:m.animal},p=m.state,v=me.state;
    // No position in the roster. Transmit only nearby, grounded-mode classmates for the 3D view.
    if(m!==me&&p&&v&&!p[6]&&!v[6]&&(p[0]-v[0])**2+(p[1]-v[1])**2+(p[2]-v[2])**2<42*42){
     item.pose=p;item.stamp=m.stamp;if(m.motionAt!==m.stamp)item.dt63=m.motionAt-m.stamp;if(m.kart)item.kart=m.kart;
    }
    return item;
   })};
 }
 return {handle,alive,settings,cleanName};
}
if(typeof module!=='undefined'&&module.exports)module.exports=campusRooms52;

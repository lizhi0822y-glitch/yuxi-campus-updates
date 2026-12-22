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
 function alive(room,now){
  if(!room)return false;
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
 function pose(v){
  if(!Array.isArray(v)||v.length!==7||!v.every(Number.isFinite)||v[0]< -245||v[0]>355||v[2]<-59||v[2]>364||v[1]<-60||v[1]>363||!int(v[4],5)||!int(v[5],65536)||!int(v[6],2))return null;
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
   room={next:1,serial:0,locked:false,removed:new Map(),people:[],period:int(q.period,4)?q.period:1,rev:1,audio:{song:int(q.song,2)?q.song:0,start:now,at:now,playing:true,repeat:false}};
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
    room.people=room.people.filter(m=>m!==target);
   }else if(!change(room,options,now))return err('无效的房间设置');
  }
  if(q.pose&&Number.isSafeInteger(q.seq)&&q.seq>me.seq){
   const v=pose(q.pose);
   if(v){me.state=v;me.kart=vehicle(q.kart,v);me.seq=q.seq;me.stamp=now}
  }
  return {code,you:me.id,serial:++room.serial,locked:room.locked,owner:room.people[0].id,settings:settings(room,now),now,
   members:room.people.map(m=>{
    const item={id:m.id,name:m.name,animal:m.animal},p=m.state,v=me.state;
    // No position in the roster. Transmit only nearby, grounded-mode classmates for the 3D view.
    if(m!==me&&p&&v&&!p[6]&&!v[6]&&(p[0]-v[0])**2+(p[1]-v[1])**2+(p[2]-v[2])**2<42*42){
     item.pose=p;item.stamp=m.stamp;if(m.kart)item.kart=m.kart;
    }
    return item;
   })};
 }
 return {handle,alive,settings,cleanName};
}
if(typeof module!=='undefined'&&module.exports)module.exports=campusRooms52;

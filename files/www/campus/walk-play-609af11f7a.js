function homeCam(){
 if(cam.aspect<1){
 cam.position.set(-.54,2.8,26);cam.lookAt(0,2.1,-1)
 }else{
 let b=compatibility.active?0:t;cam.position.set(-2.41+Math.sin(b*.081)*.27,1.78+Math.sin(b*.18)*.047,19.12+Math.sin(b*.077)*.49);cam.lookAt(-Math.min(5.63,cam.aspect*3.88),4.93,0)
 }
 const p=cam.position,[x,s]=Gate.at(p.x,-p.z);p.set(x,p.y,-s);cam.rotateOnWorldAxis(AXIS,Gate.a)
}
const lastSamplePose=new T.Matrix4();
let changedFrames=0,ultraFrames=0,verySlow=0,stalled=0;
// A remote compositor or a software GL driver can advertise a fast discrete card.
// Never queue more than two complete frames. Keep keyboard, mouse and Esc responsive.
const pendingDraws=[];
function mayDraw(){
 if(!gl?.fenceSync||compatibility.active)return true;
 while(pendingDraws.length){
  const f=pendingDraws[0],s=gl.clientWaitSync(f,0,0);
  if(s===gl.TIMEOUT_EXPIRED)return pendingDraws.length<2;
  pendingDraws.shift();gl.deleteSync(f)
 }
 return true
}
function markDraw(){
 if(!gl?.fenceSync||compatibility.active)return;
 const f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
 if(f){pendingDraws.push(f);gl.flush()}
}
function guardFrameTime(dt){
 if(mode==='panel'||quality!==2||clarity!==0||!dt||document.hidden){stalled=ultraFrames=verySlow=0;return}
 // Exclude cold compilation and single stalls. Manual native resolution keeps the chosen tier.
 ++ultraFrames;
 // Two multi-second frames even after the first shader warm-up point to an unusable backend.
 stalled=dt>=850&&ultraFrames>1?stalled+1:0;
 if(stalled>=2){
  setQuality(1);compatibility.recover();invalidate();
  if(mode==='play')tip('图形响应过慢，本次临时切到高清。可在画质设置重新选择。',4700);
  return
 }
 if(ultraFrames<=3)return;
 verySlow=dt>=168?verySlow+1:0;
 if(verySlow===3){
  relax=2;viewDirty=true;adaptPixels(1)
 }
 if(verySlow>=7){
  setQuality(1);invalidate();
  tip('当前设备绘制较慢，已临时切到高清。画质设置中可选原生分辨率锁定画质。',5300)
 }
}
let prev=0,lastMode='',sampleStart=0,samples=0,fps=0,congested=0,headroom=0;
function invalidate(){
 stalled=ultraFrames=verySlow=0;prev=sampleStart=samples=congested=headroom=changedFrames=0;compatibility.reset();
 if(showFps)$('#meter').textContent='';
 viewDirty=true;
}
function adaptPixels(direction){
 if(clarity!==0||compatibility.active)return;
 const before=budgetStep;
 while(budgetStep+direction>=0&&budgetStep+direction<=3){
 budgetStep+=direction;
 const [w,h]=resolution();
 if(w!==screen3.width||h!==screen3.height){resize();return}
 }
 budgetStep=before
}
function drawLabel(){
 return compatibility.active?'CPU 兼容':slow?'WebGL 软件':'WebGL'
}
function updatePerf(ms,delta){
 if(mode!=='play'||!prev||delta>10000){sampleStart=ms;samples=changedFrames=0;return}
 if(!lastSamplePose.equals(cam.matrixWorld)){changedFrames++;lastSamplePose.copy(cam.matrixWorld)}
 ++samples;
 if(ms-sampleStart<1000)return;
 fps=samples*1000/(ms-sampleStart);
 if(showFps)$('#meter').textContent=fps.toFixed(fps<10?1:0)+' FPS　'+drawLabel()+'　'+compatibility.size.join(' × ');
 // 过滤开场、切后台、换地图和偶发编译卡顿。低帧率先收远景，再降低推荐档像素上限。
 if(changedFrames<Math.min(samples,3)&&!Table62.active()&&!Reunion.near63()){sampleStart=ms;changedFrames=samples=0;return}
 congested=fps<29?congested+1:0;headroom=fps>49?headroom+1:0;
 if(congested>=2){
 if(relax<2){relax++;viewDirty=true}
 else if(fps<25)adaptPixels(1);
 congested=0
 }
 if(headroom>=8){
 if(budgetStep>0)adaptPixels(-1);
 else if(relax>0){relax--;viewDirty=true}
 headroom=0
 }
 sampleStart=ms;changedFrames=samples=0
}
// On some desktop compositors a visible software canvas misses refresh notifications.
// Use an independent presentation clock only for a stalled, visible CPU walk. Never queue frames.
let lastRefresh=0,backupTick=0;
function onRefresh(){
 requestAnimationFrame(onRefresh);
 const now=performance.now();
 lastRefresh=now;
 if(backupTick){clearTimeout(backupTick);backupTick=0}
 if(!document.hidden&&mode==='play'&&compatibility.active)backupTick=setTimeout(cpuFrame,155);
 loop(now)
}
function cpuFrame(){
 backupTick=0;
 const now=performance.now();
 if(document.hidden||mode!=='play'||!compatibility.active||now-lastRefresh<148)return;
 loop(now);
 if(!backupTick)backupTick=setTimeout(cpuFrame,Math.max(6,33-(performance.now()-now)))
}
function loop(ms){
 if(document.hidden)return;
 if(lastMode!==mode){lastMode=mode;invalidate()}
 if(mode==='panel'&&startray.x!==999)return;
 compatibility.check(ms);
 if(mode==='home'&&prev&&ms-prev<(compatibility.active?65:32))return;
 if(!mayDraw())return;
 let elapsed=prev?ms-prev:0;
 if(mode==='play'&&elapsed>0&&elapsed<7.5)return;
 let dt=Math.min(.105,elapsed*.001);
 t+=dt;clock.value=t;frame++;
 if(mode==='home'||mode==='panel'&&origin==='home')homeCam();else if(mode==='play')step(dt);
 Reunion.update(dt);Kart58.update(dt);Table62.update(dt);
 let height=sat((cam.position.y-48)/54);
 scene.fog.density=times[period][11]*(1-.785*height);
 let fov=mode==='play'?player.lens||mix(cam.aspect<1?76:66,cam.aspect<1?83:cam.aspect<1.54?62:56,height):cam.fov;
 // 球场两段主阶按竖图构图，窄屏保留整段高度。其余俯视机位遵循原来的横幅。
 if(mode==='play'&&Kart58.driving())fov=cam.aspect<1.3?71:64;
 if(mode==='play'&&Table62.active())fov=Table62.fov();
 const targetAspect=player.frameAspect||16/9;
 if(mode==='play'&&player.fly&&player.lens&&cam.aspect<targetAspect){
  fov=Math.min(87,360/PI*Math.atan(Math.tan(fov*PI/360)*targetAspect/cam.aspect))
 }
 const near=.066+1.94*sat((cam.position.y-58)/25);
 if(cam.fov!==fov||cam.near!==near){cam.near=near;cam.fov=fov;cam.updateProjectionMatrix()}
 sky.position.copy(cam.position);updateLights();for(let fn of animated)fn();
 if(!compatibility.active||!compatibility.render()){optics.render(ms);markDraw()}
 updateCampusNames();Reunion.after();
 if(mode==='panel')refreshDevice();
 compatibility.sample(elapsed);updatePerf(ms,elapsed);prev=ms;guardFrameTime(elapsed)
}
const paintSoon=()=>new Promise(done=>requestAnimationFrame(()=>done()));
async function boot(){
 if(!init())return;
 const splash=$('#loading'),caption=$('#loading span');
 // 单次绘制小块纸张纤维，全屏不做噪声着色。
 try{
  const tile=document.createElement('canvas');tile.width=tile.height=116;
  const g=tile.getContext('2d'),tex=g.createImageData(116,116);
  for(let i=0,t=314159;i<tex.data.length;i+=4){
   t=(Math.imul(1664525,t)+1013904223)>>>0;
   tex.data[i]=48;tex.data[i+1]=28;tex.data[i+2]=11;tex.data[i+3]=t>>>24
  }
  g.putImageData(tex,0,0);splash.querySelector('.bookPaper').style.setProperty('--stock','url('+tile.toDataURL()+')')
 }catch{}
 const inkLine=splash.querySelector('.writing');
 const photos=Array.from(splash.querySelectorAll('.campusPrint')),bars=Array.from(splash.querySelectorAll('.folio i'));
 const trip=splash.querySelector('.tripValue'),digits=trip.querySelector('b');
 let visible=0,lastStage=0;
 function changePrint(index){
  if(index===visible||!photos[index])return;
  const previous=photos[visible];
  for(let i=0;i<photos.length;i++){
   photos[i].classList.toggle('frontPrint',i===index);
   photos[i].classList.toggle('arriving',i===index);
   photos[i].classList.toggle('oldPrint',photos[i]===previous);
   photos[i].setAttribute('aria-hidden',String(i!==index));
   bars[i].classList.toggle('currentPrint',i===index);
  }
  visible=index;
 }
 function phase(label,progress){
  let p=Math.max(0,Math.min(1,progress));
  const next=p>=.81?3:p>=.59?2:p>=.40?1:0;
  if(lastStage!==next){changePrint(next);lastStage=next}
  const val=String(Math.round(100*p));
  if(digits.textContent!==val){
   digits.textContent=val;
   trip.setAttribute('aria-valuenow',val);
   inkLine.style.strokeDashoffset=String(100-Number(val))
  }
  if(caption.textContent!==label)caption.textContent=label
 }
 // 分帧建模，沿用同样的顺序和随机种子，准备好首帧后再开放入口。
 const stage=async(label,progress)=>{
  phase(label,progress);await paintSoon();await new Promise(resolve=>setTimeout(resolve,0))
 };
 optics.init();phase('载入校园',.035);
 await Promise.all([document.fonts.load('42px Ink','重返附中').catch(()=>null),
  loadSurfaces((n,count)=>phase('载入校园',.035+.365*n/count))]);
 await stage('载入校园',.42);
 materials();siteMaterials();for(let k in M)M[k].userData.tag=k;
 await stage('绘制树影',.49);
 natureMat();makeSky();seed=32017;
 await stage('搭建长阶',.56);buildWest();
 await stage('搭建教学楼',.65);buildStudy();
 await stage('铺设山路',.73);buildMountain();flutter();
 await stage('计算光影',.81);optimizeWorld();
 await stage('展开地图',.89);setQuality(quality);setTime(1);setup();Kart58.init();Table62.init();
 if(compatibility.loadChoice()&&quality!==2){
  await stage('展开地图',.92);await compatibility.prepare();
 }
 await stage('打开校门',.96);
 $('#meter').hidden=!showFps;
 addEventListener('resize',()=>{resize();invalidate()});document.addEventListener('visibilitychange',invalidate);
 const openView=()=>{
  if(Reunion.inRoom())return;
  if(location.hash==='#meet'){Reunion.invited('');return}
  if(/^#room=\d{6}$/.test(location.hash)){Reunion.invited(location.hash.slice(6));return}
  const key=location.hash.slice(1),views={grove:197,winding:198,westpass:196,gallery:163,door:164,veranda:165,roads:166,fork:167,bathview:168,bridge:169,girlentry:170,bathdoor:171,earth:172,westhall:173,plateau:175,planview:176,levelwalk:177,retaining:178,dorms:179,approach:180,bydoor:181,endview:182,diningsteps:183,turnsteps:184,sportsstairs:185,blueplan:186,blueentry:187,sportsrise:188,sportsdown:189,wallfront:190,courtstairs:191,upperstairs:192,asphalt:193,rampfoot:194,hillwalk:195,zhixue:174,stepsview:159,farstairs:160,rockturn:161,downstairs:162,hillview:157,climb:158,hillbend:159,gate:155,entry:0,library:108,deck:154,arbor:156,pavilion:120,boys:151,path:152,dormsteps:153,dining:116,stairwell:64,ball:40,girls:143,pinkhill:144,turnroad:145,rock:146,wall:147,spur:148,routeplan:149,girlsdoor:150,platform:139,gym:140,curve:141,level:142,wing:133,clinic:134,facade:135,slope:136,crest:137,rotunda:138,junction:129,bend:130,eaststeps:131,eastgate:132,axis:122,music:123,stairs:124,steps:125,road:126,return:127,plan:128,approach:122,terrace:122,walkway:125};
  if(key==='table'){Table62.start();return}
  if(key==='kart'){Kart58.start(false);return}
  if(key==='letter'){openPanel('letter');return}
  if(key==='music'){openPanel('sound');return}
  if(key==='night'){
   enter(0,false);
   const x=-62,s=166,y=floorAt(x,s,24.84)[0];
   Object.assign(player,{x,s,y,viewY:y,yaw:(cam.aspect<.87?-.248:.099),pitch:.659,fly:false,grounded:true});
   setTime(3);Sound.period();invalidate();return
  }
  const campusViews35={
   yard41:[-10.676068, 192.810713, 49.68, -1.977462, -0.53, 59, 1.33333],
   stair41:[-34.549797, 177.921618, 34.26, 0.931538, -0.039, 76, 1.58],
   rise41:[-30.416611, 183.180683, 30.4, 1.946538, 0.19, 73, 1.58],
   inner41:[-24.669263, 181.716819, 36.19, -1.690462, 0.027, 69, 1.58],
   landing41:[-31.013984, 180.701622, 38.12, 0.102538, 0.053, 69, 1.58],
   check41:[-8.449139, 186.939496, 38.77, -1.752462, -0.03, 59, 1.58],
   upper41:[-12.761487, 190.427139, 45.54, -1.877462, -0.33, 66, 1.58],
   front41:[26.24, 176.17, 42.49, -1.71, -0.14, 61, 1.56],
   back41:[43.84, 200.88, 42.076, -1.61, -0.17, 61, 1.56],
   start41:[16.86, 175.21, 41.99, 1.49, -0.09, 71, 1.56],
   bend41:[36.37, 185.16, 42.076, 0, -0.158, 66, 1.56],
   roof41:[39.4, 188, 81.28, -0.036, -1.556, 51, 1.56],
   exit41:[33.66, 200.92, 41.99, 1.53, -0.112, 73, 1.56],
   cross41:[36.15, 190, 42.076, -0.1, -0.05, 66, 1.56],
   road41:[-36, 35, 16.5, 1.25, -0.67, 56, 1.28],
   entry40:[-54.232245, 183.507748, 26.54, 1.803334, 0.066, 62, 1.58],
   centre40:[-39.363511, 179.986505, 34.26, -1.338258, -0.046, 67, 1.58],
   arc40:[-49.298706, 182.339378, 34.26, 1.803334, -0.052, 72, 1.58],
   front40:[-63.320856, 185.660131, 26.54, 1.803334, 0.397, 71, 1.58],
   level40:[-57.96889, 184.392668, 34.26, 1.803334, 0.01, 59, 1.58],
   corner40:[-31.697143, 178.29426, 38.12, -1.330462, -0.061, 71, 1.58],
   out40:[-43.129349, 180.878338, 38.12, -1.338258, -0.063, 71, 1.58],
   wc40:[-45.496747, 180.688799, 34.26, 1.321538, -0.075, 78, 1.58],
   stair40:[-34.510361, 177.871172, 34.26, 0.974538, -0.046, 79, 1.58],
   rail40:[-26.715953, 176.025285, 34.26, 1.492538, -0.081, 74, 1.58],
   basin40:[-41.757322, 181.724944, 30.4, -0.087462, -0.174, 78, 1.58],
   long40:[-41.205458, 180.453549, 34.26, 1.803334, -0.056, 76, 1.58],
   day40:[-65.51, 160.3, 26.54, 0.257, 0.47, 78, 1.777778],
   court40:[24, 181, 40.25, -1.36, 0.052, 24, 1.777778],
   entry39:[-54.232245, 183.507748, 26.54, 1.803334, 0.066, 62, 1.58],
   centre39:[-39.363511, 179.986505, 34.26, -1.338258, -0.046, 67, 1.58],
   arc39:[-49.298706, 182.339378, 34.26, 1.803334, -0.052, 72, 1.58],
   front39:[-63.320856, 185.660131, 26.54, 1.803334, 0.397, 71, 1.58],
   level39:[-57.96889, 184.392668, 34.26, 1.803334, 0.01, 59, 1.58],
   corner39:[-31.697143, 178.29426, 38.12, -1.330462, -0.061, 71, 1.58],
   out39:[-43.129349, 180.878338, 38.12, -1.338258, -0.063, 71, 1.58],
   day39:[-65.51, 160.3, 26.54, 0.273, 0.513, 80, 1.777778],
   return39:[14.2, 189.8, 37.4, -1.57, -0.141, 64, 1.62],
   court39:[24, 181, 40.25, -1.36, 0.052, 24, 1.777778],
   roof38:[0, 188.5, 172, -3.141593, -1.570776, 32, 1.505],
   pass38:[-39.363511, 179.986505, 34.26, -1.338258, -0.046, 67, 1.58],
   balcony38:[-43.129349, 180.878338, 38.12, -1.338258, -0.063, 71, 1.58],
   entry38:[-54.232245, 183.507748, 26.54, 1.803334, 0.066, 62, 1.58],
   court38:[29.95, 188.47, 37.754, -1.59, -0.154, 62, 1.6],
   round38:[-61.04, 184.21, 33.21, 1.96, 0.112, 58, 1.48],
   stair38:[-18.61, 193.06, 30.54, -2.642, 0.162, 69, 1.54],
   class38:[-5.71, 201.01, 30.436, 1.51, -0.023, 66, 1.6],
   elm38:[12.965, 182.856, 26.53, -0.938, 0.179, 67, 1.6],

   seating:[-166.6253328,170.9193081,32.58,0.5891727,-0.783,44.7,1.1541555],
   seatwalk:[-165.9063928,179.4967626,16.82,0.9015723,-0.134,62,1.62],
   landing:[80.3179111,219.084952,41.717157,-.0940475,-.6828858,20.766975,934/386],
   crossing:[79,224.83,36.26,0,-.5,56,1.62],
   canteen2:[-168.1201021, 139.6497804, 29.62, 0.7414908, -0.21144, 39.818054, 1.508],
   meal:[-151.0728975, 156.4156032, 16.82, 0.823, 0.235, 62, 1.55],
   sunny:[-158.9767038, 168.8342483, 16.82, 1.987866, 0.056, 64, 1.55],
   overview:[-148.0376267, 137.4083117, 34, -0.075405, -0.53, 58, 1.58],
   washcourt:[-134.5304526, 134.1829669, 24.72, -0.9852865, -0.544, 58, 1.6],
   washplan:[-132.771755, 138.597114, 39.311227, -1.247654, -0.873285, 66, 1.5666667],
   sink:[-143.1945471, 141.6274325, 9.3, -0.2987997, -0.35, 57, 1.65],
   dishsteps:[-146.5987015, 145.5624208, 15.8, 3.3640515, -0.5802342, 73, 1.7],
   washdoor:[-152.7720883, 150.7479097, 10.13, -1.7737287, -0.066, 51, 1.6],
   hui:[-154.64298, 169.80718, 36.732719, -0.256948, -0.736446, 66.0, 1.5954509],
   tables:[-157.7707802, 177.7542622, 16.82, -0.300496, -0.044, 63, 1.65],
   eastbridge:[79, 197.8, 28.55, -1.076, 0.062, 61, 1.59],
   eastdeck:[78, 204.0135, 29.78, -1.57, 0.024, 65, 1.65],
   eastwing:[64.8, 197.45, 26.82, -0.835, 0.192, 60, 1.5],
   pines:[273.596906, 313.982729, 54.91, 1.530796, 0.156, 44, 1.47],
   highroad:[268.1528064, 312.3915725, 54.86, 1.4457963, 0.113, 53, 1.6],
   gatepost:[-171.1005053, 43.6701781, 1.59625, -0.38288, 0.12342, 66, 1.2851373],
   westward:[-179.2150371, 47.1159162, 1.64, -0.29, 0.432, 48, 1.65],
   fieldnet:[138.251248,191.990898,72.175454,.6923,-.150535,61.523064,1966/1259],
   netcorner:[298.80186,293.061919,58.2,.731706,-.361262,63,16/9]
  };
  if(Object.prototype.hasOwnProperty.call(campusViews35,key)){
   const walking=['pines','highroad','eastdeck','sink','tables','gatepost','westward','meal','sunny','crossing','seatwalk','balcony38','pass38','entry38','entry39','centre39','arc39','out39','corner39','entry40','centre40','arc40','out40','corner40','wc40','stair40','rail40','basin40','long40','front41','back41','start41','stair41','rise41','inner41','landing41','bend41','exit41','cross41'].includes(key);
   enter(walking?0:198,false);
   const [x,s,eye,yaw,pitch,lens,frameAspect]=campusViews35[key],y=walking?floorAt(x,s,eye-1.7)[0]:eye-1.7;
   Object.assign(player,{x,s,y,viewY:y,yaw,pitch,lens,frameAspect,fly:!walking,grounded:walking});
   startray.x=999;viewDirty=true;return
  }
  const edgeViews={
   gardenwall:[-63.891,56.831,13.027,-.38193,-.010996,66],
   fieldedge:[134,215,42,.62025,.05806,65],
   streetedge:[-15,-17,3.36,-.19,.07,68]
  };
  if(Object.prototype.hasOwnProperty.call(edgeViews,key)){
   enter(198,false);
   const [x,s,eye,yaw,pitch,lens]=edgeViews[key],y=eye-1.7;
   Object.assign(player,{x,s,y,viewY:y,yaw,pitch,fly:true,grounded:false,lens});
   startray.x=999;viewDirty=true;return
  }
  if(key==='flowerbed'){
   enter(0,false);
   const [x,s]=Gate.at(11.42,-3),[X,S]=Gate.at(12.73,-.86),y=ground(x,s);
   Object.assign(player,{x,s,y,viewY:y,yaw:Math.atan2(X-x,S-s),pitch:-.261,lens:47});
   startray.x=999;viewDirty=true;return
  }
  if(key==='jacaranda'||key==='avenue'||key==='driveway'){
   const crown=key==='jacaranda',inside=key==='driveway';
   enter(crown?198:0,false);
   const [x,s]=crown?Gate.at(26.43,-9.55):inside?Gate.at(23,drive(23).s-.9):Gate.at(20,roadAxis(20)-6*roadStretch(20));
   const [X,S]=crown?Gate.at(25.38,-9.22):inside?Gate.at(54,drive(54).s):Gate.at(1,roadAxis(1)+15*roadStretch(1));
   const y=crown?3.37:ground(x,s),yaw=Math.atan2(X-x,S-s),pitch=crown?.04:Math.atan2(ground(X,S)+(inside?.4:2.5)-y,Math.hypot(X-x,S-s));
   Object.assign(player,{x,s,y,viewY:y,yaw,pitch,fly:crown,grounded:!crown,lens:crown?34:inside?49:52});
   startray.x=999;viewDirty=true;return
  }
  if(key==='tofar'||key==='fromfar'){enter(160,false);fieldTour(key==='fromfar',farWalk);return}
  if(key==='toroad'||key==='fromroad'){enter(161,false);fieldTour(key==='fromroad',rockWalk);return}
  if(key==='sidewalk'||key==='sideback'){enter(164,false);fieldTour(key==='sideback',hallSideWalk);return}
  if(key==='courtwalk'||key==='courtdown'){enter(188,false);fieldTour(key==='courtdown',courtFlightsWalk);return}
  if(key==='bluewalk'||key==='blueback'){enter(188,false);fieldTour(key==='blueback',blueWalk);return}
  if(key==='dormwalk'||key==='dormback'){enter(177,false);fieldTour(key==='dormback',upperDormWalk);return}
  if(key==='bridgewalk'||key==='bridgeback'){enter(170,false);fieldTour(key==='bridgeback',bridgeWalk);return}
  if(key==='toboys'||key==='fromboys'){enter(152,false);fieldTour(key==='fromboys',boysWalk);return}
  if(key==='pergola'||key==='frompavilion'){enter(108,false);fieldTour(key==='frompavilion',arborWalk);return}
  if(key==='pink'||key==='backsteps'){enter(87,false);fieldTour(key==='backsteps',pinkWalk);return}
  if(key==='canteen'||key==='dormitory'){enter(148,false);fieldTour(key==='dormitory',toCanteen);return}
  if(key==='backroad'||key==='returnroad'){enter(10,false);fieldTour(key==='returnroad',upCampus);return}
  if(key==='flat'||key==='bath'){enter(139,false);fieldTour(key==='bath',acrossWalk);return}
  if(key==='ramp'||key==='downhill'){enter(136,false);fieldTour(key==='downhill',clinicWalk);return}
  if(key==='uphill'){enter(130,false);fieldTour(false,bendWalk);return}
  if(key==='walk'){enter(124,false);fieldTour(false,musicWalk);return}
  if(Object.hasOwn(views,key))enter(views[key],false)
 };
 addEventListener('hashchange',openView);
 if(window.__tryTT62)Table62.start();else if(firstLetter())openPanel('letter');else openView();
 onRefresh();phase('就绪',1);$('#enter').disabled=false;$('#loading').style.opacity=0;setTimeout(()=>{$('#loading').hidden=true},550);
}
boot().catch(e=>{$('#loading span').textContent='校园载入中断，请检查网络。';const retry=document.createElement('button');retry.textContent='重新载入';retry.onclick=()=>location.reload();$('#loading').append(retry);console.error(e)})

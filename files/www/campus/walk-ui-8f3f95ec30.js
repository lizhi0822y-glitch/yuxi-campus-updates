// 音轨损坏、音频不受支持或播放器缺失时，保留所有校园操作。
function campusAudio(method){
 try{globalThis.Music?.[method]?.()}catch(err){console.warn('背景音乐暂时不可用',err)}
}
const icons={
 letter:'M3.5 5h17A1.5 1.5 0 0 1 22 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17.5v-11A1.5 1.5 0 0 1 3.5 5ZM3 6l9 7 9-7',
 sun:'M2 17h20M6 21h12M6 14a6 6 0 0 1 12 0M12 2v3M2 6l2.3 2.3M22 6l-2.3 2.3M1 13h2M21 13h2',
 wave:'M2 11v3m4-8v12m4-16v20m4-14v9m4-13v16m4-10v4',
 image:'M3 4h18v16H3zM3 16l5-5 4 4 2-2 7 6M18 9a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.5',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 close:'M5 5l14 14M5 19 19 5',pause:'M8 5v14m8-14v14',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
 audio:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 run:'M16 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M5 13l3-5 5-1-3 7 5 2 2 6M13 7l3 5 5-2M10 14l-4 6H2',
 jump:'M4 20q0-14 8-14t8 8M15 12l5 3 3-5',down:'M12 3v17m-7-8 7 8 7-8'
};
function ico(n){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[n]+'"/></svg>'}
let origin='home',activePanel='',previousPanel='',message=[],hadLock=false;
const heads={letter:'致附中人',time:'时光设置',sound:'声音设置',quality:'画质设置',pause:'稍作停留',map:'校园地图',source:'漫游说明',memory:'课间'};
function soundIcon(){let on=Sound.enabled&&Sound.started;$('#audio').innerHTML=ico(on?'audio':'mute');$('#audio').setAttribute('aria-label',on?'关闭环境声':'开启环境声')}
function toggleFull(){
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{})
}
function enter(id=0,gesture=true){
 mode='play';origin='play';$('#overlay').hidden=$('#home').hidden=true;$('#hud').hidden=false;
 resetControls();teleport(id);Reunion.entered();resize();invalidate();if(gesture){if(Sound.enabled)Sound.start();campusAudio('action');soundIcon();grab()}
 tip(player.fly?(touch?'滑动看四周 · 点地图选择落脚点':'L 显示或隐藏楼名　·　WASD 飞行　·　M 地图') :touch?'左手摇杆移动，右手滑动看四周':'WASD 移动　·　鼠标环顾　·　E 互动　·　M 地图　·　Esc 暂停',4300)
}
function leave(){
 Reunion.leave();
 resetControls();mode=origin='home';activePanel='';$('#overlay').hidden=$('#hud').hidden=true;$('#home').hidden=false;resize();soundIcon();Sound.volume();campusAudio('action')
}
function openPanel(id){
 if(Table62.active())Table62.finish(false);
 if(Reunion.photo())Reunion.togglePhoto();
 if(id==='time'&&Reunion.inRoom())id='party';
 const overlay=$('#overlay');
 if(overlay.closing){overlay.closing.cancel();overlay.closing=null;overlay.inert=false}
 overlay.classList.toggle('letterView',id==='letter');
 overlay.classList.toggle('sealed',id==='letter');
 previousPanel=mode==='panel'&&activePanel==='pause'?'pause':'';
 if(mode!=='panel'){origin=mode;hadLock=cameraGrab}
 activePanel=id;mode='panel';resetControls();if(document.pointerLockElement)document.exitPointerLock();
 $('#overlay').hidden=false;$('#hud').hidden=true;
 if(origin==='home')$('#home').style.visibility='hidden';
 renderPanel();startray.x=999;invalidate();Sound.volume();campusAudio('action')
}
function closePanel(grabAgain=true){
 Reunion.closing(activePanel);
 const overlay=$('#overlay'),wasLetter=activePanel==='letter';
 if(wasLetter)clearLetterHash();
 if(previousPanel==='pause'){openPanel('pause');return}
 if(wasLetter&&overlay.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  // Let the gate come back into focus without delaying pointer lock or the music.
  overlay.inert=true;
  const end=overlay.animate([{opacity:1,backdropFilter:'blur(7px)'},{opacity:0,backdropFilter:'blur(0)'}],{duration:440,easing:'ease-in-out',fill:'forwards'});
  overlay.closing=end;
  end.onfinish=()=>{
   if(overlay.closing!==end)return;
   overlay.hidden=true;overlay.inert=false;overlay.closing=null;end.cancel()
  }
 }else overlay.hidden=true;
 $('#home').style.visibility='';mode=origin;activePanel='';invalidate();
 if(wasLetter&&mode==='home')$('#enter').focus({preventScroll:true});
 if(mode==='play'){$('#hud').hidden=false;if(grabAgain&&hadLock)grab();else if(!cameraGrab&&!touch)tip('按住鼠标拖动环顾 · Esc 暂停',2300)}
 soundIcon();Sound.volume();campusAudio('action')
}
function memory(n,a,b){message=[n,a,b];openPanel('memory')}
// 首次从正门打开，或主动点击信封时读信。带机位和路线的分享链接保留原有入口。
const letterKey='fuzhong-letter-unsealed-v1';
function firstLetter(){
 if(location.hash)return false;
 try{return localStorage.getItem(letterKey)!=='yes'}catch{return true}
}
function clearLetterHash(){
 if(location.hash==='#letter'){
  try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
 }
}
const letterPostmark=`<svg class="postmark" viewBox="0 0 185 102" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
   <g transform="rotate(-10 53 51)">
    <circle cx="53" cy="51" r="47" stroke-width="1.8"/>
    <circle cx="53" cy="51" r="43.6" stroke-width=".9"/>
    <path d="M15 49h76M17 68h72" stroke-width="1.4"/>
    <path d="M22 43l15-12 7 6 14-17 17 19 4-5 6 8M32 43l14-12 4 5 7-9 14 16" stroke-width="1.7"/>
    <circle cx="38" cy="23" r="3"/>
    <g stroke="none" fill="currentColor" text-anchor="middle">
     <text x="53" y="63" font-size="12.5" font-family="Georgia,serif" font-weight="bold" letter-spacing=".45">2020—2023</text>
     <text x="53" y="83" font-size="11" letter-spacing="3">玉溪</text>
     <circle cx="30" cy="78" r="1.6"/><circle cx="75" cy="78" r="1.6"/>
    </g>
   </g>
   <g stroke-width="1.45">
    <path d="M84 28q15-8 35 0t34 0 31 0M84 36q15-8 35 0t34 0 31 0M84 44q15-8 35 0t34 0 31 0M84 52q15-8 35 0t34 0 31 0"/>
   </g>
  </svg>`;
// Six paper surfaces around one horizontal hinge. The real letter is mounted only after opening.
const envelopeText=`
<button id="unseal" type="button" aria-label="拆开信封">
 <span class="mailBody" aria-hidden="true">
  <span class="mailBack"></span>
  <span class="mailInsert">
   <span class="letterTitle">致附中人<i>玉溪</i></span>
   <span class="insertRule"></span>
  </span>
  <span class="mailPocket">
   <svg viewBox="0 0 600 360" fill="none" preserveAspectRatio="none">
    <defs>
     <linearGradient id="mailL" x1="0" y1=".2" x2=".94" y2=".64"><stop stop-color="#f2e2c2"/><stop offset=".58" stop-color="#efe0bd"/><stop offset="1" stop-color="#d9bd90"/></linearGradient>
     <linearGradient id="mailR" x1="0" y1=".3" x2="1" y2=".47"><stop stop-color="#d4b98e"/><stop offset="1" stop-color="#f2e6cd"/></linearGradient>
     <linearGradient id="mailFloor" x1=".3" y1="0" x2=".72" y2="1"><stop stop-color="#f1e0bc"/><stop offset=".54" stop-color="#f9f0d8"/><stop offset="1" stop-color="#ead9b8"/></linearGradient>
     <linearGradient id="landFade" x1="0" x2="1" y1=".45" y2=".6"><stop stop-color="#fff"/><stop offset=".62" stop-color="#eee"/><stop offset="1" stop-color="#000"/></linearGradient>
     <mask id="landMask"><path d="M0 235H435V360H0Z" fill="url(#landFade)"/></mask>
    </defs>
    <path d="M0 0L343 205 0 360Z" fill="url(#mailL)"/>
    <path d="M600 0L258 204 600 360Z" fill="url(#mailR)"/>
    <path d="M0 0L343 205M600 0L258 204" stroke="#fffae9" stroke-width="3"/>
    <path d="M0 360L278 155Q300 139 322 155L600 360" stroke="#a38a64" opacity=".32" stroke-width="6"/>
    <path d="M-2 360L277 157Q300 141 323 157L602 360Z" fill="url(#mailFloor)" stroke="#fff8e5" stroke-width="2"/>
    <path d="M0 359H600" stroke="#d2b997" stroke-width="2"/>
    <g mask="url(#landMask)" fill="#425e57">
     <path d="M0 300L24 286l13 3 27-22 8 3 11-8 10 1 14-10 10 7 3-2 8 5 12-5 17 5 18 12 20 6 16-5 18 10 26 4 19 15 30-9 19 6 39 18 74 17v40H0Z" opacity=".085"/>
     <path d="M0 292l28-9 27 4 14 10 16 2 11 10 26-7 25-12 7 1 15-7 10 2 10-5 14 2 20 11 13 5 13 11 13 1 12 8 12 1 19 7 35-10 35 7 58 17 3 25H0Z" opacity=".1"/>
     <path d="M0 311l29-4 17 4 12-3 21 5 25-1 27 5 30-3 27-9 20 4 18 12 17 3 18 9 37 3 32 10 86 6v21H0Z" opacity=".135"/>
     <g opacity=".31" stroke="#425e57" stroke-width="1.25" fill="none" stroke-linejoin="round">
      <path d="M0 351l21-1V317h57v-5h69v28h11v-21h60v31l39-2M22 321h56v-5h68M158 323h60M78 319v31m68-10v10m12-10v10M0 355q133-9 277-1"/>
      <path d="M25 326h49m-49 6h49m-49 6h49m-49 6h49m8-22h60m-60 6h60m-60 6h60m-60 6h60m-60 6h60m20-18h52m-52 6h52m-52 6h52m-52 6h52" stroke-width="2.8" stroke-dasharray="6 3"/>
      <path d="M101 312v-6h22v6m-10-6v-8m-7 0h14M35 317v-3h8v3M176 319v-5h7v5M17 352l22 1"/>
      <path d="M260 266q5 0 9 5 3-7 10-8m5-13q4 0 6 3 3-5 8-5m-39-3q3 1 5 3 2-4 6-5" stroke-width="1.55" stroke-linecap="round"/>
     </g>
     <g opacity=".39">
      <path d="M-3 331l7-15 5 2 2 8 4-24 5 23 4-4 4 9 1 10 9 2 9-2 8-7 6 5 5-2 7 7 6-4 4 3 5-9 6 4 4 10 8-6 7 1 5 4 12-3 3-12 5 6 3-2 4-19 6 25 5-5 7 6 6-4 7 9 4-5 7-7 6 4 5 1 6 3 6-1 5-22 5 13 5 10 3-15 5 10 6-1 4 5 14 3 15 3 26 4 18 4-2 15H0Z"/>
      <path d="M333 355l5-22 5 22 8-29 4 29 5-21 6 19 9-8 6 6 9 2 29 5-80 6Z"/>
     </g>
    </g>
   </svg>
   ${letterPostmark}
  </span>
  <span class="mailLid">
   <span class="lidOutside">
    <svg viewBox="0 0 600 360" preserveAspectRatio="none">
     <defs>
      <linearGradient id="foldFace" x1="0" x2=".25" y1=".96" y2="0"><stop stop-color="#e5cd9e"/><stop offset=".43" stop-color="#f6e9cc"/><stop offset="1" stop-color="#fff7e6"/></linearGradient>
     </defs>
     <path d="M0 0H600Q600 7 591 14L319 210Q300 224 281 210L9 14Q0 7 0 0Z" fill="url(#foldFace)" stroke="#fdf5dc" stroke-width="2"/>
     <path d="M10 2l274 197q16 11 32 0L590 2" fill="none" stroke="#b69766" stroke-width="1" opacity=".6"/>
    </svg>
    <span class="letterTitle">致附中人<i>玉溪</i></span>
   </span>
   <span class="lidInside"></span>
  </span>
  <svg class="mailWax" viewBox="0 0 108 108">
   <defs>
    <linearGradient id="rubric" x1=".14" y1="0" x2=".79" y2="1">
     <stop stop-color="#812415"/><stop offset=".16" stop-color="#d4654b"/><stop offset=".24" stop-color="#a23820"/><stop offset=".52" stop-color="#8e2316"/><stop offset=".8" stop-color="#b94228"/><stop offset="1" stop-color="#62190d"/>
    </linearGradient>
    <radialGradient id="waxLight" cx=".35" cy=".22" r=".8">
     <stop stop-color="#c45138"/><stop offset=".74" stop-color="#a03321"/><stop offset=".92" stop-color="#942514"/><stop offset="1" stop-color="#c55836"/>
    </radialGradient>
    <path id="waxRim" d="M54 5C62 5 64 1 71 6Q76 9 82 11C87 12 90 22 94 25C101 28 100 38 102 42C108 53 102 57 102 64C102 73 98 75 95 82Q90 94 82 93C73 94 75 101 63 102C55 101 52 106 44 102L32 99Q21 98 17 87C15 83 7 82 8 74L4 60C1 54 7 46 6 40Q5 32 14 29C18 26 17 16 24 14L38 9Q44 4 54 5Z"/>
    <path id="waxMountain" d="M23 62l14-12 7 5 14-18 17 19 4-4 6 10M34 62l12-11 5 6 7-10 12 15M34 69h39M45 38a3.3 3.3 0 1 0 0 .01Z" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
   </defs>
   <use href="#waxRim" y="2.1" fill="#691c15"/><use href="#waxRim" fill="url(#rubric)" stroke="#8f3020" stroke-width=".9"/>
   <path d="M9 53Q6 42 11 36M17 29Q20 16 31 14M42 10Q49 7 55 9M78 93Q90 91 92 81" fill="none" stroke="#ffb396" stroke-opacity=".48" stroke-linecap="round" stroke-width="2"/>
   <circle cx="54" cy="54" r="42" fill="#6c1c10"/><circle cx="54" cy="54.3" r="40.2" fill="url(#waxLight)" stroke="#cf563a" stroke-width="1.5"/>
   <circle cx="54" cy="54.5" r="35.5" fill="none" stroke="#7a200f" stroke-width="2.1"/><circle cx="54" cy="53.7" r="35.2" fill="none" stroke="#e5845e" stroke-width="1.15"/>
   <use href="#waxMountain" y="1.4" stroke="#6b180c" stroke-width="3.7"/><use href="#waxMountain" stroke="#eca074" stroke-width="2.25"/>
  </svg>
 </span>
 <span class="mailPrompt">拆开信封</span>
</button>`;

function readyEnvelope(p){
 const button=$('#unseal');
 button.focus({preventScroll:true});
 button.onclick=()=>{
  if(button.classList.contains('unsealing'))return;
  button.classList.add('unsealing');
  button.setAttribute('aria-disabled','true');
  function read(){
   if(mode!=='panel'||activePanel!=='letter'||!button.isConnected||$('#unseal')!==button)return;
   $('#overlay').classList.remove('sealed');
   p.innerHTML=letterText;
   const sheet=$('.letterSheet');
   sheet.prepend($('#close'));
   $('#letterDone').onclick=()=>closePanel();
   sheet.focus({preventScroll:true});
   try{localStorage.setItem(letterKey,'yes')}catch{}
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){read();return}
  // Only this click starts opening. Closing or replacing the dialog interrupts it.
  const body=button.querySelector('.mailBody');
  const motion=body.getAnimations?.().find(a=>a.animationName==='emptyEnvelope');
  if(motion)motion.finished.then(read,()=>{});
  else read()
 }
}

const letterText=`
<section class="letterSheet" tabindex="0" aria-label="信件正文">
 <div class="letterHead" aria-hidden="true">
  <div class="letterTitle">致附中人<i>玉溪</i></div>
  ${letterPostmark}
 </div>
 <p class="salute">你好，欢迎回到附中。</p>
 <p>我是玉溪师院附中2023届的一名毕业生。你眼前的这座校园，是我凭借记忆和影像资料，一点一点还原出来的，时间停留在2020年的秋天至2023年的夏天。</p>
 <p>长江后浪推前浪，如今的附中学子早已遍布天南海北，我们也各自奔赴了不同的人生。</p>
 <p>不知道你是否还记得，清晨匆忙走过的大台阶，课间倚着栏杆吹过的风，放学后洒满夕阳的走廊，还有那个曾经坐在你身旁的人。</p>
 <p>那时的我们总盼着下课，盼着放假，盼着毕业，盼着去看看外面更大的世界。可直到后来才发现，原来那些再普通不过的日子，竟是往后许多年里，想回也回不去的青春。</p>
 <blockquote>那时只道是寻常。</blockquote>
 <p>制作这个程序的初衷很简单，就是想让大家在某个想念高中生活的瞬间，依然能够推开附中的校门，沿着熟悉的路，再走一遍自己的青春。</p>
 <p>毕业已有些年头，记忆难免会有模糊的地方，校园的还原也仍有许多不足。如果你手中还保留着当年的照片、视频，或是发现了与记忆不符的地方，欢迎通过邮箱联系我。我会不定期更新，让这座承载着我们共同回忆的校园更加完整。</p>
 <a class="letterAddress" href="mailto:1970239232@qq.com">${ico('letter')}1970239232@qq.com</a>
 <p>最后，祝各位附中人前程似锦，万事胜意。</p>
 <p class="farewell">无论后来我们走了多远，这里永远为你留着一扇校门。</p>
 <div class="signature">长青</div>
</section>
<button id="letterDone" type="button">好久不见，附中</button>`;
function addLetterButtons(){
 for(const tools of $$('.toptools')){
  const envelope=document.createElement('button');
  envelope.type='button';
  envelope.dataset.icon=envelope.dataset.panel='letter';
  envelope.title='致附中人';envelope.setAttribute('aria-label',envelope.title);
  tools.insertBefore(envelope,tools.querySelector('#audio')||tools.firstElementChild)
 }
}

function prepareUI(){
 addLetterButtons();
 campusAudio('restore');
 for(let e of $$('[data-icon]'))e.insertAdjacentHTML('afterbegin',ico(e.dataset.icon));
 $('#enter').onclick=()=>enter(0);$('#overlook').onclick=()=>enter(74);$('#close').onclick=()=>closePanel();
 $('#overlay').onclick=e=>{if(e.target===$('#overlay')&&!e.target.classList.contains('sealed'))closePanel()};
 $('#audio').onclick=()=>{Sound.enabled=!(Sound.started&&Sound.enabled);soundIcon()};
 if(document.fullscreenEnabled)$('.full').onclick=toggleFull;else $('.full').hidden=true;
 document.addEventListener('click',e=>{let b=e.target.closest('[data-panel]');if(b)openPanel(b.dataset.panel)});
 soundIcon()
}
function refreshDevice(){
 if(activePanel!=='quality'||!$('#drawInfo'))return;
 $('#drawSize').textContent=compatibility.size.join(' × ');
 $('#drawInfo').textContent=(fileVersion?'离线单文件':'在线联机版')+' · '+drawLabel()+(fps>0?' · 上次采样 '+Math.round(fps)+' FPS':'');
 $('#gpuModel').textContent=deviceLabel||'浏览器未提供显卡名称';
 if($('#fastCPU'))$('#fastCPU').checked=compatibility.requested
}
function renderPanel(){
 let id=activePanel,html='',p=$('#inside');$('#pt').textContent=id==='memory'?message[0]:heads[id];
 $('#pane').classList.toggle('wide',id==='map');
 $('#pane').classList.toggle('lobby52',id==='lobby52');
 $('#pane').classList.toggle('room52',id==='party');
 if(id==='party'||id==='lobby52'){if(p.contains($('#close')))$('#pane header').append($('#close'));$('#pane').scrollTop=0;Reunion.panel(id,p);return}
 if(id==='pause'){
 html=`<button id="back" class="cta">继续漫游</button><div class="grid"><button data-panel="map">校园地图</button><button id="fly">${player.fly?'回到地面':'自由飞行'}</button><button data-panel="time">时光设置</button><button data-panel="sound">声音设置</button><button data-panel="quality">画质设置</button><button data-panel="source">漫游说明</button><button data-panel="letter">致附中人</button>${document.fullscreenEnabled?'<button id="fs">切换全屏</button>':''}<button data-panel="party">${Reunion.inRoom()?"我的房间":"角色与视角"}</button><button id="homebtn">${Reunion.inRoom()?"离开房间":"回到封面"}</button></div><p class="note">${touch?'左侧摇杆移动，右侧滑动环顾。点跑步切换速度，轻点跳跃，飞行时按住升降键。':'WASD 移动　鼠标或方向键环顾<br>Shift 奔跑　空格跳跃　E 互动<br>F 飞行　空格上升　C 下降　M 地图'}</p>`
 }
 if(id==='time'){
 html='<div class="grid">'+times.map((a,i)=>`<button class="timeopt ${period===i?'on':''}" aria-pressed="${period===i}" data-period="${i}" style="background:linear-gradient(150deg,${a[2]}ee,${a[3]}84)">${a[0]}<small>${a[1]}　${['薄雾','晴朗白天','落日','夜灯'][i]}</small></button>`).join('')+'</div><p class="note">切换后保留当前位置。</p>'
 }
 if(id==='quality'){
 const choice=(key,labels,value)=>'<div class="trio">'+labels.map((name,i)=>`<button class="${value===i?'on':''}" data-${key}="${i}" aria-pressed="${value===i}">${name}</button>`).join('')+'</div>';
 html='<div class="rowTitle">场景细节</div>'+choice('quality',['流畅','高清','极致写实'],quality)+'<small class="explain">'+['精简远处细节，保留近景纹理和阳光投影。','显示石材凹凸、柔和树影和窗中倒影。','启用物理材质、天空环境光、接触阴影与近景草叶。适合独立显卡，耗电较高。'][quality]+'</small>'+
 `<div class="rowTitle">渲染分辨率<span id="drawSize">${compatibility.size.join(' × ')}</span></div>`+
 choice('clarity',['推荐','省电','原生'],clarity)+
 '<small class="explain">'+['优先保留近景。持续卡顿时逐步减少远景和像素，严重卡顿时临时切到高清。','减少像素数量，适合持续发热或卡顿时使用。','锁定当前画质和屏幕分辨率，最高约 830 万像素。'][clarity]+'</small>'+
 `${quality!==2&&compatibility.can?`<label class="fpsLabel">使用 CPU 兼容绘制<input id="fastCPU" type="checkbox" ${compatibility.requested?'checked':''}></label><small>走动卡顿时自动比较两种绘制方式。手动选择会在本机保存。点击下方流畅模式可恢复自动判断。</small>`:''}<label class="fpsLabel">漫游时显示帧率<input id="showFPS" type="checkbox" ${showFps?'checked':''}></label><small id="drawInfo"></small><small id="gpuModel"></small><button id="smooth" class="wideBtn">一键切到流畅模式</button>`

 }
 if(id==='sound'){
 html=(globalThis.Music?.panel||'<p>背景音乐暂时不可用，可继续漫游。</p>')+`<label>环境声<input id="total" type="checkbox" ${Sound.enabled?'checked':''}></label><label>环境音量<input type="range" min="0" max="1" step=".01" id="vol" value="${Sound.level}"></label><hr style="border:0;border-top:1px solid var(--line)">`+Sound.tags.map((a,i)=>`<label>${a}<input type="checkbox" data-aud="${i}" ${Sound.toggles[i]?'checked':''}></label>`).join('')+'<small>朗读和广播采用合成人声，其他环境声由程序生成。广播在晚自习时段播放。</small>'
 }
 if(id==='memory')html=`<div style="font-family:var(--song);line-height:2"><strong>${message[1]}</strong><p>${message[2]}</p></div>`;
 if(id==='source'){
 html=`<strong>沿百花大道上山</strong><p>进校门后登上中央长阶，绕过浮雕浅池，穿过主楼，走上西侧台阶。沿坡上行，左手边是男生宿舍，右手边是至学楼。过了长阶顶的岔口，沿黄色中线走到坡顶，就到了后山足球场。</p>
 <p><strong>从下操场出发</strong></p><p>面对艺体楼，沿挡墙向右找楼梯。顺着至学楼旁的长阶一直上行，到百花大道右转。从至学楼东门横穿长阶平台，可沿山腰路绕过球场东端，接到菱形护坡上方。</p>
 <p><strong>从图书馆走到至学楼</strong></p><p>从校门沿围墙上行，经过教师宿舍楼下的校医院，在下操场左下角转弯。图书馆和白顶乒乓球馆之间的路，通向进校时见到的黄色主楼背面。</p>
 <p>V 切换人称，滚轮调节跟随距离。H 挥手，R 打开房间或换角色。P 合影时拖动环绕，回车保存，P 退出。</p>
 <p>按 M 打开地图，可以选一条路线自动走，也能直接选地点。按 WASD 随时接管，Shift 加速，空格跳跃，拖动鼠标或按方向键转头，F 切换飞行，飞行时用空格和 C 升降。按 Esc 暂停。</p>
 <p><strong>复原依据</strong></p><small>校园轮廓、路网和建筑朝向参考了手绘标注的卫星图、航拍和地面照片。台地高差、楼距、楼梯级数和部分建筑外观为目测估算，未做现场测绘。室内、环境声和校外街区为艺术补充。树木与部分表面材质来自 <a href="https://polyhaven.com/license" target="_blank" rel="noopener">Poly Haven · CC0</a>。</small>`
 }
 if(id==='letter')html=envelopeText;
 if(id==='map')html=mapPanel();
 if(id==='sound'&&Reunion.inRoom())html='<button class="cta" data-panel="party">房间时光与音乐</button>'+html;
 // Let the close control scroll with the paper so it never obscures a line on a phone.
 if(p.contains($('#close')))$('#pane header').append($('#close'));
 p.innerHTML=html;$('#pane').scrollTop=0;
 if(id==='letter')readyEnvelope(p);
 if(id==='pause'){
 $('#back').onclick=()=>{hadLock=true;closePanel()};
 $('#homebtn').onclick=leave;$('#fly').onclick=()=>{closePanel();fly()};if($('#fs'))$('#fs').onclick=toggleFull
 }
 if(id==='time')for(let b of $$('[data-period]'))b.onclick=()=>{setTime(+b.dataset.period);Sound.period();closePanel()};
 if(id==='quality'){
 refreshDevice();
 $('#smooth').onclick=()=>{
  clarity=0;setQuality(0);compatibility.recommend();
  if(!slow){budgetStep=1;resize()}
  storeDisplay();renderPanel()
 };
 for(let b of $$('[data-quality]'))b.onclick=()=>{if(quality!==+b.dataset.quality){setQuality(+b.dataset.quality);storeDisplay();renderPanel()}};
 for(let b of $$('[data-clarity]'))b.onclick=()=>{if(clarity!==+b.dataset.clarity){clarity=+b.dataset.clarity;budgetStep=0;resize();storeDisplay();renderPanel()}};
 if($('#fastCPU'))$('#fastCPU').onchange=e=>{compatibility.toggle(e.target.checked);startray.x=999;renderPanel()};
 $('#showFPS').onchange=e=>{showFps=e.target.checked;$('#meter').hidden=!showFps;storeDisplay()};
 }
 if(id==='sound'){
 campusAudio('bind');
 $('#total').onchange=e=>Sound.enabled=e.target.checked;
 $('#vol').oninput=e=>{Sound.level=+e.target.value;Sound.enabled=Sound.level>0;$('#total').checked=Sound.enabled};
 for(let e of $$('[data-aud]'))e.onchange=()=>{Sound.toggles[+e.dataset.aud]=e.checked;if(Sound.enabled)Sound.start();Sound.volume()}
 }
 if(id==='map'){
 drawMap();
 for(let el of $$('[data-path]'))el.onclick=()=>{mapRoute=Number(el.dataset.path);drawMap()};
 for(let [key,reverse] of [['#climb',false],['#descend',true]])$(key).onclick=()=>{
  previousPanel='';closePanel(false);resetControls();fieldTour(reverse,journeys[mapRoute][1])
 };
 for(let e of $$('[data-go]'))e.onclick=()=>{teleport(+e.dataset.go);previousPanel='';closePanel();if(player.fly)tip(touch?'已进入飞行，右下角可升降，点地图可回到地面。':'L 楼名　·　空格上升　·　C 下降　·　M 地图',4000)}
 }
}
let mapRoute=0;
const journeys=[
 ['食堂到转角女宿',pinkWalk,'二食堂','至学楼岔口','沿白墙登上长阶，中段右转可去女宿。继续上到女宿短边尽头，沿楼边平走到至学楼岔口。'],
 ['木廊旁石阶',libraryWalk,'下操场西口','图书馆','从下操场走到紫花木廊，在白栏杆起点左转，上石阶后沿平台走到图书馆门前。'],
 ['澡堂到球馆',acrossWalk,'澡堂','乒乓球馆','从澡堂门口横穿二层平台，沿铺砖路直接走进球馆。'],
 ['澡堂侧下阶',toCanteen,'澡堂侧平台','二食堂','从澡堂一侧的平台往二食堂方向走，穿过护栏间的横路，到长阶中段左转下楼。'],
 ['黄楼两段楼梯',yellowWalk,'黄楼穿楼口','长阶上平台','出黄楼上第一段楼梯，右边就是球馆入口。穿过二层平台，直上第二段到至学楼前广场。'],
 ['音乐楼旁长阶',musicWalk,'音乐楼西侧','至学楼','从图书馆与音乐楼之间往上走，经过乒乓球馆东侧，沿长阶直走，穿过广场进入至学楼正门。'],
 ['下阶进球馆',hallWalk,'长阶上平台','乒乓球馆','面向黄楼下台阶，右手边是澡堂。下到二层平台后左转，从短边正门平走进馆。'],
 ['图书馆后巷',westWalk,'学校正门','至学楼','经过校医院，沿下操场左边上坡，穿过图书馆和乒乓球馆之间的路。'],
 ['二食堂上行',bathWalk,'二食堂后门','宿舍上山路','从长阶中段转向澡堂，经过乒乓球馆旁的大台阶，上广场后沿主路向男生宿舍走。'],
 ['东侧斜弯路',bendWalk,'广场东侧','山腰路','从体育馆旁上来，沿绿坡斜向右上方走，在东侧长阶的上层平台与横路交会，继续向东。'],
 ['体育馆旁公路',artsWalk,'两楼间坡道','至学楼中庭','沿音乐楼和体育馆之间的公路上坡，右下方是体育馆西门，沿广场右侧转弯，从至学楼东门走进中庭。'],
 ['中庭西口',studyWalk,'楼前广场','宿舍上山路','穿过至学楼门厅，在中庭左转，出西口后沿男生宿舍一侧上山。'],
 ['山腰环路',valleyWalk,'至学楼中庭','百花大道岔口','从东门穿过长阶平台，沿低处弯路绕过球场东端，接菱形护坡上方。'],
 ['百花大道',gateWalk,'学校正门','后山足球场','穿过黄色主楼，从男生宿舍和至学楼之间上山。'],
 ['操场长阶',fieldWalk,'下操场','后山足球场','沿体育馆东侧上行，蓝场入口在右手边。直走上长阶，过至学楼东门路口后继续上山。'],
 ['校门弯坡',gateDrive,'学校正门','下操场','从门内沿校墙上行。左手边是校医院，右手边是聂耳东路。'],
 ['食堂间连梯',diningLinkWalk,'一食堂','二食堂','面对一食堂，登上右手边的外楼梯，从二层平台沿护坡边上台阶，左转到二食堂。'],
 ['木廊到阅亭',arborWalk,'下操场西口','阅亭','在紫花木廊旁登上图书馆石阶，左转穿过花架。沿右侧木椅走到阅亭，亭后是校医院。'],
 ['校门外下坡',hillStreetWalk,'校门口','下坡路','左手是停车场，右手是拱窗楼。沿蓝花楹树下的聂耳东路走下坡。'],
 ['登高望远',ridgeWalk,'百花大道岔口','护坡上方','从球场入口旁的岔路往上走，在菱形护坡顶俯看跑道。'],
 ['至学楼后坡',upCampus,'转角女宿岔口','百花大道岔口','从转角女宿与至学楼之间起坡，沿着弯道经过至学楼背后和男生宿舍，直到百花大道岔口。'],
 ['校医院后坡',clinicWalk,'操场西口','图书馆平台','从阅亭下方沿沥青路上坡。左手是校医院背面的绿篱，右手是石墙。快到坡顶时右转，走上图书馆平台。'],
 ['男宿近梯',boysWalk,'上山公路','男生宿舍','从路口走到石墙脚下，沿墙边直梯上行。到顶向左转，走到门前。'],
 ['男宿远梯',farWalk,'半坡路口','男生宿舍','从两处石阶之间出发，沿公路往上，从树带后面的短梯上楼前走道，向左走到门口。'],
 ['善字石路口',rockWalk,'至学楼西端','男宿上坡路','从至学楼西端绕过善字石，沿支路转入上山路。男生宿舍的两处石阶都在左边。'],
 ['侧门进球馆',hallSideWalk,'音乐楼旁长阶','乒乓球馆','上到长阶中段，左转走进乒乓球馆。'],
 ['女宿到二食堂',bridgeWalk,'女生宿舍','二食堂','从女宿门前的平地沿楼边直走，到尽头左转下长阶，经过澡堂岔口到二食堂。'],
 ['平进蓝色半场',blueWalk,'体育馆东侧','蓝色半场','沿体育馆和绿色球场之间的主阶上行，到蓝色半场这一层，在平台右转进场。'],
 ['穿过女宿平台',upperDormWalk,'女宿上层平台','二食堂','从树带后一直走，经过两栋女生宿舍。走到路的尽头，左转沿石墙和白墙之间的长阶下到二食堂。'],
 ['走完球场长阶',courtFlightsWalk,'体育馆旁阶下','教学区路口','沿着体育馆旁的石阶上行，穿过蓝色半场前的横向平台，再一口气上到教学区路口。'],
];
const placeGroups=[
 ['校医院与图书馆',[193,194,195,136,137,134,135]],
 ['体育馆与蓝场长阶',[191,188,192,187,189,185,186]],
 ['女宿门前与食堂长阶',[179,180,181,183,184,182,190,175,176,177,178]],
 ['至学楼与生活区',[174,163,173,164,165,168,171,169,170,166,167,172]],
 ['男宿坡道与石阶',[159,152,153,160,161,162,151,157,158]],
 ['校门与木廊',[155,154,156]],
 ['女生宿舍与长阶',[143,150,148,144,147,149,145,146]],
 ['黄楼后与体育馆',[196,139,140,142,141,138]],
 ['至学楼与长阶',[133,129,130,131,132,122,123,124,125,126,127,128]],
 ['沿途新景',[197,198,120,6,115,121,117,116,118,119,20,41]],
 ['校园布局',[111,74,107,106,99,100,87,78,63,76,32,67,66,30,62,70]],
 ['至学楼与两侧出口',[83,85,86,43,84,57,64,61,60,68,79,38,11,16,27,45,46,4,5]],
 ['校门与生活区',[112,113,114,105,102,103,104,0,93,96,97,101,94,92,28,95,80,81,82,88,89,3,7,75,69,35,36,90,8,72,73,77,18,34,21,39,1,2,37,17,23]],
 ['下操场与球场',[108,109,110,98,91,19,44,47,42,31,9,25,26,33,40,13,29,24,65]],
 ['上山与后山',[48,49,50,15,10,54,59,58,12,51,53,56,52,71,55,14,22]]
];
function mapPanel(){
 return '<div class="layout"><div class="routeMap"><canvas id="map" width="1250" height="736" aria-label="校园路线示意，金线表示当前选择的步行路线"></canvas>'+
 '<div class="routeTabs">'+journeys.map(([n],i)=>'<button data-path="'+i+'">'+n+'</button>').join('')+'</div>'+
 '<div class="routeSummary"><div><strong id="routeLabel"></strong><div id="routeInfo"></div></div><div class="route"><button id="climb">出发 →</button><button id="descend">反向走</button></div></div></div>'+
 '<div class="mapList"><div class="mapHere"><span>快速前往</span><small>当前位置　'+positionName(player)+'</small></div><div class="mapScroll">'+
 placeGroups.map(([title,ids])=>'<h3>'+title+'</h3><div class="places">'+ids.map(i=>'<button data-go="'+i+'">'+points[i][0]+'</button>').join('')+'</div>').join('')+
 '</div></div></div>'
}
function drawMap(){
 const canvas=$('#map'),g=canvas.getContext('2d'),[name,path,start,end,desc]=journeys[mapRoute];
 for(let b of $$('[data-path]'))b.setAttribute('aria-pressed',+b.dataset.path===mapRoute);
 $('#routeLabel').textContent=start+'  →  '+end;
 $('#routeInfo').textContent=desc;
 const around=path===courtFlightsWalk||path===upperDormWalk||path===blueWalk||mapRoute<11||path===hallSideWalk||path===bridgeWalk||path===gateDrive||path===diningLinkWalk||path===arborWalk||path===clinicWalk||path===hillStreetWalk;
 const dormArea=[boysWalk,farWalk,rockWalk].includes(path);
 const uv=dormArea?([x,s])=>[622+8.92*(x+21),371-8.92*(s-222)]:path===hillStreetWalk?([x,s])=>[761+2.666*x,708-2.666*s]:around?([x,s])=>[665+3.071*x,757-3.071*s]:([x,s])=>[448+2.09*(x*.992198+s*.124675),688-2.09*(s*.992198-x*.124675)];
 g.lineJoin='round';g.lineCap='round';
 function stroke(P,c,w,fill=false){
  g.strokeStyle=c;g.fillStyle=c;g.lineWidth=w;g.beginPath();for(let p of P)g.lineTo(...uv(p));if(fill){g.closePath();g.fill()}else g.stroke()
 }
 function rect(x,s,w,d,c,a=0,frame){
  let f=survey(x,s,a);
  stroke([[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,j])=>{let p=f.at(k*w*.5,j*d*.5);return frame?frame.at(...p):p}),c,1,true)
 }
 function dot(p,r,c){
  g.beginPath();g.arc(...uv(p),r,0,TAU);g.fillStyle=c;g.fill()
 }
 const land=g.createLinearGradient(145,0,730,736);land.addColorStop(0,'#1e4437');land.addColorStop(.7,'#415c48');land.addColorStop(1,'#294536');g.fillStyle=land;g.fillRect(0,0,1250,736);
 for(let j=0;j<27;j++){
  g.lineWidth=1.8;g.strokeStyle='#d3e0c115';g.beginPath();
  for(let i=0;i<170;i++){let u=i*.038,r=130+23*j+13*Math.sin(u*4-j*.231)+6*Math.cos(11*u-.342*j);g.lineTo(937+r*1.28*Math.cos(u),138+r*.82*Math.sin(u))}g.stroke()
 }
 const cream='#c4b599',roof='#ebe0c5',pave='#64705e',road='#b8b194';
 rect(-14,56,167,106,pave,0,Gate);rect(-48,124,64,100,pave);
 rect(8,153,148,55,pave);rect(36+zhiDX+zhiExtension/2,188,80+zhiExtension,39,pave);rect(77,84,181,98,pave);rect(22,60,103,50,'#8c9080');
 const curb=[...Array.from({length:56},(_,j)=>Gate.at(-203+5*j,roadAxis(-203+5*j))),...eastRoadMap()];
 stroke(curb,'#233429',24);stroke(curb,'#829888',13);
 stroke(westMapFork(),'#a3ad9e',5);
 stroke(westMapCross(),'#829888',14);
 const lot=gateParking;
 rect((lot.left+lot.right)/2,(lot.front+lot.rear)/2,lot.right-lot.left,lot.front-lot.rear,'#798b88',0,Gate);
 for(const [l,r] of lot.drives){
  const x=(l+r)/2;
  stroke([Gate.at(x,roadAxis(x)),Gate.at(x,-38)],'#8e9e98',8)
 }
 for(let x=-42.42;x<10.3;x+=2.63){
  for(let s of [-35,-46.2])stroke([Gate.at(x,s),Gate.at(x,s+5.2)],'#e0e0d08f',1.3)
 }
 for(let [x,s,w,d] of [[-32,9,30,13],[-70,56,48,15],[-67,100,29,20],[0,102,70,14]])rect(x,s,w,d,cream,0,Gate);
 stroke(boysWalk,'#cfbfa5',6);stroke(farWalk,'#cfbfa5',6);stroke(rockWalk,'#b8b194',dormArea?15:5);
 rect(30,19.61,57,11,roof,0,Boys);rect(0,5.51,48,11.02,cream,0,westFace);rect(-18.465,25.067,11.07,28,cream,0,westFace);
 rect(0,0,27.1,12.08,cream,0,teachers);rect(0,0,32.7,10.74,cream,0,girls);
 rect(0,0,29.44,15.14,'#b3ab9e',0,reading);
 for(let i=0;i<3;i++){
  let z=61+i*39;
  rect(126,z,79,34,['#ab6c53','#5b8e87','#8099a3'][i]);
  for(let k=0;k<4;k++){
   let x=97+19.5*k;
   stroke([[x-8,z-14],[x+8,z-14],[x+8,z+14],[x-8,z+14],[x-8,z-14],[x-8,z],[x+8,z]],'#dcd6b392',1.6)
  }
 }
 rect(0,0,27.9,15.6,roof,0,badminton);
 for(let j of [-1,0,1])dot([11+11*j,111+j*j*1.76],j===0?20:14.5,cream);
 rect(58,99,26,10.53,roof);rect(57.01,117.07,23.34,23.52,cream);rect(44.12,sportDoorS,2.45,7.18,roof);
 stroke([[1,178],[34,174],[67+zhiExtension,179],[67+zhiExtension,204],[14,204]].map(([x,s])=>[x+zhiDX,s]),roof,around?26:18);
 rect(zhiEntryX,170,13,8,cream);
 if(!around){
 const [x,y]=uv(Field.at(0,0));
 g.beginPath();g.roundRect(x-187,y-94,374,188,93);g.fillStyle='#b7644e';g.fill();
 for(let j=0;j<6;j++){g.beginPath();g.roundRect(x-181+j*3,y-90+j*3,362-j*6,180-j*6,90-j*3);g.strokeStyle='#ebd6bb94';g.lineWidth=1.2;g.stroke()}
 for(let i=0;i<18;i++){g.fillStyle=i%2?'#558452':'#699458';g.fillRect(x-110+220*i/18,y-69,12.36,138)}
 g.strokeStyle='#eee5ca';g.lineWidth=1.6;g.strokeRect(x-108,y-66,216,132);g.beginPath();g.arc(x,y,19,0,TAU);g.stroke();g.beginPath();g.moveTo(x,y-66);g.lineTo(x,y+66);g.stroke();
 rect(0,52,180,7,'#b1ad9c',0,Field);
 for(let i=-89;i<90;i+=5)stroke([Field.at(i,49),Field.at(i+2.5,55),Field.at(i+5,49)],'#666960',1.4);
 }
 for(const a of [gateDrive,gateWalk,fieldWalk,hallWalk,libraryWalk,acrossWalk,toCanteen,musicWalk,[[10,61],[-4,68],[-14,72],[-19,76.7]],[[-16,39],[71,39]],lowStreet,highStreet,rimStreet,westLane,bathLane,roseRoad,artsSpur,[[32.7,99],[34.47,102],[34.47,112],[32.7,130]],[[34.47,sportDoorS],[43.2,sportDoorS]]]){
  stroke(a,'#35483d',14);stroke(a,road,8)
 }
 // 图书馆石阶、紫花木廊、阅亭与一食堂上行外梯。
 rect(.025,.49,3.89,12.91,'#96774c',0,bloomFrame);
 dot(bloomFrame.at(.46,-9.38),8.5,'#913f22');
 dot(bloomFrame.at(.46,-9.38),4.7,'#e6b16a');
 stroke([[41.1,94],[41.1,110],[40.6,128.8]],'#d3c7b7',7.8);
 stroke(Array.from({length:28},(_,i)=>[sportBoundary(103+i),103+i]),'#6c766d',1.84);
 stroke(clinicWalk.slice(0,26),'#897d69',10.4);
 stroke(clinicWalk.slice(0,26),'#dfd5bf',7.3);
 stroke(clinicWalkLine,'#717a7a',7.28);
 stroke(diningLinkWalk.slice(2,7),'#c5b497',7);
 for(const a of diningLink.flights)for(let i=0;i<4;i++)stroke([Gate.at(diningLink.left-.58,a+i*1.193),Gate.at(diningLink.right+.58,a+i*1.193)],'#f2f3d1',1.8);
 for(let x=-24;x>=-29;x-=1.17)stroke([[x,77.103],[x,80.232]],'#edf0d4',1.9);
 for(const q of [southStairs.first,southStairs.last])for(const z of q[4])stroke([[q[0],z],[q[1],z]],'#fff9e6',.72);
 stroke([[79,125],[90,125]],'#e4d9c2',7);
 for(const [z] of diningRuns)stroke([diningCross(z,-3.1),diningCross(z,3.1)],'#faf0bc',2);
 for(const f of [westLower,westUpper])for(let z=f[4][0];z<f[5];z+=1.8)stroke([Gate.at(f[0],z),Gate.at(f===westLower?gymEdge(z):f[1],z)],'#edf0d4',1.9);
 for(const [x,a,b] of [[zhiEntryX,112,130],[79,86,95],[79,159,168],[79,196,226]])for(let z=a;z<b;z+=2)stroke([[x-3,z],[x+3,z]],'#edf0d4',1.9);
 for(const a of [studyWalk,[...classroomCrossing.slice(0,2),[58,eastLanding]]])stroke(a,'#e2d8bc',5.3);
 stroke(path,'#5f4425',12);stroke(path,'#ffcb65',7);
 for(let p of [path[0],path.at(-1)]){dot(p,13,'#684c2b');dot(p,9.8,'#ffdb84');dot(p,4.2,'#fff8e4')}
 function label(p,txt,offsetX,offsetY,size=25,color='#fff8e2'){
  let [x,y]=uv(p);x+=offsetX;y+=offsetY;
  g.font='600 '+size+'px "Microsoft YaHei",sans-serif';g.textBaseline='middle';g.textAlign='center';g.lineWidth=6;g.strokeStyle='#162f29e8';g.strokeText(txt,x,y);g.fillStyle=color;g.fillText(txt,x,y)
 }
 if(around){
  label(Gate.at(-16.3,-38.3),'停车场',4,19,22,'#c3f2ff');
  label(Gate.at(0,0),'校门',-21,28,27);label(Gate.at(-70,55),'一食堂',-43,22);
  label(secondDining.at(0,0),'二食堂',-24,-8);label(girls.at(0,0),'澡堂 · 女生宿舍',-29,-6,21);
  if(path===yellowWalk||path===hallWalk||path===westWalk||path===acrossWalk){
   const mid=Gate.at(.9,130.24);
   const lead=[mid,[mid[0]+9.85,mid[1]+1.56]];
   stroke(lead,'#193e36',7);stroke(lead,'#a5f3d6',2.6);
   dot(mid,10.2,'#193e36');dot(mid,6.7,'#9ef1d1');
   label(mid,'二层平台',80,-13,22,'#acffdd')
  }
  label(Gate.at(0,102),'黄色主楼',-31,24,23);
  label(teachers.at(0,0),'教师宿舍 · 校医院',-42,21,23);
  if(path===arborWalk||path===libraryWalk||path===clinicWalk){
   dot(bloomFrame.at(.46,-9.38),6.4,'#dff9f1');
   label(bloomFrame.at(.46,-9.38),'阅亭',46,5,21)
  }
  label(reading.at(0,0),'图书馆',0,8,22);
  dot(badminton.at(-13.56,0),4.7,'#dff9f1');label(badminton.at(0,0),'乒乓球馆',-13,-7,22);
  label(Boys.at(26,18),'男生宿舍',0,17,26);label([zhiEntryX,194],'至学楼',0,-8,29);
  label(westFace.at(-16.1,19.06),'转角女宿',-15,0,21);
  label([-68,173],'风情庭院',3,-2,20);label([zhiEntryX,150],'楼前广场',0,0,22);label([79,200],'长阶',43,0,23);
  label([9,106],'音乐楼',0,1,22);label([58,98],'艺体楼',-1,12,22);
  label([57,119],'体育馆',0,-8,22);label([33,60],'下操场',0,0,27);
  label([122,105],'篮球场',0,0,26);label([122,180],'山腰路',22,29,21);
  label([-5+zhiDX,189],'西口',-13,-20,19);label([69+zhiDX+zhiExtension,187],'东门',0,28,19);
  label([117,20],'聂耳东路',0,-4,22,'#dfecdb')
 }else{
  label(Gate.at(-16.3,-38.3),'P',-9,1,24,'#c3f2ff');
  label(Gate.at(0,0),'学校正门',-9,13,27);label(Gate.at(-70,55),'一食堂',-49,-14);
  label(Gate.at(0,100),'主楼',-40,22);label(Boys.at(25,18),'男生宿舍',-30,-25,27);
  if(dormArea){
   label(Dorm.at(0,0),'上山公路',-78,36,21);label(Dorm.at(8,6),'近梯',-4,-32,21);
   label(Dorm.at(40.1,6),'远梯',9,-27,21);label([-38.2,209],'善字石',61,20,21)
  }
  label([zhiEntryX,185],'至学楼',0,0,28);label([zhiEntryX,146],'楼前广场',0,2,22);
  label([79,171],'长阶',42,0,22);label([10,109],'音乐楼',-13,0,22);label([59,107],'艺体楼',0,0,22);
  label([39,57],'下操场',0,0,26);label([126,100],'篮球场',0,0,26);
  label([81,239],'百花大道',-8,-24,26);
  label(Field.at(0,0),'后山足球场',0,0,30);label(Field.at(0,52),'菱形护坡',0,-35,22);
  label([214,170],'低处弯路',0,35,23);label([-2,14],'聂耳东路',-14,32,22,'#dfecdb');
  label(Field.at(106,0),'东弯',-48,0,21)
 }
 const [px,py]=uv([player.x,player.s]);
 g.save();g.translate(sat(px,16,1234),sat(py,21,711));g.rotate(player.yaw+.125);g.beginPath();g.moveTo(0,-18);g.lineTo(12,11);g.lineTo(0,7);g.lineTo(-12,11);g.closePath();g.lineWidth=4;g.strokeStyle='#fffdf1';g.stroke();g.fillStyle='#29a5ca';g.fill();g.restore()
}
function setup(){indexSolids();prepareUI();controls();Reunion.init()}

// V64. Serve the school and rooms from the same origin. No peer signalling.
'use strict';
const {createServer}=require('node:http');
const {readFileSync,readdirSync}=require('node:fs');
const {isIP}=require('node:net');
const {join,extname}=require('node:path');
const {gzipSync}=require('node:zlib');
const {randomInt,createHash}=require('node:crypto');
const {alive,handle}=require('./rooms.cjs')();
const types={'.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.glb':'model/gltf-binary','.mp3':'audio/mpeg','.ttf':'font/ttf','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.html':'text/html; charset=utf-8'};
const root=join(__dirname,'www');
function item(name,b){
 const ext=extname(name);
 if(!types[ext])throw Error('不支持的文件 '+name);
 const gz=['.js','.css','.svg','.html','.glb','.ttf'].includes(ext)?gzipSync(b,{level:6}):null;
 const hash=createHash('sha256').update(b).digest('hex').slice(0,28);
 return {type:types[ext],b,gz,hash};
}
let assets;
function collect(prefix,icp){
 if(!assets){
  assets=new Map();
  for(const f of ['favicon.svg',...readdirSync(join(root,'campus')).map(s=>'campus/'+s)]){
   assets.set(f,item(f,readFileSync(join(root,f))));
  }
 }
 const files=new Map(assets);
 if(icp&&!/^[\u4e00-\u9fa5A-Za-z0-9-]{4,48}$/u.test(icp))throw Error('请按备案通知填写网站备案号');
 const badge=icp?'<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" style="position:absolute;bottom:-1.3em;left:50%;transform:translateX(-50%);font:12px sans-serif;letter-spacing:0;white-space:nowrap;color:#fff">'+icp+'</a>':'';
 const page=readFileSync(join(root,'index.html'),'utf8')
  .replaceAll('/campus/',prefix+'campus/').replace('href="/favicon.svg"','href="'+prefix+'favicon.svg"')
  .replace(/<!--ICP5[567]-->/,badge);
 files.set('',item('index.html',Buffer.from(page)));
 return files;
}
function campus({prefix='/',origin='',icp='',proxy=false}={}){
 if(prefix!=='/'&&!/^\/t\/[a-z0-9]{24}\/$/.test(prefix))throw Error('无效的临时测试地址');
 const files=collect(prefix,icp);
 const rooms=new Map(),limits=new Map();
 let freezeUntil=0;
 function tooMany(key,count){
  const now=Date.now();
  let met=limits.get(key);
  if(!met||now>=met.until){
   if(limits.size>12000)return true;
   met={n:0,until:now+10000};limits.set(key,met);
  }
  return ++met.n>count;
 }
 const server=createServer({maxHeaderSize:8192,requestTimeout:16000,headersTimeout:12000,keepAliveTimeout:12000},(req,res)=>{
  res.setHeader('X-Frame-Options','DENY');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Permissions-Policy','microphone=(), camera=(), geolocation=()');
  res.setHeader('X-Robots-Tag','noindex, nofollow');
  const send=(status,obj)=>{
   if(res.writableEnded)return;
   res.writeHead(status,{'Content-Type':'application/json;charset=utf-8'});
   res.end(JSON.stringify(obj));
  };
  const path=req.url.split('?')[0],h=req.headers,peer=req.socket.remoteAddress;
  const ip=proxy&&peer==='127.0.0.1'&&isIP(h['x-real-ip']||'')?h['x-real-ip']:peer;
  if(!path.startsWith(prefix))return send(404,{error:'请使用本次测试的完整地址'});
  const route=path.slice(prefix.length);
  if(req.method==='GET'||req.method==='HEAD'){
   if(route==='healthz')return send(200,{ok:true,version:64});
   const f=files.get(route);
   if(!f)return send(404,{error:'找不到页面'});
   if(!route&&tooMany('home'+ip,50))return send(429,{error:'请稍候再打开'});
   const pack=f.gz&&!h.range&&/(?:^|,\s*)gzip\s*(?:,|$)/i.test(h['accept-encoding']||'');
   const bytes=pack?f.gz:f.b;
   const etag='"'+f.hash+(pack?'-gz':'')+'"';
   res.setHeader('Cache-Control',!route?'no-cache':(prefix==='/'?'public, max-age=31536000, immutable':'private, max-age=10800'));
   res.setHeader('ETag',etag);
   res.setHeader('Content-Type',f.type);
   if(f.gz)res.setHeader('Vary','Accept-Encoding');
   if(pack)res.setHeader('Content-Encoding','gzip');
   if(h['if-none-match']===etag){res.writeHead(304);return res.end()}
   res.setHeader('Accept-Ranges','bytes');
   let start=0,end=bytes.length-1,status=200;
   if(h.range&&(!h['if-range']||h['if-range']===etag)){
    const match=/^bytes=(\d*)-(\d*)$/.exec(h.range);
    if(match){
     start=match[1]?Number(match[1]):Math.max(0,bytes.length-Number(match[2]));
     if(match[1]&&match[2])end=Math.min(end,Number(match[2]));
    }
    if(!match||start>end||!Number.isSafeInteger(start)||!Number.isSafeInteger(end)){
     res.writeHead(416,{'Content-Range':'bytes */'+bytes.length});return res.end()
    }
    status=206;res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+bytes.length);
   }
   res.writeHead(status,{'Content-Length':end-start+1});
   return res.end(req.method==='GET'?bytes.subarray(start,end+1):undefined);
  }
  if(route!=='room52'||req.method!=='POST')return send(404,{error:'找不到页面'});
  if(h.origin!==(origin||'http://'+h.host)||(h['sec-fetch-site']&&h['sec-fetch-site']!=='same-origin'))return send(403,{error:'请从本网站进入'});
  if(!/^application\/json(?:;|$)/i.test(h['content-type']||''))return send(415,{error:'请使用游戏页面'});
  const cap=2400;
  if(+h['content-length']>cap){res.setHeader('Connection','close');return send(413,{error:'请求过长'})}
  let size=0,parts=[];
  req.on('error',()=>res.destroy());
  req.on('data',x=>{
   if(res.writableEnded)return;
   size+=x.length;
   if(size>cap){res.setHeader('Connection','close');send(413,{error:'请求过长'})}
   else parts.push(x)
  });
  req.on('end',()=>{
   if(res.writableEnded)return;
   try{
    const q=JSON.parse(Buffer.concat(parts).toString());
    if(!q||!['create','join','check','tick','set','leave'].includes(q.op))return send(400,{error:'请求无效'});
    if(q.op!=='check'&&(typeof q.token!=='string'||!/^[a-f0-9]{32}$/.test(q.token)))return send(400,{error:'请重试'});
    const n={create:12,join:50,check:95,tick:16000,set:270,leave:270}[q.op];
    if(tooMany(ip+'|'+q.op,n)||q.op==='tick'&&tooMany('p'+q.token,320)){
     res.setHeader('Retry-After','5');return send(429,{error:'操作较频繁，请稍候'})
    }
    if((q.op==='create'||q.op==='join')&&Date.now()<freezeUntil){
     return send(503,{error:'校园正在更新，请稍后刷新页面再进入'});
    }
    const result=handle(rooms,q,Date.now(),()=>String(randomInt(100000,1000000)));
    send(200,result);
   }catch{send(400,{error:'请求格式无效'})}
  });
 });
 // In-process only. Never expose admin actions through the website.
 server.checkRooms=(reserve=false)=>{
  const now=Date.now();
  let people=0;
  for(const [code,room] of rooms){
   if(!alive(room,now)) rooms.delete(code);
   else people+=room.people.length;
  }
  if(reserve&&!people)freezeUntil=now+45000;
  return {rooms:rooms.size,people};
 };
 server.resumeRooms=()=>{freezeUntil=0};
 server.maxConnections=512;
 const sweep=setInterval(()=>{
  const now=Date.now();
  for(const [k,room] of rooms)if(!alive(room,now))rooms.delete(k);
  for(const [k,m] of limits)if(m.until<=now)limits.delete(k);
 },12000);
 sweep.unref();server.on('close',()=>clearInterval(sweep));
 return server;
}
if(require.main===module){
 const {MODE='local',PUBLIC_ORIGIN:origin='',PREFIX:prefix='/',ICP:icp=''}=process.env;
 const test=MODE==='trial',live=MODE==='live';
 if(!['trial','live','local'].includes(MODE))throw Error('Unknown mode');
 if(test&&(!origin||isIP(new URL(origin).hostname)!==4||origin!=='http://'+new URL(origin).hostname+':8080'||prefix==='/'))throw Error('请输入有效的 IPv4 和临时路径');
 if(live&&(!origin.startsWith('https://')||!icp||prefix!=='/'))throw Error('请核实域名和备案号');
 const app=campus({origin,prefix,icp,proxy:live});
 app.listen(test?8080:17856,test?'0.0.0.0':'127.0.0.1',()=>console.log('V64',MODE,'ready'));
 if(test)setTimeout(()=>process.exit(0),3*60*60*1000).unref();
}
module.exports=campus;

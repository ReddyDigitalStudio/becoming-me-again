/* Becoming Me Again V6 – visual preferences, recorded media, prayer and privacy. */
(()=>{
const themes=[
['ocean','Ocean sanctuary','#124950','#e6c997','#e5efeb'],
['forest','Quiet forest','#304d3c','#d5c49b','#e8eee5'],
['modern','Contemporary luxury','#514135','#e3c99d','#eee7df'],
['professional','Modern professional','#304657','#c7d1d9','#e9eef1'],
['rose','Rose quartz','#79515a','#f4d4c0','#f5e9e8'],
['desert','Desert stillness','#754c32','#f1cf9f','#f5eadc'],
['zen','Zen retreat','#4e5443','#d7cbb1','#eeeee5'],
['night','Midnight serenity','#242f51','#c9c8ea','#e4e6f1']];
const defaults={theme:'ocean',glassIntensity:'frosted',motionSetting:'full',fontSetting:'elegant',openingPage:'home',volume:.35,followAudio:true,sleepTimer:'0',lockDelay:'5'};
function valid(o){o=o&&typeof o==='object'?o:{};let p={...defaults,...o};if(!themes.some(t=>t[0]===p.theme))p.theme='ocean';for(let [k,a] of Object.entries({glassIntensity:['clear','frosted','deep'],motionSetting:['full','gentle','static'],fontSetting:['elegant','modern','classic'],openingPage:['home','journal','peace','faith'],sleepTimer:['0','15','30','60','90'],lockDelay:['1','5','15']}))if(!a.includes(p[k]))p[k]=defaults[k];p.volume=Math.max(0,Math.min(1,Number(p.volume)||0));p.followAudio=!!p.followAudio;return p}
let pref=valid(read('visual-v6',{}));const controls=['glassIntensity','motionSetting','fontSetting','openingPage','sleepTimer','lockDelay'];
const sounds=[
['Ocean waves','≈','ocean','ocean'],
['Soulful jazz','♫','jazz','modern'],
['Meditation','◌','meditation','underwater'],
['Gentle rain','☂','rain','forest'],
['Rain & thunder','ϟ','thunder','night'],
['Night crickets','☾','crickets','night'],
['Waterfall','≋','waterfall','forest'],
['Singing bowl','◉','bowl','zen']];
const audio=$('audioPlayer'),video=$('oceanVideo');let audioCtx=null,gain=null,lastVolume=.35;
function level(){const v=Number(pref.volume);if(gain){gain.gain.setTargetAtTime(v,audioCtx.currentTime,.025);audio.volume=1}else{audio.volume=v}audio.muted=v===0;$('volume').value=v;$('muteAudio').textContent=v===0?'Unmute':'Mute';$('muteAudio').setAttribute('aria-pressed',String(v===0))}
function initAudio(){if(!audioCtx){try{const AC=window.AudioContext||window.webkitAudioContext;if(AC){audioCtx=new AC();const src=audioCtx.createMediaElementSource(audio);gain=audioCtx.createGain();src.connect(gain);gain.connect(audioCtx.destination)}}catch{audioCtx=null;gain=null}}if(audioCtx&&audioCtx.state!=='running')audioCtx.resume().catch(()=>{});level()}

function savePref(){write('visual-v6',pref)}
function drawThemes(){ $('visualThemes').replaceChildren();themes.forEach(([id,label])=>{let b=document.createElement('button'),s=document.createElement('span');b.type='button';b.style.backgroundImage='linear-gradient(0deg,#07192380,transparent),url(bg-'+id+'.jpg)';s.textContent=label;b.append(s);b.setAttribute('aria-pressed',String(pref.theme===id));b.onclick=()=>{pref.theme=id;savePref();drawThemes();sync()};$('visualThemes').append(b)})}

/* Real moving foreground details, not a zoom or filter on the background photo.
   Ocean on Today uses the existing video. Other scenes have lightweight motion. */
let sceneCanvas=null,sceneFrame=0,sceneKind='',sceneHost=null,sceneParticles=[],sceneStart=0,lastFrame=0;
const random=(a,b)=>a+Math.random()*(b-a);
function makeParticles(kind,n){return Array.from({length:n},()=>({x:Math.random(),y:Math.random(),size:random(.5,1.6),speed:random(.45,1.6),phase:random(0,Math.PI*2),angle:random(0,Math.PI*2)}))}
function stopScene(){cancelAnimationFrame(sceneFrame);sceneFrame=0;if(sceneCanvas){sceneCanvas.remove();sceneCanvas=null}sceneHost=null;sceneKind=''}
function decorateScene(kind,view,motion){
 const host=view==='home'?$('heroSky'):document.querySelector('#'+view+' .scene');
 if(!host||!motion||document.hidden||(view==='home'&&kind==='ocean')||document.body.classList.contains('locked')){stopScene();return}
 if(view==='peace'&&pref.followAudio&&playing){
   if(playing==='Gentle rain')kind='rain';
   else if(playing==='Rain & thunder')kind='storm';
   else if(playing==='Waterfall')kind='waterfall';
 }
 if(sceneCanvas&&sceneHost===host&&sceneKind===kind)return;
 stopScene();sceneHost=host;sceneKind=kind;
 const canvas=document.createElement('canvas');sceneCanvas=canvas;canvas.setAttribute('aria-hidden','true');
 Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:view==='home'?'0':'-2',opacity:'0.88'});host.append(canvas);
 const ctx=canvas.getContext('2d');if(!ctx){stopScene();return}sceneParticles=makeParticles(kind,kind==='rain'||kind==='storm'?48:kind==='night'?36:kind==='forest'||kind==='rose'?13:23);sceneStart=performance.now();lastFrame=0;
 function draw(now){
  if(!sceneCanvas||sceneCanvas!==canvas||document.hidden)return;
  sceneFrame=requestAnimationFrame(draw);
  if(now-lastFrame<32)return;lastFrame=now;
  const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
  const dpr=Math.min(1.5,window.devicePixelRatio||1),cw=Math.round(w*dpr),ch=Math.round(h*dpr);
  if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  const t=(now-sceneStart)/1000*(pref.motionSetting==='gentle'?.45:1);
  const wrap=q=>((q%1)+1)%1;
  for(const p of sceneParticles){
   const size=p.size;
   ctx.save();
   if(kind==='forest'||kind==='rose'){
    let y=wrap(p.y+t*.024*p.speed)*h,x=wrap(p.x+t*.014*p.speed+Math.sin(t*.7+p.phase)*.05)*w;ctx.translate(x,y);ctx.rotate(p.angle+Math.sin(t*.9+p.phase)*1.3);ctx.globalAlpha=kind==='rose'?.50:.43;
    ctx.fillStyle=kind==='rose'?(p.phase>3?'#f9d1d7':'#e99cae'):(p.phase>3?'#b7cd8b':'#dfcf87');let k=(kind==='rose'?7:8)*size;
    ctx.beginPath();ctx.moveTo(-k,0);ctx.bezierCurveTo(-k*.5,-k*.85,k*.9,-k*.7,k,0);ctx.bezierCurveTo(k*.55,k*.8,-k*.55,k*.75,-k,0);ctx.fill();
    if(kind==='forest'){ctx.strokeStyle='#59673b';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-k,0);ctx.lineTo(k,0);ctx.stroke()}
   }else if(kind==='rain'||kind==='storm'||kind==='waterfall'){
    let x=wrap(p.x+t*.026*p.speed)*w,y=wrap(p.y+t*(kind==='waterfall'?.36:.22)*p.speed)*h;ctx.strokeStyle=kind==='storm'?'rgba(198,220,255,.35)':'rgba(220,247,255,.45)';ctx.lineWidth=.85*size;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-3*size,y-15*size);ctx.stroke();
   }else if(kind==='night'){
    let x=wrap(p.x+t*.0015*p.speed)*w,y=p.y*h*.68;ctx.globalAlpha=.2+.7*(Math.sin(t*.8+p.phase)+1)/2;ctx.fillStyle='#fff0bf';ctx.beginPath();ctx.arc(x,y,size*1.15,0,Math.PI*2);ctx.fill();
   }else if(kind==='zen'||kind==='ocean'||kind==='underwater'){
    let x=wrap(p.x+Math.sin(t*.3+p.phase)*.065)*w,y=wrap(p.y-t*.025*p.speed)*h;
    if(kind==='zen'&&p.phase<1.4){let r=(5+wrap(t*.11+p.y)*42)*size;ctx.strokeStyle='rgba(240,224,184,.18)';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(x,h*.7+p.y*h*.22,r,r*.32,0,0,Math.PI*2);ctx.stroke()}
    else{ctx.strokeStyle='rgba(220,247,240,.35)';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(x,y,2.2*size,0,Math.PI*2);ctx.stroke()}
   }else{
    const isDesert=kind==='desert',x=wrap(p.x+t*(isDesert?.061:.012)*p.speed)*w,y=wrap(p.y+(isDesert?.003:-.008)*t*p.speed+Math.sin(t*.6+p.phase)*.018)*h;
    ctx.globalAlpha=(.13+.23*(Math.sin(t*.8+p.phase)+1)/2);ctx.fillStyle=kind==='professional'?'#e2f1f5':'#f9dfaa';ctx.beginPath();ctx.ellipse(x,y,(isDesert?4:1.5)*size,1.1*size,0,0,Math.PI*2);ctx.fill();
   }
   ctx.restore()
  }
  if(kind==='modern'||kind==='professional'){let x=wrap(t*.048)*w*1.6-w*.3;let g=ctx.createLinearGradient(x-75,0,x+75,0);g.addColorStop(0,'transparent');g.addColorStop(.5,kind==='modern'?'rgba(238,193,121,.13)':'rgba(220,239,245,.10)');g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
  if(kind==='night'){let cycle=t%15;if(cycle<1.25){let x=w*(.16+cycle*.46),y=h*(.14+cycle*.14);let g=ctx.createLinearGradient(x-35,y-12,x,y);g.addColorStop(0,'transparent');g.addColorStop(1,'rgba(255,234,193,.65)');ctx.strokeStyle=g;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-35,y-12);ctx.lineTo(x,y);ctx.stroke()}}
 }
 sceneFrame=requestAnimationFrame(draw)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopScene();else sync()});

function sync(){
 const [id,label,tone,accent,paper]=themes.find(t=>t[0]===pref.theme),view=document.body.dataset.view||'home',body=document.body,phase=dayPhase();
 let scene=id==='ocean'&&['dream','evening'].includes(view)?'night':id;
 if(view==='peace'&&pref.followAudio&&playing)scene=sounds.find(s=>s[0]===playing)?.[3]||scene;
 let dark=['home','explore','dream','evening','peace','faith','affirm'].includes(view)||body.classList.contains('dark')||id==='night';
 body.dataset.v6=id;body.dataset.font=pref.fontSetting;body.dataset.luxDark=String(dark);body.dataset.motion=pref.motionSetting;
 for(const [k,v] of Object.entries({'--tone':tone,'--accentcolor':accent,'--papercolor':paper,'--scene':"url('bg-"+scene+".jpg')",'--hero':"url('bg-"+scene+".jpg')",'--glasslevel':{clear:.36,frosted:.68,deep:.91}[pref.glassIntensity]}))body.style.setProperty(k,v);
 const motion=pref.motionSetting!=='static'&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 video.hidden=!(view==='home'&&scene==='ocean'&&motion&&!body.classList.contains('locked'));
 if(video.hidden)video.pause();else{video.playbackRate=pref.motionSetting==='gentle'?.7:1;video.play().catch(()=>{})}
 decorateScene(scene,view,motion);
 $('soundChoices').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sound===selectedSound)));
}
window.syncV6Visuals=sync;
window.importV6Visual=o=>{pref=valid(o);apply();savePref()};
function apply(){controls.forEach(k=>$(k).value=pref[k]);$('followAudio').checked=pref.followAudio;$('volume').value=pref.volume;level();drawThemes();sync()}
controls.forEach(k=>$(k).addEventListener('change',()=>{pref[k]=$(k).value;savePref();sync();if(k==='sleepTimer')sleep();}));
$('theme').addEventListener('click',sync);
$('followAudio').onchange=()=>{pref.followAudio=$('followAudio').checked;savePref();sync()};
$('volume').oninput=()=>{pref.volume=Number($('volume').value);if(pref.volume>0)lastVolume=pref.volume;level();savePref()};$('muteAudio').onclick=()=>{if(pref.volume>0){lastVolume=pref.volume;pref.volume=0}else pref.volume=lastVolume||.35;level();savePref()};
function sleep(){clearTimeout(sleepJob);sleepJob=null;if(playing&&Number(pref.sleepTimer)>0)sleepJob=setTimeout(()=>{stopSound();$('audioStatus').textContent='Sleep timer ended.'},Number(pref.sleepTimer)*60000)}
const soundDescriptions={'Ocean waves':'Rolling surf, a soft swell and break.','Soulful jazz':'Mellow saxophone-led instrumental.','Meditation':'Slow, spacious ambient tones.','Gentle rain':'Rain tapping against a window.','Rain & thunder':'Rain with distinct thunderclaps.','Night crickets':'Clear rhythmic field-cricket chirps.','Waterfall':'Continuous rushing water.','Singing bowl':'Resonant struck bowl tones.'};let playSeq=0;
function play(name){const s=sounds.find(s=>s[0]===name);if(!s)return;if(playing===name){++playSeq;stopSound();return}
 const seq=++playSeq;stopSound();audio.pause();audio.removeAttribute('src');audio.load();selectedSound=name;$('nowPlaying').textContent=name;$('audioStatus').textContent='Loading '+name+'…';audio.src='audio-'+s[2]+'.mp3';audio.load();initAudio();playing=name;$('soundPlay').textContent='Ⅱ';$('soundPlay').setAttribute('aria-label','Pause '+name);sync();sleep();
 audio.play().then(()=>{if(seq===playSeq&&playing===name)$('audioStatus').textContent=soundDescriptions[name]}).catch(()=>{if(seq!==playSeq||playing!==name)return;stopSound();$('audioStatus').textContent='Could not play. Tap play again and check your device volume.'});
}
window.playV6Audio=play;
sounds.forEach(([name,icon])=>{let b=document.createElement('button'),i=document.createElement('span');b.type='button';b.dataset.sound=name;i.textContent=icon;b.append(i,document.createTextNode(name));b.onclick=()=>play(name);$('soundChoices').append(b)});
$('soundPlay').onclick=()=>{if(playing){++playSeq;stopSound()}else play(selectedSound)};
audio.addEventListener('error',()=>{if(playing&&audio.error){stopSound();$('audioStatus').textContent='This audio file could not load.'}});
function prayers(){return Object.keys(store).sort().reverse().flatMap(k=>(Array.isArray(store[k]?.prayers)?store[k].prayers:[]).slice().reverse().map(p=>({date:k,text:typeof p==='string'?p:p.text||''})))}
window.renderPrayerHistory=()=>{const box=$('prayerHistory');box.replaceChildren();const entries=prayers();if(!entries.length){const p=document.createElement('p');p.className='muted';p.textContent='Your saved prayers will appear here.';box.append(p)}entries.forEach(p=>{const el=document.createElement('article'),d=document.createElement('strong'),t=document.createElement('p');d.textContent=p.date;t.textContent=p.text;el.append(d,t);box.append(el)})};
$('prayerText').value=read('prayerDraft','');$('prayerText').addEventListener('input',()=>write('prayerDraft',$('prayerText').value));$('savePrayer').onclick=()=>{let text=$('prayerText').value.trim();if(!text){$('prayerStatus').textContent='Write a prayer first.';return}let k=dayKey(),prev=store,entry=store[k]||{},next={...entry,prayers:[...(entry.prayers||[]),{text,time:new Date().toISOString()}]};store={...store,[k]:next};if(persistStore()){if(k===key)today=next;$('prayerText').value='';write('prayerDraft','');$('prayerStatus').textContent='Prayer saved to your journal.';window.renderPrayerHistory()}else{store=prev;$('prayerStatus').textContent='Could not save. Your device storage may be full.'}};
const enc=new TextEncoder();let pin=read('pin-v6',null),last=Date.now(),locked=false,busy=false;
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a)));
const un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function digest(value,salt){const key=await crypto.subtle.importKey('raw',enc.encode(value),'PBKDF2',false,['deriveBits']);return b64(await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},key,256))}
function pinStatus(t){$('pinStatus').textContent=t}
function refreshPin(){ $('lockNow').disabled=!pin;$('removePin').disabled=!pin;$('setPin').textContent=pin?'Change PIN':'Set PIN'}
async function verify(v){try{return !!pin&&await digest(v,un64(pin.salt))===pin.hash}catch{return false}}
async function authorize(){if(!pin)return true;const v=prompt('Enter your current privacy PIN');return v!==null&&await verify(v)}
$('setPin').onclick=async()=>{if(busy)return;let v=$('newPin').value;if(!/^\d{4,8}$/.test(v)){pinStatus('Enter 4–8 digits.');return}busy=true;try{if(!crypto.subtle)throw Error('HTTPS needed');if(!await authorize()){pinStatus('Current PIN did not match.');return}let salt=crypto.getRandomValues(new Uint8Array(16)),next={salt:b64(salt),hash:await digest(v,salt)};try{localStorage.setItem('bma-pin-v6',JSON.stringify(next))}catch{throw Error('Storage unavailable')}pin=next;$('newPin').value='';pinStatus('Privacy PIN enabled.');refreshPin()}catch{pinStatus('Could not set PIN. Use the hosted HTTPS app and check storage.')}finally{busy=false}};
$('removePin').onclick=async()=>{if(busy||!pin)return;busy=true;try{if(!await authorize()){pinStatus('Current PIN did not match.');return}localStorage.removeItem('bma-pin-v6');pin=null;refreshPin();pinStatus('Privacy PIN removed.')}catch{pinStatus('Could not remove PIN.')}finally{busy=false}};
function lock(){if(!pin||locked)return;locked=true;stopSound();stopBreathing();document.body.classList.add('locked');$('pinOverlay').hidden=false;$('unlockPin').value='';$('unlockStatus').textContent='';sync();$('unlockPin').focus()}
async function unlock(){if(busy||!locked)return;busy=true;try{if(await verify($('unlockPin').value)){locked=false;last=Date.now();document.body.classList.remove('locked');$('pinOverlay').hidden=true;$('unlockPin').value='';sync()}else{$('unlockStatus').textContent='PIN did not match. Try again.';$('unlockPin').select()}}finally{busy=false}}
$('unlockButton').onclick=unlock;$('unlockPin').onkeydown=e=>{if(e.key==='Enter')unlock()};$('lockNow').onclick=lock;
for(let name of ['pointerdown','keydown','touchstart','scroll'])document.addEventListener(name,()=>{if(!locked)last=Date.now()},{passive:true});
setInterval(()=>{if(pin&&!locked&&Date.now()-last>=Number(pref.lockDelay)*60000)lock()},1500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&pin&&!locked&&Date.now()-last>=Number(pref.lockDelay)*60000)lock()});
/* A share card contains only today's public inspiration, never private journal data. */
let cardFile=null,cardUrl='',cardSeq=0,cardLink='',cardText='';
const shareOverlay=$('inspirationShareOverlay'),shareImage=$('inspirationShareImage');
function shareLink(){const u=new URL('./',location.href);return /^https?:$/.test(u.protocol)?u.href:'https://reddydigitalstudio.github.io/becoming-me-again/'}
function wrapCard(ctx,str,w){const lines=[];let line='';for(const word of str.trim().split(/\s+/)){let next=line?line+' '+word:word;if(line&&ctx.measureText(next).width>w){lines.push(line);line=word}else line=next}if(line)lines.push(line);return lines}
function rounded(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function cardImg(src){return new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src})}
async function buildShareCard(){
 const seq=++cardSeq,shape=$('shareFormat').value,W=1080,H=shape==='square'?1080:1350;
 cardFile=null;$('shareImageButton').disabled=true;$('saveImageButton').disabled=true;$('shareCardStatus').textContent='Preparing your inspiration card…';
 try{
  const currentTheme=themes.find(t=>t[0]===pref.theme)||themes[0],themeId=currentTheme[0],accent=currentTheme[3];
  const quote=$('quote').textContent.trim(),theme=$('day').textContent.trim(),message=$('message').textContent.trim(),date=$('date').textContent.trim();
  cardLink=shareLink();cardText=quote+'\n\nBecoming Me Again — '+cardLink;
  if(document.fonts){await Promise.allSettled([document.fonts.load('60px Sanctuary'),document.fonts.load('24px SanctuarySans')])}
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas unavailable');
  ctx.fillStyle=currentTheme[2];ctx.fillRect(0,0,W,H);
  try{const bg=await cardImg('bg-'+themeId+'.jpg');const scale=Math.max(W/bg.naturalWidth,H/bg.naturalHeight);const dw=bg.naturalWidth*scale,dh=bg.naturalHeight*scale;ctx.drawImage(bg,(W-dw)/2,(H-dh)/2,dw,dh)}catch{}
  let veil=ctx.createLinearGradient(0,0,0,H);veil.addColorStop(0,'rgba(3,18,26,.42)');veil.addColorStop(.48,'rgba(3,18,26,.33)');veil.addColorStop(1,'rgba(3,18,26,.83)');ctx.fillStyle=veil;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle=accent;ctx.lineWidth=2;rounded(ctx,42,42,W-84,H-84,35);ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle='#fff7e5';ctx.font='43px Sanctuary, Georgia, serif';ctx.fillText('Becoming Me Again',W/2,108);
  ctx.font='22px SanctuarySans, Arial, sans-serif';ctx.fillStyle=accent;ctx.fillText('D A I L Y   I N S P I R A T I O N',W/2,158);
  const cardTop=H*.205,cardBottom=H*.79,boxH=cardBottom-cardTop;
  rounded(ctx,90,cardTop,900,boxH,36);ctx.fillStyle='rgba(6,26,34,.58)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.42)';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle=accent;ctx.font='28px SanctuarySans, Arial, sans-serif';ctx.fillText(theme.toUpperCase(),W/2,cardTop+58,770);
  ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(485,cardTop+91);ctx.lineTo(595,cardTop+91);ctx.stroke();
  let fontSize=shape==='square'?65:76,quoteLines,msgLines,quoteHeight,msgHeight,y;
  const contentHeight=boxH-142;
  do{
   ctx.font=fontSize+'px Sanctuary, Georgia, serif';quoteLines=wrapCard(ctx,'“'+quote+'”',770);quoteHeight=quoteLines.length*fontSize*1.1;
   ctx.font='31px SanctuarySans, Arial, sans-serif';msgLines=wrapCard(ctx,message,742);msgHeight=msgLines.length*43;
   if(quoteHeight+msgHeight+46<=contentHeight||fontSize<=42)break;fontSize-=3;
  }while(true);
  y=cardTop+112+(contentHeight-quoteHeight-msgHeight-40)/2+fontSize*.55;
  ctx.fillStyle='#fffaf1';ctx.font=fontSize+'px Sanctuary, Georgia, serif';quoteLines.forEach((line,i)=>ctx.fillText(line,W/2,y+i*fontSize*1.1,775));
  y+=quoteHeight-fontSize*.55+40+15;ctx.font='31px SanctuarySans, Arial, sans-serif';ctx.fillStyle='#f4f1eb';msgLines.forEach((line,i)=>ctx.fillText(line,W/2,y+i*43,745));
  ctx.font='25px SanctuarySans, Arial, sans-serif';ctx.fillStyle='#f5e8d1';ctx.fillText(date,W/2,H*.842,920);
  ctx.font='37px Sanctuary, Georgia, serif';ctx.fillStyle='#fff8e8';ctx.fillText('Are you REDDY for change?',W/2,H*.894,915);
  ctx.font='22px SanctuarySans, Arial, sans-serif';ctx.fillStyle='#f2dbac';ctx.fillText(cardLink.replace(/^https?:\/\//,'').replace(/\/$/,''),W/2,H*.935,920);
  const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Could not create card')),'image/png'));
  if(seq!==cardSeq||shareOverlay.hidden)return;
  if(cardUrl)URL.revokeObjectURL(cardUrl);
  cardUrl=URL.createObjectURL(blob);cardFile=new File([blob],'becoming-me-again-'+dayKey()+'-'+shape+'.png',{type:'image/png'});
  shareImage.src=cardUrl;shareImage.hidden=false;
  $('shareImageButton').disabled=false;$('saveImageButton').disabled=false;$('shareCardStatus').textContent='Your card is ready. It contains only today’s public inspiration.';
 }catch(e){if(seq===cardSeq)$('shareCardStatus').textContent='The picture could not be prepared. You can still copy the quote and website link.'}
}
function closeShare(){shareOverlay.hidden=true;cardSeq++;if(cardUrl){URL.revokeObjectURL(cardUrl);cardUrl=''}shareImage.removeAttribute('src');cardFile=null;$('share').focus()}
$('share').onclick=()=>{shareOverlay.hidden=false;shareImage.hidden=true;cardText=$('quote').textContent+'\n\nBecoming Me Again — '+shareLink();$('shareClose').focus();buildShareCard()};
$('shareClose').onclick=closeShare;
shareOverlay.addEventListener('click',e=>{if(e.target===shareOverlay)closeShare()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!shareOverlay.hidden)closeShare()});
$('shareFormat').onchange=()=>{shareImage.hidden=true;buildShareCard()};
$('shareImageButton').onclick=async()=>{
 if(!cardFile)return;let data={files:[cardFile],title:'Becoming Me Again',text:'Are you REDDY for change? '+cardLink};
 try{
  if(navigator.share&&navigator.canShare&&navigator.canShare({files:[cardFile]})){await navigator.share(data);$('shareCardStatus').textContent='Share menu closed.'}
  else{$('shareCardStatus').textContent='Image sharing is not available in this browser. Save the image, then attach it to your message or post.'}
 }catch(e){$('shareCardStatus').textContent=e.name==='AbortError'?'Sharing cancelled.':'Use Save image and attach it to your message or post.'}
};
$('saveImageButton').onclick=()=>{if(!cardUrl||!cardFile)return;const a=document.createElement('a');a.href=cardUrl;a.download=cardFile.name;document.body.append(a);a.click();a.remove();$('shareCardStatus').textContent='Save the picture from your Files or press and hold the preview to save it to Photos.'};
$('copyInspirationButton').onclick=async()=>{try{await navigator.clipboard.writeText(cardText);$('shareCardStatus').textContent='Quote and website link copied.'}catch{$('shareCardStatus').textContent='Copy this link: '+shareLink()}};

apply();refreshPin();window.renderPrayerHistory();
go(pref.openingPage==='faith'&&$('faithSetting').value==='general'?'home':pref.openingPage);
if(pin)lock();
})();


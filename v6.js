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
const audio=$('audioPlayer'),video=$('oceanVideo');
function savePref(){write('visual-v6',pref)}
function drawThemes(){ $('visualThemes').replaceChildren();themes.forEach(([id,label])=>{let b=document.createElement('button'),s=document.createElement('span');b.type='button';b.style.backgroundImage='linear-gradient(0deg,#07192380,transparent),url(bg-'+id+'.jpg)';s.textContent=label;b.append(s);b.setAttribute('aria-pressed',String(pref.theme===id));b.onclick=()=>{pref.theme=id;savePref();drawThemes();sync()};$('visualThemes').append(b)})}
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
 $('soundChoices').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sound===selectedSound)));
}
window.syncV6Visuals=sync;
window.importV6Visual=o=>{pref=valid(o);apply();savePref()};
function apply(){controls.forEach(k=>$(k).value=pref[k]);$('followAudio').checked=pref.followAudio;$('volume').value=pref.volume;audio.volume=pref.volume;drawThemes();sync()}
controls.forEach(k=>$(k).addEventListener('change',()=>{pref[k]=$(k).value;savePref();sync();if(k==='sleepTimer')sleep();}));
$('theme').addEventListener('click',sync);
$('followAudio').onchange=()=>{pref.followAudio=$('followAudio').checked;savePref();sync()};
$('volume').oninput=()=>{pref.volume=Number($('volume').value);audio.volume=pref.volume;savePref()};
function sleep(){clearTimeout(sleepJob);sleepJob=null;if(playing&&Number(pref.sleepTimer)>0)sleepJob=setTimeout(()=>{stopSound();$('audioStatus').textContent='Sleep timer ended.'},Number(pref.sleepTimer)*60000)}
let playSeq=0;
function play(name){const s=sounds.find(s=>s[0]===name);if(!s)return;if(playing===name){++playSeq;stopSound();return}
 const seq=++playSeq;stopSound();selectedSound=name;$('nowPlaying').textContent=name;$('audioStatus').textContent='';audio.src='audio-'+s[2]+'.mp3';audio.volume=pref.volume;playing=name;$('soundPlay').textContent='Ⅱ';$('soundPlay').setAttribute('aria-label','Pause '+name);sync();sleep();
 audio.play().catch(()=>{if(seq!==playSeq||playing!==name)return;stopSound();$('audioStatus').textContent='Could not play. Tap play again and check your device volume.'});
}
window.playV6Audio=play;
sounds.forEach(([name,icon])=>{let b=document.createElement('button'),i=document.createElement('span');b.type='button';b.dataset.sound=name;i.textContent=icon;b.append(i,document.createTextNode(name));b.onclick=()=>play(name);$('soundChoices').append(b)});
$('soundPlay').onclick=()=>{if(playing){++playSeq;stopSound()}else play(selectedSound)};
audio.addEventListener('error',()=>{if(playing){stopSound();$('audioStatus').textContent='This audio file could not load.'}});
function prayers(){return Object.keys(store).sort().reverse().flatMap(k=>(Array.isArray(store[k]?.prayers)?store[k].prayers:[]).slice().reverse().map(p=>({date:k,text:typeof p==='string'?p:p.text||''})))}
window.renderPrayerHistory=()=>{const box=$('prayerHistory');box.replaceChildren();const entries=prayers();if(!entries.length){const p=document.createElement('p');p.className='muted';p.textContent='Your saved prayers will appear here.';box.append(p)}entries.forEach(p=>{const el=document.createElement('article'),d=document.createElement('strong'),t=document.createElement('p');d.textContent=p.date;t.textContent=p.text;el.append(d,t);box.append(el)})};
$('savePrayer').onclick=()=>{let text=$('prayerText').value.trim();if(!text){$('prayerStatus').textContent='Write a prayer first.';return}let k=dayKey(),prev=store,entry=store[k]||{},next={...entry,prayers:[...(entry.prayers||[]),{text,time:new Date().toISOString()}]};store={...store,[k]:next};if(persistStore()){if(k===key)today=next;$('prayerText').value='';$('prayerStatus').textContent='Prayer saved to your journal.';window.renderPrayerHistory()}else{store=prev;$('prayerStatus').textContent='Could not save. Your device storage may be full.'}};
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
apply();refreshPin();window.renderPrayerHistory();
go(pref.openingPage==='faith'&&$('faithSetting').value==='general'?'home':pref.openingPage);
if(pin)lock();
})();

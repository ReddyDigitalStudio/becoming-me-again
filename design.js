// Becoming Me Again — illustrations, icons and little touches (v5)
const ICONS = {
  home:'<path d="M4 11l8-7 8 7v8.5a.5.5 0 0 1-.5.5H15v-6H9v6H4.5a.5.5 0 0 1-.5-.5z"/>',
  journal:'<path d="M20 4C13 4 8.5 9 8 15l-3 5"/><path d="M20 4c0 7-5 12-12 11"/><path d="M13 9l-5 6"/>',
  faith:'<circle cx="12" cy="12" r="2.5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.6 2.6M15.8 15.8l2.6 2.6M18.4 5.6l-2.6 2.6M8.2 15.8l-2.6 2.6"/>',
  peace:'<path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0"/>',
  growth:'<path d="M12 21v-9"/><path d="M12 12C12 7.5 8.5 5 4 5c0 4.5 3 7 8 7z"/><path d="M12 14.5c0-4 3-6.5 8-6.5 0 4-3 6.5-8 6.5z"/>',
  evening:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  dream:'<path d="M15 16.5A6.5 6.5 0 1 1 7.5 9a5 5 0 0 0 7.5 7.5z"/><path d="M17.5 3l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8zM20 10.5l.5 1 1 .5-1 .5-.5 1-.5-1-1-.5 1-.5z"/>',
  journey:'<circle cx="12" cy="8" r="3"/><path d="M12 2.5v1.2M6.5 8H5M19 8h-1.5M8 4l.9.9M16 4l-.9.9"/><path d="M7 21c1-3 10-3 10-6.5"/>',
  affirm:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
  vision:'<path d="M12 3l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.6 6.7 19.5l1.1-6L3.4 9.3l6-.8z"/>',
  goals:'<path d="M3 20l6-10 4 6 2.5-3.5L21 20z"/><path d="M15.5 12.5V4l4 2-4 2"/>',
  settings:'<path d="M4 7h9M17 7h3M4 17h4M12 17h8"/><circle cx="15" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'
};
const icon = n => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[n]||'')+'</svg>';

function seeded(seed){ let s = seed; return () => (s = (s*16807) % 2147483647) / 2147483647; }
function starDots(n, seed, maxY, w=600){
  const r = seeded(seed); let out='';
  for (let k=0;k<n;k++){ const x=(r()*w).toFixed(1), y=(r()*maxY).toFixed(1), rad=(0.6+r()*1.4).toFixed(2), d=(r()*4).toFixed(2);
    out += '<circle class="tw" style="animation-delay:-'+d+'s" cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="#fff6dc"/>'; }
  return out;
}
const svgWrap = (id, body, defs='') => '<svg viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+defs+'</defs>'+body+'</svg>';
const grad = (id, stops, vertical=true) => '<linearGradient id="'+id+'" x2="'+(vertical?0:1)+'" y2="'+(vertical?1:0)+'">'+stops.map((c,i)=>'<stop offset="'+(i/(stops.length-1))+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
const waves = (fills, stroke, base=150) => fills.map((f,i)=>{ const y=base+i*34, a=y-26; return '<path class="wave'+(i%2?' two':'')+'" d="M-80 '+y+'Q20 '+a+' 120 '+y+'T320 '+y+'T520 '+y+'T720 '+y+'V300H-80Z" fill="'+f+'" stroke="'+stroke+'" stroke-width="1.6" stroke-opacity=".7"/>'; }).join('');
const crescent = (id, cx, cy, r, fill) => '<mask id="'+id+'"><rect width="600" height="260" fill="#fff"/><circle cx="'+(cx+r*.45)+'" cy="'+(cy-r*.3)+'" r="'+(r*.88)+'" fill="#000"/></mask><circle cx="'+cx+'" cy="'+cy+'" r="'+(r*2.2)+'" fill="'+fill+'" opacity=".12"/><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+fill+'" mask="url(#'+id+')"/>';

const SCENES = {
  sunrise: () => svgWrap('sr','<rect width="600" height="260" fill="url(#srSky)"/><circle cx="300" cy="185" r="120" fill="#fff2cf" opacity=".35"/><circle cx="300" cy="185" r="58" fill="#fff4d6"/><path d="M-10 190Q120 140 260 185T610 170V270H-10Z" fill="#eaa182"/><path d="M-10 215Q150 175 330 210T610 200V270H-10Z" fill="#d98270"/><path d="M-10 238Q180 210 380 236T610 228V270H-10Z" fill="#b8655e"/><path d="M150 70q6-6 12 0q6-6 12 0M190 52q5-5 10 0q5-5 10 0M420 88q5-5 10 0q5-5 10 0" stroke="#8e4f4a" stroke-width="2" fill="none" stroke-linecap="round"/>', grad('srSky',['#f0a08c','#f8c49e','#fde8c4'])),
  moonsea: () => svgWrap('ms','<rect width="600" height="260" fill="url(#msSky)"/>'+starDots(55,7,150)+crescent('msM',430,70,30,'#f4e7c3')+'<rect y="165" width="600" height="95" fill="#121c45"/><g stroke="#e9d39f" stroke-linecap="round" opacity=".7"><path d="M400 180h60M390 196h80M405 214h50M395 232h70"/></g>'+waves(['#1c2a5e','#14204a'],'#c9b98a',200), grad('msSky',['#0c1231','#24306a','#3b3f78'])),
  night: () => svgWrap('nt','<rect width="600" height="260" fill="url(#ntSky)"/>'+starDots(90,21,260)+'<circle cx="440" cy="92" r="95" fill="#f6e7bd" opacity=".08"/><circle cx="440" cy="92" r="60" fill="#f6e7bd" opacity=".12"/><circle cx="440" cy="92" r="38" fill="#f7ebc9"/><circle cx="428" cy="84" r="6" fill="#e6d6a8" opacity=".7"/><circle cx="452" cy="104" r="4" fill="#e6d6a8" opacity=".6"/><g fill="#fff" opacity=".08"><ellipse cx="140" cy="200" rx="150" ry="26"/><ellipse cx="330" cy="225" rx="190" ry="30"/><ellipse cx="540" cy="205" rx="120" ry="22"/></g><path d="M90 60l40 22 38-10 30 30" stroke="#e8c98a" stroke-width="1" fill="none" opacity=".5"/><g fill="#ffe9b0"><circle cx="90" cy="60" r="2.4"/><circle cx="130" cy="82" r="2.4"/><circle cx="168" cy="72" r="2.4"/><circle cx="198" cy="102" r="2.4"/></g>', '<radialGradient id="ntSky" cx=".7" cy=".2" r="1"><stop stop-color="#3f4592"/><stop offset=".5" stop-color="#1a2050"/><stop offset="1" stop-color="#0a0e27"/></radialGradient>'),
  rays: () => svgWrap('ry','<rect width="600" height="260" fill="url(#rySky)"/><g fill="#fff" opacity=".28"><path d="M300 -20L180 260H230Z"/><path d="M300 -20L300 260H345Z"/><path d="M300 -20L430 260H470Z"/><path d="M300 -20L60 260H95Z"/><path d="M300 -20L560 260H600Z"/></g><circle cx="300" cy="10" r="70" fill="#fff8e6" opacity=".8"/><path d="M-10 205Q150 175 300 200T610 190V270H-10Z" fill="#e3c88f"/><path d="M-10 232Q200 205 400 230T610 222V270H-10Z" fill="#c9a66a"/><path d="M262 120c12-10 24-10 36 0c-8-2-14 2-18 8c-4-6-10-8-18-8z" fill="#fffdf6"/>', grad('rySky',['#f7d79a','#fbe9c6','#fff6e3'])),
  ocean: () => svgWrap('oc','<rect width="600" height="260" fill="url(#ocSky)"/><circle cx="160" cy="70" r="32" fill="#fff6dc"/><circle cx="160" cy="70" r="60" fill="#fff6dc" opacity=".25"/><g fill="#fff" opacity=".55"><ellipse cx="420" cy="60" rx="60" ry="12"/><ellipse cx="470" cy="70" rx="40" ry="9"/></g><rect y="120" width="600" height="140" fill="#2f8f96"/>'+waves(['#7cc4b9','#3b9aa1','#0f6470'],'#f4e2b4',140), grad('ocSky',['#8fd0d0','#d7efe9'])),
  garden: () => svgWrap('gd','<rect width="600" height="260" fill="url(#gdSky)"/><circle cx="470" cy="70" r="34" fill="#fff3c8"/><circle cx="470" cy="70" r="64" fill="#fff3c8" opacity=".3"/><path d="M-10 170Q140 130 300 165T610 150V270H-10Z" fill="#b5d0a2"/><path d="M-10 200Q170 165 360 195T610 185V270H-10Z" fill="#8db383"/><path d="M-10 230Q200 205 420 228T610 222V270H-10Z" fill="#628f6e"/><g stroke="#3f6e55" stroke-width="2.4" fill="#5e9a72" stroke-linecap="round"><path d="M110 250v-40" fill="none"/><path d="M110 225c-12-2-18-10-18-18 10 0 18 6 18 18z"/><path d="M110 218c10-2 16-10 16-18-9 0-16 6-16 18z"/><path d="M500 252v-34" fill="none"/><path d="M500 232c-10-2-16-8-16-16 9 0 16 6 16 16z"/></g><g><circle cx="200" cy="238" r="7" fill="#f2a28e"/><circle cx="200" cy="238" r="2.6" fill="#f7d68a"/><circle cx="380" cy="244" r="6" fill="#f6c7d0"/><circle cx="380" cy="244" r="2.2" fill="#f7d68a"/><circle cx="560" cy="240" r="6" fill="#f7d68a"/></g>', grad('gdSky',['#cfe6c9','#f4f0d8'])),
  path: () => svgWrap('pt','<rect width="600" height="260" fill="url(#ptSky)"/><circle cx="300" cy="120" r="40" fill="#fff1c9"/><circle cx="300" cy="120" r="80" fill="#fff1c9" opacity=".3"/><path d="M-10 160Q150 130 300 150T610 140V270H-10Z" fill="#d9b48a"/><path d="M-10 195Q180 165 380 190T610 180V270H-10Z" fill="#b9906c"/><path d="M290 152C330 175 250 195 300 215S240 245 270 270H350C330 245 390 230 345 212S370 175 310 152Z" fill="#fbe9c8"/>', grad('ptSky',['#f4b99c','#fbe0b9','#fdf2dc'])),
  petals: () => { const r=seeded(5); let p=''; for(let k=0;k<22;k++){const x=r()*600,y=r()*260,rot=r()*180,s=.6+r()*.9; p+='<ellipse class="float" style="animation-delay:-'+(r()*8).toFixed(1)+'s" cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" rx="'+(9*s).toFixed(1)+'" ry="'+(5*s).toFixed(1)+'" transform="rotate('+rot.toFixed(0)+' '+x.toFixed(0)+' '+y.toFixed(0)+')" fill="'+(k%3?'#ef9fa8':'#f8d0c4')+'" opacity=".8"/>';} return svgWrap('pe','<rect width="600" height="260" fill="url(#peSky)"/><circle cx="300" cy="140" r="110" fill="#fff" opacity=".25"/>'+p, grad('peSky',['#f3b9be','#f9d9cf','#fdeee4'])); },
  constellation: () => svgWrap('cn','<rect width="600" height="260" fill="url(#cnSky)"/>'+starDots(60,33,200)+'<path d="M80 150L150 90 230 120 290 60 370 100 440 50 520 110" stroke="#f0d49a" stroke-width="1.2" fill="none" opacity=".7"/><g fill="#ffe7a8">'+[[80,150],[150,90],[230,120],[290,60],[370,100],[440,50],[520,110]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3.2"/><circle cx="'+x+'" cy="'+y+'" r="9" opacity=".2"/>').join('')+'</g>', grad('cnSky',['#262a63','#5b4c93','#c993a6','#f1c3a7'])),
  peaks: () => svgWrap('pk','<rect width="600" height="260" fill="url(#pkSky)"/><circle cx="120" cy="70" r="28" fill="#fff6dc"/><path d="M-10 230L120 110 200 180 330 60 450 170 520 120 610 200V270H-10Z" fill="#7f9ea2"/><path d="M300 88L330 60 360 88 345 84 330 94 315 84Z" fill="#fff"/><path d="M-10 250L160 170 280 230 420 150 610 240V270H-10Z" fill="#4f7179"/><path d="M330 60V30" stroke="#5a4a2f" stroke-width="2"/><path d="M330 30l22 7-22 7z" fill="#e2b45f"/><path d="M80 260C140 230 200 240 240 210S310 150 330 100" stroke="#fff7e6" stroke-width="2.4" stroke-dasharray="2 8" stroke-linecap="round" fill="none"/>', grad('pkSky',['#bcd9dc','#f3ead6'])),
  calm: () => svgWrap('cl','<rect width="600" height="260" fill="url(#clSky)"/><g fill="none" stroke="#e8c98a" stroke-opacity=".45" stroke-width="1.4">'+[0,1,2,3,4,5,6].map(k=>'<path d="M-20 '+(60+k*30)+'Q150 '+(30+k*30)+' 300 '+(60+k*30)+'T620 '+(60+k*30)+'"/>').join('')+'</g>', grad('clSky',['#0d5a63','#0a3e47']))
};

const HERO = {
  morning:{sky:['#f2a58e','#f8c9a3','#fde6c0'],orb:'#fff4d2',cy:118,sea:'#2d8790',waves:['#73b9b0','#2f8590','#0f5866'],stroke:'#f6dca4',stars:false},
  day:{sky:['#5db1c8','#a8dcdc','#e4f3ec'],orb:'#fff9e2',cy:62,sea:'#2a949b',waves:['#7dc7bc','#2f9aa2','#0b5c69'],stroke:'#f3e1b2',stars:false},
  evening:{sky:['#4e4485','#c9788a','#f3a678','#fcd79a'],orb:'#ffd58c',cy:138,sea:'#5d4a78',waves:['#a87a8f','#5f5283','#2c335c'],stroke:'#f6c98c',stars:false},
  night:{sky:['#090e2c','#1b2459','#2d3576'],orb:'#f4e7c3',cy:72,sea:'#16214f',waves:['#25366f','#1a2858','#0f1a42'],stroke:'#cdbb8a',stars:true}
};
function heroSVG(phase){
  const p = HERO[phase], moon = phase==='night';
  const orb = moon ? crescent('hM',300,p.cy,32,p.orb) : '<circle cx="300" cy="'+p.cy+'" r="95" fill="'+p.orb+'" opacity=".22"/><circle cx="300" cy="'+p.cy+'" r="40" fill="'+p.orb+'"/>';
  return '<svg viewBox="0 0 600 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+grad('hSky',p.sky)+'</defs><rect width="600" height="380" fill="url(#hSky)"/>'+(p.stars?starDots(70,11,170):'')+orb+'<rect y="170" width="600" height="210" fill="'+p.sea+'"/><g stroke="'+p.orb+'" stroke-linecap="round" opacity=".55"><path d="M268 184h64M252 200h96M238 218h124M226 238h148"/></g>'+waves(p.waves,p.stroke,230).replace(/V300/g,'V400')+'</svg>';
}
function dayPhase(d=new Date()){ const h=d.getHours(); return h>=5&&h<11?'morning':h>=11&&h<17?'day':h>=17&&h<20?'evening':'night'; }

function paintDesign(){
  document.querySelectorAll('[data-icon]').forEach(e=>{ if(!e.dataset.painted){ e.insertAdjacentHTML('afterbegin', icon(e.dataset.icon)); e.dataset.painted='1'; } });
  document.querySelectorAll('[data-scene]').forEach(e=>{ if(!e.querySelector('svg')) e.insertAdjacentHTML('afterbegin', (SCENES[e.dataset.scene]||SCENES.calm)()); });
  const sf=document.getElementById('starfield');
  if (sf && !sf.childElementCount){ const r=seeded(99); let h=''; for(let k=0;k<80;k++) h+='<i style="left:'+(r()*100).toFixed(2)+'%;top:'+(r()*100).toFixed(2)+'%;animation-delay:-'+(r()*5).toFixed(2)+'s;opacity:'+(.3+r()*.7).toFixed(2)+'"></i>'; sf.innerHTML=h; }
}
function celebrate(btn){
  if (!btn || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  btn.classList.remove('shine'); void btn.offsetWidth; btn.classList.add('shine');
  const r = btn.getBoundingClientRect();
  for (let k=0;k<10;k++){ const s=document.createElement('span'); s.className='spark'; s.textContent='✦'; const a=Math.random()*Math.PI*2, d=40+Math.random()*55;
    s.style.left=(r.left+r.width/2)+'px'; s.style.top=(r.top+r.height/2)+'px'; s.style.setProperty('--dx',(Math.cos(a)*d).toFixed(0)+'px'); s.style.setProperty('--dy',(Math.sin(a)*d).toFixed(0)+'px');
    document.body.append(s); setTimeout(()=>s.remove(),950); }
}

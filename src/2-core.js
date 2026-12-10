'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function shade(hex,p){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(p<0?v*(1+p):v+(255-v)*p)));return'#'+((1<<24)|(f(n>>16)<<16)|(f(n>>8&255)<<8)|f(n&255)).toString(16).slice(1)}
const OL=c=>c.toLowerCase()==='#ffffff'?'#c9bfcf':shade(c,-.32);
const F=(c,w=3)=>`fill="${c}" stroke="${OL(c)}" stroke-width="${w}" stroke-linejoin="round"`;
const limb=(x1,y1,x2,y2,w,c)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${OL(c)}" stroke-width="${w+6}" stroke-linecap="round" fill="none"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const MX=(s,cx=150)=>`<g transform="matrix(-1 0 0 1 ${cx*2} 0)">${s}</g>`;
function star(cx,cy,r,fill,st=''){let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1)}return`<path d="${p}Z" fill="${fill}" ${st}/>`}
function heart(cx,cy,s,fill,st=''){return`<path transform="translate(${cx} ${cy}) scale(${s/10})" d="M0 8C-14 -2 -10 -14 0 -6C10 -14 14 -2 0 8Z" fill="${fill}" ${st}/>`}
const PAL=['#ff8fb3','#ff5c8d','#e94b5b','#ffa95e','#ffde5c','#a8e27d','#5fd0b8','#7cc6ff','#8b95ff','#c49bff','#ffffff','#4d4458'];
const store={get(k,d){try{const v=localStorage.getItem('jm-'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('jm-'+k,JSON.stringify(v));return true}catch(e){return false}}};
const SVG=(vb,inner,extra='')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" ${extra}>${inner}</svg>`;

/* sound */
let AC=null,soundOn=store.get('snd',true);
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,d=.15,type='sine',v=.18,f2=0,t0=0){const a=ac();if(!a||!soundOn)return;const t=a.currentTime+t0,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05)}
function noise(d=.3,v=.12,fq=1200){const a=ac();if(!a||!soundOn)return;const b=a.createBuffer(1,Math.floor(a.sampleRate*d),a.sampleRate),ch=b.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=(Math.random()*2-1)*(1-i/ch.length);const s=a.createBufferSource();s.buffer=b;const fl=a.createBiquadFilter();fl.type='bandpass';fl.frequency.value=fq;const g=a.createGain();g.gain.value=v;s.connect(fl);fl.connect(g);g.connect(a.destination);s.start()}
const SFX={pop:()=>tone(520,.12,'sine',.16,900),tap:()=>tone(720,.06,'triangle',.1),ding:()=>{tone(880,.25,'sine',.15);tone(1320,.35,'sine',.1,0,.08)},yay:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,'triangle',.14,0,i*.09)),boo:()=>tone(330,.3,'sine',.14,220),splash:()=>noise(.35,.3,1500),chomp:()=>{tone(190,.07,'square',.06);tone(150,.07,'square',.05,0,.09)},coin:()=>{tone(988,.08,'square',.05);tone(1319,.25,'square',.05,0,.08)},snap:()=>noise(.12,.35,3200),rub:()=>noise(.08,.08,2400),giggle:()=>[900,1100,950,1200].forEach((f,i)=>tone(f,.08,'sine',.1,0,i*.08))};
function sfx(k){try{SFX[k]&&SFX[k]()}catch(e){}}
let VOICE=null;
function pickVoice(){try{const vs=speechSynthesis.getVoices();VOICE=vs.find(v=>/^ms/i.test(v.lang))||vs.find(v=>/^id/i.test(v.lang))||null}catch(e){}}
if('speechSynthesis'in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function say(t){if(!soundOn||!('speechSynthesis'in window))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);if(VOICE){u.voice=VOICE;u.lang=VOICE.lang}else u.lang='ms-MY';u.rate=.95;u.pitch=1.15;speechSynthesis.speak(u)}catch(e){}}

/* ui helpers */
let toastT;
function toast(t,speak=true){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2600);if(speak)say(t.replace(/[^\p{L}\p{N}\s,.!?'-]/gu,''))}
function modal(html,btns){const ov=$('#ov'),mb=$('#mbox');mb.innerHTML=html+(btns&&btns.length?'<div class="mrow">'+btns.map((b,i)=>`<button class="${b.cls||'bb'}" data-mi="${i}">${b.t}</button>`).join('')+'</div>':'');ov.classList.add('on');$$('[data-mi]',mb).forEach(el=>el.onclick=()=>{sfx('tap');const b=btns[+el.dataset.mi];if(!b.keep)closeModal();b.fn&&b.fn()});return mb}
function closeModal(){$('#ov').classList.remove('on')}
function ask(q,yes){modal(`<h3>${q}</h3>`,[{t:'Tak',cls:'bb'},{t:'Ya',cls:'big',fn:yes}])}
function svgPt(svg,e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}

/* pictures */
function svgToJpg(svgStr,W,H){return new Promise((res,rej)=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.drawImage(img,0,0,W,H);res(c.toDataURL('image/jpeg',.86))};img.onerror=rej;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgStr)})}
function saveAlbum(img){const a=store.get('album',[]);a.unshift({t:Date.now(),img});if(a.length>30)a.length=30;while(!store.set('album',a)&&a.length>1)a.pop()}
async function sharePic(img){try{const blob=await(await fetch(img)).blob();const f=new File([blob],'jom-main.jpg',{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}const a=document.createElement('a');a.href=img;a.download='jom-main.jpg';document.body.appendChild(a);a.click();a.remove()}
function showPic(img,idx){modal(`<h3>${idx==null?'Cantiknya! Dah simpan dalam Album 🎉':'Gambar'}</h3><img id="vImg" src="${img}" alt="Gambar"><p class="hint">Tip: tekan lama pada gambar untuk simpan ke Foto.</p>`,[{t:'📤 Simpan ke Foto',cls:'bb',keep:1,fn:()=>sharePic(img)},...(idx!=null?[{t:'🗑️ Padam',cls:'bb',fn:()=>ask('Padam gambar ni?',()=>{const a=store.get('album',[]);a.splice(idx,1);store.set('album',a);GAMES.album.enter()})}]:[]),{t:'Tutup',cls:'big'}])}
async function snap(svgStr,W,H){sfx('snap');try{const img=await svgToJpg(svgStr,W,H);saveAlbum(img);showPic(img)}catch(e){toast('Alamak, tak dapat simpan gambar')}}

/* nav */
const GAMES={};let cur='home';
function go(id){$('#toast').classList.remove('on');if(GAMES[cur]&&GAMES[cur].exit)GAMES[cur].exit();$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));cur=id;if(GAMES[id]&&GAMES[id].enter)GAMES[id].enter()}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){sfx('tap');go(g.dataset.go)}if(e.target.closest('.back')){sfx('tap');try{speechSynthesis.cancel()}catch(_){}go('home')}});
document.addEventListener('touchstart',()=>ac(),{once:true,passive:true});
document.addEventListener('gesturestart',e=>e.preventDefault());
function setSnd(){$('#sndBtn').textContent=soundOn?'🔊 Bunyi':'🔇 Senyap'}
$('#sndBtn').onclick=()=>{soundOn=!soundOn;store.set('snd',soundOn);setSnd();if(soundOn)sfx('ding');else try{speechSynthesis.cancel()}catch(e){}};
setSnd();

/* generic option tray: groups -> html; each group {t,key,n:[names],none,thumb(i),sw:[colors],swn:[names],sel} */
function tray(groups,state){return groups.map((g,gi)=>{let h=g.t?`<div class="gt" data-gt="${gi}">${g.t}</div>`:'';if(g.sw){h+='<div class="sws">'+g.sw.map((c,i)=>g.swn?`<button class="swl ${state[g.key]===i?'sel':''}" data-g="${gi}" data-v="${i}"><span class="sw" style="background:${c}"></span>${g.swn[i]}</button>`:`<button class="sw ${state[g.key]===i?'sel':''}" data-g="${gi}" data-v="${i}" style="background:${c}" aria-label="warna ${i+1}"></button>`).join('')+'</div>'}else{const vals=(g.none?[-1]:[]).concat(g.n.map((_,i)=>i));h+='<div class="grid">'+vals.map(v=>`<button class="opt ${(g.isSel?g.isSel(v):state[g.key]===v)?'sel':''}" data-g="${gi}" data-v="${v}">${g.thumb(v)}<span>${v<0?'Tiada':g.n[v]}</span></button>`).join('')+'</div>'}return h}).join('')}
function tabsHtml(tabs,on){return tabs.map((t,i)=>`<button class="tab ${i===on?'on':''}" data-t="${i}"><span class="e">${t.ic}</span>${t.n}</button>`).join('')}

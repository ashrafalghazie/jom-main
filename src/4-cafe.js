/* ===== Kedai Kek & Aiskrim ===== */
const FL=[['Vanila','#fff2cf'],['Coklat','#9a5b3b'],['Strawberi','#ffb3c6'],['Pandan','#a5df8c'],['Blueberi','#b7b8ff'],['Mangga','#ffcf5a']];
const CASEC=[['Merah jambu','#ff8fb3'],['Biru','#7cc6ff'],['Kuning','#ffde5c'],['Hijau','#a8e27d'],['Ungu','#c49bff'],['Oren','#ffa95e']];
const TN={straw:'Strawberi',cherry:'Ceri',candle:'Lilin',spr:'Taburan',star:'Bintang',heart:'Hati',wafer:'Wafer',choc:'Coklat'};
const TOPL={kek:['straw','cherry','candle','spr','star','heart'],cup:['straw','cherry','choc','spr','star','heart'],ais:['straw','cherry','wafer','spr','star','heart']};
const SPR=[[-.42,2,20],[-.3,-3,-30],[-.18,4,60],[-.06,-2,10],[.06,3,-50],[.18,-3,35],[.3,2,-15],[.42,-1,70],[-.36,7,80],[-.12,8,-70],[.12,8,25],[.36,6,-40]];
const SPRC=['#ff5c8d','#7cc6ff','#ffde5c','#a8e27d','#c49bff','#fff'];
function topping(t,x,y,w){let s='';const xs=[x-w*.28,x,x+w*.28];
 if(t==='straw')xs.forEach((cx,i)=>{const cy=y-(i===1?16:8);s+=`<g transform="translate(${cx} ${cy})"><path d="M-12 -8Q-13 -22 0 -22Q13 -22 12 -8Q8 10 0 14Q-8 10 -12 -8Z" ${F('#f0405e',2.5)}/><path d="M-9 -20L-4 -27L0 -21L4 -27L9 -20Z" fill="#6cbf5a"/><circle cx="-5" cy="-10" r="1.6" fill="#fff6"/><circle cx="4" cy="-4" r="1.6" fill="#fff6"/><circle cx="-2" cy="3" r="1.6" fill="#fff6"/></g>`});
 else if(t==='cherry')s+=`<path d="M${x} ${y-24}Q${x+4} ${y-48} ${x+18} ${y-54}" stroke="#5d8a3a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y-14}" r="15" ${F('#e8314f',2.5)}/><circle cx="${x-5}" cy="${y-19}" r="4.5" fill="#fff" opacity=".7"/>`;
 else if(t==='candle')xs.forEach((cx,i)=>{const h=34;s+=`<rect x="${cx-5}" y="${y-h}" width="10" height="${h}" rx="3" fill="${['#7cc6ff','#ff8fb3','#a8e27d'][i]}" stroke="#fff" stroke-width="2"/><path d="M${cx} ${y-h-20}Q${cx+8} ${y-h-8} ${cx} ${y-h-2}Q${cx-8} ${y-h-8} ${cx} ${y-h-20}Z" fill="#ffb02e"/><path d="M${cx} ${y-h-13}Q${cx+3} ${y-h-7} ${cx} ${y-h-4}Q${cx-3} ${y-h-7} ${cx} ${y-h-13}Z" fill="#fff6a8"/>`});
 else if(t==='spr')SPR.forEach(([dx,dy,r],i)=>s+=`<rect x="${(x+dx*w-5).toFixed(1)}" y="${y+dy-2}" width="10" height="4" rx="2" fill="${SPRC[i%6]}" transform="rotate(${r} ${(x+dx*w).toFixed(1)} ${y+dy})"/>`);
 else if(t==='star')xs.forEach((cx,i)=>s+=star(cx,y-(i===1?18:10),i===1?16:12,'#ffd34d','stroke="#e0a91f" stroke-width="2"'));
 else if(t==='heart')xs.forEach((cx,i)=>s+=heart(cx,y-(i===1?14:8),i===1?28:22,i===1?'#ff5c8d':'#ff8fb3','stroke="#c93a66" stroke-width="1.2"'));
 else if(t==='wafer')s+=`<g transform="rotate(18 ${x+10} ${y})"><rect x="${x+2}" y="${y-58}" width="18" height="60" rx="3" ${F('#e6b062',2.5)}/><path d="M${x+2} ${y-40}h18M${x+2} ${y-22}h18M${x+11} ${y-58}v60" stroke="#b8833c" stroke-width="2"/></g>`;
 else if(t==='choc')xs.forEach((cx,i)=>s+=`<path d="M${cx-11} ${y-4}Q${cx} ${y-30} ${cx+11} ${y-4}Z" ${F('#6b3d26',2)}/>`);
 return s}
function cakeArt(o){let s='<ellipse cx="150" cy="262" rx="124" ry="17" fill="#fff" stroke="#e3d6e6" stroke-width="3"/>';const f=FL[o.fl][1],c=FL[o.cr][1];let topY=255;
 for(let i=0;i<o.lay;i++){const w=210-i*46,yb=256-i*54,x1=150-w/2;s+=`<rect x="${x1}" y="${yb-52}" width="${w}" height="52" rx="10" ${F(f)}/><rect x="${x1-3}" y="${yb-58}" width="${w+6}" height="18" rx="9" ${F(c)}/>`;for(let j=0;j<w/22;j++){const cx=x1+11+j*22;s+=`<ellipse cx="${cx}" cy="${yb-42+(j%2?7:3)}" rx="9" ry="${j%2?11:7}" fill="${c}"/>`}topY=yb-58}
 if(o.tp!=null&&o.tp>=0)s+=topping(TOPL.kek[o.tp],150,topY+4,210-(o.lay-1)*46);return s}
function cupArt(o){const c=FL[o.cr][1],k=CASEC[o.cs][1];let s=`<path d="M88 168L212 168L192 262L108 262Z" ${F(k)}/>`+[112,132,150,168,188].map(x=>`<path d="M${x} 172L${x+(150-x)*.16} 258" stroke="${OL(k)}" stroke-width="2.5"/>`).join('');s+=`<ellipse cx="150" cy="160" rx="72" ry="24" ${F(c)}/><ellipse cx="150" cy="134" rx="54" ry="20" ${F(c)}/><ellipse cx="150" cy="110" rx="36" ry="16" ${F(c)}/><path d="M138 100Q150 70 162 100Z" ${F(c)}/>`;if(o.tp!=null&&o.tp>=0)s+=topping(TOPL.cup[o.tp],150,100,80);return s}
function iceArt(o){let s='';if(o.hd===0)s+=`<path d="M104 178L196 178L150 288Z" ${F('#e8b46a')}/><path d="M118 196L170 250M140 186L182 214M126 222L160 272M182 196L132 250M160 186L118 214M174 222L140 272" stroke="#c48a3e" stroke-width="2.5"/>`;else s+=`<path d="M92 182L208 182L192 268L108 268Z" ${F('#ffd0e0')}/><path d="M118 184L124 266M150 184V268M182 184L176 266" stroke="#ff8fb3" stroke-width="5"/>`;
 const base=o.hd===0?166:170;o.sc.forEach((f,i)=>{const y=base-i*44,c=FL[f][1];s+=`<circle cx="150" cy="${y}" r="44" ${F(c)}/>`+[-30,-10,10,30].map((dx,j)=>`<ellipse cx="${150+dx}" cy="${y+36+(j%2?4:0)}" rx="11" ry="${j%2?12:9}" fill="${c}"/>`).join('')+`<ellipse cx="136" cy="${y-18}" rx="10" ry="6" fill="#fff" opacity=".45"/>`});
 if(o.tp!=null&&o.tp>=0){const ty=o.sc.length?base-(o.sc.length-1)*44-34:base;s+=topping(TOPL.ais[o.tp],150,ty,70)}return s}
const ART={kek:cakeArt,cup:cupArt,ais:iceArt};
const KIND=[{k:'kek',ic:'🎂',n:'Kek'},{k:'cup',ic:'🧁',n:'Kek Cawan'},{k:'ais',ic:'🍦',n:'Aiskrim'}];
const CUST=[
 {n:'Encik Beruang',c:'#b98257',ears:c=>`<circle cx="52" cy="54" r="22" ${F(c)}/><circle cx="148" cy="54" r="22" ${F(c)}/><circle cx="52" cy="54" r="11" fill="#e9c4a2"/><circle cx="148" cy="54" r="11" fill="#e9c4a2"/>`,mz:'#f0d3b5'},
 {n:'Cik Arnab',c:'#fbf6f2',ears:c=>`<ellipse cx="74" cy="26" rx="15" ry="44" ${F(c)}/><ellipse cx="126" cy="26" rx="15" ry="44" ${F(c)}/><ellipse cx="74" cy="30" rx="7" ry="32" fill="#ffc2d4"/><ellipse cx="126" cy="30" rx="7" ry="32" fill="#ffc2d4"/>`,mz:'#fff'},
 {n:'Adik Panda',c:'#ffffff',ears:c=>`<circle cx="54" cy="52" r="20" fill="#3d3540"/><circle cx="146" cy="52" r="20" fill="#3d3540"/>`,mz:'#fff',patch:1},
 {n:'Kak Musang',c:'#f39a4b',ears:c=>`<path d="M44 70L50 18L92 50Z" ${F(c)}/><path d="M156 70L150 18L108 50Z" ${F(c)}/>`,mz:'#fff6ec'},
 {n:'Pak Katak',c:'#8fd16a',ears:c=>`<circle cx="68" cy="52" r="24" ${F(c)}/><circle cx="132" cy="52" r="24" ${F(c)}/>`,mz:'#c9eeb0',frog:1},
 {n:'Anak Ayam',c:'#ffd84d',ears:c=>`<path d="M96 40Q90 18 104 26Q108 14 114 30" ${F(c)}/>`,mz:null,beak:1}];
function custArt(i,mood,shirt){const C=CUST[i],c=C.c;let s=`<path d="M38 232Q38 168 100 166Q162 168 162 232Z" ${F(shirt)}/>`+C.ears(c)+`<ellipse cx="100" cy="104" rx="66" ry="62" ${F(c)}/>`;
 if(C.patch)s+=`<ellipse cx="76" cy="100" rx="17" ry="21" fill="#3d3540" transform="rotate(25 76 100)"/><ellipse cx="124" cy="100" rx="17" ry="21" fill="#3d3540" transform="rotate(-25 124 100)"/>`;
 if(C.mz)s+=`<ellipse cx="100" cy="126" rx="${C.frog?40:28}" ry="${C.frog?18:20}" fill="${C.mz}"/>`;
 const ex=C.frog?[68,132]:[78,122],ey=C.frog?52:98,ec=C.patch?'#fff':INK;
 ex.forEach(x=>s+=mood==='happy'?`<path d="M${x-9} ${ey+3}Q${x} ${ey-10} ${x+9} ${ey+3}" stroke="${C.frog?INK:ec}" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<circle cx="${x}" cy="${ey}" r="${C.frog?9:7}" fill="${C.frog?INK:ec}"/><circle cx="${x+2}" cy="${ey-3}" r="2.4" fill="${C.patch?INK:'#fff'}"/>`);
 if(C.beak)s+=`<path d="M88 112L112 112L100 128Z" fill="#ff9d3c" stroke="#d9772a" stroke-width="2"/>`;else s+=`<ellipse cx="100" cy="116" rx="9" ry="6" fill="${C.c==='#fbf6f2'?'#ff9fb4':'#4a3540'}"/>`;
 const my=C.beak?140:128;s+=mood==='happy'?`<path d="M84 ${my}Q100 ${my+20} 116 ${my}Z" fill="#c2405e"/>`:mood==='hmm'?`<path d="M88 ${my+6}H112" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:`<path d="M88 ${my}Q100 ${my+10} 112 ${my}" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 s+=`<ellipse cx="58" cy="124" rx="10" ry="6" fill="#ff8fa8" opacity=".55"/><ellipse cx="142" cy="124" rx="10" ry="6" fill="#ff8fa8" opacity=".55"/>`;
 return SVG('0 -20 200 252',s)}
const NUMW=['','satu','dua','tiga'];
const lc=s=>s.toLowerCase();
function orderText(k,o){if(k==='kek')return`Kek ${lc(FL[o.fl][0])} ${NUMW[o.lay]} tingkat, krim ${lc(FL[o.cr][0])}, hiasan ${lc(TN[TOPL.kek[o.tp]])}`;if(k==='cup')return`Kek cawan ${lc(CASEC[o.cs][0])}, krim ${lc(FL[o.cr][0])}, hiasan ${lc(TN[TOPL.cup[o.tp]])}`;return`Aiskrim ${o.hd?'dalam cawan':'kon'}, ${NUMW[o.sc.length]} skop: ${o.sc.map(f=>lc(FL[f][0])).join(', ')}. Hiasan ${lc(TN[TOPL.ais[o.tp]])}`}
function newOrder(k){if(k==='kek')return{lay:1+rnd(3),fl:rnd(6),cr:rnd(6),tp:rnd(6)};if(k==='cup')return{cs:rnd(6),cr:rnd(6),tp:rnd(6)};const n=1+rnd(3);return{hd:rnd(2),sc:Array.from({length:n},()=>rnd(6)),tp:rnd(6)}}
const blank=k=>k==='kek'?{lay:1,fl:0,cr:0,tp:-1}:k==='cup'?{cs:0,cr:0,tp:-1}:{hd:0,sc:[],tp:-1};
const price=(k,o)=>k==='kek'?3+o.lay*2:k==='cup'?3+(o.tp%2):1+o.sc.length*2;
let CF=store.get('cafe',{kind:0,money:false,coins:0});let cO,cB,cCust,cShirt,cBusy=false;
const ck=()=>KIND[CF.kind].k;
function cGroups(){const k=ck(),T=TOPL[k];const tops={t:'Hiasan',key:'tp',n:T.map(t=>TN[t]),thumb:v=>SVG('-46 -64 92 74',`<ellipse cx="0" cy="2" rx="40" ry="10" fill="#fff2cf" stroke="#e8d7b0" stroke-width="2"/>`+topping(T[v],0,0,64))};
 if(k==='kek')return[{t:'Tingkat',key:'lay',n:['1 tingkat','2 tingkat','3 tingkat'],isSel:v=>cB.lay===v+1,thumb:v=>SVG('20 60 260 220',cakeArt({lay:v+1,fl:cB.fl,cr:cB.cr,tp:-1}))},{t:'Perisa kek',key:'fl',sw:FL.map(x=>x[1]),swn:FL.map(x=>x[0])},{t:'Krim',key:'cr',sw:FL.map(x=>x[1]),swn:FL.map(x=>x[0])},tops];
 if(k==='cup')return[{t:'Warna cawan',key:'cs',sw:CASEC.map(x=>x[1]),swn:CASEC.map(x=>x[0])},{t:'Krim',key:'cr',sw:FL.map(x=>x[1]),swn:FL.map(x=>x[0])},tops];
 return[{t:'Bekas',key:'hd',n:['Kon','Cawan'],thumb:v=>SVG('80 120 140 175',iceArt({hd:v,sc:[],tp:-1}))},{t:'Skop (tekan untuk tambah, max 3)',key:'sc',sw:FL.map(x=>x[1]),swn:FL.map(x=>x[0]),add:1},tops]}
function cDraw(){const k=ck();$('#build').innerHTML=SVG('0 0 300 290',ART[k](cB));const g=cGroups();const st={...cB,lay:cB.lay};$('#cOpts').innerHTML=tray(g,k==='ais'?{...cB,sc:-9}:st)+(k==='ais'?`<div class="mrow"><button class="bb" id="cUndo">↩️ Buang skop atas</button></div>`:'');$('#cOpts')._gs=g;const u=$('#cUndo');if(u)u.onclick=()=>{cB.sc.pop();sfx('pop');cDraw()}}
function cOrder(){const k=ck();cO=newOrder(k);cB=blank(k);cCust=rnd(CUST.length);cShirt=pick(PAL.slice(0,10));$('#cust').innerHTML=custArt(cCust,'n',cShirt);$('#cust').className='in';$('#order').innerHTML=SVG('0 0 300 290',ART[k](cO));const ot=orderText(k,cO),nm=CUST[cCust].n;$('#orderTxt').textContent=ot;cDraw();setTimeout(()=>say(`Hai! Saya ${nm}. Saya nak ${ot}.`),350)}
function cCoins(){$('#coins').textContent='RM'+CF.coins;$('#mBtn').classList.toggle('hot',CF.money);store.set('cafe',CF)}
$('#cTabs').onclick=e=>{const t=e.target.closest('[data-t]');if(!t||cBusy)return;sfx('tap');CF.kind=+t.dataset.t;$('#cTabs').innerHTML=tabsHtml(KIND,CF.kind);cCoins();cOrder()};
$('#cOpts').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=$('#cOpts')._gs[+b.dataset.g],v=+b.dataset.v;$$('.gt.bad').forEach(x=>x.classList.remove('bad'));if(g.add){if(cB.sc.length>=3){toast('Dah 3 skop! Tekan ↩️ untuk buang.');return}cB.sc.push(v)}else if(g.key==='lay')cB.lay=v+1;else if(g.key==='tp'&&cB.tp===v)cB.tp=-1;else cB[g.key]=v;sfx('pop');const st=$('#cOpts').scrollTop;cDraw();$('#cOpts').scrollTop=st;$('#build svg').classList.add('pop')};
$('#cReset').onclick=()=>{cB=blank(ck());sfx('pop');cDraw()};
$('#mBtn').onclick=()=>{CF.money=!CF.money;cCoins();toast(CF.money?'Mod Kira Baki: hidup 💰':'Mod Kira Baki: tutup')};
$('#cDone').onclick=()=>{if(cBusy)return;const k=ck(),gs=cGroups(),bad=[];gs.forEach((g,i)=>{const a=cB[g.key],b=cO[g.key];const same=g.add?a.slice().sort().join()===b.slice().sort().join():a===b;if(!same)bad.push(i)});
 if(bad.length){sfx('boo');$('#cust').innerHTML=custArt(cCust,'hmm',cShirt);bad.forEach(i=>{const el=$(`[data-gt="${i}"]`);if(el){el.classList.remove('bad');void el.offsetWidth;el.classList.add('bad')}});toast('Hmm, belum sama. Semak: '+bad.map(i=>gs[i].t.split(' (')[0]).join(', '));setTimeout(()=>$('#cust').innerHTML=custArt(cCust,'n',cShirt),1800);return}
 cBusy=true;sfx('yay');$('#cust').innerHTML=custArt(cCust,'happy',cShirt);const p=price(k,cO);if(CF.money)cMoney(p);else{say('Sedapnya! Terima kasih!');toast(`Terima kasih! +RM${p} 🪙`,false);sfx('coin');CF.coins+=p;cCoins();cNext()}};
function note(v){const col={1:'#5a9bd8',5:'#55b36b',10:'#e2565b',20:'#f0a13a',50:'#3fb5a8'}[v];return SVG('0 0 160 80',`<rect x="3" y="3" width="154" height="74" rx="10" fill="${col}" stroke="${shade(col,-.3)}" stroke-width="4"/><rect x="12" y="12" width="136" height="56" rx="6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><circle cx="132" cy="40" r="16" fill="#fff" opacity=".35"/><text x="16" y="51" font-family="system-ui,sans-serif" font-weight="800" font-size="28" fill="#fff">RM${v}</text>`)}
function cMoney(p){const pay=p<5?5:10,ch=pay-p;const opts=shuffle([...new Set([ch,ch+1,ch>1?ch-1:ch+2,ch+2])].slice(0,3));if(!opts.includes(ch))opts[0]=ch;const mb=modal(`<h3>Kira baki 💰</h3><div class="cash"><div class="tag">Harga RM${p}</div><div>${note(pay)}<p>Pelanggan bayar RM${pay}</p></div></div><p>Berapa baki untuk pelanggan?</p><p class="hint">RM${pay} − RM${p} = ?</p><div class="chg">${shuffle(opts).map(v=>`<button data-c="${v}">RM${v}</button>`).join('')}</div>`);say(`Harga ${p} ringgit. Pelanggan bayar ${pay} ringgit. Berapa baki?`);
 $$('[data-c]',mb).forEach(b=>b.onclick=()=>{if(+b.dataset.c===ch){sfx('coin');closeModal();CF.coins+=p;cCoins();toast(`Betul! Baki RM${ch}. +RM${p} 🪙`);cNext()}else{sfx('boo');b.classList.add('bad');say('Cuba lagi')}})}
function cNext(){setTimeout(()=>{$('#cust').className='out';setTimeout(()=>{cBusy=false;cOrder()},500)},1300)}
GAMES.cafe={enter(){$('#cTabs').innerHTML=tabsHtml(KIND,CF.kind);cCoins();cBusy=false;cOrder()}};

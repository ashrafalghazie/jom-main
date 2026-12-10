/* ===== Salun Dandan Patung ===== */
const SKIN=['#ffe7d9','#f9d2b3','#e6b08a','#c48562','#8e5b3e'];
const HAIRC=['#3b2b25','#6e4428','#b8773d','#f1cf6b','#f390b9','#a982e6','#62b5ea','#f4f1ee'];
const INK='#3a2838';
const curlB=c=>{let s='';for(let i=0;i<=14;i++){const a=(160+220*i/14)*Math.PI/180;s+=`<circle cx="${(150+80*Math.cos(a)).toFixed(1)}" cy="${(124+76*Math.sin(a)).toFixed(1)}" r="27" ${F(c)}/>`}[[70,196],[230,196],[80,232],[220,232]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="24" ${F(c)}/>`);return s};
const curlF=c=>[[86,118,18],[96,92,20],[116,74,22],[140,64,22],[164,64,22],[186,74,22],[204,92,20],[214,118,18],[112,100,16],[134,92,16],[158,90,16],[182,98,16]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" ${F(c)}/>`).join('');
const CAP=c=>`<path d="M78 126Q74 52 150 50Q226 52 222 126Q150 100 78 126Z" ${F(c)}/>`;
const HF=[
 c=>`<path d="M78 130Q74 52 150 50Q226 52 222 130Q216 108 208 100L198 110L186 98L172 110L160 96L148 110L136 96L124 110L112 98L100 110L92 102Q84 112 78 130Z" ${F(c)}/>`,
 c=>`<path d="M78 134Q72 50 150 50Q228 52 222 134Q214 98 192 86Q156 110 104 98Q88 110 78 134Z" ${F(c)}/>`,
 curlF];
const HAIR=[
 {n:'Panjang',b:c=>`<path d="M80 112Q62 210 86 304Q150 322 214 304Q238 210 220 112Q150 34 80 112Z" ${F(c)}/>`,f:0},
 {n:'Pendek',b:c=>`<path d="M74 116Q64 200 94 208L206 208Q236 200 226 116Q150 36 74 116Z" ${F(c)}/>`,f:1},
 {n:'Tocang',b:c=>CAP(c)+`<path d="M82 150Q34 176 42 246Q48 272 66 262Q72 214 96 166Z" ${F(c)}/>`+MX(`<path d="M82 150Q34 176 42 246Q48 272 66 262Q72 214 96 166Z" ${F(c)}/>`),f:0,ties:1},
 {n:'Sanggul',b:c=>`<circle cx="150" cy="48" r="31" ${F(c)}/>`+CAP(c),f:1},
 {n:'Ekor Kuda',b:c=>`<path d="M196 84Q276 92 264 204Q258 256 230 280Q248 206 212 122Z" ${F(c)}/>`+CAP(c),f:1},
 {n:'Kerinting',b:curlB,f:2},
 {n:'Tudung',tud:1}];
const EYES=['Bulat','Senyum','Kenyit','Bulu Mata'];
const MOUTHS=['Senyum','Ketawa','Wah!','Jelir'];
function eyeBig(x){return`<ellipse cx="${x}" cy="136" rx="11" ry="14" fill="${INK}"/><circle cx="${x+4}" cy="131" r="4.5" fill="#fff"/><circle cx="${x-3}" cy="141" r="2" fill="#fff"/>`}
const eyeArc=x=>`<path d="M${x-11} 140Q${x} 124 ${x+11} 140" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
function eyesSvg(st){const l=122,r=178;if(st===1)return eyeArc(l)+eyeArc(r);if(st===2)return eyeBig(l)+eyeArc(r);let s=eyeBig(l)+eyeBig(r);if(st===3){const lash=`<path d="M112 130L104 124M111 137L102 135M114 124L109 116" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;s+=lash+MX(lash)}return s}
function mouthSvg(st){const m='#b9475f';if(st===1)return`<path d="M136 158Q150 157 164 158Q162 178 150 178Q138 178 136 158Z" fill="${m}"/><ellipse cx="150" cy="172" rx="7" ry="4" fill="#ff9fb4"/>`;if(st===2)return`<ellipse cx="150" cy="166" rx="7" ry="9" fill="${m}"/>`;let s=`<path d="M138 160Q150 172 162 160" stroke="${m}" stroke-width="4" fill="none" stroke-linecap="round"/>`;if(st===3)s+=`<path d="M147 166Q148 178 155 177Q161 175 158 165Z" fill="#ff8fa8" stroke="${m}" stroke-width="2"/>`;return s}
const TORSO='M106 206Q150 196 194 206L200 302Q150 310 100 302Z';
const sleeveS=c=>limb(112,212,100,250,28,c)+MX(limb(112,212,100,250,28,c));
const sleeveL=c=>limb(112,212,88,292,25,c)+MX(limb(112,212,88,292,25,c));
const puff=c=>`<circle cx="110" cy="220" r="19" ${F(shade(c,.3))}/>`+MX(`<circle cx="110" cy="220" r="19" ${F(shade(c,.3))}/>`);
const neckline=c=>`<path d="M136 203Q150 216 164 203" fill="none" stroke="${OL(c)}" stroke-width="3"/>`;
const TOPS=[
 {n:'Baju-T',d:c=>sleeveS(c)+`<path d="${TORSO}" ${F(c)}/>`+neckline(c)+heart(150,250,14,'#fff','opacity=".8"')},
 {n:'Lengan Panjang',d:c=>sleeveL(c)+`<path d="${TORSO}" ${F(c)}/>`+neckline(c)+star(150,252,13,'#fff','opacity=".8"')},
 {n:'Singlet',d:c=>`<path d="M122 214L126 198M178 214L174 198" stroke="${OL(c)}" stroke-width="10" stroke-linecap="round"/><path d="M122 214L126 198M178 214L174 198" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M112 212Q150 224 188 212L198 302Q150 310 102 302Z" ${F(c)}/>`},
 {n:'Blaus Kembang',d:c=>puff(c)+`<path d="${TORSO}" ${F(c)}/>`+`<path d="M132 202L150 222L134 230Z" ${F('#ffffff')}/>`+MX(`<path d="M132 202L150 222L134 230Z" ${F('#ffffff')}/>`)+[242,264,286].map(y=>`<circle cx="150" cy="${y}" r="4" fill="${OL(c)}"/>`).join('')},
 {n:'Hoodie',d:c=>sleeveL(c)+`<path d="${TORSO}" ${F(c)}/><path d="M116 206Q150 238 184 206Q176 194 150 196Q124 194 116 206Z" ${F(shade(c,-.12))}/><path d="M122 266L178 266L186 298L114 298Z" ${F(shade(c,-.08))}/><path d="M142 216L140 248M158 216L160 248" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`},
 {n:'Sweater Belang',d:c=>sleeveL(c)+`<path d="${TORSO}" ${F(c)}/><path d="M104 236H196M102 262H198M101 288H199" stroke="#fff" stroke-opacity=".6" stroke-width="9"/>`+neckline(c)},
 {n:'Baju Kurung',d:c=>sleeveL(c)+`<path d="M104 206Q150 196 196 206L212 366Q150 378 88 366Z" ${F(c)}/><path d="M140 203L150 226L160 203" fill="none" stroke="${OL(c)}" stroke-width="3"/>`+[[118,262],[178,292],[128,330],[176,344],[150,300]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#fff" opacity=".75"/><circle cx="${x}" cy="${y}" r="2.5" fill="#ffd34d"/>`).join('')}];
function zig(y1,h1,h2,y2,n){let p=`M${150-h1} ${y1}L${150+h1} ${y1}L${150+h2} ${y2}`;for(let i=1;i<2*n;i++){const x=150+h2-h2*i/n;p+=`L${x.toFixed(1)} ${i%2?y2-12:y2}`}return p+`L${150-h2} ${y2}Z`}
const band=c=>`<path d="M104 292H196" stroke="${shade(c,-.15)}" stroke-width="7"/>`;
const BOTS=[
 {n:'Skirt',d:c=>`<path d="M104 290L196 290L218 372Q150 386 82 372Z" ${F(c)}/>`+band(c)},
 {n:'Skirt Tutu',d:c=>`<path d="${zig(290,46,78,354,7)}" ${F(shade(c,.4))}/><path d="${zig(290,46,64,334,6)}" ${F(c)}/>`+band(c)},
 {n:'Seluar Panjang',d:c=>`<path d="M104 290L196 290L192 440L156 440L150 334L144 440L108 440Z" ${F(c)}/>`+band(c)},
 {n:'Seluar Pendek',d:c=>`<path d="M104 290L196 290L201 352L156 352L150 330L144 352L99 352Z" ${F(c)}/>`+band(c)},
 {n:'Kain Panjang',d:c=>`<path d="M104 290L196 290L212 436Q150 446 88 436Z" ${F(c)}/><path d="M168 330L176 436" stroke="${OL(c)}" stroke-width="2.5"/>`+band(c)},
 {n:'Skirt Polka',d:c=>`<path d="M104 290L196 290L222 376Q150 390 78 376Z" ${F(c)}/>`+[[120,320],[150,340],[180,318],[104,360],[136,366],[168,366],[198,356],[150,306]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#fff"/>`).join('')+band(c)}];
const wings=()=>{const w=`<path d="M140 236Q70 150 44 214Q38 262 92 270Q58 300 92 320Q126 320 146 262Z" fill="#e2f4ff" fill-opacity=".92" stroke="#9fd0f0" stroke-width="3"/>`;return w+MX(w)};
const DRESS=[
 {n:'Gaun Puteri',d:c=>puff(c)+`<path d="M112 278L188 278Q236 350 238 432Q150 452 62 432Q64 350 112 278Z" ${F(c)}/><path d="M108 206Q150 196 192 206L188 288L112 288Z" ${F(c)}/><path d="M110 284H190" stroke="${shade(c,.55)}" stroke-width="11" stroke-linecap="round"/>`+Array.from({length:9},(_,i)=>`<circle cx="${70+i*20}" cy="${436+(i===0||i===8?-4:0)}" r="9" fill="${shade(c,.6)}"/>`).join('')+star(130,360,7,'#fff')+star(176,392,6,'#fff')+star(150,330,5,'#fff')},
 {n:'Gaun Musim Panas',d:c=>`<path d="M122 214L126 198M178 214L174 198" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M110 284L190 284L222 384Q150 398 78 384Z" ${F(c)}/><path d="M114 212Q150 222 186 212L190 290L110 290Z" ${F(c)}/>`+[[120,320],[176,340],[140,366],[198,372],[100,370],[160,306]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff"/><circle cx="${x}" cy="${y}" r="3" fill="#ffd34d"/>`).join('')},
 {n:'Gaun Pari-pari',back:wings,d:c=>`<path d="${zig(284,40,84,402,6)}" ${F(shade(c,.45))}/><path d="${zig(284,40,68,370,5)}" ${F(c)}/><path d="M112 212Q150 222 188 212L190 290L110 290Z" ${F(c)}/>`+star(126,330,6,'#fff')+star(170,350,7,'#fff')+star(146,384,5,'#fff')+star(196,386,5,'#fff')},
 {n:'Gaun Raya',d:c=>sleeveL(c)+`<path d="M106 206Q150 196 194 206L198 284Q228 360 224 440Q150 454 76 440Q72 360 102 284Z" ${F(c)}/><path d="M102 286H198" stroke="#ffd34d" stroke-width="12"/>`+Array.from({length:7},(_,i)=>`<circle cx="${92+i*19.5}" cy="420" r="4.5" fill="#ffd34d"/>`).join('')+`<path d="M140 203L150 222L160 203" fill="none" stroke="#ffd34d" stroke-width="4"/>`},
 {n:'Jumpsuit',d:c=>sleeveS(c)+`<path d="M106 206Q150 196 194 206L198 300L194 440L156 440L150 340L144 440L106 440L102 300Z" ${F(c)}/><path d="M102 296H198" stroke="${shade(c,-.25)}" stroke-width="9"/><rect x="144" y="290" width="12" height="12" rx="2" fill="#ffd34d"/><path d="M122 236h22v18h-22z" ${F(shade(c,.3),2)}/>`}];
const SHOES=[
 {n:'Kasut Sukan',d:(x,c)=>`<path d="M${x-16} 452Q${x-18} 432 ${x} 432Q${x+18} 432 ${x+17} 452Z" ${F(c)}/><rect x="${x-18}" y="448" width="36" height="9" rx="4" ${F('#ffffff')}/><path d="M${x-6} 437L${x+6} 443M${x-6} 443L${x+6} 437" stroke="#fff" stroke-width="2.5"/>`},
 {n:'But',d:(x,c)=>`<path d="M${x-14} 404L${x+14} 404L${x+15} 446Q${x+20} 457 ${x} 457L${x-17} 457Q${x-18} 440 ${x-14} 430Z" ${F(c)}/><rect x="${x-16}" y="400" width="32" height="11" rx="5" ${F(shade(c,.55))}/>`},
 {n:'Mary Jane',d:(x,c)=>`<path d="M${x-16} 452Q${x-18} 434 ${x} 434Q${x+18} 434 ${x+16} 452Z" ${F(c)}/><path d="M${x-12} 439H${x+12}" stroke="${OL(c)}" stroke-width="4"/><circle cx="${x+8}" cy="439" r="3" fill="#fff"/><ellipse cx="${x-6}" cy="446" rx="5" ry="2.5" fill="#fff" opacity=".6"/>`},
 {n:'Sandal',d:(x,c)=>`<rect x="${x-17}" y="447" width="34" height="9" rx="4" ${F(c)}/><path d="M${x-11} 447L${x-4} 434M${x+11} 447L${x+4} 434M${x-12} 441H${x+12}" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="441" r="5" fill="#ff8fb3"/>`},
 {n:'Kasut Kaca',d:(x,c)=>`<path d="M${x-16} 452Q${x-18} 434 ${x} 434Q${x+18} 434 ${x+16} 452Z" fill="${shade(c,.5)}" fill-opacity=".9" stroke="${OL(c)}" stroke-width="3"/>`+star(x+7,441,6,'#fff')}];
const HEADA=[
 {n:'Reben',d:c=>`<g transform="translate(198 72) rotate(15)"><path d="M0 0L-28 -17Q-33 0 -28 17Z" ${F(c)}/><path d="M0 0L28 -17Q33 0 28 17Z" ${F(c)}/><circle r="9" ${F(c)}/></g>`},
 {n:'Mahkota',d:c=>`<path d="M116 70L120 34L136 52L150 26L164 52L180 34L184 70Q150 62 116 70Z" ${F('#ffd34d')}/><circle cx="150" cy="58" r="5.5" fill="${c}"/><circle cx="131" cy="62" r="4" fill="${c}"/><circle cx="169" cy="62" r="4" fill="${c}"/>`},
 {n:'Telinga Kucing',d:c=>`<path d="M84 104Q150 18 216 104" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`+[0,1].map(m=>{const e=`<path d="M96 80L94 36L130 60Z" ${F(c)}/><path d="M102 70L101 48L120 61Z" fill="#ffc9d9"/>`;return m?MX(e):e}).join('')},
 {n:'Bunga',d:c=>`<g transform="translate(90 92)">`+[0,72,144,216,288].map(a=>`<circle cx="${(13*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(13*Math.sin(a*Math.PI/180)).toFixed(1)}" r="11" ${F(c,2.5)}/>`).join('')+`<circle r="8" fill="#ffd34d"/></g>`},
 {n:'Topi',d:c=>`<path d="M100 72Q100 16 150 16Q200 16 200 72Z" ${F(c)}/><ellipse cx="150" cy="72" rx="110" ry="20" ${F(c)}/><path d="M101 58Q150 66 199 58L200 70Q150 76 100 70Z" fill="${shade(c,-.18)}"/><g transform="translate(186 60)">`+[0,72,144,216,288].map(a=>`<circle cx="${(8*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(8*Math.sin(a*Math.PI/180)).toFixed(1)}" r="7" fill="#fff"/>`).join('')+`<circle r="5" fill="#ffd34d"/></g>`}];
const FACEA=[
 {n:'Bulat',d:c=>`<g fill="#fff" fill-opacity=".25" stroke="${OL(c)}" stroke-width="5"><circle cx="122" cy="137" r="20"/><circle cx="178" cy="137" r="20"/></g><path d="M142 134Q150 128 158 134" stroke="${OL(c)}" stroke-width="4" fill="none"/>`},
 {n:'Hati',d:c=>heart(122,136,26,c,`fill-opacity=".55" stroke="${OL(c)}" stroke-width="2"`)+heart(178,136,26,c,`fill-opacity=".55" stroke="${OL(c)}" stroke-width="2"`)+`<path d="M140 132H160" stroke="${OL(c)}" stroke-width="4"/>`},
 {n:'Bintang',d:c=>star(122,138,26,c,`fill-opacity=".55" stroke="${OL(c)}" stroke-width="3"`)+star(178,138,26,c,`fill-opacity=".55" stroke="${OL(c)}" stroke-width="3"`)+`<path d="M144 134H156" stroke="${OL(c)}" stroke-width="4"/>`}];
const NECKA=[
 {n:'Mutiara',d:c=>Array.from({length:9},(_,t)=>`<circle cx="${130+5*t}" cy="${(206+18*(1-((t-4)/4)**2)).toFixed(1)}" r="4.5" fill="#fff" stroke="#d6c8d8" stroke-width="1.5"/>`).join('')},
 {n:'Rantai Hati',d:c=>`<path d="M132 206Q150 228 168 206" fill="none" stroke="#e7b93c" stroke-width="2.5"/>`+heart(150,224,14,c,`stroke="${OL(c)}" stroke-width="1.5"`)}];
const HANDA=[
 {n:'Beg',d:c=>`<path d="M204 322Q214 292 226 322" fill="none" stroke="${OL(c)}" stroke-width="5"/><rect x="196" y="318" width="38" height="30" rx="9" ${F(c)}/><circle cx="215" cy="330" r="4" fill="#ffd34d"/>`},
 {n:'Tongkat Ajaib',d:c=>`<path d="M214 306L246 238" stroke="#d9a066" stroke-width="6" stroke-linecap="round"/>`+star(249,230,18,'#ffd34d',`stroke="#e0a91f" stroke-width="2"`)+star(270,212,5,c)+star(232,206,4,c)},
 {n:'Belon',d:c=>`<path d="M216 300Q236 240 244 186" fill="none" stroke="#9a8aa0" stroke-width="2"/><ellipse cx="246" cy="152" rx="27" ry="33" ${F(c)}/><path d="M240 186L252 186L246 178Z" fill="${OL(c)}"/><ellipse cx="236" cy="140" rx="6" ry="10" fill="#fff" opacity=".6"/>`},
 {n:'Bunga',d:c=>`<path d="M214 304L228 250M214 304L244 262M214 304L210 256" stroke="#6cbf5a" stroke-width="4"/>`+[[228,246],[246,258],[208,252]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" ${F(c,2)}/><circle cx="${x}" cy="${y}" r="4" fill="#ffd34d"/>`).join('')},
 {n:'Aiskrim',d:c=>`<path d="M206 300L230 300L218 334Z" fill="#e8b46a" stroke="#b8833c" stroke-width="2.5"/><circle cx="218" cy="290" r="16" ${F(c)}/><circle cx="218" cy="272" r="5" fill="#e94b5b"/>`}];
const BGS=[
 {n:'Merah Jambu',bc:'#ffe1ee',d:()=>{let s='<rect width="300" height="520" fill="#ffe1ee"/>';for(let y=20;y<520;y+=46)for(let x=(y/46|0)%2?20:43;x<300;x+=46)s+=`<circle cx="${x}" cy="${y}" r="7" fill="#fff" opacity=".8"/>`;return s+'<rect y="456" width="300" height="64" fill="#ffc9dd"/>'}},
 {n:'Taman',bc:'#c8ecff',d:()=>'<rect width="300" height="520" fill="#c8ecff"/><circle cx="250" cy="60" r="30" fill="#ffe066"/><ellipse cx="70" cy="80" rx="40" ry="16" fill="#fff"/><ellipse cx="190" cy="120" rx="34" ry="13" fill="#fff"/><path d="M0 400Q150 360 300 400V520H0Z" fill="#9fdc84"/>'+[[30,430],[260,440],[60,490],[240,494],[20,470]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#ff8fb3"/><circle cx="${x}" cy="${y}" r="3.5" fill="#ffde5c"/>`).join('')},
 {n:'Pentas',bc:'#4b2f5e',d:()=>'<rect width="300" height="520" fill="#4b2f5e"/><path d="M90 0L210 0L270 470L30 470Z" fill="#fff7c9" opacity=".35"/><rect y="450" width="300" height="70" fill="#c98f5a"/><path d="M0 0H70Q60 200 46 470H0Z" fill="#e94b5b"/><path d="M300 0H230Q240 200 254 470H300Z" fill="#e94b5b"/><path d="M0 0H300V34Q150 54 0 34Z" fill="#c43a4a"/>'+star(150,30,8,'#ffd34d')},
 {n:'Pantai',bc:'#bfe9ff',d:()=>'<rect width="300" height="520" fill="#bfe9ff"/><circle cx="60" cy="70" r="30" fill="#ffe066"/><rect y="320" width="300" height="70" fill="#5fc4e8"/><path d="M0 330Q20 322 40 330T80 330T120 330T160 330T200 330T240 330T280 330T320 330" stroke="#fff" stroke-width="4" fill="none"/><path d="M0 380Q150 360 300 380V520H0Z" fill="#ffe3a8"/><circle cx="40" cy="480" r="6" fill="#ff8fb3"/><circle cx="262" cy="470" r="5" fill="#fff"/>'},
 {n:'Malam',bc:'#2b2a6b',d:()=>{let s='<rect width="300" height="520" fill="#2b2a6b"/><circle cx="240" cy="70" r="30" fill="#fff4c2"/><circle cx="254" cy="60" r="28" fill="#2b2a6b"/>';[[40,50],[120,30],[80,140],[200,170],[30,260],[270,240],[150,100],[240,330],[60,380]].forEach(([x,y],i)=>s+=star(x,y,4+i%3*2,'#ffe98a'));return s+'<rect y="450" width="300" height="70" fill="#47407e"/>'}}];
const DOLL0={skin:1,eyes:0,mouth:0,hair:2,hairC:1,tudC:0,top:3,topC:0,bot:1,botC:9,dress:-1,dressC:0,shoe:2,shoeC:1,head:0,face:-1,neck:-1,hand:-1,accC:1,bg:0};
function dollInner(d,bg){const sk=SKIN[d.skin],H=HAIR[d.hair],hc=H.tud?PAL[d.tudC]:HAIRC[d.hairC],ac=PAL[d.accC];let s='';
 if(bg)s+=BGS[d.bg].d();
 s+='<ellipse cx="150" cy="458" rx="72" ry="10" fill="#000" opacity=".12"/>';
 if(d.dress>=0&&DRESS[d.dress].back)s+=DRESS[d.dress].back();
 if(H.tud)s+=`<path d="M150 44C238 44 246 140 232 196Q224 236 150 240Q76 236 68 196C54 140 62 44 150 44Z" ${F(hc)}/>`;else s+=H.b(hc);
 s+=limb(132,300,130,438,22,sk)+limb(168,300,170,438,22,sk);
 s+=limb(114,214,88,298,19,sk)+limb(186,214,212,298,19,sk);
 s+=`<path d="M110 206Q150 198 190 206L196 300Q150 308 104 300Z" ${F(sk)}/><rect x="139" y="176" width="22" height="36" rx="8" ${F(sk)}/>`;
 s+=SHOES[d.shoe].d(130,PAL[d.shoeC])+SHOES[d.shoe].d(170,PAL[d.shoeC]);
 if(d.dress>=0)s+=DRESS[d.dress].d(PAL[d.dressC]);else s+=BOTS[d.bot].d(PAL[d.botC])+TOPS[d.top].d(PAL[d.topC]);
 s+=`<circle cx="86" cy="304" r="11" ${F(sk)}/><circle cx="214" cy="304" r="11" ${F(sk)}/>`;
 if(d.neck>=0&&!H.tud)s+=NECKA[d.neck].d(ac);
 if(!H.tud)s+=`<circle cx="82" cy="132" r="12" ${F(sk)}/><circle cx="218" cy="132" r="12" ${F(sk)}/>`;
 s+=`<ellipse cx="150" cy="124" rx="70" ry="64" ${F(sk)}/>`;
 s+=`<ellipse cx="104" cy="157" rx="12" ry="7" fill="#ff8fa8" opacity=".5"/><ellipse cx="196" cy="157" rx="12" ry="7" fill="#ff8fa8" opacity=".5"/>`+eyesSvg(d.eyes)+mouthSvg(d.mouth);
 if(H.tud)s+=`<path fill-rule="evenodd" d="M150 44C238 44 246 140 234 200Q238 252 210 264Q150 282 90 264Q62 252 66 200C54 140 62 44 150 44ZM90 134A60 58 0 1 0 210 134A60 58 0 1 0 90 134Z" ${F(hc)}/><path d="M112 240Q150 252 188 240" stroke="${OL(hc)}" stroke-width="2.5" fill="none" opacity=".6"/>`+(d.neck>=0?`<circle cx="200" cy="96" r="5" fill="#ffd34d"/>`:'');
 else{s+=HF[H.f](hc);if(H.ties)s+=`<circle cx="78" cy="160" r="9" ${F('#ff5c8d')}/><circle cx="222" cy="160" r="9" ${F('#ff5c8d')}/>`}
 if(d.face>=0)s+=FACEA[d.face].d(ac);
 if(d.head>=0)s+=HEADA[d.head].d(ac);
 if(d.hand>=0)s+=HANDA[d.hand].d(ac);
 return s}
const dollSvg=(d,vb='0 0 300 520',bg)=>SVG(vb,dollInner(d,bg));

let D=Object.assign({},DOLL0,store.get('doll',{}));let dTab=0;
const DTABS=[
 {ic:'😊',n:'Muka',g:[{t:'Warna kulit',key:'skin',sw:SKIN},{t:'Mata',key:'eyes',n:EYES,vb:'88 96 124 70'},{t:'Mulut',key:'mouth',n:MOUTHS,vb:'112 132 76 60'}]},
 {ic:'💇‍♀️',n:'Rambut',g:[{key:'hair',n:HAIR.map(h=>h.n),vb:'20 6 260 320'},{t:'Warna',key:'hairC',sw:HAIRC}]},
 {ic:'👚',n:'Baju',g:[{key:'top',n:TOPS.map(x=>x.n),vb:'50 176 200 210',set:{dress:-1}},{t:'Warna',key:'topC',sw:PAL}]},
 {ic:'👖',n:'Bawah',g:[{key:'bot',n:BOTS.map(x=>x.n),vb:'40 270 220 200',set:{dress:-1}},{t:'Warna',key:'botC',sw:PAL}]},
 {ic:'👗',n:'Gaun',g:[{key:'dress',none:1,n:DRESS.map(x=>x.n),vb:'30 170 240 290'},{t:'Warna',key:'dressC',sw:PAL}]},
 {ic:'👟',n:'Kasut',g:[{key:'shoe',n:SHOES.map(x=>x.n),vb:'94 390 112 80'},{t:'Warna',key:'shoeC',sw:PAL}]},
 {ic:'🎀',n:'Aksesori',g:[{t:'Kepala',key:'head',none:1,n:HEADA.map(x=>x.n),vb:'30 4 240 200'},{t:'Cermin mata',key:'face',none:1,n:FACEA.map(x=>x.n),vb:'86 90 128 96'},{t:'Rantai',key:'neck',none:1,n:NECKA.map(x=>x.n),vb:'100 170 100 80'},{t:'Pegang',key:'hand',none:1,n:HANDA.map(x=>x.n),vb:'150 110 150 260'},{t:'Warna aksesori',key:'accC',sw:PAL}]},
 {ic:'🏞️',n:'Latar',g:[{key:'bg',n:BGS.map(x=>x.n),vb:'0 0 300 520',bg:1}]}];
function dGroups(){return DTABS[dTab].g.map(g=>{const o=Object.assign({},g);if(g.key==='hairC'&&HAIR[D.hair].tud)Object.assign(o,{key:'tudC',sw:PAL,t:'Warna tudung'});if(g.vb)o.thumb=v=>dollSvg(Object.assign({},D,g.set||{},{[g.key]:v}),g.vb,g.bg);return o})}
function dRender(){$('#dStage').style.background=BGS[D.bg].bc;$('#dStage').innerHTML=SVG('0 0 300 520',dollInner(D,1),'preserveAspectRatio="xMidYMid meet"');store.set('doll',D)}
function dTray(){$('#dTabs').innerHTML=tabsHtml(DTABS,dTab);const gs=dGroups();$('#dOpts').innerHTML=tray(gs,D);$('#dOpts').dataset.gs='';$('#dOpts')._gs=gs}
$('#dTabs').onclick=e=>{const t=e.target.closest('[data-t]');if(!t)return;sfx('tap');dTab=+t.dataset.t;dTray();$('#dOpts').scrollTop=0};
$('#dOpts').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=$('#dOpts')._gs[+b.dataset.g],v=+b.dataset.v;Object.assign(D,g.set||{});D[g.key]=v;if(g.key==='dress'&&v<0&&D.top<0)D.top=0;sfx('pop');const st=$('#dOpts').scrollTop;dRender();dTray();$('#dOpts').scrollTop=st;};
$('#dRand').onclick=()=>{sfx('yay');D=Object.assign(D,{eyes:rnd(4),mouth:rnd(4),hair:rnd(HAIR.length),hairC:rnd(HAIRC.length),tudC:rnd(PAL.length),top:rnd(TOPS.length),topC:rnd(PAL.length),bot:rnd(BOTS.length),botC:rnd(PAL.length),dress:Math.random()<.45?rnd(DRESS.length):-1,dressC:rnd(PAL.length),shoe:rnd(SHOES.length),shoeC:rnd(PAL.length),head:rnd(HEADA.length+1)-1,face:Math.random()<.3?rnd(FACEA.length):-1,neck:rnd(NECKA.length+1)-1,hand:rnd(HANDA.length+1)-1,accC:rnd(PAL.length),bg:rnd(BGS.length)});dRender();dTray()};
$('#dSave').onclick=()=>snap(SVG('0 0 300 520',dollInner(D,1),'width="600" height="1040"'),600,1040);
GAMES.dress={enter(){dRender();dTray();say('Jom dandan patung!')}};

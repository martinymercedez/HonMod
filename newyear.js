// ป๊อปอัปปีใหม่ 2027: ขึ้นเองวันละครั้ง เปิดกล่องได้การ์ดอวยพรวันละใบ หมดงานแล้วหายไปเอง (แก้วันจบที่ END)
(()=>{
const END=new Date(2027,0,16),YEAR=2027,KEY='ny27',now=new Date();
if(typeof MODS==='undefined'||now>=END||now<new Date(2026,11,31))return;
const WISH=['ขอให้ปีนี้ชนะมากกว่าแพ้ และเพื่อนร่วมทีมไม่หัวร้อน','ขอให้สุขภาพแข็งแรง เลือดเต็มหลอดทั้งปี','ขอให้การเงินไหลมาเหมือนเก็บครีปทุกเวฟ','ขอให้งานราบรื่น ไม่มีใครมาแย่งคิล','ขอให้เจอแต่คนดี ๆ เหมือนได้ทีมที่รู้ใจ','ขอให้โชคดีเหมือนสุ่มได้ตัวที่อยากเล่นทุกตา','ขอให้พักผ่อนเพียงพอ มานาเต็มทุกเช้า','ขอให้เรื่องยากในปีเก่าจบไป แล้วเกิดใหม่พร้อมลุยต่อ','ขอให้มีแรงทำสิ่งที่รัก เลเวลอัปทุกวัน','ขอให้ครอบครัวอบอุ่น บ้านปลอดภัยเหมือนยืนในฐาน','ขอให้ทุกแผนสำเร็จ กดสกิลไม่พลาดเลยสักครั้ง','ขอให้ปีนี้ยิ้มได้บ่อยกว่าปีที่แล้ว'];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,day=`${now.getFullYear()}-${now.getMonth()+1}-${now.getDate()}`;
let mem={};try{mem=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
mem.got=mem.got||{};const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch{}};
const HERO=MODS.filter(m=>!m.beta);if(!HERO.length)return;
const css=document.createElement('style');css.textContent=`
.ny{width:min(920px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 24px);margin:auto;padding:0;border:0;border-radius:16px;background:#0c1030;color:#fff;overflow:auto;box-shadow:0 30px 90px rgb(0 0 0/.7)}
.ny::backdrop{background:rgb(5 5 16/.82)}
.ny[open]{animation:nyin .45s cubic-bezier(.2,.8,.2,1)}@keyframes nyin{from{opacity:0;transform:translateY(24px) scale(.97)}}
.ny .pic{display:block;width:100%;aspect-ratio:16/9;height:auto}
.ny .x{position:absolute;z-index:3;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:rgb(8 10 30/.78);color:#fff;cursor:pointer;display:grid;place-items:center}
.ny .x:hover{background:#ffc94d;color:#141017}.ny .x svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}
.ny .low{display:flex;align-items:center;gap:20px;padding:20px 24px 24px}.ny .low>div{flex:1}
.ny h2{font-size:clamp(20px,2.4vw,26px);line-height:1.35;margin:0}.ny p{margin:4px 0 0;font-size:16px;line-height:1.65;color:#c9cdf0}
.ny .b{--c:#ffc94d;--t:#141017;flex:none}
.ny .got{display:flex;align-items:center;gap:28px;padding:28px}.ny .got img{display:block;width:min(360px,44%);max-height:calc(100dvh - 90px);object-fit:contain;border-radius:12px;animation:nyc .7s cubic-bezier(.2,.8,.2,1)}
@keyframes nyc{from{opacity:0;transform:translateY(50px) rotate(-5deg) scale(.8)}}
.ny .got>div{flex:1;min-width:0}.ny .got .row2{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}.ny .got .b.line{--c:transparent;--bg1:transparent;--t:#fff}
.ny canvas.cf{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}
.nyb{position:fixed;z-index:40;right:16px;bottom:16px;width:58px;height:58px;border:0;border-radius:50%;background:#ffc94d;color:#141017;cursor:pointer;display:grid;place-items:center;box-shadow:0 8px 26px rgb(0 0 0/.5);transition:transform .25s}
.nyb:hover{transform:scale(1.08)}.nyb svg,.ny .b svg.gift{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
@media(max-width:640px){.ny .low{flex-direction:column;align-items:stretch;padding:16px;gap:14px;text-align:center}.ny .got{flex-direction:column;padding:16px;gap:16px;text-align:center}.ny .got img{width:min(270px,74%);max-height:none}.ny .got .row2{margin-top:14px}.ny .got .row2 .b{flex:1 1 100%}}
@media(prefers-reduced-motion:reduce){.ny[open],.ny .got img{animation:none}}`;document.head.append(css);
const GIFT='<svg class="gift" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C9 8 7 6.500 7 5s2.500-2.500 5 3c2.500-5.500 5-4.500 5-3s-2 3-5 3"/></svg>',X='<button class="x" aria-label="ปิด"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button>';
const d=document.createElement('dialog');d.className='ny';d.setAttribute('aria-label','สวัสดีปีใหม่ '+YEAR);document.body.append(d);
const tab=document.createElement('button');tab.className='nyb';tab.setAttribute('aria-label','ของขวัญปีใหม่');tab.title='ของขวัญปีใหม่';tab.innerHTML=GIFT;document.body.append(tab);
const load=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s});
function front(){d.innerHTML=`${X}<img class="pic" src="art/newyear.webp" width="1344" height="756" alt="สวัสดีปีใหม่จาก J3RRYx Mods"><div class="low"><div><h2>ของขวัญปีใหม่จาก J3RRYx</h2><p>${mem.got[day]?'วันนี้เปิดไปแล้ว พรุ่งนี้มาเปิดใบใหม่ได้อีก':'เปิดกล่องรับการ์ดอวยพรของตัวละครในเว็บ วันละ 1 ใบ ถึง 15 มกราคม'}</p></div><button class="b go">${GIFT}<span>${mem.got[day]?'ดูการ์ดของวันนี้':'เปิดกล่องของขวัญ'}</span></button></div>`;d.querySelector('.go').onclick=open}
function draw(){if(mem.got[day]&&HERO.some(m=>m.id===mem.got[day][0]))return mem.got[day];const old=Object.entries(mem.got).filter(([k])=>k!==day).map(([,v])=>v),pick=(L,used)=>{const f=L.filter(v=>!used.includes(v)),a=f.length?f:L;return a[Math.random()*a.length|0]};
 mem.got[day]=[pick(HERO.map(m=>m.id),old.map(v=>v[0])),pick(WISH.map((_,i)=>i),old.map(v=>v[1]))];save();return mem.got[day]}
// ตัดบรรทัดไทยตามคำ
function lines(g,t,w){if(g.measureText(t).width>w){const sp=[...t.matchAll(/ /g)].map(x=>x.index).sort((p,q)=>Math.abs(p-t.length/2)-Math.abs(q-t.length/2))[0];if(sp){const two=[t.slice(0,sp),t.slice(sp+1)];if(two.every(x=>g.measureText(x).width<=w))return two}}const S=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('th',{granularity:'word'}).segment(t)].map(s=>s.segment):t.split(/(?<= )/),o=[''];for(const s of S){if(g.measureText(o.at(-1)+s).width>w&&o.at(-1))o.push(s.trimStart());else o[o.length-1]+=s}return o.map(s=>s.trim())}
async function card([id,wi]){const m=HERO.find(x=>x.id===id),W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const[bg,fig]=await Promise.all([load(`art/${id}-bg.webp`).catch(()=>null),load(`art/${id}.webp`),document.fonts.load('700 90px "Chakra Petch"','ปีใหม่2'),document.fonts.load('600 46px Anuphan','ปีใหม่2')]);
 g.fillStyle=m.d||'#140a26';g.fillRect(0,0,W,H);if(bg){const k=Math.max(W/bg.width,H/bg.height);g.drawImage(bg,(W-bg.width*k)/2,(H-bg.height*k)/2,bg.width*k,bg.height*k)}
 const k=Math.min(960/fig.width,830/fig.height);g.drawImage(fig,(W-fig.width*k)/2,1000-fig.height*k,fig.width*k,fig.height*k);
 const sh=g.createLinearGradient(0,800,0,1060);sh.addColorStop(0,'rgba(9,10,30,0)');sh.addColorStop(1,'rgba(9,10,30,.94)');g.fillStyle=sh;g.fillRect(0,800,W,H-800);
 const up=g.createLinearGradient(0,0,0,230);up.addColorStop(0,'rgba(9,10,30,.85)');up.addColorStop(1,'rgba(9,10,30,0)');g.fillStyle=up;g.fillRect(0,0,W,230);
 g.textAlign='center';const gold=g.createLinearGradient(0,50,0,130);gold.addColorStop(0,'#fff0b0');gold.addColorStop(1,'#ffb52e');g.fillStyle=gold;g.font='700 78px "Chakra Petch",sans-serif';g.fillText('สวัสดีปีใหม่ '+YEAR,W/2,122);
 g.fillStyle='#fff';let z=64;do g.font=`700 ${z--}px "Chakra Petch",sans-serif`;while(g.measureText(m.name).width>960);g.fillText(m.name,W/2,1060);
 g.font='600 44px Anuphan,sans-serif';g.fillStyle='#ffe3a0';lines(g,WISH[wi],900).forEach((t,i)=>g.fillText(t,W/2,1140+i*64));
 g.font='600 30px Anuphan,sans-serif';g.fillStyle='rgba(255,255,255,.75)';g.fillText('J3RRYx Mods',W/2,1308);
 g.strokeStyle='#ffc94d';g.lineWidth=6;g.strokeRect(22,22,W-44,H-44);return{m,url:c.toDataURL('image/jpeg',.92)}}
async function open(){const b=d.querySelector('.go');b.style.pointerEvents='none';try{const got=draw(),{m,url}=await card(got);
 d.innerHTML=`${X}<div class="got"><img src="${url}" alt="การ์ดปีใหม่ ${m.name}: ${WISH[got[1]]}"><div><h2>คุณได้การ์ด ${m.name}</h2><p>${WISH[got[1]]}</p><p>พรุ่งนี้กลับมาเปิดใบใหม่ได้อีก</p><div class="row2"><a class="b" href="${url}" download="J3RRYx-${YEAR}-${m.id}.jpg"><span>บันทึกการ์ด</span></a>${typeof DISCORD==='object'&&DISCORD.url?`<a class="b line" href="${DISCORD.url}" target="_blank" rel="noopener"><span>เอาไปอวดใน Discord</span></a>`:''}</div></div></div>`;d.scrollTop=0;boom()}
 catch(e){b.style.pointerEvents='';b.querySelector('span').textContent='โหลดไม่สำเร็จ ลองอีกครั้ง'}}
function boom(){if(still)return;const c=document.createElement('canvas');c.className='cf';d.append(c);const w=c.width=d.clientWidth,h=c.height=d.clientHeight,g=c.getContext('2d'),C=['#ffc94d','#ff5d73','#52d6ff','#7be36b','#fff'],P=Array.from({length:130},(_,i)=>({x:i%2?0:w,y:h*.75,a:(i%2?-1:-2.14)+(Math.random()-.5)*.9,v:7+Math.random()*11,s:5+Math.random()*7,r:Math.random()*6,q:C[i%5]})).map(p=>({...p,vx:Math.cos(p.a)*p.v*w/800,vy:Math.sin(p.a)*p.v}));let t0=0,last=0;
 const go=t=>{t0=t0||t;const k=Math.min(3,(t-(last||t))/16.7);last=t;g.clearRect(0,0,w,h);for(const p of P){p.vy+=.28*k;p.vx*=.985**k;p.x+=p.vx*k;p.y+=p.vy*k;p.r+=.15*k;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.scale(1,Math.cos(p.r*1.7));g.fillStyle=p.q;g.globalAlpha=Math.max(0,1-(t-t0)/2600);g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);g.restore()}if(t-t0<2600&&c.isConnected)requestAnimationFrame(go);else c.remove()};requestAnimationFrame(go)}
const show=()=>{front();if(!d.open)d.showModal()};
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.x'))d.close()});tab.onclick=show;
if(mem.seen!==day){const first=()=>{mem.seen=day;save();show()};load('art/newyear.webp').then(()=>setTimeout(first,500)).catch(()=>{})}
})();

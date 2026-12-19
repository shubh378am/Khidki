/* Khidki games. Each game: key, name, ages (1 = 1 to 3, 2 = 3 to 5, 3 = 5 to 8, 4 = 8 and up), colour, picture,
   and start(box, k), which draws into box and returns a function that stops it. Nothing is saved or sent anywhere. */
{
const INK='#2A1A4A';
const svg=(b,v='0 0 100 100')=>`<svg viewBox="${v}" aria-hidden="true" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" fill="none">${b}</svg>`;
/* real photos, 24 of them, all public domain or CC0: see animals/CREDITS.md. key: English, Hindi, what it says */
const ANIMALS={
 cat:['Cat','बिल्ली','Meow, meow!'],dog:['Dog','कुत्ता','Woof, woof!'],cow:['Cow','गाय','Mooo!'],horse:['Horse','घोड़ा','Neigh!'],sheep:['Sheep','भेड़','Baa, baa!'],goat:['Goat','बकरी','Maa, maa!'],
 pig:['Pig','सूअर','Oink, oink!'],rooster:['Rooster','मुर्गा','Cock-a-doodle-doo!'],duck:['Duck','बतख','Quack, quack!'],rabbit:['Rabbit','खरगोश','Hop, hop, hop!'],elephant:['Elephant','हाथी','Toot, toot!'],lion:['Lion','शेर','Roar!'],
 tiger:['Tiger','बाघ','Grrr!'],monkey:['Monkey','बंदर','Ooh ooh, aah aah!'],bear:['Bear','भालू','Growl!'],giraffe:['Giraffe','जिराफ़','Munch, munch!'],zebra:['Zebra','ज़ेबरा','Clip, clop!'],peacock:['Peacock','मोर','Look at my feathers!'],
 parrot:['Parrot','तोता','Hello, hello!'],camel:['Camel','ऊँट','Plod, plod!'],frog:['Frog','मेंढक','Ribbit, ribbit!'],penguin:['Penguin','पेंगुइन','Waddle, waddle!'],fish:['Fish','मछली','Blub, blub!'],owl:['Owl','उल्लू','Hoo, hoo!']
};
const pic=a=>`<img src="animals/${a}.jpg" alt="" draggable="false">`;
const shuffle=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};
const pickN=(l,n)=>shuffle(l).slice(0,n),rnd=(a,b)=>a+(Math.random()*(b-a+1)|0);
const NOTES=[262,294,330,392,440,523,587,659];

/* sound: everything is made here, nothing is downloaded */
let ac=null,out=null;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function audio(){if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();out=ac.createDynamicsCompressor();const g=ac.createGain();g.gain.value=1.3;out.connect(g).connect(ac.destination)}
  if(ac.state!=='running')ac.resume();return ac}
/* iPad: sound may only begin on a finished tap, and the ring/silent switch mutes web pages unless they ask to play */
const wake=()=>{if(document.querySelector('#game:not([hidden])'))try{if(navigator.audioSession)navigator.audioSession.type='playback';audio()}catch(e){}};
for(const t of ['touchend','click','keydown'])document.addEventListener(t,wake,{passive:true});
/* one tone: from f to f2 in t seconds */
function tone(f,{f2=f,t=.28,at=0,v=.22,w='triangle',up=.01}={}){try{const c=audio(),o=c.createOscillator(),g=c.createGain(),s=c.currentTime+at;o.type=w;o.frequency.setValueAtTime(f,s);if(f2!==f)o.frequency.exponentialRampToValueAtTime(f2,s+t*.7);
  g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(v,s+up);g.gain.exponentialRampToValueAtTime(.0008,s+t);o.connect(g).connect(out);o.start(s);o.stop(s+t+.02)}catch(e){}}
/* a puff of noise: claps, crunches, sparkles, booms */
let hiss=null;
function puff(f,{t=.05,at=0,v=.3,q=1,type='bandpass'}={}){try{const c=audio();if(!hiss){hiss=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const n=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain(),s=c.currentTime+at;n.buffer=hiss;l.type=type;l.frequency.value=f;l.Q.value=q;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0008,s+t);n.connect(l).connect(g).connect(out);n.start(s,Math.random()*.5,t+.02)}catch(e){}}
const note=(f,t=.28,at=0)=>tone(f,{t,at});
const bell=(f,at=0)=>{tone(f,{t:.9,at,v:.3,w:'sine',up:.004});tone(f*4,{t:.18,at,v:.07,w:'sine',up:.002})};
/* a bubble: a quick rising "bloop" with a tiny wet click; small bubbles are higher */
const popSound=r=>{const f=26000/Math.max(40,Math.min(130,r))+rnd(-20,20);tone(f,{f2:f*2.9,t:.13,v:.6,w:'sine',up:.004});puff(3200,{t:.03,v:.35,q:.8});tone(f*2.4,{f2:f*3.4,t:.06,at:.07,v:.16,w:'sine',up:.003})};
const clap=(n=16)=>{for(let i=0;i<n;i++)puff(900+Math.random()*900,{t:.06,at:.15+i*.085+Math.random()*.05,v:.28,q:.9})};
const crunch=()=>[0,.16,.32].forEach(a=>{puff(1500,{t:.07,at:a,v:.5,q:.7});puff(500,{t:.05,at:a+.03,v:.4})});
const giggle=()=>[0,1,2,3,4].forEach(i=>tone(620+i%2*170+i*25,{f2:820+i%2*120,t:.09,at:i*.085,v:.3,w:'sine'}));
const cheer=()=>{[523,659,784,1047].forEach((f,i)=>bell(f,i*.09))};
const soft=()=>tone(300,{f2:210,t:.2,v:.2,w:'sine'});

/* confetti and sparks: one see-through canvas over the game, drawn only while something is moving */
const fx=(()=>{let cv,g,all=[],raf=0,last=0;
  const star=r=>{g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,d=i%2?r*.45:r;g.lineTo(Math.cos(a)*d,Math.sin(a)*d)}g.fill()};
  const draw=t=>{const d=Math.min(.05,(t-last)/1000||.016);last=t;g.clearRect(0,0,cv.width,cv.height);all=all.filter(p=>(p.a+=d)<p.l&&p.y<cv.height+40);
    for(const p of all){if(p.a<0)continue;const k=Math.pow(p.drag,d*60);p.vx*=k;p.vy=p.vy*k+p.g*d;p.x+=p.vx*d;p.y+=p.vy*d;p.r+=p.vr*d;g.save();g.translate(p.x,p.y);g.globalAlpha=Math.min(1,(p.l-p.a)/(p.l*.35));g.fillStyle=p.c;
      if(p.k==='star'){g.rotate(p.r);star(p.s)}else if(p.k==='dot'){g.beginPath();g.arc(0,0,p.s/2,0,7);g.fill()}else{g.rotate(p.r);g.scale(1,Math.abs(Math.cos(p.r*1.7))+.15);g.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66)}g.restore()}
    raf=all.length?requestAnimationFrame(draw):(g.clearRect(0,0,cv.width,cv.height),0)};
  const ready=()=>{if(!cv){cv=document.createElement('canvas');cv.id='fx';cv.ariaHidden='true';document.getElementById('game').append(cv);g=cv.getContext('2d')}const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}};
  const go=()=>{if(all.length>700)all.splice(0,all.length-700);if(!raf){last=performance.now();raf=requestAnimationFrame(draw)}};
  return {
    burst(x,y,{n=26,cols=BRIGHT,v=420,s=15,k='star',g:gr=700,l=.9,drag=.97}={}){ready();const m=calm?.25:1;for(let i=0;i<n;i++){const a=Math.random()*6.28,p=v*m*(.35+Math.random()*.65);all.push({x,y,vx:Math.cos(a)*p,vy:Math.sin(a)*p,g:gr*m,drag,a:0,l:l*(.7+Math.random()*.5),s:s*(.6+Math.random()*.7),c:cols[rnd(0,cols.length-1)],k,r:Math.random()*6,vr:calm?0:rnd(-6,6)})}go()},
    rain(n=130,cols=BRIGHT){if(calm)return;ready();const w=cv.width,h=cv.height;for(let i=0;i<n;i++)all.push({x:Math.random()*w,y:-20-Math.random()*h*.35,vx:rnd(-60,60),vy:rnd(120,320),g:260,drag:.985,a:-Math.random()*.5,l:3.4,s:rnd(12,24),c:cols[rnd(0,cols.length-1)],k:i%4?'bit':'star',r:Math.random()*6,vr:rnd(-7,7)});
      for(const x of [0,w])for(let i=0;i<34;i++)all.push({x,y:h*.75,vx:(x?-1:1)*rnd(150,900),vy:-rnd(500,1300),g:900,drag:.985,a:0,l:2.6,s:rnd(12,24),c:cols[rnd(0,cols.length-1)],k:i%3?'bit':'star',r:Math.random()*6,vr:rnd(-9,9)});go()},
    from(el,o){const q=el.getBoundingClientRect();this.burst(q.left+q.width/2,q.top+q.height/2,o)},
    clear(){all=[];if(raf)cancelAnimationFrame(raf);raf=0;if(g)g.clearRect(0,0,cv.width,cv.height)}}})();
/* the big cheer: confetti, clapping, bells, and a word that jumps in */
const YAY=['Yay!','Wow!','Well done!','Super!','Shabash!','Hooray!'];let lastYay='';
function party(line,hindi,cols){const w=pickN(YAY.filter(x=>x!==lastYay),1)[0];lastYay=w;document.querySelector('.g-yay')?.remove();const e=document.createElement('p');e.className='g-yay';e.textContent=w;e.role='status';document.getElementById('game').append(e);setTimeout(()=>e.remove(),2100);
  fx.rain(130,cols);cheer();clap();say(`${w} ${line||''}`,hindi,true)}
/* five stars, then a bigger party with a happy animal */
const stars=(box,T)=>{let n=0;return {
  html:()=>`<div class="g-stars" role="img" aria-label="${n} of 5 stars">${[0,1,2,3,4].map(i=>`<i class="${i<n?'on':''}">${svg(SHAPES.star.replace('/>',' fill="currentColor"/>'))}</i>`).join('')}</div>`,
  add(next){n++;const i=box.querySelectorAll('.g-stars i')[n-1];if(i){i.classList.add('on','new');T.in(()=>fx.from(i,{n:14,cols:['#FFD23D','#fff'],v:260,s:11}),250)}
    if(n<5)return T.in(next,2300);
    T.in(()=>{n=0;const a=pickN(Object.keys(ANIMALS),1)[0],[en]=ANIMALS[a];box.innerHTML=`<div class="g-prize">${pic(a)}</div><p class="g-big">Five stars!</p>`;fx.rain(200);cheer();clap(22);say(`Five stars! The ${en.toLowerCase()} is so happy!`,'',true);T.in(()=>fx.rain(120),1500);T.in(next,4400)},2000)}}};
/* pick something up and carry it: drop(el,x,y) says true to keep it; a plain tap calls tap(el) */
const carry=(box,sel,drop,tap)=>{let c=null;
  box.onpointerdown=e=>{const el=e.target.closest(sel);if(!el||c)return;e.preventDefault();c={el,id:e.pointerId,x:e.clientX,y:e.clientY,m:0};try{el.setPointerCapture(e.pointerId)}catch(x){}el.classList.add('held')};
  box.onpointermove=e=>{if(!c||e.pointerId!==c.id)return;const dx=e.clientX-c.x,dy=e.clientY-c.y;c.m=Math.max(c.m,Math.hypot(dx,dy));c.el.style.transform=`translate(${dx}px,${dy}px) scale(1.12)`};
  const end=e=>{if(!c||e.pointerId!==c.id)return;const {el,m}=c;c=null;el.classList.remove('held');if(e.type==='pointercancel'){el.style.transform='';return}if(m<12){el.style.transform='';tap(el)}else if(!drop(el,e.clientX,e.clientY))el.style.transform=''};
  box.onpointerup=box.onpointercancel=end;
  return()=>{box.onpointerdown=box.onpointermove=box.onpointerup=box.onpointercancel=box.onclick=null}};
const over=(el,x,y,p=0)=>{const q=el.getBoundingClientRect();return x>q.left-p&&x<q.right+p&&y>q.top-p&&y<q.bottom+p};
/* a lively woman's voice: the best one this device has. iPads use a man for Indian English, so names are checked, not just the language */
const LADY={en:['neerja','isha','veena','sangeeta','heera','google uk english female','ava','samantha','allison','susan','zoe','jenny','aria','karen','serena','kate','moira','tessa','fiona','victoria','zira','hazel','google us english','female'],hi:['swara','lekha','kiyara','kalpana','google हिन्दी','female']};
const MAN=/rishi|daniel|fred|alex|aaron|arthur|gordon|albert|ralph|junior|madhur|hemant|neel|ravi|prabhat|david|mark|guy|\bmale/i;
const lady=l=>{const all=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().replace('_','-').startsWith(l)),nm=v=>v.name.toLowerCase();let best=null,top=-1;
  for(const v of all){const i=LADY[l].findIndex(n=>new RegExp('(^|[^a-z])'+n).test(nm(v)));if(i<0||MAN.test(v.name))continue;const p=100-i+(/premium|natural|enhanced/i.test(v.name+v.voiceURI)?60:0);if(p>top){top=p;best=v}}
  return best||all.find(v=>!MAN.test(v.name))||null};
if(window.speechSynthesis)speechSynthesis.getVoices(); // asks the device to load its list early
function say(text,hindi,joy){const sy=window.speechSynthesis;if(!sy)return;sy.cancel();const go=(t,l,v)=>{const u=new SpeechSynthesisUtterance(t);if(v)u.voice=v;u.lang=v?v.lang:l;u.rate=joy?1.02:.94;u.pitch=joy?1.45:1.25;sy.speak(u)};
  go(text,'en-IN',lady('en'));const h=hindi&&lady('hi');if(h)go(hindi,'hi-IN',h)}
const wiggle=b=>{soft();b.classList.remove('no');void b.offsetWidth;b.classList.add('no')};
/* timers that end with the game */
const clock=()=>{const t=new Set();return {in:(f,ms)=>{const i=setTimeout(()=>{t.delete(i);f()},ms);t.add(i)},stop(){t.forEach(clearTimeout);t.clear()}}};

const COLOURS={red:'#E23B3B',blue:'#2F7FE0',yellow:'#FFD23D',green:'#3DA84A',orange:'#FF8A2B',purple:'#8A4FCB'};
const BRIGHT=[...Object.values(COLOURS),'#FF5FA2','#19B5AE'];
const SHAPES={circle:'<circle cx="50" cy="50" r="40"/>',star:'<path d="m50 7 13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 39l31-4z"/>',square:'<rect x="12" y="12" width="76" height="76" rx="8"/>',heart:'<path d="M50 88C14 62 8 46 12 32c6-18 30-18 38 0 8-18 32-18 38 0 4 14-2 30-38 56z"/>',triangle:'<path d="M50 12 92 86H8z"/>',moon:'<path d="M62 8a43 43 0 1 0 30 58A36 36 0 0 1 62 8z"/>'};
const THINGS=[...Object.values(SHAPES).slice(0,4),
 '<path d="M50 6c20 0 32 15 32 33 0 20-16 34-32 38-16-4-32-18-32-38C18 21 30 6 50 6z"/><path d="m50 77-6 8h12z"/><path d="M50 85c-6 5 6 6 0 12" fill="none"/><path d="M32 34c1-8 6-13 12-15" stroke="#fff" fill="none"/>',
 '<path d="M8 70V54c0-5 4-7 8-8l10-2 10-16c2-3 4-4 8-4h20c4 0 7 2 9 5l9 15 6 2c4 1 6 4 6 8v16z"/><path d="M38 44l6-11h9v11zM60 33h5l7 11H60z" fill="#fff"/><circle cx="28" cy="71" r="11" fill="#2A1A4A"/><circle cx="73" cy="71" r="11" fill="#2A1A4A"/><circle cx="28" cy="71" r="3" fill="#fff"/><circle cx="73" cy="71" r="3" fill="#fff"/>',
 '<circle cx="50" cy="24" r="17"/><circle cx="74" cy="42" r="17"/><circle cx="65" cy="70" r="17"/><circle cx="35" cy="70" r="17"/><circle cx="26" cy="42" r="17"/><circle cx="50" cy="50" r="13" fill="#fff"/>'];

const peek={key:'peek',name:'Who is there?',ages:[1,2],c:'#BFE6F2',art:pic('cow'),start(box){
  const T=clock();let queue=[];
  const deal=()=>{if(queue.length<9)queue=[...queue,...shuffle(Object.keys(ANIMALS).filter(a=>!queue.includes(a)))];
    box.innerHTML=`<div class="g-grid g-peek">${queue.splice(0,9).map(a=>`<button class="g-win" data-a="${a}" aria-label="A closed window"><span class="g-in">${pic(a)}</span><i></i><i></i></button>`).join('')}</div><p class="g-say" role="status">Tap a window</p>`};
  box.onclick=e=>{const b=e.target.closest('.g-win');if(!b)return;const [en,hi,hello]=ANIMALS[b.dataset.a],fresh=!b.classList.contains('open');
    b.classList.add('open');b.ariaLabel=en;box.querySelector('.g-say').textContent=`${en}  ${hi}`;say(`${en}! ${hello}`,hi,true);
    if(fresh){puff(700,{t:.12,v:.3});bell(NOTES[rnd(2,7)],.05);T.in(()=>fx.from(b,{n:20,v:340}),220)}else giggle();
    const im=b.querySelector('.g-in');im.classList.remove('boing');void im.offsetWidth;im.classList.add('boing');
    if(fresh&&!box.querySelector('.g-win:not(.open)'))T.in(()=>{party('You found all the animals!');T.in(deal,4200)},2800)};
  deal();return()=>{T.stop();box.onclick=null}}};

const bubbles={key:'bubbles',name:'Pop the bubbles',ages:[1,2,3],c:'#B9AEEB',art:svg('<circle cx="38" cy="58" r="28" fill="#BFE6F2"/><circle cx="74" cy="30" r="17" fill="#FFC2E2"/><circle cx="76" cy="76" r="11" fill="#FFE9A8"/><path d="M24 50c2-7 7-11 13-12M65 26c1-3 4-5 7-6"/>'),start(box){
  const T=clock();box.innerHTML='<p class="g-say" role="status">Pop, pop, pop!</p><div class="g-sky"></div>';const sky=box.lastChild,cols=Object.values(COLOURS);let all=[],raf=0,last=0,wait=0,n=0;
  const put=(x,t)=>x.b.style.transform=`translate(${x.x-x.r+(calm?0:Math.sin(t/900+x.p)*10)}px,${x.y-x.r}px)`;
  const add=(any,o={})=>{const w=sky.clientWidth,h=sky.clientHeight,r=o.r||Math.max(46,Math.min(w,h)*(.07+Math.random()*.07)),b=document.createElement('button'),who=!o.r&&Math.random()<.3?pickN(Object.keys(ANIMALS),1)[0]:'';b.className='g-bub';b.ariaLabel='Bubble';const c=cols[rnd(0,5)];b.style.cssText=`width:${2*r}px;height:${2*r}px;--c:${c}`;if(who)b.innerHTML=pic(who);
    const x={b,r,c,who,x:o.x??r+Math.random()*Math.max(0,w-2*r),y:o.y??(any||calm?r+Math.random()*Math.max(0,h-2*r):h+r),v:35+Math.random()*40,p:Math.random()*6};x.x=Math.max(r,Math.min(w-r,x.x));sky.append(b);b._x=x;all.push(x);put(x,0);b.onclick=e=>{if(!e.detail)pop(x)}};
  const pop=x=>{if(x.gone)return;x.gone=1;all=all.filter(y=>y!==x);popSound(x.r);fx.from(x.b,{n:18,cols:[x.c,'#fff'],v:380,s:12,k:'dot',l:.6});x.b.classList.add('pop');setTimeout(()=>x.b.remove(),220);n++;
    if(x.who){const [en,hi]=ANIMALS[x.who];say(en,hi);box.firstChild.textContent=`${en}  ${hi}`}else if(x.r>70&&all.length<14)for(const s of [-1,1])add(0,{r:46,x:x.x+s*x.r*.6,y:x.y});
    if(n%20===0)party(`${n} bubbles!`)};
  const hit=e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('.g-bub');if(b&&!b._x.gone)pop(b._x);return b};
  sky.onpointerdown=e=>{e.preventDefault();if(!hit(e)&&all.length<16){const q=sky.getBoundingClientRect();add(0,{r:rnd(46,60),x:e.clientX-q.left,y:e.clientY-q.top});tone(380,{f2:620,t:.16,v:.2,w:'sine'})}};
  sky.onpointermove=e=>{if(e.pointerType!=='mouse'||e.buttons)hit(e)};
  const tick=t=>{const d=Math.min(.05,(t-last)/1000||0);last=t;wait-=d;if(wait<0&&all.length<10){add();wait=.5}
    for(const x of [...all]){if(!calm)x.y-=x.v*d;if(x.y<-x.r){x.b.remove();all=all.filter(y=>y!==x)}else put(x,t)}raf=requestAnimationFrame(tick)};
  for(let i=0;i<7;i++)add(true);raf=requestAnimationFrame(tick);return()=>{T.stop();cancelAnimationFrame(raf)}}};

const colours={key:'colours',name:'Find the colour',ages:[1,2],c:'#FFE9A8',art:svg('<circle cx="32" cy="34" r="22" fill="#E23B3B"/><rect x="54" y="44" width="38" height="38" rx="5" fill="#2F7FE0"/><path d="m30 62 18 30H12z" fill="#FFD23D"/>'),start(box,k){
  const HI={red:'लाल',blue:'नीला',yellow:'पीला',green:'हरा',orange:'नारंगी',purple:'बैंगनी'},T=clock(),st=stars(box,T);let want='',busy=false;const ask=()=>say(`Find the ${want} one`);
  const deal=()=>{busy=false;const set=pickN(Object.keys(COLOURS),k.age===1?3:5),thing=THINGS[rnd(0,THINGS.length-1)];let w;do w=set[rnd(0,set.length-1)];while(w===want);want=w;
    box.innerHTML=`${st.html()}<button class="g-ask" data-again>Find the ${want} one</button><div class="g-row">${set.map(c=>`<button class="g-pick" data-c="${c}" aria-label="${c}"><span style="color:${COLOURS[c]}">${svg(`<g fill="currentColor">${thing}</g>`)}</span></button>`).join('')}</div>`;ask()};
  box.onclick=e=>{if(busy)return;if(e.target.closest('[data-again]'))return ask();const b=e.target.closest('[data-c]');if(!b)return;
    if(b.dataset.c!==want){wiggle(b);say(`That is ${b.dataset.c}`);return}
    busy=true;b.classList.add('yes');box.querySelector('.g-row').classList.add('done');const q=b.getBoundingClientRect(),r=box.getBoundingClientRect(),f=document.createElement('div');f.className='g-flood';f.style.cssText=`left:${q.left+q.width/2-r.left}px;top:${q.top+q.height/2-r.top}px;background:${COLOURS[want]}`;box.prepend(f);
    fx.from(b,{n:40,v:700,s:20,cols:[COLOURS[want],'#fff','#FFD23D']});const a=box.querySelector('.g-ask');a.textContent=`${want[0].toUpperCase()+want.slice(1)}!  ${HI[want]}`;a.classList.add('on');party(`You found ${want}!`,HI[want],[COLOURS[want],COLOURS[want],'#fff','#FFD23D','#FF5FA2']);st.add(deal)};
  deal();return()=>{T.stop();box.onclick=null}}};

const pairs={key:'pairs',name:'Matching windows',ages:[2,3,4],c:'#B9E4B0',art:pic('tiger'),start(box,k){
  const T=clock();let up=[],busy=false;
  const deal=()=>{up=[];busy=false;const n={2:4,3:6,4:8}[k.age]||4,a=pickN(Object.keys(ANIMALS),n);
    box.innerHTML=`<div class="g-grid g-pairs" style="--n:${n*2}">${shuffle([...a,...a]).map(x=>`<button class="g-win" data-a="${x}" aria-label="A closed window"><span class="g-in">${pic(x)}</span><i></i><i></i></button>`).join('')}</div><p class="g-say" role="status">Find two the same</p>`};
  box.onclick=e=>{const b=e.target.closest('.g-win');if(!b||busy||b.classList.contains('open'))return;const [en]=ANIMALS[b.dataset.a];b.classList.add('open');b.ariaLabel=en;up.push(b);note(NOTES[up.length*2]);
    if(up.length<2)return;const [p,q]=up;up=[];
    if(p.dataset.a===q.dataset.a){p.classList.add('yes');q.classList.add('yes');say(en);T.in(()=>{for(const x of [p,q])fx.from(x,{n:18})},250);bell(784,.1);bell(1047,.2);box.querySelector('.g-say').textContent=`Two of the same: ${en.toLowerCase()}`;
      if(!box.querySelector('.g-win:not(.yes)')){busy=true;T.in(()=>{party('You found them all!');box.querySelector('.g-say').textContent='You found them all!'},900);T.in(deal,4600)}}
    else{busy=true;T.in(()=>{for(const x of [p,q]){x.classList.remove('open');x.ariaLabel='A closed window'}busy=false},1100)}};
  deal();return()=>{T.stop();box.onclick=null}}};

const count={key:'count',name:'How many?',ages:[2,3],c:'#FFB27A',art:pic('duck'),start(box,k){
  const T=clock(),st=stars(box,T);let n=0,busy=false,seen=0,who='';const ask=()=>say(`How many ${who}?`);
  const many=a=>({sheep:'sheep',fish:'fish'})[a]||a+'s';
  const deal=()=>{busy=false;seen=0;const top=k.age===2?5:10,old=n;do n=rnd(1,top);while(n===old);const a=pickN(Object.keys(ANIMALS).filter(x=>x!=='sheep'),1)[0];who=many(a);let opts=new Set([n]);while(opts.size<3){const x=n+rnd(-2,2);if(x>0&&x<=top+1)opts.add(x)}
    box.innerHTML=`${st.html()}<button class="g-ask" data-again>How many ${who}?</button><div class="g-herd">${`<button data-t aria-label="${ANIMALS[a][0]}">${pic(a)}</button>`.repeat(n)}</div><div class="g-row">${shuffle([...opts]).map(x=>`<button class="g-num" data-n="${x}">${x}</button>`).join('')}</div>`;ask()};
  box.onclick=e=>{if(busy)return;if(e.target.closest('[data-again]'))return ask();const t=e.target.closest('[data-t]');
    if(t){if(!t.dataset.t){t.dataset.t=++seen;bell(NOTES[(seen-1)%8]*(seen>8?2:1));say(String(seen))}return}
    const b=e.target.closest('[data-n]');if(!b)return;
    if(+b.dataset.n===n){busy=true;b.classList.add('yes');fx.from(b);party(`${n} ${n===1?who.replace(/s$/,''):who}!`);st.add(deal)}else{wiggle(b);say(`${b.dataset.n}? Tap them to count`)}};
  deal();return()=>{T.stop();box.onclick=null}}};

const paint={key:'paint',name:'Finger painting',ages:[1,2,3,4],c:'#FFC2E2',art:svg('<path d="M50 12c-26 0-42 18-42 38s16 38 38 38c9 0 11-6 8-12-3-7 1-13 9-13h13c10 0 16-7 16-16C92 26 74 12 50 12z" fill="#fff"/><circle cx="32" cy="40" r="7" fill="#E23B3B"/><circle cx="52" cy="28" r="7" fill="#FFD23D"/><circle cx="73" cy="40" r="7" fill="#2F7FE0"/><circle cx="28" cy="62" r="7" fill="#3DA84A"/>'),start(box){
  const cols=[...Object.values(COLOURS),'#2A1A4A','rainbow'];let col=cols[0],hue=0;const ink=()=>col==='rainbow'?`hsl(${hue=(hue+4)%360} 90% 55%)`:col;
  box.innerHTML=`<canvas class="g-paper" aria-label="Paper to paint on"></canvas><div class="g-row g-tools">${cols.map((c,i)=>`<button class="g-ink" data-k="${c}" style="--c:${c==='rainbow'?'conic-gradient(#E23B3B,#FFD23D,#3DA84A,#2F7FE0,#8A4FCB,#E23B3B)':c}" aria-pressed="${!i}" aria-label="${[...Object.keys(COLOURS),'dark','rainbow'][i]}"></button>`).join('')}<button class="btn" data-new>New paper</button></div>`;
  const cv=box.firstChild,g=cv.getContext('2d'),pt={};
  const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.round(r.width*d),h=Math.round(r.height*d);if(!w||!h||(cv.width===w&&cv.height===h))return;const old=document.createElement('canvas');old.width=cv.width;old.height=cv.height;if(cv.width&&cv.height)old.getContext('2d').drawImage(cv,0,0);
    cv.width=w;cv.height=h;g.fillStyle='#fff';g.fillRect(0,0,w,h);if(cv.dataset.on)g.drawImage(old,0,0);cv.dataset.on=1;g.lineCap=g.lineJoin='round'};
  const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]},size=()=>Math.max(14,cv.width/45);
  cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}const p=at(e);pt[e.pointerId]=p;g.fillStyle=ink();g.beginPath();g.arc(p[0],p[1],size()/2,0,7);g.fill()};
  cv.onpointermove=e=>{const p=pt[e.pointerId];if(!p)return;const q=at(e);g.strokeStyle=ink();g.lineWidth=size();g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke();pt[e.pointerId]=q};
  cv.onpointerup=cv.onpointercancel=e=>delete pt[e.pointerId];
  box.onclick=e=>{const b=e.target.closest('[data-k]');if(b){col=b.dataset.k;box.querySelectorAll('[data-k]').forEach(x=>x.ariaPressed=x===b);note(NOTES[cols.indexOf(col)])}if(e.target.closest('[data-new]')){g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);note(523)}};
  const ro=new ResizeObserver(fit);ro.observe(cv);fit();return()=>{ro.disconnect();box.onclick=null}}};

const tune={key:'tune',name:'Copy the tune',ages:[3,4],c:'#A9C8FF',art:svg('<rect x="10" y="10" width="36" height="36" rx="6" fill="#E23B3B"/><rect x="54" y="10" width="36" height="36" rx="6" fill="#FFD23D"/><rect x="10" y="54" width="36" height="36" rx="6" fill="#3DA84A"/><rect x="54" y="54" width="36" height="36" rx="6" fill="#2F7FE0"/>'),start(box){
  const T=clock(),F=[262,330,392,523],C=['red','yellow','green','blue'];let seq=[],pos=0,busy=true;
  box.innerHTML=`<p class="g-say" role="status"></p><div class="g-pads">${C.map((c,i)=>`<button data-p="${i}" aria-label="${c}" style="--c:${COLOURS[c]}"></button>`).join('')}</div>`;
  const msg=t=>box.querySelector('.g-say').textContent=t,pads=box.querySelectorAll('[data-p]');
  const hit=i=>{bell(F[i]);pads[i].classList.add('lit');T.in(()=>pads[i].classList.remove('lit'),300)};
  const show=()=>{busy=true;pos=0;msg('Watch and listen');seq.forEach((p,i)=>T.in(()=>hit(p),700+i*600));T.in(()=>{busy=false;msg(`Your turn: ${seq.length} ${seq.length===1?'note':'notes'}`)},700+seq.length*600)};
  const more=()=>{seq.push(rnd(0,3));show()};
  box.onclick=e=>{const b=e.target.closest('[data-p]');if(!b||busy)return;const i=+b.dataset.p;hit(i);
    if(i!==seq[pos]){busy=true;msg('Nearly! Listen again');T.in(show,1100)}else if(++pos===seq.length){busy=true;msg('Well done!');if(seq.length%4===0)party(`${seq.length} notes!`);else fx.from(pads[i]);T.in(more,seq.length%4?1100:2600)}};
  more();return()=>{T.stop();box.onclick=null}}};

const sums={key:'sums',name:'Quick sums',ages:[3,4],c:'#8FD8D2',art:svg('<path d="M50 20v60M20 50h60" stroke-width="22"/><path d="M50 20v60M20 50h60" stroke="#FFC83D" stroke-width="14"/>'),start(box,k){
  const T=clock();let n=0,first=0,ans=0,busy=false,clean=true;
  const next=()=>{if(n===10){box.innerHTML=`<p class="g-big">${first} of 10 right first time</p><button class="btn" data-go>Play again</button>`;party();return}
    busy=false;clean=true;n++;let a,b,t;const op=k.age===4?['×','×','+','−'][rnd(0,3)]:['+','−'][rnd(0,1)],m=k.age===4?50:10;
    if(op==='×'){a=rnd(2,10);b=rnd(2,10);ans=a*b}else if(op==='+'){a=rnd(1,m);b=rnd(1,m);ans=a+b}else{a=rnd(2,m);b=rnd(1,a-1);ans=a-b}
    const o=new Set([ans]);while(o.size<4){const x=ans+rnd(-4,4)*(op==='×'&&Math.random()<.5?b:1);if(x>=0)o.add(x)}
    box.innerHTML=`<p class="g-say">${n} of 10</p><p class="g-big">${a} ${op} ${b}</p><div class="g-row">${shuffle([...o]).map(x=>`<button class="g-num" data-n="${x}">${x}</button>`).join('')}</div>`};
  box.onclick=e=>{if(e.target.closest('[data-go]')){n=first=0;return next()}const b=e.target.closest('[data-n]');if(!b||busy)return;
    if(+b.dataset.n===ans){busy=true;if(clean)first++;b.classList.add('yes');fx.from(b,{n:30,v:520});bell(784);bell(1047,.09);T.in(next,900)}else{clean=false;wiggle(b)}};
  next();return()=>{T.stop();box.onclick=null}}};

const FOOD={carrot:'<path d="M34 34 20 88c-1 5 4 8 8 5l44-36c10-12-4-34-20-32-8 1-14 4-18 9z" fill="#FF8A2B"/><path d="M60 28c-2-12 4-20 10-22-1 8 0 12 0 14 6-6 14-8 20-6-2 8-10 16-20 20" fill="#3DA84A"/><path d="m40 44 8 6M32 60l8 6"/>',
 banana:'<path d="M22 20c-4 34 20 64 60 60 6-1 8-8 2-10C58 64 42 46 38 18c-2-6-14-6-16 2z" fill="#FFD23D"/><path d="M22 18c2-6 12-8 16 0l-1-9H25z" fill="#8A5230"/><path d="M31 26c4 26 20 42 42 49"/>',
 bone:'<path d="M28 60 60 28c-4-12 10-20 17-10 12 0 14 16 3 20L42 76c4 12-10 20-18 10-12 2-14-16 4-26z" fill="#fff"/>',
 fish:'<path d="M10 50c16-26 46-26 62 0-16 26-46 26-62 0z" fill="#7FB8E8"/><path d="m70 50 20-18v36z" fill="#7FB8E8"/><circle cx="28" cy="45" r="4" fill="#2A1A4A"/><path d="M42 36c6 8 6 20 0 28"/>',
 grass:'<path d="M14 86C18 60 16 44 8 30c14 8 20 22 22 34 0-20 2-36-4-52 16 14 20 32 20 48 2-22 8-38 18-48-4 18-4 34-4 48 4-14 12-26 28-32-10 16-12 34-12 58z" fill="#6CC04A"/>',
 leaves:'<path d="M50 92V40"/><path d="M50 52C30 52 18 40 16 20c20 0 34 10 34 32zM50 64c20 0 32-12 34-32-20 0-34 10-34 32z" fill="#3DA84A"/><path d="M50 34c-8-10-8-20 0-28 8 8 8 18 0 28z" fill="#6CC04A"/>',
 corn:'<path d="M50 8c16 0 20 26 18 46-2 22-8 34-18 34S34 76 32 54C30 34 34 8 50 8z" fill="#FFD23D"/><path d="M40 24h20M36 38h28M36 52h28M43 14v60M57 14v60" stroke-width="2"/><path d="M50 92C28 90 16 70 20 44c14 8 26 24 30 48zM50 92c22-2 34-22 30-48-14 8-26 24-30 48z" fill="#3DA84A"/>',
 chilli:'<path d="M34 24c-6 34 8 58 50 66 4 1 5-4 1-6C66 72 60 52 58 26c-4-10-20-12-24-2z" fill="#3DA84A"/><path d="M34 26c4-8 20-8 24 0M46 20c0-8 4-12 10-13" /><path d="M42 36c2 16 8 28 20 38" stroke="#fff"/>',
 honey:'<path d="M22 34h56c10 16 8 46-6 56H28C14 80 12 50 22 34z" fill="#FFB82E"/><rect x="20" y="18" width="60" height="16" rx="7" fill="#C9662B"/><path d="M28 34c0 20 12 20 12 6 0 24 14 22 14 4 0 14 14 12 16-10" fill="#FFE27A"/>',
 milk:'<path d="M34 8h32v16l10 16v46c0 4-3 6-6 6H30c-3 0-6-2-6-6V40l10-16z" fill="#fff"/><path d="M24 54h52v32c0 4-3 6-6 6H30c-3 0-6-2-6-6z" fill="#BFE6F2"/><path d="M34 24h32"/>'};
const EATS={rabbit:'carrot',horse:'carrot',monkey:'banana',elephant:'banana',dog:'bone',penguin:'fish',bear:'honey',cow:'grass',sheep:'grass',goat:'leaves',giraffe:'leaves',rooster:'corn',duck:'corn',parrot:'chilli',cat:'milk'};
const feed={key:'feed',name:'Feed the animals',ages:[1,2,3],c:'#FFD1A1',art:pic('rabbit'),start(box,k){
  const T=clock(),st=stars(box,T);let who='',busy=false;const ask=()=>say(`The ${who} is hungry. Can you find the ${EATS[who]}?`);
  const deal=()=>{busy=false;who=pickN(Object.keys(EATS).filter(x=>x!==who),1)[0];const f=EATS[who],more=pickN(Object.keys(FOOD).filter(x=>x!==f&&!(who==='dog'&&x==='milk')&&!(who==='cat'&&x==='fish')&&!(who==='bear'&&x==='fish')&&!((x==='grass'||x==='leaves'||x==='carrot')&&['grass','leaves','carrot'].includes(f))),k.age===1?1:k.age===2?2:3);
    box.innerHTML=`${st.html()}<button class="g-ask" data-again>The ${who} wants ${f==='fish'||f==='corn'||f==='honey'||f==='milk'||f==='grass'||f==='leaves'?'':'a '}${f}</button><div class="g-eater">${pic(who)}</div><div class="g-row g-foods">${shuffle([f,...more]).map(x=>`<button class="g-food" data-f="${x}" aria-label="${x}">${svg(FOOD[x])}</button>`).join('')}</div>`;ask()};
  const give=el=>{if(busy)return false;const eater=box.querySelector('.g-eater');if(el.dataset.f!==EATS[who]){wiggle(eater);say(`No, that is ${el.dataset.f}`);return false}
    busy=true;const a=el.getBoundingClientRect(),b=eater.getBoundingClientRect(),m=new DOMMatrix(getComputedStyle(el).transform);el.style.transition='transform .35s,opacity .2s .3s';el.style.transform=`translate(${m.e+b.left+b.width/2-a.left-a.width/2}px,${m.f+b.top+b.height*.6-a.top-a.height/2}px) scale(.35)`;el.style.opacity=0;
    T.in(()=>{crunch();eater.classList.add('yum');fx.from(eater,{n:26,cols:['#FF5FA2','#FFD23D','#fff']})},330);T.in(()=>party('Yum, yum! Thank you!'),950);st.add(deal);return true};
  const off=carry(box,'.g-food',(el,x,y)=>over(box.querySelector('.g-eater'),x,y,40)&&give(el),give);
  box.onclick=e=>{if(e.target.closest('[data-again]'))return ask();const f=e.target.closest('.g-food');if(f&&!e.detail)give(f);else if(e.target.closest('.g-eater')&&!busy){giggle();say(ANIMALS[who][2])}};
  deal();return()=>{T.stop();off()}}};

const tickle={key:'tickle',name:'Tickle time',ages:[1,2,3],c:'#FFC2E2',art:pic('monkey'),start(box,k){
  const T=clock();let n=0;box.innerHTML=`<p class="g-say" role="status">Tickle the animals!</p><div class="g-grid g-peek g-hide">${'<button class="g-win" aria-label="A closed window"><span class="g-in"></span><i></i><i></i></button>'.repeat(9)}</div>`;
  const wins=[...box.querySelectorAll('.g-win')],stay={1:3200,2:2400,3:1600}[k.age]||2400;
  const shut=w=>{w.classList.remove('open');delete w.dataset.a;w.ariaLabel='A closed window'};
  const next=()=>{const free=wins.filter(w=>!w.dataset.a&&!w.classList.contains('open')),up=wins.filter(w=>w.dataset.a).map(w=>w.dataset.a);if(free.length>5){const w=pickN(free,1)[0],a=pickN(Object.keys(ANIMALS).filter(x=>!up.includes(x)),1)[0],id=w._id=(w._id||0)+1;w.firstChild.innerHTML=pic(a);w.firstChild.className='g-in';w.dataset.a=a;w.ariaLabel=ANIMALS[a][0];w.classList.add('open');tone(420,{f2:640,t:.12,v:.14,w:'sine'});T.in(()=>{if(w._id===id&&w.dataset.a)shut(w)},stay)}T.in(next,stay*.42)};
  box.onpointerdown=e=>{const w=e.target.closest('.g-win');if(w){e.preventDefault();hit(w)}};
  box.onclick=e=>{const w=e.target.closest('.g-win');if(w&&!e.detail)hit(w)};
  const hit=w=>{if(!w.dataset.a){tone(240,{f2:200,t:.08,v:.2,w:'sine'});return}const en=ANIMALS[w.dataset.a][0];delete w.dataset.a;w._id++;n++;giggle();w.firstChild.classList.add('boing');fx.from(w,{n:22,v:420});box.firstChild.textContent=`${n} ${n===1?'tickle':'tickles'}`;if(n%10===0)party(`${n} tickles!`);else say(en);T.in(()=>shut(w),900)};
  T.in(next,500);return()=>{T.stop();box.onclick=box.onpointerdown=null}}};

const RAINBOW=['#E23B3B','#FF8A2B','#FFD23D','#6CC04A','#19B5AE','#2F7FE0','#8A4FCB','#FF5FA2'];
const SONGS={'Twinkle, twinkle':'004455433221104433221443322100445543322110','Mary had a lamb':'21012221112442101222211210'};
const piano={key:'piano',name:'Rainbow piano',ages:[1,2,3,4],c:'#FFE27A',art:svg(RAINBOW.slice(0,6).map((c,i)=>`<rect x="${8+i*14.5}" y="${12+i*5}" width="12" height="${76-i*10}" rx="4" fill="${c}"/>`).join('')),start(box){
  const T=clock();let song=null,pos=0;const fingers={};
  box.innerHTML=`<p class="g-say" role="status">Play anything you like</p><div class="g-keys">${RAINBOW.map((c,i)=>`<button data-i="${i}" aria-label="Note ${i+1}" style="--c:${c};--h:${100-i*6}%"></button>`).join('')}</div><div class="g-row"><button class="btn" data-s="">Just play</button>${Object.keys(SONGS).map(s=>`<button class="btn" data-s="${s}">${s}</button>`).join('')}</div>`;
  const ks=[...box.querySelectorAll('[data-i]')],msg=t=>box.querySelector('.g-say').textContent=t;
  const hint=()=>ks.forEach((b,i)=>b.classList.toggle('next',!!song&&i===+SONGS[song][pos]));
  const play=i=>{const b=ks[i];bell(NOTES[i]);b.classList.add('lit');T.in(()=>b.classList.remove('lit'),180);const q=b.getBoundingClientRect();fx.burst(q.left+q.width/2,q.top+20,{n:8,v:300,s:14,cols:[RAINBOW[i],'#fff'],g:-120,l:.8});
    if(song&&i===+SONGS[song][pos]){pos++;if(pos===SONGS[song].length){song=null;msg('You played a whole song!');T.in(()=>party('You played a whole song!'),600)}b.classList.remove('next');T.in(hint,90)}};
  const keys=box.querySelector('.g-keys'),at=e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-i]');return b?+b.dataset.i:-1};
  keys.onpointerdown=e=>{e.preventDefault();const i=at(e);fingers[e.pointerId]=i;if(i>=0)play(i)};
  keys.onpointermove=e=>{if(!(e.pointerId in fingers))return;const i=at(e);if(i!==fingers[e.pointerId]){fingers[e.pointerId]=i;if(i>=0)play(i)}};
  const up=e=>delete fingers[e.pointerId];box.onpointerup=box.onpointercancel=up;keys.onpointerleave=up;
  box.onclick=e=>{const k=e.target.closest('[data-i]');if(k&&!e.detail)return play(+k.dataset.i);const s=e.target.closest('[data-s]');if(!s)return;song=s.dataset.s||null;pos=0;msg(song?'Press the key that glows':'Play anything you like');hint()};
  return()=>{T.stop();box.onclick=box.onpointerup=box.onpointercancel=null}}};

const fireworks={key:'fireworks',name:'Fireworks',ages:[1,2,3,4],c:'#2B3A78',art:svg([0,45,90,135,180,225,270,315].map((a,i)=>`<path d="M50 34V14" stroke="${RAINBOW[i]}" stroke-width="7" transform="rotate(${a} 50 50)"/><circle cx="50" cy="6" r="4" stroke="none" fill="${RAINBOW[(i+3)%8]}" transform="rotate(${a} 50 50)"/>`).join('')+'<circle cx="50" cy="50" r="7" stroke="none" fill="#FFD23D"/>'),start(box){
  const T=clock();box.innerHTML='<div class="g-night"><p class="g-say">Touch the sky</p></div>';const sky=box.firstChild,was={};let n=0;
  const boom=(x,y)=>{const c=pickN(RAINBOW,2),kind=rnd(0,2);puff(260,{t:.5,v:.75,q:.6,type:'lowpass'});tone(170,{f2:55,t:.35,v:.4,w:'sine'});for(let i=0;i<9;i++)puff(5200,{t:.03,at:.15+i*.06+Math.random()*.04,v:.12});
    fx.burst(x,y,{n:kind?60:34,v:620,s:kind===1?18:11,k:kind===1?'star':'dot',cols:[...c,'#fff'],g:190,l:1.5,drag:.95});if(kind===2)T.in(()=>fx.burst(x,y,{n:40,v:380,s:10,k:'dot',cols:pickN(RAINBOW,2),g:160,l:1.3,drag:.95}),160);if(++n===1)sky.firstChild?.classList.add('gone')};
  sky.onpointerdown=e=>{e.preventDefault();was[e.pointerId]=[e.clientX,e.clientY];boom(e.clientX,e.clientY)};
  sky.onpointermove=e=>{const p=was[e.pointerId];if(!p)return;if(Math.hypot(e.clientX-p[0],e.clientY-p[1])>26){was[e.pointerId]=[e.clientX,e.clientY];fx.burst(e.clientX,e.clientY,{n:7,v:120,s:10,g:120,l:.9});puff(6000,{t:.03,v:.08});tone(700+(innerHeight-e.clientY)*.8,{t:.1,v:.06,w:'sine'})}};
  sky.onpointerup=sky.onpointercancel=e=>delete was[e.pointerId];
  T.in(()=>{if(!n){const q=sky.getBoundingClientRect();fx.burst(q.left+q.width/2,q.top+q.height*.3,{n:50,v:560,s:11,k:'dot',g:190,l:1.5,drag:.95})}},500);
  return()=>T.stop()}};

const shapes={key:'shapes',name:'Shape puzzle',ages:[1,2],c:'#A9C8FF',art:svg('<rect x="8" y="46" width="44" height="44" rx="5" fill="#2F7FE0"/><circle cx="32" cy="28" r="18" fill="#FFD23D"/><path d="m72 36 20 54H54z" fill="#E23B3B"/>'),start(box,k){
  const T=clock();let held=null,left=0;
  const deal=()=>{held=null;const set=pickN(Object.keys(SHAPES),k.age===1?3:5),cols=pickN(Object.values(COLOURS),set.length);left=set.length;
    box.innerHTML=`<p class="g-say" role="status">Put each shape in its place</p><div class="g-row g-holes">${set.map(x=>`<button class="g-hole" data-h="${x}" aria-label="Place for the ${x}">${svg(`<g fill="currentColor">${SHAPES[x]}</g>`)}</button>`).join('')}</div><div class="g-row g-tray">${shuffle(set.map((x,i)=>[x,cols[i]])).map(([x,c])=>`<button class="g-piece" data-h="${x}" aria-label="${x}" style="color:${c}">${svg(`<g fill="currentColor">${SHAPES[x]}</g>`)}</button>`).join('')}</div>`};
  const put=(p,h)=>{if(!p||h.classList.contains('home'))return false;if(p.dataset.h!==h.dataset.h){wiggle(h);return false}
    h.style.color=p.style.color;h.classList.add('home');p.style.visibility='hidden';p.classList.remove('sel');held=null;tone(330,{t:.09,v:.5});puff(1800,{t:.04,v:.4});bell(NOTES[rnd(3,7)],.08);fx.from(h,{n:20,cols:[p.style.color,'#fff','#FFD23D']});say(p.dataset.h);
    if(!--left){T.in(()=>party('You did the puzzle!'),900);T.in(deal,4200)}return true};
  const sel=p=>{held?.classList.remove('sel');held=p;p.classList.add('sel');say(p.dataset.h);note(392)};
  const off=carry(box,'.g-piece',(p,x,y)=>{const h=[...box.querySelectorAll('.g-hole')].filter(h=>over(h,x,y,24)).sort((a,b)=>(b.dataset.h===p.dataset.h)-(a.dataset.h===p.dataset.h))[0];return h?put(p,h):false},sel);
  box.onclick=e=>{const p=e.target.closest('.g-piece');if(p&&!e.detail)return sel(p);const h=e.target.closest('.g-hole');if(h&&held)put(held,h)};
  deal();return()=>{T.stop();off()}}};

const jigsaw={key:'jigsaw',name:'Animal jigsaw',ages:[2,3,4],c:'#B9E4B0',art:pic('giraffe'),start(box,k){
  const T=clock(),n={2:2,3:3,4:4}[k.age]||3;let order=[],who='',sel=null,busy=false;
  const bits=()=>box.querySelectorAll('.g-bit'),show=()=>bits().forEach((b,i)=>{const q=order[i];b.style.backgroundPosition=`${q%n*100/(n-1)}% ${(q/n|0)*100/(n-1)}%`;b.ariaLabel=`Piece ${q+1}`;b.classList.toggle('ok',q===i)});
  const deal=()=>{busy=false;sel=null;who=pickN(Object.keys(ANIMALS).filter(x=>x!==who),1)[0];const all=[...Array(n*n).keys()];do order=shuffle(all);while(order.filter((q,i)=>q===i).length>n*n/4);
    box.innerHTML=`<p class="g-say" role="status">Who is it? Move the pieces</p><div class="g-jig" style="--n:${n}">${all.map(i=>`<button class="g-bit" data-i="${i}" style="background-image:url(animals/${who}.jpg);background-size:${n*100}%"></button>`).join('')}</div>`;show()};
  const swap=(a,b)=>{const i=+a.dataset.i,j=+b.dataset.i;[order[i],order[j]]=[order[j],order[i]];show();tone(300,{f2:420,t:.08,v:.35});if(order[i]===i||order[j]===j)bell(784,.05);
    if(order.every((q,x)=>q===x)){busy=true;const [en,hi]=ANIMALS[who];box.querySelector('.g-jig').classList.add('whole');box.querySelector('.g-say').textContent=`${en}  ${hi}`;party(`It is ${/^[aeio]/i.test(en)?'an':'a'} ${en.toLowerCase()}!`,hi);T.in(deal,4600)}};
  const tap=b=>{if(busy)return;if(!sel){sel=b;b.classList.add('sel');note(392);return}sel.classList.remove('sel');const a=sel;sel=null;if(a!==b)swap(a,b)};
  const off=carry(box,'.g-bit',(b,x,y)=>{if(busy)return false;sel?.classList.remove('sel');sel=null;b.style.transform='';const t=[...bits()].find(o=>o!==b&&over(o,x,y));if(t)swap(b,t);return false},tap);
  box.onclick=e=>{const b=e.target.closest('.g-bit');if(b&&!e.detail)tap(b)};
  deal();return()=>{T.stop();off()}}};

const letters={key:'letters',name:'First letters',ages:[2,3],c:'#FFB3C4',art:svg('<path d="M14 84 34 22h12l20 62M22 62h36" stroke-width="20"/><path d="M14 84 34 22h12l20 62M22 62h36" stroke="#E23B3B" stroke-width="12"/><circle cx="80" cy="70" r="13" fill="#FFD23D"/>'),start(box,k){
  const T=clock(),st=stars(box,T);let who='',busy=false;const ask=()=>say(`${who}. What letter does ${who} start with?`);
  const deal=()=>{busy=false;who=pickN(Object.keys(ANIMALS).filter(x=>x!==who),1)[0];const f=who[0].toUpperCase(),rest=pickN([...'ABCDEFGHLMOPRSTZ'].filter(x=>x!==f),k.age===2?2:3);
    box.innerHTML=`${st.html()}<button class="g-eater" data-again aria-label="${who}, hear it again">${pic(who)}</button><p class="g-big g-word"><span>_</span>${who.slice(1)}</p><div class="g-row">${shuffle([f,...rest]).map(x=>`<button class="g-num" data-l="${x}">${x}</button>`).join('')}</div>`;ask()};
  box.onclick=e=>{if(busy)return;if(e.target.closest('[data-again]'))return ask();const b=e.target.closest('[data-l]');if(!b)return;
    if(b.dataset.l===who[0].toUpperCase()){busy=true;b.classList.add('yes');const s=box.querySelector('.g-word span');s.textContent=b.dataset.l;s.classList.add('in');fx.from(b);party(`${b.dataset.l} is for ${who}!`,ANIMALS[who][1]);st.add(deal)}else{wiggle(b);say(b.dataset.l)}};
  deal();return()=>{T.stop();box.onclick=null}}};

/* ---- skill games: each one gets harder after every second win, and never punishes a miss ---- */
const rise=()=>{let lv=0,w=0;return {get v(){return lv},win(){if(++w%2===0)lv++}}};
const an=x=>`${/^[aeiou]/i.test(x)?'an':'a'} ${x}`;

/* rubbing: scrub the mud off, then rinse the foam away */
const bath={key:'bath',name:'Bath time',ages:[1,2],c:'#BFE6F2',art:pic('pig'),start(box){
  const T=clock(),up=rise(),N=12;let who='',step=0,seen,g,cv,done=false,was=null,quiet=0;
  const cover=()=>{const w=cv.width;g.globalCompositeOperation='source-over';g.clearRect(0,0,w,w);
    if(!step){g.fillStyle='#7A4E2D';g.fillRect(0,0,w,w);for(let i=0;i<46;i++){g.fillStyle=['#8C5E38','#694022','#9A6B42'][i%3];g.beginPath();g.ellipse(Math.random()*w,Math.random()*w,w*(.03+Math.random()*.08),w*(.02+Math.random()*.06),Math.random()*3,0,7);g.fill()}}
    else for(let i=0;i<330;i++){const x=Math.random()*w,y=Math.random()*w,r=w*(.025+Math.random()*.05);g.fillStyle='rgba(255,255,255,.93)';g.strokeStyle='#9CCBE8';g.lineWidth=2;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke()}
    seen=new Set()};
  const TOOL=[svg('<rect x="12" y="26" width="76" height="50" rx="16" fill="#FFD23D"/><circle cx="32" cy="44" r="5" fill="#E0A92A" stroke="none"/><circle cx="56" cy="56" r="7" fill="#E0A92A" stroke="none"/><circle cx="72" cy="42" r="4" fill="#E0A92A" stroke="none"/>'),svg('<path d="M20 34h60l-8 20H28z" fill="#2F7FE0"/><path d="M50 34V10"/><path d="M34 64v10M50 64v22M66 64v10" stroke="#2F7FE0" stroke-width="6"/>')];
  const deal=()=>{step=0;done=false;who=pickN(Object.keys(ANIMALS).filter(x=>x!==who),1)[0];
    box.innerHTML=`<p class="g-say" role="status">Rub off the mud. Who is it?</p><div class="g-tub">${pic(who)}<canvas width="600" height="600" aria-label="Rub here"></canvas><span class="g-sponge">${TOOL[0]}</span></div>`;cv=box.querySelector('canvas');g=cv.getContext('2d');cover();say('Scrub, scrub, scrub! Who is under the mud?','',true)};
  const rub=e=>{if(done)return;const q=cv.getBoundingClientRect(),s=600/q.width,x=(e.clientX-q.left)*s,y=(e.clientY-q.top)*s,r=Math.max(52,84-up.v*8),a=was||[x,y];was=[x,y];
    const sp=box.querySelector('.g-sponge');sp.style.left=x/6+'%';sp.style.top=y/6+'%';g.globalCompositeOperation='destination-out';g.lineWidth=r*2;g.lineCap='round';g.beginPath();g.moveTo(...a);g.lineTo(x+.1,y);g.stroke();
    const d=Math.hypot(x-a[0],y-a[1]),k=Math.max(1,Math.ceil(d/25));for(let m=0;m<=k;m++){const u=a[0]+(x-a[0])*m/k,v=a[1]+(y-a[1])*m/k;for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(Math.hypot((i+.5)*50-u,(j+.5)*50-v)<r)seen.add(i*N+j)}
    if(d>6&&performance.now()-quiet>110){quiet=performance.now();step?puff(3800,{t:.14,v:.16,q:.5}):puff(900+Math.random()*500,{t:.09,v:.3,q:1.2});fx.burst(e.clientX,e.clientY,{n:3,v:160,s:10,k:'dot',cols:step?['#8CC8F2','#fff']:['#fff','#D9F1FA'],l:.6})}
    if(seen.size>N*N*.86)finish()};
  const finish=()=>{done=true;was=null;g.clearRect(0,0,600,600);const [en,hi]=ANIMALS[who],m=box.querySelector('.g-say');
    if(!step){m.textContent=`${en}  ${hi}`;bell(784);bell(1047,.1);say(`It is ${an(en.toLowerCase())}! Now rinse off the bubbles`,'',true);T.in(()=>{step=1;box.querySelector('.g-sponge').innerHTML=TOOL[1];cover();m.textContent='Now rinse the bubbles';done=false},1300)}
    else{m.textContent=`Clean ${en.toLowerCase()}!  ${hi}`;up.win();party(`The ${en.toLowerCase()} is all clean!`,hi);T.in(deal,4400)}};
  box.onpointerdown=e=>{if(e.target!==cv)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}was=null;rub(e);box._rub=e.pointerId};
  box.onpointermove=e=>{if(e.pointerId===box._rub)rub(e)};box.onpointerup=box.onpointercancel=e=>{if(e.pointerId===box._rub)box._rub=was=null};
  deal();return()=>{T.stop();box._rub=null;box.onpointerdown=box.onpointermove=box.onpointerup=box.onpointercancel=null}}};

/* following a line: roads for the little ones, then numbers, then letters */
const ROADS=['M14 50H86','M14 74C30 10 70 10 86 74','M10 50C24 10 38 10 50 50S76 90 90 50','M12 78 32 24 50 78 68 24 88 78','M10 70C40 78 72 66 68 40C64 16 34 20 38 44C42 70 70 76 92 68','M50 52C58 44 68 54 60 64C48 78 28 66 30 46C32 20 66 14 80 34C92 54 88 76 78 90'];
const DIGITS={1:['M34 30 50 14V86'],2:['M26 34C26 8 74 8 74 34C74 54 40 66 26 86H76'],3:['M28 22C40 8 72 12 70 32C69 46 56 48 46 48C60 48 76 54 74 70C70 92 36 92 26 76'],4:['M58 14 22 62H82','M62 40V88'],5:['M70 14H34L30 46C46 36 74 42 74 64C74 90 38 92 26 76'],6:['M66 14C40 22 26 46 26 64C26 94 74 94 74 66C74 42 36 42 28 62'],7:['M24 14H76L42 88'],8:['M68 28C62 6 28 10 30 30C32 50 74 48 72 70C68 94 26 92 28 68C30 50 70 50 68 28'],9:['M72 36C70 8 28 8 28 36C28 60 68 60 72 36V88']};
const ABC={A:['M50 14 22 86','M50 14 78 86','M34 58H66'],B:['M30 14V86','M30 14C76 14 76 48 30 48C82 48 82 86 30 86'],C:['M74 28C58 6 24 16 24 50C24 84 58 94 74 72'],D:['M30 14V86','M30 14C88 14 88 86 30 86'],E:['M32 14V86','M32 14H72','M32 50H66','M32 86H72'],H:['M28 14V86','M72 14V86','M28 50H72'],L:['M32 14V86H74'],M:['M20 86V16L50 60 80 16V86'],N:['M26 86V14L74 86V14'],O:['M50 14C14 14 14 86 50 86C86 86 86 14 50 14'],P:['M32 14V86','M32 14C80 14 80 54 32 54'],S:['M72 26C60 8 28 12 30 32C32 52 72 46 72 68C70 92 34 92 26 74'],T:['M22 16H78','M50 16V86'],U:['M26 14V58C26 94 74 94 74 58V14'],V:['M22 14 50 86 78 14'],W:['M14 14 32 86 50 34 68 86 86 14'],Z:['M24 16H76L24 84H76']};
const trace={key:'trace',name:'Follow the path',ages:[1,2,3],c:'#B9E4B0',art:svg('<path d="M14 74C30 10 70 10 86 74" stroke="#fff" stroke-width="22"/><path d="M14 74C30 10 70 10 86 74" stroke="#3DA84A" stroke-width="8" stroke-dasharray="10 12"/><circle cx="16" cy="72" r="11" fill="#E23B3B"/>'),start(box,k){
  const T=clock(),up=rise(),st=stars(box,T),near={1:17,2:13,3:10}[k.age]||12;let road=0,last='',job=null,path,len=0,at=0,turn=0,on=null,tick=0,busy=false;
  const spot=s=>{const p=path.getPointAtLength(s);return [p.x,p.y]},walk=()=>{const m=box.querySelector('.g-mover'),[x,y]=spot(at);m.style.left=x+'%';m.style.top=y+'%';box.querySelector('.g-ink2').setAttribute('stroke-dasharray',`${at} 999`)};
  const stroke=()=>{const d=job.d[turn],s=box.querySelector('.g-road svg');s.querySelector('.g-ink2')?.classList.replace('g-ink2','g-past');s.insertAdjacentHTML('beforeend',`<path class="g-dash" d="${d}"/><path class="g-ink2" d="${d}" stroke="${job.c}" stroke-dasharray="0 999"/>`);s.querySelectorAll('.g-dash').forEach((x,i,l)=>i<l.length-1&&x.remove());path=s.querySelector('.g-ink2');len=path.getTotalLength();at=0;walk();const e=box.querySelector('.g-goal'),[x,y]=spot(len);e.style.left=x+'%';e.style.top=y+'%'};
  const deal=()=>{busy=false;on=null;turn=0;const c=RAINBOW[rnd(0,7)],glyph=k.age===3||(k.age===2&&up.v>0&&Math.random()<.7)||(k.age===1&&up.v>2&&Math.random()<.4);
    if(glyph){const set=k.age===3&&Math.random()<.65?ABC:DIGITS,pool=Object.keys(set).filter(x=>x!==last&&(k.age>1||+x<4)),x=pickN(pool,1)[0];last=x;job={d:set[x],c,word:x,ask:`Draw the ${set===ABC?'letter':'number'} ${x}`}}
    else{const a=pickN(Object.keys(EATS).filter(x=>x!==last),1)[0];last=a;job={d:[ROADS[Math.min(road++,ROADS.length-1)]],c,who:a,ask:`Take the ${a} to the ${EATS[a]}`};if(road>=ROADS.length)road=rnd(1,4)}
    box.innerHTML=`${st.html()}<button class="g-ask" data-again>${job.ask}</button><div class="g-road"><svg viewBox="0 0 100 100" aria-hidden="true">${job.d.map(d=>`<path class="g-bed" d="${d}"/>`).join('')}</svg><span class="g-goal">${job.who?svg(FOOD[EATS[job.who]]):svg(`<g fill="#FFD23D">${SHAPES.star}</g>`)}</span><span class="g-mover">${job.who?pic(job.who):svg(`<circle cx="50" cy="50" r="44" fill="${c}"/><path d="M28 50h40M54 34l16 16-16 16" stroke="#fff" stroke-width="9"/>`)}</span></div>`;stroke();say(job.ask)};
  const where=e=>{const q=box.querySelector('.g-road').getBoundingClientRect();return [(e.clientX-q.left)/q.width*100,(e.clientY-q.top)/q.height*100]};
  const go=e=>{const [x,y]=where(e);let best=1e9,b=at;for(let s=at;s<=Math.min(len,at+14);s+=.6){const [u,v]=spot(s),d=Math.hypot(u-x,v-y);if(d<best){best=d;b=s}}
    if(best>near||b<=at)return;at=b;walk();if(at-tick>5||at<tick){tick=at;tone(380+at/len*420,{t:.1,v:.16,w:'sine'})}
    if(at>len-3.5){at=len;walk();on=null;box.querySelector('.g-mover').classList.remove('go');if(++turn<job.d.length){bell(659);fx.from(box.querySelector('.g-mover'),{n:10,v:240});stroke();say('Now this one');return}
      busy=true;up.win();const m=box.querySelector('.g-mover');fx.from(m,{n:30});if(job.who){crunch();box.querySelector('.g-goal').style.opacity=0}m.classList.add('boing');T.in(()=>party(job.who?`Yum! The ${job.who} got there!`:`You drew ${job.word}!`),350);st.add(deal)}};
  box.onpointerdown=e=>{if(busy||!e.target.closest('.g-road'))return;e.preventDefault();const [x,y]=where(e),[u,v]=spot(at);if(Math.hypot(u-x,v-y)<near+6){on=e.pointerId;try{e.target.setPointerCapture(e.pointerId)}catch(z){}box.querySelector('.g-mover').classList.add('go')}else{const m=box.querySelector('.g-mover');m.classList.remove('look');void m.offsetWidth;m.classList.add('look');say('Start here')}};
  box.onpointermove=e=>{if(e.pointerId===on&&!busy)for(const p of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){if(on===null||busy)break;go(p)}};
  box.onpointerup=box.onpointercancel=e=>{if(e.pointerId===on){on=null;box.querySelector('.g-mover')?.classList.remove('go')}};
  box.onclick=e=>{if(e.target.closest('[data-again]')&&!busy)say(job.ask)};
  deal();return()=>{T.stop();box.onclick=box.onpointerdown=box.onpointermove=box.onpointerup=box.onpointercancel=null}}};

/* picking up and sorting: by colour, then size, then kind */
const BASKET='<path d="M8 36h84l-10 50c-1 4-3 6-7 6H25c-4 0-6-2-7-6z" fill="currentColor"/><path d="M14 54h72M18 72h64M34 38l4 52M66 38l-4 52"/><path d="M22 36C22 2 78 2 78 36"/>';
const tidy={key:'tidy',name:'Tidy up',ages:[1,2,3],c:'#FFD1A1',art:svg(`<g color="#E23B3B">${BASKET}</g><circle cx="50" cy="24" r="13" fill="#FFD23D"/>`),start(box,k){
  const T=clock(),st=stars(box,T);let round=0,left=0,held=null,busy=false,ask='';
  const deal=()=>{busy=false;held=null;const size=k.age===1?4:k.age===2?6:8,kind=['colour','size','colour','kind'][round++%4];let bins,toys=[];
    if(kind==='colour'){const cs=pickN(Object.keys(COLOURS),round<3&&k.age===1?2:k.age===3?3:round>2?3:2);ask=`Put each one in its colour`;bins=cs.map(c=>[c,COLOURS[c],'']);for(let i=0;i<Math.max(size,cs.length*2);i++){const c=cs[i%cs.length];toys.push([c,`<span style="color:${COLOURS[c]}">${svg(`<g fill="currentColor">${THINGS[rnd(0,THINGS.length-1)]}</g>`)}</span>`,c])}}
    else if(kind==='size'){const c=COLOURS[pickN(Object.keys(COLOURS),1)[0]],x=THINGS[rnd(0,THINGS.length-1)],pict=`<g fill="${c}">${x}</g>`;ask='Big ones here, small ones there';bins=[['big','#FFD23D',svg(pict)],['small','#8FD8D2',svg(`<g transform="translate(28 28) scale(.44)">${pict}</g>`)]];for(let i=0;i<size;i++)toys.push([i%2?'small':'big',`<span class="${i%2?'tiny':''}">${svg(pict)}</span>`,i%2?'small':'big'])}
    else{ask='Animals here, food there';bins=[['animals','#B9AEEB',pic('cow')],['food','#FFB27A',svg(FOOD.carrot)]];const a=pickN(Object.keys(ANIMALS).filter(x=>x!=='cow'),size/2),f=pickN(Object.keys(FOOD).filter(x=>x!=='carrot'&&x!=='fish'),size/2);a.forEach(x=>toys.push(['animals',`<span class="face">${pic(x)}</span>`,x]));f.forEach(x=>toys.push(['food',svg(FOOD[x]),x]))}
    left=toys.length;box.innerHTML=`${st.html()}<button class="g-ask" data-again>${ask}</button><div class="g-row g-toys">${shuffle(toys).map(([b,h,n])=>`<button class="g-toy" data-b="${b}" data-w="${n}" aria-label="${n}">${h}</button>`).join('')}</div><div class="g-row">${bins.map(([b,c,h])=>`<button class="g-bin" data-in="${b}" style="color:${c}" aria-label="${b} basket">${svg(BASKET)}<em>${h}</em><b></b></button>`).join('')}</div>`;say(ask)};
  const put=(t,b)=>{if(busy)return false;if(t.dataset.b!==b.dataset.in){wiggle(b);say(`Hmm, ${t.dataset.w}. Try the other basket`);return false}
    t.style.visibility='hidden';t.classList.remove('sel');held=null;const n=(+b.dataset.n||0)+1;b.dataset.n=n;b.querySelector('b').textContent=n;b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');tone(300,{f2:190,t:.12,v:.5,w:'sine'});bell(NOTES[Math.min(7,n+1)],.08);fx.from(b,{n:12,v:300});say(`${t.dataset.w}! ${n}`);
    if(!--left){busy=true;T.in(()=>party('All tidy!'),800);T.in(()=>st.add(deal),900)}return true};
  const sel=t=>{held?.classList.remove('sel');held=t;t.classList.add('sel');say(t.dataset.w);note(392)};
  const off=carry(box,'.g-toy',(t,x,y)=>{const b=[...box.querySelectorAll('.g-bin')].find(b=>over(b,x,y,14));return b?put(t,b):false},sel);
  box.onclick=e=>{if(e.target.closest('[data-again]'))return say(ask);const t=e.target.closest('.g-toy');if(t&&!e.detail)return sel(t);const b=e.target.closest('.g-bin');if(b&&held)put(held,b)};
  deal();return()=>{T.stop();off()}}};

/* stacking: biggest first, count each one, then knock it down */
const tower={key:'tower',name:'Build a tower',ages:[1,2,3],c:'#FFE27A',art:svg('<rect x="12" y="68" width="76" height="20" rx="4" fill="#E23B3B"/><rect x="22" y="46" width="56" height="20" rx="4" fill="#2F7FE0"/><rect x="32" y="24" width="36" height="20" rx="4" fill="#3DA84A"/>'),start(box,k){
  const T=clock(),up=rise();let n=0,next=0,full=false,held=null,id=0;const msg=t=>box.querySelector('.g-say').textContent=t;
  const deal=()=>{id++;n=Math.min(6,(k.age===1?3:4)+up.v);next=0;full=false;held=null;const cs=pickN(RAINBOW,n);
    box.innerHTML=`<p class="g-say" role="status">Start with the biggest block</p><div class="g-tower"></div><div class="g-row g-blocks">${shuffle([...Array(n).keys()]).map(i=>`<button class="g-block" data-i="${i}" aria-label="Block size ${n-i}" style="--w:${1-i*.68/(n-1)};--c:${cs[i]}"></button>`).join('')}</div>`;say('Build a tower! Start with the biggest block','',true)};
  const put=b=>{if(full)return false;const i=+b.dataset.i;if(i!==next){wiggle(b);say('Find a bigger one');msg('Find a bigger one');return false}
    const t=box.querySelector('.g-tower'),c=document.createElement('div');c.className='g-block set';c.style.cssText=`--w:${b.style.getPropertyValue('--w')};--c:${b.style.getPropertyValue('--c')}`;c.textContent=i+1;b.style.transform='';b.style.visibility='hidden';b.classList.remove('sel');held=null;t.append(c);next++;tone(150,{f2:80,t:.16,v:.7,w:'sine'});puff(700,{t:.05,v:.5});bell(NOTES[i+1],.1);T.in(()=>fx.from(c,{n:12,v:300}),60);say(String(next));msg(next<n?'What comes next?':'');
    if(next===n){full=true;const a=pickN(Object.keys(ANIMALS),1)[0],me=id;T.in(()=>{t.insertAdjacentHTML('beforeend',`<div class="g-top">${pic(a)}</div>`);party(`${n} blocks!`)},600);T.in(()=>{if(me===id&&full===true){msg('Now knock it down!');say('Now knock it down!','',true);t.classList.add('ready')}},3000);T.in(()=>{if(me===id)crash()},11000)}return true};
  const crash=()=>{if(full!==true)return;full='down';up.win();const t=box.querySelector('.g-tower');t.classList.remove('ready');[...t.children].forEach((c,i)=>{const s=Math.random()<.5?-1:1;c.style.transition='transform .9s cubic-bezier(.4,0,.8,.6),opacity .3s .8s';c.style.transform=`translate(${s*rnd(60,240)}px,${160+i*55}px) rotate(${s*rnd(60,220)}deg)`;c.style.opacity=0;puff(400+i*90,{t:.12,at:i*.07,v:.6,q:.7});tone(190-i*12,{f2:60,t:.2,at:i*.07,v:.5,w:'sine'})});giggle();say('Crash!','',true);T.in(deal,1900)};
  const sel=b=>put(b);
  const off=carry(box,'.g-blocks .g-block',(b,x,y)=>{const q=box.querySelector('.g-tower').getBoundingClientRect();return y<q.bottom+50?put(b):false},sel);
  box.onclick=e=>{const b=e.target.closest('.g-blocks .g-block');if(b&&!e.detail)return put(b);if(full===true&&e.target.closest('.g-tower')&&box.querySelector('.g-tower.ready'))crash()};
  deal();return()=>{T.stop();off()}}};

/* watching and catching: move the basket under what is asked for */
const FRUIT={apple:['apples','<path d="M50 30c-10-10-36-8-36 20 0 24 16 42 28 42 4 0 6-2 8-2s4 2 8 2c12 0 28-18 28-42 0-28-26-30-36-20z" fill="#E23B3B"/><path d="M50 30c0-10 3-16 9-20"/><path d="M56 18c8-10 20-8 24-6-4 8-14 12-24 6z" fill="#3DA84A"/>'],banana:['bananas',FOOD.banana],mango:['mangoes','<path d="M58 14c24 4 34 28 26 50-8 20-32 30-50 22C14 78 10 54 24 38c10-12 20-26 34-24z" fill="#FFB82E"/><path d="M62 16c16 8 22 26 16 44" stroke="#F0703A" stroke-width="7"/><path d="M58 14c0-5 2-8 5-10"/><path d="M62 8c8-6 18-4 22 0-6 7-16 7-22 0z" fill="#3DA84A"/>'],strawberry:['strawberries','<path d="M50 94C26 82 12 56 18 36c6-14 24-12 32-8 8-4 26-6 32 8 6 20-8 46-32 58z" fill="#E8365D"/><path d="M50 30 30 20l14-4 6-10 6 10 14 4z" fill="#3DA84A"/><path d="M34 46v4M50 44v4M66 46v4M42 60v4M58 60v4M50 74v4" stroke="#FFE27A" stroke-width="4"/>'],orange:['oranges','<circle cx="50" cy="54" r="38" fill="#FF8A2B"/><path d="M50 18c6-10 16-12 24-8-4 8-14 12-24 8z" fill="#3DA84A"/><path d="M34 44c3-6 8-9 13-10" stroke="#fff"/>']};
const fruit={key:'fruit',name:'Catch the fruit',ages:[1,2,3],c:'#8FD8D2',art:svg(FRUIT.mango[1]),start(box,k){
  const T=clock(),up=rise(),st=stars(box,T);let want='',need=0,got=0,all=[],raf=0,last=0,wait=0,bx=.5,on=false,ask='',field,bas;
  const deal=()=>{all=[];got=0;const old=want;want=pickN(Object.keys(FRUIT).filter(x=>x!==old),1)[0];need=Math.min(k.age===1?4:8,(k.age===1?2:3)+up.v);ask=`Catch ${need} ${FRUIT[want][0]}`;
    box.innerHTML=`${st.html()}<button class="g-ask g-want" data-again>${svg(FRUIT[want][1])}${ask}</button><div class="g-field"><div class="g-basket" style="color:#C98B4B">${svg(BASKET)}<b>0</b></div></div>`;field=box.querySelector('.g-field');bas=box.querySelector('.g-basket');place();on=true;wait=.6;say(ask)};
  const place=()=>{const w=field.clientWidth,h=bas.offsetWidth/2||60;bx=Math.max(h/w,Math.min(1-h/w,bx));bas.style.left=bx*100+'%'};
  const add=()=>{const m=Math.random()<.6||!all.some(f=>f.n===want)?want:pickN(Object.keys(FRUIT),1)[0],e=document.createElement('span'),s=Math.max(70,Math.min(112,field.clientWidth*.15));e.className='g-fall';e.style.width=s+'px';e.innerHTML=svg(FRUIT[m][1]);field.append(e);all.push({e,n:m,s,x:s/2+Math.random()*(field.clientWidth-s),y:-s,v:({1:130,2:180,3:240}[k.age]||180)*(1+Math.min(.6,up.v*.12))})};
  const tick=t=>{const d=Math.min(.05,(t-last)/1000||0);last=t;if(on){wait-=d;if(wait<0&&all.length<(k.age===1?3:5)){add();wait=k.age===1?1.5:1}
      const H=field.clientHeight,W=field.clientWidth,bw=bas.offsetWidth,top=H-bas.offsetHeight*.72;
      for(const f of [...all]){const was=f.y;f.y+=f.v*d;f.e.style.transform=`translate(${f.x-f.s/2}px,${f.y-f.s/2}px)`;
        if(!f.off&&was<=top+10&&f.y>=top-10&&Math.abs(f.x-bx*W)<bw*.6+({1:26,2:12}[k.age]||0)){if(f.n===want){gone(f);got++;bas.querySelector('b').textContent=got;popSound(80);bell(NOTES[got%8],.06);bas.classList.remove('hop');void bas.offsetWidth;bas.classList.add('hop');fx.from(bas,{n:14,v:320});say(String(got));if(got===need){win();break}}else{f.off=1;f.v=-f.v*.7;soft();say(`That is ${an(f.n)}`)}}
        if(f.off)f.v+=900*d;if(f.y>H+f.s)gone(f)}}raf=requestAnimationFrame(tick)};
  const gone=f=>{f.e.remove();all=all.filter(x=>x!==f)};
  const win=()=>{on=false;all.forEach(f=>f.e.remove());all=[];up.win();T.in(()=>party(`${need} ${FRUIT[want][0]}!`),500);T.in(()=>st.add(deal),600)};
  const slide=e=>{const q=field.getBoundingClientRect();bx=(e.clientX-q.left)/q.width;place()};
  box.onpointerdown=e=>{if(e.target.closest('.g-field')){e.preventDefault();slide(e)}};box.onpointermove=e=>{if(field?.isConnected&&(e.buttons||e.pointerType==='mouse'))slide(e)};
  box.onclick=e=>{if(e.target.closest('[data-again]'))say(ask)};const key=e=>{if(!field?.isConnected)return;const s={ArrowLeft:-.08,ArrowRight:.08}[e.key];if(s){bx+=s;place()}};document.addEventListener('keydown',key);
  deal();raf=requestAnimationFrame(tick);return()=>{T.stop();cancelAnimationFrame(raf);document.removeEventListener('keydown',key);box.onclick=box.onpointerdown=box.onpointermove=null}}};

/* aiming: join the dots in number order and a picture appears */
const PICS=[['triangle',[[50,14],[86,82],[14,82]]],['kite',[[50,8],[82,38],[50,92],[18,38]]],['square',[[18,18],[82,18],[82,82],[18,82]]],['house',[[50,8],[92,44],[78,44],[78,90],[22,90],[22,44],[8,44]]],['boat',[[46,12],[78,56],[92,62],[74,88],[26,88],[8,62],[46,56]]],['rocket',[[50,8],[68,34],[68,68],[84,90],[16,90],[32,68],[32,34]]],['fish',[[8,50],[36,24],[66,44],[92,22],[92,78],[66,56],[36,76]]],['crown',[[14,86],[8,30],[31,54],[50,14],[69,54],[92,30],[86,86]]],['star',[[50,6],[63,36],[94,39],[71,60],[78,92],[50,75],[22,92],[29,60],[6,39],[37,36]]],['tree',[[50,6],[78,40],[65,40],[88,72],[59,72],[59,93],[41,93],[41,72],[12,72],[35,40],[22,40]]]];
const dots={key:'dots',name:'Join the dots',ages:[1,2,3],c:'#A9C8FF',art:svg('<path d="m50 12 38 34-10 42H22L12 46z" fill="#fff" stroke-dasharray="7 7"/><circle cx="50" cy="12" r="8" fill="#E23B3B"/><circle cx="88" cy="46" r="8" fill="#FFD23D"/><circle cx="78" cy="88" r="8" fill="#3DA84A"/><circle cx="22" cy="88" r="8" fill="#2F7FE0"/><circle cx="12" cy="46" r="8" fill="#FF8A2B"/>'),start(box,k){
  const T=clock(),st=stars(box,T);let i=({1:0,2:3,3:5}[k.age]||0),pts,name,at=0,col='',busy=false,down=null;const line=()=>box.querySelector('.g-line').setAttribute('points',pts.slice(0,at).map(p=>p.join()).join(' '));
  const glow=()=>box.querySelectorAll('.g-dot').forEach((b,j)=>{b.classList.toggle('next',j===at&&k.age<3);b.classList.toggle('hit',j<at)});
  const deal=()=>{busy=false;at=0;[name,pts]=PICS[i];i=i+1<(k.age===1?7:PICS.length)?i+1:({1:1,2:2,3:3}[k.age]||0);col=RAINBOW[rnd(0,7)];
    box.innerHTML=`${st.html()}<button class="g-ask" data-again>Join the dots from 1 to ${pts.length}</button><div class="g-board"><svg viewBox="0 0 100 100" aria-hidden="true"><polyline class="g-line" stroke="${col}"/></svg>${pts.map(([x,y],j)=>`<button class="g-dot" data-d="${j}" style="left:${x}%;top:${y}%">${j+1}</button>`).join('')}</div>`;glow();say('Join the dots. Start at one')};
  const hit=(j,tap)=>{if(busy)return;if(j!==at){if(tap&&j>at){const b=box.querySelectorAll('.g-dot')[at];wiggle(box.querySelectorAll('.g-dot')[j]);b.classList.add('next');say(`Where is ${at+1}?`)}return}
    at++;line();glow();bell(NOTES[j%8]*(j>7?2:1));fx.from(box.querySelectorAll('.g-dot')[j],{n:10,v:240,s:11,cols:[col,'#fff']});say(String(at));
    if(at===pts.length){busy=true;const g=box.querySelector('.g-board svg');g.insertAdjacentHTML('beforeend',`<polygon class="g-shape" points="${pts.map(p=>p.join()).join(' ')}" fill="${col}"/>`);box.querySelector('.g-board').classList.add('drawn');box.querySelector('.g-ask').textContent=`${an(name)[0].toUpperCase()+an(name).slice(1)}!`;T.in(()=>party(`You made ${an(name)}!`),650);T.in(()=>st.add(deal),900)}};
  const under=e=>{const b=[...box.querySelectorAll('.g-dot')][at];if(b&&over(b,e.clientX,e.clientY,k.age===1?16:6))hit(at)};
  box.onpointerdown=e=>{if(!e.target.closest('.g-board'))return;e.preventDefault();try{e.target.releasePointerCapture(e.pointerId)}catch(x){}down=e.pointerId;const b=e.target.closest('.g-dot');if(b)hit(+b.dataset.d,true);else under(e)};
  box.onpointermove=e=>{if(e.pointerId===down)under(e)};box.onpointerup=box.onpointercancel=()=>down=null;
  box.onclick=e=>{if(e.target.closest('[data-again]')&&!busy)return say(`Where is ${at+1}?`);const b=e.target.closest('.g-dot');if(b&&!e.detail)hit(+b.dataset.d,true)};
  deal();return()=>{T.stop();box.onclick=box.onpointerdown=box.onpointermove=box.onpointerup=box.onpointercancel=null}}};

/* steps in order, with a steady hold: seed, water, sun, then count the petals */
const garden={key:'garden',name:'Grow a flower',ages:[1,2,3],c:'#FFC2E2',art:svg('<path d="M50 60v34"/><path d="M50 82c-14 0-20-8-20-16 12 0 20 6 20 16z" fill="#3DA84A"/>'+[0,72,144,216,288].map(a=>`<circle cx="50" cy="18" r="14" fill="#FF5FA2" transform="rotate(${a} 50 38)"/>`).join('')+'<circle cx="50" cy="38" r="11" fill="#FFD23D"/>'),start(box,k){
  const T=clock(),up=rise(),st=stars(box,T);let step=0,wet=0,n=5,cnt=0,c='',pour=0;
  const SEED='<path d="M50 14c20 18 26 34 20 52-6 16-34 16-40 0-6-18 0-34 20-52z" fill="#A9713F"/><path d="M42 40c-4 10-4 18 0 26" stroke="#fff"/>',CAN='<path d="M34 34h44v46c0 4-3 6-6 6H40c-3 0-6-2-6-6z" fill="#2F7FE0"/><path d="M34 60 8 34M2 40l12-12"/><path d="M44 34c0-22 24-22 24 0M78 44c18-4 18 30 0 28"/>',SUN='<circle cx="50" cy="50" r="24" fill="#FFD23D"/><path d="M50 6v10M50 84v10M6 50h10M84 50h10M19 19l7 7M74 74l7 7M81 19l-7 7M26 74l-7 7"/>';
  const ASK=['Put the seed in the pot','Hold the water over the pot','Bring out the sun','Touch the petals and count'];
  const deal=()=>{step=wet=cnt=0;n=Math.min(k.age===1?6:10,(k.age===1?4:5)+up.v);c=pickN(['#FF5FA2','#E23B3B','#8A4FCB','#FF8A2B','#2F7FE0'],1)[0];
    box.innerHTML=`${st.html()}<button class="g-ask" data-again>${ASK[0]}</button><div class="g-yard"><div class="g-sun">${svg(SUN)}</div><svg class="g-plant" viewBox="0 0 200 260" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none"><g class="g-stem"><path d="M100 196V92" stroke="#2C8A3A" stroke-width="9"/><path d="M100 160c-30 2-44-12-46-30 26-2 46 10 46 30zM100 140c30 2 44-12 46-30-26-2-46 10-46 30z" fill="#3DA84A"/></g><g class="g-head"></g><path d="M48 190h104l-12 60H60z" fill="#D9703A"/><path d="M40 176h120v20H40z" fill="#E88A50"/></svg><i class="g-wet"><u></u></i></div><div class="g-row g-tray">${[['seed',SEED],['can',CAN],['sun',SUN]].map(([t,h])=>`<button class="g-food" data-t="${t}" aria-label="${t==='can'?'watering can':t}">${svg(h)}</button>`).join('')}</div>`;show();say(ASK[0])};
  const el=s=>box.querySelector(s),show=()=>{el('.g-ask').textContent=ASK[step];box.querySelectorAll('[data-t]').forEach((b,i)=>{b.classList.toggle('next',i===step);b.classList.toggle('used',i<step)});el('.g-wet').classList.toggle('on',step===1)};
  const next=()=>{step++;bell(659);bell(880,.1);show();if(step<3)say(ASK[step],'',true)};
  const use=(b,tap)=>{const i=['seed','can','sun'].indexOf(b.dataset.t);if(i!==step){if(i>step){wiggle(b);say(ASK[step])}return}
    if(i===0){tone(500,{f2:160,t:.25,v:.4,w:'sine'});fx.from(el('.g-plant'),{n:10,v:200,cols:['#A9713F']});next()}
    else if(i===1){if(tap){wet=Math.min(1,wet+.34);drip()}}
    else{el('.g-sun').classList.add('up');say('Grow, grow, grow!','',true);tone(260,{f2:900,t:1.1,v:.22,w:'sine'});el('.g-plant').classList.add('tall');step++;T.in(bloom,1000);show()}};
  const drip=()=>{el('.g-wet u').style.width=wet*100+'%';puff(2400+Math.random()*1800,{t:.09,v:.2,q:2});const q=el('.g-plant').getBoundingClientRect();fx.burst(q.left+q.width/2+rnd(-20,20),q.top+q.height*.5,{n:4,v:130,s:11,k:'dot',cols:['#4FA4F0','#A8D8FF'],l:.7});if(wet>=1&&step===1){const can=el('[data-t=can]');can.classList.remove('held');can.style.transform='';el('.g-plant').classList.add('sprout');next()}};
  const watch=()=>{const b=el('[data-t=can].held');if(b&&step===1){const p=el('.g-plant').getBoundingClientRect(),q=b.getBoundingClientRect(),x=q.left+q.width*.3,y=q.top+q.height/2;if(x>p.left-70&&x<p.right+70&&y>p.top-120&&y<p.bottom){b.classList.add('pour');wet=Math.min(1,wet+(k.age===1?.07:.045));drip()}else b.classList.remove('pour')}T.in(watch,110)};
  const bloom=()=>{const r=n>7?21:26;el('.g-head').innerHTML=[...Array(n).keys()].map(i=>`<circle class="g-petal" data-p cx="100" cy="36" r="${r}" fill="${c}" transform="rotate(${i*360/n} 100 80)"/>`).join('')+'<circle cx="100" cy="80" r="23" fill="#FFD23D"/><text class="g-cnt" x="100" y="92" text-anchor="middle" font-size="34" font-weight="800" fill="#2A1A4A" stroke="none"></text>';el('.g-head').classList.add('in');fx.from(el('.g-head'),{n:30});bell(784);bell(1047,.1);say(ASK[3],'',true)};
  const petal=p=>{if(step!==3||p.dataset.p==='1')return;p.dataset.p='1';p.setAttribute('fill','#FFE27A');cnt++;el('.g-cnt').textContent=cnt;bell(NOTES[(cnt-1)%8]*(cnt>8?2:1));fx.from(p,{n:10,v:240,cols:[c,'#fff']});say(String(cnt));if(cnt===n){step=4;up.win();T.in(()=>party(`${n} petals! What a pretty flower!`),700);T.in(()=>st.add(deal),900)}};
  const off=carry(box,'.g-food',(b,x,y)=>{b.classList.remove('pour');const t=b.dataset.t;if((t==='seed'&&over(el('.g-plant'),x,y,20))||(t==='sun'&&y<el('.g-yard').getBoundingClientRect().bottom-30))use(b);return false},b=>use(b,true));
  const pd=box.onpointerdown;box.onpointerdown=e=>{const p=e.target.closest('[data-p]');if(p){e.preventDefault();petal(p)}else pd(e)};
  box.onclick=e=>{if(e.target.closest('[data-again]'))return say(ASK[Math.min(step,3)]);const b=e.target.closest('.g-food');if(b&&!e.detail)use(b,true)};
  deal();watch();return()=>{T.stop();off()}}};

window.GAMES=[bath,trace,fruit,tower,tidy,garden,dots,peek,bubbles,colours,feed,tickle,piano,fireworks,shapes,pairs,jigsaw,count,letters,paint,tune,sums];
window.GAMES.hush=()=>{try{speechSynthesis.cancel()}catch(e){}fx.clear();document.querySelector('.g-yay')?.remove();try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}};
}

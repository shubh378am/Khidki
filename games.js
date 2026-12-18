/* Khidki games. Each game: key, name, ages (1 = 1 to 3, 2 = 3 to 5, 3 = 5 to 8, 4 = 8 and up), colour, picture,
   and start(box, k), which draws into box and returns a function that stops it. Nothing is saved or sent anywhere. */
{
const INK='#2A1A4A';
const svg=(b,v='0 0 100 100')=>`<svg viewBox="${v}" aria-hidden="true" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" fill="none">${b}</svg>`;
const eyes=(y=46,d=15)=>`<circle cx="${50-d}" cy="${y}" r="4.500" fill="${INK}" stroke="none"/><circle cx="${50+d}" cy="${y}" r="4.500" fill="${INK}" stroke="none"/>`;
const ANIMALS={
 cat:['Cat','बिल्ली','<path d="M20 42V12l20 14M80 42V12L60 26" fill="#F5A04A"/><circle cx="50" cy="54" r="34" fill="#F5A04A"/><path d="M46 60h8l-4 5z" fill="#D9285F"/><path d="M50 65c-2 7-10 6-11 2M50 65c2 7 10 6 11 2M10 56l17 3M10 68l17-3M90 56l-17 3M90 68l-17-3"/>'+eyes(48)],
 dog:['Dog','कुत्ता','<circle cx="50" cy="52" r="34" fill="#E9C08F"/><path d="M24 24C6 26 4 56 14 66c10 2 14-18 16-34zM76 24c18 2 20 32 10 42-10 2-14-18-16-34z" fill="#8A5230"/><ellipse cx="50" cy="66" rx="17" ry="13" fill="#fff"/><ellipse cx="50" cy="60" rx="7" ry="5" fill="#2A1A4A"/><path d="M50 65v5M42 71c4 4 12 4 16 0"/>'+eyes(45)],
 cow:['Cow','गाय','<path d="M28 24C18 20 16 12 20 6c4 8 10 10 16 12M72 24c10-4 12-12 8-18-4 8-10 10-16 12" fill="#FFE9A8"/><path d="M22 36 6 32c0 10 8 16 18 14M78 36l16-4c0 10-8 16-18 14" fill="#fff"/><path d="M50 16c20 0 28 14 28 32S68 86 50 86 22 66 22 48s8-32 28-32z" fill="#fff"/><path d="M56 17c16 2 23 14 22 30-12 4-24-10-22-30z" fill="#6B4A3A"/><ellipse cx="50" cy="71" rx="24" ry="16" fill="#FFB3C4"/><path d="M42 69v3M58 69v3M42 79c5 3 11 3 16 0"/>'+eyes(44)],
 pig:['Pig','सूअर','<path d="M24 34 18 12l22 10M76 34l6-22-22 10" fill="#FF8FAF"/><circle cx="50" cy="54" r="34" fill="#FFB3C4"/><ellipse cx="50" cy="61" rx="15" ry="11" fill="#FF8FAF"/><path d="M45 59v5M55 59v5M42 78c5 3 11 3 16 0"/>'+eyes(44,17)],
 duck:['Duck','बतख','<path d="M46 18c-2-8 4-12 8-12-2 4 0 8 4 10" fill="#FFC83D"/><circle cx="50" cy="50" r="34" fill="#FFD95A"/><path d="M28 60c8-8 36-8 44 0-6 14-38 14-44 0z" fill="#FF8A3D"/><path d="M28 60c12 5 32 5 44 0"/>'+eyes(42)],
 frog:['Frog','मेंढक','<circle cx="28" cy="28" r="14" fill="#7CCB5F"/><circle cx="72" cy="28" r="14" fill="#7CCB5F"/><ellipse cx="50" cy="58" rx="40" ry="30" fill="#7CCB5F"/><circle cx="28" cy="28" r="6" fill="#2A1A4A"/><circle cx="72" cy="28" r="6" fill="#2A1A4A"/><path d="M24 60c12 18 40 18 52 0M45 49v1M55 49v1"/>'],
 lion:['Lion','शेर','<path d="m50 4 11 9 14-4 4 14 14 5-4 14 8 11-11 9 1 15-15 2-7 13-15-5-15 5-7-13-15-2 1-15L3 53l8-11-4-14 14-5 4-14 14 4z" fill="#C9662B"/><circle cx="50" cy="52" r="28" fill="#FFC83D"/><path d="M44 57h12l-6 6z" fill="#2A1A4A"/><path d="M50 63c-2 6-9 6-10 2M50 63c2 6 9 6 10 2"/>'+eyes(46,12)],
 elephant:['Elephant','हाथी','<ellipse cx="20" cy="44" rx="17" ry="25" fill="#9FB4CC"/><ellipse cx="80" cy="44" rx="17" ry="25" fill="#9FB4CC"/><circle cx="50" cy="42" r="28" fill="#B9CBDF"/><path d="M41 54v24c0 12 18 14 20 3 0-5-7-5-7-1-1 1-3 1-3-2V54" fill="#B9CBDF"/>'+eyes(38,13)]
};
const pic=a=>svg(ANIMALS[a][2]);
const shuffle=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};
const pickN=(l,n)=>shuffle(l).slice(0,n),rnd=(a,b)=>a+(Math.random()*(b-a+1)|0);
const NOTES=[262,294,330,392,440,523,587,659];

/* sound: short soft notes, and the device's own voice */
let ac=null;
function note(f,t=.28,at=0){try{ac||=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
  const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+at;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.22,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+t);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+t)}catch(e){}}
const cheer=()=>[262,330,392,523].forEach((f,i)=>note(f,.3,i*.1));
function say(text,hindi){const sy=window.speechSynthesis;if(!sy)return;sy.cancel();const go=(t,l)=>{const u=new SpeechSynthesisUtterance(t);u.lang=l;u.rate=.85;sy.speak(u)};
  go(text,'en-IN');if(hindi&&sy.getVoices().some(v=>/^hi/i.test(v.lang)))go(hindi,'hi-IN')}
const wiggle=b=>{b.classList.remove('no');void b.offsetWidth;b.classList.add('no')};
/* timers that end with the game */
const clock=()=>{const t=new Set();return {in:(f,ms)=>{const i=setTimeout(()=>{t.delete(i);f()},ms);t.add(i)},stop(){t.forEach(clearTimeout);t.clear()}}};

const COLOURS={red:'#E23B3B',blue:'#2F7FE0',yellow:'#FFD23D',green:'#3DA84A',orange:'#FF8A2B',purple:'#8A4FCB'};
const SHAPES=['<circle cx="50" cy="50" r="40"/>','<path d="m50 7 13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 39l31-4z"/>','<rect x="12" y="12" width="76" height="76" rx="8"/>','<path d="M50 88C14 62 8 46 12 32c6-18 30-18 38 0 8-18 32-18 38 0 4 14-2 30-38 56z"/>'];

const peek={key:'peek',name:'Who is there?',ages:[1,2],c:'#BFE6F2',art:pic('cow'),start(box){
  const T=clock();
  const deal=()=>{
    box.innerHTML=`<div class="g-grid g-peek">${pickN(Object.keys(ANIMALS),6).map(a=>`<button class="g-win" data-a="${a}" aria-label="A closed window"><span class="g-in">${pic(a)}</span><i></i><i></i></button>`).join('')}</div><p class="g-say" role="status">Tap a window</p>`;
  };
  box.onclick=e=>{const b=e.target.closest('.g-win');if(!b)return;const [en,hi]=ANIMALS[b.dataset.a];
    if(b.classList.contains('open')&&box.querySelector('.g-win:not(.open)')){b.classList.remove('open');b.ariaLabel='A closed window';note(262);return}
    if(!b.classList.contains('open')){b.classList.add('open');b.ariaLabel=en;note(NOTES[rnd(2,6)]);say(en,hi);box.querySelector('.g-say').textContent=`${en}  ${hi}`}
    if(!box.querySelector('.g-win:not(.open)'))T.in(()=>{cheer();T.in(deal,900)},2400)};
  deal();return()=>{T.stop();box.onclick=null}}};

const bubbles={key:'bubbles',name:'Pop the bubbles',ages:[1,2],c:'#B9AEEB',art:svg('<circle cx="38" cy="58" r="28" fill="#BFE6F2"/><circle cx="74" cy="30" r="17" fill="#FFC2E2"/><circle cx="76" cy="76" r="11" fill="#FFE9A8"/><path d="M24 50c2-7 7-11 13-12M65 26c1-3 4-5 7-6"/>'),start(box){
  box.innerHTML='<div class="g-sky"></div>';const sky=box.firstChild,cols=Object.values(COLOURS),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let all=[],raf=0,last=0,wait=0;
  const add=any=>{const w=sky.clientWidth,h=sky.clientHeight,r=Math.max(44,Math.min(w,h)*(.07+Math.random()*.06)),b=document.createElement('button');b.className='g-bub';b.ariaLabel='Bubble';b.style.cssText=`width:${2*r}px;height:${2*r}px;--c:${cols[rnd(0,5)]}`;
    const x={b,r,x:r+Math.random()*Math.max(0,w-2*r),y:any||still?r+Math.random()*Math.max(0,h-2*r):h+r,v:35+Math.random()*40,p:Math.random()*6};sky.append(b);all.push(x);put(x,0);
    b.onpointerdown=e=>{e.preventDefault();pop(x)};b.onclick=()=>pop(x)};
  const put=(x,t)=>x.b.style.transform=`translate(${x.x-x.r+(still?0:Math.sin(t/900+x.p)*10)}px,${x.y-x.r}px)`;
  const pop=x=>{if(x.gone)return;x.gone=1;all=all.filter(y=>y!==x);note(NOTES[rnd(0,7)],.22);x.b.classList.add('pop');setTimeout(()=>x.b.remove(),220)};
  const tick=t=>{const d=Math.min(.05,(t-last)/1000||0);last=t;wait-=d;if(wait<0&&all.length<9){add();wait=.6}
    for(const x of [...all]){if(!still)x.y-=x.v*d;if(x.y<-x.r){x.b.remove();all=all.filter(y=>y!==x)}else put(x,t)}raf=requestAnimationFrame(tick)};
  for(let i=0;i<6;i++)add(true);raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)}};

const colours={key:'colours',name:'Find the colour',ages:[1,2],c:'#FFE9A8',art:svg('<circle cx="32" cy="34" r="22" fill="#E23B3B"/><rect x="54" y="44" width="38" height="38" rx="5" fill="#2F7FE0"/><path d="m30 62 18 30H12z" fill="#FFD23D"/>'),start(box,k){
  const T=clock();let want='',busy=false;const ask=()=>say(`Find the ${want} one`);
  const deal=()=>{busy=false;const set=pickN(Object.keys(COLOURS),k.age===1?3:5),shape=SHAPES[rnd(0,3)];let w;do w=set[rnd(0,set.length-1)];while(w===want&&set.length>1);want=w;
    box.innerHTML=`<button class="g-ask" data-again>Find the ${want} one</button><div class="g-row">${set.map(c=>`<button class="g-pick" data-c="${c}" aria-label="${c}"><span style="color:${COLOURS[c]}">${svg(`<g fill="currentColor">${shape}</g>`)}</span></button>`).join('')}</div>`;ask()};
  box.onclick=e=>{if(e.target.closest('[data-again]'))return ask();const b=e.target.closest('[data-c]');if(!b||busy)return;
    if(b.dataset.c===want){busy=true;b.classList.add('yes');cheer();say(`Yes! ${want}`);T.in(deal,1700)}else{wiggle(b);note(220);say(b.dataset.c)}};
  deal();return()=>{T.stop();box.onclick=null}}};

const pairs={key:'pairs',name:'Matching windows',ages:[2,3,4],c:'#B9E4B0',art:svg('<rect x="8" y="22" width="38" height="56" rx="6" fill="#FFC83D"/><rect x="54" y="22" width="38" height="56" rx="6" fill="#FFC83D"/><path d="M27 60c-12-9-13-14-11-18 2-6 9-6 11 0 2-6 9-6 11 0 2 4 1 9-11 18zM73 60c-12-9-13-14-11-18 2-6 9-6 11 0 2-6 9-6 11 0 2 4 1 9-11 18z" fill="#D9285F"/>'),start(box,k){
  const T=clock();let up=[],busy=false;
  const deal=()=>{up=[];busy=false;const n={2:4,3:6,4:8}[k.age]||4,a=pickN(Object.keys(ANIMALS),n);
    box.innerHTML=`<div class="g-grid g-pairs" style="--n:${n*2}">${shuffle([...a,...a]).map(x=>`<button class="g-win" data-a="${x}" aria-label="A closed window"><span class="g-in">${pic(x)}</span><i></i><i></i></button>`).join('')}</div><p class="g-say" role="status">Find two the same</p>`};
  box.onclick=e=>{const b=e.target.closest('.g-win');if(!b||busy||b.classList.contains('open'))return;const [en]=ANIMALS[b.dataset.a];b.classList.add('open');b.ariaLabel=en;up.push(b);note(NOTES[up.length*2]);
    if(up.length<2)return;const [p,q]=up;up=[];
    if(p.dataset.a===q.dataset.a){p.classList.add('yes');q.classList.add('yes');say(en);box.querySelector('.g-say').textContent=`Two of the same: ${en.toLowerCase()}`;
      if(!box.querySelector('.g-win:not(.yes)')){busy=true;T.in(()=>{cheer();box.querySelector('.g-say').textContent='You found them all!'},700);T.in(deal,3200)}}
    else{busy=true;T.in(()=>{for(const x of [p,q]){x.classList.remove('open');x.ariaLabel='A closed window'}busy=false},1100)}};
  deal();return()=>{T.stop();box.onclick=null}}};

const count={key:'count',name:'How many?',ages:[2,3],c:'#FFB27A',art:svg(`<g transform="translate(0 4) scale(.5)">${ANIMALS.duck[2]}</g><g transform="translate(50 4) scale(.5)">${ANIMALS.duck[2]}</g><g transform="translate(25 48) scale(.5)">${ANIMALS.duck[2]}</g>`),start(box,k){
  const T=clock();let n=0,busy=false;const ask=()=>say('How many?');
  const deal=()=>{busy=false;const top=k.age===2?5:10,old=n;do n=rnd(1,top);while(n===old);const a=Object.keys(ANIMALS)[rnd(0,7)];let opts=new Set([n]);while(opts.size<3){const x=n+rnd(-2,2);if(x>0&&x<=top+1)opts.add(x)}
    box.innerHTML=`<button class="g-ask" data-again>How many?</button><div class="g-herd">${`<span>${pic(a)}</span>`.repeat(n)}</div><div class="g-row">${shuffle([...opts]).map(x=>`<button class="g-num" data-n="${x}">${x}</button>`).join('')}</div>`;ask()};
  box.onclick=e=>{if(e.target.closest('[data-again]'))return ask();const b=e.target.closest('[data-n]');if(!b||busy)return;
    if(+b.dataset.n===n){busy=true;b.classList.add('yes');cheer();say(`Yes! ${n}`);T.in(deal,1800)}else{wiggle(b);note(220);say(b.dataset.n)}};
  deal();return()=>{T.stop();box.onclick=null}}};

const paint={key:'paint',name:'Finger painting',ages:[1,2,3,4],c:'#FFC2E2',art:svg('<path d="M50 12c-26 0-42 18-42 38s16 38 38 38c9 0 11-6 8-12-3-7 1-13 9-13h13c10 0 16-7 16-16C92 26 74 12 50 12z" fill="#fff"/><circle cx="32" cy="40" r="7" fill="#E23B3B"/><circle cx="52" cy="28" r="7" fill="#FFD23D"/><circle cx="73" cy="40" r="7" fill="#2F7FE0"/><circle cx="28" cy="62" r="7" fill="#3DA84A"/>'),start(box){
  const cols=[...Object.values(COLOURS),'#2A1A4A'];let col=cols[0];
  box.innerHTML=`<canvas class="g-paper" aria-label="Paper to paint on"></canvas><div class="g-row g-tools">${cols.map((c,i)=>`<button class="g-ink" data-k="${c}" style="--c:${c}" aria-pressed="${!i}" aria-label="${[...Object.keys(COLOURS),'dark'][i]}"></button>`).join('')}<button class="btn" data-new>New paper</button></div>`;
  const cv=box.firstChild,g=cv.getContext('2d'),pt={};
  const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.round(r.width*d),h=Math.round(r.height*d);if(!w||!h||(cv.width===w&&cv.height===h))return;const old=document.createElement('canvas');old.width=cv.width;old.height=cv.height;if(cv.width&&cv.height)old.getContext('2d').drawImage(cv,0,0);
    cv.width=w;cv.height=h;g.fillStyle='#fff';g.fillRect(0,0,w,h);if(cv.dataset.on)g.drawImage(old,0,0);cv.dataset.on=1;g.lineCap=g.lineJoin='round'};
  const at=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]},size=()=>Math.max(14,cv.width/45);
  cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}const p=at(e);pt[e.pointerId]=p;g.fillStyle=col;g.beginPath();g.arc(p[0],p[1],size()/2,0,7);g.fill()};
  cv.onpointermove=e=>{const p=pt[e.pointerId];if(!p)return;const q=at(e);g.strokeStyle=col;g.lineWidth=size();g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke();pt[e.pointerId]=q};
  cv.onpointerup=cv.onpointercancel=e=>delete pt[e.pointerId];
  box.onclick=e=>{const b=e.target.closest('[data-k]');if(b){col=b.dataset.k;box.querySelectorAll('[data-k]').forEach(x=>x.ariaPressed=x===b);note(NOTES[cols.indexOf(col)])}if(e.target.closest('[data-new]')){g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);note(523)}};
  const ro=new ResizeObserver(fit);ro.observe(cv);fit();return()=>{ro.disconnect();box.onclick=null}}};

const tune={key:'tune',name:'Copy the tune',ages:[3,4],c:'#A9C8FF',art:svg('<rect x="10" y="10" width="36" height="36" rx="6" fill="#E23B3B"/><rect x="54" y="10" width="36" height="36" rx="6" fill="#FFD23D"/><rect x="10" y="54" width="36" height="36" rx="6" fill="#3DA84A"/><rect x="54" y="54" width="36" height="36" rx="6" fill="#2F7FE0"/>'),start(box){
  const T=clock(),F=[262,330,392,523],C=['red','yellow','green','blue'];let seq=[],pos=0,busy=true;
  box.innerHTML=`<p class="g-say" role="status"></p><div class="g-pads">${C.map((c,i)=>`<button data-p="${i}" aria-label="${c}" style="--c:${COLOURS[c]}"></button>`).join('')}</div>`;
  const msg=t=>box.querySelector('.g-say').textContent=t,pads=box.querySelectorAll('[data-p]');
  const hit=i=>{note(F[i],.4);pads[i].classList.add('lit');T.in(()=>pads[i].classList.remove('lit'),300)};
  const show=()=>{busy=true;pos=0;msg('Watch and listen');seq.forEach((p,i)=>T.in(()=>hit(p),700+i*600));T.in(()=>{busy=false;msg(`Your turn: ${seq.length} ${seq.length===1?'note':'notes'}`)},700+seq.length*600)};
  const more=()=>{seq.push(rnd(0,3));show()};
  box.onclick=e=>{const b=e.target.closest('[data-p]');if(!b||busy)return;const i=+b.dataset.p;hit(i);
    if(i!==seq[pos]){busy=true;msg('Nearly! Listen again');T.in(show,1100)}else if(++pos===seq.length){busy=true;msg('Well done!');T.in(more,1000)}};
  more();return()=>{T.stop();box.onclick=null}}};

const sums={key:'sums',name:'Quick sums',ages:[3,4],c:'#8FD8D2',art:svg('<path d="M50 20v60M20 50h60" stroke-width="22"/><path d="M50 20v60M20 50h60" stroke="#FFC83D" stroke-width="14"/>'),start(box,k){
  const T=clock();let n=0,first=0,ans=0,busy=false,clean=true;
  const next=()=>{if(n===10){box.innerHTML=`<p class="g-big">${first} of 10 right first time</p><button class="btn" data-go>Play again</button>`;cheer();return}
    busy=false;clean=true;n++;let a,b,t;const op=k.age===4?['×','×','+','−'][rnd(0,3)]:['+','−'][rnd(0,1)],m=k.age===4?50:10;
    if(op==='×'){a=rnd(2,10);b=rnd(2,10);ans=a*b}else if(op==='+'){a=rnd(1,m);b=rnd(1,m);ans=a+b}else{a=rnd(2,m);b=rnd(1,a-1);ans=a-b}
    const o=new Set([ans]);while(o.size<4){const x=ans+rnd(-4,4)*(op==='×'&&Math.random()<.5?b:1);if(x>=0)o.add(x)}
    box.innerHTML=`<p class="g-say">${n} of 10</p><p class="g-big">${a} ${op} ${b}</p><div class="g-row">${shuffle([...o]).map(x=>`<button class="g-num" data-n="${x}">${x}</button>`).join('')}</div>`};
  box.onclick=e=>{if(e.target.closest('[data-go]')){n=first=0;return next()}const b=e.target.closest('[data-n]');if(!b||busy)return;
    if(+b.dataset.n===ans){busy=true;if(clean)first++;b.classList.add('yes');cheer();T.in(next,900)}else{clean=false;wiggle(b);note(220)}};
  next();return()=>{T.stop();box.onclick=null}}};

window.GAMES=[peek,bubbles,colours,pairs,count,paint,tune,sums];
window.GAMES.hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
}

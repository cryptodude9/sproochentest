{
// ---------- helpers ----------
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const parse=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const dayDiff=(a,b)=>Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate())-new Date(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
const hash=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
const fmtDate=d=>d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const norm=s=>s.toLowerCase().replace(/[.,!?;:"]/g,'').replace(/\s+/g,' ').trim();
const ONLINE='https://claude.ai/artifact/NZTdyGrPuqTTXWJ9ST57cr',OFFLINE_APP=!window.claude;
const START=new Date(2026,11,21),EXAM=new Date(2027,3,11);
const L=window.LESSONS,LISTEN=window.LISTEN,EXAMS=window.EXAMS,TOPICS=window.TOPICS,PICS=window.PICTURES,AUDIO=window.AUDIO||{};

const IC={
today:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',
path:'<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14"/>',
speak:'<path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/>',
listen:'<path d="M4 16v-4a8 8 0 0 1 16 0v4M4 15h3v6H4zM17 15h3v6h-3z"/>',
exam:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8"/>',
me:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
flame:'<path fill="currentColor" stroke="none" d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z"/>',
star:'<path fill="currentColor" stroke="none" d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.1l1.5-7L2 9.3l7-.8z"/>',
play:'<path fill="currentColor" stroke="none" d="M8 5v14l11-7z"/>',
stop:'<rect fill="currentColor" stroke="none" x="6" y="6" width="12" height="12" rx="2"/>',
check:'<path d="M5 12l5 5 9-10"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
bolt:'<path fill="currentColor" stroke="none" d="M13 2L4 14h7l-1 8 9-12h-7z"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',
image:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-6-6-8 8"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
gift:'<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12M12 9c-2-5-7-4-5-1 1 1 5 1 5 1zM12 9c2-5 7-4 5-1-1 1-5 1-5 1z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',repeat:'<path d="M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5M18 3v4h-4M6 21v-4h4"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16"/>',slow:'<path d="M3 17h13a5 5 0 0 0 0-10H9a5 5 0 0 0-5 5M16 12h5"/>',
medal:'<circle cx="12" cy="15" r="6"/><path d="M8 3l4 6 4-6"/>'};
const ic=(n,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;

// ---------- state ----------
const KEY='sproochentest.v1';
const blank=()=>({v:1,xp:0,days:{},lessons:{},listen:{},mist:[],fixed:0,sims:[],cnt:{shadow:0,answers:0,pics:0,interviews:0,timed:0,correct:0},ach:{},freezes:0,frozen:[],freezeAt:0,weekDone:{},showEn:true,bestStreak:0,updated:0});
let S=(()=>{try{const j=JSON.parse(localStorage.getItem(KEY));if(j&&j.v)return Object.assign(blank(),j)}catch(e){}return blank()})();
let DB=null,saveT=0;
function save(){S.updated=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(saveT);saveT=setTimeout(remoteSave,1500)}
async function remoteSave(){if(!DB)return;try{await DB.doc('progress/main').set(JSON.parse(JSON.stringify(S)))}catch(e){}}
async function connectDb(){try{if(!window.claude?.use)return;const db=await window.claude.use('db');if(!db)return;const snap=await db.doc('progress/main').get();DB=db;
 if(snap.exists){const r=snap.data();if(r&&r.updated>S.updated){S=Object.assign(blank(),JSON.parse(JSON.stringify(r)));try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(!EX)render();updateTop()}}
 else if(S.updated)remoteSave();
 const st=$('#syncNote');if(st)st.textContent='Progress is saved to your Claude account.'}catch(e){}}
function day(k=dkey()){return S.days[k]||(S.days[k]={xp:0,acts:0,c:{},done:[]})}
function count(c,n=1){const d=day();d.c[c]=(d.c[c]||0)+n}
function act(c){const d=day();const first=!d.acts;d.acts++;if(c)count(c);if(first){const s=streak();if(s>S.bestStreak)S.bestStreak=s;if(s>0&&s%7===0&&S.freezeAt!==s){S.freezeAt=s;S.freezes=Math.min(2,S.freezes+1);setTimeout(()=>toast('Streak freeze earned'),1900)}}save()}
function markDone(k,id){const d=day(),t=k+':'+(id||'');if(!d.done.includes(t))d.done.push(t);save()}
function addXP(n){if(n<=0)return;S.xp+=n;day().xp+=n;toast('+'+n+' XP');checkChallenge();checkWeek();checkAch();save();updateTop()}
const has=k=>S.days[k]?.acts>0||S.frozen.includes(k);
const isWE=d=>d.getDay()===0||d.getDay()===6;
const prevWD=d=>{d=addDays(d,-1);while(isWE(d))d=addDays(d,-1);return d};
// Weekends are rest days: they never break a streak, and practice on them still counts.
function streak(){let d=new Date(),n=0;const lim=addDays(START,-14);if(!has(dkey(d)))d=addDays(d,-1);while(d>lim){if(has(dkey(d)))n++;else if(!isWE(d))break;d=addDays(d,-1)}return n}
function applyFreeze(){const yd=prevWD(new Date()),y=dkey(yd),b=dkey(prevWD(yd));if(!has(y)&&has(b)&&S.freezes>0){S.freezes--;S.frozen.push(y);save();setTimeout(()=>toast('Streak freeze saved your streak'),600)}}
function lvl(xp=S.xp){let n=1,need=100,acc=0;while(xp>=acc+need){acc+=need;n++;need=100+40*(n-1)}return{n,into:xp-acc,need}}
const RANKS=['Ufänker','Léierling','Entdecker','Schwätzer','Lauschterer','Kenner','Champion','Meeschter'];
const rank=n=>RANKS[Math.min(Math.floor((n-1)/3),7)];
let toastT;function toast(t){const o=document.querySelector('.toast');if(o)o.remove();const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.append(e);clearTimeout(toastT);toastT=setTimeout(()=>e.remove(),1900)}
function updateTop(){$('#sStreak').innerHTML=ic('flame',18)+' '+streak();$('#sXp').innerHTML=ic('star',18)+' '+S.xp}

// ---------- programme ----------
const PHASES=[
{n:1,t:'Beginner foundations',from:'2026-12-21',to:'2027-01-10',goal:'Greetings, introducing yourself, numbers, family and question words. Short slow listening every day.'},
{n:2,t:'Everyday vocabulary and sentence building',from:'2027-01-11',to:'2027-01-31',goal:'Work, daily routine, housing, hobbies and the past tense. Build your own sentences.'},
{n:3,t:'Speaking development',from:'2027-02-01',to:'2027-02-21',goal:'Picture description, opinions with "well", and keeping a conversation going.'},
{n:4,t:'Listening comprehension development',from:'2027-02-22',to:'2027-03-14',goal:'Radio, announcements, phone calls and conversations at normal speed. Timed challenges start.'},
{n:5,t:'Intermediate practice',from:'2027-03-15',to:'2027-03-28',goal:'Full interview topics, B1-speed listening and fixing your weak spots.'},
{n:6,t:'Examination simulations',from:'2027-03-29',to:'2027-04-04',goal:'Full speaking and listening simulations under exam conditions.'},
{n:7,t:'Final revision and exam readiness',from:'2027-04-05',to:'2027-04-11',goal:'Light review, confidence building and rest. Exam on Sunday 11 April... check your convocation for the exact time.'}];
PHASES[6].goal='Light review, confidence building and rest before the exam on 11 April.';
const phaseOf=d=>{const k=dkey(d);return PHASES.find(p=>k>=p.from&&k<=p.to)||(k<PHASES[0].from?PHASES[0]:PHASES[6])};
const wdays=(a,b)=>{const r=[];for(let d=parse(a);dkey(d)<=b;d=addDays(d,1))if(!isWE(d))r.push(dkey(d));return r};
const wdIndex=d=>wdays(dkey(START),dkey(d)).length-1;
const SCHED={};PHASES.slice(0,4).forEach(p=>{const ls=L.filter(l=>l.ph===p.n),wd=wdays(p.from,p.to);ls.forEach((l,j)=>SCHED[l.id]=wd[Math.floor(j*wd.length/ls.length)])});
const best=id=>S.lessons[id]?.best||0;
const nextLesson=()=>L.find(l=>best(l.id)<70)||null;
const unlocked=l=>{const i=L.indexOf(l),n=nextLesson();return !n||i<=L.indexOf(n)};
const LV=n=>LISTEN.filter(t=>t.lv===n);
function planFor(k){
 if(isWE(parse(k)))return[];
 const d=parse(k),ph=phaseOf(d).n,i=Math.max(0,wdIndex(d)),nl=nextLesson(),T=[],rot=a=>a[i%a.length];
 const lesson=()=>{if(nl)T.push({k:'lesson',id:nl.id,t:(S.lessons[nl.id]?.tries?'Practise again: ':'Lesson: ')+nl.t,s:S.lessons[nl.id]?.tries?'Below 70% last time, so let\'s strengthen it':'New words and sentences',ic:'book',c:'var(--sky)'});else T.push({k:'interview',id:rot(TOPICS).id,t:'Interview: '+rot(TOPICS).en,s:'Answer examiner questions',ic:'chat',c:'var(--red)'})};
 const listen=t=>T.push({k:'listen',id:t.id,t:'Listen: '+t.t,s:['','Slow and short','Normal speed','B1 exam speed'][t.lv],ic:'listen',c:'#2d8a5a'});
 const shadow=()=>T.push({k:'shadow',t:'Shadowing: say 8 phrases aloud',s:'Pronunciation and fluency',ic:'speak',c:'#8e44ad'});
 const pic=()=>{const p=rot(PICS);T.push({k:'picture',id:p.id,t:'Describe: '+p.t,s:'Picture description, exam part 2',ic:'image',c:'#f08a24'})};
 const topic=()=>{const t=TOPICS[(i*7)%TOPICS.length];T.push({k:'interview',id:t.id,t:'Interview: '+t.en,s:'Exam part 1 practice',ic:'chat',c:'var(--red)'})};
 const timed=()=>T.push({k:'timed',t:'Timed listening challenge',s:'Two plays, 25 seconds per question',ic:'clock',c:'#2d8a5a'});
 const review=()=>T.push({k:'review',t:'Fix your mistakes',s:S.mist.length+' items to review',ic:'repeat',c:'var(--gold)'});
 const sim=t=>T.push({k:t==='listen'?'simL':'simS',t:(t==='listen'?'Listening':'Speaking')+' exam simulation',s:'Full exam conditions',ic:'exam',c:'#10222e'});
 if(ph===1){lesson();listen(rot(LV(1)));shadow()}
 else if(ph===2){lesson();listen(rot(i%3?LV(1):LV(2)));i%2?topic():shadow()}
 else if(ph===3){lesson();pic();listen(rot(LV(2)))}
 else if(ph===4){lesson();listen(rot(i%2?LV(2):LV(3)));i%2?timed():topic()}
 else if(ph===5){topic();pic();listen(rot(LV(3)));if(i%4===0)sim(i%8?'speak':'listen')}
 else if(ph===6){sim(i%2?'listen':'speak');i%2?pic():topic()}
 else{shadow();i%2?topic():listen(rot(LV(3)));if(dkey(d)<'2027-04-10'&&i%2===0)sim('listen')}
 if(S.mist.length>=5&&!T.some(t=>t.k==='review'))review();
 return T.slice(0,4)}
const CHAL=[{t:'Earn 80 XP today',g:80,c:'xp'},{t:'Get 15 answers right',g:15,c:'correct'},{t:'Finish 2 listening texts',g:2,c:'listen'},{t:'Shadow 12 phrases aloud',g:12,c:'shadow'},{t:'Answer 3 examiner questions',g:3,c:'answers'},{t:'Win a timed listening challenge',g:1,c:'timed'},{t:'Describe a picture',g:1,c:'pics'}];
const chal=(k=dkey())=>CHAL[hash(k)%CHAL.length];
const chalVal=(k=dkey())=>{const c=chal(k),d=S.days[k];return d?(c.c==='xp'?d.xp:d.c[c.c]||0):0};
function checkChallenge(){const d=day(),c=chal();if(!d.chal&&chalVal()>=c.g){d.chal=1;setTimeout(()=>{toast('Daily challenge complete! +30 XP');S.xp+=30;d.xp+=30;save();updateTop()},2000)}}
const weekStart=(d=new Date())=>addDays(d,-((d.getDay()+6)%7));
const weekXP=ws=>{let x=0,a=0;for(let i=0;i<7;i++){const dd=S.days[dkey(addDays(ws,i))];if(dd){x+=dd.xp;if(dd.acts)a++}}return{x,a}};
const weekGoal=()=>[400,450,500,550,600,600,350][phaseOf(new Date()).n-1];
function checkWeek(){const ws=dkey(weekStart()),w=weekXP(weekStart());if(!S.weekDone[ws]&&w.x>=weekGoal()&&w.a>=5){S.weekDone[ws]=1;setTimeout(()=>{toast('Weekly target reached! +100 XP');S.xp+=100;day().xp+=100;save();updateTop()},2600)}}

// ---------- achievements ----------
const lastSims=t=>S.sims.filter(s=>s.type===t).slice(-2);
const simAvg=t=>{const a=lastSims(t);return a.length?Math.round(a.reduce((x,s)=>x+s.score,0)/a.length):null};
const ACH=[
['first','First steps','Finish your first lesson',()=>Object.keys(S.lessons).length>0],
['five','Getting going','Master 5 lessons',()=>L.filter(l=>best(l.id)>=70).length>=5],
['all','Course complete','Master all 24 lessons',()=>L.every(l=>best(l.id)>=70)],
['s3','On fire','3-day streak',()=>S.bestStreak>=3],['s7','One week strong','7-day streak',()=>S.bestStreak>=7],['s30','Unstoppable','30-day streak',()=>S.bestStreak>=30],
['ear','Good ears','Finish 5 listening texts',()=>Object.keys(S.listen).length>=5],['ear2','Sharp ears','Score 100% on a B1 text',()=>LV(3).some(t=>(S.listen[t.id]?.best||0)>=100)],
['pic','Picture perfect','Describe 5 pictures',()=>S.cnt.pics>=5],['talk','Chatterbox','Answer 30 examiner questions',()=>S.cnt.answers>=30],
['echo','Echo','Shadow 100 phrases',()=>S.cnt.shadow>=100],['fast','Quick thinker','Win a timed challenge',()=>S.cnt.timed>=1],
['fix','Mistake fixer','Fix 20 mistakes',()=>S.fixed>=20],['sim','Dress rehearsal','Complete an exam simulation',()=>S.sims.length>0],
['passL','Listening ready','Score 70%+ in a listening simulation',()=>S.sims.some(s=>s.type==='listen'&&s.score>=70)],['passS','Speaking ready','Score 70%+ in a speaking simulation',()=>S.sims.some(s=>s.type==='speak'&&s.ai&&s.score>=70)],
['lv5','Level 5','Reach level 5',()=>lvl().n>=5],['lv10','Level 10','Reach level 10',()=>lvl().n>=10]];
function checkAch(){for(const[id,t,,f]of ACH)if(!S.ach[id]&&f()){S.ach[id]=dkey();setTimeout(()=>toast('Achievement: '+t),1000)}}

// ---------- audio ----------
const AUD=new Audio();let tok=0;const PK={},URLS={};
function loadPack(i){return PK[i]||(PK[i]=fetch('snd/p'+i+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>{delete PK[i];throw e}))}
for(let i=0;i<(window.PACKS||0);i++)loadPack(i).then(b=>PK['b'+i]=b).catch(()=>{});
async function urlFor(v,l,t){const k=v+l+'|'+t,e=AUDIO[k];if(!e)return null;if(URLS[k])return URLS[k];const b=PK['b'+e[0]]||await loadPack(e[0]);return URLS[k]=URL.createObjectURL(new Blob([b.slice(e[1],e[1]+e[2])],{type:'audio/mpeg'}))}
addEventListener('pointerdown',function un(){removeEventListener('pointerdown',un,true);try{AUD.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQAAAAA=';const q=AUD.play();q&&q.catch(()=>{})}catch(e){}},true);
async function playOne(v,l,t,rate=1){const my=tok;let s;try{s=await urlFor(v,l,t)}catch(e){toast('Audio could not load. Check your connection.');return false}if(!s||my!==tok)return false;
 return new Promise(res=>{AUD.pause();AUD.src=s;AUD.preservesPitch=true;AUD.playbackRate=rate;AUD.onended=()=>res(true);AUD.onerror=()=>res(false);const p=AUD.play();p&&p.catch(()=>res(false))})}
async function playSeq(lines,lv,rate,onLine){const my=++tok;for(let i=0;i<lines.length;i++){onLine&&onLine(i);await playOne(lines[i][0],lv,lines[i][1],rate);if(my!==tok)return false;await sleep(380);if(my!==tok)return false}onLine&&onLine(-1);return true}
function stopAudio(){tok++;AUD.pause()}
const sayP=(t,r=1)=>{stopAudio();return playOne('F',2,t,r)};
const sayQ=(t,r=1)=>{stopAudio();return playOne('N',2,t,r)};
const playBtn=(id,sm)=>`<button class="play${sm?' sm':''}" id="${id}" aria-label="Play audio">${ic('play',sm?24:44)}</button>`;

// ---------- recording (works where the browser allows the microphone) ----------
let REC=null;
async function toggleRec(btn,out){
 if(REC&&REC.state==='recording'){REC.stop();return}
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const ch=[];REC=new MediaRecorder(st);REC.ondataavailable=e=>ch.push(e.data);
  REC.onstop=()=>{st.getTracks().forEach(t=>t.stop());const b=new Blob(ch,{type:REC.mimeType||'audio/mp4'});out.innerHTML='';const a=document.createElement('audio');a.controls=true;a.src=URL.createObjectURL(b);out.append(a);btn.textContent='Record again';btn.classList.remove('red')};
  REC.start();btn.textContent='Stop recording';btn.classList.add('red')}
 catch(e){out.innerHTML='<p class="small mute">The Claude viewer does not allow microphone recording. Say it aloud anyway, two or three times. Tip: record yourself in Voice Memos and compare with the model.</p>'}}
function stopRec(){try{if(REC&&REC.state==='recording')REC.stop()}catch(e){}}

// ---------- AI coach ----------
let SAMPLE;const aiP=(async()=>{try{SAMPLE=window.claude?.use?await window.claude.use('sample'):null}catch(e){SAMPLE=null}return SAMPLE})();
async function aiJSON(prompt){const s=await aiP;if(!s)throw{code:'none'};return s.json(prompt,{modelTier:'default'})}
const AI_RULES='You are a warm but honest tutor and examiner for the Luxembourgish nationality language test (Sproochentest). Speaking is assessed at CEFR A2. The learner is a beginner and reads English well. Write Luxembourgish in correct modern spelling (LOD), including the n-rule (Eifeler Regel). Keep English explanations very simple. You only see typed text, so never comment on pronunciation.';
async function aiFeedback(q,answer){return aiJSON(`${AI_RULES}
Examiner question (Luxembourgish): "${q}"
Learner's typed answer: "${answer}"
Return JSON only, with these keys:
"ok": true if the answer is understandable Luxembourgish and answers the question, else false,
"corrected": the learner's own answer corrected (keep their ideas; A2 level),
"tips": array of at most 3 short tips in simple English, each with a Luxembourgish example,
"better": a slightly richer model answer of 2 or 3 short A2 sentences using the learner's information,
"better_en": English translation of "better",
"scores": {"vocabulary":0-4,"grammar":0-4,"coherence":0-4,"understood":0-4},
"followup": one natural follow-up question an examiner would ask next, in simple Luxembourgish,
"followup_en": its English translation.
If the answer is not in Luxembourgish, set ok false and show in "corrected" how to say it in Luxembourgish.`)}
function aiBox(fb){const sc=fb.scores||{};return `<div class="feed"><b>${fb.ok?'Understood ✓':'Not quite yet'}</b>
 <p class="small mute" style="margin:6px 0 2px">Corrected version</p><p class="lb" style="font-size:19px;margin:0">${esc(fb.corrected)}</p>
 ${(fb.tips||[]).length?'<ul class="small">'+fb.tips.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':''}
 <p class="small mute" style="margin:6px 0 2px">Try saying it like this</p><p style="margin:0"><b>${esc(fb.better)}</b><br><span class="en small">${esc(fb.better_en)}</span></p>
 <p class="small" style="margin-top:8px">${['vocabulary','grammar','coherence','understood'].map(k=>k+' '+(sc[k]??'-')+'/4').join(' · ')}</p></div>`}

// ---------- mistakes ----------
function miss(id){const m=S.mist.find(x=>x.id===id);if(m){m.n++;m.at=dkey()}else S.mist.push({id,n:1,at:dkey()});if(S.mist.length>150)S.mist.shift();save()}
function unmiss(id){const i=S.mist.findIndex(x=>x.id===id);if(i>=0){S.mist.splice(i,1);S.fixed++;save()}}
const allP=L.flatMap(l=>l.p.map((p,i)=>({lb:p[0],en:p[1],id:'p:'+l.id+':'+i,L:l.id})));
const findP=id=>allP.find(p=>p.id===id);

// ---------- exercise runner ----------
let EX=null,TIMER=0;
function runSteps(title,steps,onEnd){EX={title,steps,i:0,right:0,graded:0,onEnd,data:{}};$('#ex').classList.add('on');document.body.style.overflow='hidden';next()}
function next(){const E=EX;if(!E)return;clearInterval(TIMER);stopAudio();if(E.i>=E.steps.length){const body=$('#exbody'),foot=$('#exfoot');foot.className='';body.innerHTML='';foot.innerHTML='';$('#exBar').style.width='100%';E.onEnd(E,body,foot);return}
 $('#exBar').style.width=(E.i/E.steps.length*100)+'%';$('#exInfo').textContent=(E.i+1)+' / '+E.steps.length;const body=$('#exbody'),foot=$('#exfoot');foot.className='';body.innerHTML='';foot.innerHTML='';body.scrollTop=0;
 E.steps[E.i](body,foot,res=>{if(res===true||res===false){E.graded++;if(res){E.right++;S.cnt.correct++;count('correct');checkChallenge()}}E.i++;next()})}
function closeEx(){stopAudio();stopRec();clearInterval(TIMER);$('#ex').classList.remove('on');document.body.style.overflow='';EX=null;render();updateTop()}
$('#exClose').onclick=closeEx;
function footBtn(foot,label,fn,cls='',ok){foot.className=ok===true?'good':ok===false?'bad':'';const b=document.createElement('button');b.className='btn wide '+cls;b.textContent=label;b.onclick=fn;foot.append(b);return b}
function feedback(foot,ok,html,go){foot.innerHTML=`<div style="margin-bottom:10px">${html}</div>`;footBtn(foot,'Continue',go,ok===false?'red':'ok',ok).focus()}
function endScreen(body,foot,{title,score,xp,lines=[],again}){
 body.innerHTML=`<div style="text-align:center;padding-top:20px">${mascot(120,score==null||score>=70?'happy':'think')}<h1>${esc(title)}</h1>${score!=null?`<div style="font:800 56px 'Baloo 2';color:${score>=70?'var(--ok)':'var(--red)'}">${score}%</div>`:''}<p class="pill" style="font-size:16px">+${xp} XP</p>${lines.map(l=>`<p>${l}</p>`).join('')}</div>`;
 if(again){const b=footBtn(foot,'Try again',again,'ghost');b.style.marginBottom='10px'}footBtn(foot,'Continue',closeEx,'ok')}
function timerIn(el,sec,onEnd){clearInterval(TIMER);let t=sec;const draw=()=>el.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');draw();TIMER=setInterval(()=>{t--;draw();if(t<=0){clearInterval(TIMER);onEnd&&onEnd()}},1000)}

// ---------- step factories ----------
const enLine=en=>`<p class="en">${esc(en)}</p>`;
function stepIntro(lesson){return(body,foot,done)=>{
 body.innerHTML=`${mascot(80)}<h2>${esc(lesson.t)}</h2>${lesson.ex.map(x=>`<p>${esc(x)}</p>`).join('')}
 ${lesson.pat?'<div class="card"><b>Sentence patterns</b>'+lesson.pat.map(p=>`<p style="margin:6px 0"><span class="lb" style="font-size:19px">${esc(p[0])}</span><br><span class="en small">${esc(p[1])}</span></p>`).join('')+'</div>':''}
 <details class="card"><summary>Ask your coach for more explanation</summary><p class="small mute">Ask anything about this lesson, for example "Explain the n-rule again" or "Give me 3 more examples".</p><textarea id="cq" placeholder="Your question in English"></textarea><button class="btn" id="cgo" style="margin-top:8px">Ask</button><div id="cout" class="feed small" style="white-space:pre-wrap;display:none"></div></details>`;
 coachWire(lesson);footBtn(foot,"Let's start",()=>done(null))}}
function coachWire(lesson){const go=$('#cgo');if(!go)return;go.onclick=async()=>{const q=$('#cq').value.trim()||'Explain this lesson again more simply and give 3 more examples.';const out=$('#cout');out.style.display='block';out.textContent='Thinking…';
 const s=await aiP;if(!s){out.innerHTML='The AI coach works in the online version of the trainer. <a href="'+ONLINE+'" target="_blank" rel="noopener">Open it on claude.ai</a>';return}
 try{await s(`${AI_RULES}\nThe learner is on the lesson "${lesson?lesson.t:'general'}". ${lesson?'Lesson phrases: '+lesson.p.map(p=>p[0]+' = '+p[1]).join('; '):''}\nTheir question: ${q}\nAnswer in plain text (no Markdown symbols), short, simple English, with Luxembourgish examples and English translations. Max 150 words.`,{modelTier:'default',onText:({text})=>{out.textContent=text}})}catch(e){out.textContent=e.code==='rate_limited'?'The coach is busy. Try again in a minute.':'The coach could not answer right now.'}}}
function stepLearn(p){return(body,foot,done)=>{
 body.innerHTML=`<span class="pill">New phrase</span><div style="text-align:center;margin-top:20px">${playBtn('pl')}<p class="lb">${esc(p.lb)}</p>${enLine(p.en)}<button class="btn ghost" id="slow">${ic('slow',20)} Slower</button></div>`;
 $('#pl').onclick=()=>sayP(p.lb);$('#slow').onclick=()=>sayP(p.lb,.7);sayP(p.lb);footBtn(foot,'Continue',()=>done(null))}}
function stepHear(p,pool){return(body,foot,done)=>{
 const opts=shuffle([p,...pick(pool.filter(x=>x.en!==p.en&&x.lb!==p.lb),3)]);
 body.innerHTML=`<span class="pill">Listen and choose</span><h3 style="margin-top:12px">What does this mean?</h3><div style="text-align:center">${playBtn('pl')}<button class="btn ghost" id="slow">${ic('slow',20)} Slower</button></div><div id="op">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o.en)}</button>`).join('')}</div>`;
 $('#pl').onclick=()=>sayP(p.lb);$('#slow').onclick=()=>sayP(p.lb,.7);sayP(p.lb);
 body.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const o=opts[b.dataset.i],ok=o===p;body.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(opts[x.dataset.i]===p)x.classList.add('right')});if(!ok){b.classList.add('wrong');miss(p.id)}else if(EX.data.review)unmiss(p.id);
  feedback(foot,ok,`<b>${ok?'Richteg! Correct!':'Not quite.'}</b><br><span class="lb" style="font-size:19px">${esc(p.lb)}</span><br><span class="small">${esc(p.en)}</span>`,()=>done(ok))})}}
function stepBuild(p,pool){return(body,foot,done)=>{
 const words=p.lb.split(' '),extra=pick([...new Set(pool.flatMap(x=>x.lb.split(' ')))].filter(w=>!words.map(norm).includes(norm(w))),2),tiles=shuffle([...words,...extra]);const chosen=[];
 body.innerHTML=`<span class="pill">Build the sentence</span><h3 style="margin-top:12px">Say in Luxembourgish:</h3><p style="font-size:19px;font-weight:800">${esc(p.en)}</p><div class="tiles" id="ans"></div><div class="tiles" style="border:0" id="bank">${tiles.map((w,i)=>`<button class="tile" data-i="${i}">${esc(w)}</button>`).join('')}</div>`;
 const ans=$('#ans'),chk=footBtn(foot,'Check',()=>{const ok=norm(chosen.map(i=>tiles[i]).join(' '))===norm(p.lb);if(!ok)miss(p.id);else if(EX.data.review)unmiss(p.id);sayP(p.lb);feedback(foot,ok,`<b>${ok?'Super!':'Correct answer:'}</b><br><span class="lb" style="font-size:19px">${esc(p.lb)}</span>`,()=>done(ok))});chk.disabled=true;
 const draw=()=>{ans.innerHTML=chosen.map((i,j)=>`<button class="tile" data-j="${j}">${esc(tiles[i])}</button>`).join('');body.querySelectorAll('#bank .tile').forEach(b=>b.classList.toggle('used',chosen.includes(+b.dataset.i)));ans.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{chosen.splice(+b.dataset.j,1);draw()});chk.disabled=!chosen.length};
 body.querySelectorAll('#bank .tile').forEach(b=>b.onclick=()=>{if(!chosen.includes(+b.dataset.i)){chosen.push(+b.dataset.i);draw()}});draw()}}
function stepShadow(p){return(body,foot,done)=>{
 body.innerHTML=`<span class="pill">Say it aloud</span><div style="text-align:center;margin-top:14px">${playBtn('pl')}<p class="lb">${esc(p.lb)}</p>${enLine(p.en)}<p class="small mute">Listen, then repeat out loud 2 or 3 times. Copy the melody, not only the words.</p><button class="btn ghost" id="slow">${ic('slow',20)} Slower</button> <button class="btn ghost" id="rec">${ic('speak',20)} Record</button><div id="recout" style="margin-top:10px"></div></div>`;
 $('#pl').onclick=()=>sayP(p.lb);$('#slow').onclick=()=>sayP(p.lb,.7);$('#rec').onclick=e=>toggleRec(e.currentTarget,$('#recout'));sayP(p.lb);
 foot.innerHTML='<p class="small" style="margin:0 0 8px;text-align:center">How did it go?</p><div class="grid2" id="rate"></div>';const r=$('#rate');
 [['Need more practice','ghost',false],['I said it well','ok',true]].forEach(([t,c,v])=>{const b=document.createElement('button');b.className='btn '+c;b.textContent=t;b.onclick=()=>{stopRec();S.cnt.shadow++;count('shadow');checkChallenge();if(!v)miss(p.id);done(null)};r.append(b)})}}
function stepAnswer(q,opt={}){return(body,foot,done)=>{
 const showEn=S.showEn||opt.en;
 body.innerHTML=`<span class="pill red">${opt.label||'Examiner question'}</span><div class="row" style="margin-top:14px">${opt.noAudio?'':playBtn('pl',1)}<div style="flex:1"><p class="lb" style="margin:0">${esc(q[0])}</p><p class="en small" id="qen" style="margin:0;${showEn?'':'display:none'}">${esc(q[1])}</p></div></div>
 ${opt.timer?`<p>Time left: <span class="timer" id="tm"></span></p>`:''}
 ${showEn?'':'<button class="btn ghost" id="shEn" style="margin-top:8px">Show English</button>'}
 <p class="small mute" style="margin-top:14px">Answer out loud first. Then type what you said (optional) so the coach can check it.</p>
 ${opt.kit?'<details class="card"><summary>Sentence kit for this topic</summary>'+opt.kit.map(k=>`<p style="margin:4px 0"><b>${esc(k[0])}</b><br><span class="small en">${esc(k[1])}</span></p>`).join('')+'</details>':''}
 ${opt.model?`<details class="card"><summary>See a model answer</summary><p><b>${esc(opt.model[0])}</b><br><span class="small en">${esc(opt.model[1])}</span></p></details>`:''}
 <textarea id="ta" placeholder="Type your answer in Luxembourgish (optional)" autocapitalize="sentences"></textarea><div id="fb"></div>`;
 if(!opt.noAudio){$('#pl').onclick=()=>sayQ(q[0]);sayQ(q[0])}
 const sh=$('#shEn');if(sh)sh.onclick=()=>{$('#qen').style.display='';sh.remove()};
 if(opt.timer)timerIn($('#tm'),opt.timer,()=>toast('Time is up'));
 const finish=()=>{S.cnt.answers++;count('answers');checkChallenge();const t=$('#ta').value.trim();if(opt.collect)opt.collect(q,t);done(null)};
 if(opt.exam){footBtn(foot,'Next question',finish,'ok');return}
 const box=document.createElement('div');box.className='grid2';foot.append(box);
 const chk=document.createElement('button');chk.className='btn';chk.textContent='Check with coach';box.append(chk);
 const nx=document.createElement('button');nx.className='btn ok';nx.textContent='Next';box.append(nx);nx.onclick=finish;
 chk.onclick=async()=>{const t=$('#ta').value.trim();if(!t){toast('Type what you said first');return}chk.disabled=true;$('#fb').innerHTML='<p class="feed small">The coach is reading your answer…</p>';
  try{const fb=await aiFeedback(q[0],t);$('#fb').innerHTML=aiBox(fb);if(fb.followup&&opt.followups&&EX.data.fu<2){EX.data.fu=(EX.data.fu||0)+1;EX.steps.splice(EX.i+1,0,stepAnswer([fb.followup,fb.followup_en],{...opt,noAudio:true,label:'Follow-up question (text only)',model:null}));$('#exInfo').textContent=(EX.i+1)+' / '+EX.steps.length}
   if(opt.collect)opt.collect(q,t,fb)}
  catch(e){$('#fb').innerHTML=`<p class="feed small">${e.code==='none'?'The AI coach works in the online version on claude.ai. For now, compare your answer with the sentence kit and the model answer.':e.code==='rate_limited'?'The coach is busy. Try again in a minute.':'The coach could not check this one. Compare with the sentence kit.'}</p>`}chk.disabled=false}}}

// ---------- activities ----------
function startLesson(lesson){
 const ps=lesson.p.map((x,i)=>({lb:x[0],en:x[1],id:'p:'+lesson.id+':'+i})),pool=[...ps,...allP];
 const short=ps.filter(p=>p.lb.split(' ').length<=8&&!p.lb.includes(','));
 const steps=[stepIntro(lesson),...ps.map(stepLearn)];
 const hear=pick(ps,Math.min(5,ps.length)).map(p=>stepHear(p,pool)),build=pick(short,Math.min(3,short.length)).map(p=>stepBuild(p,pool)),sh=pick(ps,2).map(stepShadow);
 steps.push(...shuffle([...hear,...build]),...sh,...(lesson.q||[]).slice(0,2).map(q=>stepAnswer([q[0],q[1]],{model:[q[2],q[3]],en:true})));
 runSteps(lesson.t,steps,(E,body,foot)=>{const sc=E.graded?Math.round(E.right/E.graded*100):100,r=S.lessons[lesson.id]||{best:0,tries:0};r.tries++;r.last=sc;r.best=Math.max(r.best,sc);S.lessons[lesson.id]=r;act('lesson');markDone('lesson',lesson.id);
  const xp=30+E.right*5+(sc===100?20:0);addXP(xp);const nl=nextLesson();
  endScreen(body,foot,{title:sc>=70?'Lesson complete!':'Good effort!',score:sc,xp,lines:[sc>=70?(nl?'Next up: <b>'+esc(nl.t)+'</b>':'You have mastered every lesson!'):'You need 70% to unlock the next lesson. Repeating it now, or tomorrow, makes it stick.'],again:()=>{closeEx();startLesson(lesson)}})})}
function startShadow(){const pool=L.filter(unlocked).flatMap(l=>l.p.map((p,i)=>({lb:p[0],en:p[1],id:'p:'+l.id+':'+i})));
 runSteps('Shadowing',pick(pool,8).map(stepShadow),(E,body,foot)=>{act();markDone('shadow');addXP(25);endScreen(body,foot,{title:'Nicely said!',xp:25,lines:['Shadowing trains pronunciation and fluency, which the examiner scores.']})})}
function startReview(){const items=S.mist.slice(-10).reverse();if(!items.length){toast('No mistakes to review. Well done!');return}
 const steps=items.map(m=>{if(m.id.startsWith('p:')){const p=findP(m.id);return p?(Math.random()<.5&&p.lb.split(' ').length<=8?stepBuild(p,allP):stepHear(p,allP)):null}
  const[,tid,qi]=m.id.split(':');const T=[...LISTEN,...EXAMS.flatMap(e=>e.texts)].find(t=>t.id===tid);return T?stepListenQ(T,+qi,{review:true}):null}).filter(Boolean);
 runSteps('Review',steps,(E,body,foot)=>{act();markDone('review');const xp=20+E.right*5;addXP(xp);endScreen(body,foot,{title:'Review done',score:E.graded?Math.round(E.right/E.graded*100):null,xp,lines:['Correct answers leave your review list. '+S.mist.length+' items left.']})});EX.data.review=true}
// Listening
const KIND={radio:'Radio / announcement',conv:'Everyday conversation',talk:'Discussion / presentation'};
function lineFor(T,qi){const w=T.qs[qi].why.match(/"([^"]+)"/);if(!w)return null;const f=norm(w[1]).slice(0,30);return T.lines.find(l=>norm(l[1]).includes(f))||null}
function stepListenIntro(T,mode){return(body,foot,done)=>{let plays=0,rate=1;const max=mode==='timed'?2:99;
 body.innerHTML=`<span class="pill">${KIND[T.kind]}</span> <span class="pill">${['','Slow','Normal','B1 speed'][T.lv]}</span><h2 style="margin-top:12px">${esc(T.t)}</h2><p class="mute">${mode==='timed'?'You can play it twice. Then answer each question in 25 seconds.':'Listen as many times as you like. Try to understand the main idea first, then the details.'}</p>
 <div style="text-align:center">${playBtn('pl')}<p class="small" id="pc">${mode==='timed'?'2 plays left':''}</p></div>
 ${mode==='timed'?'':'<div class="seg" id="sp"><button data-r="0.8">Slower</button><button data-r="1" class="on">Normal</button></div>'}
 <p class="small mute">The questions come next. ${T.qs.length} questions.</p>`;
 EX.data.plays=0;
 const pl=$('#pl');pl.onclick=async()=>{if(pl.classList.contains('on')){stopAudio();pl.classList.remove('on');pl.innerHTML=ic('play',44);return}if(plays>=max)return;plays++;EX.data.plays=plays;$('#pc').textContent=mode==='timed'?(max-plays)+' plays left':'';pl.classList.add('on');pl.innerHTML=ic('stop',44);await playSeq(T.lines,T.lv,rate);pl.classList.remove('on');pl.innerHTML=ic('play',44)};
 body.querySelectorAll('#sp button').forEach(b=>b.onclick=()=>{rate=+b.dataset.r;body.querySelectorAll('#sp button').forEach(x=>x.classList.toggle('on',x===b))});
 footBtn(foot,'Go to the questions',()=>done(null))}}
function stepListenQ(T,qi,opt={}){return(body,foot,done)=>{const Q=T.qs[qi],en=S.showEn||T.lv===1||opt.review;
 body.innerHTML=`<div class="row"><span class="pill">${opt.review?'Review':'Question '+(qi+1)+' of '+T.qs.length}</span>${opt.timed?'<span class="timer" id="tm" style="margin-left:auto"></span>':''}</div>
 ${opt.review?`<p class="small mute" style="margin:8px 0 0">${esc(T.t)}</p>`:''}
 <div class="row" style="margin-top:10px">${opt.timed&&EX.data.plays>=2?'':playBtn('rp',1)}<p class="lb" style="flex:1;margin:0;font-size:21px">${esc(Q.q[0])}</p></div><p class="en small" id="qen" style="${en?'':'display:none'}">${esc(Q.q[1])}</p>
 ${en?'':'<button class="btn ghost" id="shEn">Show English</button>'}
 ${Q.o.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o[0])}<small class="oen" style="${en?'':'display:none'}">${esc(o[1])}</small></button>`).join('')}`;
 const rp=$('#rp');if(rp)rp.onclick=async()=>{if(opt.timed){EX.data.plays=(EX.data.plays||0)+1;if(EX.data.plays>=2)rp.remove()}const ln=opt.review?lineFor(T,qi):null;if(ln){stopAudio();playOne(ln[0],T.lv,ln[1])}else{stopAudio();playSeq(T.lines,T.lv,1)}};
 if(opt.review&&rp)rp.click();
 const sh=$('#shEn');if(sh)sh.onclick=()=>{$('#qen').style.display='';body.querySelectorAll('.oen').forEach(x=>x.style.display='');sh.remove()};
 let answered=false;const answer=i=>{if(answered)return;answered=true;clearInterval(TIMER);const ok=i===Q.a,mid='q:'+T.id+':'+qi;if(!ok)miss(mid);else if(opt.review)unmiss(mid);
  body.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.i===Q.a)x.classList.add('right');if(+x.dataset.i===i&&!ok)x.classList.add('wrong')});
  const ln=lineFor(T,qi);feedback(foot,ok,`<b>${ok?'Richteg!':i<0?'Time is up.':'Not this time.'}</b> <span class="small">${esc(Q.why)}</span>${ln?' <button class="btn ghost" id="hl" style="min-height:40px;padding:4px 12px;margin-top:6px">'+ic('play',16)+' Hear that line</button>':''}`,()=>done(ok));
  const hl=$('#hl');if(hl)hl.onclick=()=>{stopAudio();playOne(ln[0],T.lv,ln[1])}};
 body.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(+b.dataset.i));
 if(opt.timed)timerIn($('#tm'),25,()=>answer(-1))}}
function stepTranscript(T){return(body,foot,done)=>{
 body.innerHTML=`<span class="pill">Transcript</span><h3 style="margin-top:10px">${esc(T.t)}</h3><p class="small mute">Tap a line to hear it again. Shadow the lines you found hard.</p>${T.lines.map((l,i)=>`<button class="line opt" data-i="${i}" style="margin:6px 0"><b>${esc(l[1])}</b><small>${esc(l[2])}</small></button>`).join('')}`;
 body.querySelectorAll('.line').forEach(b=>b.onclick=()=>{const l=T.lines[b.dataset.i];stopAudio();playOne(l[0],T.lv,l[1])});footBtn(foot,'Finish',()=>done(null),'ok')}}
function startListen(T,mode='practice'){
 const steps=[stepListenIntro(T,mode),...T.qs.map((_,i)=>stepListenQ(T,i,{timed:mode==='timed'})),stepTranscript(T)];
 runSteps(T.t,steps,(E,body,foot)=>{const sc=Math.round(E.right/E.graded*100),r=S.listen[T.id]||{best:0,tries:0};r.tries++;r.best=Math.max(r.best,sc);S.listen[T.id]=r;act('listen');markDone('listen',T.id);
  let xp=25+E.right*5;const won=mode==='timed'&&sc>=75;if(mode==='timed'){markDone('timed');if(won){S.cnt.timed++;count('timed');xp+=20}}addXP(xp);
  endScreen(body,foot,{title:mode==='timed'?(won?'Challenge won!':'Challenge over'):'Listening complete',score:sc,xp,lines:[mode==='timed'&&!won?'You need 75% to win. Try another one.':sc<70?'Listen again with the transcript, then retry tomorrow.':'Great listening!'],again:()=>{closeEx();startListen(T,mode)}})})}
function startTimed(){const ph=phaseOf(new Date()).n,lv=ph<=2?1:ph<=4?2:3,pool=LV(lv).concat(lv>1?LV(lv-1):[]);const T=pool.sort((a,b)=>(S.listen[a.id]?.tries||0)-(S.listen[b.id]?.tries||0))[0];startListen(T,'timed')}
// Interview & pictures
function startInterview(topic,exam){const qs=pick(topic.qs,4);EX=null;
 runSteps('Interview: '+topic.en,[(body,foot,done)=>{body.innerHTML=`${mascot(80)}<h2>Interview: ${esc(topic.t)}</h2><p class="mute">${esc(topic.en)}. The examiner asks 4 questions, and the coach may add follow-up questions. Answer each one out loud in 2 or 3 sentences.</p><div class="card"><b>Build your answers with these frames</b>${topic.kit.map(k=>`<p style="margin:6px 0"><b>${esc(k[0])}</b><br><span class="small en">${esc(k[1])}</span></p>`).join('')}</div><p class="small mute">Golden rule: answer, then add one detail (when, where, with whom, why).</p>`;footBtn(foot,'Start',()=>done(null))},
 ...qs.map(q=>stepAnswer(q,{kit:topic.kit,followups:true}))],(E,body,foot)=>{S.cnt.interviews++;act('answers');markDone('interview',topic.id);addXP(40);endScreen(body,foot,{title:'Interview done!',xp:40,lines:['Speaking about '+esc(topic.en.toLowerCase())+' will feel easier every time.']})});EX.data.fu=0}
function picBody(P,body,words){body.innerHTML=`<span class="pill">Picture description</span><h3 style="margin-top:10px">${esc(P.t)}</h3>${window.SCENES[P.id]().replace('<svg','<svg class="scene" role="img" aria-label="'+esc(P.t)+'"')}
 <details class="card" ${words?'open':''}><summary>Useful words</summary>${P.words.map(w=>`<button class="opt" data-w="${esc(w[0])}" style="margin:4px 0;min-height:44px;padding:8px 12px">${esc(w[0])} <small>${esc(w[1])}</small></button>`).join('')}</details>`;
 body.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>sayP(b.dataset.w))}
function stepPicDescribe(P,opt={}){return(body,foot,done)=>{picBody(P,body,!opt.exam);
 body.insertAdjacentHTML('beforeend',`<div class="card"><b>Your turn: describe the picture out loud</b><p class="small">1. Op dësem Bild gesinn ech … 2. Lénks / Riets / An der Mëtt … 3. What people are doing 4. Ech mengen … / your own life</p><p>Time: <span class="timer" id="tm"></span></p><textarea id="ta" placeholder="Optional: type what you said"></textarea><div id="fb"></div></div>`);
 timerIn($('#tm'),opt.exam?120:90,()=>toast('Time is up'));
 const fin=()=>{const t=$('#ta').value.trim();EX.data.pic=t;S.cnt.pics++;count('pics');checkChallenge();if(opt.collect)opt.collect(['Beschreift d\'Bild: '+P.t,'Describe the picture'],t);done(null)};
 if(opt.exam){footBtn(foot,'Finished describing',fin,'ok');return}
 const box=document.createElement('div');box.className='grid2';foot.append(box);const chk=document.createElement('button');chk.className='btn';chk.textContent='Check with coach';box.append(chk);const nx=document.createElement('button');nx.className='btn ok';nx.textContent='See model';box.append(nx);nx.onclick=fin;
 chk.onclick=async()=>{const t=$('#ta').value.trim();if(!t){toast('Type what you said first');return}chk.disabled=true;$('#fb').innerHTML='<p class="feed small">The coach is reading…</p>';try{const fb=await aiFeedback('Beschreift dëst Bild ('+P.t+'; it shows: '+P.model.map(m=>m[1]).join(' ')+')',t);$('#fb').innerHTML=aiBox(fb)}catch(e){$('#fb').innerHTML='<p class="feed small">The coach is not available here. Compare with the model on the next screen.</p>'}chk.disabled=false}}}
function stepPicModel(P){return(body,foot,done)=>{picBody(P,body,false);
 body.insertAdjacentHTML('beforeend',`<div class="card"><div class="row"><b style="flex:1">Model description</b>${playBtn('pall',1)}</div>${P.model.map((m,i)=>`<div class="line" data-i="${i}" id="ml${i}"><b>${esc(m[0])}</b><br><span class="small en">${esc(m[1])}</span></div>`).join('')}<p class="small mute">Tap any sentence to hear it. Notice the 4-step recipe.</p></div>`);
 $('#pall').onclick=()=>playSeq(P.model.map(m=>['F',m[0]]),2,1,i=>body.querySelectorAll('.line').forEach((x,j)=>x.classList.toggle('now',j===i)));
 body.querySelectorAll('.line').forEach(b=>b.onclick=()=>sayP(P.model[b.dataset.i][0]));footBtn(foot,'Continue',()=>done(null))}}
function startPicture(P){runSteps('Picture: '+P.t,[stepPicDescribe(P),stepPicModel(P),...P.fq.map(q=>stepAnswer(q,{followups:false}))],(E,body,foot)=>{act();markDone('picture',P.id);addXP(40);endScreen(body,foot,{title:'Picture done!',xp:40,lines:['The examiner lets you pick 1 of 3 pictures. Practise all six.']})})}
// Exam simulations
function startSpeakExam(){const two=pick(TOPICS,2),pics=pick(PICS,3),log=[];const collect=(q,t,fb)=>{const e=log.find(x=>x.q===q[0]);if(e){e.a=t;if(fb)e.fb=fb}else log.push({q:q[0],a:t,fb})};
 const steps=[(body,foot,done)=>{body.innerHTML=`${mascot(90)}<h2>Speaking simulation</h2><p>This copies the real test: about 10 minutes, level A2.</p><div class="card"><b>Part 1: Interview (about 5 min)</b><p class="small">The examiner offers two topics. You choose one and answer their questions.</p><b>Part 2: Picture (about 5 min)</b><p class="small">You choose 1 of 3 pictures, describe it, and answer follow-up questions.</p></div><p class="small mute">Speak out loud as if the examiner were in front of you. Typing what you said is optional, but it lets the AI coach score vocabulary, grammar and coherence. You rate fluency, clarity and interaction yourself, because nothing here can hear you.</p>`;footBtn(foot,'Begin',()=>done(null))},
 (body,foot,done)=>{body.innerHTML=`<span class="pill red">Part 1</span><h2 style="margin-top:10px">Choose your topic</h2>${two.map((t,i)=>`<button class="opt" data-i="${i}"><b>${esc(t.t)}</b><small>${esc(t.en)}</small></button>`).join('')}`;
  body.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const t=two[b.dataset.i];EX.data.topic=t.id;const qs=pick(t.qs,4).map(q=>stepAnswer(q,{exam:true,timer:60,collect}));EX.steps.splice(EX.i+1,0,...qs);done(null)})},
 (body,foot,done)=>{body.innerHTML=`<span class="pill red">Part 2</span><h2 style="margin-top:10px">Choose one picture</h2><div class="grid2">${pics.map((p,i)=>`<button class="opt" data-i="${i}" style="padding:6px">${window.SCENES[p.id]().replace('<svg','<svg class="scene"')}<small>${esc(p.t)}</small></button>`).join('')}</div>`;
  body.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const P=pics[b.dataset.i];EX.data.pic=P.id;EX.steps.splice(EX.i+1,0,stepPicDescribe(P,{exam:true,collect}),...P.fq.map(q=>stepAnswer(q,{exam:true,timer:60,collect})));done(null)})},
 (body,foot,done)=>{const C=[['fluency','Fluency','Did you keep talking without long pauses?'],['clarity','Clarity','Was your pronunciation clear enough to understand?'],['interaction','Interaction','Did you react to questions, ask for repetition when needed, add details?']];EX.data.self={};
  body.innerHTML=`<h2>Rate your spoken performance</h2><p class="small mute">Be honest. 0 = could not do it, 2 = short answers with long pauses, 4 = smooth and confident.</p>${C.map(([k,t,d])=>`<div class="card"><b>${t}</b><p class="small mute" style="margin:2px 0 8px">${d}</p><div class="seg" data-k="${k}">${[0,1,2,3,4].map(v=>`<button data-v="${v}">${v}</button>`).join('')}</div></div>`).join('')}`;
  const b=footBtn(foot,'See my result',()=>done(null),'ok');b.disabled=true;
  body.querySelectorAll('.seg').forEach(sg=>sg.querySelectorAll('button').forEach(x=>x.onclick=()=>{sg.querySelectorAll('button').forEach(y=>y.classList.toggle('on',y===x));EX.data.self[sg.dataset.k]=+x.dataset.v;b.disabled=Object.keys(EX.data.self).length<3}))}];
 runSteps('Speaking simulation',steps,async(E,body,foot)=>{body.innerHTML='<p style="text-align:center;margin-top:40px">Scoring your simulation…</p>';const self=E.data.self,typed=log.filter(x=>x.a);let ai=null;
  if(typed.length>=2){try{ai=await aiJSON(`${AI_RULES}
This is a full Sproochentest speaking simulation (A2). Interview topic and picture description. Here are the examiner questions and the learner's typed answers (what they said aloud):
${log.map(x=>'Q: '+x.q+'\nA: '+(x.a||'(no typed answer)')).join('\n')}
Score these criteria from 0 to 4 for A2 level, judging only the text: "repertoire" (range of words), "grammar" (grammatical structures), "coherence" (linking ideas), "understood" (would an examiner understand). Unanswered questions lower the scores.
Return JSON only: {"repertoire":n,"grammar":n,"coherence":n,"understood":n,"strengths":["..."],"improve":["max 4 concrete tips in simple English with Luxembourgish examples"]}`)}catch(e){ai=null}}
  const crit=ai?[ai.repertoire,ai.grammar,ai.coherence,ai.understood,self.fluency,self.clarity,self.interaction]:null;
  const score=crit?Math.round(crit.reduce((a,b)=>a+(+b||0),0)/28*100):Math.round((self.fluency+self.clarity+self.interaction)/12*100);
  S.sims.push({d:dkey(),type:'speak',score,ai:!!ai,topic:E.data.topic,pic:E.data.pic});act('answers');markDone('simS');const xp=120;addXP(xp);
  endScreen(body,foot,{title:'Speaking simulation',score,xp,lines:[score>=70?'Above your 70% target. Keep it up.':score>=50?'Probably a pass, but not comfortably yet. Aim for 70%.':'Below the pass mark for now. More interview and picture practice will move this.',
   ai?'Scored on 7 criteria: 4 by the AI coach from your typed answers, 3 by you.':'<b>Self-assessed only.</b> Type your answers next time so the AI coach can score vocabulary, grammar and coherence.',
   ai?'<div class="feed" style="text-align:left"><b>Strengths</b><ul class="small">'+(ai.strengths||[]).map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul><b>To improve</b><ul class="small">'+(ai.improve||[]).map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></div>':'']})})}
function stepExamText(T,n,store){return(body,foot,done)=>{let plays=0;const ans=store[T.id]=store[T.id]||{};
 body.innerHTML=`<div class="row"><span class="pill">Recording ${n} of 3</span><span class="pill">${KIND[T.kind]}</span></div><h3 style="margin-top:10px">${esc(T.t)}</h3><p class="small mute">You will hear the recording twice. Read the questions first, then press play. You can answer while listening.</p><div class="row">${playBtn('pl',1)}<span id="pc" class="small">2 plays left</span></div>
 ${T.qs.map((Q,qi)=>`<div class="card" style="margin-top:12px"><b>${qi+1}. ${esc(Q.q[0])}</b>${S.showEn?`<br><span class="small en">${esc(Q.q[1])}</span>`:''}${Q.o.map((o,i)=>`<button class="opt" data-q="${qi}" data-i="${i}">${esc(o[0])}${S.showEn?`<small>${esc(o[1])}</small>`:''}</button>`).join('')}</div>`).join('')}`;
 const pl=$('#pl');pl.onclick=async()=>{if(plays>=2||pl.classList.contains('on'))return;plays++;$('#pc').textContent=(2-plays)+' plays left';pl.classList.add('on');await playSeq(T.lines,T.lv,1);pl.classList.remove('on');if(plays>=2)pl.disabled=true};
 body.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ans[b.dataset.q]=+b.dataset.i;body.querySelectorAll(`.opt[data-q="${b.dataset.q}"]`).forEach(x=>x.classList.toggle('sel',x===b))});
 footBtn(foot,n<3?'Next recording':'Finish the test',()=>done(null),'ok')}}
function startListenExam(set){const store={},t0=Date.now();
 const steps=[(body,foot,done)=>{body.innerHTML=`${mascot(90)}<h2>Listening simulation: ${esc(set.t)}</h2><p>Like the real B1 test: 3 recordings (a radio message, an everyday conversation, and a discussion or presentation). Each is played twice. Tick the right answers. No feedback until the end.</p><p class="small mute">The real test lasts 35 minutes on a tablet. Find a quiet place and use headphones.</p>`;footBtn(foot,'Begin',()=>done(null))},...set.texts.map((T,i)=>stepExamText(T,i+1,store))];
 runSteps(set.t,steps,(E,body,foot)=>{let r=0,n=0;const rows=set.texts.map(T=>{let tr=0;T.qs.forEach((Q,qi)=>{n++;const ok=store[T.id]?.[qi]===Q.a;if(ok){r++;tr++}else miss('q:'+T.id+':'+qi)});return{T,tr}});const score=Math.round(r/n*100);
  S.sims.push({d:dkey(),type:'listen',set:set.id,score,min:Math.round((Date.now()-t0)/6e4)});S.cnt.correct+=r;act('listen');markDone('simL');addXP(120);
  endScreen(body,foot,{title:'Listening simulation',score,xp:120,lines:[r+' of '+n+' correct. '+(score>=70?'Above your 70% target.':score>=50?'A pass, but not comfortable yet.':'Below the pass mark for now.'),
   '<div class="feed" style="text-align:left">'+rows.map(x=>`<p style="margin:4px 0"><b>${esc(x.T.t)}</b>: ${x.tr}/${x.T.qs.length}</p>`).join('')+'<p class="small mute">Every wrong answer is now in "Fix your mistakes" with the explanation.</p></div>']})})}

// ---------- mascot ----------
function mascot(s=90,mood='happy'){return `<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true" style="display:block;margin:0 auto 6px"><path d="M8 30c-4-14 8-26 24-26s28 12 24 26c5 3 6 9 2 12-3 2-6 1-8 0-3 10-10 16-18 16S17 52 14 42c-2 1-5 2-8 0-4-3-3-9 2-12z" fill="#ef3340"/><ellipse cx="32" cy="36" rx="16" ry="17" fill="#ffd9b0"/><circle cx="25" cy="32" r="3.2" fill="#10222e"/><circle cx="39" cy="32" r="3.2" fill="#10222e"/><circle cx="26" cy="31" r="1" fill="#fff"/><circle cx="40" cy="31" r="1" fill="#fff"/><path d="M29 39h6l-3 3z" fill="#10222e"/>${mood==='happy'?'<path d="M26 44c3 4 9 4 12 0" stroke="#10222e" stroke-width="2.5" fill="none" stroke-linecap="round"/>':'<path d="M27 46h10" stroke="#10222e" stroke-width="2.5" stroke-linecap="round"/>'}<path d="M20 25l6-2M44 25l-6-2" stroke="#10222e" stroke-width="2" stroke-linecap="round"/></svg>`}

// ---------- coach chat ----------
const CHAT_MODES={talk:{t:'Conversation practice',hello:'Moien! Ech sinn Äre Coach. Wéi geet et Iech haut? (Hello! I am your coach. How are you today?)',sys:'Have a simple spoken-style conversation in Luxembourgish with the learner, like a friendly Sproochentest examiner (A2). Each reply: 1) if their last message had a mistake, one short correction in the form "Correction: ..." with the corrected Luxembourgish sentence; 2) your reply in simple Luxembourgish, 1 to 3 short sentences, ending with one question about everyday life (family, work, hobbies, home, daily routine, holidays, Luxembourg); 3) the English translation in brackets. If they write in English, help them say it in Luxembourgish.'},
ask:{t:'Ask anything',hello:'Hi! Ask me anything about Luxembourgish or the exam: grammar, how to say something, what to practise next.',sys:'Answer the learner\'s questions about Luxembourgish and the Sproochentest in simple English with Luxembourgish examples and translations. Be brief (under 150 words). Plain text, no Markdown symbols.'}};
function startChat(mode){const M=CHAT_MODES[mode],hist=[];
 runSteps(M.t,[(body,foot,done)=>{$('#exInfo').textContent='';
  body.innerHTML=`<h2>${esc(M.t)}</h2><p class="small mute">${mode==='talk'?'Write in Luxembourgish as well as you can, and say each message out loud too. Mistakes are welcome.':'Your coach answers in simple English.'}</p><div id="msgs"></div>`;
  const msgs=$('#msgs'),add=(who,txt)=>{const d=document.createElement('div');d.className='feed';d.style.marginLeft=who==='me'?'40px':'0';d.style.background=who==='me'?'var(--sky2)':'';d.style.whiteSpace='pre-wrap';d.textContent=txt;msgs.append(d);d.scrollIntoView({block:'end'});return d};
  add('coach',M.hello);
  foot.innerHTML='<textarea id="cm" style="min-height:70px" placeholder="'+(mode==='talk'?'Schreift op Lëtzebuergesch…':'Your question')+'"></textarea><div class="grid2" style="margin-top:8px"><button class="btn ghost" id="cend">Finish</button><button class="btn" id="csend">Send</button></div>';
  $('#cend').onclick=()=>done(null);
  $('#csend').onclick=async()=>{const t=$('#cm').value.trim();if(!t)return;$('#cm').value='';add('me',t);const out=add('coach','…');const s=await aiP;
   if(!s){out.innerHTML='The coach chat works in the online version of the trainer. <a href="'+ONLINE+'" target="_blank" rel="noopener">Open it on claude.ai</a>';return}
   hist.push({role:'user',content:(hist.length?'':AI_RULES+'\n'+M.sys+'\nYour first message to the learner was: '+M.hello+'\n\nLearner: ')+t});
   $('#csend').disabled=true;try{const r=await s(hist,{modelTier:'default',cache:false,onText:({text})=>{out.textContent=text}});out.textContent=r.text;hist.push({role:'assistant',content:r.text});if(mode==='talk'){S.cnt.answers++;count('answers');checkChallenge();save()}}
   catch(e){hist.pop();out.textContent=e.code==='rate_limited'?'The coach is busy. Try again in a minute.':'The coach could not answer right now.'}$('#csend').disabled=false}}],
 (E,body,foot)=>{const n=Math.floor(hist.length/2);act();const xp=Math.min(60,n*10);if(xp)addXP(xp);endScreen(body,foot,{title:'Chat finished',xp,lines:[n+' messages exchanged.']})})}

// ---------- views ----------
const TABS=[['today','Today'],['path','Path'],['speak','Speak'],['listen','Listen'],['exam','Exam'],['me','Me']];
$('#nav').style.gridTemplateColumns='repeat(6,minmax(0,1fr))';
$('#nav').innerHTML=TABS.map(([id,t])=>`<a href="#${id}" id="n_${id}">${ic(id,26)}${t}</a>`).join('');
const cur=()=>{const h=location.hash.slice(1);return TABS.some(t=>t[0]===h)?h:'today'};
function skill(){const avg=(a,f)=>a.length?a.reduce((x,y)=>x+f(y),0)/a.length:0;
 const sp=avg(L.filter(l=>l.sk==='speak'),l=>best(l.id)),li=avg(L.filter(l=>l.sk==='listen'),l=>best(l.id)),tx=avg(LISTEN,t=>S.listen[t.id]?.best||0);
 const sS=simAvg('speak')||0,sL=simAvg('listen')||0;
 return{speak:Math.round(.5*sp+.2*Math.min(100,S.cnt.answers*1.5)+.1*Math.min(100,S.cnt.shadow/2)+.2*sS),listen:Math.round(.3*li+.5*tx+.2*sL)}}
const bar=(p,c='')=>`<div class="bar ${c}"><i style="width:${Math.max(2,Math.min(100,p))}%"></i></div>`;
function taskBtn(t){const d=day(),done=d.done.includes(t.k+':'+(t.id||''))||(['simL','simS','timed','review','shadow'].includes(t.k)&&d.done.some(x=>x.startsWith(t.k+':')));
 return `<button class="task${done?' done':''}" data-k="${t.k}" data-id="${t.id||''}"><span class="ic" style="background:${t.c}">${ic(t.ic,24)}</span><span><b>${esc(t.t)}</b><span class="small mute">${esc(t.s)}</span></span>${done?`<span class="chk">${ic('check',24)}</span>`:''}</button>`}
function launch(k,id){if(k==='lesson'){const l=L.find(x=>x.id===id);if(l&&unlocked(l))startLesson(l)}else if(k==='listen')startListen([...LISTEN].find(t=>t.id===id));else if(k==='shadow')startShadow();else if(k==='picture')startPicture(PICS.find(p=>p.id===id)||PICS[0]);else if(k==='interview')startInterview(TOPICS.find(t=>t.id===id)||TOPICS[0]);else if(k==='timed')startTimed();else if(k==='review')startReview();else if(k==='simL')startListenExam(nextSet());else if(k==='simS')startSpeakExam()}
const nextSet=()=>{const done=S.sims.filter(s=>s.type==='listen').map(s=>s.set);return EXAMS.find(e=>!done.includes(e.id))||EXAMS[S.sims.length%EXAMS.length]};
function vToday(){const now=new Date(),left=dayDiff(now,EXAM),ph=phaseOf(now),k=dkey(),plan=planFor(k),c=chal(),cv=chalVal(),ws=weekStart(),w=weekXP(ws),wg=weekGoal(),sk=skill(),we=isWE(now);
 const strip=[...Array(7)].map((_,i)=>{const dk=dkey(addDays(ws,i));return `<div><i class="${S.days[dk]?.acts?'on':S.frozen.includes(dk)?'fr':''}"></i>${'MTWTFSS'[i]}</div>`}).join('');
 return `<section class="card hero"><div><p style="font-weight:800">${left>0?'Days until your exam':'Exam day'}</p><div class="big">${Math.max(0,left)}</div><p class="small">Sunday 11 April 2027 · Phase ${ph.n}: ${esc(ph.t)}</p></div>${mascot(100)}</section>
 ${we?`<div class="card"><div class="row"><h2 style="margin:0;flex:1">Weekend: rest day</h2><span class="small mute">${fmtDate(now)}</span></div><p class="small">No plan today and your streak is safe. If you feel like it, 5 minutes keeps things fresh, and weekend practice still earns XP.</p>${[{k:'shadow',t:'Optional: shadow 8 phrases',s:'5 minutes',ic:'speak',c:'#8e44ad'},{k:'review',t:'Optional: fix your mistakes',s:S.mist.length+' items',ic:'repeat',c:'var(--gold)'}].filter(t=>t.k!=='review'||S.mist.length).map(taskBtn).join('')}</div>`:`<div class="card"><div class="row"><h2 style="margin:0;flex:1">Today's plan</h2><span class="small mute">${fmtDate(now)}</span></div>${plan.map(taskBtn).join('')}</div>`}
 <div class="grid2"><div class="card"><b>${ic('bolt',18)} Daily challenge</b><p class="small" style="margin:4px 0 8px">${esc(c.t)}</p>${bar(cv/c.g*100,'g')}<p class="small mute" style="margin:4px 0 0">${day().chal?'Done! +30 XP':Math.min(cv,c.g)+' / '+c.g}</p></div>
 <div class="card"><b>${ic('target',18)} Weekly target</b><p class="small" style="margin:4px 0 8px">${wg} XP and 5 active days</p>${bar(w.x/wg*100)}<p class="small mute" style="margin:4px 0 0">${w.x} XP · ${w.a}/5 days${S.weekDone[dkey(ws)]?' · reached!':''}</p></div></div>
 <div class="card"><div class="row"><b style="flex:1">${ic('flame',18)} ${streak()}-day streak</b><span class="small mute">${S.freezes} streak freeze${S.freezes===1?'':'s'}</span></div><div class="wk" style="margin-top:10px">${strip}</div><p class="small mute" style="margin:8px 0 0">Study Monday to Friday to keep your streak. Weekends are rest days and never break it. Every 7 study days earns a freeze that covers one missed weekday.</p></div>
 <div class="card"><b>Course progress</b><p class="small" style="margin:8px 0 4px">Speaking (A2) ${sk.speak}%</p>${bar(sk.speak,'r')}<p class="small" style="margin:10px 0 4px">Listening (B1) ${sk.listen}%</p>${bar(sk.listen)}</div>`}
function vPath(){const nl=nextLesson(),today=dkey();let h=`<h1>Your path</h1><p class="mute">16 weeks of weekday study, from Monday 21 December to 11 April. Weekends are rest days. A lesson unlocks when you score 70% on the one before, so you never move on before you're ready.</p>`;
 if(nl){const due=SCHED[nl.id];h+=`<div class="card"><b>Pace check</b><p class="small" style="margin:4px 0 0">${due<today?'You are a little behind the plan. Next lesson was due '+fmtDate(parse(due))+'. One extra lesson a day catches you up.':'You are on track. Next lesson planned for '+fmtDate(parse(due))+'.'}</p></div>`}
 for(const p of PHASES){const ls=L.filter(l=>l.ph===p.n);h+=`<div class="phase">Phase ${p.n}: ${esc(p.t)}<br><span class="small mute" style="font-weight:600">${fmtDate(parse(p.from))} to ${fmtDate(parse(p.to))}</span></div><p class="small" style="margin:6px 4px">${esc(p.goal)}</p>`;
  h+='<div class="path">'+ls.map(l=>{const b=best(l.id),un=unlocked(l),tr=S.lessons[l.id]?.tries;const cls=b>=70?'done':tr&&b<70?'weak':un?'open':'';return `<div class="node ${cls}"><button class="dot" data-l="${l.id}" ${un?'':'disabled'} aria-label="${esc(l.t)}">${b>=70?ic('star',24):un?L.indexOf(l)+1:ic('lock',20)}</button><div><b>${esc(l.t)}</b><br><span class="small mute">${l.sk==='speak'?'Speaking':'Listening'} · ${b?'best '+b+'%':un?'ready':'locked'} · planned ${fmtDate(parse(SCHED[l.id]))}</span></div></div>`}).join('')+'</div>';
  if(p.n===5)h+='<p class="small" style="margin:4px">Daily: interview topics, picture descriptions and B1 listening from the Speak and Listen tabs.</p>';
  if(p.n===6)h+='<p class="small" style="margin:4px">Daily: one full simulation, alternating speaking and listening.</p>';}
 return h}
function vSpeak(){return `<h1>Speaking academy</h1><p class="mute">Exam part 1 is an interview on one of two topics. Part 2 is describing one of three pictures. Train both here.</p>
 <div class="card" style="border-color:var(--sky);border-width:2px"><h3>${ic('chat',20)} Chat with your coach</h3><p class="small mute">Practise a real conversation in Luxembourgish with corrections, or ask questions in English. Needs internet.${OFFLINE_APP?' In this offline app the coach opens the <a href="'+ONLINE+'" target="_blank" rel="noopener">online version on claude.ai</a>.':''}</p><div class="grid2"><button class="btn" id="chT">Talk in Luxembourgish</button><button class="btn ghost" id="chA">Ask a question</button></div></div>
 <div class="card"><h3>${ic('chat',20)} Interview trainer</h3><p class="small mute">Real exam topics. The examiner speaks; you answer aloud, then type it for coach feedback and follow-up questions.</p><div class="grid2">${TOPICS.map(t=>`<button class="opt" data-t="${t.id}" style="margin:0"><b>${esc(t.t)}</b><small>${esc(t.en)}</small></button>`).join('')}</div><button class="btn red wide" id="rndT" style="margin-top:12px">Surprise me: 2 topics, like the exam</button></div>
 <div class="card"><h3>${ic('image',20)} Picture description</h3><div class="grid2">${PICS.map(p=>`<button class="opt" data-p="${p.id}" style="margin:0;padding:6px">${window.SCENES[p.id]().replace('<svg','<svg class="scene"')}<small>${esc(p.t)}</small></button>`).join('')}</div><button class="btn wide" id="rndP" style="margin-top:12px">Random picture</button></div>
 <div class="card"><h3>${ic('speak',20)} Shadowing gym</h3><p class="small mute">8 random phrases from your unlocked lessons. Listen, repeat aloud, copy the melody.</p><button class="btn wide" id="shd">Start shadowing</button></div>
 <div class="card"><h3>${ic('book',20)} Ask your coach</h3><p class="small mute">Ask for explanations, more examples, or "how do I say …?"</p><textarea id="cq" placeholder="For example: How do I say that I work in a hospital?"></textarea><button class="btn" id="cgo" style="margin-top:8px">Ask</button><div id="cout" class="feed small" style="white-space:pre-wrap;display:none"></div></div>`}
function vListen(){const lvl=[[1,'Level 1: slow and short','Shops, phone calls, simple announcements'],[2,'Level 2: normal speed','Radio news, plans, work situations'],[3,'Level 3: B1 exam speed','Interviews, presentations, longer conversations']];
 return `<h1>Listening academy</h1><p class="mute">The B1 test has 3 recordings: a radio message, an everyday conversation and a discussion or presentation. Everything here uses those three types.</p>
 <div class="grid2"><button class="btn" id="tmd">${ic('clock',20)} Timed challenge</button><button class="btn ghost" id="rev">${ic('repeat',20)} Mistakes (${S.mist.length})</button></div>
 <div class="seg" style="margin:14px 0"><button id="enOn" class="${S.showEn?'on':''}">English help on</button><button id="enOff" class="${S.showEn?'':'on'}">Exam style (Lux only)</button></div>
 ${lvl.map(([n,t,d])=>`<div class="card"><h3>${t}</h3><p class="small mute">${d}</p>${LV(n).map(T=>{const b=S.listen[T.id]?.best;return `<button class="task" data-lt="${T.id}"><span class="ic" style="background:${T.kind==='radio'?'#2d8a5a':T.kind==='conv'?'var(--sky)':'#8e44ad'}">${ic(T.kind==='radio'?'listen':T.kind==='conv'?'chat':'book',22)}</span><span><b>${esc(T.t)}</b><span class="small mute">${KIND[T.kind]}${b!=null?' · best '+b+'%':''}</span></span>${b>=100?`<span class="chk">${ic('star',22)}</span>`:''}</button>`}).join('')}</div>`).join('')}`}
function readiness(){const s=simAvg('speak'),l=simAvg('listen');if(s==null&&l==null)return{t:'Not measured yet',d:'Take a speaking and a listening simulation to get an honest readiness estimate. From phase 5 they are in your daily plan.',c:'var(--mute)'};
 const m=[s,l].filter(x=>x!=null),avg=Math.round(m.reduce((a,b)=>a+b,0)/m.length),miss=s==null?'Speaking not measured yet. ':l==null?'Listening not measured yet. ':'';
 if(s!=null&&l!=null&&s>=70&&l>=70)return{t:'Ready, with a comfortable margin',d:'Both parts are at or above your 70% target in your last simulations.',c:'var(--ok)'};
 if((s??avg)>=50&&avg>=50)return{t:'Borderline: likely pass, not yet comfortable',d:miss+'You would probably pass today, but one bad day could change that. Target: 70% in both.',c:'var(--gold)'};
 return{t:'Not ready yet',d:miss+'Your last simulations are under the 50% pass level. Keep following the daily plan; this is normal before phase 5.',c:'var(--red)'}}
function vExam(){const r=readiness(),s=simAvg('speak'),l=simAvg('listen'),selfOnly=lastSims('speak').some(x=>!x.ai);
 return `<h1>Exam mode</h1><div class="card" style="border-color:${r.c};border-width:2px"><b style="color:${r.c}">${esc(r.t)}</b><p class="small" style="margin:6px 0 10px">${esc(r.d)}</p><p class="small" style="margin:0 0 4px">Speaking (last 2 sims) ${s??'-'}%</p>${bar(s||0,'r')}<p class="small" style="margin:10px 0 4px">Listening (last 2 sims) ${l??'-'}%</p>${bar(l||0)}<p class="small mute" style="margin:8px 0 0">Pass rule: at least 50% in speaking, or an average of 50% across both parts. Your target is 70%.</p>${selfOnly?'<p class="small" style="margin:6px 0 0"><b>Note:</b> a recent speaking score was self-assessed only, so treat it with caution.</p>':''}</div>
 <button class="task" id="sS"><span class="ic" style="background:var(--red)">${ic('speak',24)}</span><span><b>Speaking simulation (A2)</b><span class="small mute">Choose 1 of 2 topics, then 1 of 3 pictures · 10 min</span></span></button>
 ${EXAMS.map(e=>{const b=S.sims.filter(x=>x.set===e.id).map(x=>x.score);return `<button class="task" data-set="${e.id}"><span class="ic" style="background:#10222e">${ic('listen',24)}</span><span><b>Listening simulation (B1): ${esc(e.t)}</b><span class="small mute">3 recordings, played twice${b.length?' · best '+Math.max(...b)+'%':''}</span></span></button>`}).join('')}
 <p class="small mute">New exam sets will be added during the programme. Repeating a set is still useful, but your score will be higher the second time.</p>
 <div class="card"><h3>History</h3>${S.sims.length?S.sims.slice().reverse().map(x=>`<div class="lead"><b>${x.type==='speak'?'S':'L'}</b><span>${x.type==='speak'?'Speaking':'Listening set '+esc(x.set)}<br><span class="small mute">${fmtDate(parse(x.d))}${x.type==='speak'&&!x.ai?' · self-assessed':''}</span></span><b style="color:${x.score>=70?'var(--ok)':x.score>=50?'var(--gold)':'var(--red)'}">${x.score}%</b></div>`).join(''):'<p class="small mute">No simulations yet.</p>'}</div>`}
function vMe(){const v=lvl(),sk=skill(),weeks={};Object.entries(S.days).forEach(([k,d])=>{const w=dkey(weekStart(parse(k)));weeks[w]=(weeks[w]||0)+d.xp});const top=Object.entries(weeks).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const weak={};S.mist.forEach(m=>{const k=m.id.split(':')[1];weak[k]=(weak[k]||0)+m.n});const wk=Object.entries(weak).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([k,n])=>{const l=L.find(x=>x.id===k),t=[...LISTEN,...EXAMS.flatMap(e=>e.texts)].find(x=>x.id===k);return `<p class="small" style="margin:4px 0">${esc(l?l.t:t?t.t:k)} <span class="mute">· ${n} mistakes</span></p>`}).join('');
 const bs=S.sims.filter(x=>x.type==='listen').map(x=>x.score),ss=S.sims.filter(x=>x.type==='speak').map(x=>x.score);
 return `<h1>Your dashboard</h1><div class="card hero" style="grid-template-columns:minmax(0,1fr) 90px"><div><p style="font-weight:800">Level ${v.n} · ${rank(v.n)}</p><div class="big" style="font-size:40px">${S.xp} XP</div><div class="bar g" style="background:rgba(255,255,255,.3)"><i style="width:${v.into/v.need*100}%"></i></div><p class="small">${v.need-v.into} XP to level ${v.n+1}</p></div>${mascot(84)}</div>
 <div class="grid2"><div class="card"><b>${streak()}</b><br><span class="small mute">day streak</span></div><div class="card"><b>${S.bestStreak}</b><br><span class="small mute">best streak</span></div><div class="card"><b>${L.filter(l=>best(l.id)>=70).length} / ${L.length}</b><br><span class="small mute">lessons mastered</span></div><div class="card"><b>${S.cnt.answers}</b><br><span class="small mute">questions answered aloud</span></div></div>
 <div class="card"><b>Skills</b><p class="small" style="margin:8px 0 4px">Speaking ${sk.speak}%</p>${bar(sk.speak,'r')}<p class="small" style="margin:10px 0 4px">Listening ${sk.listen}%</p>${bar(sk.listen)}</div>
 <div class="card"><h3>${ic('exam',20)} Personal leaderboard</h3><p class="small mute">Your best weeks, ranked. Beat your own record.</p>${top.length?top.map(([w,x],i)=>`<div class="lead"><b>${i+1}</b><span>Week of ${fmtDate(parse(w))}${w===dkey(weekStart())?' <span class="pill">this week</span>':''}</span><b>${x} XP</b></div>`).join(''):'<p class="small">Earn XP to start your leaderboard.</p>'}
 <p class="small" style="margin:12px 0 4px"><b>Records</b></p><p class="small" style="margin:0">Best listening simulation: ${bs.length?Math.max(...bs)+'%':'-'} · Best speaking simulation: ${ss.length?Math.max(...ss)+'%':'-'} · Timed challenges won: ${S.cnt.timed} · Mistakes fixed: ${S.fixed}</p></div>
 <div class="card"><h3>Weak spots</h3>${wk||'<p class="small mute">No weak spots recorded yet.</p>'}${S.mist.length?'<button class="btn wide" id="rev2" style="margin-top:8px">Fix my mistakes</button>':''}</div>
 <div class="card"><h3>Achievements</h3><div class="ach">${ACH.map(([id,t,d])=>`<div class="${S.ach[id]?'got':''}" title="${esc(d)}"><span style="color:var(--gold)">${ic('medal',28)}</span>${esc(t)}<br><small class="mute" style="font-weight:600">${esc(d)}</small></div>`).join('')}</div></div>
 <div class="card"><h3>Tell Claude what to improve</h3><p class="small mute">Notes are saved with your progress. Next time you message Claude in your project, ask it to read them and it will update the app.</p><textarea id="fbt" placeholder="For example: more listening about work, slower audio, a new exam set…"></textarea><button class="btn" id="fbs" style="margin-top:8px">Save note</button>${(S.feedback||[]).slice(-3).reverse().map(f=>`<p class="small" style="margin:8px 0 0"><b>${fmtDate(parse(f.at))}</b> ${esc(f.text)}</p>`).join('')}</div>
 <div class="card"><h3>About the audio and the coach</h3><p class="small">All Luxembourgish audio is generated with a Luxembourgish speech model (Piper "MaryLux"), with pitch and speed changes for different speakers. It is real Luxembourgish, but a synthetic voice: also listen to RTL Radio or 100,7 every day for native voices. The AI coach reads typed answers only and cannot hear your pronunciation.</p><p class="small mute" id="syncNote">${OFFLINE_APP?'Offline app: progress is saved on this iPhone only. Use Backup to move it to the <a href="'+ONLINE+'" target="_blank" rel="noopener">online version</a>.':'Progress is saved on this device.'}</p>
 <details><summary>Backup and restore</summary><button class="btn ghost" id="cp">Copy backup</button><textarea id="rs" placeholder="Paste a backup here to restore" style="margin-top:8px"></textarea><button class="btn ghost" id="rsb" style="margin-top:8px">Restore</button></details></div>`}
function render(){const v=cur();TABS.forEach(([id])=>$('#n_'+id).classList.toggle('on',id===v));
 $('#view').innerHTML=({today:vToday,path:vPath,speak:vSpeak,listen:vListen,exam:vExam,me:vMe})[v]();
 const V=$('#view');
 V.querySelectorAll('.task[data-k]').forEach(b=>b.onclick=()=>launch(b.dataset.k,b.dataset.id));
 V.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>startLesson(L.find(l=>l.id===b.dataset.l)));
 V.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>startInterview(TOPICS.find(t=>t.id===b.dataset.t)));
 V.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>startPicture(PICS.find(p=>p.id===b.dataset.p)));
 V.querySelectorAll('[data-lt]').forEach(b=>b.onclick=()=>startListen(LISTEN.find(t=>t.id===b.dataset.lt)));
 V.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>startListenExam(EXAMS.find(e=>e.id===b.dataset.set)));
 const on=(id,f)=>{const e=$('#'+id);if(e)e.onclick=f};
 on('rndT',()=>{const two=pick(TOPICS,2);V.querySelector('#rndT').outerHTML=`<div class="grid2" style="margin-top:12px">${two.map(t=>`<button class="btn red" data-t2="${t.id}">${esc(t.t)}</button>`).join('')}</div>`;V.querySelectorAll('[data-t2]').forEach(b=>b.onclick=()=>startInterview(TOPICS.find(t=>t.id===b.dataset.t2)))});
 on('rndP',()=>startPicture(pick(PICS,1)[0]));on('shd',startShadow);on('tmd',startTimed);on('rev',startReview);on('rev2',startReview);on('sS',startSpeakExam);
 on('enOn',()=>{S.showEn=true;save();render()});on('enOff',()=>{S.showEn=false;save();render()});
 on('cp',async()=>{try{await navigator.clipboard.writeText(JSON.stringify(S));toast('Backup copied')}catch(e){$('#rs').value=JSON.stringify(S);toast('Select and copy the text below')}});
 on('chT',()=>startChat('talk'));on('chA',()=>startChat('ask'));
 on('fbs',()=>{const t=$('#fbt').value.trim();if(!t)return;(S.feedback=S.feedback||[]).push({at:dkey(),text:t.slice(0,1000)});save();render();toast('Saved for Claude')});
 on('rsb',()=>{try{const j=JSON.parse($('#rs').value);if(!j.v)throw 0;S=Object.assign(blank(),j);save();render();updateTop();toast('Progress restored')}catch(e){toast('That backup could not be read')}});
 if(v==='speak')coachWire(null);
 if(DB&&$('#syncNote'))$('#syncNote').textContent='Progress is saved to your Claude account.'}
addEventListener('hashchange',()=>{render();scrollTo(0,0)});
applyFreeze();updateTop();render();connectDb();
if(OFFLINE_APP&&'serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}

// Player Phase, Enemy Phase, and nothing in between.
let B=null,FAST=false,T=0;
const wait=ms=>FAST?Promise.resolve():new Promise(r=>setTimeout(r,ms)),R=(a=1)=>Math.random()*a,sgn=Math.sign;
const cheb=(a,b,x,z)=>Math.max(Math.abs(a-x),Math.abs(b-z));
const ok=(x,z)=>x>=0&&z>=0&&x<B.map.w&&z<B.map.d,solid=(x,z)=>B.map.t[z][x]=='#';
const alive=u=>!u.husk&&!u.gone,at=(x,z)=>B.units.find(u=>alive(u)&&!u.eaten&&u.x==x&&u.z==z),huskAt=(x,z)=>B.units.find(u=>u.husk&&!u.gone&&u.x==x&&u.z==z);
const say=s=>{B.log=s;ui.log(s)};
let uid=0;
function unit(o){const k=KIND[o.kind],lv=o.lv||1,g=lv-1,u={id:uid++,st:{},dx:1,dz:0,crack:0,blood:0,smile:0,stage:0,jew:[],learned:[],...o};if(o.kind=='luke'){const a=ACC[P.luke.acc];Object.assign(u,{n:'Luke',max:62+g*8+(a.hp||0),mpm:0,atk:7+g*2,def:6+g*1.2+(a.def||0),mag:8,eva:6+(a.eva||0),mv:4,crit:.06,w:P.luke.w,own:[],h:[]})}else Object.assign(u,{n:k.n,max:Math.round(k.hp*(1+g*.13)*(1+u.stage*.12)),mpm:k.mp+g*2,atk:k.atk+g*1.7+u.stage*2,def:k.def+g*.9+u.stage,mag:k.mag+g*1.6+u.stage*2,eva:k.eva,mv:k.mv,crit:k.crit||.06,on:k.on,own:k.own||[],h:k.h,regen:k.regen,ward:k.ward});u.hp=u.max;u.mp=u.mpm;return u}
const luke=()=>B.units.find(u=>u.kind=='luke');
const skills=u=>[...new Set([...spellsOf(u.jew),...u.own,...u.h.slice(0,u.stage),...(u.wear?[u.wear.sp]:[])])];
const reachOf=u=>u.kind=='luke'?WEP[u.w].r:[1,KIND[u.kind].r||1];
const sideOf=u=>u.flip?1-u.side:u.side,foe=(u,v)=>sideOf(u)!=v.side&&u!=v;
function reach(u){const mv=u.st.stringbound?1:u.mv,D=new Map([[u.x+','+u.z,{c:0,x:u.x,z:u.z}]]),q=[{c:0,x:u.x,z:u.z}];while(q.length){q.sort((a,b)=>a.c-b.c);const n=q.shift();if(D.get(n.x+','+n.z).c<n.c)continue;for(let dx=-1;dx<2;dx++)for(let dz=-1;dz<2;dz++){const x=n.x+dx,z=n.z+dz;if(!dx&&!dz||!ok(x,z)||solid(x,z)||Math.abs(B.map.h[z][x]-B.map.h[n.z][n.x])>1)continue;const v=at(x,z);if(v&&v!=u&&foe(u,v))continue;const c=n.c+(B.map.t[z][x]=='W'?2:1),k=x+','+z;if(c>mv&&!(mv==1&&n.c==0))continue;if(!D.has(k)||D.get(k).c>c){const e={c,x,z,p:n};D.set(k,e);q.push(e)}}}for(const[k,e]of D){const v=at(e.x,e.z);if(v&&v!=u)D.delete(k)}return D}
function targets(u,act,x=u.x,z=u.z){const s=act.sp?SP[act.sp]:null,[lo,hi]=act.item?[0,1]:s?[s.k=='ally'?0:s.k=='self'?0:1,s.r]:reachOf(u),o=[],me=u.__p||u;if(act.fuse)return B.units.filter(v=>alive(v)&&!v.eaten&&v.side==0&&v.kind!='luke'&&!v.temp).map(v=>[v.x,v.z]);if(s&&s.k=='self')return[[x,z]];
 for(let b=z-hi;b<=z+hi;b++)for(let a=x-hi;a<=x+hi;a++){if(!ok(a,b)||cheb(a,b,x,z)<lo)continue;let v=at(a,b);if(v==me)v=null;if(a==x&&b==z)v=me;const k=act.item?'ally':s?s.k||'foe':'foe';if(k=='foe'?v&&v!=me&&foe(me,v):k=='ally'?v&&!foe(me,v):k=='husk'?huskAt(a,b)&&!v:!v&&!solid(a,b))o.push([a,b])}return o}
// 1 in front, 1.25 from the side, 1.5 from behind
const angle=(ax,az,v)=>{const dx=ax-v.x,dz=az-v.z,l=Math.hypot(dx,dz)*Math.hypot(v.dx,v.dz)||1,k=(dx*v.dx+dz*v.dz)/l;return k<-.5?1.5:k<.5?1.25:1};
function odds(u,v,act,x=u.x,z=u.z){const s=act.sp?SP[act.sp]:null,m=B.map,up=m.h[z][x]-m.h[v.z][v.x],vs=B.vessel&&u.kind=='luke'?2.6:1,str=u.st.strong?1.3:1;let hit=100,pow;if(s)pow=u.mag*2*(s.p||0)*str-v.def*.45*(s.p?1:0);else{pow=((u.kind=='luke'?u.atk+WEP[u.w].atk:u.atk*1.55)*vs*str-v.def*.7);hit=92-v.eva*(B.vessel&&v.kind=='luke'?2:1)+(up>0?15:0)-(up<0?10:0)-(u.st.bleed&&B.eyes?22:0)}pow=s&&!s.p?0:Math.max(2,pow)*(u.side==1?.75:1)*angle(x,z,v)*(v.st.exposed?1.25:1)*(v.defend?.5:1);return{hit:clamp(hit,10,100),dmg:pow}}
/* what a hit does */
function put(v,k,n){if(v.husk||k=='bleed'&&v.kind!='luke')return;v.st[k]=Math.max(v.st[k]||0,n);pop(v,ST[k],'#f0b0b8')}
const pop=(v,s,c='#fff')=>{if(!FAST)B.pops.push({x:v.x+.5,z:v.z+.5,y:B.map.y(v.x,v.z)+1.5,s,c,t:T+B.pops.filter(p=>p.x==v.x+.5&&p.z==v.z+.5&&T-p.t<.5).length*.16})};
function gore(v,n=12){if(FAST)return;for(let i=0;i<n;i++)B.bits.push({x:v.x+.5,y:B.map.y(v.x,v.z)+.4+R(.7),z:v.z+.5,vx:R(2)-1,vy:1+R(2.4),vz:R(2)-1,c:i%3?i%2?[.93,.88,.82,1]:[.62,.05,.1,1]:[.85,.2,.24,1],t:T,s:.04+R(.07)})}
function hurt(v,n,o={}){n=Math.max(1,Math.round(n));v.hp=Math.max(0,v.hp-n);v.hurt=T;pop(v,(o.crit?'!! ':'')+n,o.crit?'#ffd060':'#fff');if(o.rip){v.tear=T;gore(v,16);Snd.play('tear');B.shake=T}else Snd.play('wet');
 if(v.kind=='heart'&&v.hp>0){v.blood=Math.min(4,v.blood+1);if(R()<.35){gore(v,20);pop(v,'Burst','#f0e0d0');for(const a of B.units)if(alive(a)&&!a.eaten&&a!=v&&a.side==v.side&&cheb(a.x,a.z,v.x,v.z)<2)heal(a,12+v.lv*2)}}
 if(v.kind=='first'){v.smile=Math.min(4,v.smile+.5);Snd.say('mother','Thank you, Luke.')}
 if(v.hp<=0)fall(v)}
const heal=(v,n)=>{n=Math.min(v.max-v.hp,Math.round(n));if(n>0){v.hp+=n;pop(v,'+'+n,'#90e0a0')}};
function fall(v){if(v.husk)return;v.husk=1;v.st={};v.wear=null;v.defend=0;v.jew=v.jew.filter((c,i)=>i<v.jew.length-v.learned.length);v.learned=[];if(v.temp)v.gone=1;gore(v,26);B.shake=T;Snd.play('tear');for(const e of B.units)if(e.eaten==v)spit(e);if(v.kind!='luke'){B.fallen++;say(`${v.n} unravels.`)}
 if(v.kind!='luke'&&v.side==0&&!B.vessel&&!B.units.some(u=>u.side==0&&u.kind!='luke'&&!u.temp&&alive(u))&&luke()&&luke().hp>0&&!luke().husk){B.vessel=B.side?3:4;B.units.forEach(u=>{if(u.side==0&&u.temp)u.gone=1});luke().mv+=3;say('Last Vessel. For three turns, nothing can hold him. Then the dolls will.')}}
function spit(e){e.eaten=null;let best=null;for(let z=0;z<B.map.d;z++)for(let x=0;x<B.map.w;x++)if(!solid(x,z)&&!at(x,z)){const d=cheb(x,z,e.x,e.z);if(!best||d<best.d)best={d,x,z}}if(best){e.x=best.x;e.z=best.z}}
const over=()=>{const l=luke();if(!l||l.husk)return'lost';if(B.key?B.key.husk:!B.units.some(u=>u.side==1&&alive(u)))return'won';return B.end||null};
const faceTo=(u,x,z)=>{if(x!=u.x||z!=u.z){u.dx=sgn(x-u.x);u.dz=sgn(z-u.z)}};
const revealed=u=>!u.shell||B.eyes;
async function walk(u,e){const p=[];while(e){p.unshift([e.x,e.z]);e=e.p}if(p.length<2)return;const a=p[p.length-2],b=p[p.length-1];u.path={p,t:T};u.x=b[0];u.z=b[1];u.dx=b[0]-a[0];u.dz=b[1]-a[1];const n=(p.length-1);if(!FAST)for(let i=0;i<n;i++){Snd.play(u.kind=='seamling'?'needle':u.kind=='snapper'?'crack':'click');await wait(190)}u.path=null}
function xp(u,n){if(u.side||u.temp||u.husk)return;const r=u.kind=='luke'?P.luke:u.ref;if(!r)return;u.xp=(u.xp||0)+n;while(u.xp>=100){u.xp-=100;u.lv++;const k=KIND[u.kind],a=u.kind=='luke'?8:Math.round(k.hp*.13);u.max+=a;u.hp+=a;u.atk+=u.kind=='luke'?2:1.7;u.def+=1;u.mag+=1.6;u.mpm+=u.kind=='luke'?0:2;pop(u,'Level '+u.lv,'#ffe080')}}
async function strike(u,v,act){const s=act.sp?SP[act.sp]:null;for(let i=0;i<(s&&s.hits||1)&&!v.husk;i++){const o=odds(u,v,act);let h=o.hit;if(!s&&(u.st.borrowed||v.st.borrowed))h+=R(70)-35;if(R(100)>=h){pop(v,'Miss','#b0b0b8');if(v.ward&&!s&&R()<v.ward)put(u,'borrowed',3);continue}
  if(s&&!s.p&&!s.pct){}else{const crit=!s&&R()<u.crit,seam=!s&&u.kind=='luke'&&R()<WEP[u.w].seam;let d=s&&s.pct?v.max*s.pct:o.dmg*(.9+R(.2))*(crit?1.5:1);if(seam)pop(v,'Seam Strike','#ff7080');hurt(v,d,{crit,rip:crit||seam});if(seam&&!v.husk)put(v,'unraveling',3);if(s&&s.drain)heal(u,d*.5);if(s&&s.mem){v.mp=Math.max(0,v.mp-s.mem);u.mp=Math.min(u.mpm,u.mp+3)}xp(u,v.husk?55:22)}
  if(!v.husk){const e=s?s.st:u.on;if(e&&R()<e[2])put(v,e[0],e[1]);if(v.ward&&!s&&R()<v.ward)put(u,'borrowed',3)}if(!FAST)await wait(260)}}
async function perform(u,act,x,z,ex){const s=act.sp?SP[act.sp]:null,v=at(x,z);faceTo(u,x,z);u.defend=0;
 if(act.item){B.items[act.item]--;const it=ITEM[act.item];say(`${u.n}: ${it.n}.`);if(it.hp)heal(v,it.hp);if(it.mp){v.mp=Math.min(v.mpm,v.mp+it.mp);pop(v,'+MP','#90b0ff')}if(it.cure){v.st={}; pop(v,'Mended','#90e0a0')}await wait(500);return}
 u.act=T;say(`${u.n}: ${s?s.n:u.kind=='luke'?WEP[u.w].n:KIND[u.kind].a}.`);if(s)u.mp-=s.mp;
 if(u.kind=='prophet')B.words={u,t:T,s:pickOf(['i slept well','put it back','mine','hold still','it was a good dog','he is almost finished'])};if(u.kind=='hollow'){Snd.play('box');Snd.say('elena',pickOf(['Luke. Put the jewel back.','I slept well. Did you?','No. I am not tired.']))}if(u.kind=='cradle')Snd.play('cry');if(u.kind=='snapper')Snd.play('crack');await wait(380);
 if(!s){await strike(u,v,act);if(u.kind=='snapper'&&!FAST&&R()<.5)u.lost=T}
 else if(s.k=='ally'){heal(v,u.mag*s.heal);if(s.cure)v.st={};xp(u,20)}
 else if(s.born){const m=unit({kind:s.born,side:sideOf(u),x,z,lv:u.lv,temp:3,dx:u.dx,dz:u.dz});m.done=1;B.units.push(m);if(s.born=='minion')Snd.play('cry');xp(u,20)}
 else if(s.leak){B.map.t[z][x]='S';rebuild(B.map);xp(u,15)}
 else if(s.buff){for(const a of B.units)if(alive(a)&&a.side==sideOf(u)&&cheb(a.x,a.z,u.x,u.z)<=s.buff)put(a,'strong',3)}
 else if(s.claim){const h=huskAt(x,z);if(h){Object.assign(h,{husk:0,side:sideOf(u),claimed:1,hp:Math.round(h.max*.6),st:{},done:1});pop(h,'Claimed','#ff7080')}}
 else if(s.wear){const k=skills(v).filter(q=>!SP[q].born&&!SP[q].die&&!SP[q].claim);u.wear={t:2,look:specOf(v),sp:k.length?pickOf(k):'jolt'};pop(u,SP[u.wear.sp].n,'#f0b0b8');xp(u,20)}
 else if(s.pull){const d=ex||pickOf(dirs(v));if(d){v.x+=d[0];v.z+=d[1];Snd.play('click')}put(v,'skip',1);xp(u,20)}
 else if(s.turn){const d=ex||[sgn(v.x-u.x)||0,sgn(v.z-u.z)||0];if(d[0]||d[1]){v.dx=d[0];v.dz=d[1]}Snd.play('click');pop(v,'Turned','#f0b0b8');xp(u,12)}
 else if(s.eat){await strike(u,v,act);if(!v.husk&&!u.husk){v.eaten=u;v.eatT=1;say(`${u.n} swallows ${v.n}.`)}}
 else{const L=s.area?B.units.filter(a=>alive(a)&&!a.eaten&&foe(u,a)&&cheb(a.x,a.z,x,z)<=s.area):[v];if(s.water){for(let b=z-1;b<z+2;b++)for(let a=x-1;a<x+2;a++)if(ok(a,b)&&!solid(a,b)&&B.map.h[b][a]==B.map.h[z][x])B.map.t[b][a]='W';rebuild(B.map)}for(const a of L)await strike(u,a,act);if(s.die){gore(u,30);u.husk=u.gone=1}}
 await wait(420)}
const pickOf=a=>a[Math.random()*a.length|0],dirs=v=>{const o=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if((a||b)&&ok(v.x+a,v.z+b)&&!solid(v.x+a,v.z+b)&&!at(v.x+a,v.z+b)&&Math.abs(B.map.h[v.z+b][v.x+a]-B.map.h[v.z][v.x])<2)o.push([a,b]);return o};
/* fusing */
function fuse(u,c){B.bag[c]--;u.jew.push(c);u.learned.push(c);if(u.stage<2&&u.lv>=EVO[u.stage]){u.stage++;u.max=Math.round(u.max*1.12);u.hp=Math.min(u.max,u.hp+Math.round(u.max*.25));u.atk+=2;u.mag+=2;u.def+=1;pop(u,'Evolves','#ffe080');gore(u,20)}else pop(u,'Learns','#ffe080')}
async function forceFuse(l,v,c){B.fused=1;l.crack=Math.min(4,l.crack+1);B.flare=T;say(`The Eyes flare. Luke forces the ${c} jewel into ${v.n}.`);Snd.play('tear');fuse(v,c);hurt(l,l.max*.1);pop(l,'Backlash','#ff7080');await wait(900)}
/* the thinking of the dolls */
function plan(u){const D=[...reach(u).values()],acts=[{},...skills(u).filter(q=>SP[q].mp<=u.mp).map(sp=>({sp}))];let best=null;const near=(x,z)=>Math.min(99,...B.units.filter(v=>alive(v)&&!v.eaten&&foe(u,v)).map(v=>cheb(x,z,v.x,v.z)));
 for(const e of D){const tile=B.map.t[e.z][e.x],pen=(tile=='B'||tile=='C'||tile=='S'?5:0)+e.c*.1-B.map.h[e.z][e.x]*.6;for(const act of acts){const s=act.sp?SP[act.sp]:null;for(const[x,z]of targets({...u,__p:u},act,e.x,e.z)){const v=x==e.x&&z==e.z?u:at(x,z);let sc=0;const val=(a)=>{const o=odds(u,a,act,e.x,e.z),d=s&&s.pct?a.max*s.pct:o.dmg*(s&&s.hits||1);let q=Math.min(d,a.hp)*o.hit/100+(d>=a.hp?18*o.hit/100:0);if(a.kind=='luke'||a==B.key)q*=1.25;if(s&&s.st&&!a.st[s.st[0]])q+=(s.st[0]=='stringbound'?14:s.st[0]=='skip'?11:8)*s.st[2];return q};
   if(s&&s.k=='ally')sc=v?Math.min(v.max-v.hp,u.mag*s.heal)*.9+(s.cure?Object.keys(v.st).length*4:0)-4:0;else if(s&&s.k=='self')sc=B.units.filter(a=>alive(a)&&a!=u&&a.side==sideOf(u)&&!a.st.strong&&cheb(a.x,a.z,e.x,e.z)<=2).length*8;else if(s&&s.born)sc=B.units.filter(a=>alive(a)&&a.temp&&a.side==sideOf(u)).length<2?15:0;else if(s&&s.leak)sc=near(x,z)<2?5:0;else if(s&&s.claim)sc=40;else if(s&&s.wear)sc=u.wear?0:6;else if(s&&s.pull)sc=v.st.skip?0:12;else if(s&&s.turn)sc=2;else if(s&&s.area){for(const a of B.units)if(alive(a)&&!a.eaten&&foe(u,a)&&cheb(a.x,a.z,x,z)<=1)sc+=val(a)}else if(v)sc=val(v)+(s&&s.eat?12:0);
   if(s&&s.mp)sc-=1;sc-=pen;if(!best||sc>best.sc)best={sc,e,act,x,z}}}}
 if(!best||best.sc<1){let m=null;for(const e of D){const q=near(e.x,e.z)*10+e.c*.1+(B.map.t[e.z][e.x]=='.'?0:1);if(!m||q<m.q)m={q,e}}return{e:m.e}}return best}
async function auto(u){if(!alive(u)||u.eaten)return;const p=plan(u);GX_focus(u);await walk(u,p.e);if(p.act&&!over())await perform(u,p.act,p.x,p.z);u.done=1}
const GX_focus=u=>{B.focus=u};
/* phases */
function canAct(u){if(!alive(u)||u.eaten)return false;if(u.st.skip){say(`${u.n} is held.`);return false}if(u.st.lock&&u.st.lock%2==0){pop(u,'Locked','#f0b0b8');return false}return true}
async function phase(side){B.side=side;for(const u of B.units){if(u.side!=side)continue;u.done=!canAct(u);u.moved=u.free=0;u.defend=0;if(u.regen&&alive(u)&&!u.eaten)heal(u,u.max*u.regen)}ui.banner(side?'Enemy Phase':'Player Phase');await wait(850);
 const bound=B.units.filter(u=>u.side==side&&!u.done&&u.st.stringbound);
 for(const u of bound)if(side==0){u.flip=1;say(`Something else moves ${u.n}.`);await auto(u);u.flip=0;if(over())return}
 if(side==0)await manual(B.units.filter(u=>u.side==0&&!u.done));
 else for(const u of[...B.units]){if(over())return;if(u.side!=1||u.done||!alive(u))continue;if(u.st.stringbound){u.flip=1;say(`${u.n} is on your strings.`);await manual([u]);u.flip=0;u.done=1}else await auto(u)}
 if(over())return;
 for(const u of[...B.units]){if(u.side!=side||!alive(u))continue;if(u.eaten){hurt(u,u.eaten.mag*.8);if(!u.husk&&--u.eatT<0){const w=u.eaten.n;spit(u);say(`${w} lets ${u.n} go.`)}continue}
  if(u.st.unraveling)hurt(u,u.max*.07);if(u.husk)continue;const t=B.map.t[u.z][u.x];for(const k in u.st)if(k!='bleed'&&--u.st[k]<=0)delete u.st[k];if(t=='B')put(u,'unraveling',2);if(t=='C')put(u,'exposed',2);if(t=='S')hurt(u,9);if(u.husk)continue;if(u.wear&&--u.wear.t<=0)u.wear=null;if(u.temp&&--u.temp<=0){if(u.kind=='minion'){const s={sp:'burst'};await perform(u,s,u.x,u.z)}else{u.husk=u.gone=1;gore(u,12)}}if(over())return}
 if(side==0){const l=luke();if(B.eyes){l.crack=Math.min(4,l.crack+.5);if(++B.eyesT>1)put(l,'bleed',1)}if(B.vessel&&--B.vessel<=0){say('The dolls claim him.');l.crack=4;await wait(1200);l.husk=1;return}if(B.limit&&B.turn>=B.limit)B.end='time'}}
async function fight(n){const f=FIGHTS[n],map=buildMap(f.map);B={n,map,units:[],pops:[],bits:[],turn:1,limit:f.limit,eyes:0,eyesT:0,fallen:0,vessel:0,fused:0,bag:{...P.bag},items:{...P.items},side:0,log:''};
 const l=unit({kind:'luke',side:0,x:f.luke[0],z:f.luke[1],lv:P.luke.lv,xp:P.luke.xp});B.units.push(l);P.team.filter(r=>r.out&&!r.down&&!r.lost).slice(0,3).forEach((r,i)=>B.units.push(unit({kind:r.kind,ref:r,side:0,x:f.spots[i][0],z:f.spots[i][1],lv:r.lv,xp:r.xp,stage:r.stage,jew:[...r.jew]})));
 for(const[kind,x,z,lv,shell,key]of f.foes){const u=unit({kind,side:1,x,z,lv,shell:shell||0});u.max=u.hp=Math.round(u.max*(f.hard||1));B.units.push(u);if(key)B.key=u;if(shell)u.n2=u.n}for(const u of B.units){u.dx=0;u.dz=0;const c=u.side?f.luke:f.foes[0].slice(1,3);faceTo(u,c[0],c[1]);if(!u.dx&&!u.dz)u.dx=1}
 ui.fight(true);let r;while(!(r=over())){await phase(0);if((r=over()))break;await phase(1);B.turn++}
 if(r!='won'){B.units.forEach(u=>{if(u.side==0){u.husk=1}});B.eyes=0;B.dark=1;await ui.end(r=='time'?'The turns have run out.':'The Eyes go dark.','Again');return false}
 for(const u of B.units){if(u.kind=='luke'){P.luke.lv=u.lv;P.luke.xp=u.xp||0}else if(u.ref){Object.assign(u.ref,{lv:u.lv,xp:u.xp||0,stage:u.stage,jew:u.jew,down:u.husk?1:0});if(u.claimed)u.ref.lost=1}}
 for(const r of[P.luke,...P.team])for(r.xp=(r.xp||0)+80;r.xp>=100;r.xp-=100)r.lv++;
 P.bag=B.bag;P.items=B.items;P.luke.w=l.w;for(const j of f.gain.j)P.bag[j]++;for(const i of f.gain.i)P.items[i]++;if(f.gain.acc)P.accs.push(f.gain.acc);await ui.end(B.key?`${B.key.n} is unraveled.`:'Every one of them is unraveled.','Go on',f.gain);return true}

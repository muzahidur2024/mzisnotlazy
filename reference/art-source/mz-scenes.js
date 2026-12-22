/* ---------- video 1: I'm not ignoring you ---------- */
const [h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,h10,h11,h12,h13,h14]=TIMING.lines.map(l=>l[0]),END=TIMING.end;
const HX=180,HY=424;
const items=[];   // every sticker: slaps on at a, drops away at b
const st=(id,art,x,y,rot,a,b,o={})=>{items.push({id,x,y,rot,a,b,...o});return G(id,art)};
const tag=(s,z,bg,fg,o={})=>{const w=mw(s,z)+z*1.1;return P(`<path d="M${-w/2},${-z*.72} L${w/2-3},${-z*.82} L${w/2},${z*.74} L${-w/2+4},${z*.8}Z" fill="${bg}"/>`,{tear:o.tear??4,rim:2.6})+T(0,z*(BN?.3:.36),z,s,fg)};
const msg=(s,me)=>{const w=mw(s,15)+24;return P(I(`M${-w/2+8},-14 L${w/2-8},-14 Q${w/2},-14 ${w/2},-6 L${w/2},7 Q${w/2},15 ${w/2-8},15 L${-w/2+20},15 L${-w/2+6},24 L${-w/2+8},15 Q${-w/2},15 ${-w/2},7 L${-w/2},-6 Q${-w/2},-14 ${-w/2+8},-14Z`,me||'#fff',2.4),{rim:2.6,tear:2,f:1.6})+T(0,BN?5:6,15,s,me===C.aqua?'#fff':C.ink)};
const cloud=(lines,w,h)=>P(I(`M${-w/2+16},${-h/2} L${w/2-16},${-h/2} Q${w/2},${-h/2} ${w/2},${-h/2+16} L${w/2},${h/2-16} Q${w/2},${h/2} ${w/2-16},${h/2} L${-w/2+16},${h/2} Q${-w/2},${h/2} ${-w/2},${h/2-16} L${-w/2},${-h/2+16} Q${-w/2},${-h/2} ${-w/2+16},${-h/2}Z M8,${h/2+9} a7,6 0 1 0 .1,0 M4,${h/2+25} a4,3.5 0 1 0 .1,0`,'#fff',2.8),{rim:3,tear:2,f:2})+lines.map((_,i)=>`<text id="wl${i}" x="${-w/2+16}" y="${-h/2+24+i*20}" font-size="15.5" fill="${C.ink}"></text>`).join('');
const phoneArt=lit=>I('M-14,-24 Q-14,-28 -10,-28 L10,-28 Q14,-28 14,-24 L14,22 Q14,26 10,26 L-10,26 Q-14,26 -14,22Z','#120B2C',2.8)+`<rect x="-10.5" y="-23" width="21" height="43" rx="2" fill="${lit?'#6FF0E2':'#2A2350'}"/>`;
const plate=P(`<ellipse cx="0" cy="6" rx="40" ry="15" fill="#fff" stroke="${C.ink}" stroke-width="3"/><ellipse cx="0" cy="4" rx="28" ry="9" fill="#EFE6D8" stroke="${C.ink}" stroke-width="2"/>`+I('M-20,2 Q-16,-15 0,-14 Q17,-15 20,2 Q0,10 -20,2Z','#FFE9A8',2.6)+I('M-6,-6 L-2,-8 M4,-5 L8,-7 M-11,0 L-7,-2 M10,1 L13,-1 M0,0 L3,-2','none',2),{rim:3.4,tear:2,f:2});
const cal=P(I('M-34,-34 L34,-34 L34,38 L-34,38Z','#fff',3)+I('M-34,-34 L34,-34 L34,-15 L-34,-15Z',C.pink,3)+I('M-18,-41 L-18,-28 M18,-41 L18,-28','none',4)+[0,1,2].map(r=>[0,1,2,3].map(c=>`<rect x="${-26+c*14}" y="${-7+r*14}" width="9" height="8" rx="2" fill="#D9CFE8"/>`).join('')).join('')+`<circle cx="6.5" cy="11" r="11" fill="${C.gold}" stroke="${C.pink}" stroke-width="3.4"/>`,{rim:3.4,tear:2,f:2});
const cake=P(I('M-20,18 L-20,0 Q-20,-6 -14,-6 L14,-6 Q20,-6 20,0 L20,18Z','#F7A6C4',2.8)+I('M-20,3 Q-14,10 -8,3 Q-2,10 4,3 Q10,10 20,2','none',2.4)+I('M0,-6 L0,-16','none',4)+`<path d="M0,-28 Q6,-20 0,-16 Q-6,-20 0,-28Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/>`,{rim:3,tear:2,f:2});
const FR=[{skin:'#9A6238',hair:'#2b1622',long:1,top:C.aqua},{skin:'#E9B07C',hair:'#211848',top:C.pink},{skin:'#7A4A2C',hair:'#170d30',top:'#9A7BE8'},{skin:'#E9B07C',hair:'#4a2630',long:1,top:'#FF8A4D'}];
const bust=(o,f)=>P(I('M-40,96 C-60,100 -66,118 -68,140 L68,140 C66,118 60,100 40,96 L16,84 L-16,84Z',o.top,4)+I('M-13,40 L13,40 L15,96 L-15,96Z',shade(o.skin,.84),3)+head({...o,face:f}),{rim:8,tear:5,f:2,sh:5});
const caps=[];
function cap(i,s,y,t0,t1,bg,fg){const z=Math.min(BN?20:19.5,19.5*300/mw(s,19.5));caps.push({k:'k'+i,y,t0,t1});return G('k'+i,tag(s,z,bg,fg,{tear:4}))}

function build(){
  const X=S.x,room=D('M12,116 L120,110 L226,116 L348,111 L345,300 L349,440 L344,590 L230,586 L120,592 L14,587 L17,440 L11,300Z',C.night,{tear:10,rim:4,f:7})
    +D('M17,384 L343,382 L342,584 L230,580 L120,586 L19,581Z',C.floor,{tear:5,rim:1.6,sh:0})
    +P(I('M34,150 L106,148 L106,236 L34,238Z','#16264F',3.4)+I('M70,149 L70,237 M34,193 L106,192','none',3.4)+`<circle cx="89" cy="169" r="9.5" fill="#F6E6A6" stroke="${C.ink}" stroke-width="2.4"/>`,{rim:4,tear:2,f:2})
    +P(I('M272,158 L334,156 L336,384 L272,384Z','#6A45BE',3.4)+I('M283,172 L324,171 L324,254 L283,255Z M283,270 L324,270 L324,370 L283,370Z','none',2.4)+`<circle cx="280" cy="270" r="4.5" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/>`,{rim:4,tear:2,f:2});
  const hold=sleeveS('M-47,-68 Q-70,-30 -30,-36 L-8,-44',C.gold)+I('M-10,-54 Q4,-58 8,-48 Q6,-35 -10,-35Z',C.skin,2.6)+sleeveS('M47,-68 Q70,-30 42,-34 L6,-30',C.gold)+I('M8,-40 Q-8,-42 -10,-32 Q-8,-21 8,-21Z',C.skin,2.6);
  const blanket=I('M-72,8 C-84,-34 -70,-84 -38,-88 Q-20,-70 0,-70 Q20,-70 38,-88 C70,-84 84,-34 72,8Z',C.aqua,3)+I('M-38,-88 Q0,-58 38,-88 M-46,-50 Q-40,-24 -48,0 M44,-46 Q40,-20 50,2 M-6,-50 Q0,-24 -8,2','none',2.2);
  const hero=G('hero',P(G('bodyG',legsArt(C.gold,C.jean)+G('armHug',hugArt(C.gold,C.skin))+G('armHold',hold+G('ph',at(0,-52,.86,phoneArt(1),0))))+G('blank',blanket)
     +G('head',head({})+G('face','')+`<path id="tuftB" fill="none" stroke="${C.ink}" stroke-width="8.6" stroke-linecap="round"/><path id="tuft" fill="none" stroke="${C.pink}" stroke-width="4.8" stroke-linecap="round"/>`),{rim:5,tear:4,f:2,sh:4,box:'-125,-250,250,280'}));
  const fr=[[52,244,.42],[308,244,.42],[50,356,.42],[310,356,.42]];
  const under=st('say1',msg(X.say[0]),104,192,-4,.45,h1-.05)+st('say2',msg(X.say[1]),291,250,3,1.1,h1-.05)+st('say3',msg(X.say[2]),288,318,-3,1.75,h1-.05)
    +X.msgs.map((m,i)=>st('m'+i,msg(m),[72,284,68,290,62][i],[262,176,306,236,352][i],[-4,3,3,-3,-2][i],h2+.1+i*.34,h4-.35)).join('')
    +st('typ',P(I('M-22,-13 L22,-13 Q28,-13 28,0 Q28,13 22,13 L-22,13 Q-28,13 -28,0 Q-28,-13 -22,-13Z',C.gold,2.4),{rim:2.6,tear:2,f:1.6})+[0,1,2].map(i=>`<circle id="dot${i}" cx="${-11+i*11}" cy="0" r="3.6" fill="${C.ink}"/>`).join(''),286,300,2,h3+.05,h3+1.0,{pop:1})
    +st('cal',cal,64,292,-7,h4+.05,h5-.05)+st('cake',cake,300,310,6,h4+.55,h5-.05)
    +`<path id="lnkB" fill="none" stroke="${C.white}" stroke-width="8" stroke-linecap="round" pathLength="1"/><path id="lnk" fill="none" stroke="${C.pink}" stroke-width="4.6" stroke-linecap="round" pathLength="1"/>`
    +st('grr',tag(X.grr,17,C.gold,C.ink),76,300,-8,h5+.55,h6-.4);
  const over=st('plate',plate,292,408,0,h5+.05,h6-.35)
    +st('cloud',cloud(X.reply,236,82),180,166,-1,h6+.05,h8-.5)
    +X.days.map((d,i)=>st('d'+i,tag(d,i===2?30:22,i===2?C.pink:C.cream,i===2?'#fff':C.ink),[92,180,268][i],[176,160,174][i],[-7,3,-4][i],h7-.1+i*.3,h8-.5)).join('')
    +st('kn1',tag(X.knock,25,C.gold,C.ink),286,182,6,h8+.75,h10-.45)+st('kn2',tag(X.knock,30,C.pink,'#fff'),276,232,-5,h8+1.2,h10-.45)
    +st('zz',tag(X.zzz,22,C.cream,C.ink),92,224,-8,h9+1.25,h10-.45)
    +st('bad',tag(X.bad[0],44,C.pink,'#fff',{tear:6}),172,142,-4,h11,h12-.45,{stamp:1})+st('bad2',tag(X.bad[1],44,C.ink,C.gold,{tear:6}),184,205,2,h11+.36,h12-.45,{stamp:1})
    +fr.map(([x,y,s],i)=>st('f'+i,G('fa'+i,bust(FR[i],['guilt','shut','crack','zone'][i]))+G('fb'+i,bust(FR[i],['ok','hope','ok','ok'][i])),x,y,[-5,5,4,-4][i],h12+.1+i*.22,99,{s})).join('')
    +st('hug',(()=>{const w=Math.max(mw(X.final[0],24),mw(X.final[1],30))+40;return P(I(`M${-w/2+12},-36 L${w/2-12},-38 Q${w/2},-38 ${w/2},-26 L${w/2},26 Q${w/2},38 ${w/2-12},38 L16,38 L2,56 L-6,38 L${-w/2+12},38 Q${-w/2},38 ${-w/2},26 L${-w/2},-24 Q${-w/2},-36 ${-w/2+12},-36Z`,C.aqua,3.4),{rim:4,tear:2.4,f:2})+T(0,-8,24,X.final[0],'#fff')+T(0,24,30,X.final[1],'#fff')})(),180,154,-1.5,h14,99);
  const E=TIMING.lines.length,Y1=478,Y2=514;let ks='';
  S.lines.forEach((s,i)=>{const pair=i<12?i%2:i-12,last=i<12?h(i-pair+2)-.12:i===14?99:h14-.12;
    if(i===14)return;ks+=cap(i,s,pair?Y2:Y1,TIMING.lines[i][0]-.06,last,pair?(i===13?C.gold:C.pink):C.cream,pair&&i!==13?'#fff':C.ink)});
  ks+=cap(14,X.send,Y1+18,h14+1.1,99,C.gold,C.ink);
  const big=(id,ws,cy,z,t0)=>{const o=ws.map(w=>mw(w[0],z)+18),tot=o.reduce((a,b)=>a+b)+4*(ws.length-1);let x=180-tot/2;return ws.map(([s,c],i)=>{const cx=x+o[i]/2;x+=o[i]+4;return st(id+i,P(`<path d="M${-o[i]/2},${-z*.62} L${o[i]/2-3},${-z*.72} L${o[i]/2},${z*.64} L${-o[i]/2+4},${z*.7}Z" fill="${C[c]}"/>`,{tear:5,rim:2.8})+T(0,z*(BN?.3:.36),z,s,FG[c]),cx,cy+(i%2?2:-2),[-2.5,2][i%2],t0+i*.13,h2-.35,{first:t0<0,fly:1})}).join('')};
  document.getElementById('stage').innerHTML=`<rect x="-20" y="-20" width="400" height="680" fill="${C.page}"/><g style="mix-blend-mode:multiply">${R(-20,-20,400,680,'#fff',{rim:0,tear:0,sh:0,f:0})}</g>`
    +room+under+hero+over+big('ttl',S.title[0],80,S.tz,-1)+big('ttm',S.title[1],80+S.tz*1.32,S.tz,-1)+st('strip',tag(S.title.flat().map(w=>w[0]).join(' '),17,C.purple,'#fff',{tear:3}),180,90,-1,h2-.15,99)+ks;
  tear();const hf=document.querySelector('#hero .pc').getAttribute('filter').slice(5,-1);document.getElementById(hf).querySelectorAll('.b').forEach(f=>f.dataset.live=1);
}
const h=i=>TIMING.lines[i][0];

function seek(t){
  const step=Math.floor(t*12+1e-6),k=Math.floor(step/4)%3;filt.filter(f=>f.dataset.live).forEach(f=>f.setAttribute('seed',+f.dataset.i+k*700));
  // stickers
  items.forEach((q,i)=>{const on=t>=q.a&&t<q.b+.45;show(q.id,on);if(!on)return;
    const a=q.first?1:pr(t,q.a,q.stamp?.17:.2),d=Math.max(0,t-q.b),s=(q.s||1)*(q.stamp?1+1.3*(1-out(a)):q.fly?1+.4*(1-out(a)):Math.max(.01,back(a)));
    const wob=q.id.startsWith('tt')&&t<h1?Math.sin(step*.55+i)*.9:0;
    if(q.fly)set(q.id,q.x,q.y-d*d*900,q.rot+wob,s);
    else if(q.pop)set(q.id,q.x,q.y,q.rot,s*(1-pr(t,q.b,.16))+.001);
    else set(q.id,q.x+(rnd(i)-.5)*d*90,q.y+d*d*1900-(d>0?Math.min(d,.1)*120:0),q.rot+(rnd(i+7)-.5)*d*260,s)});
  [0,1,2].forEach(i=>$('dot'+i).setAttribute('cy',-3*Math.max(0,Math.sin(step*.9-i*1.1))));
  // the reply he only wrote in his head
  let n=Math.floor(pr(t,h6+.25,h7-h6-.45)*S.x.reply.reduce((a,l)=>a+seg(l).length,0));S.x.reply.forEach((l,i)=>{const c=seg(l);$('wl'+i).textContent=c.slice(0,Math.max(0,n)).join('');n-=c.length});
  $('cloud').style.opacity=t>h7?1-.45*pr(t,h7,.6):1;

  // face, one feeling per half line
  const look=(x,y)=>{const m=Math.hypot(x-HX,y-312)||1;return[(x-HX)/m*5,(y-312)/m*5]};
  const peek=t>=h9+1.75&&t<h9+2.3,arrive=h14+.12;
  let [mood,px,py]=t<h1?['mask',0,0]:t<h2-.15?['hurt',0,2]:t<h3?['look',...look(...[[72,262],[284,176],[68,306],[290,236],[80,350]][cl(Math.floor((t-h2-.1)/.34),0,4)])]:t<h4-.2?['zone',0,3]
    :t<h5?['focus',0,0]:t<h5+.55?['look',...look(292,408)]:t<h6-.2?['guilt',0,3]:t<h7?['race',...[[-3,-4],[3,-4],[0,-5],[4,-2]][Math.floor(t*4)%4]]:t<h8-.25?['crack',0,-3]
    :t<h8+.75?['hope',4.6,-1]:t<h9?['panic',5,-1]:t<h10-.2?['sleep',0,0]:t<h11?['guilt',-3,4]:t<h12+.1?['shut',0,3]:t<h13+.3?['cry',0,3]:t<h14-.2?['look',0,4.5]:t<arrive+.7?['hope',0,-4]:t<arrive+1.7?['crack',0,-3]:['ok',0,-2];
  const blink=[1.5,h1+.6,h3+.7,h6-.1,h8+.35,h11+1.6,h13+.2,h14+2.6,h14+3.7].some(b=>t>=b&&t<b+.17),nose=I('M-1,13 Q7,18 1,22','none',2.6);
  const hushL=I('M-33,6 Q-21,14 -9,6','none',3.8),hushR=I('M9,6 Q21,14 33,6','none',3.8);
  $('face').innerHTML=mood==='sleep'?(t<h9+.3?face('panic',{px:3,py:0,k:step}):nose+hushL+(t<h9+.75||peek?`<g>${face('look',{px:4,py:-1,k:0}).match(/<clipPath[\s\S]*?stroke-width="2.2"\/>/g)[1]}</g>`:hushR)+I('M-14,-14 Q-22,-17 -32,-13 M14,-14 Q22,-17 32,-13','none',5)+I('M-6,37 Q0,34 6,37','none',3))
    :blink?nose+hushL+hushR+I('M-10,38 Q0,33 10,38','none',3.2):face(mood,{px,py,k:step,l:6+20*out(pr(t,h12+.1,.8))});
  const phone=(t>=h2-.1&&t<h3+1.05)||(t>=h13&&t<99);show('armHold',phone);show('armHug',!phone);
  const bl=out(pr(t,h9+.2,.35))-out(pr(t,h10-.35,.3));show('blank',bl>0);$('blank').setAttribute('transform',`translate(0 ${(1-bl)*70})`);
  const sink=t>=h11?(pr(t,h11+.05,.12)*5+pr(t,h11+.41,.12)*7)*(1-out(pr(t,arrive+.7,.8))):0,start=pr(t,h8+.75,.12)*(1-pr(t,h8+1.05,.3))*7,sob=mood==='cry'&&step%6<2?2.2:0,sigh=t>arrive+1.7?Math.sin(pr(t,arrive+1.7,1.3)*Math.PI)*-4:0;
  const br=Math.sin(t*1.7)*.01;set('hero',HX,HY,0,1,1+br-sink*.004);
  const tilt={mask:3,hurt:-3,look:px*1.1,zone:-4,focus:2,guilt:-7,race:px*.8,crack:-3,hope:px>2?6:0,panic:5,sleep:-9,shut:0,cry:-4,ok:4}[mood];
  set('head',0,HY0+sink-start+sob+sigh+Math.sin(t*1.7)*.8,tilt,HZ);
  // hair thread: bends to the cold plate, then lets go
  const w=Math.sin(step*.5)*1.2,sad=mood==='race'||mood==='panic'||mood==='focus'||mood==='ok'?0:11,td=`M2,-104 C${-7+w},-116 ${14+w},-${126-sad} ${9+w},-${114-sad*.5} C${4+w},-${107-sad*.3} ${-5+w},-${128-sad} ${12+w},-${135-sad*1.5}`;
  $('tuft').setAttribute('d',td);$('tuftB').setAttribute('d',td);
  const g=io(pr(t,h5+.15,.55))*(1-pr(t,h6-.55,.25));['lnk','lnkB'].forEach(q=>{show(q,g>0);$(q).setAttribute('d',`M188,212 C214,176 262,232 252,290 S262,372 284,386`);$(q).setAttribute('stroke-dasharray',`${g} 2`)});
  FR.forEach((_,i)=>{const up=t>arrive+.5+i*.18;show('fa'+i,!up);show('fb'+i,up)});
  caps.forEach(c=>{const on=t>=c.t0&&t<c.t1;show(c.k,on);if(on)set(c.k,180,c.y,c.y<500?-1:1,1+.18*(1-out(pr(t,c.t0,.16))))});
}
window.ready=(async()=>{const all='Aa'+JSON.stringify(S);const got=await Promise.all(['Grandstander','Baloo Da 2'].map(f=>document.fonts.load(`800 40px "${f}"`,all)));await document.fonts.ready;build();seek(0);return got.every(g=>g.length>0)})();
if(!QS.has('render'))ready.then(()=>{const s=performance.now();(function f(){seek(((performance.now()-s)/1000)%END);requestAnimationFrame(f)})()});

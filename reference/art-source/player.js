/* shared player: needs SHOTSX, HITX, BIG, OVER, LABELS from the video's own scenes file */
SHOTS.splice(0,99,...SHOTSX);let hits=HITX;
const warpA=(m,t)=>m?warp(m,t):t;
if(BN){ // same shots, moved to the Bangla recording
 const HQ=[[41.75,256,336,1.6,0],[42.05,180,290,1.04,0,'back'],[44.85,180,290,1.17,0,'lin']],at=(n,te)=>n==='hq'?HQ:SHOTSX.filter(q=>q[1]===n&&(n==='flats'||q[0]<=te+.01)).pop()[2];
 SHOTS.splice(0,99,...CUTR.map(([a,n,m,w])=>[a,n,at(n,m[0][1]),w,m]));
 const inv=h=>{for(const[,n,m]of CUTR)if(!/flats|hq/.test(n))for(let i=0;i<m.length-1;i++)if(h>=m[i][1]-.001&&h<m[i+1][1])return m[i][0]+(h-m[i][1])/(m[i+1][1]-m[i][1])*(m[i+1][0]-m[i][0])};
 hits=hits.map(inv).filter(h=>h!=null)}
HITS.splice(0,99,...hits);
const USED=[...new Set(SHOTS.map(s=>s[1]))];Object.keys(SET).forEach(n=>{if(!USED.includes(n)&&n!=='bath')delete SET[n]});
build=function(){
  const words=TIMING.map((c,i)=>{const big=BIG(c[0][1]),z0=big?30:25,gap=z0*.48,ws=c.map(w=>mw(w[0],z0)),tot=ws.reduce((a,b)=>a+b,0)+gap*(c.length-1),s=Math.min(1,(big?284:268)/tot);let x=-tot/2;const h=big?25:20;
    return G('cp'+i,`<g transform="scale(${s})">${P(`<path d="M${-tot/2-15},${-h} L${tot/2+12},${-h-2} L${tot/2+15},${h} L${-tot/2-11},${h+2}Z" fill="${big?C.gold:C.cream}"/>`,{tear:5,rim:3,f:3})+c.map((w,j)=>{const cx=x+ws[j]/2;x+=ws[j]+gap;return`<g transform="translate(${cx} ${BN?8:9})"><g id="w${i}_${j}"><text font-size="${z0}" text-anchor="middle" fill="${w[3]?(big?'#C4124F':C.pink):C.ink}">${w[0]}</text></g></g>`}).join('')}</g>`)}).join('');
  $('stage').innerHTML='<defs><clipPath id="wipe"><path id="wipeP"/></clipPath></defs>'+G('world',USED.map(n=>G('s_'+n,`<g id="c_${n}">${SET[n].a()}</g>`)).join('')+G('edge',`<path id="edP" fill="none" stroke="#2a1a10" stroke-opacity=".25" stroke-width="20"/><path id="edW" fill="none" stroke="#FFFDF6" stroke-width="11" stroke-linejoin="round"/>`))
   +G('over',OVER()+words
   +G('wm',`<g opacity=".92">${P(`<path d="M-19,-13 L18,-15 L20,13 L-17,15Z" fill="${C.ink}"/>`+T(0,6.5,18,'Mz',C.gold),{rim:2.4,tear:2.4,f:1,sh:1.5})}</g>`));
  tear();document.querySelectorAll('.pc').forEach(g=>{if(g.dataset.b)document.getElementById(g.getAttribute('filter').slice(5,-1)).querySelectorAll('.b').forEach(b=>b.dataset.live=1)});filt=filt.filter(f=>f.dataset.live);
};
seek=function(t){
  const k=Math.floor(t*12+1e-6),tc=k/12+1e-4,sd=Math.floor(k/4)%3;if(seek.sd!==sd){seek.sd=sd;filt.forEach(f=>f.setAttribute('seed',+f.dataset.i+sd*700))}
  let n=SHOTS.length-1;while(n&&t<SHOTS[n][0])n--;const s=SHOTS[n],pv=SHOTS[n-1],wp=s[3]?pr(t,s[0],.3):1,live=wp<1&&pv[1]!==s[1]?[pv,s]:[s];
  USED.forEach(q=>show('s_'+q,live.some(l=>l[1]===q)));if(top_!==s[1]){$('world').insertBefore($('s_'+s[1]),$('edge'));top_=s[1]}
  const last=HITS.filter(h=>h<=t).pop()??-9,hit=t-last<.5?Math.exp(-(t-last)*13):0;
  live.forEach(l=>{const te=warpA(l[4],t);let[x,y,z,r]=camAt(l[2],te);z*=1+hit*.05;$('c_'+l[1]).setAttribute('transform',`translate(${180+Math.sin(t*90)*hit*5} ${290+Math.cos(t*70)*hit*5}) rotate(${r||0}) scale(${z}) translate(${-x} ${-y})`);SET[l[1]].u(warpA(l[4],l===s?Math.max(tc,s[0]):Math.min(tc,s[0]-.001)),k)});
  show('edge',wp<1);USED.forEach(l=>$('s_'+l).removeAttribute('clip-path'));
  if(wp<1){const d=n%2?1:-1,ex=d>0?-30+io(wp)*420:390-io(wp)*420,pts=JAG.map((j,i)=>`${(ex+j+(i-22)*2.2).toFixed(1)},${(-20+i*16).toFixed(1)}`);$('wipeP').setAttribute('d',`M${d>0?-80:440},-20 L${pts.join(' L')} L${d>0?-80:440},668Z`);$('s_'+s[1]).setAttribute('clip-path','url(#wipe)');['edP','edW'].forEach(i=>$(i).setAttribute('d','M'+pts.join(' L')))}
  const H=(id,x,y,r,a,b)=>{const on=t>=a&&t<b+.25;show(id,on);if(on){const q=pr(t,b,.25);set(id,x,y-q*q*160,r,a<0?1:Math.max(.01,back(pr(t,a,.22))))}};
  const E=BN?warp(s[4],t):t,In=n=>s[1]===n;LABELS(t,E,In,H);set('wm',326,89,3,1);
  TIMING.forEach((c,i)=>{const a=c[0][1]-.05,nx=TIMING[i+1]?TIMING[i+1][0][1]-.05:99,b=Math.min(nx,c.at(-1)[2]+.45),on=t>=(i?a:0)&&t<b;show('cp'+i,on);if(!on)return;set('cp'+i,178,494,i%2?-1:1,1+.12*(1-out(pr(t,a,.14))));
    c.forEach((w,j)=>{const p=pr(t,w[1]-.04,.13);$('w'+i+'_'+j).setAttribute('transform',`scale(${p>0?1+(w[3]?.15:.07)*Math.sin(p*Math.PI):1})`);$('w'+i+'_'+j).style.opacity=p>0||c.length===1?1:.16})});
};
window.ready=(async()=>{const all='AaMz’0123456789!?.';const got=await document.fonts.load(`800 40px "${BN?'Baloo Da 2':'Grandstander'}"`,all+JSON.stringify(TIMING)+Object.values(TR).join(''));if(BN)await document.fonts.load('800 40px "Grandstander"',all);await document.fonts.ready;build();seek(0);return got.length>0})();
if(!QS.has('render'))ready.then(()=>{const s=performance.now();(function f(){seek(((performance.now()-s)/1000)%FIN);requestAnimationFrame(f)})()});

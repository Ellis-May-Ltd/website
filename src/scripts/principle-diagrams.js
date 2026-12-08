// Draws the diagram beside each principle in About me and links it to its slider.
// The markup (an empty <svg data-diagram> and a range input) comes from src/lib/rehype-principles.mjs.
//
// Each diagram is a function of t, from 0 (before) to 1 (after), and returns SVG markup. Colours come
// from classes styled in src/styles/global.css (the brand tokens): fN/sN navy, fB/sB blue, fS/sS stone,
// fW/sW white, fG/sG grey. Blue is kept to small accents.

const L=(a,b,t)=>a+(b-a)*t, cl=x=>x<0?0:x>1?1:x;
const sm=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)};
const R=seed=>{let s=seed;return()=>(s=s*16807%2147483647)/2147483647};
const f=n=>Math.round(n*10)/10, o2=n=>Math.round(cl(n)*100)/100;
const blur=(id,v)=>`<defs><filter id="${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${f(v)}"/></filter></defs>`;
const tick=(x,y,s,o)=>`<path d="M${f(x-s*.45)} ${f(y)}l${f(s*.3)} ${f(s*.3)} ${f(s*.6)} ${f(-s*.6)}" class="sW" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="${o2(o)}"/>`;
const box=(x,y,rot,o=1,w=36,h=18)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" opacity="${o2(o)}"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="4" class="fW sN" stroke-width="1.5"/><rect x="${-w/2+8}" y="-1.5" width="${w-16}" height="3" rx="1.5" class="fS"/></g>`;
const elbow=(a,b,c1,c2)=>`M${f(a[0])} ${f(a[1])}C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(b[0])} ${f(b[1])}`;
const person=(x,y,o)=>`<g opacity="${o2(o)}" class="fN"><circle cx="${f(x)}" cy="${f(y-5)}" r="4"/><path d="M${f(x-7)} ${f(y+7)}a7 7 0 0 1 14 0z"/></g>`;

const DRAW={
untangle(t,k){
 const r=R(7),e=sm(t,.05,.85),b=4*(1-sm(t,0,.75));
 const lanes=[50,130,210],col=i=>40+i*80;
 const T=[[0,0],[1,1],[1,2],[2,2],[1,3],[0,4],[1,5]].map(([l,c])=>[col(c),lanes[l]]);
 const all=[...T,...[1,2,3,4,5].map(i=>T[i])];
 const M=all.map(()=>[60+r()*360,30+r()*200]),rot=all.map(()=>(r()-.5)*50);
 const P=all.map((p,i)=>[L(M[i][0],p[0],e),L(M[i][1],p[1],e)]);
 const E=[[0,1],[1,2],[1,3],[2,4],[3,4],[4,5],[5,6]],X=[[7,2],[8,9],[9,0],[10,6],[11,3],[2,11],[5,8],[6,1],[4,0]];
 const edge=([i,j])=>{const a=P[i],c=P[j],mx=(a[0]+c[0])/2,d=[(r()-.5)*180,(r()-.5)*180,(r()-.5)*180,(r()-.5)*180];
  return elbow(a,c,[L(a[0]+d[0],mx,e),L(a[1]+d[1],a[1],e)],[L(c[0]+d[2],mx,e),L(c[1]+d[3],c[1],e)])};
 let s=lanes.map(y=>`<rect x="8" y="${y-36}" width="464" height="72" rx="10" class="fS" opacity="${o2(.45*sm(t,.55,.95))}"/>`).join('');
 s+=blur('b'+k,b)+`<g filter="url(#b${k})">`;
 s+=X.map(p=>`<path d="${edge(p)}" fill="none" class="sG" stroke-width="1.2" opacity="${o2(1-sm(t,.15,.6))}"/>`).join('');
 s+=E.map(p=>`<path d="${edge(p)}" fill="none" class="sN" stroke-width="1.5"/>`).join('');
 for(let i=7;i<12;i++)s+=box(P[i][0],P[i][1],rot[i]*(1-e),1-sm(t,.45,.85));
 P.slice(0,7).forEach((p,i)=>{
  if(i==0)s+=`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="10" class="fW sN" stroke-width="1.5"/>`;
  else if(i==6)s+=`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="10" class="fN"/>`;
  else s+=box(p[0],p[1],rot[i]*(1-e),1,42,20);});
 return s+'</g>';
},
tree(t,k){
 const C=[240,130],root=[240,34],br=[[100,124],[240,124],[380,124]];
 const T=[];br.forEach(p=>{for(let m=-1;m<2;m++)T.push([p[0]+m*40,222])});
 const m0=sm(t,0,.22),g1=sm(t,.24,.42),g2=sm(t,.42,.58),b=3*(1-m0);
 const cx=L(C[0],root[0],g1),cy=L(C[1],root[1],g1),rr=L(84,19,g1);
 const blob=(x,y,r0,amp,ph)=>{let d='';for(let i=0;i<=60;i++){const a=i/60*Math.PI*2,n=Math.sin(3*a+1+ph)*.5+Math.sin(5*a+2+ph)*.3+Math.sin(7*a+ph)*.2,q=r0+amp*n;d+=(i?'L':'M')+f(x+q*Math.cos(a))+' '+f(y+q*Math.sin(a))}return d+'Z'};
 const order=[4,0,7,2,5,8,1,6,3],ev=[],cnt=[0,0,0];
 order.forEach(i=>{ev.push('L'+i);const j=Math.floor(i/3);if(++cnt[j]==3)ev.push('B'+j)});ev.push('R');
 const dn=id=>{const a=.6+ev.indexOf(id)*.03;return sm(t,a,a+.026)};
 const B=br.map(p=>[L(cx,p[0],g1),L(cy,p[1],g1)]);
 const P=T.map((p,i)=>{const q=br[Math.floor(i/3)];return[L(q[0],p[0],g2),L(q[1],p[1],g2)]});
 const curve=(a,c)=>`M${f(a[0])} ${f(a[1])}C${f(a[0])} ${f((a[1]+c[1])/2)} ${f(c[0])} ${f((a[1]+c[1])/2)} ${f(c[0])} ${f(c[1])}`;
 const node=(x,y,rad,d,o=1)=>`<g opacity="${o2(o)}"><circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" class="fW sN" stroke-width="1.5"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" class="fN" opacity="${o2(d)}"/>${tick(x,y,rad*.9,d)}</g>`;
 let s=blur('b'+k,b)+`<g filter="url(#b${k})">`;
 if(g2>0)s+=P.map((p,i)=>`<path d="${curve(br[Math.floor(i/3)],p)}" fill="none" class="sN" stroke-width="1.5" opacity="${o2(g2)}"/>`).join('');
 if(g1>0)s+=B.map(p=>`<path d="${curve([cx,cy],p)}" fill="none" class="sN" stroke-width="1.5" opacity="${o2(g1)}"/>`).join('');
 if(g2>0)s+=P.map((p,i)=>node(p[0],p[1],L(4,13,g2),dn('L'+i),cl(g2*4))).join('');
 if(g1>0)s+=B.map((p,j)=>node(p[0],p[1],L(5,16,g1),dn('B'+j),cl(g1*4))).join('');
 s+=[.9,2.1].map(ph=>`<path d="${blob(cx,cy,rr*.95,rr*.3*(1-m0),ph)}" fill="none" class="sG" stroke-width="1.2" opacity="${o2(1-m0)}"/>`).join('');
 s+=`<path d="${blob(cx,cy,rr,rr*.25*(1-m0),0)}" class="fW sN" stroke-width="${f(L(1.2,2,m0))}"/>`;
 const d=dn('R');s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(rr)}" class="fN" opacity="${o2(d)}"/>`+tick(cx,cy,rr*.9,d);
 return s+'</g>';
},
priorities(t,k){
 const r=R(13),a1=sm(t,.08,.3),e=sm(t,.05,.4),b=3.5*(1-sm(t,0,.3)),m=sm(t,.66,.9),sb=sm(t,.84,1);
 const V=[[.86,.86],[.81,.68],[.64,.59],[.77,.26],[.25,.72],[.41,.29],[.16,.13]];
 const G=([vx,vy])=>[70+vx*390,236-vy*216];
 const slot=i=>66+i*58,fade=o2(1-m);
 let s=`<rect x="265" y="16" width="200" height="110" rx="6" class="fS" opacity="${o2(.6*sm(t,.3,.45)*(1-m))}"/>`;
 s+=`<path d="M60 246H468" fill="none" class="sN" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="408" stroke-dashoffset="${f(408*(1-a1))}" opacity="${fade}"/>`;
 s+=`<path d="M60 246V14" fill="none" class="sB" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="232" stroke-dashoffset="${f(232*(1-a1))}" opacity="${fade}"/>`;
 s+=`<path d="M265 18V242M64 128H466" fill="none" class="sS" stroke-width="1.5" stroke-dasharray="4 5" opacity="${o2(sm(t,.25,.4)*(1-m))}"/>`;
 s+=blur('b'+k,b)+`<g filter="url(#b${k})">`;
 V.forEach((v,i)=>{
  const q=G(v),mx=250+(r()-.5)*110,my=130+(r()-.5)*80;
  const gx=L(mx,q[0],e),gy=L(my,q[1],e),x=L(gx,slot(i),m),y=L(gy,36,m),rad=L(11,10,m);
  const on=sm(t,.4+i*.03,.44+i*.03),hx=v[0]*72*sb,hy=v[1]*72*sb;
  if(m>0)s+=`<g opacity="${o2(m)}"><rect x="${f(L(x-13,x-23,m))}" y="${f(y-13)}" width="${f(L(26,46,m))}" height="${f(L(26,190,m))}" rx="6" class="fW sN" stroke-width="1.5"/><rect x="${f(x-7)}" y="${f(206-hx)}" width="14" height="${f(hx)}" class="fN"/><rect x="${f(x-7)}" y="${f(206-hx-hy)}" width="14" height="${f(hy)}" class="fB"/></g>`;
  s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" class="fG"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" class="fN" opacity="${o2(on)}"/><text x="${f(x)}" y="${f(y+3.6)}" text-anchor="middle" class="fW" opacity="${o2(on)}">${i+1}</text>`;
 });
 s+='</g>';
 return s;
},
path(t,k){
 const e=sm(t,.1,.9),X=[46,145,240,335,436],YB=[130,146,166,190,216],YA=[130,104,152,112,130];
 const Y=YB.map((y,i)=>L(y,YA[i],e));
 let d=`M${X[0]} ${f(Y[0])}`;for(let i=1;i<5;i++){const m=(X[i-1]+X[i])/2;d+=`C${m} ${f(Y[i-1])} ${m} ${f(Y[i])} ${X[i]} ${f(Y[i])}`}
 let s=`<circle cx="436" cy="130" r="22" fill="none" class="sN" stroke-width="1.5"/><circle cx="436" cy="130" r="13" fill="none" class="sN" stroke-width="1.5"/><circle cx="436" cy="130" r="5" class="fB"/>`;
 s+=`<circle cx="36" cy="130" r="7" class="fW sN" stroke-width="1.5"/>`;
 s+=`<path d="${d}" fill="none" class="sN" stroke-width="2" stroke-linecap="round" ${e<.98?`stroke-dasharray="${f(4+e*60)} ${f(5*(1-e)+.5)}"`:''}/>`;
 s+=`<circle cx="${X[4]}" cy="${f(Y[4])}" r="5" class="fN"/>`;
 [1,2,3].forEach(i=>{const o=sm(t,.15+i*.15,.3+i*.15),sd=i==2?1:-1,x=X[i],y=Y[i];
  s+=`<g opacity="${o2(o)}"><path d="M${x-6} ${f(y+sd*13)}A12 12 0 1 ${sd>0?0:1} ${x+6} ${f(y+sd*13)}" fill="none" class="sB" stroke-width="2" stroke-linecap="round"/><circle cx="${x}" cy="${f(y)}" r="5" class="fW sN" stroke-width="1.5"/></g>`+person(x-8,y+sd*56,o)+person(x+8,y+sd*56,o)});
 s+=blur('b'+k,10)+`<ellipse cx="260" cy="160" rx="150" ry="80" class="fS" filter="url(#b${k})" opacity="${o2(.95*(1-sm(t,.05,.6)))}"/>`;
 return s;
}
};


const valueText = (v) => (v === 0 ? 'Before' : v === 1000 ? 'After' : 'Partway');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('.principle').forEach((block) => {
  const svg = block.querySelector('.principle-svg');
  const draw = DRAW[svg && svg.dataset.diagram];
  const track = block.querySelector('.principle-track');
  const input = block.querySelector('.principle-slider');
  if (!draw || !track || !input) return;

  const key = svg.dataset.diagram;
  const render = () => {
    const v = Number(input.value);
    svg.innerHTML = draw(v / 1000, 'pd-' + key);
    input.style.setProperty('--v', v / 10 + '%');
    input.setAttribute('aria-valuetext', valueText(v));
  };
  let touched = false;
  input.addEventListener('input', () => {
    touched = true;
    block.classList.remove('is-pulsing');
    render();
  });
  render();
  block.querySelector('.principle-figure').hidden = false;
  track.hidden = false;
  block.classList.add('is-ready');

  // The first time the slider comes into view, its dot pulses to show it can be dragged
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  const seen = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      seen.disconnect();
      if (!touched && input.value === '0') block.classList.add('is-pulsing');
    },
    { rootMargin: '0px 0px -25% 0px' },
  );
  seen.observe(track);
  track.querySelector('.principle-pulse').addEventListener('animationend', () => block.classList.remove('is-pulsing'));
});

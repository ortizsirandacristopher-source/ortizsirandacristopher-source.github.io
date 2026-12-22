{
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
// Comparadores
for(const c of $$('.comparar')){const r=c.querySelector('input'),f=()=>c.style.setProperty('--x',r.value+'%');r.addEventListener('input',f);f()}
// Relatos: la imagen fija (y el color, si lo hay) sigue al paso que pasa por el centro
const rel=$$('.relato').map(s=>({s,im:$$('.escena img',s),pa:$$('.pasos article',s),ya:-1}));
const sol=document.querySelector('.solazo');
let pide=0;
const mira=()=>{pide=0;const m=innerHeight/2;
  for(const r of rel){let k=0;r.pa.forEach((p,i)=>{if(p.getBoundingClientRect().top<=m)k=i});if(k===r.ya)continue;
    r.im.forEach((x,i)=>x.classList.toggle('ver',i===k));const t=r.pa[k].dataset.tono;if(t)r.s.style.backgroundColor=t;r.ya=k}
  if(sol)sol.style.setProperty('--p',Math.min(1,Math.max(0,scrollY/innerHeight)));
};
const avisa=()=>{pide=pide||requestAnimationFrame(mira)};
addEventListener('scroll',avisa,{passive:true});addEventListener('resize',avisa);mira();
// Plaza del Sol: el sensor enciende las luces y luego se apagan
const cir=document.querySelector('.circuito');
if(cir){let t;const o=cir.querySelector('output');cir.querySelector('button').onclick=()=>{clearTimeout(t);cir.classList.add('on');o.textContent='Movimiento detectado';t=setTimeout(()=>{cir.classList.remove('on');o.textContent='Sin movimiento'},3500)}}
// Prisma: ecualizador. Fórmulas RBJ, evaluadas a 48 kHz
const cv=document.querySelector('.curva');
if(cv){
  const FS=48000,F0=20,F1=20000,DB=12,NS='http://www.w3.org/2000/svg',sec=cv.closest('.ecu'),lee=sec.querySelector('.lectura');
  const MIO=[['HP',24,0,.7],['LS',70,5.5,.7],['PK',100,4,1.1],['PK',250,-2,1],['PK',2500,4,.8],['PK',6500,-1,3],['HS',11000,2.5,.7],['PK',1300,1.5,1]];
  let b=MIO.map(x=>[...x]),an=0,al=0,anima=0;
  const coef=([t,f,g,q])=>{const w=2*Math.PI*f/FS,c=Math.cos(w),a=Math.sin(w)/(2*q),A=10**(g/40),r=2*Math.sqrt(A)*a;
    if(t==='HP')return[(1+c)/2,-1-c,(1+c)/2,1+a,-2*c,1-a];
    if(t==='PK')return[1+a*A,-2*c,1-a*A,1+a/A,-2*c,1-a/A];
    const s=t==='LS'?1:-1;return[A*(A+1-s*(A-1)*c+r),s*2*A*(A-1-s*(A+1)*c),A*(A+1-s*(A-1)*c-r),A+1+s*(A-1)*c+r,-s*2*(A-1+s*(A+1)*c),A+1+s*(A-1)*c-r]};
  const mag=(k,f)=>{const w=2*Math.PI*f/FS,c=Math.cos(w),d=Math.cos(2*w),s=Math.sin(w),e=Math.sin(2*w),h=i=>(k[i]+k[i+1]*c+k[i+2]*d)**2+(k[i+1]*s+k[i+2]*e)**2;return 10*Math.log10(Math.max(1e-9,h(0)/h(3)))};
  const X=f=>Math.log(f/F0)/Math.log(F1/F0)*an,Y=g=>al/2-g/(DB+3)*al/2,fX=x=>F0*(F1/F0)**(x/an),gY=y=>(al/2-y)/(al/2)*(DB+3);
  const lim=(v,a,z)=>Math.min(z,Math.max(a,v)),el=(n,o,p)=>{const e=document.createElementNS(NS,n);for(const k in o)e.setAttribute(k,o[k]);p&&p.append(e);return e};
  const hz=f=>f>=1000?(f/1000).toFixed(1).replace('.0','')+' kHz':Math.round(f)+' Hz',db=g=>(g>0?'+':'')+g.toFixed(1).replace('-','−')+' dB';
  const svg=el('svg',{},cv),fondo=el('g',{'aria-hidden':'true'},svg),rel=el('path',{class:'relleno'},svg),lin=el('path',{class:'linea'},svg);
  const pts=b.map((x,i)=>{const g=el('g',{class:'punto',tabindex:0,role:'slider','aria-valuemin':-DB,'aria-valuemax':DB},svg);el('circle',{class:'toque',r:24},g);el('circle',{class:'bola',r:15},g);el('text',{y:5},g).textContent=i+1;return g});
  const pinta=()=>{const ks=b.map(coef);let d='';for(let i=0;i<=240;i++){const x=an*i/240,f=fX(x);d+=(i?'L':'M')+x.toFixed(1)+' '+lim(Y(ks.reduce((s,k)=>s+mag(k,f),0)),0,al).toFixed(1)}
    lin.setAttribute('d',d);rel.setAttribute('d',d+`L${an} ${Y(0)}L0 ${Y(0)}Z`);
    b.forEach((x,i)=>{pts[i].setAttribute('transform',`translate(${lim(X(x[1]),16,an-16)} ${Y(x[2])})`);pts[i].setAttribute('aria-valuenow',x[2].toFixed(1));pts[i].setAttribute('aria-label',`Banda ${i+1}, ${hz(x[1])}`);pts[i].setAttribute('aria-valuetext',`${hz(x[1])}, ${x[0]==='HP'?'corte de graves':db(x[2])}`)})};
  const mide=()=>{an=cv.clientWidth;al=cv.clientHeight;svg.setAttribute('viewBox',`0 0 ${an} ${al}`);fondo.replaceChildren();
    for(const g of[12,6,0,-6,-12]){el('line',{class:'cuadro'+(g?'':' cero'),x1:0,x2:an,y1:Y(g),y2:Y(g)},fondo);if(g)el('text',{x:0,y:Y(g)-6},fondo).textContent=g>0?'+'+g:(g+'').replace('-','−')}
    for(const f of[100,1000,10000]){el('line',{class:'cuadro',x1:X(f),x2:X(f),y1:0,y2:al},fondo);const fin=an-X(f)<70;el('text',{x:X(f)+(fin?-7:7),y:al-8,'text-anchor':fin?'end':'start'},fondo).textContent=hz(f)}pinta()};
  const marca=n=>sec.querySelectorAll('[data-eq]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.eq===n));
  const cambia=(i,f,g)=>{cancelAnimationFrame(anima);b[i][1]=lim(f,F0,F1);if(b[i][0]!=='HP')b[i][2]=lim(g,-DB,DB);marca('');pinta();lee.textContent=`Banda ${i+1}: ${hz(b[i][1])}, ${b[i][0]==='HP'?'corta los graves por debajo de este punto':db(b[i][2])}`};
  pts.forEach((p,i)=>{let dx=0,dy=0;const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
    p.addEventListener('pointerdown',e=>{const[x,y]=pos(e);dx=X(b[i][1])-x;dy=Y(b[i][2])-y;p.setPointerCapture(e.pointerId);p.classList.add('activo');cambia(i,b[i][1],b[i][2])});
    p.addEventListener('pointermove',e=>{if(!p.hasPointerCapture(e.pointerId))return;const[x,y]=pos(e);cambia(i,fX(lim(x+dx,0,an)),gY(y+dy))});
    p.addEventListener('lostpointercapture',()=>p.classList.remove('activo'));
    p.addEventListener('keydown',e=>{const k={ArrowUp:[1,.5],ArrowDown:[1,-.5],ArrowRight:[1.06,0],ArrowLeft:[1/1.06,0]}[e.key];if(!k)return;e.preventDefault();cambia(i,b[i][1]*k[0],b[i][2]+k[1])})});
  sec.querySelectorAll('[data-eq]').forEach(e=>e.onclick=()=>{const n=e.dataset.eq,de=b.map(x=>[...x]),a=MIO.map(x=>[x[0],x[1],n==='mio'?x[2]:0,x[3]]);marca(n);cancelAnimationFrame(anima);lee.textContent=n==='mio'?'El ajuste que uso a diario.':'Sin cambios de volumen; solo queda el corte de graves de la banda 1.';
    const t0=performance.now(),dur=matchMedia('(prefers-reduced-motion:reduce)').matches?1:450,paso=t=>{const k=lim((t-t0)/dur,0,1),s=1-(1-k)**3;b=a.map((x,i)=>[x[0],de[i][1]*(x[1]/de[i][1])**s,de[i][2]+(x[2]-de[i][2])*s,x[3]]);pinta();if(k<1)anima=requestAnimationFrame(paso)};anima=requestAnimationFrame(paso)});
  new ResizeObserver(mide).observe(cv);mide();
}
}

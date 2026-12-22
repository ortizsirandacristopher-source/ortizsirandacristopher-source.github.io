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
}

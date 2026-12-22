{
const $=(s,r=document)=>r.querySelector(s);
// Comparadores: el control deslizante mueve el corte entre las dos imágenes
for(const c of document.querySelectorAll('.comparar')){
  const r=$('input',c); const f=()=>c.style.setProperty('--x',r.value+'%'); r.addEventListener('input',f); f();
}
// Perfume y etapa que se comparan
const P=[['vintage-radio','Vintage Radio'],['khamrah','Khamrah'],['9pm-elixir','9 PM Elixir'],['badee-al-oud','Badee Al Oud'],['odyssey-homme-white','Odyssey Homme White'],['odyssey-candee','Odyssey Candee'],['odyssey-go-mango','Odyssey Go Mango'],['rave-now-women','Rave Now Women'],['sweet-like-candy','Sweet Like Candy']];
const E=[['malla','Malla'],['modelo','Modelo gris']];
let p=0,e=0; const c=$('#comp');
const pintar=()=>{
  $('.abajo',c).src=`img/${P[p][0]}-render.webp`; $('.abajo',c).alt='Render final de '+P[p][1];
  $('.arriba',c).src=`img/${P[p][0]}-${E[e][0]}.webp`; $('.arriba',c).alt=`${E[e][1]} de ${P[p][1]}`;
  $('.izq',c).textContent=E[e][1]; $('input',c).setAttribute('aria-label',`Deslizar entre ${E[e][1].toLowerCase()} y render`);
  [['#cual',p],['#etapa',e]].forEach(([s,k])=>document.querySelectorAll(s+' button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k)));
};
const botones=(s,l,f)=>l.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.textContent=x[1];b.onclick=()=>{f(i);pintar()};$(s).append(b)});
botones('#cual',P,i=>p=i); botones('#etapa',E,i=>e=i); pintar();
// Tira con los nueve perfumes y vista ampliada
const T=[['khamrah','Khamrah'],['9pm-elixir','9 PM Elixir'],['badee-al-oud','Badee Al Oud'],['odyssey-homme-white','Odyssey Homme White'],['odyssey-candee','Odyssey Candee'],['odyssey-go-mango','Odyssey Go Mango'],['rave-now-women','Rave Now Women'],['sweet-like-candy','Sweet Like Candy'],['vintage-radio','Vintage Radio']];
const v=$('#visor'); let n=0;
const ver=i=>{n=(i+T.length)%T.length;$('img',v).src=`img/p-${T[n][0]}.webp`;$('img',v).alt='Render de '+T[n][1];$('p',v).textContent=T[n][1]};
T.forEach(([f,t],i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<img src="img/p-${f}.webp" alt="" width="1000" height="1250" loading="lazy">${t}`;b.onclick=()=>{ver(i);v.showModal()};$('#tira').append(b)});
$('.ant',v).onclick=()=>ver(n-1); $('.sig',v).onclick=()=>ver(n+1); $('.cerrar',v).onclick=()=>v.close();
v.addEventListener('click',x=>{if(x.target===v)v.close()});
v.addEventListener('keydown',x=>{if(x.key==='ArrowLeft')ver(n-1);if(x.key==='ArrowRight')ver(n+1)});
}

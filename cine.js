// Solo adorna la portada de ingreso: no toca cuentas, claves ni dinero.
(function(){
const app=document.getElementById("app");if(!app)return;
const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
const ico=d=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
const PASOS=[["Recargue","PSE, Nequi o tarjeta",'<path d="M12 5v14M5 12h14"/>'],["Su billetera","Saldo en SGUSD",'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12.5h2M3 10h18"/>'],["Envíe o reciba","Con PIN o huella",'<path d="M4 12l16-8-6 16-3-6z"/>'],["Retire a su banco","En pesos, a su cuenta",'<path d="M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>']];
const nodo=h=>{const t=document.createElement("template");t.innerHTML=h.trim();return t.content.firstChild};
let cuadro=0;
function particulas(hero){
 const c=document.createElement("canvas");c.className="lienzo";c.setAttribute("aria-hidden","true");hero.prepend(c);
 const g=c.getContext("2d");let w,h,p=[];
 const medir=()=>{w=c.width=hero.clientWidth;h=c.height=hero.clientHeight;p=Array.from({length:Math.min(70,w/16|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.6,v:Math.random()*.35+.08}))};
 medir();
 (function pinta(){if(!c.isConnected)return;if(c.width!==hero.clientWidth)medir();g.clearRect(0,0,w,h);g.fillStyle="rgba(200,235,185,.6)";
  for(const q of p){q.y-=q.v;if(q.y<0){q.y=h;q.x=Math.random()*w}g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}
  if(!quieto)cuadro=requestAnimationFrame(pinta)})();
}
function montar(){
 const b=app.querySelector(".banco");if(!b||b.dataset.cine)return;b.dataset.cine=1;cancelAnimationFrame(cuadro);
 const hero=b.querySelector(".bhero"),acc=b.querySelector(".bacceso");if(!hero||!acc)return;
 particulas(hero);
 const col=nodo('<div class="cCol"><div class="cEsc" aria-hidden="true"><div class="cAro"><i></i></div><div class="cAro b"><i></i></div><div class="cFlota"><div class="cGiro"><div class="cCara">SGUSD<small>DÓLAR DIGITAL</small></div><div class="cCara r">$</div></div></div><div class="cDato a">PIN y huella</div><div class="cDato b">Sellado en Polygon</div><div class="cDato c">Retiro a su banco</div></div></div>');
 acc.replaceWith(col);col.appendChild(acc);
 const lista=b.querySelector(".bchecks");
 if(lista){const r=nodo('<a class="cRetiro" href="#zonaIngreso">'+ico(PASOS[3][2])+'Retirar a su banco</a>');r.onclick=e=>{e.preventDefault();acc.scrollIntoView({behavior:"smooth",block:"center"});const l=b.querySelector("#lc");l&&l.focus({preventScroll:true})};lista.after(r)}
 const ruta=nodo('<section class="cRuta"><div class="envol"><h2>Así se mueve <b>su dinero</b></h2><div class="cVia"><i class="cViaje"></i>'+PASOS.map((x,i)=>'<div class="cPaso'+(i===3?" fin":"")+'"><span>'+ico(x[2])+'</span><b>'+x[0]+'</b><small>'+x[1]+'</small></div>').join("")+'</div></div></section>');
 hero.after(ruta);
 if("IntersectionObserver" in window){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ya");o.unobserve(e.target)}}),{threshold:.12});
  b.querySelectorAll(".bcard,.bpaso,.blista>div,.billetera").forEach((x,i)=>{if(x.classList.contains("billetera"))return;x.classList.add("cVer");x.style.transitionDelay=(i%4)*.08+"s";o.observe(x)})}
}
new MutationObserver(montar).observe(app,{childList:true});montar();
})();

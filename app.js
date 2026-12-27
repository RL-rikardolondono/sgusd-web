{
const API=(location.hostname==="localhost"||location.hostname==="127.0.0.1")?"http://localhost:3000":"https://sgusd.apps.skynetgenesis.com";
let TASA=4000;const COM_ENVIO=0.005,COM_RETIRO=0.01,CONTRATO="0xe306A3b1D3eBd56423e8F7282e408320398aF7b7";
let TASAS={cop:4000,fuente:"tasa fija",monedas:{USD:1,COP:4000}};
const NOMBRES_MON={COP:"Peso colombiano",MXN:"Peso mexicano",PEN:"Sol peruano",ARS:"Peso argentino",CLP:"Peso chileno",BRL:"Real brasileño",VES:"Bolívar",DOP:"Peso dominicano",GTQ:"Quetzal",CRC:"Colón",PAB:"Balboa",EUR:"Euro",USD:"Dólar"};
let MON=(()=>{try{return localStorage.getItem("sgusd-moneda")||"COP"}catch(e){return "COP"}})();
const enLocal=v=>{const r=TASAS.monedas[MON]||TASAS.monedas.COP||TASA;const n=v*r;return MON==="USD"?"US$"+n.toLocaleString("es-CO",{maximumFractionDigits:2}):new Intl.NumberFormat("es-CO",{style:"currency",currency:MON,maximumFractionDigits:n<100?2:0}).format(n)};
let RED={base:"https://polygonscan.com",contrato:null};
let VERIF=null; // último sello público (billetera de sellos, sin montos)
const urlVerif=()=>VERIF&&VERIF.enlace?VERIF.enlace:"";
const urlMoneda=()=>RED.contrato?RED.base+"/token/"+RED.contrato:RED.base;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let VERCOD=false;
function codTarjeta(){const c=String((S.u&&S.u.codigo)||"").replace(/^SG-?/i,"");return esc(VERCOD?"SG "+c.replace(/(.{4})(?=.)/g,"$1 "):"SG •••• •••• •••• "+c.slice(-4))}
document.addEventListener("click",ev=>{const o=ev.target.closest&&ev.target.closest("[data-ojo]");if(!o)return;ev.preventDefault();ev.stopPropagation();VERCOD=!VERCOD;document.querySelectorAll("[data-ojo]").forEach(e=>e.innerHTML=codTarjeta()+' <span class="ojo">'+(VERCOD?"◉":"◎")+"</span>")},true);
const f2=n=>Number(n).toLocaleString("es-CO",{minimumFractionDigits:2,maximumFractionDigits:2});
const cop=n=>"$"+Math.round(n).toLocaleString("es-CO");
const fecha=s=>{const d=new Date(s);if(isNaN(d))return "";return d.toLocaleDateString("es-CO",{day:"numeric",month:"short"})+" · "+d.toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"})};
const ini=n=>String(n||"?").split(" ").filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase();
const COLS=["#1866B0","#1e3d26","#2E86C1","#3D5AFE","#00838F","#5B6FD6"];
const color=s=>COLS[[...String(s||"")].reduce((a,c)=>a+c.charCodeAt(0),0)%COLS.length];
const P={home:"M3 11l9-8 9 8M5 10v10h14V10",send:"M4 12h14M13 6l6 6-6 6",qr:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2",list:"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",user:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4.5-6 8-6s7 2 8 6",plus:"M12 5v14M5 12h14",bank:"M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18",bell:"M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",eyeoff:"M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.2 3.8M6.6 6.6C3.9 8.3 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 4.4-1",shield:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",lock:"M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4",back:"M15 5l-7 7 7 7",check:"M5 12l5 5 9-10",help:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01",down:"M17 7L7 17M7 9v8h8",up:"M7 17L17 7M9 7h8v8",globe:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",out:"M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10",copy:"M9 9h11v11H9zM5 15H4V4h11v1",finger:"M12 11v4M8.5 7.5A5 5 0 0 1 17 11v2M7 11a5 5 0 0 0 0 0v3a7 7 0 0 0 1 3.5M12 3a8 8 0 0 1 8 8v1M4 13v-2a8 8 0 0 1 2-5.3M15 14v1a8 8 0 0 1-1.2 4.2",chev:"M9 6l6 6-6 6",doc:"M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6",chart:"M4 20V10M10 20V4M16 20v-7M22 20H2",dl:"M12 4v11M7 10l5 5 5-5M5 20h14"};
const ic=(n,s="")=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" ${s}><path d="${P[n]}"/></svg>`;
const SIMB=w=>`<svg width="${w}" height="${w}" viewBox="0 0 100 100" aria-hidden="true"><polygon points="0,0 68,0 68,30 30,30 30,68 0,68" fill="currentColor"/><polygon points="100,100 32,100 32,70 70,70 70,32 100,32" fill="currentColor"/><rect x="35" y="35" width="30" height="30" fill="#B8912A"/></svg>`;
// Grabado de seguridad (guilloché) propio de SGUSD: marco ondulado y roseta central, en el color de cada tarjeta.
const GUIL=(()=>{const W=320,H=200,L=[];const onda=(x1,y1,x2,y2,f,a,ph)=>{let d="";const n=120;for(let i=0;i<=n;i++){const t=i/n,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t,o=Math.sin(t*f*Math.PI*2+ph)*a,nx=(y2-y1)?1:0,ny=(x2-x1)?1:0;d+=(i?"L":"M")+(x+nx*o).toFixed(1)+","+(y+ny*o).toFixed(1)}return d};
 for(const ph of [0,2.1,4.2]){const m=9;L.push(onda(m,m,W-m,m,26,2.2,ph),onda(m,H-m,W-m,H-m,26,2.2,ph),onda(m,m,m,H-m,16,2.2,ph),onda(W-m,m,W-m,H-m,16,2.2,ph))}
 const cx=W/2,cy=H/2;for(const [R,a,k,ph] of [[44,2.2,36,0],[42,2.2,36,.5],[38,1.8,30,0],[36,1.8,30,.6],[32,1.4,24,.3],[30,1.4,24,.9]]){let d="";for(let i=0;i<=360;i++){const t=i/360*Math.PI*2,r=R+a*Math.sin(k*t+ph);d+=(i?"L":"M")+(cx+r*Math.cos(t)).toFixed(1)+","+(cy+r*Math.sin(t)*.95).toFixed(1)}L.push(d+"Z")}
 return `<svg class="guil" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><rect x="5" y="5" width="${W-10}" height="${H-10}" rx="12" fill="none" stroke="currentColor" stroke-width=".8"/><rect x="14" y="14" width="${W-28}" height="${H-28}" rx="8" fill="none" stroke="currentColor" stroke-width=".5"/><path d="${L.join("")}" fill="none" stroke="currentColor" stroke-width=".45"/></svg>`})();
const MEDALLA=w=>`<span class="medalla">${SIMB(w)}</span>`;
const LOGO=`<svg width="30" height="30" viewBox="0 0 100 100" aria-hidden="true"><polygon points="0,0 68,0 68,30 30,30 30,68 0,68" fill="#FFFFFF"/><polygon points="100,100 32,100 32,70 70,70 70,32 100,32" fill="#FFFFFF"/><rect x="35" y="35" width="30" height="30" fill="#B8912A"/></svg>`;
document.documentElement.dataset.tema="oscuro";

/* ---------- Conexión con el servidor ---------- */
let S={token:null,u:null,mov:[],sol:[]},oculto=false;
try{S.token=sessionStorage.getItem("sgusd-t")}catch(e){}
const ponerToken=t=>{S.token=t;try{t?sessionStorage.setItem("sgusd-t",t):sessionStorage.removeItem("sgusd-t")}catch(e){}};
async function api(ruta,cuerpo,metodo){
 const o={method:metodo||(cuerpo?"POST":"GET"),headers:{}};
 if(cuerpo){o.headers["Content-Type"]="application/json";o.body=JSON.stringify(cuerpo)}
 if(S.token)o.headers.Authorization="Bearer "+S.token;
 let r;try{r=await fetch(API+ruta,o)}catch(e){throw new Error("Sin conexión con el servidor. Revise su internet e intente de nuevo.")}
 const d=await r.json().catch(()=>({}));
 if(r.status===401&&S.token&&!ruta.startsWith("/api/login")&&!(cuerpo&&(cuerpo.pin||cuerpo.huella))){ponerToken(null);bienvenida();throw new Error("Su sesión terminó. Ingrese de nuevo.")}
 if(!r.ok)throw new Error(d.error||"No se pudo completar la operación");
 return d;
}
const idem=()=>(crypto.randomUUID?crypto.randomUUID():Date.now()+"-"+Math.random().toString(36).slice(2));
async function cargar(){const [a,b,c]=await Promise.all([api("/api/yo"),api("/api/movimientos"),api("/api/solicitudes")]);S.u=a.usuario;S.mov=b.movimientos;S.sol=c.solicitudes;}
const admin=()=>S.u&&(S.u.rol==="superadmin"||S.u.rol==="cajero");

function aviso(t){$$(".toast").forEach(x=>x.remove());const d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),5000)}
const av=(n,g="")=>`<span class="avatar ${g}" style="background:${color(n)}">${esc(ini(n))}</span>`;
const barra=(tit,vol)=>`<div class="top"><button class="redondo" data-ir="${vol}" aria-label="Volver">${ic("back")}</button><h2 style="margin:0">${esc(tit)}</h2></div>`;
async function ocupado(btn,fn){const t=btn.innerHTML;btn.disabled=true;btn.textContent="Procesando…";try{await fn()}catch(e){aviso(e.message)}finally{if(document.body.contains(btn)){btn.disabled=false;btn.innerHTML=t}}}

function ver(h,tab){
 document.body.classList.remove("ancho");
 $("#app").innerHTML=h+(tab?`<nav class="nav">
  ${[["inicio","home","Inicio"],["actividad","list","Actividad"],["enviar","send","Enviar"],["recibir","qr","Recibir"],["perfil","user","Perfil"]].map(([v,i,t])=>`<button data-ir="${v}" class="${v===tab?"on":""} ${v==="enviar"?"centro":""}"><span>${ic(i)}</span><span>${t}</span></button>`).join("")}</nav>`:"");
 window.scrollTo(0,0);
 $$("[data-ir]").forEach(b=>b.onclick=()=>ir(b.dataset.ir));
 ojitos();
}
// Ojito para ver u ocultar lo escrito en contraseñas y PIN
function ojitos(){$$('#app input[type="password"]').forEach(i=>{if(i.dataset.ojo)return;i.dataset.ojo=1;
 const w=document.createElement("div");w.className="conojo";i.parentNode.insertBefore(w,i);w.appendChild(i);
 const b=document.createElement("button");b.type="button";b.className="verclave";b.setAttribute("aria-label","Mostrar");b.innerHTML=ic("eye");w.appendChild(b);
 b.onclick=()=>{const v=i.type==="password";i.type=v?"text":"password";b.innerHTML=ic(v?"eyeoff":"eye");b.setAttribute("aria-label",v?"Ocultar":"Mostrar");i.focus()}})}
const PANT={};
function ir(v,x){(PANT[v]||inicio)(x)}

/* ---------- PIN o huella ---------- */
const WA=()=>window.SimpleWebAuthnBrowser;
async function conHuella(){const op=await api("/api/huella/opciones",{});return await WA().startAuthentication({optionsJSON:op})}
// Pide el PIN (o la huella) y llama a hacer({pin}|{huella}). Si el servidor lo rechaza, deja intentar de nuevo.
function confirmarTexto(){return window.confirm("¿Tiene el visto bueno del abogado? Al encender, las SGUSD de todos los usuarios se crearán en Polygon (red real).")}
/* Segundo factor: código de 6 dígitos que llega al correo */
function pedirCodigo(r){return new Promise((ok,no)=>{if(!r||r.paso!=="codigo")return ok(r);
 const d=document.createElement("div");d.className="velo";
 d.innerHTML=`<div class="hoja" role="dialog" aria-label="Código de verificación"><div style="text-align:center">${ic("shield",'style="width:30px;height:30px;color:var(--az)"')}<h2 style="margin-top:6px">Código de verificación</h2><p class="ts peq">Le enviamos un código de 6 dígitos a <b>${esc(r.correo||"su correo")}</b>. Vence en 10 minutos.</p></div>
 <label for="c2f">Código</label><input id="c2f" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" style="text-align:center;font-size:24px;letter-spacing:8px">
 <button class="btn" id="b2f" style="margin-top:14px">Verificar e ingresar</button><button class="btn sec" id="x2f" style="margin-top:8px">Cancelar</button>
 <p class="ts peq" style="text-align:center;margin-top:10px">¿No llegó? Revise la carpeta de spam o vuelva a ingresar para recibir otro.</p></div>`;
 document.body.appendChild(d);const i=d.querySelector("#c2f");setTimeout(()=>i.focus(),60);
 const fin=(e,v)=>{d.remove();e?no(e):ok(v)};
 const ir=()=>{const b=d.querySelector("#b2f");if(b.disabled)return;return ocupado(b,async()=>{const c=i.value.replace(/\D/g,"");if(c.length!==6)throw new Error("Escriba los 6 dígitos del código");try{fin(null,await api("/api/login/codigo",{reto:r.reto,codigo:c}))}catch(e){if(/venció|Demasiados/.test(e.message))fin(e);else throw e}})};
 d.querySelector("#b2f").onclick=ir;i.onkeydown=e=>{if(e.key==="Enter")ir()};i.oninput=()=>{if(i.value.replace(/\D/g,"").length===6)ir()};
 d.querySelector("#x2f").onclick=()=>fin(new Error("Ingreso cancelado"));});}
function pedirFactor(titulo,hacer){
 let v="";const d=document.createElement("div");d.className="velo";
 d.innerHTML=`<div class="hoja" role="dialog" aria-label="${esc(titulo)}"><div style="text-align:center">${ic("lock",'style="width:30px;height:30px;color:var(--az)"')}<h2 style="margin-top:6px">${esc(titulo)}</h2><p class="ts peq">Escriba su PIN</p></div>
 <div class="puntos">${"<i></i>".repeat(6)}</div>
 <div class="teclado">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}">${n}</button>`).join("")}<button data-f="1" aria-label="Usar huella">${ic("finger",'style="width:26px;height:26px;color:var(--az)"')}</button><button data-n="0">0</button><button data-b="1" aria-label="Borrar">⌫</button></div>
 <button class="btn sec" style="margin-top:12px" data-x="1">Cancelar</button></div>`;
 document.body.appendChild(d);
 let ocup=false;
 const pinta=()=>d.querySelectorAll(".puntos i").forEach((p,i)=>p.classList.toggle("on",i<v.length));
 const mal=m=>{const p=d.querySelector(".puntos");v="";pinta();p.classList.add("mal");aviso(m);setTimeout(()=>p.classList.remove("mal"),400)};
 const intentar=async f=>{if(ocup)return;ocup=true;try{await hacer(f);d.remove()}catch(e){mal(e.message)}finally{ocup=false}};
 d.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{if(ocup)return;if(v.length<6){v+=b.dataset.n;pinta()}if(v.length===6)intentar({pin:v})});
 d.querySelector("[data-b]").onclick=()=>{v=v.slice(0,-1);pinta()};
 d.querySelector("[data-f]").onclick=async()=>{if(!WA()||!window.PublicKeyCredential)return aviso("Este dispositivo no permite huella. Use su PIN.");
  try{const h=await conHuella();await intentar({huella:h})}catch(e){aviso(e.name==="NotAllowedError"?"Huella cancelada":e.message)}};
 const teclas=e=>{if(!document.body.contains(d))return document.removeEventListener("keydown",teclas);if(/^[0-9]$/.test(e.key)){e.preventDefault();if(ocup)return;if(v.length<6){v+=e.key;pinta()}if(v.length===6)intentar({pin:v})}else if(e.key==="Backspace"){e.preventDefault();v=v.slice(0,-1);pinta()}else if(e.key==="Enter")e.preventDefault()};
 document.addEventListener("keydown",teclas);if(document.activeElement)document.activeElement.blur();
 d.querySelector("[data-x]").onclick=()=>{document.removeEventListener("keydown",teclas);d.remove()};
}

/* ---------- Tarjetas ---------- */
const NIVELES=[{n:"Classic",k:"",d:0,lim:"1.000"},{n:"Gold",k:"t-gold",d:1000,lim:"10.000"},{n:"Platinum",k:"t-plat",d:50000,lim:"100.000"},{n:"Black",k:"t-black",d:1000000,lim:"Sin límite"}];
const nivel=s=>NIVELES.filter(x=>s>=x.d).pop();
const FOTO={Classic:"img/tarjeta-classic.jpg",Gold:"img/tarjeta-gold.jpg",Platinum:"img/tarjeta-platinum.jpg",Black:"img/tarjeta-black.jpg"};
const TINTA={Classic:"#FFFFFF",Gold:"#3B2D0C",Platinum:"#26303B",Black:"#E6CC85"};
const fondo=n=>`background:#0B1724 url(${FOTO[n]}) center/cover no-repeat;color:${TINTA[n]}`;
function tarjetaHTML(nombre,saldo,ojo){
 const s=oculto?"••••••":f2(saldo),nv=nivel(saldo);
 return `<div class="tarjeta foto ${nv.k}" style="${fondo(nv.n)}"><div class="sup"><span class="marca">${SIMB(26)}<span class="mcard">SGUSD</span> <span class="nivel">${nv.n.toUpperCase()}</span></span>${ojo?`<button class="ojo" id="bOjo" aria-label="${oculto?"Mostrar":"Ocultar"} saldo">${ic(oculto?"eye":"eyeoff")}</button>`:''}</div>
 ${GUIL}${MEDALLA(54)}<span class="medalla der">${SIMB(54)}</span>
 <div class="lbl">Saldo disponible</div>
 <div class="cifra num" style="${s.length>14?"font-size:clamp(20px,6.4vw,28px)":""}">${s}<small>SGUSD</small></div>
 <div class="loc num">${oculto?"≈ ••••":"≈ "+enLocal(saldo)}</div>
 <div class="cod" data-ojo="1" title="Mostrar u ocultar">${codTarjeta()} <span class="ojo" aria-label="Mostrar u ocultar">${VERCOD?"◉":"◎"}</span></div>
 <div class="inf"><span class="tit">${esc(String(nombre||"").toUpperCase())}</span><span class="des">MIEMBRO DESDE<b>${esc(String((S.u&&S.u.desde)||new Date().getFullYear()))}</b></span></div></div>`;
}

/* ---------- Bienvenida (portal estilo banco, 10 dic 2026) ---------- */
function bienvenida(){ver(`
<div class="banco">
 <div class="aviso-top"><div class="envol">${ic("shield")} SKYNETGENESIS S.A.S. · NIT 902115017-1 · Colombia</div></div>
 <header class="bcab"><div class="envol">
  <div class="logo">${LOGO}<span class="mlogo">SGUSD<small>Dólar SkyNet Genesis</small></span></div>
  <nav class="bmenu"><a href="#sProd">Productos</a><a href="#sComo">Cómo funciona</a><a href="#sSeg">Seguridad</a><a href="#sAyuda">Ayuda</a><a class="bext" href="https://skc.skynetgenesis.com" target="_blank" rel="noopener">SkyNet Coin</a><a class="bext" href="https://mercados.skynetgenesis.com" target="_blank" rel="noopener">Mercados</a></nav>
  <div class="bacc"><button id="bInst" class="bl" style="display:none">${ic("dl")} Instalar</button><button class="bp" data-ir="registro">Crear billetera</button></div>
 </div></header>

 <section class="bhero"><div class="envol bgrid">
  <div class="btexto">
   <div class="bceja">Billetera digital en dólares</div>
   <h1>Su billetera digital <b>en dólares.</b></h1>
   <p>Guarde, envíe y reciba dólares digitales (SGUSD), respaldados 1 a 1, desde el celular o el computador. Cada operación se confirma con su PIN o su huella y queda sellada en la red Polygon.</p>
   <div class="bbtns"><button class="btn" data-ir="registro">Crear mi billetera gratis</button><a class="btn sec" href="#sComo">Ver cómo funciona</a></div>
   <ul class="bchecks"><li>${ic("check")} Sin cuota de manejo</li><li>${ic("check")} Recargue con PSE, Nequi o tarjeta</li><li>${ic("check")} Atención personalizada</li></ul>
  </div>
  <div class="bacceso" id="zonaIngreso">
   <h2>${ic("lock")} Ingreso seguro</h2>
   <label for="lc">Correo</label><input id="lc" type="email" autocomplete="username" placeholder="su@correo.com">
   <label for="lk">Contraseña</label><input id="lk" type="password" autocomplete="current-password">
   <button class="btn" id="bEntrar" style="margin-top:16px">Ingresar</button>
   <p class="bnota">¿No tiene billetera? <a href="#" data-ir="registro">Créela en 2 minutos</a></p>
   <div class="bsello">${ic("shield")}<span>Conexión cifrada · Su PIN nunca viaja ni se guarda en este equipo</span></div>
  </div>
 </div></section>

 <section class="bfranja"><div class="envol bf4">
  <div>${ic("lock")}<b>PIN y huella</b><small>en cada operación</small></div>
  <div>${ic("globe")}<b>Registro público</b><small>sellado en Polygon</small></div>
  <div>${ic("bank")}<b>Empresa colombiana</b><small>NIT 902115017-1</small></div>
  <div>${ic("help")}<b>Soporte humano</b><small>soporte.sgusd@skynetgenesis.com</small></div>
 </div></section>

 <section class="bsec" id="sProd"><div class="envol">
  <div class="bceja">Productos</div><h2>Todo lo que necesita, <b>en una sola billetera</b></h2>
  <div class="bg4">
   <div class="bcard"><span class="bico">${ic("plus")}</span><h3>Recargar</h3><p>Con Bold (PSE, Nequi o tarjeta) se acredita solo. También por llave Bre-B o en efectivo en la oficina.</p></div>
   <div class="bcard"><span class="bico">${ic("send")}</span><h3>Enviar</h3><p>A otra billetera SGUSD con el correo o el celular. Llega en segundos, a cualquier hora.</p></div>
   <div class="bcard"><span class="bico">${ic("qr")}</span><h3>Recibir</h3><p>Comparta su código QR o sus datos y reciba pagos de clientes y familiares.</p></div>
   <div class="bcard"><span class="bico">${ic("bank")}</span><h3>Retirar</h3><p>Pase su saldo a su cuenta bancaria en pesos. Usted sigue el estado en la app.</p></div>
  </div>
 </div></section>

 <section class="bsec suave"><div class="envol bdos">
  <div><div class="bceja">Tarjetas</div><h2>Una tarjeta para cada <b>etapa de su patrimonio</b></h2><p class="bts">Su tarjeta virtual sube de nivel según el saldo que maneje. No tiene costo.</p>
   <ul class="bniv">${NIVELES.map((x,i)=>`<li><span class="mini" style="${fondo(x.n)}"></span><b>${x.n}</b><small>${i<3?"desde "+f2(x.d).replace(",00",""):"desde 1.000.000"} SGUSD</small></li>`).join("")}</ul></div>
  <div class="billetera" aria-label="Tarjetas Classic, Gold, Platinum y Black">
   ${NIVELES.map((x,i)=>`<div class="c" style="${fondo(x.n)};top:${i*44}px;z-index:${i+1};animation-delay:${.15*i}s"><div class="sup"><span class="mcard">${SIMB(22)}SGUSD</span><span class="nivel">${x.n.toUpperCase()}</span></div>${GUIL}${MEDALLA(30)}<span class="cod">${["SG-4F7A-21C9","SG-7302-B15E","SG-1958-D0A4","SG-0007-ACE1"][i]}</span><span class="pie"><span>TITULAR SGUSD</span><span class="des">MIEMBRO DESDE<b>2026</b></span></span></div>`).join("")}
   <div class="bolsillo"><span class="mbol">${SIMB(22)}SkyNet Genesis</span></div>
  </div>
 </div></section>

 <section class="bsec" id="sComo"><div class="envol">
  <div class="bceja">Cómo funciona</div><h2>Empiece en <b>tres pasos</b></h2>
  <div class="bg3">
   <div class="bpaso"><span>1</span><h3>Cree su billetera</h3><p>Con su nombre, correo, celular, una contraseña y un PIN de 6 dígitos.</p></div>
   <div class="bpaso"><span>2</span><h3>Recargue</h3><p>Desde $1.000 por PSE, Nequi o tarjeta. Cada 4.000 pesos equivalen a 1 SGUSD.</p></div>
   <div class="bpaso"><span>3</span><h3>Use su saldo</h3><p>Envíe, reciba o retire cuando quiera, confirmando con su PIN o su huella.</p></div>
  </div>
 </div></section>

 <section class="bsec suave" id="sSeg"><div class="envol bdos">
  <div><div class="bceja">Seguridad</div><h2>Su dinero se mueve <b>solo con su permiso</b></h2><p class="bts">Así cuidamos cada billetera:</p></div>
  <div class="blista">
   <div>${ic("lock")}<p><b>PIN o huella en cada operación.</b> Después de varios intentos fallidos la billetera se bloquea por un tiempo.</p></div>
   <div>${ic("doc")}<p><b>Bitácora que no se puede alterar.</b> Cada movimiento queda encadenado y sellado en la red Polygon.</p><p id="zTransp" class="peq" style="margin-top:6px"></p></div>
   <div>${ic("chart")}<p><b>Cuentas cuadradas.</b> El sistema compara a diario el dinero recibido con el saldo de todos los clientes.</p></div>
   <div>${ic("user")}<p><b>Personas reales detrás.</b> Las recargas por transferencia o efectivo las revisa y aprueba un administrador.</p></div>
  </div>
 </div></section>

 <section class="bsec" id="sAyuda"><div class="envol">
  <div class="baviso">${ic("help")}<div><b>Información importante</b><p>SKYNETGENESIS S.A.S. no es un banco ni una entidad vigilada por la Superintendencia Financiera.</p></div></div>
 </div></section>

 <footer class="bpie"><div class="envol bpg">
  <div><div class="logo">${LOGO}<span class="mlogo">SGUSD<small>Dólar SkyNet Genesis</small></span></div><p>SKYNETGENESIS S.A.S.<br>NIT 902115017-1</p></div>
  <div><b>Contacto</b><p><a href="mailto:soporte.sgusd@skynetgenesis.com">soporte.sgusd@skynetgenesis.com</a></p><p class="peq"><a href="#" data-legal="terminos">Términos y condiciones</a><br><a href="#" data-legal="datos">Política de datos</a><br><a href="#" id="bSocios">Acceso socios</a></p></div>
  <div><b>Billetera</b><p><a href="#zonaIngreso">Ingresar</a><br><a href="#" data-ir="registro">Crear billetera</a><br>${urlVerif()?`<a href="${esc(urlVerif())}" target="_blank" rel="noopener">Verificar en Polygon</a>`:""}</p></div>
 </div><div class="envol bcopy">© 2026 SKYNETGENESIS S.A.S. · Todos los derechos reservados</div></footer>
</div>`);
 document.body.classList.add("ancho");
 $$('.banco a[href^="#s"],.banco a[href="#zonaIngreso"]').forEach(a=>a.onclick=e=>{e.preventDefault();$(a.getAttribute("href")).scrollIntoView({behavior:"smooth"})});
 api("/api/transparencia").then(t=>{const z=$("#zTransp");if(z)z.innerHTML=(t.respaldada?`<span class="chip ok">Respaldo 1 a 1 · ${t.cobertura}% · según extracto bancario</span>`:`<span class="chip no">Verificación en curso</span>`)+(t.sello?` <span class="ts">Último sello en Polygon: ${esc(fecha(t.sello.fecha))}</span>`:"")+(t.verificar&&t.verificar.enlace?` <a class="chip ok" style="text-decoration:none" href="${esc(t.verificar.enlace)}" target="_blank" rel="noopener">Verificar en Polygon ↗</a>`:"")}).catch(()=>{});
 $("#bSocios").onclick=e=>{e.preventDefault();accesoSocios()};
 const entrar=()=>ocupado($("#bEntrar"),async()=>{const r=await pedirCodigo(await api("/api/login",{email:$("#lc").value.trim(),clave:$("#lk").value}));ponerToken(r.token);await cargar();r.usuario.rol==="usuario"?inicio():aPanel()});
 $("#bEntrar").onclick=entrar;$("#lk").onkeydown=e=>{if(e.key==="Enter")entrar()};
  
 montarInstalar();
}

/* ---------- Inicio ---------- */
const mas=m=>m.entrada;
const titulo=m=>({envio:m.entrada?"Recibido de "+(m.de||""):"Envío a "+(m.para||""),deposito:"Recarga"+(m.medio?" · "+m.medio:""),retencion:"Retiro en proceso",retiro:"Retiro pagado al banco · "+f2(m.monto)+" SGUSD",liberacion:"Retiro devuelto",reversion:"Reversión · "+(m.medio||"")})[m.tipo]||m.tipo;
const valorMov=m=>m.tipo==="retiro"?0:Number(m.monto)+(m.entrada?0:Number(m.comision||0));
function filaMov(m){const s=mas(m);const i={envio:s?"down":"up",deposito:"plus",retencion:"bank",retiro:"bank",liberacion:"down",reversion:"up"}[m.tipo]||"doc";
 return `<div class="mov"><span class="burbuja ${s?"b-mas":"b-menos"}">${ic(i)}</span><div class="q"><b>${esc(titulo(m))}</b><small>${esc(fecha(m.fecha))}${m.nota?" · "+esc(m.nota):""}</small></div><div class="m num ${s?"mas":""}">${m.tipo==="retiro"?'<span class="chip ok">Pagado</span>':oculto?"••••":(s?"+":"−")+f2(valorMov(m))}</div></div>`}
function historia(){let b=Number(S.u.saldo);const h=[b];for(const m of S.mov.slice(0,9)){b-=mas(m)?valorMov(m):-valorMov(m);h.unshift(b)}return h}
function grafico(h){if(h.length<2)h=[h[0],h[0]];const mn=Math.min(...h),mx=Math.max(...h),r=mx-mn||1;
 const pts=h.map((v,i)=>[i*300/(h.length-1),mx===mn?35:62-(v-mn)/r*54]);const l=pts.map(p=>p.join(",")).join(" ");
 return `<svg viewBox="0 0 300 70" width="100%" height="70" preserveAspectRatio="none" aria-label="Evolución del saldo"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb27a" stop-opacity=".35"/><stop offset="1" stop-color="#7fb27a" stop-opacity="0"/></linearGradient></defs><polygon points="0,70 ${l} 300,70" fill="url(#ga)"/><polyline points="${l}" fill="none" stroke="#7fb27a" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`}
const pendientes=()=>S.sol.filter(s=>s.estado==="pendiente");
async function inicio(){if(!S.u)return bienvenida();if(S.u&&S.u.rol==="superadmin")return superadmin();const u=S.u,saldo=Number(u.saldo),ret=Number(u.retenido||0),pend=pendientes();ver(`
<div class="top">${av(u.nombre)}<div class="esp"><small class="ts">Bienvenido</small><br><b>${esc(u.nombre.split(" ")[0])}</b><br><small class="ts" style="font-size:12px">Cuenta activa: ${esc(u.email)}${u.rol!=="usuario"?" · "+(u.rol==="superadmin"?"Superadministrador":"Cajero"):""}</small></div>
 ${admin()?`<button class="btn sec" data-ir="superadmin" style="width:auto;min-height:44px;padding:8px 14px">${ic("chart")} Centro de mando</button>`:""}
 <button class="redondo" data-ir="notif" aria-label="Solicitudes">${ic("bell")}${pend.length?'<span class="punto"></span>':""}</button></div>
<div class="cont" style="padding-top:8px">
 ${u.congelada?'<div class="aviso"><b>Su billetera está congelada.</b> Escríbanos a soporte.sgusd@skynetgenesis.com.</div>':""}
 ${tarjetaHTML(u.nombre,saldo,true)}
 ${ret>0?`<p class="ts peq" style="text-align:center">${f2(ret)} SGUSD retenidos por retiros en proceso</p>`:""}
 <div class="acc"><button data-a="recargar"><span class="bola">${ic("plus")}</span>Recargar</button><button data-a="enviar"><span class="bola">${ic("send")}</span>Enviar</button><button data-a="recibir"><span class="bola">${ic("qr")}</span>Recibir</button><button data-a="retirar"><span class="bola">${ic("bank")}</span>Retirar</button></div>
 <div class="card"><div class="cabeza"><div><h3 style="margin:0">Su saldo</h3><small class="ts">Últimos movimientos</small></div><span class="chip ok">${ic("shield",'style="width:14px;height:14px"')} Protegido</span></div>${grafico(historia())}</div>
 <div class="card"><div class="cabeza"><h3 style="margin:0">Actividad reciente</h3><button data-ir="actividad">Ver todo</button></div>
  ${S.mov.length?S.mov.slice(0,4).map(filaMov).join(""):'<p class="ts">Aún no tiene movimientos.</p>'}</div>
 <div class="card"><h3 style="margin:0">Mercados en vivo</h3><small class="ts">Dólar, bolsas del mundo y criptomonedas</small><div id="zMerc"></div></div>
 <a class="card" href="https://mercados.skynetgenesis.com/#practica" target="_blank" rel="noopener" style="display:block;text-decoration:none;color:inherit;border:1px dashed #6f8f63"><span style="display:inline-block;background:#2f4a2c;color:#f3f7ee;font-weight:800;font-size:11px;letter-spacing:.12em;border-radius:6px;padding:3px 8px">PRÁCTICA</span><h3 style="margin:8px 0 2px">Cuenta de práctica en SkyNet Mercados</h3><small class="ts">Saldo virtual, separado de su dinero real: no se puede enviar ni retirar. Se abre en otra página →</small></a>
</div>`,"inicio");merc("zMerc");
 $("#bOjo").onclick=()=>{oculto=!oculto;inicio()};
 $$("[data-a]").forEach(b=>b.onclick=()=>{if(b.dataset.a!=="recibir"&&u.congelada)return aviso("Su billetera está congelada");ir(b.dataset.a)});
}
async function refrescar(){try{await cargar()}catch(e){aviso(e.message)}}

/* ---------- Enviar ---------- */
function enviar(pre){if(S.u&&S.u.rol==="superadmin")return superadmin();pre=pre&&typeof pre==="object"?pre:{};ver(barra(pre.para?"Pagar con QR":"Enviar SGUSD","inicio")+`<div class="cont">
 <button class="btn sec" id="bEsc" style="margin-bottom:12px">${ic("qr")} Pagar con QR (escanear)</button>
 <label for="eb">Correo, celular o código SG- de quien recibe</label><input id="eb" placeholder="ej. persona@correo.com" autocomplete="off" value="${esc(pre.para||"")}">
 <div class="monto"><label for="em" style="margin:0">¿Cuánto quiere enviar?</label><input id="em" class="num" type="number" inputmode="decimal" min="0.01" step="0.01" value="${pre.monto?esc(pre.monto):10}"><div class="ts peq">SGUSD · Disponible ${f2(S.u.saldo)} · toque el número para escribir otra cantidad</div></div>
 <div class="rapidos">${[10,50,100,500].map(n=>`<button data-r="${n}">${n}</button>`).join("")}<button data-r="todo">Todo</button></div>
 <label for="en">Mensaje (opcional)</label><input id="en" maxlength="60" placeholder="Ej. Pago del almuerzo" value="${esc(pre.nota||"")}">
 <div class="card" style="margin-top:14px"><div class="det"><span>Comisión (0,5 %)</span><b class="num" id="ec"></b></div><div class="det"><span>Llega en</span><b>Segundos</b></div><div class="det"><span>Total a descontar</span><b class="num" id="et"></b></div></div>
 <button class="btn" id="bSig">Continuar</button></div>`,"enviar");
 const calc=()=>{const m=Number($("#em").value)||0;$("#ec").textContent=f2(m*COM_ENVIO)+" SGUSD";$("#et").textContent=f2(m*(1+COM_ENVIO))+" SGUSD"};calc();
 $("#bEsc").onclick=escanearQR;
 $("#em").oninput=calc;$("#em").onfocus=e=>e.target.select();$$("[data-r]").forEach(b=>b.onclick=()=>{$("#em").value=b.dataset.r==="todo"?(Math.floor(Number(S.u.saldo)/(1+COM_ENVIO)*100)/100).toFixed(2):b.dataset.r;calc()});
 $("#bSig").onclick=()=>{const para=$("#eb").value.trim(),m=Math.round(Number($("#em").value)*100)/100,nota=$("#en").value.trim();
  if(para.length<5)return aviso("Escriba el correo, celular o código de quien recibe");if(!(m>0))return aviso("Escriba una cantidad válida");
  if(m*(1+COM_ENVIO)>Number(S.u.saldo)+1e-9)return aviso("Saldo insuficiente");
  const llave=idem();
  pedirFactor(`Enviar ${f2(m)} SGUSD`,async f=>{
   const r=await fetchIdem("/api/enviar",{para,monto:m.toFixed(2),nota,...f},llave);await refrescar();
   exito("Envío realizado",`${f2(m)} SGUSD`,[["Para",para],["Comisión",f2(m*COM_ENVIO)+" SGUSD"],["Total descontado",f2(m*(1+COM_ENVIO))+" SGUSD"],["Mensaje",nota||"—"],["Nº de operación",r.codigo]])})};
}
async function fetchIdem(ruta,cuerpo,llave){
 let r;try{r=await fetch(API+ruta,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+S.token,"Idempotency-Key":llave},body:JSON.stringify(cuerpo)})}catch(e){throw new Error("Sin conexión con el servidor")}
 const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||"No se pudo completar la operación");return d;
}

/* ---------- Recibir ---------- */
function recibir(){if(S.u&&S.u.rol==="superadmin")return superadmin();const u=S.u;ver(barra("Recibir SGUSD","inicio")+`<div class="cont"><div class="card" style="text-align:center">
 <p class="ts">Muestre este código o compártalo. También pueden enviarle con su correo.</p>
 <div id="qr" style="display:inline-block;padding:14px;background:#fff;border-radius:18px;border:1px solid var(--bd)"></div>
 <p style="font-size:22px;font-weight:800;letter-spacing:1px;margin:14px 0 4px;word-break:break-all">${esc(u.codigo)}</p><p class="ts peq">${esc(u.nombre)}</p>
 <div class="fila"><button class="btn sec" id="bCop">${ic("copy")} Copiar</button><button class="btn" id="bCom">${ic("send")} Compartir</button></div></div>
 <div class="card"><h3>Cobrar con QR</h3><p class="ts peq">Para su negocio: escriba el valor y muéstrele el código al cliente. Él lo escanea con su app y paga al instante.</p>
 <label for="cqm">Valor a cobrar (SGUSD)</label><input id="cqm" class="num" type="number" inputmode="decimal" min="0.01" step="0.01" placeholder="0,00">
 <label for="cqn">Concepto (opcional)</label><input id="cqn" maxlength="40" placeholder="Ej. Almuerzo">
 <button class="btn" id="bCobrar" style="margin-top:10px">${ic("qr")} Generar código de cobro</button></div></div>`,"recibir");
 try{new QRCode($("#qr"),{text:"sgusd:"+u.codigo,width:190,height:190,colorDark:"#1e3d26"})}catch(e){$("#qr").textContent="Código QR no disponible"}
 $("#bCop").onclick=async()=>{try{await navigator.clipboard.writeText(u.codigo);aviso("Código copiado")}catch(e){aviso("Copie el código: "+u.codigo)}};
 $("#bCobrar").onclick=()=>{const m=Math.round(Number($("#cqm").value)*100)/100;if(!(m>0))return aviso("Escriba el valor a cobrar");cobrarQR(m,$("#cqn").value.trim())};
 $("#bCom").onclick=async()=>{try{await navigator.share({title:"Mi código SGUSD",text:"Envíeme SGUSD a mi código "+u.codigo})}catch(e){aviso("Comparta su código: "+u.codigo)}};
}

/* ---------- Pagos con QR (cobrar y pagar) ---------- */
const textoCobro=(cod,m,n)=>"sgusd:"+cod+"?m="+m.toFixed(2)+(n?"&n="+encodeURIComponent(n):"");
function leerCobro(t){const x=String(t||"").trim().match(/^sgusd:(SG-[A-Za-z0-9-]+)(?:\?(.*))?$/i);if(!x)return null;const q=new URLSearchParams(x[2]||"");const m=Number(q.get("m"));return{para:x[1],monto:m>0?m.toFixed(2):"",nota:(q.get("n")||"").slice(0,60)}}
function cobrarQR(m,n){const u=S.u,desde=Date.now()-5000;ver(barra("Cobrar con QR","recibir")+`<div class="cont"><div class="card" style="text-align:center">
 <p class="ts">Muéstrele este código al cliente</p><p style="font-size:34px;font-weight:800;margin:6px 0" class="num">${f2(m)} <small style="font-size:16px">SGUSD</small></p>${n?`<p class="ts">${esc(n)}</p>`:""}
 <div id="qrc" style="display:inline-block;padding:14px;background:#fff;border-radius:18px;border:1px solid var(--bd)"></div>
 <p class="ts peq" id="cqEst" style="margin-top:12px">Esperando el pago…</p></div></div>`,"recibir");
 try{new QRCode($("#qrc"),{text:textoCobro(u.codigo,m,n),width:220,height:220,colorDark:"#1e3d26"})}catch(e){$("#qrc").textContent="Código QR no disponible"}
 const mirar=async()=>{if(!$("#cqEst"))return;try{const r=await api("/api/movimientos");const p=(r.movimientos||[]).find(x=>x.entrada&&x.tipo!=="recarga"&&Math.abs(Number(x.monto)-m)<0.005&&new Date(x.fecha).getTime()>=desde);
  if(p){await refrescar();exito("¡Pago recibido!",`${f2(m)} SGUSD`,[["De",p.de||"—"],["Concepto",p.nota||n||"—"],["Nº de operación",p.codigo]],"inicio");return}}catch(e){}
  setTimeout(mirar,4000)};setTimeout(mirar,4000);
}
async function escanearQR(){
 const d=document.createElement("div");d.className="velo";
 d.innerHTML=`<div class="hoja" role="dialog" aria-label="Escanear código"><h2>Escanee el código de cobro</h2><video id="qv" playsinline muted style="width:100%;border-radius:14px;background:#000;max-height:50vh"></video><p class="ts peq" style="margin-top:8px">Apunte la cámara al código QR del comercio.</p><button class="btn sec" style="margin-top:10px" data-x="1">Cancelar</button></div>`;
 document.body.appendChild(d);let flujo=null,vivo=true;
 const cerrar=()=>{vivo=false;try{flujo&&flujo.getTracks().forEach(t=>t.stop())}catch(e){}d.remove()};d.querySelector("[data-x]").onclick=cerrar;
 try{flujo=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false})}catch(e){cerrar();return aviso("No se pudo abrir la cámara. Revise el permiso de cámara del navegador.")}
 const v=d.querySelector("#qv");v.srcObject=flujo;await v.play().catch(()=>{});
 let leer;
 if("BarcodeDetector" in window){const bd=new BarcodeDetector({formats:["qr_code"]});leer=async()=>{const r=await bd.detect(v);return r[0]&&r[0].rawValue}}
 else{if(!window.jsQR)await new Promise((ok,mal)=>{const sc=document.createElement("script");sc.src="https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js";sc.onload=ok;sc.onerror=mal;document.head.appendChild(sc)}).catch(()=>{});
  const cv=document.createElement("canvas"),cx=cv.getContext("2d",{willReadFrequently:true});
  leer=async()=>{if(!window.jsQR||!v.videoWidth)return null;cv.width=v.videoWidth;cv.height=v.videoHeight;cx.drawImage(v,0,0);const im=cx.getImageData(0,0,cv.width,cv.height);const r=jsQR(im.data,im.width,im.height);return r&&r.data}}
 const vuelta=async()=>{if(!vivo)return;let t=null;try{t=await leer()}catch(e){}
  if(t){const c=leerCobro(t);if(c){cerrar();if(S.u&&c.para.toLowerCase()===String(S.u.codigo).toLowerCase())return aviso("Ese es su propio código");return enviar(c)}aviso("Ese código no es de SGUSD")}
  setTimeout(vuelta,300)};vuelta();
}

/* ---------- Recargar ---------- */
function recargar(){if(S.u&&S.u.rol==="superadmin")return superadmin();let met="Bold";ver(barra("Recargar saldo","inicio")+`<div class="cont">
 <div class="monto"><label for="pc" style="margin:0">Valor en pesos</label><input id="pc" class="num" type="number" inputmode="numeric" min="1000" step="1000" value="100000"></div>
 <div class="rapidos">${[1000,50000,100000,500000,1000000].map(n=>`<button data-r="${n}">${cop(n)}</button>`).join("")}</div>
 <h3>Medio de pago</h3><div class="metodos">${[["Bold","Bold: tarjeta, PSE o Nequi"],["Consignación bancaria","Transferencia a llave Bre-B"],["Efectivo en oficina","Efectivo en oficina"]].map(([m,t])=>`<button data-m="${m}" class="${m===met?"on":""}">${t}</button>`).join("")}</div>
 <div class="card" style="margin-top:14px"><div class="det"><span>Recibe</span><b class="num" id="pr"></b></div><div class="det"><span>Cambio aplicado</span><b class="num">1 USD = ${cop(TASA)}</b></div><div class="det"><span>Fuente</span><b>${esc(TASAS.fuente||"")}${TASAS.fecha?" · "+esc(TASAS.fecha):""}</b></div><div class="det"><span>Comisión</span><b>$0</b></div></div>
 <div class="card" id="zBold" style="margin-top:12px"><h3>Pago en línea con Bold</h3><p class="ts peq">Pague con tarjeta débito o crédito, PSE o Nequi. Su saldo se acredita solo apenas Bold confirme el pago. Valores en miles exactos, de $1.000 a $9.999.000.</p></div>
 <div class="card" id="zCons" style="display:none;margin-top:12px"><h3>¿Dónde transferir?</h3><div class="det"><span>Titular</span><b>SKYNETGENESIS S.A.S.</b></div><div class="det"><span>NIT</span><b>902115017-1</b></div><div class="det"><span>Llave Bre-B (cuenta Bold)</span><b>@boldsgs5017</b></div><p class="ts peq" style="margin-top:8px">Transfiera desde su banco o Nequi a esta llave y escriba abajo el número de la transferencia.</p></div>
 <div class="card" id="zEfec" style="display:none;margin-top:12px"><h3>Pago en efectivo</h3><p class="ts peq">Coordine la entrega escribiendo a soporte.sgusd@skynetgenesis.com. Pida su recibo de caja y escriba abajo su número.</p></div>
 <div id="zRef" style="display:none"><label for="pref">Número de recibo o de transferencia</label><input id="pref" maxlength="60" placeholder="Ej. Recibo 0458 o transferencia 99812">
 <p class="ts peq">Un administrador revisa el comprobante y acredita su saldo. Verá el estado en sus solicitudes.</p></div>
 <button class="btn" id="bPag">${ic("lock")} Pagar con Bold</button>
 ${pendientes().filter(s=>s.tipo==="recarga").length?`<div class="card" style="margin-top:14px"><h3>Recargas en revisión</h3>${pendientes().filter(s=>s.tipo==="recarga").map(s=>`<div class="det"><span>${esc(s.medio)} · ${esc(s.soporte)}</span><b class="num">${f2(s.monto)} SGUSD</b></div>`).join("")}</div>`:""}</div>`);
 const calc=()=>$("#pr").textContent=f2(Math.floor(($("#pc").value||0)*100/TASA)/100)+" SGUSD";calc();$("#pc").oninput=calc;
 $$("[data-r]").forEach(b=>b.onclick=()=>{$("#pc").value=b.dataset.r;calc()});
 $$("[data-m]").forEach(b=>b.onclick=()=>{met=b.dataset.m;$$("[data-m]").forEach(x=>x.classList.toggle("on",x===b));$("#zCons").style.display=met==="Consignación bancaria"?"":"none";$("#zEfec").style.display=met==="Efectivo en oficina"?"":"none";$("#zBold").style.display=met==="Bold"?"":"none";$("#zRef").style.display=met==="Bold"?"none":"";$("#bPag").innerHTML=met==="Bold"?ic("lock")+" Pagar con Bold":ic("send")+" Enviar para revisión"});
 $("#bPag").onclick=()=>ocupado($("#bPag"),async()=>{const p=Math.round(Number($("#pc").value));if(!(p>=1000))throw new Error("Escriba un valor válido");
  if(met==="Bold"){if(p%1000||p>9999000)throw new Error("Con Bold use miles exactos, hasta $9.999.000");const f=await api("/api/recargas/bold",{pesos:p});return abrirBold(f)}
  const ref=$("#pref").value.trim();if(ref.length<3)throw new Error("Escriba el número del recibo o de la transferencia");
  const r=await api("/api/recargas",{pesos:p,medio:met,soporte:ref});await refrescar();
  exito("Recarga en revisión",`${f2(r.monto)} SGUSD`,[["Solicitud",r.codigo],["Medio",met],["Comprobante",ref],["Estado","Pendiente de aprobación"]])});
}

function abrirBold(f){const d=document.createElement("div");d.className="velo";
 d.innerHTML=`<div class="hoja" role="dialog" aria-label="Pagar con Bold"><h2>Pagar ${cop(f.valor)}</h2><p class="ts">Recibirá <b>${f2(f.monto)} SGUSD</b>. Pago seguro con Bold: tarjeta, PSE o Nequi. Al terminar, Bold lo devuelve aquí y su saldo se acredita solo.</p><div id="boldBox" style="min-height:60px;display:flex;justify-content:center;margin:14px 0"><span class="ts">Cargando el botón de pago…</span></div><button class="btn sec" data-x="1">Cerrar</button></div>`;
 document.body.appendChild(d);d.querySelector("[data-x]").onclick=()=>{d.remove();refrescar().then(()=>notif())};
 const s=document.createElement("script");s.src="https://checkout.bold.co/library/boldPaymentButton.js";s.setAttribute("data-bold-button","dark-L");
 const at={"data-order-id":f.orderId||f.order_id||f.orden,"data-currency":f.currency||"COP","data-amount":String(f.amount||f.valor),"data-api-key":f.apiKey||f.api_key||f.llave,"data-integrity-signature":f.signature||f.integritySignature||f.firma,"data-redirection-url":f.redirectionUrl||f.redirection_url||(location.origin+"/"),"data-description":f.description||f.descripcion||"Recarga Dólar SkyNet Genesis"};
 Object.entries(at).forEach(([k,v])=>{if(v)s.setAttribute(k,v)});const b=d.querySelector("#boldBox");b.innerHTML="";b.appendChild(s)}
async function volverDeBold(ref){try{let r={estado:"pendiente"};for(let i=0;i<4&&r.estado==="pendiente";i++){r=await api("/api/bold/volver?ref="+encodeURIComponent(ref));if(r.estado==="pendiente")await new Promise(x=>setTimeout(x,3000))}
 await refrescar();history.replaceState(null,"",location.pathname);
 if(r.estado==="aplicado")exito("Recarga acreditada","✓",[["Medio","Bold"],["Referencia",ref],["Saldo",f2(S.u.saldo)+" SGUSD"]]);
 else aviso(r.estado==="revisar"?"Recibimos su pago y lo estamos revisando":"Bold aún no confirma el pago; se acreditará solo en unos minutos")}catch(e){aviso(e.message)}}

/* ---------- Retirar ---------- */
function retirar(){if(S.u&&S.u.rol==="superadmin")return superadmin();ver(barra("Retirar a su banco","inicio")+`<div class="cont">
 <div class="monto"><label for="rm" style="margin:0">Cantidad a retirar</label><input id="rm" class="num" type="number" inputmode="decimal" min="5" step="0.01" value="10"><div class="ts peq">SGUSD · Disponible ${f2(S.u.saldo)}</div></div>
 <label for="rb">Banco o billetera</label><select id="rb">${["Bancolombia","Nequi","Daviplata","Davivienda","Banco de Bogotá","BBVA","PayPal"].map(b=>`<option>${b}</option>`).join("")}</select>
 <label for="rcta" id="rctaL">Número de cuenta o celular</label><input id="rcta" maxlength="60" inputmode="numeric" autocomplete="off">
 <div class="card" style="margin-top:14px"><div class="det"><span>Comisión (1 %)</span><b class="num" id="rc"></b></div><div class="det"><span id="rrL">Recibe</span><b class="num" id="rr"></b></div><div class="det"><span>Estado</span><b>Lo revisa tesorería</b></div></div>
 <button class="btn" id="bRet">Retirar</button></div>`);
 const calc=()=>{const m=Number($("#rm").value)||0,pp=$("#rb").value==="PayPal";$("#rc").textContent=f2(m*COM_RETIRO)+" SGUSD";$("#rr").textContent=pp?f2(m*(1-COM_RETIRO))+" USD":cop(m*(1-COM_RETIRO)*TASA)};calc();$("#rm").oninput=calc;
 $("#rb").onchange=()=>{const pp=$("#rb").value==="PayPal";$("#rctaL").textContent=pp?"Correo de su cuenta PayPal":"Número de cuenta o celular";$("#rcta").inputMode=pp?"email":"numeric";calc()};
 $("#bRet").onclick=()=>{const m=Math.round(Number($("#rm").value)*100)/100,bn=$("#rb").value,cta=$("#rcta").value.trim();
  if(!(m>=5))return aviso("El retiro mínimo es 5 SGUSD");if(m>Number(S.u.saldo)+1e-9)return aviso("Saldo insuficiente");if(cta.length<4)return aviso("Escriba el número de cuenta o celular");if(bn==="PayPal"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cta))return aviso("Escriba el correo de su cuenta PayPal");
  pedirFactor(`Retirar ${f2(m)} SGUSD`,async f=>{const r=await api("/api/retiros",{monto:m.toFixed(2),destino:bn+" · "+cta,...f});await refrescar();
   exito("Retiro solicitado",bn==="PayPal"?f2(m*(1-COM_RETIRO))+" USD":cop(m*(1-COM_RETIRO)*TASA),[["Destino",bn+" · "+cta],["SGUSD retenidos",f2(m)],["Comisión",f2(m*COM_RETIRO)+" SGUSD"],["Solicitud",r.codigo],["Estado","En revisión de tesorería"]])})};
}

/* ---------- Comprobante ---------- */
function exito(t,cifra,filas,volver="inicio"){ver(`<div class="cont"><div class="exito"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/><path d="M30 52l14 14 27-30"/></svg>
 <h1 style="margin-top:14px">${esc(t)}</h1><p class="num" style="font-size:30px;font-weight:800;color:var(--azc);margin:0">${esc(cifra)}</p></div>
 <div class="card"><h3>Comprobante</h3>${filas.map(([a,b])=>`<div class="det"><span>${esc(a)}</span><b style="word-break:break-all">${esc(b)}</b></div>`).join("")}</div>
 <button class="btn" data-ir="${volver}">Listo</button></div>`);aviso(t)}

/* ---------- Actividad ---------- */
async function actividad(f="todo"){if(S.u&&S.u.rol==="superadmin")return superadmin();const l=S.mov.filter(m=>f==="todo"||(f==="in")===mas(m));
 const ent=S.mov.filter(mas).reduce((a,m)=>a+valorMov(m),0),sal=S.mov.filter(m=>!mas(m)).reduce((a,m)=>a+valorMov(m),0);
 ver(`<div class="top"><h1 style="margin:0">Actividad</h1></div><div class="cont">
 <div class="kpi"><div><small>Entradas</small><b class="num" style="color:var(--ok)">+${f2(ent)}</b></div><div><small>Salidas</small><b class="num" style="color:var(--mal)">−${f2(sal)}</b></div></div>
 <div class="filtros">${[["todo","Todo"],["in","Entradas"],["out","Salidas"]].map(([k,t])=>`<button data-f="${k}" class="${k===f?"on":""}">${t}</button>`).join("")}</div>
 <div class="card">${l.length?l.map(filaMov).join(""):'<p class="ts">No hay movimientos.</p>'}</div></div>`,"actividad");
 $$("[data-f]").forEach(b=>b.onclick=()=>actividad(b.dataset.f));
}

/* ---------- Solicitudes ---------- */
function notif(){const l=S.sol;const est={pendiente:["En proceso",""],aprobada:["Aprobada","ok"],rechazada:["Rechazada","no"]};
 ver(barra("Mis solicitudes","inicio")+`<div class="cont"><div class="card">${l.length?l.map(s=>`<div class="mov"><span class="burbuja b-az">${ic(s.tipo==="retiro"?"bank":"plus")}</span><div class="q"><b>${s.tipo==="retiro"?"Retiro":s.tipo==="bold"?"Recarga Bold":"Recarga"} · ${f2(s.monto)} SGUSD</b><small>${esc(s.codigo)} · ${esc(fecha(s.creado))}</small>${s.motivo?`<br><small>${esc(s.motivo)}</small>`:""}</div><span class="chip ${est[s.estado]?.[1]||""}">${est[s.estado]?.[0]||esc(s.estado)}</span></div>`).join(""):'<p class="ts">No tiene solicitudes.</p>'}</div></div>`)}

/* ---------- Perfil ---------- */
function perfil(){const u=S.u,saldo=Number(u.saldo);ver(`<div class="top"><h1 style="margin:0">Perfil</h1></div><div class="cont">
 <div class="card" style="text-align:center">${av(u.nombre,"g")}<h2 style="margin-top:10px">${esc(u.nombre)}</h2><p class="ts peq">${esc(u.email)} · ${esc(u.pais)}</p>
  <span class="chip ${u.verificado?"ok":""}">${u.verificado?ic("check",'style="width:14px;height:14px"')+" Identidad verificada":"Verificación de identidad pendiente"}</span></div>
 <div class="card niveles"><h3>Niveles de tarjeta</h3><p class="ts peq">Su tarjeta sube de nivel según el saldo que maneje.</p>${NIVELES.map((x,i)=>`<div class="mov"><span class="mini" style="${fondo(x.n)}"></span><div class="q"><b>${x.n}</b>${x===nivel(saldo)?' <span class="chip ok">Su nivel</span>':""}<br><small>${i<3?"Desde "+f2(x.d)+" hasta "+f2(NIVELES[i+1].d-0.01):"Desde "+f2(x.d)} SGUSD · Límite ${x.lim}</small></div></div>`).join("")}</div>
 <div class="card">
  <label class="opc" style="display:flex;align-items:center;gap:12px;cursor:pointer"><span class="burbuja b-az">${ic("globe")}</span><span class="q"><b>Moneda de mi país</b><br><small class="ts">Para ver su saldo en su moneda, a la tasa del día</small></span><select id="selMon" style="max-width:150px">${Object.keys(TASAS.monedas).filter(k=>NOMBRES_MON[k]).map(k=>`<option value="${k}" ${k===MON?"selected":""}>${NOMBRES_MON[k]}</option>`).join("")}</select></label><button class="opc" id="bPin"><span class="burbuja b-az">${ic("lock")}</span><span class="q"><b>Cambiar PIN</b><br><small class="ts">Se pide en cada envío y retiro</small></span>${ic("chev")}</button>
  <button class="opc" data-ir="polygon"><span class="burbuja b-az">${ic("globe")}</span><span class="q"><b>Mis SGUSD en Polygon</b><br><small class="ts">Enviar a MetaMask o recibir de vuelta</small></span>${ic("chev")}</button>
  <button class="opc" id="bHuella"><span class="burbuja b-az">${ic("finger")}</span><span class="q"><b>Huella o rostro</b><br><small class="ts">Registre este dispositivo para confirmar sin PIN</small></span>${ic("chev")}</button>
 </div>
 <div class="card">
  ${admin()?`<button class="opc" data-ir="superadmin"><span class="burbuja b-az">${ic("chart")}</span><span class="q"><b>Panel de control</b><br><small class="ts">Tesorería y seguridad</small></span>${ic("chev")}</button>`:""}
  <a class="opc" style="text-decoration:none;color:inherit" href="mailto:soporte.sgusd@skynetgenesis.com"><span class="burbuja b-az">${ic("help")}</span><span class="q"><b>Ayuda y soporte</b><br><small class="ts">soporte.sgusd@skynetgenesis.com · WhatsApp 304 437 5758</small></span>${ic("chev")}</a>
  ${urlVerif()?`<a class="opc" style="text-decoration:none;color:inherit" href="${esc(urlVerif())}" target="_blank" rel="noopener"><span class="burbuja b-az">${ic("globe")}</span><span class="q"><b>Verificar en Polygon</b><br><small class="ts">Último sello público de la bitácora</small></span>${ic("chev")}</a>`:""}
  <button class="opc" data-legal="terminos"><span class="burbuja b-az">${ic("doc")}</span><span class="q"><b>Términos y condiciones</b></span>${ic("chev")}</button>
  <button class="opc" data-legal="datos"><span class="burbuja b-az">${ic("lock")}</span><span class="q"><b>Política de datos</b></span>${ic("chev")}</button>
  <button class="opc" id="bSalir" style="color:var(--mal)"><span class="burbuja b-menos">${ic("out")}</span><span class="q"><b>Cerrar sesión</b></span></button>
 </div><p class="ts peq" style="text-align:center">Dólar SkyNet Genesis · v2.1</p></div>`,"perfil");
 $("#bSalir").onclick=salir;
 $("#bPin").onclick=cambiarPin;
 if($("#selMon"))$("#selMon").onchange=e=>{MON=e.target.value;try{localStorage.setItem("sgusd-moneda",MON)}catch(x){}aviso("Moneda: "+NOMBRES_MON[MON])};
 $("#bHuella").onclick=async()=>{if(!WA()||!window.PublicKeyCredential)return aviso("Este navegador no permite huella");
  try{const op=await api("/api/huella/registro/opciones",{});const resp=await WA().startRegistration({optionsJSON:op});
   pedirFactor("Confirme con su PIN",async f=>{if(!f.pin)throw new Error("Para registrar la huella use su PIN");await api("/api/huella/registro/verificar",{respuesta:resp,pin:f.pin});aviso("Huella registrada en este dispositivo")})}
  catch(e){aviso(e.name==="NotAllowedError"?"Registro cancelado":e.name==="InvalidStateError"?"Este dispositivo ya está registrado":e.message)}};
}
function cambiarPin(){ver(barra("Cambiar PIN","perfil")+`<div class="cont"><div class="card">
 <p class="ts">Por seguridad le pedimos su contraseña y su PIN actual.</p>
 <label for="cpk">Contraseña</label><input id="cpk" type="password" autocomplete="current-password">
 <label for="cpa">PIN actual</label><input id="cpa" type="password" inputmode="numeric" maxlength="6" autocomplete="off">
 <label for="cpn">PIN nuevo</label><input id="cpn" type="password" inputmode="numeric" maxlength="6" autocomplete="off">
 <label for="cpr">Repita el PIN nuevo</label><input id="cpr" type="password" inputmode="numeric" maxlength="6" autocomplete="off">
 </div><button class="btn" id="bCp">Cambiar PIN</button></div>`);
 $("#bCp").onclick=()=>ocupado($("#bCp"),async()=>{const n=$("#cpn").value;if(!/^\d{6}$/.test(n))throw new Error("PIN no válido");if(n!==$("#cpr").value)throw new Error("Los PIN nuevos no coinciden");
  await api("/api/pin",{clave:$("#cpk").value,pin:$("#cpa").value,pin_nuevo:n});exito("PIN cambiado","✓",[["Cuenta",S.u.email],["Desde ahora","Use su PIN nuevo en cada operación"]],"perfil")});
}
function salir(){ponerToken(null);S={token:null,u:null,mov:[],sol:[]};bienvenida()}

/* ---------- Registro ---------- */
function registro(){ver(barra("Crear billetera","bienvenida")+`<div class="cont"><div class="card">
 <label for="rn">Nombre completo</label><input id="rn" autocomplete="name" maxlength="80">
 <label for="rc">Correo</label><input id="rc" type="email" autocomplete="email" maxlength="120">
 <label for="rt">Celular</label><input id="rt" inputmode="tel" autocomplete="tel" maxlength="16">
 <label for="rp">País</label><select id="rp">${["Colombia","México","Panamá","Perú","Ecuador","España","Estados Unidos","Otro"].map(p=>`<option>${p}</option>`).join("")}</select>
 <label for="rk">Contraseña (mínimo 10 caracteres)</label><input id="rk" type="password" autocomplete="new-password">
 <label for="rq">Cree su PIN para confirmar operaciones</label><input id="rq" type="password" inputmode="numeric" maxlength="6" autocomplete="off">
 <label style="display:flex;gap:10px;align-items:flex-start;font-weight:500;color:var(--tx)"><input id="rac" type="checkbox" style="width:auto;min-height:0;margin-top:4px"><span>Acepto los <a href="#" data-legal="terminos">términos y condiciones</a> y la <a href="#" data-legal="datos">política de tratamiento de datos</a> (Ley 1581 de 2012).</span></label>
 </div><button class="btn" id="bSig">Crear billetera</button></div>`);
 $("#bSig").onclick=()=>ocupado($("#bSig"),async()=>{const email=$("#rc").value.trim().toLowerCase(),clave=$("#rk").value;
  const cel=$("#rt").value.replace(/[\s-]/g,"");
  if(!/^\d{6}$/.test($("#rq").value))throw new Error("PIN no válido");
  const r=await api("/api/registro",{nombre:$("#rn").value.trim(),email,celular:cel,pais:$("#rp").value,clave,pin:$("#rq").value,acepta:$("#rac").checked});
  const l=await pedirCodigo(await api("/api/login",{email,clave}));ponerToken(l.token);await cargar();
  exito("¡Billetera creada!",r.usuario.codigo,[["Titular",r.usuario.nombre],["Correo",email],["Tipo de usuario",r.usuario.rol==="superadmin"?"Superadministrador":"Usuario"]],r.usuario.rol==="superadmin"?"superadmin":"inicio")});
}

/* ---------- Superadministrador ---------- */
const MEDIOS=["Efectivo en oficina","Consignación bancaria","Transferencia internacional","PayPal","Bold (pago verificado)","Corrección de un error"];
const MOTIVOS=["Corrección de un depósito equivocado","Devolución del dinero al usuario","Orden de autoridad competente"];
let A={};
async function superadmin(){if(!admin())return inicio();
 try{const sup=S.u.rol==="superadmin";const [r,us,so,bi,ve]=await Promise.all([api("/api/admin/resumen"),api("/api/admin/usuarios"),api("/api/admin/solicitudes"),sup?api("/api/admin/bitacora"):Promise.resolve({registros:[]}),(sup?api("/api/admin/verificacion"):Promise.resolve({})).catch(()=>({}))]);A={r,us:us.usuarios,so:so.solicitudes,bi:bi.registros,sup,ve};if(ve&&ve.explorador)RED={base:ve.explorador,contrato:ve.contrato||null}}catch(e){return aviso(e.message)}
 const {r,us,so,bi,sup}=A,e=Number(r.circulacion)+Number(r.comisiones),res=Math.min(Number(r.reserva),Number(r.reserva_cert??r.reserva)),cob=e?Math.min(res/e,1):1,pct=e?Math.round(res/e*1000)/10:100;
 ver(`<div class="top"><div class="esp"><small class="ts">SkyNet Genesis</small><h1 style="margin:0">${sup?"Centro de mando":"Panel de control"}</h1><small class="ts" style="display:block">Sesión activa: <b>${esc(S.u.nombre)}</b> · ${esc(S.u.email)}</small>${sup?`<small class="ts"><a href="#zBanco" data-salto>Banco SGUSD</a> · <a href="#zSkc" data-salto>SkyNet Coin (SKC)</a></small>`:""}</div>${sup?"":`<button class="btn sec" data-ir="inicio" style="width:auto;min-height:44px;padding:8px 16px">${ic("home")} Mi billetera · enviar dinero</button>`}<button class="redondo" id="bSal" aria-label="Salir">${ic("out")}</button></div><div class="cont${sup?" tablero":""}">
 ${sup?`<h2 class="secc" id="zBanco">${ic("bank",'style="vertical-align:-4px;color:var(--azc)"')} Banco SGUSD</h2>`:""}
 <div class="kpi"><div class="ancho"><small>SGUSD en circulación</small><b class="num">${f2(r.circulacion)}</b></div><div class="ancho"><small>Reserva en uso</small><b class="num">${f2(r.reserva)}</b></div>${r.reserva_cert!=null?`<div class="ancho"><small>Reserva libre</small><b class="num" style="color:var(--ok)">${f2(Math.max(Number(r.reserva_cert||0)-e,0))}</b></div>`:""}<div><small>Comisiones ganadas</small><b class="num" style="color:var(--ok)">${f2(r.comisiones)}</b></div><div><small>Usuarios</small><b class="num">${r.usuarios}</b></div></div>
 <div class="card"><div class="anillo"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="var(--sv)" stroke-width="12"/><circle cx="50" cy="50" r="42" fill="none" stroke="${r.respaldada?"var(--ok)":"var(--mal)"}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${264*cob} 264" transform="rotate(-90 50 50)"/><text x="50" y="56" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">${pct}%</text></svg>
  <div><h3>Respaldo 1 a 1</h3>${r.respaldada?'<span class="chip ok">✓ Respaldada</span><p class="ts peq" style="margin-top:6px">La reserva cubre todo el dinero de los usuarios y las comisiones.</p>':'<span class="chip no">⚠ Falta respaldo</span><p class="ts peq" style="margin-top:6px">La reserva no alcanza. Revise de inmediato.</p>'}</div></div>
  <button class="btn sec" id="bConc" style="margin-top:10px">${ic("check")} Conciliar libro contable</button></div>
 ${sup?`<div class="card"><h3>${ic("bank",'style="vertical-align:-5px;color:var(--azc)"')} Reserva certificada</h3><p class="ts peq">Dinero real fuera de la app (banco o USDC), con su extracto. Nadie puede acreditar SGUSD por encima de esta cifra; las recargas con Bold la suben solas.</p>
  <div class="det"><span>Reserva certificada</span><b class="num">${f2(r.reserva_cert||0)} USD</b></div><div class="det"><span>Soporte</span><b>${esc(r.reserva_cert_soporte||"—")}</b></div><div class="det"><span>Actualizada</span><b>${r.reserva_cert_fecha?esc(fecha(r.reserva_cert_fecha)):"—"}</b></div><div class="det"><span>Espacio para acreditar</span><b class="num">${f2(Math.max(Number(r.reserva_cert||0)-e,0))} SGUSD</b></div>
  <div class="fila" style="margin-top:10px"><button class="btn sec" id="bCert">Actualizar con extracto</button><button class="btn sec" id="bPub">${ic("shield")} Ver informe de reserva</button></div><button class="btn sec" id="bLlave" style="margin-top:8px">${ic("lock")} Llave de socios</button></div>`:""}
 ${sup?`<div class="card"><h3>Seguridad</h3><p class="ts">${r.pausa?"El servicio está <b>en pausa</b>: nadie puede mover dinero.":"El servicio funciona con normalidad."}</p><button class="btn ${r.pausa?"ok":"peligro"}" id="bPausa">${r.pausa?"Reanudar el servicio":"Pausa de emergencia"}</button></div>`:""}
 <div class="card"><h3>${ic("bank",'style="vertical-align:-5px;color:var(--azc)"')} Tesorería</h3><p class="ts peq">Cada movimiento exige soporte, su PIN o huella, y queda en una bitácora sellada que no se puede borrar ni modificar.</p>
 <h3 style="margin-top:12px">Solicitudes por resolver <span class="chip ${so.length?"no":"ok"}">${so.length}</span></h3>
 ${so.length?so.map(s=>`<div class="mov"><span class="burbuja b-az">${ic(s.tipo==="retiro"?"bank":"doc")}</span><div class="q"><b>${esc(s.nombre)} · ${s.tipo}</b><small>${esc(s.medio||"")} · ${esc(s.soporte||"")}${s.pesos?" · "+cop(s.pesos):""}${s.destino?" · "+esc(s.destino):""}</small><br><small>${esc(s.codigo)} · ${esc(fecha(s.creado))}</small></div>${sup?`<div style="display:flex;flex-direction:column;gap:6px"><button class="btn ok" data-apr="${esc(s.codigo)}" style="width:auto;min-height:40px;padding:6px 12px">Aprobar ${f2(s.monto)}</button><button class="btn sec" data-rech="${esc(s.codigo)}" style="width:auto;min-height:40px;padding:6px 12px">Rechazar</button></div>`:`<b class="num">${f2(s.monto)}</b>`}</div>`).join(""):'<p class="ts">No hay solicitudes pendientes.</p>'}
 <div class="fila" style="margin-top:14px"><button class="btn" id="bDep">${ic("plus")} Depositar</button>${sup?`<button class="btn sec" id="bRev">Revertir saldo</button>`:""}</div>
 ${sup?`<h3 style="margin-top:18px">Bitácora de seguridad</h3>
 ${bi.length?bi.slice(0,8).map(x=>`<div class="mov"><span class="burbuja b-az">${ic("lock")}</span><div class="q"><b>${esc(x.accion)}</b><small>${esc(x.detalle)}</small><br><small>#${x.n} · ${esc(fecha(x.creado))} · ${esc(x.actor)} · sello ${esc(String(x.sello).slice(0,10))}…</small></div></div>`).join(""):'<p class="ts">Aún no hay registros.</p>'}
 <div class="fila" style="margin-top:10px"><button class="btn sec" id="bVerif">${ic("shield")} Verificar bitácora</button><button class="btn sec" id="bAnc">${ic("globe")} Sellar en Polygon</button></div>${A.ve&&A.ve.billetera_sellos?`<p class="ts peq" style="margin-top:8px;word-break:break-all"><b>Billetera de sellos (pública)</b>: ${esc(A.ve.billetera_sellos)} <button class="btn sec" id="bCopB" style="width:auto;min-height:32px;padding:2px 10px;display:inline-flex">Copiar</button><br>Saldo para sellos: ${A.ve.saldo_sellos!=null?esc(Number(A.ve.saldo_sellos).toFixed(4))+" POL":"—"}${Number(A.ve.saldo_sellos)>0?"":" · <b>Sin POL</b>: mientras tanto sella la tesorería y el botón público «Verificar en Polygon» no aparece"}${A.ve.sello_publico?` · <a href="${esc(A.ve.sello_publico.enlace)}" target="_blank" rel="noopener">último sello público</a>`:""}</p>`:""}${A.ve&&A.ve.billetera?`<p class="ts peq" style="word-break:break-all"><b>Tesorería (privada, no se enlaza al público)</b>: ${esc(A.ve.billetera)}</p>`:""}`:""}</div>
 ${sup?`<div class="card" id="zCadena"><h3>Moneda en Polygon</h3><p class="ts peq">Consultando…</p></div><div class="card" id="zBolsa"><h3>Bolsa en QuickSwap</h3><p class="ts peq">Consultando…</p></div>`:""}
 <div class="card"><h3>Usuarios</h3>${us.map(u=>`<div class="mov">${av(u.nombre)}<div class="q"><b>${esc(u.nombre)}</b><small>${esc(u.email)} · <span class="num">${f2(u.saldo)}</span> SGUSD</small><br><span class="chip ${u.congelada?"no":"ok"}">${u.congelada?"Congelada":u.rol==="usuario"?"Activa":u.rol}</span></div>${sup&&u.email!==S.u.email?`<button class="btn sec" data-cong="${esc(u.email)}" data-v="${u.congelada?0:1}" style="width:auto;min-height:44px;padding:8px 12px">${u.congelada?"Descongelar":"Congelar"}</button>`:""}</div>`).join("")}</div>
 <p class="peq" style="margin-top:10px">${RED.contrato?`<a href="${urlMoneda()}" target="_blank" rel="noopener">Moneda en Polygon: ${esc(RED.contrato.slice(0,10))}…</a>`:sup?`<button class="btn sec" id="bMoneda" style="width:auto">${ic("globe")} Publicar la moneda en Polygon</button>`:""}</p></div>${sup?`<div class="skc incr" id="zSkc"><h2 class="secc">${ic("chart",'style="vertical-align:-4px;color:#B48CF0"')} SkyNet Coin (SKC)</h2><div class="card"><p class="nota" id="skcAv">Leyendo la red Polygon…</p></div></div>`:""}`);
 $("#bSal").onclick=salir;
 if(sup){document.body.classList.add("ancho");$$("[data-salto]").forEach(a=>a.onclick=e=>{e.preventDefault();const z=$(a.getAttribute("href"));if(z)z.scrollIntoView({behavior:"smooth"})});
  const z0=document.createElement("div");z0.className="merc-sup";z0.innerHTML='<h2 class="secc" id="zMercS">Mercados en vivo</h2><div id="zMercSup"></div>';$(".tablero").after(z0);merc("zMercSup");
  const cx={$,$$,ver,ic,aviso,ocupado,ir,S},z=$("#zSkc"),va=()=>window.skcIncrustar(cx,z);if(window.skcIncrustar)va();else{const t=document.createElement("script");t.src="skc.js?v=5";t.onload=va;t.onerror=()=>{$("#skcAv").textContent="No se pudo cargar SKC"};document.head.appendChild(t)}}
 $("#bConc").onclick=()=>ocupado($("#bConc"),async()=>{const c=await api("/api/admin/conciliar");aviso(c.cuadra?"✓ El libro contable cuadra":"⚠ Descuadre: "+c.errores.join("; "))});
 if($("#bCert"))$("#bCert").onclick=()=>formCert();if($("#bPub"))$("#bPub").onclick=()=>reservaPublica("superadmin");if($("#bLlave"))$("#bLlave").onclick=formLlaveSocios;
 if(!sup){$("#bDep").onclick=()=>formTesoreria("dep");return}
 $("#bPausa").onclick=()=>pedirFactor(r.pausa?"Reanudar servicio":"Pausa de emergencia",async f=>{await api("/api/admin/pausa",{activar:!r.pausa,...f});aviso(r.pausa?"Servicio reanudado":"Servicio en pausa");superadmin()});
 $$("[data-cong]").forEach(b=>b.onclick=()=>pedirFactor(b.dataset.v==="1"?"Congelar cuenta":"Descongelar cuenta",async f=>{await api("/api/admin/congelar",{email:b.dataset.cong,congelar:b.dataset.v==="1",...f});aviso("Listo");superadmin()}));
 $$("[data-apr]").forEach(b=>b.onclick=()=>resolver(so.find(s=>s.codigo===b.dataset.apr),true));
 $$("[data-rech]").forEach(b=>b.onclick=()=>resolver(so.find(s=>s.codigo===b.dataset.rech),false));
 $("#bDep").onclick=()=>formTesoreria("dep");$("#bRev").onclick=()=>formTesoreria("rev");
 $("#bVerif").onclick=()=>ocupado($("#bVerif"),async()=>{const v=await api("/api/admin/bitacora/verificar");aviso(v.integra?`✓ Bitácora íntegra: ${v.registros} registros sin alterar`:`⚠ ALERTA: el registro #${v.registro} fue alterado`)});
 if($("#bCopB"))$("#bCopB").onclick=async()=>{try{await navigator.clipboard.writeText(A.ve.billetera_sellos);aviso("Dirección copiada")}catch(e){aviso(A.ve.billetera_sellos)}};
 if($("#zBolsa"))api("/api/admin/bolsa").then(b=>{const z=$("#zBolsa");if(!z)return;const k=b.cadena,rs=k&&k.reservas;
  const ln=(t,v)=>`<div class="det"><span>${t}</span><b class="num">${v}</b></div>`;
  z.innerHTML=`<h3>Bolsa en QuickSwap <span class="chip ${rs?"ok":"no"}">${rs?"Creada":"Sin crear"}</span></h3>
  <p class="ts peq">Billetera aparte de la bolsa. Envíe aquí los USDC y un poco de POL, siempre por la red <b>Polygon</b>:</p>
  <p class="num" style="word-break:break-all;font-size:13px">${esc(b.direccion||"—")} ${b.direccion?`<a href="#" id="bbCop">copiar</a> · <a href="${esc(b.enlace)}" target="_blank" rel="noopener">ver ↗</a>`:""}</p>
  ${ln("Cupo de bolsa",f2(b.cupo)+" SGUSD")}${ln("Emitido para la bolsa",f2(b.emitido)+" SGUSD")}${ln("Libre en el cupo",f2(b.libre_cupo))}${ln("Reserva libre",f2(b.libre_reserva)+" USD")}
  ${k?ln("En la billetera · SGUSD",f2(k.sgusd))+ln("En la billetera · USDC",f2(Number(k.usdc)+Number(k.usdc_puente)))+ln("En la billetera · POL",Number(k.pol).toFixed(4)):`<p class="ts peq">${esc(b.error||"")}</p>`}
  ${rs&&rs.precio!=null&&Math.abs(rs.precio-1)>0.02?`<p class="ts peq" style="color:#ffb4a8;font-weight:600">⚠ El precio se alejó de 1 (${rs.precio.toFixed(4)} USDC). Revise la bolsa.</p>`:""}${rs?ln("Bolsa · SGUSD",f2(rs.sgusd))+ln("Bolsa · USDC",f2(rs.usdc))+ln("Precio 1 SGUSD",(rs.precio==null?"—":rs.precio.toFixed(4))+" USDC")+`<p class="ts peq"><a href="${esc(k.enlace_par)}" target="_blank" rel="noopener">Ver la bolsa en Polygon ↗</a></p>`:""}
  ${b.pendiente?`<p class="ts peq">Emisión en curso: <a href="${RED.base}/tx/${esc(b.pendiente)}" target="_blank" rel="noopener">ver</a> · <a href="#" id="bbConf">revisar confirmación</a></p>`:""}
  <label for="bbM">Cantidad (SGUSD)</label><input id="bbM" class="num" type="number" inputmode="decimal" step="0.01" min="0">
  <div class="fila" style="flex-wrap:wrap;gap:8px;margin-top:8px"><button class="btn sec" id="bbCupo">1. Fijar cupo</button><button class="btn sec" id="bbEm">2. Emitir a la bolsa</button><button class="btn" id="bbCrear">3. ${rs?"Ampliar":"Crear"} bolsa 1:1</button></div>
  <p class="ts peq">La bolsa se crea a 1 SGUSD = 1 USDC con la misma cantidad de cada una.</p>
  ${rs?`<button class="btn sec" id="bbRet" style="margin-top:8px;border-color:#c0392b;color:#ffb4a8">⛔ Retirar de la bolsa (emergencia)</button>`:""}`;
  if($("#bbRet"))$("#bbRet").onclick=()=>{const p=window.prompt("¿Qué porcentaje de la bolsa desea retirar? (1 a 100)","100");const n=Math.round(Number(p));if(!(n>=1&&n<=100))return;if(!window.confirm("Se sacará el "+n+"% de la bolsa. Los SGUSD y USDC vuelven a la billetera de la bolsa. ¿Continuar?"))return;pedirFactor("Retirar "+n+"% de la bolsa",async f=>{await api("/api/admin/bolsa/retirar",{porcentaje:n,...f});aviso("Retiro enviado a Polygon");superadmin()})};
  const cant=()=>{const m=Math.round(Number($("#bbM").value)*100)/100;if(!(m>0)){aviso("Escriba una cantidad válida");return 0}return m};
  if($("#bbCop"))$("#bbCop").onclick=ev=>{ev.preventDefault();navigator.clipboard.writeText(b.direccion).then(()=>aviso("Dirección copiada"))};
  if($("#bbConf"))$("#bbConf").onclick=async ev=>{ev.preventDefault();try{const r=await api("/api/admin/bolsa/confirmar",{});aviso("Emisión: "+r.estado);superadmin()}catch(e){aviso(e.message)}};
  $("#bbCupo").onclick=()=>{const m=cant();if(!m)return;pedirFactor("Fijar cupo de bolsa en "+f2(m),async f=>{await api("/api/admin/bolsa/cupo",{monto:m.toFixed(2),...f});aviso("Cupo fijado");superadmin()})};
  $("#bbEm").onclick=()=>{const m=cant();if(!m)return;if(!window.confirm("Se crearán "+f2(m)+" SGUSD en Polygon para la bolsa. ¿Continuar?"))return;pedirFactor("Emitir "+f2(m)+" SGUSD a la bolsa",async f=>{const r=await api("/api/admin/bolsa/emitir",{monto:m.toFixed(2),...f});aviso("Emisión enviada a Polygon");superadmin()})};
  $("#bbCrear").onclick=()=>{const m=cant();if(!m)return;if(!window.confirm("¿Tiene el concepto ESCRITO del abogado? Se pondrán "+f2(m)+" SGUSD y "+f2(m)+" USDC en QuickSwap (red real, público)."))return;pedirFactor((rs?"Ampliar":"Crear")+" bolsa con "+f2(m),async f=>{const r=await api("/api/admin/bolsa/crear",{monto:m.toFixed(2),abogado:true,...f});aviso("Bolsa enviada a Polygon");superadmin()})};
 }).catch(e=>{const z=$("#zBolsa");if(z)z.innerHTML='<h3>Bolsa en QuickSwap</h3><p class="ts peq">'+esc(e.message)+'</p>'});
 if($("#zCadena"))api("/api/admin/cadena").then(c=>{const z=$("#zCadena");if(!z)return;z.innerHTML=`<h3>Moneda en Polygon <span class="chip ${c.activa?"ok":"no"}">${c.activa?"Encendida":"Apagada"}</span></h3>
 <p class="ts peq">${c.activa?"Cada recarga crea SGUSD en Polygon y cada retiro los destruye; el total en Polygon se iguala al de la app cada 10 minutos.":"Los saldos viven solo en la app. Encender solo con el visto bueno del abogado."}</p>
 <div class="mov"><div class="q"><b>En la app</b><small>${esc(c.objetivo)} SGUSD</small></div><div class="q"><b>En Polygon</b><small>${c.suministro==null?"—":esc(c.suministro)+" SGUSD"}</small></div></div>
 ${c.pendiente?`<p class="ts peq">Ajuste en curso: <a href="${RED.base}/tx/${esc(c.pendiente)}" target="_blank" rel="noopener">ver</a></p>`:""}
 <button class="btn ${c.activa?"sec":""}" id="bCadena" style="margin-top:10px">${c.activa?"Apagar moneda en Polygon":"Encender moneda en Polygon"}</button>`;
 $("#bCadena").onclick=()=>{if(!c.activa&&!confirmarTexto())return;pedirFactor(c.activa?"Apagar moneda en Polygon":"Encender moneda en Polygon",async f=>{const r=await api("/api/admin/cadena",{activar:!c.activa,...f});aviso(r.activa?"Encendida · "+(r.estado||""):"Apagada");superadmin()})}}).catch(e=>{const z=$("#zCadena");if(z)z.innerHTML='<h3>Moneda en Polygon</h3><p class="ts peq">'+esc(e.message)+'</p>'});
 if($("#bMoneda"))$("#bMoneda").onclick=()=>pedirFactor("Publicar la moneda en Polygon",async f=>{const r=await api("/api/admin/contrato",f);RED.contrato=r.contrato;aviso("Moneda publicada en Polygon");superadmin()});
 $("#bAnc").onclick=()=>ocupado($("#bAnc"),async()=>{const a=await api("/api/admin/anclar",{});if(a.tx){aviso(a.publico?"Sello público en Polygon":"Sello hecho con la tesorería (la billetera de sellos no tiene POL)");window.open(RED.base+"/tx/"+a.tx,"_blank","noopener")}else aviso(a.motivo||"Nada nuevo que sellar")});
}
function resolver(s,aprobar){
 ver(barra(aprobar?"Aprobar solicitud":"Rechazar solicitud","superadmin")+`<div class="cont"><div class="card"><h2>${aprobar?"Aprobar":"Rechazar"} ${s.tipo} de ${f2(s.monto)} SGUSD</h2>
 <div class="det"><span>Usuario</span><b>${esc(s.nombre)}</b></div><div class="det"><span>Medio</span><b>${esc(s.medio||"")}</b></div><div class="det"><span>Soporte</span><b>${esc(s.soporte||"")}</b></div>${s.destino?`<div class="det"><span>Destino</span><b>${esc(s.destino)}</b></div>`:""}
 ${aprobar&&s.tipo!=="retiro"?`<label for="zc">Para evitar errores, escriba otra vez la cantidad</label><input id="zc" class="num" type="number" inputmode="decimal" step="0.01">`:""}
 ${aprobar&&s.tipo==="retiro"?`<label for="zs">Soporte del pago al banco (obligatorio)</label><input id="zs" maxlength="80">`:""}
 ${!aprobar?`<label for="zm">Motivo del rechazo</label><input id="zm" maxlength="160">`:""}</div>
 <button class="btn ${aprobar?"ok":"peligro"}" id="bSi">Confirmar con PIN</button></div>`);
 $("#bSi").onclick=()=>{const b={};if($("#zc"))b.cantidad=$("#zc").value;if($("#zs"))b.soporte=$("#zs").value.trim();if($("#zm"))b.motivo=$("#zm").value.trim();
  if(b.motivo!==undefined&&b.motivo.length<3)return aviso("Escriba el motivo");if(b.soporte!==undefined&&b.soporte.length<3)return aviso("Escriba el soporte");
  pedirFactor("PIN de superadministrador",async f=>{await api(`/api/admin/solicitudes/${encodeURIComponent(s.codigo)}/${aprobar?"aprobar":"rechazar"}`,{...b,...f});aviso(aprobar?"Solicitud aprobada":"Solicitud rechazada");if(s.email===S.u.email)await refrescar();superadmin()})};
}
function formTesoreria(tipo){const dep=tipo==="dep",us=A.us||[];
 ver(barra(dep?"Depositar dólares digitales":"Revertir saldo","superadmin")+`<div class="cont"><div class="card">
 <p class="ts">${dep?(A.sup?"Acredita SGUSD a un usuario por un pago recibido fuera de la app. La reserva sube en la misma cantidad.":"Deja la solicitud de depósito para que el superadministrador la apruebe."):"Descuenta SGUSD de un usuario para corregir un error o devolverle su dinero por fuera de la app. Nada se borra: queda el registro del movimiento contrario."}</p>
 <label for="tu">Usuario</label><select id="tu">${us.map(u=>`<option value="${esc(u.email)}">${esc(u.nombre)} · ${f2(u.saldo)} SGUSD</option>`).join("")}</select>
 <label for="tm">Cantidad en SGUSD</label><input id="tm" class="num" type="number" inputmode="decimal" min="0.01" step="0.01">
 <label for="tmed">${dep?"Medio por el que llegó el dinero":"Motivo"}</label><select id="tmed">${(dep?MEDIOS:MOTIVOS).map(m=>`<option>${m}</option>`).join("")}</select>
 <label for="tref">Número de comprobante o soporte (obligatorio)</label><input id="tref" maxlength="80">
 ${dep?`<label for="tnota">Observación</label><input id="tnota" maxlength="120">`:""}
 <label style="display:flex;gap:10px;align-items:flex-start;font-weight:500;color:var(--tx)"><input id="tchk" type="checkbox" style="width:auto;min-height:0;margin-top:4px">${dep?"Confirmo que el dinero ya está en la cuenta de reserva de SkyNet Genesis.":"Confirmo que este descuento está soportado y autorizado."}</label>
 </div><button class="btn ${dep?"":"peligro"}" id="bSig">Revisar</button></div>`);
 $("#bSig").onclick=()=>{const email=$("#tu").value,u=us.find(x=>x.email===email),m=Math.round(Number($("#tm").value)*100)/100,med=$("#tmed").value,ref=$("#tref").value.trim(),nota=$("#tnota")?$("#tnota").value.trim():"";
  if(!u)return aviso("Elija un usuario");if(!(m>0))return aviso("Escriba una cantidad válida");if(ref.length<3)return aviso("El comprobante o soporte es obligatorio");if(!$("#tchk").checked)return aviso("Debe marcar la confirmación");
  if(!dep&&m>Number(u.saldo)+1e-9)return aviso("El usuario no tiene ese saldo");
  ver(barra("Confirmar","superadmin")+`<div class="cont"><div class="card"><h2>${dep?"Depositar":"Revertir"} ${f2(m)} SGUSD</h2>
   <div class="det"><span>Usuario</span><b>${esc(u.nombre)}</b></div><div class="det"><span>${dep?"Medio":"Motivo"}</span><b>${esc(med)}</b></div><div class="det"><span>Soporte</span><b>${esc(ref)}</b></div><div class="det"><span>Saldo después</span><b class="num">${f2(dep?Number(u.saldo)+m:Number(u.saldo)-m)} SGUSD</b></div>
   <label for="trep">Para evitar errores, escriba otra vez la cantidad</label><input id="trep" class="num" type="number" inputmode="decimal" step="0.01"></div>
   <div class="fila"><button class="btn sec" id="bNo">← Corregir</button><button class="btn ${dep?"":"peligro"}" id="bSi">Confirmar con PIN</button></div></div>`);
  $("#bNo").onclick=()=>formTesoreria(tipo);
  $("#bSi").onclick=()=>{const rep=$("#trep").value;if(Math.round(Number(rep)*100)/100!==m)return aviso("La cantidad no coincide");
   pedirFactor(dep?"Depositar "+f2(m):"Revertir "+f2(m),async f=>{
    const cuerpo={email,monto:m.toFixed(2),cantidad_repetida:Number(rep).toFixed(2),soporte:ref,confirmo:true,...f};
    const r=dep?await api("/api/admin/depositar",{...cuerpo,medio:med,nota}):await api("/api/admin/revertir",{...cuerpo,motivo:med});
    if(email===S.u.email)await refrescar();
    exito(r.pendiente?"Depósito enviado para aprobación":dep?"Depósito realizado":"Saldo revertido",`${dep?"+":"−"}${f2(m)} SGUSD`,[["Usuario",u.nombre],[dep?"Medio":"Motivo",med],["Soporte",ref],["Nº de operación",r.codigo]],"superadmin")})}};
}

function formCert(){const r=A.r||{},e=Number(r.circulacion||0)+Number(r.comisiones||0);
 ver(barra("Reserva certificada","superadmin")+`<div class="cont"><div class="card"><p class="ts">Escriba el total de dinero real que respalda las SGUSD, tal como aparece en el extracto bancario o certificado. No puede ser menor a lo que ya circula (${f2(e)}).</p>
 <label for="cm">Reserva total en dólares</label><input id="cm" class="num" type="number" inputmode="decimal" min="0.01" step="0.01">
 <label for="cs">Soporte: banco, número de extracto o certificado y fecha (obligatorio)</label><input id="cs" maxlength="120" placeholder="Ej.: Bancolombia, extracto 12345, 11 dic 2026">
 <label style="display:flex;gap:10px;align-items:flex-start;font-weight:500;color:var(--tx)"><input id="cchk" type="checkbox" style="width:auto;min-height:0;margin-top:4px">Confirmo que ese dinero existe a nombre de SkyNet Genesis y que guardo el extracto.</label>
 </div><button class="btn" id="bCs">Revisar</button></div>`);
 $("#bCs").onclick=()=>{const m=Math.round(Number($("#cm").value)*100)/100,sop=$("#cs").value.trim();
  if(!(m>0))return aviso("Escriba una cantidad válida");if(m<e-1e-9)return aviso("No puede ser menor a lo que circula");if(sop.length<5)return aviso("Escriba el soporte");if(!$("#cchk").checked)return aviso("Debe marcar la confirmación");
  ver(barra("Confirmar","superadmin")+`<div class="cont"><div class="card"><h2>Reserva certificada: ${f2(m)} USD</h2><div class="det"><span>Antes</span><b class="num">${f2(r.reserva_cert||0)}</b></div><div class="det"><span>Soporte</span><b>${esc(sop)}</b></div>
   <label for="crep">Para evitar errores, escriba otra vez la cantidad</label><input id="crep" class="num" type="number" inputmode="decimal" step="0.01"></div>
   <div class="fila"><button class="btn sec" id="bNo">← Corregir</button><button class="btn" id="bSi">Confirmar con PIN</button></div></div>`);
  $("#bNo").onclick=formCert;
  $("#bSi").onclick=()=>{const rep=$("#crep").value;if(Math.round(Number(rep)*100)/100!==m)return aviso("La cantidad no coincide");
   pedirFactor("Actualizar reserva",async f=>{await api("/api/admin/reserva-cert",{monto:m.toFixed(2),cantidad_repetida:Number(rep).toFixed(2),soporte:sop,confirmo:true,...f});aviso("Reserva certificada actualizada");superadmin()})}};
}
function accesoSocios(){
 ver(barra("Acceso socios","bienvenida")+`<div class="cont"><div class="card"><p class="ts">Escriba la llave de socios para ver el informe de reserva.</p>
 <label for="sk">Llave de socios</label><input id="sk" type="password" autocomplete="off" maxlength="80"></div><button class="btn" id="bSk">Ver informe</button></div>`);
 const ir=()=>ocupado($("#bSk"),async()=>{const r=await fetch(API+"/api/socios",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({llave:$("#sk").value})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||"Llave no válida");reservaPublica("bienvenida",d)});
 $("#bSk").onclick=ir;$("#sk").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();ir()}};
}
function formLlaveSocios(){
 ver(barra("Llave de socios","superadmin")+`<div class="cont"><div class="card"><p class="ts">Una sola llave para todos los socios. No identifica a nadie. Al cambiarla, la anterior deja de servir.</p>
 <label for="l1">Nueva llave (mínimo 12 caracteres)</label><input id="l1" type="password" autocomplete="new-password" maxlength="80">
 <label for="l2">Repita la llave</label><input id="l2" type="password" autocomplete="new-password" maxlength="80"></div><button class="btn" id="bL">Guardar con PIN</button></div>`);
 $("#bL").onclick=()=>{const a=$("#l1").value,b=$("#l2").value;if(a.length<12)return aviso("Mínimo 12 caracteres");if(a!==b)return aviso("Las llaves no coinciden");
  pedirFactor("Guardar llave de socios",async f=>{await api("/api/admin/llave-socios",{llave:a,...f});aviso("Llave de socios guardada");superadmin()})};
}
// Informe de reserva (privado)
async function reservaPublica(volver,datos){const v=volver||(S.u?(admin()?"superadmin":"inicio"):"bienvenida");
 ver(barra("Informe de reserva (privado)",v)+`<div class="cont"><div class="card"><p class="ts">Consultando…</p></div></div>`);
 let x=datos;if(!x){try{x=await api("/api/reserva")}catch(e){return aviso(e.message)}}
 const p=x.polygon||{},cob=Math.min(x.cobertura,999);
 $("#app .cont").innerHTML=`<div class="card"><h2 style="margin-top:0">Cada SGUSD tiene su dólar</h2><p class="ts">SKYNETGENESIS S.A.S. · NIT 902115017-1. Informe privado: lo que circula y el dinero real que lo respalda. No comparta esta pantalla.</p>
 <div class="kpi"><div class="ancho"><small>SGUSD en circulación</small><b class="num">${f2(x.circulacion)}</b></div><div class="ancho"><small>Reserva certificada (USD)</small><b class="num">${f2(x.reserva)}</b></div></div>
 <p style="margin-top:12px">${x.respaldada?`<span class="chip ok">✓ Respaldo ${cob}%</span>`:`<span class="chip no">⚠ Respaldo ${cob}%</span>`}</p>
 <div class="det"><span>Soporte de la reserva</span><b>${esc(x.soporte||"—")}</b></div><div class="det"><span>Última actualización</span><b>${x.fecha?esc(fecha(x.fecha)):"—"}</b></div></div>
 <div class="card"><h3>Verifíquelo usted mismo en Polygon</h3>
 <div class="det"><span>SGUSD en la red Polygon</span><b class="num">${p.activa?(p.total==null?"—":f2(p.total)):"No emitida"}</b></div>
 ${p.enlace?`<p class="peq"><a href="${esc(p.enlace)}" target="_blank" rel="noopener">Ver la moneda en Polygonscan</a></p>`:""}
 ${x.sello?`<div class="det"><span>Último sello de la bitácora</span><b>${esc(fecha(x.sello.fecha))}</b></div><p class="peq"><a href="${esc(x.sello.enlace)}" target="_blank" rel="noopener">Ver el sello en Polygonscan</a></p>`:""}
 <p class="ts peq">La bitácora de movimientos está encadenada y sellada en Polygon: nadie puede alterarla sin que se note.</p></div>
 <p class="ts peq" style="margin-top:10px">SKYNETGENESIS S.A.S. no es un banco ni una entidad vigilada por la Superintendencia Financiera de Colombia. Consultado: ${esc(fecha(x.actualizado))}</p>`;
}

async function polygon(){ver(barra("Mis SGUSD en Polygon","perfil")+`<div class="cont"><p class="ts peq">Consultando…</p></div>`);
 let P;try{P=await api("/api/polygon")}catch(e){return aviso(e.message)}
 if(!P.activa){ver(barra("Mis SGUSD en Polygon","perfil")+`<div class="cont"><div class="card"><p class="ts">Esta función se activa pronto.</p></div></div>`);return}
 const eth=window.ethereum,cort=d=>d.slice(0,6)+"…"+d.slice(-4);
 ver(barra("Mis SGUSD en Polygon","perfil")+`<div class="cont">
 <div class="card"><h3>1. Mi billetera propia</h3><p class="ts peq">Vincule su billetera (MetaMask u otra) para enviar y recibir SGUSD en la red Polygon.</p>
  ${P.billeteras.length?P.billeteras.map(d=>`<div class="det"><span>Vinculada</span><b class="num">${esc(cort(d))}</b></div>`).join(""):`<p class="ts peq">Aún no tiene billeteras vinculadas.</p>`}
  ${eth?`<button class="btn sec" id="pgVin">Vincular con MetaMask</button><button class="btn sec" id="pgTok" style="margin-top:8px">Ver SGUSD en MetaMask</button>`:`<p class="ts peq">Para vincular, abra esta página dentro de la app MetaMask:</p><a class="btn sec" href="https://metamask.app.link/dapp/sgusd.skynetgenesis.com" target="_blank" rel="noopener">Abrir en MetaMask</a>`}</div>
 <div class="card"><h3>2. Enviar a Polygon</h3>
  <label for="pgDir">Dirección de destino (red Polygon)</label><input id="pgDir" list="pgL" autocomplete="off" placeholder="0x…" value="${esc(P.billeteras[0]||"")}"><datalist id="pgL">${P.billeteras.map(d=>`<option value="${esc(d)}">`).join("")}</datalist>
  <label for="pgM">Cantidad (SGUSD)</label><input id="pgM" class="num" type="number" inputmode="decimal" min="0.01" step="0.01">
  <div class="det"><span>Comisión (0,5 %)</span><b class="num" id="pgC">0,00</b></div>
  <button class="btn" id="pgEnv">Enviar a Polygon</button>
  <p class="ts peq">Solo red Polygon. Un envío a otra red o a una dirección equivocada no se puede recuperar.</p></div>
 <div class="card"><h3>3. Recibir desde Polygon</h3><p class="ts peq">Desde su billetera <b>vinculada</b>, envíe SGUSD por la red Polygon a esta dirección de depósito:</p>
  <p class="num" style="word-break:break-all;font-size:13px">${esc(P.deposito)} <a href="#" id="pgCop">copiar</a></p>
  <label for="pgTx">Luego pegue aquí el código de la transacción (0x…)</label><input id="pgTx" autocomplete="off" placeholder="0x…">
  <button class="btn" id="pgRec">Acreditar en mi billetera</button></div></div>`);
 const calc=()=>{$("#pgC").textContent=f2((Number($("#pgM").value)||0)*0.005)};$("#pgM").oninput=calc;
 $("#pgCop").onclick=ev=>{ev.preventDefault();navigator.clipboard.writeText(P.deposito).then(()=>aviso("Dirección copiada"))};
 if($("#pgVin"))$("#pgVin").onclick=async()=>{try{const [cta]=await eth.request({method:"eth_requestAccounts"});const firma=await eth.request({method:"personal_sign",params:[P.mensaje,cta]});await api("/api/polygon/vincular",{direccion:cta,firma});aviso("Billetera vinculada");polygon()}catch(e){aviso(e.message||"No se pudo vincular")}};
 if($("#pgTok"))$("#pgTok").onclick=async()=>{try{await eth.request({method:"wallet_switchEthereumChain",params:[{chainId:"0x89"}]})}catch(e){}try{await eth.request({method:"wallet_watchAsset",params:{type:"ERC20",options:{address:P.contrato,symbol:"SGUSD",decimals:6}}})}catch(e){aviso(e.message)}};
 $("#pgEnv").onclick=()=>{const d=$("#pgDir").value.trim(),m=Math.round(Number($("#pgM").value)*100)/100;if(!/^0x[0-9a-fA-F]{40}$/.test(d))return aviso("Escriba una dirección válida (0x…)");if(!(m>0))return aviso("Escriba una cantidad válida");if(!window.confirm("Se enviarán "+f2(m)+" SGUSD a "+cort(d)+" por la red Polygon. ¿Continuar?"))return;
  pedirFactor("Enviar "+f2(m)+" SGUSD a Polygon",async f=>{const r=await api("/api/polygon/enviar",{direccion:d,monto:m.toFixed(2),...f});aviso("Enviado a Polygon");refrescar();polygon()})};
 $("#pgRec").onclick=async()=>{const tx=$("#pgTx").value.trim();if(!/^0x[0-9a-fA-F]{64}$/.test(tx))return aviso("Pegue el código completo de la transacción");try{const r=await api("/api/polygon/recibir",{tx});aviso("Acreditados "+f2(r.monto)+" SGUSD");$("#pgTx").value=""}catch(e){aviso(e.message)}};
}
function aPanel(){return location.hash==="#skc"&&S.u&&S.u.rol==="superadmin"?skc():superadmin()}
function merc(id){const el=document.getElementById(id);if(!el)return;const va=()=>window.mercadosSkyNet(el,{tema:"oscuro"});if(window.mercadosSkyNet)va();else{const t=document.createElement("script");t.src="mercados.js?v=3";t.onload=va;document.head.appendChild(t)}}
function skc(){const cx={$,$$,ver,ic,aviso,ocupado,ir,S};if(window.skcPanel)return window.skcPanel(cx);const t=document.createElement("script");t.src="skc.js?v=5";t.onload=()=>window.skcPanel(cx);t.onerror=()=>aviso("No se pudo abrir el panel SKC");document.head.appendChild(t)}
Object.assign(PANT,{skc,bienvenida,inicio,actividad,enviar,recibir,perfil,recargar,retirar,notif,registro,superadmin,reserva:reservaPublica,polygon});

/* ---------- Instalar en el PC o celular ---------- */
let evInst=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();evInst=e;const b=$("#bInst");if(b)b.style.display=""});
function montarInstalar(){const b=$("#bInst");if(!b)return;
 const instalada=matchMedia("(display-mode: standalone)").matches||navigator.standalone;let enMarco=false;try{enMarco=window.self!==window.top}catch(e){enMarco=true}
 if(instalada||enMarco)return;b.style.display="";
 b.onclick=async()=>{if(evInst){evInst.prompt();await evInst.userChoice.catch(()=>{});evInst=null;return}
  aviso(/iPhone|iPad/.test(navigator.userAgent)?"En Safari: toque Compartir y luego «Agregar a inicio»":"En Chrome o Edge: abra el menú ⋮ y elija «Instalar SGUSD»")}}
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});

/* ---------- Arranque: pantalla de espera mientras despierta el servidor ---------- */
(async()=>{
 const espera=$("#espera");
 const lento=setTimeout(()=>espera&&espera.classList.add("ver"),1200);
 let ok=false;for(let i=0;i<20&&!ok;i++){try{const r=await fetch(API+"/health",{cache:"no-store"});ok=r.ok}catch(e){}if(!ok)await new Promise(r=>setTimeout(r,3000))}
 clearTimeout(lento);espera&&espera.remove();
 if(ok){try{const x=await fetch(API+"/api/tasas").then(r=>r.json());if(x&&x.cop){TASAS=x;TASA=x.cop;TASAS.monedas.COP=x.cop}}catch(e){}}
 if(ok){try{const v=await fetch(API+"/api/verificacion").then(r=>r.json());RED.base=v.explorador||RED.base;VERIF=v.sello||null}catch(e){}}
 if(!ok){bienvenida();return aviso("El servidor no responde. Intente en unos minutos.")}
 const refBold=new URLSearchParams(location.search).get("bold-order-id");
 if(S.token){try{await cargar();if(refBold){inicio();return volverDeBold(refBold)}return S.u.rol==="usuario"?inicio():aPanel()}catch(e){ponerToken(null)}}
 if(refBold){try{await fetch(API+"/api/bold/volver?ref="+encodeURIComponent(refBold))}catch(e){}}
 bienvenida();
})();

/* ---------- Términos y condiciones · Política de datos (sin cifras financieras ni direcciones físicas) ---------- */
const LEGAL_FECHA="11 de diciembre de 2026";
const LEGAL={
terminos:{t:"Términos y condiciones",h:`
<p class="ts peq">Vigentes desde el ${LEGAL_FECHA}.</p>
<h3>1. Quién presta el servicio</h3><p>La billetera Dólar SkyNet Genesis (SGUSD) es un servicio de SKYNETGENESIS S.A.S., sociedad colombiana identificada con NIT 902115017-1 («la Empresa»). Canal de atención: <a href="mailto:soporte.sgusd@skynetgenesis.com">soporte.sgusd@skynetgenesis.com</a>.</p>
<h3>2. Qué es SGUSD</h3><p>SGUSD es un dólar digital: cada unidad equivale a un dólar de los Estados Unidos y está respaldada 1 a 1 por una reserva que la Empresa mantiene en dinero o en activos de valor estable. La Empresa guarda los saldos por cuenta de los usuarios (billetera custodiada) y registra el total en la red pública Polygon.</p>
<p>La Empresa no es un banco ni una entidad vigilada por la Superintendencia Financiera de Colombia. SGUSD no es una cuenta de ahorros ni un depósito bancario.</p>
<h3>3. Quién puede usarla</h3><p>Personas mayores de edad con capacidad legal, y empresas por medio de su representante. Cada usuario debe dar datos verdaderos y mantenerlos al día. La Empresa puede pedir documentos para verificar la identidad y el origen de los fondos, y negar o limitar el servicio cuando no se entreguen.</p>
<h3>4. Seguridad de la cuenta</h3><p>El usuario es responsable de guardar en secreto su contraseña, su PIN y su dispositivo. Toda operación confirmada con su PIN o su huella se entiende hecha por él. Si sospecha un uso indebido, debe escribir de inmediato al canal de atención para bloquear la billetera.</p>
<h3>5. Operaciones y comisiones</h3><ul>
<li>Recargas: por los medios habilitados en la app (Bold con tarjeta, PSE o Nequi, u otros que se anuncien).</li>
<li>Envíos a otra billetera SGUSD: comisión del 0,5 % del valor enviado.</li>
<li>Retiros a cuenta bancaria u otro medio: comisión del 1 % del valor retirado.</li>
<li>Los valores en pesos u otras monedas son de referencia, a la tasa del día, y pueden variar.</li></ul>
<p>Las operaciones confirmadas no se pueden reversar por el usuario. La Empresa solo corrige errores comprobados, dejando constancia en la bitácora.</p>
<h3>6. Bitácora y registro en Polygon</h3><p>Cada movimiento queda en una bitácora sellada que no se puede borrar ni modificar. Un resumen cifrado (sello) se publica en la red Polygon para que cualquiera pueda comprobar que la bitácora no fue alterada. En Polygon no se publican nombres, correos ni saldos de los usuarios.</p>
<h3>7. Bloqueo y suspensión</h3><p>La Empresa puede congelar una billetera o pausar el servicio cuando haya riesgo de fraude, orden de autoridad competente, incumplimiento de estos términos o fallas técnicas que pongan en riesgo los fondos. El saldo se conserva y se informa al usuario por el canal de atención.</p>
<h3>8. Usos prohibidos</h3><p>Está prohibido usar la billetera para actividades ilícitas, lavado de activos, financiación del terrorismo, fraude o suplantación. La Empresa reportará a las autoridades lo que la ley le exija.</p>
<h3>9. Responsabilidad</h3><p>La Empresa responde por la custodia de los saldos según estos términos. No responde por pérdidas causadas por el descuido del usuario con sus claves, por fallas de terceros ajenos a su control (redes, bancos, pasarelas de pago) ni por fuerza mayor.</p>
<h3>10. Cambios</h3><p>La Empresa puede actualizar estos términos. Los cambios se publican en la app con su fecha. Si el usuario sigue usando la billetera, los acepta; si no está de acuerdo, puede retirar su saldo y cerrar la billetera.</p>
<h3>11. Ley aplicable y quejas</h3><p>Estos términos se rigen por las leyes de la República de Colombia. Las peticiones, quejas y reclamos se reciben en <a href="mailto:soporte.sgusd@skynetgenesis.com">soporte.sgusd@skynetgenesis.com</a>.</p>`},
datos:{t:"Política de tratamiento de datos personales",h:`
<p class="ts peq">Ley 1581 de 2012 y Decreto 1377 de 2013 · Vigente desde el ${LEGAL_FECHA}.</p>
<h3>1. Responsable</h3><p>SKYNETGENESIS S.A.S., NIT 902115017-1. Canal para ejercer sus derechos: <a href="mailto:soporte.sgusd@skynetgenesis.com">soporte.sgusd@skynetgenesis.com</a>.</p>
<h3>2. Datos que recogemos</h3><p>Los datos que usted nos entrega al crear y usar su billetera, como su nombre y sus datos de contacto, y el registro de sus operaciones. Su contraseña y su PIN se guardan cifrados.</p>
<h3>3. Para qué los usamos</h3><ul>
<li>Crear y administrar su billetera y procesar sus operaciones.</li>
<li>Verificar su identidad, prevenir fraude y cumplir normas contra el lavado de activos.</li>
<li>Avisarle de movimientos, seguridad y cambios del servicio.</li>
<li>Atender sus peticiones, quejas y reclamos.</li>
<li>Cumplir obligaciones legales y requerimientos de autoridades.</li></ul>
<p>No vendemos sus datos ni los usamos para publicidad de terceros.</p>
<h3>4. Sus datos no se comparten</h3><p>La Empresa no comparte, vende ni cede sus datos a nadie. La información se guarda cifrada en servidores en la nube contratados por la Empresa, algunos ubicados fuera de Colombia; al aceptar esta política usted autoriza ese almacenamiento. Los pagos con tarjeta, PSE o Nequi los procesa directamente la pasarela de pagos: la Empresa no ve ni guarda los datos de su tarjeta. Solo se entregará información a una autoridad cuando la ley lo ordene.</p>
<h3>5. Sus derechos</h3><p>Usted puede conocer, actualizar y rectificar sus datos; pedir prueba de su autorización; saber cómo se han usado; revocar la autorización o pedir que se borren cuando no exista un deber legal de conservarlos; y presentar quejas ante la Superintendencia de Industria y Comercio.</p>
<h3>6. Cómo ejercerlos</h3><p>Escriba a <a href="mailto:soporte.sgusd@skynetgenesis.com">soporte.sgusd@skynetgenesis.com</a> desde el correo registrado. Las consultas se responden en un máximo de 10 días hábiles y los reclamos en un máximo de 15 días hábiles, prorrogables en los casos que permite la ley.</p>
<h3>7. Conservación</h3><p>Los datos se guardan mientras la billetera esté activa y luego durante el tiempo que exijan las normas contables, tributarias y de prevención de lavado de activos.</p>
<h3>8. Seguridad</h3><p>Conexión cifrada, contraseñas y PIN cifrados, y bitácora sellada.</p>
<h3>9. Cambios</h3><p>Los cambios de esta política se publican en la app con su fecha de vigencia.</p>`}
};
function legal(tipo){const x=LEGAL[tipo];if(!x)return;const d=document.createElement("div");d.className="velo";
 d.innerHTML=`<div class="hoja" role="dialog" aria-label="${esc(x.t)}" style="max-height:86vh;overflow:auto;text-align:left"><h2>${esc(x.t)}</h2><div class="legal">${x.h}</div><p class="ts peq" style="margin-top:14px">SKYNETGENESIS S.A.S. · NIT 902115017-1</p><button class="btn" style="margin-top:12px" data-x="1">Cerrar</button></div>`;
 document.body.appendChild(d);d.querySelector("[data-x]").onclick=()=>d.remove();d.onclick=e=>{if(e.target===d)d.remove()}}
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("[data-legal]");if(a){e.preventDefault();legal(a.dataset.legal)}});
}

// Widget de mercados EN VIVO (compartido por SGUSD y SkyNet Coin).
// Cripto: precio segundo a segundo por WebSocket público de Binance (solo datos de mercado).
// Bolsas, dólar y materias primas: servidor SGUSD (/api/mercados), se refresca cada minuto.
// Uso: mercadosSkyNet(elemento,{tema:"oscuro"|"claro"})
(function(){
const API="https://sgusd.apps.skynetgenesis.com/api/mercados";
const WS="wss://data-stream.binance.vision/stream?streams=btcusdt@miniTicker/ethusdt@miniTicker/polusdt@miniTicker";
const KL="https://data-api.binance.vision/api/v3/klines?interval=1m&limit=60&symbol=";
const PAR={BTC:"BTCUSDT",ETH:"ETHUSDT",POL:"POLUSDT"};
const css=`.mk{font-family:Inter,system-ui,sans-serif;position:relative}
.mk h3{font-family:Sora,Inter,sans-serif;font-size:15px;margin:20px 0 10px;letter-spacing:.02em;font-weight:700;display:flex;align-items:center;gap:8px}
.mk h3 small{font:600 11.5px Inter,sans-serif;opacity:.6;letter-spacing:0}
.mk .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.mk .c{position:relative;border-radius:16px;padding:14px 16px 10px;border:1px solid var(--mkb);background:var(--mkf);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:border-color .4s,box-shadow .4s;overflow:hidden}
.mk .c.up{border-color:var(--mks);box-shadow:0 0 0 1px var(--mks) inset}.mk .c.dn{border-color:var(--mkm);box-shadow:0 0 0 1px var(--mkm) inset}
.mk .n{font-size:12.5px;font-weight:600;display:flex;justify-content:space-between;gap:8px;align-items:center}.mk .n span{opacity:.78}.mk .n b{opacity:.55;font-weight:600}
.mk .p{font-family:Sora,Inter,sans-serif;font-weight:700;font-size:19px;margin-top:4px;font-variant-numeric:tabular-nums;display:flex;flex-wrap:wrap;align-items:baseline;column-gap:6px;transition:color .5s}
.mk .p.up{color:var(--mks)}.mk .p.dn{color:var(--mkm)}
.mk .v{font-size:12.5px;font-weight:700;white-space:nowrap}.mk .s{color:var(--mks)}.mk .b{color:var(--mkm)}
.mk svg{display:block;width:100%;height:46px;margin-top:6px;overflow:visible}
.mk svg .ln{stroke-dasharray:1600;stroke-dashoffset:1600;animation:mkdraw 1.6s ease-out forwards}
@keyframes mkdraw{to{stroke-dashoffset:0}}
.mk .pt{animation:mkpulse 1.4s ease-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes mkpulse{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(3.2)}}
.mk .chip{font:700 10.5px Inter,sans-serif;letter-spacing:.06em;padding:2px 8px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;text-transform:uppercase;opacity:1!important}
.mk .vivo{background:rgba(255,70,70,.16);color:#ff6b6b}.mk .vivo i{width:7px;height:7px;border-radius:50%;background:#ff4d4d;animation:mkblink 1.1s infinite}
.mk .abierto{background:rgba(90,242,184,.15);color:var(--mks)}.mk .cerrado{background:var(--mkf);border:1px solid var(--mkb)}
@keyframes mkblink{50%{opacity:.25}}
.mk .cinta{overflow:hidden;border-radius:12px;border:1px solid var(--mkb);background:var(--mkf);white-space:nowrap;margin-bottom:4px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.mk .cinta div{display:inline-block;padding:9px 0;animation:mkcinta 45s linear infinite}
.mk .cinta span{margin:0 22px;font-size:13px;font-weight:600;font-variant-numeric:tabular-nums}.mk .cinta span em{font-style:normal;opacity:.65;margin-right:6px}
@keyframes mkcinta{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.mk .pie{font-size:11.5px;opacity:.6;margin-top:12px}
.mk.oscuro{--mkb:rgba(255,255,255,.14);--mkf:rgba(255,255,255,.06);--mks:#5af2b8;--mkm:#ff8f86}
.mk.claro{--mkb:#e3e8ef;--mkf:#fff;--mks:#0a8f5a;--mkm:#d23c32}
@media (prefers-reduced-motion:reduce){.mk .cinta div,.mk .pt,.mk svg .ln{animation:none;stroke-dashoffset:0}}`;
const fmt=(x,u)=>{const d=x>=1?2:4;const t=Number(x).toLocaleString("es-CO",{minimumFractionDigits:d,maximumFractionDigits:d});return u==="COP"?"$ "+t:u==="USD"?"US$ "+t:t};
const corto=s=>s.replace(/^\^/,"").replace(/=X$|=F$|\.CL$/,"");
function linea(s,up,vivo){if(!s||s.length<2)return"";const mn=Math.min(...s),mx=Math.max(...s),r=mx-mn||1,W=200,H=46;
 const pts=s.map((v,i)=>[(i/(s.length-1))*W,H-4-((v-mn)/r)*(H-8)]);const d=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+","+p[1].toFixed(1)).join("");
 const col=up?"var(--mks)":"var(--mkm)",id="g"+Math.random().toString(36).slice(2,8),u=pts[pts.length-1];
 return`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".3"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${W},${H}L0,${H}Z" fill="url(#${id})"/><path class="${vivo?"":"ln"}" d="${d}" fill="none" stroke="${col}" stroke-width="1.8" vector-effect="non-scaling-stroke"/>${vivo?`<circle class="pt" cx="${u[0]}" cy="${u[1]}" r="3" fill="${col}"/><circle cx="${u[0]}" cy="${u[1]}" r="2.6" fill="${col}"/>`:""}</svg>`}
function estado(o){if(!o.hora)return"";const min=(Date.now()-new Date(o.hora))/60000;return min<25?'<span class="chip abierto">Abierto</span>':'<span class="chip cerrado">Cerrado</span>'}
function tarjeta(o,vivo){const up=o.cambio>=0;return`<div class="c" data-s="${o.simbolo}"><div class="n"><span>${o.nombre}</span>${vivo?'<span class="chip vivo"><i></i>En vivo</span>':estado(o)||`<b>${corto(o.simbolo)}</b>`}</div><div class="p">${fmt(o.precio,o.unidad)}<span class="v ${up?"s":"b"}">${up?"▲":"▼"} ${Math.abs(o.cambio).toFixed(2)}%</span></div><div class="gr">${linea(o.serie,up,vivo)}</div></div>`}
function cinta(todos){const it=todos.map(o=>{const up=o.cambio>=0;return`<span data-c="${o.simbolo}"><em>${o.nombre}</em>${fmt(o.precio,o.unidad)} <b class="${up?"s":"b"}">${up?"▲":"▼"}${Math.abs(o.cambio).toFixed(2)}%</b></span>`}).join("");return`<div class="cinta"><div>${it}${it}</div></div>`}

window.mercadosSkyNet=function(el,op={}){if(!el)return;
 if(!document.getElementById("mkcss")){const s=document.createElement("style");s.id="mkcss";s.textContent=css;document.head.appendChild(s)}
 const st={datos:null,vivo:{},ws:null,tema:op.tema||"oscuro"};
 el.innerHTML='<div class="mk" style="opacity:.7;font-size:14px">Cargando mercados…</div>';
 async function sembrar(sim){if(st.vivo[sim])return;try{const k=await (await fetch(KL+PAR[sim])).json();if(Array.isArray(k)&&k.length)st.vivo[sim]={serie:k.map(x=>+x[4]),min:Math.floor(Date.now()/60000)}}catch(e){}}
 function pintarTodo(){const j=st.datos;if(!j)return;
  const cr=(j.cripto||[]).map(o=>{const v=st.vivo[o.simbolo];return v?{...o,serie:v.serie,precio:v.serie[v.serie.length-1],cambio:v.cambio??o.cambio}:o});
  const sec=(t,sub,a,vivo)=>a&&a.length?`<h3>${t}<small>${sub}</small></h3><div class="g">${a.map(o=>tarjeta(o,vivo&&!!st.vivo[o.simbolo])).join("")}</div>`:"";
  el.innerHTML=`<div class="mk ${st.tema}">${cinta([...(j.colombia||[]),...(j.mundo||[]),...cr])}${sec("Criptomonedas","precio segundo a segundo · última hora",cr,true)}${sec("Colombia","dólar y bolsa",j.colombia)}${sec("Mercados del mundo","últimos 5 días",j.mundo)}<div class="pie">Fuentes: Binance (cripto en vivo), Yahoo Finance y CoinGecko. Las bolsas solo se mueven en horario de mercado, de lunes a viernes. Información de referencia, no es recomendación de inversión.</div></div>`}
 function tic(sim,precio,abre){const v=st.vivo[sim];if(!v)return;const m=Math.floor(Date.now()/60000);
  if(m>v.min){v.serie.push(precio);if(v.serie.length>90)v.serie.shift();v.min=m}else v.serie[v.serie.length-1]=precio;
  const prev=v.ultimo;v.ultimo=precio;v.cambio=abre?((precio-abre)/abre)*100:v.cambio;
  const c=el.querySelector(`.c[data-s="${sim}"]`);if(!c)return;const up=(v.cambio||0)>=0;
  const p=c.querySelector(".p");p.innerHTML=`${fmt(precio,"USD")}<span class="v ${up?"s":"b"}">${up?"▲":"▼"} ${Math.abs(v.cambio||0).toFixed(2)}%</span>`;
  c.querySelector(".gr").innerHTML=linea(v.serie,up,true);
  if(prev!=null&&prev!==precio){const k=precio>prev?"up":"dn";p.classList.remove("up","dn");c.classList.remove("up","dn");void p.offsetWidth;p.classList.add(k);c.classList.add(k);clearTimeout(c._t);c._t=setTimeout(()=>{p.classList.remove(k);c.classList.remove(k)},700)}
  el.querySelectorAll(`.cinta span[data-c="${sim}"]`).forEach(s=>{s.innerHTML=`<em>${s.querySelector("em").textContent}</em>${fmt(precio,"USD")} <b class="${up?"s":"b"}">${up?"▲":"▼"}${Math.abs(v.cambio||0).toFixed(2)}%</b>`})}
 function conectar(){try{if(st.ws&&st.ws.readyState<2)return;const w=new WebSocket(WS);st.ws=w;
  w.onmessage=e=>{try{const d=JSON.parse(e.data).data;const sim=(d.s||"").replace("USDT","");if(PAR[sim])tic(sim,+d.c,+d.o)}catch(_){}};
  w.onclose=()=>{if(document.body.contains(el))setTimeout(conectar,4000)}}catch(e){}}
 async function cargar(){let nuevo=false;try{const r=await fetch(API);if(!r.ok)throw 0;const j=await r.json();nuevo=!st.datos||j.actualizado!==st.datos.actualizado;st.datos=j}catch(e){if(!st.datos){el.innerHTML='<div class="mk" style="opacity:.7;font-size:14px">Los mercados no están disponibles en este momento.</div>';return}}
  if(!nuevo)return;await Promise.all(Object.keys(PAR).map(sembrar));pintarTodo()}
 cargar().then(conectar);clearInterval(el._mk);el._mk=setInterval(cargar,60000)};
})();

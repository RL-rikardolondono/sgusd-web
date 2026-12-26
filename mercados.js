// Widget de mercados en vivo (compartido por SGUSD y SkyNet Coin).
// Uso: <div id="mercados"></div> + mercadosSkyNet(document.getElementById("mercados"),{tema:"oscuro"|"claro"})
(function(){
const API="https://sgusd.apps.skynetgenesis.com/api/mercados";
const css=`.mk{font-family:Inter,system-ui,sans-serif}.mk h3{font-family:Sora,Inter,sans-serif;font-size:15px;margin:18px 0 10px;letter-spacing:.02em;opacity:.85;font-weight:700}
.mk .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.mk .c{border-radius:16px;padding:14px 16px 10px;border:1px solid var(--mkb);background:var(--mkf);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.mk .n{font-size:12.5px;opacity:.75;font-weight:600;display:flex;justify-content:space-between;gap:8px}.mk .n b{opacity:.65;font-weight:600}
.mk .p{font-family:Sora,Inter,sans-serif;font-weight:700;font-size:19px;margin-top:4px;font-variant-numeric:tabular-nums;display:flex;flex-wrap:wrap;align-items:baseline;column-gap:4px}.mk .p .v{white-space:nowrap}
.mk .v{font-size:12.5px;font-weight:700;margin-left:6px}.mk .s{color:var(--mks)}.mk .b{color:var(--mkm)}
.mk svg{display:block;width:100%;height:42px;margin-top:6px}.mk .pie{font-size:11.5px;opacity:.6;margin-top:12px}
.mk.oscuro{--mkb:rgba(255,255,255,.14);--mkf:rgba(255,255,255,.06);--mks:#5af2b8;--mkm:#ff8f86}
.mk.claro{--mkb:#e3e8ef;--mkf:#fff;--mks:#0a8f5a;--mkm:#d23c32}`;
function fmt(x,u){const d=x>=1000?2:x>=1?2:4;const t=Number(x).toLocaleString("es-CO",{minimumFractionDigits:d,maximumFractionDigits:d});return u==="COP"?"$ "+t:u==="USD"?"US$ "+t:t}
function linea(s,up){if(!s||s.length<2)return"";const mn=Math.min(...s),mx=Math.max(...s),r=mx-mn||1,W=200,H=42;const pts=s.map((v,i)=>[(i/(s.length-1))*W,H-3-((v-mn)/r)*(H-6)]);const d=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+","+p[1].toFixed(1)).join("");const col=up?"var(--mks)":"var(--mkm)";const id="g"+Math.random().toString(36).slice(2,8);
 return`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${d}L${W},${H}L0,${H}Z" fill="url(#${id})"/><path d="${d}" fill="none" stroke="${col}" stroke-width="1.8" vector-effect="non-scaling-stroke"/></svg>`}
function tarjeta(o){const up=o.cambio>=0;return`<div class="c"><div class="n"><span>${o.nombre}</span><b>${o.simbolo.replace(/[\^=]|\.CL|=X|=F/g,"")}</b></div><div class="p">${fmt(o.precio,o.unidad)}<span class="v ${up?"s":"b"}">${up?"▲":"▼"} ${Math.abs(o.cambio).toFixed(2)}%</span></div>${linea(o.serie,up)}</div>`}
async function pintar(el,op){try{const r=await fetch(API);if(!r.ok)throw new Error();const j=await r.json();
 const sec=(t,a)=>a&&a.length?`<h3>${t}</h3><div class="g">${a.map(tarjeta).join("")}</div>`:"";
 el.innerHTML=`<div class="mk ${op.tema||"oscuro"}">${sec("Colombia",j.colombia)}${sec("Mercados del mundo",j.mundo)}${sec("Criptomonedas · últimos 7 días",j.cripto)}<div class="pie">${j.fuentes||""}${j.actualizado?" · actualizado "+new Date(j.actualizado).toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"}):""}. Información de referencia, no es recomendación de inversión.</div></div>`}
 catch(e){if(!el.querySelector(".mk"))el.innerHTML='<div class="mk" style="opacity:.7;font-size:14px">Los índices de mercado no están disponibles en este momento.</div>'}}
window.mercadosSkyNet=function(el,op={}){if(!el)return;if(!document.getElementById("mkcss")){const s=document.createElement("style");s.id="mkcss";s.textContent=css;document.head.appendChild(s)}
 el.innerHTML='<div class="mk" style="opacity:.7;font-size:14px">Cargando mercados…</div>';pintar(el,op);clearInterval(el._mk);el._mk=setInterval(()=>pintar(el,op),5*60*1000)};
})();

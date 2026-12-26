// SkyNet Coin · Centro de mando (solo superadministrador). Lee todo directo de Polygon.
(function(){
"use strict";
let $,$$,ver,ic,aviso,ocupado,ir,S;
const SKC="0xd016f4a69d19a23201f945171ba68530686f8b6c",SAFE="0x149058C1FbA02066366f63D546d08e41e4FF5a31",
 MIA="0x5D89E1FEA409882c820B3AD17DD60Ae3D7176Ac7",PAR="0x40da586f7a351a628200db06b89a9245f6db58f8",
 WPOL="0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270",USDCE="0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174",
 FAB="0x5757371414417b8C6CAad45bAeF941aBc7d3Ab32",INICIO=99730900,TOTAL=50000000,POLY="0x89",
 SCAN="https://polygonscan.com",RPCS=["https://polygon-bor-rpc.publicnode.com","https://polygon.drpc.org"],
 T_TR="0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",
 T_SW="0xd78ad95fa46c994b6551d0da85fc275fe613ce37657fb8d5e3d130840159d822",
 T_SY="0x1c411e9a96e071241c2f21f7726b17ae89e3cab4c78be50e062b03a9fffbbad1",
 T_MI="0x4c209b5fc8ad50758f13e2e1088ba56a560dff690a1c6fef26394f4c03821c4f",
 T_BU="0xdccd412f0b1252819cb1fd330b93224ca42612892bb3f4f789976e6d81936496",
 CERO="0x0000000000000000000000000000000000000000",
 NOMBRES={[SAFE.toLowerCase()]:"Bóveda Safe",[MIA.toLowerCase()]:"Su MetaMask",[PAR.toLowerCase()]:"Mercado QuickSwap",[CERO]:"Creación / quemado"};
const L=a=>String(a||"").toLowerCase(),corto=a=>a?a.slice(0,6)+"…"+a.slice(-4):"—",nom=a=>NOMBRES[L(a)]||corto(a);
const esc=window.esc||(s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])));
const nf=(n,d=2)=>Number(n||0).toLocaleString("es-CO",{minimumFractionDigits:d,maximumFractionDigits:d});
const nfa=n=>{n=Number(n||0);const a=Math.abs(n);if(a<1e-9)return"0";return nf(n,a>=1000?0:a>=1?2:a>=0.01?4:6)};
const usd=n=>"US$ "+nf(n,Math.abs(n)<1?4:2);
const W=x=>Number(BigInt(x))/1e18,hx=n=>"0x"+n.toString(16),pad=a=>a.toLowerCase().replace("0x","").padStart(64,"0");
const guardar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},leer=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};

// ---------- Red ----------
let rpcI=0;
async function rpc(m,p){let ult;
 for(let i=0;i<RPCS.length;i++){const u=RPCS[(rpcI+i)%RPCS.length];
  try{const r=await fetch(u,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:m,params:p})});
   const j=await r.json();if(j.error)throw new Error(j.error.message||"error");rpcI=(rpcI+i)%RPCS.length;return j.result}catch(e){ult=e}}
 if(window.ethereum){try{return await window.ethereum.request({method:m,params:p})}catch(e){ult=e}}
 throw new Error("No se pudo leer Polygon: "+(ult&&ult.message||ult))}
const llamar=(a,d)=>rpc("eth_call",[{to:a,data:d},"latest"]);
const saldo=async(t,w)=>W(await llamar(t,"0x70a08231"+pad(w)));
async function reservas(par){const r=(await llamar(par,"0x0902f1ac")).slice(2);return[BigInt("0x"+r.slice(0,64)),BigInt("0x"+r.slice(64,128))]}

// Registros del token y del mercado, guardados por partes (10.000 bloques por consulta)
async function registros(fin,avance){const k="skc_reg_v1";let c=leer(k,{hasta:INICIO-1,ev:[]});
 const tramo=9000;
 for(let a=c.hasta+1;a<=fin;a+=tramo){const b=Math.min(a+tramo-1,fin);
  const [t,p]=await Promise.all([rpc("eth_getLogs",[{address:SKC,topics:[T_TR],fromBlock:hx(a),toBlock:hx(b)}]),
   rpc("eth_getLogs",[{address:PAR,topics:[[T_SW,T_SY,T_MI,T_BU]],fromBlock:hx(a),toBlock:hx(b)}])]);
  for(const x of t.concat(p))c.ev.push({a:L(x.address),t:x.topics,d:x.data,b:parseInt(x.blockNumber,16),h:x.transactionHash,i:parseInt(x.logIndex,16)});
  c.hasta=b;if(avance)avance(Math.round((b-INICIO)/(fin-INICIO+1)*100))}
 c.ev.sort((x,y)=>x.b-y.b||x.i-y.i);guardar(k,c);return c.ev}
async function fechas(bloques){const k="skc_fechas_v1",c=leer(k,{});const faltan=[...new Set(bloques)].filter(b=>!c[b]).slice(-120);
 for(let i=0;i<faltan.length;i+=6)await Promise.all(faltan.slice(i,i+6).map(async b=>{try{const r=await rpc("eth_getBlockByNumber",[hx(b),false]);c[b]=parseInt(r.timestamp,16)}catch{}}));
 guardar(k,c);return c}
async function quienes(hashes){const k="skc_quien_v1",c=leer(k,{});const faltan=[...new Set(hashes)].filter(h=>!c[h]).slice(-80);
 for(let i=0;i<faltan.length;i+=6)await Promise.all(faltan.slice(i,i+6).map(async h=>{try{const r=await rpc("eth_getTransactionByHash",[h]);c[h]=L(r.from)}catch{}}));
 guardar(k,c);return c}

// ---------- Datos ----------
async function cargarTodo(avance){
 const fin=parseInt(await rpc("eth_blockNumber",[]),16);
 const parUsd=await llamar(FAB,"0xe6a43905"+pad(WPOL)+pad(USDCE)).then(r=>"0x"+r.slice(26)).catch(()=>null);
 const [sSafe,sMia,sPar,polMia,polSafe,lpMia,lpTot,res,resU,ev]=await Promise.all([
  saldo(SKC,SAFE),saldo(SKC,MIA),saldo(SKC,PAR),rpc("eth_getBalance",[MIA,"latest"]).then(W),rpc("eth_getBalance",[SAFE,"latest"]).then(W),
  saldo(PAR,MIA),llamar(PAR,"0x18160ddd").then(W),reservas(PAR),parUsd?reservas(parUsd).catch(()=>null):null,registros(fin,avance)]);
 const total=W(await llamar(SKC,"0x18160ddd"));
 const rPol=Number(res[0])/1e18,rSkc=Number(res[1])/1e18,precio=rSkc?rPol/rSkc:0;
 const polUsd=resU?(Number(resU[1])/1e6)/(Number(resU[0])/1e18):0;
 // Movimientos
 const movs=[],tit={},serie=[];let vol={pol:0,skc:0},compras=0,ventas=0;
 for(const e of ev){
  if(e.a===L(SKC)&&e.t[0]===T_TR){const de="0x"+e.t[1].slice(26),a="0x"+e.t[2].slice(26),v=W(e.d);
   tit[de]=(tit[de]||0)-v;tit[a]=(tit[a]||0)+v;
   const enPar=L(de)===L(PAR)||L(a)===L(PAR);
   if(!enPar)movs.push({b:e.b,h:e.h,tipo:L(de)===CERO?"Creación":L(a)===CERO?"Quemado":"Envío",de,a,skc:v,pol:0})}
  else if(e.t[0]===T_SW){const d=e.d.slice(2),x=[0,1,2,3].map(i=>W("0x"+d.slice(i*64,i*64+64)));
   const compra=x[3]>0;const skc=compra?x[3]:x[1],pol=compra?x[0]:x[2];vol.pol+=pol;vol.skc+=skc;compra?compras++:ventas++;
   movs.push({b:e.b,h:e.h,tipo:compra?"Compra":"Venta",de:compra?PAR:"0x"+e.t[1].slice(26),a:compra?"0x"+e.t[2].slice(26):PAR,skc,pol,swap:1})}
  else if(e.t[0]===T_SY){const d=e.d.slice(2),r0=W("0x"+d.slice(0,64)),r1=W("0x"+d.slice(64,128));if(r1>0)serie.push({b:e.b,p:r0/r1,r0,r1})}
  else if(e.t[0]===T_MI||e.t[0]===T_BU){const d=e.d.slice(2);movs.push({b:e.b,h:e.h,tipo:e.t[0]===T_MI?"Liquidez +":"Liquidez −",de:"0x"+e.t[1].slice(26),a:PAR,pol:W("0x"+d.slice(0,64)),skc:W("0x"+d.slice(64,128))})}}
 const conSwap=new Set(movs.filter(m=>m.swap||m.tipo.startsWith("Liquidez")).map(m=>m.h));
 const ultimos=movs.filter(m=>!(m.tipo==="Envío"&&conSwap.has(m.h))).slice(-150);
 const [fe,qu]=await Promise.all([fechas(ultimos.map(m=>m.b).concat(serie.slice(-120).map(s=>s.b))),quienes(ultimos.filter(m=>m.swap||m.tipo.startsWith("Liquidez")).map(m=>m.h))]);
 for(const m of ultimos){m.f=fe[m.b]||0;if(qu[m.h])m.quien=qu[m.h]}
 for(const s of serie)s.f=fe[s.b]||0;
 const titulares=Object.entries(tit).filter(([a,v])=>v>1e-9&&a!==CERO).sort((a,b)=>b[1]-a[1]);
 const compradores=new Set(ultimos.filter(m=>m.tipo==="Compra").map(m=>m.quien||m.a)).size;
 return{fin,total,sSafe,sMia,sPar,polMia,polSafe,lpMia,lpTot,rPol,rSkc,precio,polUsd,movs:ultimos.reverse(),titulares,serie,vol,compras,ventas,compradores,hora:new Date()}}

// ---------- Estilos ----------
function estilos(){if(document.getElementById("skcCss"))return;const s=document.createElement("style");s.id="skcCss";s.textContent=`
.skc{max-width:1280px;margin:0 auto;padding:16px}.skc.incr{padding:0 18px 30px}
.skc h1{font-size:24px;margin:0}.skc h3{margin:0 0 10px;font-size:16px}
.skc .tope{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px}.skc .tope .esp{flex:1;min-width:200px}
.skc .k6{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:14px}
.skc .k6>div{background:var(--sup);border:1px solid var(--bd);border-radius:16px;padding:14px}
.skc .k6 small{display:block;color:var(--ts);font-weight:600;font-size:12px}.skc .k6 b{font-size:21px;display:block;margin-top:4px}.skc .k6 i{font-style:normal;font-size:12px;color:var(--ts)}
.skc .g2{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:14px}
.skc .g3{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.skc .cta{border-left:4px solid var(--azc)}.skc .cta.v{border-left-color:var(--ok)}.skc .cta.m{border-left-color:#B48CF0}
.skc .grande{font-size:26px;font-weight:800;margin:4px 0 2px}
.skc .tabla{width:100%;border-collapse:collapse;font-size:13px}.skc .tabla th{text-align:left;color:var(--ts);font-weight:600;padding:8px 6px;border-bottom:1px solid var(--bd);position:sticky;top:0;background:var(--sup)}
.skc .tabla td{padding:8px 6px;border-bottom:1px solid var(--bd);vertical-align:top}.skc .tabla td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.skc .rollo{max-height:440px;overflow:auto}
.skc .t-Compra{color:var(--ok);font-weight:700}.skc .t-Venta{color:#F08A80;font-weight:700}.skc .t-Quemado{color:#F0B860;font-weight:700}
.skc .ops{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
.skc .ops .btn{min-height:54px}
.skc a.btn{text-decoration:none;white-space:nowrap}.skc .fila .btn{min-height:44px;font-size:14px;padding:8px 12px}
.skc .nota{font-size:13px;color:var(--ts);line-height:1.5}
.skc .anal li{margin:0 0 8px;line-height:1.45;font-size:14px}
.skc .barra{height:10px;border-radius:6px;background:var(--sv);overflow:hidden;display:flex}.skc .barra span{display:block;height:100%}
.skc .ley{display:flex;flex-wrap:wrap;gap:10px 16px;margin-top:10px;font-size:13px}.skc .ley b{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.skc .filtros{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.skc .filtros button{border:1px solid var(--bd);background:none;color:inherit;border-radius:20px;padding:5px 12px;cursor:pointer;font:inherit;font-size:13px}.skc .filtros button.on{background:var(--az);border-color:var(--az);color:#fff}
.skc .modal{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:50;padding:16px}
.skc .modal .card{max-width:440px;width:100%}.skc .modal input{font-size:16px;text-align:left;min-height:48px;border:1.5px solid var(--bd);padding:10px 14px;margin:6px 0 12px}
.skc .dir{font-family:ui-monospace,monospace;font-size:12px;word-break:break-all}
.skc svg text{fill:var(--ts);font-size:11px}
`;document.head.appendChild(s)}

// ---------- Gráficas ----------
function grafPrecio(serie,polUsd){if(serie.length<2)return'<p class="nota">La gráfica aparece cuando haya al menos dos operaciones en el mercado.</p>';
 const w=640,h=200,pl=52,pb=24,ps=serie.map(s=>s.p),mn=Math.min(...ps),mx=Math.max(...ps),rg=(mx-mn)||mx*0.1||1;
 const X=i=>pl+(w-pl-8)*i/(serie.length-1),Y=p=>8+(h-pb-16)*(1-(p-mn+rg*0.1)/(rg*1.2));
 const d=serie.map((s,i)=>(i?"L":"M")+X(i).toFixed(1)+" "+Y(s.p).toFixed(1)).join(" ");
 const marcas=[mn,(mn+mx)/2,mx].map(v=>`<line x1="${pl}" x2="${w-8}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--bd)" stroke-dasharray="3 4"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end">${nfa(v)}</text>`).join("");
 const fx=s=>s.f?new Date(s.f*1000).toLocaleString("es-CO",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"";
 const sube=ps[ps.length-1]>=ps[0];
 return`<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto" role="img" aria-label="Precio de SKC en POL">${marcas}
 <path d="${d} L${X(serie.length-1)} ${h-pb} L${pl} ${h-pb}Z" fill="${sube?"var(--ok)":"#F08A80"}" opacity=".12"/><path d="${d}" fill="none" stroke="${sube?"var(--ok)":"#F08A80"}" stroke-width="2.5" stroke-linejoin="round"/>
 ${serie.map((s,i)=>`<circle cx="${X(i)}" cy="${Y(s.p)}" r="3" fill="${sube?"var(--ok)":"#F08A80"}"><title>${fx(s)} · ${nfa(s.p)} POL${polUsd?" · "+usd(s.p*polUsd):""}</title></circle>`).join("")}
 <text x="${pl}" y="${h-6}">${fx(serie[0])}</text><text x="${w-8}" y="${h-6}" text-anchor="end">${fx(serie[serie.length-1])}</text></svg>
 <p class="nota">Precio de 1 SKC en POL después de cada operación. Pase el mouse por los puntos para ver fecha y valor.</p>`}
function grafReparto(D){const otros=Math.max(D.total-D.sSafe-D.sMia-D.sPar,0),quem=Math.max(TOTAL-D.total,0);
 const p=[["Bóveda Safe",D.sSafe,"var(--azc)"],["Mercado QuickSwap",D.sPar,"#B48CF0"],["Su MetaMask",D.sMia,"var(--ok)"],["Otras billeteras",otros,"#F0B860"],["Quemadas",quem,"#F08A80"]];
 const pct=v=>v/TOTAL*100,pf=v=>{const x=pct(v);return x===0?"0":x<0.01?"menos de 0,01":nf(x)};
 return`<div class="barra">${p.map(([n,v,c])=>`<span style="width:${pct(v)}%;background:${c}" title="${n}"></span>`).join("")}</div>
 <div class="ley">${p.map(([n,v,c])=>`<span><b style="background:${c}"></b>${n}: <strong>${nfa(v)}</strong> (${pf(v)} %)</span>`).join("")}</div>`}

// ---------- Pantalla ----------
let D=null,filtro="Todos",raiz=null;
async function panel(cx){
 raiz=null;if(cx)({$,$$,ver,ic,aviso,ocupado,ir,S}=cx);
 if(!(S&&S.u&&S.u.rol==="superadmin")){aviso("Solo el superadministrador");return ir("inicio")}
 estilos();
 ver(`<div class="skc"><div class="tope"><button class="redondo" data-ir="superadmin" aria-label="Volver">${ic("back")}</button><div class="esp"><small class="ts">SkyNet Genesis · solo superadministrador</small><h1>SkyNet Coin · Centro de mando</h1></div></div>
 <div class="card"><h3>Leyendo la red Polygon…</h3><p class="nota" id="skcAv">Preparando. La primera vez tarda un poco más; luego queda guardado en este equipo.</p></div></div>`);
 document.body.classList.add("ancho");
 try{D=await cargarTodo(p=>{const z=$("#skcAv");if(z)z.textContent="Leyendo movimientos: "+p+" %"})}catch(e){const z=$("#skcAv");if(z)z.textContent=e.message;return}
 pintar()}
function analisis(D){const out=[],pu=D.polUsd;
 const s=D.serie;if(s.length>1){const c=(s[s.length-1].p/s[0].p-1)*100;out.push(`Desde que abrió el mercado el precio ${c>=0?"subió":"bajó"} <b>${nf(Math.abs(c))} %</b> (de ${nfa(s[0].p)} a ${nfa(s[s.length-1].p)} POL por SKC).`)}
 const parte=D.lpTot?D.lpMia/D.lpTot*100:0;out.push(`Usted es dueño del <b>${nf(parte)} %</b> del mercado. Si lo retira hoy recibiría unas <b>${nfa(D.rPol*parte/100)} POL</b> y <b>${nfa(D.rSkc*parte/100)} SKC</b>.`);
 out.push(`Operaciones en el mercado: <b>${D.compras}</b> compras y <b>${D.ventas}</b> ventas, de <b>${D.compradores}</b> compradores distintos. Volumen total: ${nfa(D.vol.skc)} SKC (${nfa(D.vol.pol)} POL${pu?" ≈ "+usd(D.vol.pol*pu):""}).`);
 const gan=D.vol.pol*0.003*(parte/100);if(gan>0)out.push(`Comisiones ganadas como dueño del mercado (0,3 % por operación): unas <b>${nfa(gan)} POL</b>${pu?" ≈ "+usd(gan*pu):""}.`);
 const dy=Math.min(1,D.rSkc/2),imp=D.rSkc>dy?((D.rSkc/(D.rSkc-dy))**2-1)*100:0;out.push(`Profundidad: hoy, comprar ${nfa(dy)} SKC subiría el precio cerca de <b>${nf(imp)} %</b>. Mercado ${D.rPol*(pu||0)<1000?"<b>muy pequeño</b>: cualquier compra mueve mucho el precio":"con profundidad moderada"}.`);
 out.push(`La bóveda guarda el <b>${nf(D.sSafe/TOTAL*100)} %</b> de todas las SKC; circulan fuera de ella ${nfa(D.total-D.sSafe)} SKC.`);
 if(D.polMia<0.5)out.push(`<span style="color:#F0B860">⚠ Su MetaMask tiene poco POL (${nfa(D.polMia)}). Cada operación cuesta una pequeña tarifa en POL.</span>`);
 const bots=D.movs.filter(m=>m.swap&&m.quien&&L(m.quien)!==L(MIA)).length;if(bots)out.push(`Hubo ${bots} operaciones de terceros. En mercados nuevos casi siempre son robots automáticos; no son clientes.`);
 return out}
function pintar(){const pu=D.polUsd,P=D.precio,u=v=>pu?usd(v*pu):"—";
 const circ=D.total-D.sSafe,valMerc=circ*P,valTot=D.total*P,liq=D.rPol*2;
 const parte=D.lpTot?D.lpMia/D.lpTot:0,miPar={pol:D.rPol*parte,skc:D.rSkc*parte};
 const disp=D.polMia+miPar.pol+(D.sMia+miPar.skc)*P;
 const hora=D.hora.toLocaleString("es-CO",{dateStyle:"medium",timeStyle:"short"});
 const tope=` <div class="tope"><button class="redondo" data-ir="superadmin" aria-label="Volver">${ic("back")}</button><div class="esp"><small class="ts">SkyNet Genesis · solo superadministrador</small><h1>SkyNet Coin · Centro de mando</h1><small class="ts">Datos tomados de Polygon · ${esc(hora)} · bloque ${D.fin.toLocaleString("es-CO")}</small></div>
  <button class="btn sec" id="kAct" style="width:auto">${ic("down",'style="transform:rotate(180deg)"')} Actualizar</button></div>
`;
 const cuerpo=` <div class="k6">
  <div><small>Precio de 1 SKC</small><b>${nfa(P)} POL</b><i>${u(P)}</i></div>
  <div><small>Su dinero que se puede mover hoy</small><b>${pu?usd(disp*pu):nfa(disp)+" POL"}</b><i>MetaMask + su parte del mercado (sin la bóveda)</i></div>
  <div><small>Valor de lo que circula</small><b>${pu?usd(valMerc*pu):nfa(valMerc)+" POL"}</b><i>${nfa(circ)} SKC fuera de la bóveda</i></div>
  <div><small>Valor teórico de las ${nfa(D.total)} SKC</small><b>${pu?usd(valTot*pu):nfa(valTot)+" POL"}</b><i>a precio de mercado (no es dinero disponible)</i></div>
  <div><small>Liquidez del mercado</small><b>${pu?usd(liq*pu):nfa(liq)+" POL"}</b><i>${nfa(D.rPol)} POL + ${nfa(D.rSkc)} SKC</i></div>
  <div><small>Precio del POL</small><b>${pu?usd(pu):"—"}</b><i>según QuickSwap</i></div>
 </div>
 <div class="g3">
  <div class="card cta"><h3>${ic("lock",'style="vertical-align:-5px;color:var(--azc)"')} Bóveda Safe «Tesorería SKC»</h3><div class="grande">${nfa(D.sSafe)} SKC</div><p class="nota">${u(D.sSafe*P)} · ${nfa(D.polSafe)} POL para tarifas<br><span class="dir">${SAFE}</span></p>
   <div class="fila" style="margin-top:10px"><a class="btn sec" href="https://app.safe.global/balances?safe=matic:${SAFE}" target="_blank" rel="noopener">Abrir bóveda</a><button class="btn sec" data-cop="${SAFE}">Copiar</button></div></div>
  <div class="card cta v"><h3>${ic("user",'style="vertical-align:-5px;color:var(--ok)"')} Su MetaMask (el zorrito)</h3><div class="grande">${nfa(D.sMia)} SKC</div><p class="nota">${u(D.sMia*P)} · <b>${nfa(D.polMia)} POL</b> (${u(D.polMia)})<br><span class="dir">${MIA}</span></p>
   <div class="fila" style="margin-top:10px"><a class="btn sec" href="${SCAN}/address/${MIA}" target="_blank" rel="noopener">Ver en Polygonscan</a><button class="btn sec" data-cop="${MIA}">Copiar</button></div></div>
  <div class="card cta m"><h3>${ic("chart",'style="vertical-align:-5px;color:#B48CF0"')} Su parte del mercado QuickSwap</h3><div class="grande">${nf(parte*100)} %</div><p class="nota">${nfa(D.lpMia)} fichas LP · le corresponden ${nfa(miPar.pol)} POL + ${nfa(miPar.skc)} SKC (${u(miPar.pol+miPar.skc*P)})<br><span class="dir">${PAR}</span></p>
   <div class="fila" style="margin-top:10px"><a class="btn sec" href="https://dapp.quickswap.exchange/pool?version=v2&from=ETH&to=${SKC}&chainId=137" target="_blank" rel="noopener">Abrir mercado</a><a class="btn sec" href="${SCAN}/address/${PAR}" target="_blank" rel="noopener">Polygonscan</a></div></div>
 </div>
 <div class="card"><h3>Operaciones</h3><p class="nota" style="margin-top:-4px">Usted firma cada operación en MetaMask. Nada se mueve sin su firma.</p>
  <div class="ops">
   <button class="btn" id="kEnv">${ic("send")} Enviar SKC desde MetaMask</button>
   <button class="btn sec" id="kRec">${ic("qr")} Recibir SKC</button>
   <a class="btn sec" href="https://app.safe.global/balances?safe=matic:${SAFE}" target="_blank" rel="noopener">${ic("lock")} Enviar desde la bóveda</a>
   <a class="btn sec" href="https://dapp.quickswap.exchange/swap?type=best&from=ETH&to=${SKC}&chainId=137" target="_blank" rel="noopener">${ic("chart")} Comprar o vender SKC</a>
   <a class="btn sec" href="https://dapp.quickswap.exchange/pool?version=v2&from=ETH&to=${SKC}&chainId=137" target="_blank" rel="noopener">${ic("plus")} Agregar o retirar liquidez</a>
   <button class="btn sec" id="kTok">${ic("plus")} Mostrar SKC en MetaMask</button>
   <button class="btn sec" id="kCsv">${ic("dl")} Descargar informe (Excel)</button>
   <button class="btn sec" id="kQue" style="color:#F0B860">Quemar SKC</button>
  </div></div>
 <div class="g2">
  <div class="card"><h3>Precio de SKC</h3>${grafPrecio(D.serie,pu)}</div>
  <div class="card"><h3>Análisis</h3><ul class="anal" style="padding-left:18px;margin:0">${analisis(D).map(x=>`<li>${x}</li>`).join("")}</ul></div>
 </div>
 <div class="card"><h3>¿Dónde están las 50 millones de SKC?</h3>${grafReparto(D)}</div>
 <div class="card"><h3>Movimientos <span class="chip">${D.movs.length}</span></h3>
  <div class="filtros">${["Todos","Compra","Venta","Envío","Liquidez"].map(f=>`<button data-fil="${f}" class="${f===filtro?"on":""}">${f==="Envío"?"Envíos":f==="Todos"?"Todos":f==="Liquidez"?"Liquidez":f+"s"}</button>`).join("")}</div>
  <div class="rollo" id="kMov"></div></div>
 <div class="card"><h3>Dueños de SKC <span class="chip">${D.titulares.length}</span></h3><div class="rollo"><table class="tabla"><thead><tr><th>Cuenta</th><th style="text-align:right">SKC</th><th style="text-align:right">% del total</th><th style="text-align:right">Valor</th></tr></thead><tbody>
  ${D.titulares.map(([a,v])=>`<tr><td><a href="${SCAN}/token/${SKC}?a=${a}" target="_blank" rel="noopener">${esc(nom(a))}</a></td><td class="n">${nfa(v)}</td><td class="n">${v/TOTAL*100<0.01?"menos de 0,01":nf(v/TOTAL*100)} %</td><td class="n">${u(v*P)}</td></tr>`).join("")}</tbody></table></div></div>
 <div class="card"><h3>Datos de la moneda</h3>
  <div class="det"><span>Nombre</span><b>SkyNet Coin (SKC)</b></div><div class="det"><span>Red</span><b>Polygon</b></div>
  <div class="det"><span>Emisión total</span><b>${nf(TOTAL,0)} SKC · fija, nadie puede crear más</b></div><div class="det"><span>En existencia</span><b>${nfa(D.total)} SKC</b></div>
  <div class="det"><span>Contrato</span><b class="dir"><a href="${SCAN}/token/${SKC}" target="_blank" rel="noopener">${SKC}</a></b></div>
  <div class="det"><span>Código verificado</span><b>Sourcify y Polygonscan ✓</b></div></div>`;
 if(raiz){raiz.innerHTML=`<h2 class="secc">SkyNet Coin (SKC)</h2><div class="tope"><div class="esp"><small class="ts">Datos tomados de Polygon · ${esc(hora)} · bloque ${D.fin.toLocaleString("es-CO")}</small></div><button class="btn sec" id="kAct" style="width:auto">Actualizar SKC</button></div>`+cuerpo}
 else{ver(`<div class="skc">`+tope+cuerpo+`</div>`);document.body.classList.add("ancho")}
 pintarMovs();
 $("#kAct").onclick=()=>ocupado($("#kAct"),async()=>{D=await cargarTodo();pintar();aviso("Actualizado")});
 $$("[data-cop]").forEach(b=>b.onclick=()=>{navigator.clipboard.writeText(b.dataset.cop).then(()=>aviso("Dirección copiada"),()=>aviso(b.dataset.cop))});
 $$("[data-fil]").forEach(b=>b.onclick=()=>{filtro=b.dataset.fil;$$("[data-fil]").forEach(x=>x.classList.toggle("on",x===b));pintarMovs()});
 $("#kEnv").onclick=()=>formEnviar(false);$("#kQue").onclick=()=>formEnviar(true);$("#kRec").onclick=recibir;$("#kTok").onclick=mostrarToken;$("#kCsv").onclick=csv}
function pintarMovs(){const z=$("#kMov");if(!z)return;
 const m=D.movs.filter(x=>filtro==="Todos"||(filtro==="Liquidez"?x.tipo.startsWith("Liquidez"):x.tipo===filtro));
 const fx=f=>f?new Date(f*1000).toLocaleString("es-CO",{dateStyle:"short",timeStyle:"short"}):"—";
 z.innerHTML=m.length?`<table class="tabla"><thead><tr><th>Fecha</th><th>Tipo</th><th>De</th><th>Para</th><th style="text-align:right">SKC</th><th style="text-align:right">POL</th><th></th></tr></thead><tbody>
 ${m.map(x=>`<tr><td>${fx(x.f)}</td><td class="t-${esc(x.tipo)}">${esc(x.tipo)}</td><td>${esc((x.tipo==="Venta"||x.tipo.startsWith("Liquidez"))&&x.quien?nom(x.quien):nom(x.de))}</td><td>${esc(x.swap&&x.tipo==="Compra"&&x.quien?nom(x.quien):nom(x.a))}</td><td class="n">${nfa(x.skc)}</td><td class="n">${x.pol?nfa(x.pol):"—"}</td><td><a href="${SCAN}/tx/${x.h}" target="_blank" rel="noopener">Ver</a></td></tr>`).join("")}</tbody></table>`:'<p class="nota">No hay movimientos de este tipo.</p>'}

// ---------- Operaciones con MetaMask ----------
async function cuenta(){const E=window.ethereum;
 if(!E){if(/Android|iPhone|iPad/i.test(navigator.userAgent)){location.href="https://metamask.app.link/dapp/"+location.host+location.pathname;throw new Error("Abriendo MetaMask…")}throw new Error("Abra esta página en Chrome con MetaMask instalado")}
 const [a]=await E.request({method:"eth_requestAccounts"});
 if(await E.request({method:"eth_chainId"})!==POLY){try{await E.request({method:"wallet_switchEthereumChain",params:[{chainId:POLY}]})}catch(e){throw new Error("Cambie MetaMask a la red Polygon")}}
 return a}
async function tarifas(){const E=window.ethereum;let tip=30000000000n;try{const t=BigInt(await E.request({method:"eth_maxPriorityFeePerGas"}));if(t>tip)tip=t}catch{}
 const b=await E.request({method:"eth_getBlockByNumber",params:["latest",false]});const base=BigInt((b&&b.baseFeePerGas)||"0x0");
 return{maxPriorityFeePerGas:hx(tip),maxFeePerGas:hx(base*2n+tip)}}
function aWei(t){t=String(t).trim().replace(/\s/g,"");if(/,\d{1,18}$/.test(t)&&!/\.\d/.test(t.split(",").pop()))t=t.replace(/\./g,"").replace(",",".");else t=t.replace(/,/g,"");
 if(!/^\d+(\.\d{1,18})?$/.test(t))return null;const [e,d=""]=t.split(".");return BigInt(e)*10n**18n+BigInt((d+"0".repeat(18)).slice(0,18))}
function modal(h){const m=document.createElement("div");m.className="modal";m.innerHTML=`<div class="card">${h}</div>`;(document.querySelector(".skc")||document.body).appendChild(m);
 m.onclick=e=>{if(e.target===m||e.target.dataset.cerrar!==undefined)m.remove()};return m}
function formEnviar(quemar){
 const m=modal(`<h3>${quemar?"Quemar SKC":"Enviar SKC desde su MetaMask"}</h3>
 <p class="nota">${quemar?"Las SKC quemadas se destruyen para siempre y bajan la emisión total. <b>No se puede deshacer.</b>":"Saldo disponible: <b>"+nfa(D.sMia)+" SKC</b>. Revise bien la dirección: un envío en la red no se puede reversar."}</p>
 ${quemar?"":'<label class="ts peq">Dirección de destino (0x…)</label><input id="kDst" placeholder="0x..." autocomplete="off" spellcheck="false">'}
 <label class="ts peq">Cantidad de SKC</label><input id="kCan" inputmode="decimal" placeholder="0">
 <div class="fila"><button class="btn sec" data-cerrar>Cancelar</button><button class="btn" id="kOk">${quemar?"Quemar":"Continuar"}</button></div>`);
 m.querySelector("#kOk").onclick=()=>ocupado(m.querySelector("#kOk"),async()=>{
  const dst=quemar?null:m.querySelector("#kDst").value.trim(),w=aWei(m.querySelector("#kCan").value);
  if(!quemar&&!/^0x[0-9a-fA-F]{40}$/.test(dst))throw new Error("La dirección no es válida");
  if(!w||w<=0n)throw new Error("Escriba una cantidad válida");
  if(!quemar&&L(dst)===L(SKC))throw new Error("Esa es la dirección del contrato: las SKC se perderían");
  const can=Number(w)/1e18;
  if(!window.confirm(quemar?`Se destruirán ${nfa(can)} SKC para siempre. ¿Continuar?`:`Se enviarán ${nfa(can)} SKC a ${nom(dst)} (${dst}). ¿Continuar?`))return;
  const de=await cuenta();const bal=await saldo(SKC,de);if(bal<can)throw new Error("Saldo insuficiente en la cuenta conectada ("+nfa(bal)+" SKC)");
  const data=quemar?"0x42966c68"+w.toString(16).padStart(64,"0"):"0xa9059cbb"+pad(dst)+w.toString(16).padStart(64,"0");
  aviso("Confirme en MetaMask");
  const h=await window.ethereum.request({method:"eth_sendTransaction",params:[{from:de,to:SKC,data,...(await tarifas())}]});
  m.remove();aviso(quemar?"Quema enviada":"Envío enviado a Polygon");
  modal(`<h3>Operación enviada</h3><p class="nota">Tarda unos segundos en confirmarse. Luego toque «Actualizar».</p><p class="dir"><a href="${SCAN}/tx/${h}" target="_blank" rel="noopener">${h}</a></p><button class="btn" data-cerrar>Listo</button>`)})}
function recibir(){const m=modal(`<h3>Recibir SKC</h3><p class="nota">Comparta esta dirección (su MetaMask, red Polygon).</p><div id="kQr" style="background:#fff;padding:12px;border-radius:12px;width:max-content;margin:10px auto"></div>
 <p class="dir" style="text-align:center">${MIA}</p><div class="fila"><button class="btn sec" data-cerrar>Cerrar</button><button class="btn" id="kCp">Copiar</button></div>`);
 try{new QRCode(m.querySelector("#kQr"),{text:MIA,width:180,height:180})}catch{m.querySelector("#kQr").remove()}
 m.querySelector("#kCp").onclick=()=>navigator.clipboard.writeText(MIA).then(()=>aviso("Dirección copiada"))}
async function mostrarToken(){try{await cuenta();await window.ethereum.request({method:"wallet_watchAsset",params:{type:"ERC20",options:{address:SKC,symbol:"SKC",decimals:18}}});aviso("Listo")}catch(e){aviso(e.message)}}
function csv(){const fx=f=>f?new Date(f*1000).toLocaleString("es-CO"):"";const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
 const filas=[["Fecha","Tipo","De","Para","SKC","POL","Transacción"]].concat(D.movs.map(x=>[fx(x.f),x.tipo,nom(x.swap&&x.tipo==="Venta"&&x.quien?x.quien:x.de),nom(x.swap&&x.tipo==="Compra"&&x.quien?x.quien:x.a),String(x.skc).replace(".",","),String(x.pol||0).replace(".",","),x.h]));
 filas.push([],["Resumen",D.hora.toLocaleString("es-CO")],["Bóveda Safe SKC",String(D.sSafe).replace(".",",")],["MetaMask SKC",String(D.sMia).replace(".",",")],["MetaMask POL",String(D.polMia).replace(".",",")],["Mercado POL",String(D.rPol).replace(".",",")],["Mercado SKC",String(D.rSkc).replace(".",",")],["Precio SKC en POL",String(D.precio).replace(".",",")],["Precio POL en USD",String(D.polUsd).replace(".",",")]);
 const b=new Blob(["\ufeff"+filas.map(f=>f.map(q).join(";")).join("\r\n")],{type:"text/csv;charset=utf-8"});
 const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="informe-skc-"+new Date().toISOString().slice(0,10)+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}

async function incrustar(cx,z){({$,$$,ver,ic,aviso,ocupado,ir,S}=cx);if(!(S&&S.u&&S.u.rol==="superadmin")||!z)return;estilos();raiz=z;
 try{D=await cargarTodo(p=>{const a=$("#skcAv");if(a)a.textContent="Leyendo movimientos de SKC: "+p+" %"})}catch(e){const a=$("#skcAv");if(a)a.textContent=e.message;return}
 if(document.body.contains(z))pintar()}
window.skcPanel=panel;window.skcIncrustar=incrustar;
})();

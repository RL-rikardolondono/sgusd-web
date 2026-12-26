// SkyNet Coin · página pública y billetera (sin custodia: cada persona usa su propia MetaMask)
(function(){
"use strict";
const SKC="0xd016f4a69d19a23201f945171ba68530686f8b6c",PAR="0x40da586f7a351a628200db06b89a9245f6db58f8",
 WPOL="0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270",USDCE="0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174",FAB="0x5757371414417b8C6CAad45bAeF941aBc7d3Ab32",
 INICIO=99730900,SCAN="https://polygonscan.com",POLY="0x89",RPCS=["https://polygon-bor-rpc.publicnode.com","https://polygon.drpc.org"],
 T_TR="0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",T_SW="0xd78ad95fa46c994b6551d0da85fc275fe613ce37657fb8d5e3d130840159d822",
 T_SY="0x1c411e9a96e071241c2f21f7726b17ae89e3cab4c78be50e062b03a9fffbbad1",CERO="0x0000000000000000000000000000000000000000",
 COMPRAR=`https://dapp.quickswap.exchange/swap?type=best&from=ETH&to=${SKC}&chainId=137`,VENDER=`https://dapp.quickswap.exchange/swap?type=best&from=${SKC}&to=ETH&chainId=137`;
const $=s=>document.querySelector(s),L=a=>String(a||"").toLowerCase(),hx=n=>"0x"+n.toString(16),pad=a=>L(a).replace("0x","").padStart(64,"0");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nf=(n,d=2)=>Number(n||0).toLocaleString("es-CO",{minimumFractionDigits:d,maximumFractionDigits:d});
const nfa=n=>{n=Number(n||0);const a=Math.abs(n);if(a<1e-9)return"0";return nf(n,a>=1000?0:a>=1?2:a>=0.01?4:6)};
const usd=n=>"US$ "+nf(n,Math.abs(n)<1?4:2),W=x=>Number(BigInt(x))/1e18,corto=a=>a.slice(0,6)+"…"+a.slice(-4);
const leer=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}},guardar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
function aviso(t){document.querySelectorAll(".toast").forEach(x=>x.remove());const d=document.createElement("div");d.className="toast";d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),4500)}

async function rpc(m,p){let ult;for(const u of RPCS){try{const r=await fetch(u,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:m,params:p})});const j=await r.json();if(j.error)throw new Error(j.error.message);return j.result}catch(e){ult=e}}
 if(window.ethereum){try{return await window.ethereum.request({method:m,params:p})}catch(e){ult=e}}throw new Error("No se pudo leer la red: "+(ult&&ult.message))}
const llamar=(a,d)=>rpc("eth_call",[{to:a,data:d},"latest"]),saldo=async(t,w)=>W(await llamar(t,"0x70a08231"+pad(w)));
async function reservas(p){const r=(await llamar(p,"0x0902f1ac")).slice(2);return[Number(BigInt("0x"+r.slice(0,64)))/1e18,Number(BigInt("0x"+r.slice(64,128)))]}
async function registros(fin){const k="skcpub_reg_v1";const c=leer(k,{hasta:INICIO-1,ev:[]});
 for(let a=c.hasta+1;a<=fin;a+=9000){const b=Math.min(a+8999,fin);
  const [t,p]=await Promise.all([rpc("eth_getLogs",[{address:SKC,topics:[T_TR],fromBlock:hx(a),toBlock:hx(b)}]),rpc("eth_getLogs",[{address:PAR,topics:[[T_SW,T_SY]],fromBlock:hx(a),toBlock:hx(b)}])]);
  for(const x of t.concat(p))c.ev.push({a:L(x.address),t:x.topics,d:x.data,b:parseInt(x.blockNumber,16),h:x.transactionHash,i:parseInt(x.logIndex,16)});c.hasta=b}
 c.ev.sort((x,y)=>x.b-y.b||x.i-y.i);guardar(k,c);return c.ev}
async function fechas(bs){const k="skcpub_f_v1",c=leer(k,{});const f=[...new Set(bs)].filter(b=>!c[b]).slice(-80);
 for(let i=0;i<f.length;i+=6)await Promise.all(f.slice(i,i+6).map(async b=>{try{c[b]=parseInt((await rpc("eth_getBlockByNumber",[hx(b),false])).timestamp,16)}catch{}}));guardar(k,c);return c}

let D=null;
async function datos(){const fin=parseInt(await rpc("eth_blockNumber",[]),16);
 const parU=await llamar(FAB,"0xe6a43905"+pad(WPOL)+pad(USDCE)).then(r=>"0x"+r.slice(26)).catch(()=>null);
 const [res,ru,tot,ev,enSafe]=await Promise.all([reservas(PAR),parU?reservas(parU).catch(()=>null):null,llamar(SKC,"0x18160ddd").then(W),registros(fin),saldo(SKC,"0x149058C1FbA02066366f63D546d08e41e4FF5a31")]);
 const rPol=res[0],rSkc=res[1]/1e18,precio=rSkc?rPol/rSkc:0,polUsd=ru?(ru[1]/1e6)/ru[0]:0;
 const tit={},serie=[];let ops=0;
 for(const e of ev){if(e.a===L(SKC)){const de="0x"+e.t[1].slice(26),a="0x"+e.t[2].slice(26),v=W(e.d);tit[de]=(tit[de]||0)-v;tit[a]=(tit[a]||0)+v}
  else if(e.t[0]===T_SW)ops++;else if(e.t[0]===T_SY){const d=e.d.slice(2),r0=W("0x"+d.slice(0,64)),r1=W("0x"+d.slice(64,128));if(r1>0)serie.push({b:e.b,p:r0/r1})}}
 const fe=await fechas(serie.slice(-80).map(s=>s.b));serie.forEach(s=>s.f=fe[s.b]||0);
 const duenos=Object.entries(tit).filter(([a,v])=>v>1e-9&&a!==CERO).length;
 return{fin,tot,circ:tot-enSafe,rPol,rSkc,precio,polUsd,serie,ops,duenos,ev,hora:new Date()}}

function grafica(s,pu){if(s.length<2)return"";const w=420,h=120,ps=s.map(x=>x.p),mn=Math.min(...ps),mx=Math.max(...ps),rg=(mx-mn)||mx*.1||1;
 const X=i=>6+(w-12)*i/(s.length-1),Y=p=>8+(h-20)*(1-(p-mn)/rg);const d=s.map((x,i)=>(i?"L":"M")+X(i).toFixed(1)+" "+Y(x.p).toFixed(1)).join(" ");
 return`<svg class="graf" viewBox="0 0 ${w} ${h}" style="width:100%;height:auto"><path d="${d} L${X(s.length-1)} ${h} L6 ${h}Z" fill="rgba(14,178,76,.12)"/><path d="${d}" fill="none" stroke="#0eb24c" stroke-width="2.5" stroke-linejoin="round"/>${s.map((x,i)=>`<circle cx="${X(i)}" cy="${Y(x.p)}" r="3" fill="#0eb24c"><title>${x.f?new Date(x.f*1000).toLocaleString("es-CO"):""} · ${nfa(x.p)} POL${pu?" · "+usd(x.p*pu):""}</title></circle>`).join("")}</svg>`}

function pintarPublico(){const P=D.precio,pu=D.polUsd;
 $("#pUsd").textContent=pu?usd(P*pu):nfa(P)+" POL";$("#pPol").textContent=nfa(P)+" POL por SKC"+(pu?" · 1 POL = "+usd(pu):"");
 const s=D.serie;if(s.length>1){const c=(s[s.length-1].p/s[0].p-1)*100;$("#pVar").innerHTML=`<span class="chip ${c<0?"no":""}">${c>=0?"▲":"▼"} ${nf(Math.abs(c))} % desde el inicio</span>`}
 $("#graf").innerHTML=grafica(s,pu);
 $("#dTot").textContent=nfa(D.tot)+" SKC";$("#dMerc").textContent=nfa(D.circ)+" SKC";$("#dLiq").textContent=pu?usd(D.rPol*2*pu):nfa(D.rPol*2)+" POL";
 $("#dDue").textContent=D.duenos;$("#dOps").textContent=D.ops;$("#dHora").textContent="Actualizado: "+D.hora.toLocaleString("es-CO")+" · bloque "+D.fin.toLocaleString("es-CO")}

// ---------- Billetera ----------
let CTA=null;
async function conectar(){const E=window.ethereum;
 if(!E){if(/Android|iPhone|iPad/i.test(navigator.userAgent)){location.href="https://metamask.app.link/dapp/"+location.host+location.pathname+"#billetera";return null}
  aviso("Instale MetaMask en este navegador para ver su billetera");return null}
 const [a]=await E.request({method:"eth_requestAccounts"});
 if(await E.request({method:"eth_chainId"})!==POLY){try{await E.request({method:"wallet_switchEthereumChain",params:[{chainId:POLY}]})}catch{aviso("Cambie MetaMask a la red Polygon");return null}}
 return a}
async function abrirBilletera(){try{CTA=await conectar()}catch(e){return aviso(e.message||"No se pudo conectar")}if(!CTA)return;
 location.hash="billetera";$("#pub").classList.add("off");$("#bill").classList.add("on");document.body.classList.add("verde");window.scrollTo(0,0);
 $("#billCont").innerHTML='<div class="vid saldo">Leyendo su billetera…</div>';
 try{if(!D)D=await datos();await pintarBilletera()}catch(e){$("#billCont").innerHTML='<div class="vid saldo">'+esc(e.message)+'</div>'}}
async function pintarBilletera(){const a=CTA,P=D.precio,pu=D.polUsd;
 const [sk,pol]=await Promise.all([saldo(SKC,a),rpc("eth_getBalance",[a,"latest"]).then(W)]);
 const mios=D.ev.filter(e=>e.a===L(SKC)&&(L("0x"+e.t[1].slice(26))===L(a)||L("0x"+e.t[2].slice(26))===L(a)));
 const fe=await fechas(mios.map(m=>m.b));
 const ico={send:'<svg viewBox="0 0 24 24"><path d="M4 12h14M13 6l6 6-6 6"/></svg>',qr:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 18h2v2h-2z"/></svg>',up:'<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',dn:'<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>'};
 $("#billCont").innerHTML=`
 <div class="vid saldo"><div class="tjs" style="max-width:440px;margin-bottom:18px"><div class="sup"><b>SKYNET COIN</b><img src="skc-64.png" alt=""></div><div class="cif">${nfa(sk)}<small>SKC</small></div><div style="font-size:13px;opacity:.9">${pu?"≈ "+usd(sk*P*pu):""}</div><div class="inf"><span>MI BILLETERA</span><span>${esc(corto(a))}</span></div></div>
  <small style="color:var(--ts)">Cuenta conectada · <span class="dir">${esc(a)}</span></small>
  <div style="color:var(--ts);margin-top:6px">${nfa(pol)} POL disponibles para tarifas${pu?" ("+usd(pol*pu)+")":""}</div>
  <div class="ops">
   <a class="btn prim" href="${COMPRAR}" target="_blank" rel="noopener">${ico.dn}Comprar SKC</a>
   <a class="btn sec" href="${VENDER}" target="_blank" rel="noopener">${ico.up}Vender SKC</a>
   <button class="btn sec" id="oEnv">${ico.send}Enviar</button>
   <button class="btn sec" id="oRec">${ico.qr}Recibir</button>
   <button class="btn sec" id="oTok">${ico.plus}Mostrar SKC en MetaMask</button>
  </div></div>
 <div class="vid" style="padding:22px;margin-top:16px"><h3 style="font-size:18px;margin-bottom:10px">Mis movimientos</h3>
 ${mios.length?`<table class="tabla"><thead><tr><th>Fecha</th><th>Tipo</th><th>Con</th><th style="text-align:right">SKC</th><th></th></tr></thead><tbody>${mios.slice().reverse().map(m=>{const de="0x"+m.t[1].slice(26),pa="0x"+m.t[2].slice(26),sale=L(de)===L(a),otro=sale?pa:de;
  return`<tr><td>${fe[m.b]?new Date(fe[m.b]*1000).toLocaleString("es-CO",{dateStyle:"short",timeStyle:"short"}):"—"}</td><td style="color:${sale?"var(--mal)":"var(--ok)"};font-weight:600">${L(otro)===L(PAR)?(sale?"Al mercado (venta o liquidez)":"Compra"):(sale?"Enviado":"Recibido")}</td><td class="dir">${L(otro)===L(PAR)?"Mercado QuickSwap":esc(corto(otro))}</td><td class="n">${sale?"−":"+"}${nfa(W(m.d))}</td><td><a href="${SCAN}/tx/${m.h}" target="_blank" rel="noopener">Ver</a></td></tr>`}).join("")}</tbody></table>`:'<p style="color:var(--ts)">Aún no tiene movimientos de SKC en esta cuenta.</p>'}
 </div>
 <p style="color:var(--ts);font-size:13px;margin-top:12px">Sus SKC están en su propia billetera MetaMask. SkyNet Genesis no las guarda ni puede moverlas.</p>`;
 $("#oEnv").onclick=()=>enviar(sk);$("#oRec").onclick=recibir;$("#oTok").onclick=mostrarToken}
function modal(h){const m=document.createElement("div");m.className="modal";m.innerHTML=`<div class="vid">${h}</div>`;document.body.appendChild(m);m.onclick=e=>{if(e.target===m||e.target.dataset.cerrar!==undefined)m.remove()};return m}
function aWei(t){t=String(t).trim().replace(/\s/g,"");if(/,\d{1,18}$/.test(t))t=t.replace(/\./g,"").replace(",",".");else t=t.replace(/,/g,"");if(!/^\d+(\.\d{1,18})?$/.test(t))return null;const [e,d=""]=t.split(".");return BigInt(e)*10n**18n+BigInt((d+"0".repeat(18)).slice(0,18))}
async function tarifas(){const E=window.ethereum;let tip=30000000000n;try{const t=BigInt(await E.request({method:"eth_maxPriorityFeePerGas"}));if(t>tip)tip=t}catch{}
 const b=await E.request({method:"eth_getBlockByNumber",params:["latest",false]});const base=BigInt((b&&b.baseFeePerGas)||"0x0");return{maxPriorityFeePerGas:hx(tip),maxFeePerGas:hx(base*2n+tip)}}
function enviar(disp){const m=modal(`<h3>Enviar SKC</h3><p style="color:var(--ts)">Disponible: <b>${nfa(disp)} SKC</b>. Revise bien la dirección: un envío no se puede reversar.</p>
 <label>Dirección de destino (0x…)</label><input id="mDst" placeholder="0x..." autocomplete="off" spellcheck="false"><label>Cantidad de SKC</label><input id="mCan" inputmode="decimal" placeholder="0">
 <div class="fila"><button class="btn sec" data-cerrar>Cancelar</button><button class="btn prim" id="mOk">Continuar</button></div>`);
 m.querySelector("#mOk").onclick=async()=>{const b=m.querySelector("#mOk");const dst=m.querySelector("#mDst").value.trim(),w=aWei(m.querySelector("#mCan").value);
  if(!/^0x[0-9a-fA-F]{40}$/.test(dst))return aviso("La dirección no es válida");if(L(dst)===L(SKC)||L(dst)===L(PAR))return aviso("Esa dirección no es una billetera: las SKC se perderían");
  if(!w||w<=0n)return aviso("Escriba una cantidad válida");const can=Number(w)/1e18;if(can>disp+1e-12)return aviso("Saldo insuficiente");
  if(!confirm(`Se enviarán ${nfa(can)} SKC a ${dst}. ¿Continuar?`))return;b.disabled=true;b.textContent="Confirme en MetaMask…";
  try{const h=await window.ethereum.request({method:"eth_sendTransaction",params:[{from:CTA,to:SKC,data:"0xa9059cbb"+pad(dst)+w.toString(16).padStart(64,"0"),...(await tarifas())}]});
   m.remove();modal(`<h3>Envío realizado</h3><p style="color:var(--ts)">Se confirma en unos segundos.</p><p class="dir"><a href="${SCAN}/tx/${h}" target="_blank" rel="noopener">${h}</a></p><button class="btn prim" data-cerrar>Listo</button>`)}
  catch(e){aviso(e.message||"Envío cancelado");b.disabled=false;b.textContent="Continuar"}}}
function recibir(){const m=modal(`<h3>Recibir SKC</h3><p style="color:var(--ts)">Comparta esta dirección. Debe enviarse por la red Polygon.</p><div id="mQr" style="background:#fff;padding:12px;border-radius:12px;width:max-content;margin:12px auto"></div><p class="dir" style="text-align:center">${esc(CTA)}</p><div class="fila"><button class="btn sec" data-cerrar>Cerrar</button><button class="btn prim" id="mCp">Copiar</button></div>`);
 try{new QRCode(m.querySelector("#mQr"),{text:CTA,width:180,height:180})}catch{m.querySelector("#mQr").remove()}
 m.querySelector("#mCp").onclick=()=>navigator.clipboard.writeText(CTA).then(()=>aviso("Dirección copiada"))}
async function mostrarToken(){try{await window.ethereum.request({method:"wallet_watchAsset",params:{type:"ERC20",options:{address:SKC,symbol:"SKC",decimals:18,image:new URL("skc-256.png",location.href).href}}});aviso("Listo")}catch(e){aviso(e.message||"Cancelado")}}
function volver(){$("#bill").classList.remove("on");document.body.classList.remove("verde");$("#pub").classList.remove("off");history.replaceState(null,"",location.pathname);window.scrollTo(0,0)}

// ---------- Inicio ----------
$("#lCon").href=SCAN+"/token/"+SKC;$("#lCon").textContent=SKC;$("#lPar").href=`https://dapp.quickswap.exchange/pool?version=v2&from=ETH&to=${SKC}&chainId=137`;$("#bComprar").href=COMPRAR;
$("#bEntrar").onclick=abrirBilletera;$("#bEntrar2").onclick=abrirBilletera;$("#bVolver").onclick=volver;
if(window.ethereum)window.ethereum.on&&window.ethereum.on("accountsChanged",()=>{if($("#bill").classList.contains("on"))abrirBilletera()});
(async()=>{try{D=await datos();pintarPublico()}catch(e){$("#pPol").textContent=e.message}if(location.hash==="#billetera")abrirBilletera()})();
})();

/* ===================== DÍA DE FESTEJO: aviso a pantalla completa =====================
   Cuando llega el día de una corrida aceptada o de un festejo del corro, el juego se para y lo anuncia en grande,
   con la fecha, la plaza o el pueblo y lo que se juega, y dos salidas: ir a la plaza en directo o simularlo.
   Sustituye al camino antiguo (la corrida se celebraba sola al cambiar de mes y había que ir a Tareas, a Inicio
   o a la portería de la finca para «Ir a la plaza»).
   · «Avanzar a <mes>» ya no se salta los festejos: avanza día a día y se para en el siguiente.
   · Si una partida antigua tiene corridas ya celebradas sin ver, se anuncian igual, una vez. */
const DFS={on:false,css:false};
function dfCss(){if(DFS.css)return;DFS.css=true;const s=document.createElement('style');s.textContent=`
#diaF{position:fixed;inset:0;z-index:9000;display:flex;align-items:stretch;justify-content:center;background:#06070a;color:var(--fg);animation:dfIn .45s ease both;overflow:auto}
#diaF .dfImg{position:absolute;inset:0;background-size:cover;background-position:center;opacity:.42;filter:saturate(1.1)}
#diaF .dfVel{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,7,10,.55) 0%,rgba(6,7,10,.2) 35%,rgba(6,7,10,.88) 72%,#06070a 100%)}
#diaF .dfIn{position:relative;width:100%;max-width:560px;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;padding:calc(28px + env(safe-area-inset-top)) 20px calc(22px + env(safe-area-inset-bottom))}
#diaF .dfK{font-family:var(--display);letter-spacing:.24em;text-transform:uppercase;color:var(--oro);font-size:.9rem;font-weight:600}
#diaF .dfFecha{font-family:var(--serif);font-size:clamp(1.9rem,8vw,3rem);line-height:1.05}
#diaF .dfT{font-family:var(--display);font-size:clamp(1.5rem,6.5vw,2.3rem);font-weight:700;line-height:1.1}
#diaF .dfS{color:var(--muted);font-size:1rem}
#diaF .dfDat{display:flex;flex-wrap:wrap;gap:8px}
#diaF .dfDat span{background:rgba(255,255,255,.07);border:1px solid var(--line);border-radius:999px;padding:5px 12px;font-size:.9rem}
#diaF .dfToros{display:flex;flex-direction:column;gap:4px;font-size:.92rem;color:var(--muted);max-height:28vh;overflow:auto}
#diaF .dfToros b{color:var(--fg);font-weight:600}
#diaF .dfB{display:flex;flex-direction:column;gap:10px;margin-top:6px}
#diaF .dfB .btn{min-height:54px;font-size:1.08rem;justify-content:center}
#diaF .dfMas{font-size:.85rem;color:var(--dim);text-align:center}
@keyframes dfIn{from{opacity:0;transform:scale(1.03)}to{opacity:1;transform:none}}
@media (orientation:landscape) and (max-height:500px){#diaF .dfIn{max-width:820px;display:grid;grid-template-columns:1.2fr 1fr;align-items:end;column-gap:28px}#diaF .dfB{grid-column:2;grid-row:1 / span 6;align-self:end}}`;document.head.appendChild(s)}
function dfCerrar(){const el=document.getElementById('diaF');if(el)el.remove();DFS.on=false}
function dfHtml({img,k,fecha,t,s,dat,toros,bots,mas}){return `<div class="dfImg" style="background-image:url(${img})"></div><div class="dfVel"></div><div class="dfIn">
 <span class="dfK">${k}</span><div class="dfFecha">${fecha}</div><div class="dfT">${t}</div>${s?`<div class="dfS">${s}</div>`:''}
 ${dat&&dat.length?`<div class="dfDat">${dat.map(x=>`<span>${x}</span>`).join('')}</div>`:''}${toros||''}
 <div class="dfB">${bots}</div>${mas?`<div class="dfMas">${mas}</div>`:''}</div>`}
/* el aviso; devuelve true si ha salido */
function diaFestejo(){if(!S||DFS.on||document.getElementById('diaF'))return false;
 // no interrumpe una corrida o un festejo en marcha, ni una ventana abierta (p. ej. el resultado de otra corrida)
 if(typeof W3!=='undefined'&&(W3.on||W3.run)&&W3.mode!=='finca')return false;if(typeof CALS!=='undefined'&&CALS.busy)return false;if(document.getElementById('ov'))return false;
 let html=null;const f0=calFecha(calDay(),S.month,S.year,true),hoy=f0.charAt(0).toUpperCase()+f0.slice(1).replace(' ',', ');
 const ev=typeof calPend==='function'?calPend():[];const e=ev[0];
 if(e&&e.k==='corrida'){const o=e.o,tor=(o.toros||[]).map(id=>byId(id)).filter(Boolean),pm=tor.length?Math.round(tor.reduce((s,t)=>s+(t.peso||0),0)/tor.length):0;
  html=dfHtml({img:'img/palco.jpg',k:'Hoy toreas',fecha:hoy,t:esc(o.plaza),s:esc(o.feria||'Corrida de toros'),
   dat:[`${tor.length||o.n} ${o.tipo==='novillada'?'novillos':'toros'} de tu hierro`,pm?`${pm} kg de media`:'',`${eur(o.precio)} por cabeza`].filter(Boolean),
   toros:tor.length?`<div class="dfToros">${tor.map(t=>`<span><b>${esc(t.name)}</b> · nº ${t.num} · ${t.peso} kg</span>`).join('')}</div>`:'',
   bots:`<button class="btn oro big" onclick="dfCerrar();calCorrida(${o.id},true)">Ir a la plaza · en directo${ICO.chev}</button><button class="btn big" onclick="dfCerrar();calCorrida(${o.id},false)">Simular y ver el resultado</button>`,
   mas:ev.length>1?`Hoy hay ${ev.length} festejos: después viene el siguiente.`:''})}
 else if(e&&e.k==='corro'){const o=e.o,F=FEST[o.tipo],pz=o.tipo!=='concurso'&&typeof ppPlaza==='function'?ppPlaza(o.pueblo):null;
  html=dfHtml({img:pz&&pz.img?pz.img:(o.night||o.tipo==='embolado'?'img/calle-nit.jpg':'img/calle.jpg'),k:'Hoy sale tu corro',fecha:hoy,t:`${esc(F.n)} en ${esc(o.pueblo)}`,s:esc([o.fiesta,pz&&pz.nom].filter(Boolean).join(' · ')),
   dat:[`${eur(o.pago)}`,o.tipo==='embolado'||o.night?'De noche':'De día'],
   bots:`<button class="btn oro big" onclick="dfCerrar();calCorro(${o.id},true)">Ir al pueblo · en directo${ICO.chev}</button><button class="btn big" onclick="dfCerrar();calCorro(${o.id},false)">Que lo lleve el mayoral</button>`,
   mas:ev.length>1?`Hoy hay ${ev.length} festejos: después viene el siguiente.`:''})}
 else if(S.porVer&&S.porVer.length){const r=S.hist.find(h=>h.id===S.porVer[0]);if(!r){S.porVer.shift();return false}
  html=dfHtml({img:'img/palco.jpg',k:'Corrida celebrada',fecha:hoy,t:esc(r.plaza||'Tu corrida'),s:'Se celebró mientras pasaban los días. ¿La ves?',
   bots:`<button class="btn oro big" onclick="dfCerrar();enterPlaza(${r.id})">Verla en la plaza${ICO.chev}</button><button class="btn big" onclick="dfCerrar();verCorrida(${r.id})">Ver el resumen</button>`})}
 if(!html)return false;dfCss();const el=document.createElement('div');el.id='diaF';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.innerHTML=html;document.body.appendChild(el);DFS.on=true;
 return true}
// el calendario ya no abre una ventanita: anuncia el día en grande
calEventoHoy=function(){diaFestejo()};
// al pintar cualquier pantalla (también al abrir la partida) se comprueba si hoy hay festejo pendiente
if(typeof render==='function'){const _rDF=render;render=function(){const r=_rDF.apply(this,arguments);try{if(!DFS.on)setTimeout(()=>{try{diaFestejo()}catch(e){}},60)}catch(e){}return r}}
/* «Avanzar a <mes>» desde un botón: avanza día a día y se para en el siguiente festejo
   (las llamadas internas y las de las pruebas siguen pasando el mes de golpe) */
if(typeof advance==='function'){const _aDF=advance;advance=function(){try{const ev=window.event;
  if(ev&&ev.type==='click'&&S&&!CALS.inMonth&&!CALS.busy&&typeof calSimular==='function'){calSimular(absNow()+1,1);return}}catch(e){}return _aDF.apply(this,arguments)}}
if(typeof closeModal==='function'){const _cmDF=closeModal;closeModal=function(){const r=_cmDF.apply(this,arguments);try{if(!DFS.on)setTimeout(()=>{try{diaFestejo()}catch(e){}},120)}catch(e){}return r}}
// al entrar en una vista 3D se cierra cualquier ventana de los menús que siguiera abierta (no tapa la plaza)
if(typeof show3D==='function'){const _s3DF=show3D;show3D=function(){try{if(document.getElementById('ov'))closeModal(true)}catch(e){}return _s3DF.apply(this,arguments)}}

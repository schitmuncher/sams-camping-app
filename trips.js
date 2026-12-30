/* Sam's Camp Kit Planner: 100 Nantwich day trips with a tick list.
   Needs trips-data.js (window.DAY_TRIPS) and loads after people.js and map.js. */
(()=>{
"use strict";
const DT=window.DAY_TRIPS||[], PB=window.DAY_TRIPS_PB||{};
const PARTS=[["direct","🚆 Direct from Nantwich","Zero changes"],["crewe","🔁 One change at Crewe","Cheshire, Merseyside, Staffs, Lancs & North Wales"],["stockport","⛰️ One change at Stockport or Manchester","Peak District & Cheshire Ring"],["shrewsbury","🏰 Via Shrewsbury","Welsh Borders & Mid-Wales"],["wellington","🍊 With Will from Wellington","Lift from Wellington"],["will-shrewsbury","🍊 With Will from Shrewsbury","Lift from Shrewsbury"]];
const PBL=[["half","😴 Half-awake"],["rain","🌧️ Rainy day"],["fungi","🍄 Fungi"],["recce","⛺ Bivvy recce"],["big","🌄 Big horizons"]];
const TK=()=>{ if(!S.dtTicks||typeof S.dtTicks!=="object"){ S.dtTicks={2:"",8:""}; save(); } return S.dtTicks; };
const done=t=>String(t.n) in TK();
const isWill=t=>t.n>68;
const short=t=>t.name.split(/:| — /)[0].trim();
const geoQ=t=>{ const n=t.name.split(":")[0].replace(/\(.*?\)/g,"").split(/ & | – | — |, /)[0].trim(); return n.length<4?t.name:n; };
const mapsURL=t=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(t.name.split(":")[0].replace(/\(.*?\)/g,"").trim()+(t.stn&&!t.name.includes(t.stn.split(" ")[0])?" near "+t.stn:"")+", UK");
const lookURL=t=>"https://www.google.com/search?q="+encodeURIComponent(t.name.replace(/\(.*?\)/g,"").trim());
const stnKey=t=>t.stn&&Object.keys(MM_STN).find(k=>k===t.stn.toLowerCase().replace(/\s*\(.*\)/,""));
function trainURL(t){ if(isWill(t)) return window.ppHubURL?ppHubURL({name:t.hub,crs:t.hub==="Wellington"?"WLN":"SHR"}):whNR({crs:t.hub==="Wellington"?"WLN":"SHR"});
  const k=stnKey(t); return k?mmTrainline({stn:k}):whNR({crs:t.crs}); }
function mins(t){ const s=t.how.replace(/[–—]/g,"-"); const h=s.match(/(\d+)h\s*(\d+)?/); if(h) return +h[1]*60+(+h[2]||0); const m=s.match(/(\d+)\s*(?:-\s*\d+\s*)?min/); return m?+m[1]:null; }
function tick(n,on){ const T=TK(), had=String(n) in T, old=T[n]; if(on===undefined) on=!had; if(on) T[n]=todayISO(); else delete T[n]; save();
  const t=DT.find(x=>x.n===n); toast(on?`✅ Ticked off #${n} ${short(t)}`:`Unticked #${n}`,()=>{ if(had) TK()[n]=old; else delete TK()[n]; save(); dtRefresh(); }); dtRefresh(); }
function dtRefresh(){ if($("#dtOv")&&$("#dtOv").open) dtRender(); if(typeof currentView!=="undefined"&&currentView==="home"&&$("#homeRoot")) render(); window.whRender&&$("#whDlg")&&$("#whDlg").open&&whRender(); }

/* ---------- the tick list ---------- */
let DQ="", DF="all", DM="all", DP="";
function dtList(){ return DT.filter(t=>{ if(DF==="todo"&&done(t)) return false; if(DF==="done"&&!done(t)) return false; if(DF==="keep"&&!t.keep) return false;
  if(DM!=="all"&&(DM==="will"?!isWill(t):t.part!==DM)) return false; if(DP&&!(PB[DP]||[]).includes(t.n)) return false;
  if(DQ&&!(t.name+" "+t.how+" "+t.note+" "+(t.stn||"")+" "+(t.hub||"")).toLowerCase().includes(DQ)) return false; return true; }); }
function rowHTML(t){ const d=done(t), at=TK()[t.n];
  return `<div class="dt-row${d?" done":""}"><button class="dt-tick" data-dt-tick="${t.n}" aria-pressed="${d}" aria-label="${d?"Untick":"Tick off"} ${esc(short(t))}">${d?"✔":""}</button>
  <div class="dt-body"><b><span class="dt-n">#${t.n}</span> ${esc(t.name)}</b>
  <span class="mmchips"><span class="mmchip t">${isWill(t)?"🚗":"🚆"} ${esc(t.how)}</span>${t.keep&&!d?`<span class="mmchip p">⭐ Keep list</span>`:""}${d?`<span class="mmchip ok">✅ Done${at?" "+new Date(at).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):""}</span>`:""}</span>
  ${t.note?`<details class="dt-note"><summary>${esc(t.note.slice(0,90))}${t.note.length>90?"…":""}</summary>${esc(t.note)}</details>`:""}
  <div class="mm-btns dt-btns"><a class="btn" href="${esc(trainURL(t))}" target="_blank" rel="noopener" data-mm-go="train">🚆 ${isWill(t)?"To "+esc(t.hub):"Train"}</a><a class="btn" href="${esc(mapsURL(t))}" target="_blank" rel="noopener" data-mm-go="maps">📍</a><a class="btn" href="${esc(lookURL(t))}" target="_blank" rel="noopener" data-mm-go="things" aria-label="Look it up">🔎</a><button data-dt-kit="${t.n}" aria-label="Kit">🎒</button></div></div></div>`; }
function dtRender(){ const ov=$("#dtOv"); if(!ov) return; const n=Object.keys(TK()).filter(k=>DT.some(t=>String(t.n)===k)).length, L=dtList();
  const chip=(attr,v,cur,l)=>`<button class="mmchip${v===cur?" on":""}" ${attr}="${v}" aria-pressed="${v===cur}">${l}</button>`;
  ov.querySelector("#dtTop").innerHTML=`<div class="dt-prog"><div style="width:${n}%"></div></div><div class="small muted">${n} of 100 done${n?` · ${100-n} to go`:""}${DT.filter(t=>t.keep&&!done(t)).length?` · ${DT.filter(t=>t.keep&&!done(t)).length} still on your Keep list`:""}</div>
  <div class="mm-sh-b dt-go"><button data-dt="spin">🎡 Spin</button><button data-dt="dart">🎯 Dart</button><button data-dt="map">🗺️ Map</button></div>
  <div class="dt-chips">${[["all","All"],["todo","To do"],["done","Done"],["keep","⭐ Keep list"]].map(([v,l])=>chip("data-dt-f",v,DF,l)).join("")}</div>
  <div class="dt-chips">${chip("data-dt-m","all",DM,"Any way")}${PARTS.slice(0,4).map(([v,l])=>chip("data-dt-m",v,DM,l.split(" ").slice(0,1)+" "+l.split(" ").slice(1).join(" ").replace("One change at ","Via ").replace(" or Manchester","/Manc").replace("Direct from Nantwich","Direct"))).join("")}${chip("data-dt-m","will",DM,"🍊 With Will")}</div>
  <div class="dt-chips">${PBL.map(([v,l])=>`<button class="mmchip${DP===v?" on":""}" data-dt-p="${v}" aria-pressed="${DP===v}">${l}</button>`).join("")}</div>`;
  ov.querySelector("#dtList").innerHTML=PARTS.map(([p,l,sub])=>{ const R=L.filter(t=>t.part===p); if(!R.length) return ""; const all=DT.filter(t=>t.part===p), dn=all.filter(done).length;
    return `<h3 class="dt-h">${l} <small>${dn}/${all.length}</small></h3><div class="small muted">${sub}</div>${R.map(rowHTML).join("")}`; }).join("")||`<p class="small muted">Nothing matches.</p>`; }
function openTrips(){ let ov=$("#dtOv"); if(!ov){ ov=document.createElement("dialog"); ov.id="dtOv"; document.body.appendChild(ov); }
  ov.innerHTML=`<div class="dt"><div class="sp-top"><b>🚆 100 day trips</b><button data-dt="x" aria-label="Close">✕</button></div>
  <input type="search" id="dtQ" placeholder="Search: castle, canal, fungi, Will…" value="${esc(DQ)}" aria-label="Search day trips"><div id="dtTop"></div><div id="dtList"></div>
  <p class="small muted">From your Gemini guide. In winter, woods get dark well before the ~4pm sunset, so trips of an hour or less work best. Nantwich station is unstaffed: buy tickets with your Railcard before you board, and wave to the driver for request stops (Yorton, Chirk).</p></div>`;
  ov.showModal(); dtRender(); }
function kitFor(t){ const pl={kind:"hike",name:t.name,note:t.note,hub:t.hub||t.stn||""};
  if(isWill(t)){ const w=PP().find(p=>/orange peel|will/i.test(p.name+" "+(p.id||""))), i=w?w.places.findIndex(x=>x.dt===t.n):-1; if(i>=0){ $("#dtOv")?.close(); return ppKitSheet(w,i); } }
  $("#dtOv")?.close(); ppKitSheet({name:"you",places:[pl],hubs:[]},0,"hike"); }

document.addEventListener("input",e=>{ if(e.target.id==="dtQ"){ DQ=e.target.value.trim().toLowerCase(); dtRender(); } });
document.addEventListener("click",e=>{
  if(e.target.closest("[data-open-trips]")){ e.preventDefault(); openTrips(); return; }
  const tk=e.target.closest("[data-dt-tick]"); if(tk){ tick(+tk.dataset.dtTick, tk.dataset.on==="1"?true:undefined); return; }
  const ov=$("#dtOv"); if(!ov||!ov.open||!ov.contains(e.target)||e.target.closest("[data-mm-go]")) return;
  const f=e.target.closest("[data-dt-f]"); if(f){ DF=f.dataset.dtF; return dtRender(); }
  const m=e.target.closest("[data-dt-m]"); if(m){ DM=m.dataset.dtM; return dtRender(); }
  const p=e.target.closest("[data-dt-p]"); if(p){ DP=DP===p.dataset.dtP?"":p.dataset.dtP; return dtRender(); }
  const k=e.target.closest("[data-dt-kit]"); if(k){ kitFor(DT.find(t=>t.n===+k.dataset.dtKit)); return; }
  const b=e.target.closest("[data-dt]"); if(!b) return; const a=b.dataset.dt;
  if(a==="x") ov.close();
  else if(a==="spin"||a==="dart"){ WH().src="dt"; S.whMode=a==="dart"?"dart":"wheel"; save(); ov.close(); openWheel(); }
  else if(a==="map"){ ov.close(); amOpen("dt"); } });

/* ---------- the station wheel and dart get a "100 day trips" source (train trips 1-68) ---------- */
const _all=window.whAll, _why=window.whWhy, _set=window.whSettingsHTML, _res=window.whResultHTML, _ren=window.whRender;
function dtLL(t){ const g=window.geoCached&&geoCached(geoQ(t)); if(g) return g; const s=WHGB&&WHGB.find(x=>x.crs===t.crs); return s?[s.lat,s.lon]:null; }
window.whAll=function(){ if(WH().src!=="dt") return _all.apply(this,arguments);
  return DT.filter(t=>!isWill(t)).map(t=>{ const ll=dtLL(t); return {dt:t,kind:"station",name:`#${t.n} ${short(t)}`,stn:stnKey(t)||null,group:t.how,lat:ll&&ll[0],lon:ll&&ll[1],tmin:mins(t)}; }); };
window.whWhy=function(s,w){ if(!s.dt) return _why.apply(this,arguments); const t=s.dt;
  if(w.excl.includes(s.name)) return "excluded"; if((w.dtSkip??true)&&done(t)) return "done";
  if(w.dtKeep&&!t.keep) return "not on Keep list"; if((w.dtPart||"any")!=="any"&&t.part!==w.dtPart) return "other route";
  if(w.dtMins&&s.tmin!=null&&s.tmin>+w.dtMins) return "too long"; if(w.dtPB&&!(PB[w.dtPB]||[]).includes(t.n)) return "not that mood"; return ""; };
window.whSettingsHTML=function(){ const w=WH(); if(w.src!=="dt") return _set.apply(this,arguments);
  const sel=(id,o,v)=>`<select id="${id}">${o.map(([a,b])=>`<option value="${a}"${String(v??"")===String(a)?" selected":""}>${b}</option>`).join("")}</select>`, {all}=whPool();
  return `<div class="wh-set"><label>Route${sel("dtSPart",[["any","Any"],["direct","Direct only"],["crewe","Via Crewe"],["stockport","Via Stockport/Manchester"],["shrewsbury","Via Shrewsbury"]],w.dtPart||"any")}</label>
  <label>Max journey${sel("dtSMins",[["","Any"],[30,"30 min"],[45,"45 min"],[60,"1 hour"],[90,"1h 30m"],[120,"2 hours"]],w.dtMins||"")}</label>
  <label>Mood${sel("dtSPB",[["","Anything"],...PBL],w.dtPB||"")}</label>
  <label class="chk"><input type="checkbox" id="dtSSkip"${(w.dtSkip??true)?" checked":""}> Skip trips I've ticked off</label>
  <label class="chk"><input type="checkbox" id="dtSKeep"${w.dtKeep?" checked":""}> Only my Keep list</label>
  <label class="chk"><input type="checkbox" id="whNoRep"${w.noRepeat?" checked":""}> Skip my last 3 spins</label>
  <div class="small muted">Tap a trip to take it off the wheel or put it back. Trips with Will are on his own wheel in Meet-ups.</div>
  <div class="wh-chips">${all.map(s=>{ const why=window.whWhy(s,w); return `<button class="wh-chip${w.excl.includes(s.name)?" ex":why?" off":""}" data-wh-x="${esc(s.name)}">${esc(s.name)}${why&&why!=="excluded"?`<small>${esc(why)}</small>`:""}</button>`; }).join("")}</div>
  <button data-wh="reset" class="tog">Reset settings</button></div>`; };
document.addEventListener("change",e=>{ const m={dtSPart:"dtPart",dtSMins:"dtMins",dtSPB:"dtPB",dtSSkip:"dtSkip",dtSKeep:"dtKeep"}[e.target.id]; if(!m) return;
  const w=WH(); w[m]=e.target.type==="checkbox"?e.target.checked:e.target.value; WHHOLD=false; save(); whRender(); });
window.whResultHTML=function(s){ if(!s.dt) return _res.apply(this,arguments); const t=s.dt, d=done(t);
  return `<div class="wh-res"><div class="small muted">Day trip #${t.n}…</div><b>${esc(t.name)}</b><span class="mmchips"><span class="mmchip t">🚆 ${esc(t.how)}</span>${t.keep?`<span class="mmchip p">⭐ Keep list</span>`:""}</span>${t.note?`<span class="small muted">${esc(t.note)}</span>`:""}
  <div class="mm-sh-b"><a class="btn pri" href="${esc(trainURL(t))}" target="_blank" rel="noopener" data-mm-go="train">🚆 Train to ${esc(t.stn)}</a><a class="btn" href="${esc(mapsURL(t))}" target="_blank" rel="noopener" data-mm-go="maps">📍 Maps</a></div>
  <div class="mm-sh-b"><a class="btn" href="${esc(lookURL(t))}" target="_blank" rel="noopener" data-mm-go="things">🔎 Look it up</a><button data-dt-tick="${t.n}" data-on="1">${d?"✅ Done already":"✅ Tick it off"}</button></div></div>`; };
window.whRender=function(){ const r=_ren.apply(this,arguments); const src=$("#whSrc"), w=WH();
  if(src&&!src.querySelector("[data-wh-src=dt]")) src.insertAdjacentHTML("beforeend",`<button data-wh-src="dt" class="${w.src==="dt"?"on":""}">🚆 100 day trips</button>`);
  if(w.src==="dt"&&$("#whCount")){ const {pool}=whPool(); $("#whCount").textContent=pool.length<2?"Fewer than 2 trips fit. Loosen the settings.":`${pool.length} day trip${pool.length===1?"":"s"} in the draw · ${Object.keys(TK()).length} ticked off`; }
  return r; };

/* ---------- Will's 32 trips go into his Meet-ups places (once; only adds ones he hasn't got) ---------- */
function mergeWill(){ if(S.dtWill) return; const w=PP().find(p=>p.id==="will"||/orange peel/i.test(p.name)); if(!w) return;
  const key=s=>String(s).toLowerCase().replace(/\s*\([^)]*\)/g,"").replace(/^the\s+/,"").split(/ & |:| – /)[0].replace(/[^a-z0-9]+/g," ").trim();
  let add=0; DT.filter(isWill).forEach(t=>{ const have=w.places.find(x=>key(x.name)===key(t.name)); if(have){ have.dt=t.n; return; }
    w.places.push({kind:"hike",name:t.name,hub:t.hub,time:t.how,note:t.note,dt:t.n}); add++; });
  S.dtWill=add||1; save(); }
if(!window.__noDtMerge) mergeWill();

/* Trip-tab card */
const _card=window.mmCardHTML;
window.mmCardHTML=function(){ const n=Object.keys(TK()).length, next=DT.filter(t=>t.keep&&!done(t)).slice(0,3);
  return (_card?_card():"")+`<div class="card mmcard"><div data-open-trips role="button" class="mmcard-h"><div><h2 style="margin:0 0 2px">🚆 100 day trips</h2><span class="small muted">${n} of 100 ticked off · by train, or with Will</span></div><span class="mm-go">›</span></div>
  <div class="dt-prog"><div style="width:${n}%"></div></div>${next.length?`<div class="mmcard-q">${next.map(t=>`<button data-open-trips>⭐ ${esc(short(t))}</button>`).join("")}</div>`:""}</div>`; };

Object.assign(window,{dtKit:kitFor,openTrips,dtTick:tick,dtDone:done,dtLL,dtGeoQ:geoQ,dtShort:short,dtTrainURL:trainURL,dtMapsURL:mapsURL,dtMins:mins,dtMergeWill:mergeWill});

const st=document.createElement("style"); st.textContent=`
#dtOv{width:100%;max-width:640px;height:100%;max-height:100%;margin:0 auto;padding:0;border:0;background:var(--bg);color:var(--text)}#dtOv::backdrop{background:#000a}
.dt{display:flex;flex-direction:column;gap:8px;padding:0 12px 24px}.dt input[type=search]{width:100%;box-sizing:border-box}
.dt-prog{height:8px;border-radius:4px;background:#ffffff1a;overflow:hidden;margin:6px 0 2px}.dt-prog>div{height:100%;background:#9fd36b;border-radius:4px;transition:width .3s}
.dt-chips{display:flex;flex-wrap:wrap;gap:6px}.dt-chips .mmchip{cursor:pointer;border:1px solid transparent}.dt-chips .mmchip.on{border-color:#9fd36b;background:#2f6b4f}
.dt-go>*{flex:1}.dt-h{margin:14px 0 0;display:flex;justify-content:space-between;align-items:baseline}.dt-h small{color:#9fd36b}
.dt-row{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid #ffffff14;align-items:flex-start}.dt-row.done .dt-body>b{opacity:.65}
.dt-tick{flex:0 0 34px;width:34px;height:34px;min-height:34px;padding:0;border-radius:9px;border:2px solid #9fd36b;background:transparent;color:#0e1611;font-size:20px;font-weight:800;line-height:1}.dt-row.done .dt-tick{background:#9fd36b}
.dt-body{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1}.dt-body b{overflow-wrap:anywhere}.dt-n{color:#f2c14e}
.dt-note{font-size:.88em;color:var(--muted,#a9b8ad)}.dt-note summary{cursor:pointer;list-style:none}.dt-note[open] summary{display:none}
.dt-btns{flex-wrap:nowrap;gap:6px}.dt-btns>*{flex:0 0 auto}.dt-btns>:first-child{flex:1 1 auto;min-width:0}.mmcard .dt-prog{margin:8px 0}`;
document.head.appendChild(st);
/* the home screen was drawn before map.js and trips.js loaded: draw it again so their cards show */
try{ if(typeof currentView!=="undefined"&&currentView==="home"&&$("#homeRoot")) render(); }catch(e){}
})();

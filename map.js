/* Sam's Camp Kit Planner: map of all places, dart throw, and HiiKER (GPX) links.
   Loaded after people.js. Uses the main script's GMap, S, save, $, esc, toast and the wheel globals. */
(()=>{
"use strict";
const HOME={lat:53.0635,lon:-2.5189};
const COL={stn:"#2f557a",camp:"#2f6b4f",place:"#8a6d2f",spot:"#6b3f5f",trip:"#7a4a2f"};
const PCOL=["#c2571a","#2f7a7a","#7a3f8a","#8a7a2f","#3f5a9a","#9a3f4f"];
const R01=()=>crypto.getRandomValues(new Uint32Array(1))[0]/2**32;
const rnd5=v=>Math.round(v*1e5)/1e5;
const clean=n=>String(n||"").replace(/\s*\([^)]*\)/g,"").replace(/\s+/g," ").trim();

/* ---------- finding places (cached in S.geo; fixed by hand in S.geoFix) ---------- */
const G=()=>(S.geo=S.geo||{}), GF=()=>(S.geoFix=S.geoFix||{});
let NOMQ=Promise.resolve();
const nomi=q=>NOMQ=NOMQ.then(()=>new Promise(r=>setTimeout(r,window.__amGap??1100))).then(()=>fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=gb&viewbox=-5.5,55.3,0.5,51&q="+encodeURIComponent(q),{headers:{"Accept-Language":"en-GB"}}).then(r=>r.ok?r.json():[]).then(a=>a&&a[0]?[+a[0].lat,+a[0].lon]:null).catch(()=>null));
const pcLook=pc=>fetch("https://api.postcodes.io/postcodes/"+encodeURIComponent(pc.replace(/\s/g,""))).then(r=>r.ok?r.json():null).then(j=>j&&j.result?[j.result.latitude,j.result.longitude]:null).catch(()=>null);
function geoKey(name,pc){ return pc?"pc:"+pc.toUpperCase().replace(/\s/g,""):"q:"+clean(name).toLowerCase(); }
function geoCached(name,pc){ const k=geoKey(name,pc), f=GF()[k]; if(f) return f; const g=G()[k]; return g||null; }
const INFL=new Map();
function geoFind(name,pc){ const k=geoKey(name,pc); if(GF()[k]) return Promise.resolve(GF()[k]); if(k in G()) return Promise.resolve(G()[k]||null);
  if(INFL.has(k)) return INFL.get(k);
  const n=clean(name), first=n.split(/,| - | – /)[0].trim();
  const tries=[...(pc?[()=>pcLook(pc)]:[]),()=>nomi(n),...(first&&first!==n?[()=>nomi(first)]:[])];
  const pr=tries.reduce((p,f)=>p.then(v=>v||f()),Promise.resolve(null)).then(v=>{ INFL.delete(k);
    if(v&&Math.abs(v[0]-54)<6&&Math.abs(v[1]+3)<7){ G()[k]=v; save(); return v; } G()[k]=0; save(); return null; });
  INFL.set(k,pr); return pr; }

/* ---------- every place Sam has, as pins ---------- */
let GBI=null; const gbByCrs=()=>{ if(!GBI&&typeof WHGB!=="undefined"&&WHGB){ GBI={}; WHGB.forEach(s=>GBI[s.crs]=s); } return GBI||{}; };
function stnLL(s){ if(s.lat!=null) return [s.lat,s.lon]; const crs=s.crs||(s.stn&&MM_STN[s.stn]&&MM_STN[s.stn].slice(0,3)); const g=crs&&gbByCrs()[crs]; return g?[g.lat,g.lon]:null; }
function allPins(){ const out=[];
  mmLeaves().forEach(x=>{ const f=x.info; if(!f.kind) return; const lay=f.kind==="station"?"stn":f.kind==="camp"?"camp":"place";
    out.push({lay,src:"mm",f,name:f.name,group:x.group.replace(/ \(.*\)$/,""),pc:f.pc,icon:lay==="stn"?"🚆":lay==="camp"?"⛺":"🥾",color:COL[lay]}); });
  PP().forEach((p,i)=>{ const c=PCOL[i%PCOL.length];
    p.places.forEach((x,j)=>{ const k=kindOf(x); out.push({lay:"p:"+p.id,src:"pp",p,x,j,name:plain(x.name),group:`${p.emoji||""} ${p.name}${x.hub?" · from "+x.hub:""}`,pc:pcOf(x.name),icon:PK[k][0],color:c}); });
    (p.hubs||[]).forEach(h=>out.push({lay:"p:"+p.id,src:"hub",p,h,name:h.name+" station",group:`${p.emoji||""} Meet ${p.name} here`,crs:h.crs,icon:"🚉",color:c})); });
  (window.DAY_TRIPS||[]).forEach(t=>{ if(t.n>68&&AMONLY!=="dt") return; const d=window.dtDone&&dtDone(t);
    out.push({lay:"dt",src:"dt",t,name:dtShort(t),group:`#${t.n} · ${t.how}`,icon:d?"✅":t.n>68?"🍊":"🚆",color:d?"#4f7a3a":t.n>68?"#c2571a":"#3a6b6b"}); });
  (S.spots||[]).forEach(s=>s.lat!=null&&out.push({lay:"spot",src:"spot",s,name:s.name||"Saved spot",group:"Saved spot",ll:[s.lat,s.lon],icon:"📌",color:COL.spot}));
  return out; }
const stnQ=n=>clean(n).replace(/\bstation\b/i,"").trim()+" railway station";
const pinQ=pin=>pin.src==="dt"?[dtGeoQ(pin.t)]:pin.src==="hub"?[stnQ(pin.h.name)]:pin.lay==="stn"?[stnQ(pin.name)]:[pin.name,pin.pc];
function pinLL(pin){ if(pin.ll) return pin.ll;
  if(pin.src==="dt"){ const g=geoCached(...pinQ(pin)); if(g) return g; return pin.t.crs&&(pinKey(pin) in G())?stnLL({crs:pin.t.crs}):null; } const s=pin.src==="hub"?stnLL({crs:pin.crs}):pin.lay==="stn"?stnLL(pin.f):null; return s||geoCached(...pinQ(pin)); }
function pinFind(pin){ const ll=pinLL(pin); return ll?Promise.resolve(ll):geoFind(...pinQ(pin)); }
const pinKey=pin=>geoKey(...pinQ(pin));

/* ---------- links ---------- */
function hkCopy(ll,name){ const t=rnd5(ll[0])+", "+rnd5(ll[1]); const go=()=>window.open("https://hiiker.app/map","_blank","noopener");
  (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{ toast(`Copied ${t}. In HiiKER, paste it into Go to location`); go(); },()=>{ ask(`Copy these into HiiKER's Go to location for ${name}:`,{input:t,ok:"Open HiiKER"}).then(v=>v!=null&&go()); }); }
const gmaps=ll=>`https://www.google.com/maps/search/?api=1&query=${rnd5(ll[0])},${rnd5(ll[1])}`;
function pinLinks(pin,ll){ const b=[], A=(h,t,go,c="btn")=>`<a class="${c}" href="${esc(h)}" target="_blank" rel="noopener" data-mm-go="${go}">${t}</a>`;
  if(pin.src==="mm"){ const f=pin.f; if(f.kind==="station") b.push(f.stn?A(mmTrainline(f),"🚆 Trainline","train","btn pri"):""); b.push(A(mmMaps(f),"📍 Maps","maps")); b.push(A(whThingsURL(f),"🔎 Things to do","things")); }
  else if(pin.src==="pp"){ const hub=pin.p.hubs.find(h=>String(pin.x.hub||"").includes(h.name))||pin.p.hubs[0];
    if(hub) b.push(A(ppHubURL(hub),"🚆 Train to "+esc(hub.name),"train","btn pri")); b.push(A(ppMaps(pin.p,pin.x),"📍 Maps","maps")); b.push(A(ppSearch(pin.x),"🔎 Look it up","things")); b.push(`<button data-am-kit>🎒 Kit</button>`); }
  else if(pin.src==="dt"){ const t=pin.t; b.push(A(dtTrainURL(t),t.n>68?"🚆 To "+esc(t.hub):"🚆 Train","train","btn pri")); b.push(A(dtMapsURL(t),"📍 Maps","maps"));
    b.push(`<button data-dt-tick="${t.n}">${dtDone(t)?"✅ Untick":"☐ Tick off"}</button>`); b.push(`<button data-am-kit>🎒 Kit</button>`); }
  else if(pin.src==="hub"){ b.push(A(ppHubURL(pin.h),"🚆 Train","train","btn pri")); if(ll) b.push(A(gmaps(ll),"📍 Maps","maps")); }
  else if(ll) b.push(A(gmaps(ll),"📍 Maps","maps"));
  if(ll) b.push(`<button data-am-hk>🥾 HiiKER</button>`);
  return b.join(""); }

/* ---------- GPX out (HiiKER imports waypoints as a waypoint group, tracks as hikes) ---------- */
const X=s=>String(s??"").replace(/[<>&"]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[c]);
function gpxOut(wpts,trks,title){ return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Sam's Camp Kit Planner" xmlns="http://www.topografix.com/GPX/1/1">
<metadata><name>${X(title)}</name></metadata>
${wpts.map(w=>`<wpt lat="${rnd5(w.ll[0])}" lon="${rnd5(w.ll[1])}"><name>${X(w.name)}</name>${w.desc?`<desc>${X(w.desc)}</desc>`:""}<sym>${X(w.sym||"Flag")}</sym></wpt>`).join("\n")}
${trks.map(t=>`<trk><name>${X(t.name)}</name><trkseg>${t.tr.map(p=>`<trkpt lat="${rnd5(p[0])}" lon="${rnd5(p[1])}">${p[2]!=null?`<ele>${Math.round(p[2])}</ele>`:""}</trkpt>`).join("")}</trkseg></trk>`).join("\n")}
</gpx>`; }
function fileOut(text,fname){ const file=new File([text],fname,{type:"application/gpx+xml"});
  try{ if(navigator.canShare&&navigator.canShare({files:[file]})) return navigator.share({files:[file],title:fname}).catch(()=>{}); }catch(e){}
  const url=URL.createObjectURL(file), a=document.createElement("a"); a.href=url; a.download=fname; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
  toast("Saved "+fname+". In HiiKER: Home → upload arrow → Choose files"); }
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

/* ---------- the map overlay ---------- */
let AM=null, AMV=null, AMSEL=null, AMFIX=null, AMONLY=null;
const lays=()=>{ const L=[["stn","🚆 Stations"],["camp","⛺ Campsites"],["place","🥾 Mind-map places"],...PP().map(p=>["p:"+p.id,`${p.emoji||"🙂"} ${p.name}`]),["walks","〰️ Walks"]]; if((S.spots||[]).length) L.push(["spot","📌 Saved spots"]); if(window.DAY_TRIPS) L.splice(3,0,["dt","🚆 100 day trips"]); return L; };
const layOn=k=>AMONLY?(k===AMONLY||(k==="walks"&&AMONLY!=="dt")):((S.amLayers||{})[k]!==false);
function amPins(){ return allPins().filter(p=>layOn(p.lay)); }
function amOpen(only){ AMONLY=only==="dt"?"dt":only?("p:"+only):null; AMSEL=null; AMFIX=null;
  let d=$("#amDlg"); if(!d){ d=document.createElement("dialog"); d.id="amDlg"; document.body.appendChild(d); }
  const who=only&&only!=="dt"&&ppGet(only);
  d.innerHTML=`<div class="am"><div class="sp-top"><b>🗺️ ${only==="dt"?"100 day trips":who?esc(who.name)+"'s places":"All my places"}</b><button data-am="x" aria-label="Close">✕</button></div>
  <div class="am-lays" id="amLays"></div>
  <div class="am-mapw"><div class="am-map" id="amMap"></div><div class="am-fix" id="amFix" hidden>Tap the map where it is <button data-am="fixno">Cancel</button></div></div>
  <div class="small muted am-st" id="amSt" aria-live="polite"></div>
  <div id="amCard"></div>
  <div class="mm-sh-b am-bot"><button data-am="gpx">⬇️ GPX for HiiKER</button><a class="btn" href="https://hiiker.app/explore" target="_blank" rel="noopener" data-mm-go="hiiker">🥾 Find hikes on HiiKER</a></div>
  <details class="wh-det" id="amMiss" hidden><summary></summary><div id="amMissL"></div></details></div>`;
  d.showModal();
  whLoadGB().catch(()=>{}).then(()=>{ GBI=null; if(!d.open) return;
    AM&&AM.destroy(); const v=S.amView||{};
    AM=new GMap($("#amMap"),{lat:v.lat??53.0,lon:v.lon??-2.6,z:v.z??8,layer:v.layer||"topo",onTap:amTap,onMove:m=>{ S.amView={lat:m.lat,lon:m.lon,z:m.z,layer:m.layer}; save(); amDraw(); }});
    amRefresh(true); }); }
function amLaysHTML(){ if(AMONLY) return ""; return lays().map(([k,l])=>`<button class="mmchip${layOn(k)?" on":""}" data-am-lay="${esc(k)}" aria-pressed="${layOn(k)}">${esc(l)}</button>`).join(""); }
function amDraw(){ if(!AM) return; const lab=AM.z>=11, pins=amPins();
  AM.marks=[{lat:HOME.lat,lon:HOME.lon,icon:"⭐",color:"#f2c14e",r:12,label:lab?"Nantwich":""},
    ...pins.map(p=>({p,ll:pinLL(p)})).filter(o=>o.ll).map(({p,ll})=>({lat:ll[0],lon:ll[1],icon:p.icon,color:AMSEL===pinKey(p)?"#f2c14e":p.color,r:AM.z<8?8:11,fs:AM.z<8?9:13,label:lab?p.name.slice(0,26):"",pin:p}))];
  AM.lines=layOn("walks")?PP().filter(p=>!AMONLY||"p:"+p.id===AMONLY).flatMap((p,i)=>(p.walks||[]).map(w=>({pts:w.tr.map(t=>[t[0],t[1]]),color:PCOL[PP().indexOf(p)%PCOL.length],w:3}))):[];
  AM.render(); }
function amRefresh(fit){ const d=$("#amDlg"); if(!d||!d.open) return; $("#amLays").innerHTML=amLaysHTML();
  const pins=amPins(); pins.forEach(p=>p.key=pinKey(p));
  amDraw(); const pts=pins.map(pinLL).filter(Boolean); if(fit&&pts.length&&(AMONLY||!S.amView)) AM.fit([[HOME.lat,HOME.lon],...pts],36);
  const need=pins.filter(p=>!pinLL(p)&&!(pinKey(p) in G()));
  if(need.length){ let n=0; $("#amSt").textContent=`Finding ${need.length} place${need.length===1?"":"s"} on the map…`;
    need.reduce((pr,p)=>pr.then(()=>pinFind(p)).then(()=>{ n++; if($("#amSt")) $("#amSt").textContent=`Finding places on the map… ${n} of ${need.length}`; amDraw(); }),Promise.resolve()).then(()=>{ amStatus(); if(fit&&(AMONLY||!S.amView)){ const pts=amPins().map(pinLL).filter(Boolean); pts.length&&AM.fit([[HOME.lat,HOME.lon],...pts],36); } }); }
  else amStatus(); }
function amStatus(){ const pins=amPins(), miss=pins.filter(p=>!pinLL(p)), on=pins.length-miss.length;
  $("#amSt").textContent=`${on} place${on===1?"":"s"} pinned${miss.length?` · ${miss.length} not found yet`:""}. Tap a pin for links.`;
  const m=$("#amMiss"); m.hidden=!miss.length; m.querySelector("summary").textContent=`📌 Not on the map (${miss.length})`;
  $("#amMissL").innerHTML=miss.map(p=>`<div class="am-mrow"><span><b>${esc(p.icon)} ${esc(p.name)}</b><span class="small muted">${esc(p.group)}</span></span><button data-am-fix="${esc(pinKey(p))}" data-am-fixn="${esc(p.name)}">📌 Pin it</button></div>`).join(""); }
function amTap(ll){ if(AMFIX){ GF()[AMFIX.k]=ll; save(); toast(`Pinned ${AMFIX.n}`,()=>{ delete GF()[AMFIX.k]; save(); amRefresh(); }); AMFIX=null; $("#amFix").hidden=true; amRefresh(); return; }
  const [tx,ty]=AM.toXY(ll[0],ll[1]); let best=null, bd=26;
  AM.marks.forEach(m=>{ if(!m.pin) return; const [x,y]=AM.toXY(m.lat,m.lon), dd=Math.hypot(x-tx,y-ty); if(dd<bd){ bd=dd; best=m.pin; } });
  if(!best){ AMSEL=null; $("#amCard").innerHTML=""; amDraw(); return; } amShow(best); }
function amShow(pin){ AMSEL=pinKey(pin); AMV=pin; const ll=pinLL(pin);
  const sub=pin.src==="mm"?`${mmChips(pin.f)}${mmClean(pin.f)?`<span class="small muted">${esc(mmClean(pin.f))}</span>`:""}`:pin.src==="pp"?`<span class="mmchips">${pin.x.time&&pin.x.time.length<=24?`<span class="mmchip t">${esc(pin.x.time)}</span>`:""}${pin.x.price?`<span class="mmchip p">${esc(pin.x.price)}</span>`:""}</span>${pin.x.note?`<span class="small muted">${esc(pin.x.note)}</span>`:""}`:"";
  const km=ll?Math.round(Math.hypot((ll[0]-HOME.lat)*111,(ll[1]-HOME.lon)*67)/1.609):null;
  $("#amCard").innerHTML=`<div class="am-card"><b>${esc(pin.icon)} ${esc(pin.name)}</b><span class="small muted">${esc(pin.group)}${km!=null?` · ~${km} mi from Nantwich as the crow flies`:""}</span>${sub}
  <div class="mm-btns am-btns">${pinLinks(pin,ll)}${pin.lay!=="stn"&&pin.src!=="spot"?`<button data-am-fix="${esc(pinKey(pin))}" data-am-fixn="${esc(pin.name)}" aria-label="Move this pin">📌 Move</button>`:""}</div></div>`;
  amDraw(); }
function amGPX(){ const pins=amPins().map(p=>({p,ll:pinLL(p)})).filter(o=>o.ll);
  const w=pins.map(({p,ll})=>({ll,name:p.name,desc:p.group+(p.x&&p.x.note?" · "+p.x.note:""),sym:p.lay==="stn"||p.src==="hub"?"Train Station":p.icon==="⛺"?"Campground":p.icon==="🌙"?"Campground":"Trail Head"}));
  const tr=layOn("walks")?PP().filter(p=>!AMONLY||"p:"+p.id===AMONLY).flatMap(p=>(p.walks||[]).map(x=>({name:`${x.name}${x.date?" ("+x.date+")":""} with ${p.name}`,tr:x.tr}))):[];
  if(!w.length&&!tr.length) return toast("Nothing pinned yet");
  if(AMONLY==="dt") return fileOut(gpxOut(w,[],"100 Nantwich day trips"),"hiiker-100-day-trips.gpx");
  const who=AMONLY&&ppGet(AMONLY.slice(2)); fileOut(gpxOut(w,tr,who?`Places with ${who.name}`:"Sam's places"),who?`hiiker-${slug(who.name)}.gpx`:"hiiker-sams-places.gpx"); }

document.addEventListener("click",e=>{
  const op=e.target.closest("[data-open-amap]"); if(op){ e.preventDefault(); amOpen(op.dataset.openAmap||null); return; }
  const gw=e.target.closest("[data-am-gpx-walks]"); if(gw){ const p=ppGet(gw.dataset.amGpxWalks); if(p&&(p.walks||[]).length) fileOut(gpxOut([],p.walks.map(x=>({name:`${x.name}${x.date?" ("+x.date+")":""}`,tr:x.tr})),`Walks with ${p.name}`),`hiiker-walks-${slug(p.name)}.gpx`); return; }
  const d=$("#amDlg"); if(!d||!d.open||!d.contains(e.target)) return;
  if(e.target.closest("[data-mm-go]")) return;
  const l=e.target.closest("[data-am-lay]"); if(l){ const L=S.amLayers=S.amLayers||{}, k=l.dataset.amLay; L[k]=!layOn(k); save(); amRefresh(); return; }
  const fx=e.target.closest("[data-am-fix]"); if(fx){ AMFIX={k:fx.dataset.amFix,n:fx.dataset.amFixn}; $("#amFix").hidden=false; $("#amMiss").open=false; d.querySelector(".am-mapw").scrollIntoView({block:"nearest"}); return; }
  if(e.target.closest("[data-am-hk]")&&AMV){ const ll=pinLL(AMV); ll&&hkCopy(ll,AMV.name); return; }
  if(e.target.closest("[data-am-kit]")&&AMV&&AMV.src==="dt"){ d.close(); window.dtKit(AMV.t); return; }
  if(e.target.closest("[data-dt-tick]")){ setTimeout(()=>{ amRefresh(); AMV&&amShow(allPins().find(p=>p.src==="dt"&&p.t.n===AMV.t?.n)||AMV); }); return; }
  if(e.target.closest("[data-am-kit]")&&AMV&&AMV.src==="pp"){ d.close(); window.ppKitSheet(AMV.p,AMV.j); return; }
  const b=e.target.closest("[data-am]"); if(!b) return; const k=b.dataset.am;
  if(k==="x") d.close(); else if(k==="gpx") amGPX(); else if(k==="fixno"){ AMFIX=null; $("#amFix").hidden=true; } });

/* ---------- 🎯 dart mode for both wheels ---------- */
const DART=`<svg viewBox="0 0 28 72" width="28" height="72" aria-hidden="true"><path d="M14 72 L12.2 50 H15.8 Z" fill="#eceff1" stroke="#90a4ae" stroke-width=".6"/><rect x="11" y="30" width="6" height="21" rx="2.5" fill="#e65100"/><rect x="11" y="36" width="6" height="2" fill="#ffb74d"/><rect x="11" y="42" width="6" height="2" fill="#ffb74d"/><rect x="12.6" y="14" width="2.8" height="17" fill="#37474f"/><path d="M14 22 L3 3 Q8 6 14 9 Q20 6 25 3 Z" fill="#f2c14e" stroke="#7a5a10" stroke-width="1"/><path d="M14 9 V22" stroke="#7a5a10" stroke-width="1"/></svg>`;
const DM={}; /* per dialog: {map,key,ll,busy} */
const isDart=w=>w==="wh"?S.whMode==="dart":S.pwMode==="dart";
function dartUI(w){ const d=$(w==="wh"?"#whDlg":"#pwDlg"); if(!d||d.querySelector(".am-mode")) return;
  const wrap=d.querySelector(".wh-wrap"); wrap.insertAdjacentHTML("beforebegin",`<div class="am-mode" role="tablist"><button role="tab" data-am-mode="wheel">🎡 Wheel</button><button role="tab" data-am-mode="dart">🎯 Dart at a map</button></div>`);
  wrap.insertAdjacentHTML("afterend",`<div class="am-db" hidden><div class="am-dmap"></div><div class="am-dart">${DART}</div><div class="am-ripple"></div></div>
  <label class="chk am-real" hidden><input type="checkbox" data-am-real="${w}"${S.amReal?" checked":""}> Real dart: lands anywhere, the nearest place wins</label>`);
  dartMode(w); }
function dartMode(w){ const d=$(w==="wh"?"#whDlg":"#pwDlg"); if(!d) return; const on=isDart(w);
  d.querySelectorAll("[data-am-mode]").forEach(b=>{ const a=(b.dataset.amMode==="dart")===on; b.classList.toggle("on",a); b.setAttribute("aria-selected",a); });
  d.querySelector(".wh-wrap").hidden=on; d.querySelector(".am-db").hidden=!on; d.querySelector(".am-real").hidden=!on;
  const go=d.querySelector(w==="wh"?"#whGo":"#pwGo"); if(go&&!DM[w]?.busy) go.textContent=on?(/again/i.test(go.textContent)?"🎯 Throw again":"🎯 Throw the dart"):(/again/i.test(go.textContent)?"Spin again":"Spin");
  if(on) dartRefresh(w); }
function dartPool(w){ if(w==="wh"){ const {pool}=whPool(); return pool.map(s=>({s,name:s.name,ll:stnLL(s),icon:"🚆"})); }
  const p=ppGet(ppCur()); if(!p) return []; const {pool}=pwPool(p); return pool.map(x=>({x,name:plain(x.name),pc:pcOf(x.name),ll:geoCached(plain(x.name),pcOf(x.name)),icon:PK[kindOf(x)][0]})); }
function dartRefresh(w){ if(!isDart(w)) return; const d=$(w==="wh"?"#whDlg":"#pwDlg"); if(!d||!d.open) return;
  const el=d.querySelector(".am-dmap"); let st=DM[w]; if(!st||st.el!==el){ st&&st.map&&st.map.destroy(); st=DM[w]={el,map:new GMap(el,{lat:53,lon:-2.6,z:7,layer:"topo",onMove:()=>dartPlace(w)})}; }
  const go=()=>{ const P=dartPool(w), on=P.filter(o=>o.ll), many=on.length>300, key=on.map(o=>o.name).join("|"); if(key!==st.key){ st.extra=[]; st.map.lines=[]; st.ll=null; const a=el.parentNode.querySelector(".am-dart"); a.style.opacity=0; }
    st.map.marks=[...(st.extra||[]),{lat:HOME.lat,lon:HOME.lon,icon:"⭐",color:"#f2c14e",r:9,fs:10},...on.map(o=>({lat:o.ll[0],lon:o.ll[1],icon:many?"":o.icon,r:many?3.5:9,fs:10,color:w==="wh"?COL.stn:COL.camp}))];
    if(key!==st.key){ st.key=key; on.length&&st.map.fit([[HOME.lat,HOME.lon],...on.map(o=>o.ll)],28); } else st.map.render();
    const miss=P.length-on.length, c=d.querySelector(w==="wh"?"#whCount":"#pwCount"); if(c&&miss) c.textContent+=` · ${miss} not on the map yet`;
    return P.filter(o=>!o.ll); };
  st.map.lines=st.extra&&st.extra.length?st.map.lines:[];
  if(w==="wh") whLoadGB().catch(()=>{}).then(()=>{ GBI=null; go(); });
  else { const need=go().filter(o=>!(geoKey(o.name,o.pc) in G())); if(need.length) need.reduce((pr,o)=>pr.then(()=>geoFind(o.name,o.pc)),Promise.resolve()).then(()=>go()); } }
function dartPlace(w){ const st=DM[w]; if(!st||!st.ll) return; const d=st.el.parentNode, [x,y]=st.map.toXY(st.ll[0],st.ll[1]); const a=d.querySelector(".am-dart");
  a.style.transform=`translate(${x-14}px,${y-72}px) rotate(-18deg)`; }
function dartThrow(w){ const st=DM[w]; if(!st||st.busy) return; const P=dartPool(w).filter(o=>o.ll);
  if(!P.length) return toast(w==="wh"?"No stations to aim at. Loosen the settings.":"No places on the map yet. Open the Map and pin them.");
  const real=!!S.amReal; let win, hit;
  if(real){ const la=P.map(o=>o.ll[0]), lo=P.map(o=>o.ll[1]), pad=P.length>1?0.08:0.15;
    const a0=Math.min(...la)-pad, a1=Math.max(...la)+pad, b0=Math.min(...lo)-pad, b1=Math.max(...lo)+pad; hit=[a0+R01()*(a1-a0),b0+R01()*(b1-b0)];
    const k=Math.cos(hit[0]*Math.PI/180); win=P.reduce((b,o)=>{ const dd=Math.hypot(o.ll[0]-hit[0],(o.ll[1]-hit[1])*k); return dd<b.d?{o,d:dd}:b; },{o:null,d:1e9}).o; }
  else { win=P[Math.floor(R01()*P.length)]; hit=win.ll; }
  st.busy=true; st.ll=null; const box=st.el.parentNode, dart=box.querySelector(".am-dart"), rip=box.querySelector(".am-ripple");
  const go=box.closest("dialog").querySelector(w==="wh"?"#whGo":"#pwGo"); go.disabled=true; dart.classList.remove("hit"); rip.classList.remove("on");
  const res=box.closest("dialog").querySelector(w==="wh"?"#whRes":"#pwRes"); res.innerHTML="";
  st.extra=[]; st.map.lines=[]; st.map.marks=st.map.marks.filter(m=>!m.ring); st.map.render();
  const W=box.clientWidth, H=box.clientHeight, [tx,ty]=st.map.toXY(hit[0],hit[1]), sx=W*(0.2+R01()*0.6), sy=H+90;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches, dur=reduce?200:950, t0=performance.now();
  const step=now=>{ const q=Math.min(1,(now-t0)/dur), e=q*q*(3-2*q), x=sx+(tx-sx)*e, y=sy+(ty-sy)*e-Math.sin(Math.PI*e)*H*0.45, s=2.4-1.4*e;
    dart.style.transform=`translate(${x-14}px,${y-72}px) rotate(${(1-e)*-40-18}deg) scale(${s})`; dart.style.opacity=1;
    if(q<1) return requestAnimationFrame(step);
    st.ll=hit; dartPlace(w); dart.classList.add("hit"); rip.style.left=tx+"px"; rip.style.top=ty+"px"; rip.classList.add("on");
    try{ navigator.vibrate&&navigator.vibrate([20,30,80]); }catch(err){}
    st.extra=[{lat:win.ll[0],lon:win.ll[1],ring:16,color:"#f2c14e"}]; st.map.lines=real&&win.ll!==hit?[{pts:[hit,win.ll],color:"#f2c14e",w:2}]:[];
    st.map.marks=[...st.extra,...st.map.marks]; st.map.render();
    setTimeout(()=>{ st.busy=false; go.disabled=false; dartLand(w,win,real&&win.ll!==hit); },reduce?100:550); };
  requestAnimationFrame(step); }
function dartLand(w,win,near){ const d=$(w==="wh"?"#whDlg":"#pwDlg"); if(!d||!d.open) return; const note=near?`<div class="small muted am-near">🎯 Landed in a field. Nearest: ${esc(win.name)}</div>`:"";
  if(w==="wh"){ const s=win.s, ww=WH(); WHLAST=s; WHHOLD=true; ww.hist=[{name:s.name,crs:s.crs,at:Date.now()},...ww.hist.filter(h=>h.name!==s.name)].slice(0,10); save();
    $("#whRes").innerHTML=note+whResultHTML(s); whRender(); }
  else { const p=ppGet(ppCur()); if(!p) return; const ws=pwS(p); ws.hist=[win.x.name,...ws.hist.filter(h=>h!==win.x.name)].slice(0,8); save();
    $("#pwRes").innerHTML=note+pwResult(p,win.x); window.pwRender&&window.pwRender(); }
  const go=d.querySelector(w==="wh"?"#whGo":"#pwGo"); go.textContent="🎯 Throw again"; d.querySelector(".am-db").scrollIntoView({block:"nearest"}); }
/* the Spin button throws the dart when dart mode is on */
document.addEventListener("click",e=>{ const g=e.target.closest("#whGo,#pwGo"); if(!g) return; const w=g.id==="whGo"?"wh":"pw"; if(!isDart(w)) return;
  e.preventDefault(); e.stopImmediatePropagation(); dartThrow(w); },true);
document.addEventListener("click",e=>{ const m=e.target.closest("[data-am-mode]"); if(!m) return; const d=m.closest("dialog"), w=d.id==="whDlg"?"wh":"pw";
  if(DM[w]?.busy) return; if(w==="wh") S.whMode=m.dataset.amMode; else S.pwMode=m.dataset.amMode; save(); dartMode(w); });
document.addEventListener("change",e=>{ if(e.target.matches("[data-am-real]")){ S.amReal=e.target.checked; save(); document.querySelectorAll("[data-am-real]").forEach(c=>c.checked=S.amReal); } });
document.addEventListener("pointerdown",e=>{ const b=e.target.closest(".am-db"); if(b&&!e.target.closest(".gm-ui")) b.querySelector(".am-dart").classList.add("drag"); });
document.addEventListener("pointerup",()=>document.querySelectorAll(".am-dart.drag").forEach(a=>{ a.classList.remove("drag"); }));

/* hooks into the existing wheels */
const _ow=window.openWheel; window.openWheel=function(){ const r=_ow.apply(this,arguments); if(DM.wh) DM.wh.key=null; dartUI("wh"); return r; };
const _wr=window.whRender; window.whRender=function(){ const r=_wr.apply(this,arguments); const go=$("#whGo"); if(isDart("wh")&&go&&!DM.wh?.busy) go.textContent=/again/i.test(go.textContent)?"🎯 Throw again":"🎯 Throw the dart"; dartRefresh("wh"); return r; };
window.amHookPW=()=>{ if(DM.pw) DM.pw.key=null; dartUI("pw"); };
window.amPWRefresh=()=>{ const go=$("#pwGo"); if(isDart("pw")&&go&&!DM.pw?.busy) go.textContent=/again/i.test(go.textContent)?"🎯 Throw again":"🎯 Throw the dart"; setTimeout(()=>dartRefresh("pw")); };

/* Trip-tab card */
const _card=window.mmCardHTML;
window.mmCardHTML=function(){ return (_card?_card():"")+`<div class="card mmcard"><div data-open-amap role="button" class="mmcard-h"><div><h2 style="margin:0 0 2px">🗺️ Map of all my places</h2><span class="small muted">Stations, campsites, meet-ups and walks pinned · GPX for HiiKER</span></div><span class="mm-go">›</span></div></div>`; };

Object.assign(window,{geoCached,amOpen,gpxOut,geoFind,geoKey,allPins,pinLL,dartThrow,dartPool,hkCopy,amGPX});

const st=document.createElement("style"); st.textContent=`
#amDlg{width:100%;max-width:640px;height:100%;max-height:100%;margin:0 auto;padding:0;border:0;background:var(--bg);color:var(--text)}#amDlg::backdrop{background:#000a}
.am{display:flex;flex-direction:column;gap:8px;padding:0 12px 16px;min-height:100%;box-sizing:border-box}
.am-lays{display:flex;flex-wrap:wrap;gap:6px}.am-lays .mmchip{cursor:pointer;opacity:.55;border:1px solid transparent}.am-lays .mmchip.on{opacity:1;border-color:#9fd36b}
.am-mapw{position:relative}.am-map{height:min(58vh,460px);border-radius:12px;overflow:hidden;position:relative}
.am-fix{position:absolute;left:8px;right:8px;top:8px;background:#f2c14e;color:#1b1b1b;padding:8px 10px;border-radius:10px;font-weight:600;display:flex;justify-content:space-between;align-items:center;gap:8px;z-index:5}.am-fix[hidden]{display:none}
.am-card{background:var(--card,#16221a);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:6px}.am-card b{overflow-wrap:anywhere}
.am-btns{flex-wrap:wrap;gap:6px}.am-btns>*{flex:1 1 auto}
.am-bot>*{flex:1}.am-mrow{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #ffffff14}.am-mrow>span{display:flex;flex-direction:column;min-width:0}
.am-mode{display:flex;gap:6px;justify-content:center;margin:8px 0 0}.am-mode button{flex:1;max-width:200px;opacity:.6}.am-mode button.on{opacity:1;outline:2px solid #9fd36b}
.am-db{position:relative;width:100%;height:min(62vw,360px);margin:10px 0 4px;border-radius:12px;overflow:hidden;touch-action:none}.am-db[hidden],.am-real[hidden]{display:none}.am-dmap{position:absolute;inset:0}
.am-dart{position:absolute;left:0;top:0;width:28px;height:72px;pointer-events:none;opacity:0;transform-origin:14px 72px;z-index:4;filter:drop-shadow(2px 4px 3px #000a)}
.am-dart.hit svg{animation:amWob .55s ease-out}.am-dart.drag{opacity:0!important}
@keyframes amWob{0%{transform:rotate(0)}20%{transform:rotate(9deg)}40%{transform:rotate(-7deg)}60%{transform:rotate(4deg)}80%{transform:rotate(-2deg)}100%{transform:rotate(0)}}
.am-dart svg{transform-origin:14px 72px}
.am-ripple{position:absolute;width:0;height:0;pointer-events:none;z-index:3}.am-ripple.on::after{content:"";position:absolute;left:-30px;top:-30px;width:60px;height:60px;border-radius:50%;border:3px solid #f2c14e;animation:amRip .7s ease-out forwards}
@keyframes amRip{from{transform:scale(.2);opacity:1}to{transform:scale(1.4);opacity:0}}
.am-real{display:flex;gap:8px;align-items:center;justify-content:center;font-size:.9em;margin:2px 0 6px}.am-near{text-align:center;margin:4px 0}
.wh-open.am-open{margin:4px 0 6px}`;
document.head.appendChild(st);
})();

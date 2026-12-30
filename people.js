/* ================= Meet-ups: places to go with each person =================
   Loaded after index.html's main script and uses its globals (S, save, $, esc, toast,
   render, mmTrainline, MM_STN, whLoadGB, whNR, mmTrainDate, mmCopyOld, mmCanShareFile).
   Data lives in S.people; PP_DEFAULT seeds it the first time. */
(function(){
const PP_DEFAULT=[
 {id:"will",name:"Orange Peel",real:"Will",travel:"lift",emoji:"🍊",
  howto:"Train from Nantwich to Shrewsbury (direct, ~30–40 mins) or Wellington (cheap rail-and-lift hub near his base in Telford), then a lift in Will's car: trailhead drops, ridge walks and rural campsites without relying on local buses.",
  hubs:[{name:"Shrewsbury",crs:"SHR"},{name:"Wellington",crs:"WLN"}],
  places:[
   {kind:"hike",name:"Caer Caradoc (459 m)",hub:"Shrewsbury / Wellington",time:"~25–30 mins",note:"Punchy, steep peak with dramatic Iron Age ramparts; great step up from The Wrekin."},
   {kind:"hike",name:"The Stiperstones (536 m)",hub:"Shrewsbury",time:"~30–35 mins",note:"Jagged quartzite ridge (Devil's Chair, Manstone Rock) with a proper mini-mountain spine feel."},
   {kind:"hike",name:"The Long Mynd / Pole Bank (516 m)",hub:"Shrewsbury",time:"~25–30 mins",note:"Massive moorland plateau with deep batches (Ashes Hollow, Lightspout Dale) for varied loops."},
   {kind:"hike",name:"Wenlock Edge",hub:"Wellington",time:"~20–25 mins",note:"Long wooded limestone escarpment between Much Wenlock and Craven Arms; great in bad wind or for woodland fungi."},
   {kind:"hike",name:"Ironbridge Gorge & Severn Woods",hub:"Wellington",time:"~10–15 mins",note:"Right on Will's doorstep; steep wooded valley trails, old railway tracks, and easy pub/café stops."},
   {kind:"hike",name:"Brown Clee Hill (540 m)",hub:"Wellington / Shrewsbury",time:"~35–45 mins",note:"Shropshire's highest summit (Abdon Burf) with quiet, wide Marches horizons."},
   {kind:"hike",name:"Llanymynech Rocks & Limeworks",hub:"Shrewsbury",time:"~25–30 mins",note:"Limestone quarry cliffs, Offa's Dyke Path, Montgomery Canal, and the huge Hoffmann Lime Kiln."},
   {kind:"hike",name:"Castell Dinas Brân & Eglwyseg Crags",hub:"Shrewsbury",time:"~35–45 mins",note:"Hilltop castle ruins overlooking Llangollen and towering limestone escarpments."},
   {kind:"hike",name:"Cadair Berwyn (~830 m)",hub:"Shrewsbury",time:"~55–65 mins",note:"Proper Welsh border mountain day (over 270 m higher than Shining Tor) when you have a full day and clear weather."},
   {kind:"camp",name:"Irongorge Camping (Coalbrookdale, TF8 7NF)",hub:"Wellington",price:"£20–£24",note:"Within a mile of Ironbridge (~15 mins from Wellington); allows campfires in upcycled washing machine drums."},
   {kind:"camp",name:"Womerton Farm Campground (All Stretton, SY6 6RN)",hub:"Shrewsbury",price:"£15–£18",note:"Nearly-wild site on the slopes of the Long Mynd (~30 mins from Shrewsbury); ideal base for Caradoc/Long Mynd."},
   {kind:"camp",name:"Monkhopton Meadow Camping (Bridgnorth, WV16 6SF)",hub:"Wellington",price:"£15–£18",note:"Leave-no-trace farm meadow with Corve Dale views (~25 mins from Ironbridge/Telford)."},
   {kind:"camp",name:"Small Batch Campsite (Little Stretton)",hub:"Shrewsbury",price:"£12–£15",note:"Budget valley-floor base right at the foot of the Long Mynd ravines."},
   {kind:"camp",name:"Green Dragon Inn (Buttington, Welshpool, SY21 8HL)",hub:"Shrewsbury",price:"£12–£15",note:"Cheap riverside pub camping on the River Severn (~25–30 mins west of Shrewsbury)."},
   {kind:"camp",name:"Trinio Camping (Llandrinio, SY22 6SG)",hub:"Shrewsbury",price:"£14–£18",note:"Working farm crossed by the Severn Way with a village pub a short walk away."},
   {kind:"camp",name:"The Rookery (Preston Brockhurst, SY4 5QA)",hub:"Shrewsbury",price:"£15–£17",note:"No-frills flat meadow north of Shrewsbury with a community pub in walking distance."},
   {kind:"camp",name:"Ludlow Racecourse (Bromfield, SY8 2BT)",hub:"Shrewsbury",price:"£18–£22",note:"Easy base for historic Ludlow and southern Shropshire Hills (~40 mins south of Shrewsbury)."},
   {kind:"camp",name:"Long Mynd Wild Camp (Ashes Hollow / Lightspout)",hub:"Shrewsbury",price:"£0",note:"Sheltered ravine pitches off the main plateau if you both want a free, off-grid night."}]},
 {id:"molly",name:"Molly",real:"",travel:"public",emoji:"🚌",
  howto:"Meet in Stockport. Molly can't drive, so everything from there is public transport (train, bus, tram) or walking.",
  hubs:[{name:"Stockport",crs:"SPT"}],places:[]}];
const PT={lift:"🚗 They can drive: lift from the station",public:"🚌 No car: public transport & walking only",walk:"🥾 Walking from the station"};
const PK={hike:["🥾","Day out"],camp:["⛺","Overnight"]};
const PP=()=>{ if(!Array.isArray(S.people)){ S.people=JSON.parse(JSON.stringify(PP_DEFAULT)); save(); } return S.people; };
const pid=()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const ppGet=id=>PP().find(p=>p.id===id);
const pcOf=s=>(String(s).match(/\b([A-Z]{1,2}\d{1,2}[A-Z]?\s?\d[A-Z]{2})\b/)||[])[1]||"";
const plain=s=>String(s).replace(/\s*\(([^)]*)\)/g,(m,x)=>/\d\s*m\b|^~?\d/.test(x)?"":m).trim();
function ppMaps(p,pl){ const pc=pcOf(pl.name), n=plain(pl.name); const area=/\(([^)]*)\)/.exec(n);
  let q=n; if(pc&&!q.includes(pc)) q+=" "+pc; return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q+", UK"); }
const ppSearch=pl=>"https://www.google.com/search?q="+encodeURIComponent(plain(pl.name).replace(/\s*\([^)]*\)/,"")+(pl.kind==="camp"?" campsite":" walk"));
function ppHubURL(h){ const k=Object.keys(MM_STN).find(k=>k===h.name.toLowerCase()); if(k) return mmTrainline({stn:k});
  return h.crs?whNR({crs:h.crs}):"https://www.nationalrail.co.uk/journey-planner/"; }
const ppTN=pl=>{ const m=String(pl.time||"").match(/(\d+)/); return m?+m[1]:1e9; };
const ppPN=pl=>{ const m=String(pl.price||"").match(/£\s*(\d+(?:\.\d+)?)/); return m?+m[1]:pl.kind==="camp"?1e9:0; };

/* ---------- Gemini round trip ---------- */
function ppPrompt(p){ const camps=p.places.filter(x=>x.kind==="camp"), hikes=p.places.filter(x=>x.kind!=="camp");
  const row=a=>"| "+a.map(v=>String(v||"").replace(/\|/g,"/")).join(" | ")+" |";
  return `You're my camping notebook. Below is my list of places to go when I meet ${p.name}${p.real?` (${p.real})`:""}, from my camp kit app. I live in Nantwich (CW5), travel by train, and have a 26-30 Railcard.

How we travel: ${PT[p.travel]||p.travel}. ${p.howto||""}
Where I meet ${p.name}: ${p.hubs.map(h=>h.name).join(", ")||"(not set)"}.

Using everything in this notebook (my previous chats with you, my plans, kit, trips and sources), update and expand the list:
- Keep every place unless my notes say it's wrong or no longer suitable; correct details that are out of date.
- Add more places that suit how we travel${p.travel==="public"?" (reachable by train, bus, tram or on foot from the meeting station; say which bus or line)":p.travel==="lift"?" (within about an hour's drive of the meeting station)":""}.
- Don't invent anything that isn't in the sources or that you're unsure about.

Give me the result as a DOWNLOADABLE .txt FILE called "${p.name.replace(/[^\w -]/g,"")}_places.txt", not as text in the chat. If you really can't create a file, put it all in ONE code block. Use exactly these two markdown tables and headings, so my app can read them:

## Day Out
| Location | Best Hub | ${p.travel==="lift"?"Drive from Hub":"Getting There"} | Vibe & Highlights |
|---|---|---|---|
${hikes.map(x=>row([x.name,x.hub,x.time,x.note])).join("\n")||row(["","","",""])}

## Overnight
| Site / Area | Best Hub | Price / Night | Why It Works |
|---|---|---|---|
${camps.map(x=>row([x.name,x.hub,x.price,x.note])).join("\n")||row(["","","",""])}

After the file (or code block), give me a short list of what you added or changed.`; }
function ppParse(txt){ const out=[]; let kind="hike", cols=null;
  String(txt||"").replace(/\r/g,"").split("\n").forEach(l=>{ const t=l.trim();
    if(/^#{1,6}\s|^\*\*.+\*\*$|^[A-Z][^|]{2,60}$/.test(t)&&!t.startsWith("|")){ if(/camp|overnight|site|stay|sleep/i.test(t)) kind="camp"; else if(/hike|walk|day|view|place|trail/i.test(t)) kind="hike"; cols=null; return; }
    if(!t.startsWith("|")) { if(!t) cols=cols; return; }
    const cells=t.replace(/^\||\|$/g,"").split("|").map(c=>c.trim().replace(/\*\*/g,""));
    if(cells.every(c=>/^:?-{2,}:?$/.test(c)||c==="")) return;
    if(!cols){ const h=cells.map(c=>c.toLowerCase()); const f=re=>h.findIndex(c=>re.test(c));
      cols={name:f(/location|site|place|name|area/),hub:f(/hub|meet|station/),time:f(/drive|time|getting|how|travel|bus|journey/),price:f(/price|cost|£|night/),note:f(/vibe|why|highlight|note|detail|about/)};
      if(cols.name<0) cols.name=0; if(cols.price>=0&&!/camp/.test(kind)&&/site|night/.test(h.join(" "))) kind="camp"; return; }
    const g=k=>cols[k]>=0?cells[cols[k]]||"":""; const name=g("name"); if(!name) return;
    const pl={kind,name:name.slice(0,140),hub:g("hub"),note:g("note").slice(0,300)}; if(kind==="camp") pl.price=g("price")||g("time"); else pl.time=g("time");
    out.push(pl); });
  return out; }
function ppDownload(p){ const txt=ppPrompt(p), fn=`${p.name.replace(/[^\w -]/g,"").replace(/\s+/g,"-").toLowerCase()}-places-${todayISO()}.txt`;
  const url=URL.createObjectURL(new Blob([txt],{type:"text/plain;charset=utf-8"})), a=document.createElement("a"); a.href=url; a.download=fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),4000);
  toast("Saved to Downloads. Upload it to your Gemini camping notebook"); }

/* ---------- views ---------- */
let PCUR=null, PKIND="all", PHUB="all", PSORT="list";
function ppListHTML(){ return `<p class="small muted mm-note">Places to go depending on who you're meeting, and how you'll get about once you're there.</p>
  <div class="mm-list">${PP().map(p=>{ const nh=p.places.filter(x=>x.kind!=="camp").length, nc=p.places.filter(x=>x.kind==="camp").length;
    return `<div class="mm-row pp-p" data-pp-open="${esc(p.id)}" role="button"><div class="pp-av">${esc(p.emoji||"🙂")}</div><div class="mm-a"><b>${esc(p.name)}${p.real?` <span class="small muted">(${esc(p.real)})</span>`:""}</b><span class="small muted">${esc((PT[p.travel]||"").replace(/^\S+\s/,""))}</span>
      <span class="mmchips">${p.hubs.map(h=>`<span class="mmchip">🚉 ${esc(h.name)}</span>`).join("")}<span class="mmchip">🥾 ${nh}</span><span class="mmchip">⛺ ${nc}</span></span></div><span class="mm-go">›</span></div>`; }).join("")}</div>
  <button class="tog" data-pp-a="addp" style="margin-top:10px;width:100%">➕ Add someone</button>`; }
function ppPersonHTML(p){ const hubs=[...new Set(p.places.flatMap(x=>String(x.hub||"").split("/").map(s=>s.trim()).filter(Boolean)))];
  let L=p.places.map((x,i)=>({...x,i})); if(PKIND!=="all") L=L.filter(x=>(x.kind==="camp"?"camp":"hike")===PKIND); if(PHUB!=="all") L=L.filter(x=>String(x.hub||"").includes(PHUB));
  if(PSORT==="near") L.sort((a,b)=>ppTN(a)-ppTN(b)); if(PSORT==="cheap") L.sort((a,b)=>ppPN(a)-ppPN(b));
  const sel=(id,o,v)=>`<select id="${id}">${o.map(([a,b])=>`<option value="${esc(a)}"${a===v?" selected":""}>${esc(b)}</option>`).join("")}</select>`;
  return `<button class="tog" data-pp-a="back">‹ Everyone</button>
  <div class="pp-head"><div class="pp-av big">${esc(p.emoji||"🙂")}</div><div><b>${esc(p.name)}${p.real?` <span class="small muted">(${esc(p.real)})</span>`:""}</b><div class="small">${esc(PT[p.travel]||p.travel)}</div></div><button class="mm-more" data-pp-a="editp" aria-label="Edit">✏️</button></div>
  ${p.howto?`<p class="small muted" style="margin:4px 0 8px">${esc(p.howto)}</p>`:""}
  <div class="pp-hubs">${p.hubs.map(h=>`<a class="btn" href="${esc(ppHubURL(h))}" target="_blank" rel="noopener" data-mm-go="train">🚆 Nantwich → ${esc(h.name)}</a>`).join("")||`<span class="small muted">No meeting station yet. Tap ✏️ to add one.</span>`}</div>
  <div class="mm-tools"><label>Show${sel("ppKind",[["all","Everything"],["hike","🥾 Days out"],["camp","⛺ Overnights"]],PKIND)}</label>${hubs.length>1?`<label>Hub${sel("ppHub",[["all","Any"],...hubs.map(h=>[h,h])],PHUB)}</label>`:""}<label>Sort${sel("ppSort",[["list","As listed"],["near",p.travel==="lift"?"Shortest drive":"Quickest"],["cheap","Cheapest stay"]],PSORT)}</label></div>
  <div class="mm-list">${L.map(x=>{ const k=x.kind==="camp"?"camp":"hike";
    return `<div class="mm-row"><a class="mm-a" href="${esc(ppMaps(p,x))}" target="_blank" rel="noopener" data-mm-go="maps"><b>${PK[k][0]} ${esc(x.name)}</b>
      <span class="mmchips">${x.hub?`<span class="mmchip">🚉 ${esc(x.hub)}</span>`:""}${x.time?`<span class="mmchip t">${p.travel==="lift"?"🚗":"⏱"} ${esc(x.time)}</span>`:""}${x.price?`<span class="mmchip ${/£\s*0\b/.test(x.price)?"ok":"p"}">${/£\s*0\b/.test(x.price)?"Free":esc(x.price)+"/night"}</span>`:""}</span>
      ${x.note?`<span class="small muted mm-det">${esc(x.note)}</span>`:""}</a>
      <div class="mm-btns"><a class="btn" href="${esc(ppMaps(p,x))}" target="_blank" rel="noopener" data-mm-go="maps">📍</a><a class="btn" href="${esc(ppSearch(x))}" target="_blank" rel="noopener" data-mm-go="things">🔎</a><button data-pp-ed="${x.i}" aria-label="More">⋯</button></div></div>`; }).join("")||`<p class="small muted">${p.places.length?"Nothing matches.":`No places for ${esc(p.name)} yet. Tap ⬇️ below and let Gemini fill the list, or add your own.`}</p>`}</div>
  <button class="tog" data-pp-a="addpl" style="margin-top:10px;width:100%">➕ Add a place</button>`; }
function ppRender(){ const ov=$("#ppOv"); if(!ov||ov.hidden) return; const p=PCUR&&ppGet(PCUR);
  $("#ppBody").innerHTML=p?ppPersonHTML(p):ppListHTML(); $("#ppFoot").hidden=!p;
  $("#ppTitle").textContent=p?`${p.emoji||""} With ${p.name}`:"👥 Meet-ups"; }
function openPeople(id){ let ov=$("#ppOv"); if(!ov){ ov=document.createElement("div"); ov.id="ppOv"; document.body.appendChild(ov); }
  PCUR=id||null; PKIND="all"; PHUB="all"; PSORT="list";
  ov.innerHTML=`<div class="sp-top"><b id="ppTitle">👥 Meet-ups</b><button data-pp-a="x" aria-label="Close">✕</button></div><div id="ppBody" class="mm-body" style="padding-top:8px"></div>
  <div class="mm-foot" id="ppFoot"><div class="mm-acts"><button class="pri" data-pp-a="dl">⬇️ For Gemini (.txt)</button><button data-pp-a="imp">📂 Load Gemini's reply</button></div></div>`;
  ov.hidden=false; document.body.classList.add("sp-on"); ppRender(); }
function closePeople(){ const ov=$("#ppOv"); if(ov) ov.hidden=true; document.body.classList.remove("sp-on"); if(typeof render==="function"&&currentView==="home") render(); }
function ppDlg(html,on){ let d=$("#ppDlg"); if(!d){ d=document.createElement("dialog"); d.id="ppDlg"; document.body.appendChild(d); } d.innerHTML=`<div class="mm-sh">${html}</div>`; d.onclick=e=>{ if(e.target===d){ d.close(); return; } on(e,d); }; d.showModal(); return d; }
function ppEditPerson(p){ const isNew=!p; p=p||{id:pid(),name:"",real:"",travel:"public",emoji:"🙂",howto:"",hubs:[],places:[]};
  ppDlg(`<b>${isNew?"Add someone":"Edit "+esc(p.name)}</b>
  <label class="small">Name or nickname<input id="peN" value="${esc(p.name)}"></label>
  <label class="small">Real name (optional)<input id="peR" value="${esc(p.real||"")}"></label>
  <label class="small">Emoji<input id="peE" value="${esc(p.emoji||"")}" maxlength="4"></label>
  <label class="small">Getting about once you meet<select id="peT">${Object.entries(PT).map(([k,v])=>`<option value="${k}"${p.travel===k?" selected":""}>${esc(v)}</option>`).join("")}</select></label>
  <label class="small">Where you meet (stations, comma-separated)<input id="peH" value="${esc(p.hubs.map(h=>h.name).join(", "))}" placeholder="e.g. Shrewsbury, Wellington"></label>
  <label class="small">Notes on travel<textarea id="peW" rows="3">${esc(p.howto||"")}</textarea></label>
  <div class="mm-sh-b"><button class="pri" data-pe="save">Save</button>${isNew?"":`<button data-pe="del">🗑️ Remove</button>`}<button data-pe="x">Cancel</button></div>`,
  async (e,d)=>{ const b=e.target.closest("[data-pe]"); if(!b) return; const k=b.dataset.pe; if(k==="x") return d.close();
    if(k==="del"){ const all=PP(), i=all.indexOf(p), old=JSON.stringify(all); all.splice(i,1); save(); d.close(); PCUR=null; ppRender(); toast(`Removed ${p.name}`,()=>{ S.people=JSON.parse(old); save(); ppRender(); }); return; }
    const name=$("#peN").value.trim(); if(!name){ toast("Give them a name"); return; }
    let gb=[]; try{ gb=await whLoadGB(); }catch(err){}
    const hubs=$("#peH").value.split(",").map(s=>s.trim()).filter(Boolean).map(n=>{ const old=p.hubs.find(h=>h.name.toLowerCase()===n.toLowerCase()); if(old) return old;
      const s=gb.find(x=>x.name.toLowerCase()===n.toLowerCase())||gb.find(x=>x.name.toLowerCase().startsWith(n.toLowerCase())); return {name:n,crs:s?s.crs:""}; });
    Object.assign(p,{name:name.slice(0,40),real:$("#peR").value.trim().slice(0,40),emoji:$("#peE").value.trim()||"🙂",travel:$("#peT").value,hubs,howto:$("#peW").value.trim().slice(0,600)});
    if(isNew) PP().push(p); save(); d.close(); PCUR=p.id; ppRender(); toast(isNew?`Added ${p.name}`:"Saved"); }); }
function ppEditPlace(p,i){ const isNew=i==null, x=isNew?{kind:"hike",name:"",hub:p.hubs[0]?p.hubs[0].name:"",time:"",price:"",note:""}:p.places[i];
  ppDlg(`<b>${isNew?"Add a place":"Edit place"}</b>
  <label class="small">Type<select id="plK"><option value="hike"${x.kind!=="camp"?" selected":""}>🥾 Day out</option><option value="camp"${x.kind==="camp"?" selected":""}>⛺ Overnight</option></select></label>
  <label class="small">Name (add the postcode in brackets for exact Maps)<input id="plN" value="${esc(x.name)}"></label>
  <label class="small">Best hub<input id="plH" value="${esc(x.hub||"")}"></label>
  <label class="small">${p.travel==="lift"?"Drive from hub":"Getting there"}<input id="plT" value="${esc(x.time||"")}" placeholder="~25–30 mins"></label>
  <label class="small">Price per night (overnights)<input id="plP" value="${esc(x.price||"")}" placeholder="£15–£18"></label>
  <label class="small">Notes<textarea id="plO" rows="3">${esc(x.note||"")}</textarea></label>
  <div class="mm-sh-b"><button class="pri" data-pl="save">Save</button>${isNew?"":`<button data-pl="del">🗑️ Delete</button>`}<button data-pl="x">Cancel</button></div>`,
  (e,d)=>{ const b=e.target.closest("[data-pl]"); if(!b) return; const k=b.dataset.pl; if(k==="x") return d.close();
    if(k==="del"){ const old=p.places.splice(i,1)[0]; save(); d.close(); ppRender(); toast("Place deleted",()=>{ p.places.splice(i,0,old); save(); ppRender(); }); return; }
    const nx={kind:$("#plK").value,name:$("#plN").value.trim().slice(0,140),hub:$("#plH").value.trim(),time:$("#plT").value.trim(),price:$("#plP").value.trim(),note:$("#plO").value.trim().slice(0,300)};
    if(!nx.name){ toast("Give it a name"); return; } if(isNew) p.places.push(nx); else p.places[i]=nx; save(); d.close(); ppRender(); toast("Saved"); }); }
function ppImport(p){ ppDlg(`<b>Load Gemini's reply for ${esc(p.name)}</b><p class="small muted">Load the .txt file Gemini made, or paste its reply. The app reads the two tables and ignores everything else.</p>
  <label class="btn mmfile">📂 Choose file<input type="file" id="piF" accept=".txt,.md,text/plain,text/markdown" hidden></label>
  <textarea id="piT" rows="8" placeholder="…or paste here"></textarea><div class="small muted" id="piP"></div>
  <label class="chk"><input type="checkbox" id="piR" checked> Replace ${esc(p.name)}'s list (untick to only add new places)</label>
  <div class="mm-sh-b"><button class="pri" data-pi="save">Save</button><button data-pi="x">Cancel</button></div>`,
  (e,d)=>{ const b=e.target.closest("[data-pi]"); if(!b) return; if(b.dataset.pi==="x") return d.close();
    const L=ppParse($("#piT").value); if(!L.length){ toast("Couldn't find the tables in that"); return; }
    const old=JSON.stringify(p.places);
    if($("#piR").checked) p.places=L; else L.forEach(x=>{ if(!p.places.some(y=>y.name.toLowerCase()===x.name.toLowerCase())) p.places.push(x); });
    save(); d.close(); ppRender(); toast(`${p.name}: ${p.places.length} places`,()=>{ p.places=JSON.parse(old); save(); ppRender(); }); });
  const prev=()=>{ const L=ppParse($("#piT").value); $("#piP").textContent=L.length?`Reads as ${L.filter(x=>x.kind!=="camp").length} days out and ${L.filter(x=>x.kind==="camp").length} overnights.`:""; };
  $("#piT").oninput=prev; $("#piF").onchange=e=>{ const f=e.target.files[0]; if(f) f.text().then(t=>{ $("#piT").value=t; prev(); }); }; }

document.addEventListener("click",e=>{ const op=e.target.closest("[data-open-people]"); if(op){ e.preventDefault(); openPeople(op.dataset.openPeople||null); return; }
  const ov=$("#ppOv"); if(!ov||ov.hidden||!ov.contains(e.target)) return;
  if(e.target.closest("[data-mm-go]")) return; // links open themselves (index.html shows the toast)
  const o=e.target.closest("[data-pp-open]"); if(o){ PCUR=o.dataset.ppOpen; PKIND="all"; PHUB="all"; PSORT="list"; ppRender(); $("#ppBody").scrollTop=0; return; }
  const ed=e.target.closest("[data-pp-ed]"); if(ed){ ppEditPlace(ppGet(PCUR),+ed.dataset.ppEd); return; }
  const a=e.target.closest("[data-pp-a]"); if(!a) return; const k=a.dataset.ppA, p=PCUR&&ppGet(PCUR);
  if(k==="x") closePeople(); else if(k==="back"){ PCUR=null; ppRender(); } else if(k==="addp") ppEditPerson(null);
  else if(k==="editp"&&p) ppEditPerson(p); else if(k==="addpl"&&p) ppEditPlace(p,null);
  else if(k==="dl"&&p) ppDownload(p); else if(k==="imp"&&p) ppImport(p); });
document.addEventListener("change",e=>{ const m={ppKind:v=>PKIND=v,ppHub:v=>PHUB=v,ppSort:v=>PSORT=v}[e.target.id]; if(m){ m(e.target.value); ppRender(); } });
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&$("#ppOv")&&!$("#ppOv").hidden&&!document.querySelector("dialog[open]")) closePeople(); });

/* Trip-tab card, shown under the mind map card */
const _mmCard=window.mmCardHTML;
window.mmCardHTML=function(){ const ppl=PP();
  return (_mmCard?_mmCard():"")+`<div class="card mmcard"><div data-open-people role="button" class="mmcard-h"><div><h2 style="margin:0 0 2px">👥 Meet-ups</h2><span class="small muted">Places to go depending on who you're seeing</span></div><span class="mm-go">›</span></div>
  <div class="mmcard-q">${ppl.map(p=>`<button data-open-people="${esc(p.id)}">${esc(p.emoji||"🙂")} ${esc(p.name)} <small>${p.places.length}</small></button>`).join("")}</div></div>`; };
Object.assign(window,{openPeople,closePeople,ppParse,ppPrompt,PP,PP_DEFAULT});

const st=document.createElement("style"); st.textContent=`
#ppOv{position:fixed;inset:0;z-index:150;background:var(--bg);display:flex;flex-direction:column}#ppOv[hidden]{display:none}#ppFoot[hidden]{display:none}
.pp-p{cursor:pointer}.pp-p .mm-a{flex-direction:column;align-items:flex-start}.pp-av{flex:none;width:44px;height:44px;border-radius:22px;background:#2a3d33;display:grid;place-items:center;font-size:24px}.pp-av.big{width:52px;height:52px;font-size:28px}
.pp-head{display:flex;align-items:center;gap:10px;margin:10px 0 2px}.pp-head>div:nth-child(2){flex:1}.pp-head b{font-size:18px}
.pp-hubs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.pp-hubs .btn{flex:1 1 auto;text-align:center;text-decoration:none}
#ppDlg{width:calc(100% - 20px);max-width:520px;padding:0;border-radius:16px}#ppDlg::backdrop{background:#0008}#ppDlg textarea,#ppDlg input:not([type=checkbox]),#ppDlg select{width:100%;box-sizing:border-box}`;
document.head.appendChild(st);
if(typeof render==="function"&&typeof currentView!=="undefined"&&currentView==="home") render();
})();

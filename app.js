"use strict";
const $ = id => document.getElementById(id);
const paths = {
 path:"M4 18c0-7 15 0 15-8 0-3-4-3-4-1 0 3 5 1 5-4 M4 18h.01",
 screen:"M3 4h18v13H3z M8 21h8 M12 17v4 M6 8h4 M6 11h7",
 drop:"M12 2C9 7 4 12 4 15a8 8 0 0 0 16 0c0-3-5-8-8-13z M8 15c0 2 1 3 3 4",
 dna:"M5 2c0 10 14 10 14 20 M18 2c0 10-13 10-13 20 M6 5h11 M8 8h7 M8 16h7 M6 19h11",
 book:"M3 4c4-1 7 0 9 2 3-2 6-3 9-2v15c-3-1-6 0-9 2-2-2-5-3-9-2z M12 6v15",
 flask:"M9 2h6 M10 2v7L4 19q-1 3 2 3h12q3 0 2-3l-6-10V2 M7 15h10 M9 18h1",
 bulb:"M8 16c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7z M9 19h6 M10 22h4",
 pulse:"M2 12h5l3-8 4 15 3-7h5",
 move:"M14 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0 M3 12l6-5 5 3 5-2 M12 9l-3 6 5 2 2 5 M9 15l-3 6H2",
 leaf:"M3 20c10 2 18-4 18-17C7 4 3 8 3 20z M3 21 16 9",
 chart:"M3 3v18h18 M7 17v-4 M12 17V9 M17 17V5",heart:"M12 21 3 12C-2 4 8 0 12 7c4-7 14-3 9 5z",
 search:"M16 16l6 6 M18 10a8 8 0 1 0-16 0 8 8 0 1 0 16 0",
 sound:"M3 9v6 M7 5v14 M12 2v20 M17 6v12 M21 9v6",
 grid:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
 chip:"M6 6h12v12H6z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4 M10 10h4v4h-4z",
 check:"m4 12 5 5L20 6"
};
function icon(name) {
 const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
 svg.setAttribute("class","icon"); svg.setAttribute("viewBox","0 0 24 24"); svg.setAttribute("aria-hidden","true");
 const path = document.createElementNS(svg.namespaceURI,"path"); path.setAttribute("d",paths[name]); svg.append(path); return svg;
}
function el(tag,css,content) {
 const node=document.createElement(tag); if(css)node.className=css;
 if(content!==undefined)node.textContent=content; return node;
}
function external(label,href) {
 const a=el("a","projectlink",label); a.href=href;a.target="_blank";a.rel="noopener";return a;
}
const topics = [["All work","grid",""],["AI","chip","lav"],["Healthcare","heart","pink"],["IoT","sound","mint"],["User research","search","butter"],["Marketing","chart","pink"],["Product teardowns","book","lav"]];
topics.push(["Fintech","chart","butter"],["Videos","screen","mint"]);
stories.find(s=>s.id==="credmitra").topics.push("Fintech");
const entries = new Map(stories.map(s => [s.id,s]));
const skillsMap={
 Discovery:['cardiac','credmitra','fitsense','elder','bigbasket','momecho','events','discovery','studio','teaching','flexible','yvette'],
 Design:['outputs','modes','onboarding','ask','workflows','cash','materials','haluvance','cardiac','credmitra','aquasense','fitsense','elder','momecho','bigbasket','ather','gdc','studio','teaching','uml','coffee','vitadyn'],
 Analytics:['amplitude','owkin','growth','environ','godavari','risk','gdc','polly','audits','trials','omics','species','thesis'],
 Governance:['whitepaper','trust','haluvance','workflows','cash','materials','studio','risk'],
 Delivery:['workflows','cash','materials','studio','haluvance','gdc','uml','aquasense','cardiac','polly'],
 Strategy:['nodes','positioning','merck','intelligence','haluvance','growth','fitsense','goodmonk','events','momecho','bigbasket','appopener','niviraa','teardowns','discovery','ather','fitme','yvette','flexible']
};
for(const s of stories)s.skillsUsed=Object.keys(skillsMap).filter(k=>skillsMap[k].includes(s.id));
const facetKeys = ["skillsUsed","audiences","type","organization"];
const pageSize = 6;
let selected = "All work", limit = pageSize, returnFocus = null, chapterId = null;
document.querySelectorAll("[data-icon]").forEach(node=>node.append(icon(node.dataset.icon)));
$("email").href="mailto:"+profile.email;
for(const [id,url] of [["resume",profile.resume],["linkedin",profile.linkedin]]) {
 const a=$(id); a.href=url;a.target="_blank";a.rel="noopener";
}
const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
let portraitPaused = false;
function updatePortraitMotion() {
 const animated = $("cover").getAttribute("src") === "media/yashi-sticker.png";
 const control = $("portrait-motion");
 control.hidden = !animated || motionQuery.matches;
 const hair = $("moving-cover");
 hair.hidden = !animated || portraitPaused || motionQuery.matches;
 if (!hair.hidden && !hair.hasAttribute("src")) hair.src = "media/hair-motion.webp";
 const action = portraitPaused ? "Play portrait animation" : "Pause portrait animation";
 control.setAttribute("aria-label", action);
 control.title = action;
 control.textContent = portraitPaused ? "▶" : "Ⅱ";
}
$("portrait-motion").onclick = () => {
 portraitPaused = !portraitPaused;
 updatePortraitMotion();
};
motionQuery.addEventListener("change",updatePortraitMotion);
function showPhoto(url) {
 $("cover").src=url||profile.cover;
 $("cover").alt=url===profile.photo?"Illustrated sticker portrait of Yashideep Thapa":url?"Portrait of Yashideep Thapa":"Scrapbook illustration of a lavender typewriter";
 $("cover").style.objectPosition=url?"center top":"center";
 updatePortraitMotion();
}
let localPhoto="";
try{localPhoto=localStorage.getItem("yashi-portrait")||""}catch{}
showPhoto(localPhoto||profile.photo);
$("upload").onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
  if(!["image/png","image/jpeg","image/webp"].includes(file.type))throw Error("Choose a JPG, PNG, or WebP photo.");
  const bitmap=await createImageBitmap(file),ratio=Math.min(1,900/Math.max(bitmap.width,bitmap.height));
  const canvas=el("canvas");canvas.width=Math.round(bitmap.width*ratio);canvas.height=Math.round(bitmap.height*ratio);
  canvas.getContext("2d").drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
  const url=canvas.toDataURL("image/webp",.88);showPhoto(url);
  try{localStorage.setItem("yashi-portrait",url);$("upload-status").textContent="Portrait saved on this browser."}
  catch{$("upload-status").textContent="Portrait is visible for this visit."}
 }catch(err){$("upload-status").textContent=err.message||"This image could not be opened."}
};
$("remove-photo").onclick=()=>{try{localStorage.removeItem("yashi-portrait")}catch{}showPhoto(profile.photo);$("upload-status").textContent="Cover restored.";};
$("editor-close").onclick=()=>$("editor").close();
if(new URLSearchParams(location.search).has("edit-photo"))$("editor").showModal();
function normalize(text) {
 return text.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
}
const searchIndex = new Map(stories.map(s => [s.id, normalize([s.title,s.organization,s.type,s.status,...s.skillsUsed,...(s.video?.chap?.flat()||[]),...s.audiences,...s.topics,...s.tags,...(s.brief||[]),s.question,s.role,s.result].filter(Boolean).join(" "))]));
const tagNames = [...new Set(stories.flatMap(s => s.tags))].sort();
for (const key of facetKeys) {
 const values = [...new Set(stories.flatMap(s => s[key]))].sort();
 $(key).append(new Option("Any "+({skillsUsed:"skill",audiences:"audience",type:"kind of work",organization:"organization"}[key]),""));
 if(key==="audiences") $(key).append(new Option("Professional & institutional","Professional & institutional"));
 values.forEach(v => $(key).append(new Option(v,v)));
 $(key).onchange = restartResults;
}
function makeCard(s) {
 const card=el("button","card "+s.color), top=el("span","cardtop");
 top.append(el("span","kind",s.organization));
 const badge=el("span","mini");badge.append(icon(s.icon));top.append(badge);
 card.append(top,el("span","cardtitle",s.title),el("span","summary",s.role));
 if(s.result)card.append(el("span","outcome",s.result));
 const labels=el("span","cardlabels");
 labels.append(el("span","cardlabel",s.status||s.type));
 const audience=s.audiences[0];
 if(audience)labels.append(el("span","cardlabel audience",audience));
 labels.append(el("span","cardlabel audience",s.tags[0]));
 card.append(labels,el("span","readstory",s.video?"View project  ·  ▶ Video":s.featured?"Read case study":"Open entry"));
 card.setAttribute("aria-label","Open "+s.title);card.onclick=()=>openStory(s.id,card);
 return card;
}
function drawCards() {
 const refinements=facetKeys.filter(k=>$(k).value);
 const words=normalize($("query").value).split(" ").filter(Boolean);
 const field=$("area")?.value?fields[Number($("area").value)]:null;
 const matches=stories.filter(s=>(!field||field.ids.includes(s.id))&&refinements.every(k=>{
  if(k==="audiences" && $(k).value==="Professional & institutional") return s.audiences.some(a=>a!=="Consumer");
  return [].concat(s[k]).includes($(k).value);
 }) &&
  words.every(w=>searchIndex.get(s.id).includes(w)));
 const visible=matches.filter(s=>selected==="All work"||s.topics.includes(selected));
 if(words.length) {
  const phrase=words.join(" ");
  visible.sort((a,b)=>Number(normalize(b.title).includes(phrase))-Number(normalize(a.title).includes(phrase)));
 }
 const shown=visible.slice(0,limit);
 const context=[...(field?[field.label]:[]),...(selected==="All work"?[]:[selected]),...refinements.map(k=>$(k).value)];
 $("count").textContent="Showing "+shown.length+" of "+visible.length+" "+(visible.length===1?"entry":"entries")+(context.length?" · "+context.join(" · "):"");
 const filterCount=refinements.length+Number(!!field);
 $("refine").textContent=filterCount?"More filters ("+filterCount+")":"More filters";
 $("reset").hidden=!field&&selected==="All work"&&!refinements.length&&!$("query").value;
 for(const b of $("filters").children) {
  const name=b.dataset.topic,active=name===selected&&(name!=="All work"||(!filterCount&&!words.length));
  b.setAttribute("aria-pressed",String(active));b.querySelector(".topiccount").textContent=name==="All work"?stories.length:matches.filter(s=>s.topics.includes(name)).length;
  b.querySelector(".symbol").replaceChildren(icon(active?"check":b.dataset.icon));
 }
 $("cards").replaceChildren(...shown.map(makeCard));
 if(!shown.length) {
  const empty=el("div","empty");empty.append(el("h3","","No matching projects"),el("p","","Try a broader tag or clear the filters."));
  $("cards").append(empty);
 }
 $("more").hidden=limit>=visible.length;
}
function restartResults() {limit=pageSize;drawCards()}
function resetFilters() {
 if($("area"))$("area").value="";
 selected="All work";$("query").value="";$("tag-options").replaceChildren();
 facetKeys.forEach(k=>$(k).value="");
 restartResults();
}
for(const [name,symbol,swatch] of topics) {
 const b=el("button","filter "+swatch);b.dataset.topic=name;b.dataset.icon=symbol;b.setAttribute("aria-label",name);
 b.append(el("span","symbol"),document.createTextNode(name),el("span","topiccount"));
 b.onclick=()=>{if(name==="All work")resetFilters();else{selected=name;restartResults()}};$("filters").append(b);
}
$("refine").onclick=()=>{
 const panel=$("facets");panel.hidden=!panel.hidden;$("refine").setAttribute("aria-expanded",String(!panel.hidden));
};
$("reset").onclick=()=>{resetFilters();$("filters").firstElementChild.focus()};
$("query").oninput=()=>{
 const term=normalize($("query").value);
 const options=term.length<2?[]:tagNames.filter(t=>normalize(t).includes(term)).slice(0,8);
 $("tag-options").replaceChildren(...options.map(t=>new Option(t,t)));
 restartResults();
};
$("more").onclick=()=>{
 const firstNew=limit;limit+=pageSize;drawCards();
 $("cards").children[firstNew]?.focus({preventScroll:true});
};
drawCards();
function buildStops(){
 for(const m of milestones){
  const b=el("button","stop "+m.color),badge=el("span","badge");badge.append(icon(m.icon));
  b.append(badge,el("span","date",m.date),el("span","stoptitle",m.title),el("span","caption",m.caption));
  b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls","chapter");b.dataset.chapter=m.id;
  b.onclick=()=>selectChapter(m,b);$("stops").append(b);
 }
}
function selectChapter(m,b){
 const opening=chapterId!==m.id;chapterId=opening?m.id:null;
 document.querySelectorAll(".stop").forEach(s=>s.setAttribute("aria-expanded",String(s.dataset.chapter===chapterId)));
 const note=$("chapter");note.hidden=!opening;if(!opening)return;
 const links=el("div","chapterlinks");
 for(const id of m.stories){const s=entries.get(id),btn=el("button","storytext",s.title);btn.onclick=()=>openStory(id,btn);links.append(btn)}
 note.replaceChildren(el("h3","",m.title),el("p","",m.note),links);
 if(matchMedia("(max-width:700px)").matches)b.after(note);else $("stops").after(note);
}
buildStops();
matchMedia("(max-width:700px)").addEventListener("change",event=>{
 const current=document.querySelector('.stop[aria-expanded="true"]');
 if(event.matches&&current)current.after($("chapter"));else $("stops").after($("chapter"));
});
for(const button of document.querySelectorAll('[data-skill]'))button.onclick=()=>{
 resetFilters();$("skillsUsed").value=button.dataset.skill;restartResults();location.hash="work";$("work-title").focus({preventScroll:true});
};
const dialog=$("story");
function openStory(id,trigger){
 returnFocus=trigger;
 history.pushState({scrapbookStory:true},"","#story/"+id);syncStory();
}
function syncStory(){
 const id=location.hash.startsWith("#story/")?location.hash.slice(7):"",s=entries.get(({governance:"haluvance",agents:"workflows"})[id]||id);
 if(!s){
  if(dialog.open){dialog.close();if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null}
  return;
 }
 const spread=$("spread");spread.className=s.color;
 spread.replaceChildren(projectSheet(s));
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$("back").focus({preventScroll:true});
}
function dismiss(){
 if(history.state?.scrapbookStory){history.back();return}
 history.replaceState(null,"","#work");syncStory();$("work").scrollIntoView();$("filters").firstElementChild.focus({preventScroll:true});
}
$("back").onclick=dismiss;dialog.oncancel=e=>{e.preventDefault();dismiss()};
dialog.onclick=e=>{if(e.target===dialog){const box=dialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dismiss()}};
dialog.addEventListener("close",()=>{dialog.querySelector("video")?.pause()});
$("story-contact").onclick=e=>{e.preventDefault();history.replaceState(null,"","#contact");syncStory();$("contact").scrollIntoView();$("email").focus({preventScroll:true})};
function updateRoute(){if(location.hash==="#feature")history.replaceState(null,"","#story/cardiac");syncStory()}
addEventListener("hashchange",updateRoute);updateRoute();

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
 const a=el("a","projectlink",label); a.href=href;a.target="_blank";a.rel="noopener";a.title="Opens in a new tab";return a;
}
const topics = [["All work","grid",""],["Academic projects","book","butter"],["Prototypes","screen","mint"],["Presentations","chart","pink"],["Prediction models","chip","lav"],["Research","search","butter"],["Professional","path","pink"],["Ventures","bulb","mint"]];
const skillsMap={
 Discovery:['cardiac','credmitra','fitsense','elder','bigbasket','momecho','events','discovery','studio','teaching','flexible','yvette'],
 Design:['agents','governance','cardiac','credmitra','aquasense','fitsense','elder','momecho','bigbasket','ather','gdc','studio','teaching','uml','coffee','vitadyn'],
 Analytics:['growth','environ','godavari','risk','gdc','polly','audits','trials','omics','species','thesis'],
 Governance:['governance','agents','studio','risk'],
 Delivery:['agents','studio','governance','gdc','uml','aquasense','cardiac','polly'],
 Strategy:['governance','growth','fitsense','goodmonk','events','momecho','bigbasket','appopener','niviraa','teardowns','discovery','ather','fitme','yvette','flexible']
};
const fields={environ:'Climate',godavari:'Climate',credmitra:'Fintech',bigbasket:'Retail',goodmonk:'Entrepreneurship',risk:'Risk assessment',uml:'Software design',showcase:'Engineering',ather:'Supply chains',teaching:'User research',gdc:'Data science',ensembl:'Bioinformatics',thesis:'Bioinformatics',omics:'Bioinformatics'};
for(const s of stories){
 if(s.id==="polly")s.topics=s.topics.filter(t=>t!=="AI");
 if(fields[s.id])s.topics.push(fields[s.id]);
 s.skillsUsed=Object.keys(skillsMap).filter(k=>skillsMap[k].includes(s.id));
 s.subjects=[...new Set(s.topics.filter(t=>['AI','Healthcare','IoT','User research','Marketing','Product teardowns','Product strategy',...Object.values(fields)].includes(t)))];
 if(s.organization==='Independent & ventures')s.subjects.push('Entrepreneurship');
 if(!s.film){
  s.formats=[s.id==='review'?'Publication':s.id==='thesis'?'Thesis':s.type==='Teaching & training'?'Teaching & training':s.organization==='Independent & ventures'?'Venture':'Experience'];
  if(s.organization==='Independent & ventures')s.topics.push('Ventures');
  else if(['Nexoraa AI','Elucidata'].includes(s.organization))s.topics.push('Professional');
  if(s.type.toLowerCase().includes('research')||['flexible','yvette'].includes(s.id))s.topics.push('Research');
 }
}
const spotlightIds=["governance","cardiac","studio","discovery","growth","agents","polly","credmitra","environ"];
stories.sort((a,b)=>(spotlightIds.indexOf(a.id)+1||100)-(spotlightIds.indexOf(b.id)+1||100));
const entries = new Map(stories.map(s => [s.id,s]));
const facetKeys = ["formats","skillsUsed","subjects","audiences","type","organization"];
const pageSize = 9;
let selected = "All work", limit = pageSize, returnFocus = null, chapterId = null;
document.querySelectorAll("[data-icon]").forEach(node=>node.append(icon(node.dataset.icon)));
$("email").href="mailto:"+profile.email;
for(const [id,url] of [["linkedin",profile.linkedin]]) {
 const a=$(id); a.href=url;a.target="_blank";a.rel="noopener";
}
const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
let portraitPaused = false;
try{portraitPaused=localStorage.getItem("portfolio-motion")==="paused"}catch{}
function updatePortraitMotion() {
 const animated = $("cover").getAttribute("src") === "media/yashi-sticker.png";
 const control = $("motion");
 control.hidden = motionQuery.matches;
 document.documentElement.classList.toggle("paused",portraitPaused||motionQuery.matches);
 try{localStorage.setItem("portfolio-motion",portraitPaused?"paused":"active")}catch{}
 const hair = $("moving-cover");
 hair.hidden = !animated || portraitPaused || motionQuery.matches;
 if (!hair.hidden && !hair.hasAttribute("src")) hair.src = "media/hair-motion.webp";
 const action = portraitPaused ? "Resume motion" : "Pause motion";
 control.setAttribute("aria-label", action);
 control.title = action;
 control.textContent = portraitPaused ? "▶" : "Ⅱ";
}
$("motion").onclick = () => {
 portraitPaused = !portraitPaused;
 updatePortraitMotion();
};
motionQuery.addEventListener("change",updatePortraitMotion);
updatePortraitMotion();
function normalize(text) {
 return text.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
}
const searchIndex = new Map(stories.map(s => [s.id, normalize([s.title,s.summary,s.kind,s.subjects.join(" "),s.methods?.join(" "),s.film?.chap.map(c=>c[1]).join(" "),s.sections?.flat().join(" "),s.note,s.film?"IIIT Hyderabad IIITH MTech academic project video":"",s.organization,s.type,s.status,...s.skillsUsed,...s.formats,...s.audiences,...s.topics,...s.tags,s.role,s.result].filter(Boolean).join(" "))]));
function matchWords(story,words){
 if(words.length===1 && words[0]==="ai")return story.subjects.includes("AI");
 if(words.length===1 && ["prototypes","presentations"].includes(words[0]))return story.topics.some(t=>t.toLowerCase()===words[0]);
 if(words.length===2 && words[0]==="ai" && words[1]==="ml")return story.subjects.includes("AI")||story.tags.includes("Machine Learning");
 const content=searchIndex.get(story.id).split(" ");
 return words.every(w=>content.some(token=>w.length<=2?token===w:token.startsWith(w)));
}
const tagNames = [...new Set(stories.flatMap(s => s.tags))].sort();
for (const key of facetKeys) {
 const values = [...new Set(stories.flatMap(s => s[key]))].sort();
 $(key).append(new Option("Any "+({formats:"format",skillsUsed:"skill",subjects:"topic",audiences:"audience",type:"kind of work",organization:"organization"}[key]),""));
 if(key==="audiences") $(key).append(new Option("Professional & institutional","Professional & institutional"));
 values.forEach(v => $(key).append(new Option(v,v)));
 $(key).onchange = restartResults;
}
function makeCard(s) {
 if(s.film){
  const card=el("button","card filmcard "+s.color);
  const head=el("span","cardtop"),badge=el("span","mini");
  badge.append(icon(s.icon));
  head.append(el("span","kind","IIIT Hyderabad · Academic project"),badge);
  const labels=el("span","cardlabels");
  for(const text of [...s.formats,...s.tech.filter(t=>!s.formats.some(x=>x.toLowerCase().includes(t.toLowerCase())))])labels.append(el("span","cardlabel",text));
  const line=el("span","process");
  line.append(el("b","","Process"),document.createTextNode(s.methods.join(" → ")));
  const foot=el("span","filmfoot");
  foot.append(el("span","","View project ↗"),el("span","playtime","Video  "+(s.id==="cardiac"?"1:40":"1:04")));
  card.append(head,el("span","cardtitle",s.title),el("span","summary",s.summary),line,labels,foot);
  card.onclick=()=>openStory(s.id,card);card.dataset.id=s.id;return card;
 }
 const card=el("button","card "+s.color), top=el("span","cardtop");
 top.append(el("span","kind",s.organization));
 const badge=el("span","mini");badge.append(icon(s.icon));top.append(badge);
 card.append(top,el("span","cardtitle",s.title),el("span","summary",s.role));
 if(s.result)card.append(el("span","outcome",s.result));
 const labels=el("span","cardlabels");
 labels.append(el("span","cardlabel",s.status||s.type));
 const audience=s.audiences[0];
 if(audience)labels.append(el("span","cardlabel audience",audience));
 for(const tag of s.tags.slice(0,2))labels.append(el("span","cardlabel",tag));card.append(labels,el("span","readstory",s.id==="review"?"View publication ↗":"View details ↗"));
 card.dataset.id=s.id;card.onclick=()=>openStory(s.id,card);
 return card;
}
function drawCards() {
 const refinements=facetKeys.filter(k=>$(k).value);
 const words=normalize($("query").value).replace(/\bm tech\b/g,"mtech").replace(/\bartificial intelligence\b/g,"ai").replace(/\bml\b/g,"machine learning").replace(/\bui ux\b/g,"ux").split(" ").filter(Boolean);
 const matches=stories.filter(s=>refinements.every(k=>{
  if(k==="audiences" && $(k).value==="Professional & institutional") return s.audiences.some(a=>a!=="Consumer");
  return [].concat(s[k]).includes($(k).value);
 }) &&
  matchWords(s,words));
 const visible=matches.filter(s=>selected==="All work"||s.topics.includes(selected));
 if(selected==="Academic projects")visible.sort((a,b)=>a.film.n-b.film.n);
 if(words.length) {
  const phrase=words.join(" ");
  visible.sort((a,b)=>Number(normalize(b.title).includes(phrase))-Number(normalize(a.title).includes(phrase)));
 }
 const shown=visible.slice(0,limit);$("more").textContent="Show "+Math.min(pageSize,visible.length-shown.length)+" more";
 const context=[...(selected==="All work"?[]:[selected]),...refinements.map(k=>$(k).value)];
 $("count").textContent="Showing "+shown.length+" of "+visible.length+" "+(visible.length===1?"entry":"entries")+(context.length?" · "+context.join(" · "):"");
 $("refine").textContent=refinements.length?"More filters ("+refinements.length+")":"More filters";
 if(!visible.length)$("count").textContent="No results"+(context.length?" · "+context.join(" · "):"");
 $("reset").hidden=selected==="All work"&&!refinements.length&&!$("query").value;
 for(const b of $("filters").children) {
  const name=b.dataset.topic,active=name===selected;
  b.setAttribute("aria-pressed",String(active));b.querySelector(".topiccount").textContent=name==="All work"?matches.length:matches.filter(s=>s.topics.includes(name)).length;
  b.querySelector(".symbol").replaceChildren(icon(active?"check":b.dataset.icon));
 }
 $("cards").replaceChildren(...shown.map(makeCard));
 if(!shown.length) {
  const empty=el("div","empty");empty.append(el("h3","","No matching projects"),el("p","","Try another keyword or use Clear filters above."));
  $("cards").append(empty);
 }
 $("more").hidden=limit>=visible.length;
}
function restartResults() {limit=pageSize;drawCards()}
function resetFilters() {
 selected="All work";$("query").value="";$("tag-options").replaceChildren();
 facetKeys.forEach(k=>$(k).value="");
 restartResults();
}
for(const [name,symbol,swatch] of topics) {
 const b=el("button","filter "+swatch);b.dataset.topic=name;b.dataset.icon=symbol;
 b.append(el("span","symbol"),document.createTextNode(name),el("span","topiccount"));
 b.onclick=()=>{selected=name;restartResults()};$("filters").append(b);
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
 $("cards").children[firstNew]?.focus();
};
drawCards();
for(const button of document.querySelectorAll('[data-skill]'))button.onclick=()=>{
 resetFilters();$("skillsUsed").value=button.dataset.skill;$("refine").setAttribute("aria-expanded","false");$("facets").hidden=true;restartResults();location.hash="work";$("work").focus({preventScroll:true});$("work").scrollIntoView();
};
$("feature-open").onclick=()=>openStory("cardiac",$("feature-open"));
for(const button of document.querySelectorAll('[data-jump]'))button.onclick=()=>playAt($("featured"),+button.dataset.jump);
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
 if(matchMedia("(max-width:900px)").matches)b.after(note);else $("stops").after(note);
}
buildStops();
matchMedia("(max-width:900px)").addEventListener("change",event=>{
 const current=document.querySelector('.stop[aria-expanded="true"]');
 if(event.matches&&current)current.after($("chapter"));else $("stops").after($("chapter"));
});
const dialog=$("story");
const baseTitle=document.title;
let copiedTimer;
function playAt(video,seconds){
 video.currentTime=seconds;
 video.play().catch(()=>{video.focus()});
 video.scrollIntoView({block:'center'});
}
$("copy-story").onclick=async()=>{
 try{
  await navigator.clipboard.writeText(location.href);
  $("copy-story").textContent="Copied!";
  $("copy-status").textContent="Project link copied";
  clearTimeout(copiedTimer);
  copiedTimer=setTimeout(()=>{$("copy-story").textContent="Copy link"},1800);
 }catch{window.prompt("Copy this project link",location.href)}
};

function openStory(id,trigger){
 returnFocus=trigger;
 history.pushState({scrapbookStory:true},"","#story/"+id);syncStory();
}
function syncStory(){
 const id=location.hash.startsWith("#story/")?location.hash.slice(7):"",s=entries.get(id);
 document.title=s?s.title+" | Yashideep Thapa":baseTitle;
 if(!s){
  if(dialog.open){dialog.close();if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null}
  return;
 }
 $("featured").pause();
 $("copy-story").hidden=location.protocol==="file:";
 $("copy-status").textContent="";
 $("copy-story").textContent="Copy link";
 const spread=$("spread");spread.className=s.color;
 const heading=el("h2","",s.title);heading.id="story-title";
 const metadata=el("div","storymeta");
 for(const item of (s.film?["IIIT Hyderabad","Academic project",...s.formats]:[s.organization,s.type,...s.audiences,s.status].filter(Boolean)))
  metadata.append(el("span","cardlabel",item));
 spread.replaceChildren(metadata,heading);
 dialog.classList.toggle("hasfilm",!!s.film);
 if(s.film){
  const v=el("video","storyfilm"),f=s.film;
  v.controls=true;v.playsInline=true;v.preload="none";v.src=f.url;v.poster=f.url.replace(".mp4",".jpg");
  v.setAttribute("aria-label",s.title+" walkthrough with on-screen text and music");
  const detail=el("details","chapters");detail.append(el("summary","","Video chapters and transcript"));
  for(const [t,title,body] of f.chap){
   const cue=el("button","cue"),time=Math.floor(t/60)+":"+String(t%60).padStart(2,"0");
   cue.append(el("b","",time+"   "+title),el("span","",body));
   cue.onclick=()=>{playAt(v,t)};detail.append(cue);
  }
  const links=el("div","resources");
  for(const link of s.links)links.append(external(...link));
  links.append(external("Open video ↗",f.url));
  spread.append(el("p","lead",s.summary),v,detail,links,el("h3","","Process"),el("p","",s.methods.join(" → ")));
 }
 const sections=s.sections||[["My contribution",s.role],...(s.result?[["What came out of it",s.result]]:[]),...(s.note?[["From my notes",s.note]]:[])];
 for(const [label,copy] of sections)spread.append(el("h3","",label),el("p","",copy));
 if(s.image){const image=el("img");image.src=s.image.src;image.alt=s.image.alt;spread.append(image)}
 if(s.video){
  const video=el("video");video.controls=true;video.preload="none";video.src=s.video.src;video.poster=s.video.poster;video.setAttribute("aria-label",s.video.label||s.title+" demo");
  if(s.video.captions){const track=el("track");track.kind="captions";track.srclang="en";track.label="English";track.src=s.video.captions;track.default=true;video.append(track)}
  spread.append(video);
 }
 if(s.link&&!s.film)spread.append(external(...s.link));
 if(s.id==='review')spread.append(external('Find on Google Scholar ↗','https://scholar.google.com/scholar?q='+encodeURIComponent('Thapa Bioactive Metabolites of Cordyceps militaris with Therapeutic Potential against Covid-19')));

 const detailTags=el("ul","details-tags");
 for(const tag of s.tags){
  const li=el("li"),btn=el("button","tagjump",tag);btn.title="Find projects tagged "+tag;
  btn.onclick=()=>{history.replaceState(null,"","#work");syncStory();resetFilters();$("query").value=tag;restartResults();$("facets").hidden=true;$("refine").setAttribute("aria-expanded","false");$("query").focus({preventScroll:true});$("work").scrollIntoView()};
  li.append(btn);detailTags.append(li);
 }
 spread.append(el("h3","","Explore related work"),detailTags);
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$("back").focus({preventScroll:true});
}
function dismiss(){
 if(history.state?.scrapbookStory && returnFocus?.isConnected){history.back();return}
 history.replaceState(null,"","#work");syncStory();$("work").scrollIntoView();$("filters").firstElementChild.focus({preventScroll:true});
}
$("back").onclick=dismiss;dialog.oncancel=e=>{e.preventDefault();dismiss()};
dialog.onclick=e=>{if(e.target===dialog){const box=dialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dismiss()}};
dialog.addEventListener("close",()=>{dialog.querySelector("video")?.pause()});
$("story-contact").onclick=e=>{e.preventDefault();history.replaceState(null,"","#contact");syncStory();$("contact").scrollIntoView();$("email").focus({preventScroll:true})};
addEventListener("hashchange",syncStory);syncStory();

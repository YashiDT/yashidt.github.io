"use strict";
for(const s of stories){
 const film=films.find(f=>f.n===s.film);
 if(film&&!s.video)s.video={src:film.url,poster:film.url.replace(".mp4",".jpg"),chap:film.chap};
 if(s.video)s.topics.push("Videos");
}
function tagsFor(s){
 const tags=el("span","chips");
 const topics=s.tags.slice(0,2).map(tag=>({"Search Engine Optimization (SEO)":"SEO","Answer Engine Optimization (AEO)":"AEO","Internet of Things (IoT)":"IoT"}[tag]||tag));
 for(const name of new Set([s.organization,s.status||s.type,...topics]))tags.append(el("span","",name));
 return tags;
}
function projectSheet(s,thunder=false){
 const page=el("div","project-sheet");
 const heading=el(thunder?"h3":"h2","case-title",s.title);
 if(!thunder)heading.id="story-title";
 page.append(tagsFor(s),heading);
 const actions=el("div","case-actions");
 if(s.video){
  const play=el("button","watch","▶  View project video");play.onclick=()=>openFilm(s,play);
  actions.append(play);
 }
 if(s.id==="cardiac")actions.append(external("Try the live demo","https://rpms-cardiac.vercel.app/dashboard"));
 if(s.link)actions.append(external(...s.link));
 if(actions.children.length)page.append(actions);
 const lines=s.brief?["Situation","Problem","Solution","Impact"].map((k,i)=>[k,s.brief[i]]):
  s.sections||[["The question",s.question],["My contribution",s.role],["Outcome",s.result],["Notes",s.note]];
 for(const [name,copy] of lines){
  if(!copy)continue;
  const section=el("div","fact");
  section.append(el("strong","",name),el("p","",copy));page.append(section);
 }
 if(s.image){const img=el("img");img.src=s.image.src;img.alt=s.image.alt;page.append(img)}
 if(!thunder){
  const more=el("details","details-more"),list=el("ul","details-tags");
  for(const tag of new Set([...s.audiences,...s.tags]))list.append(el("li","",tag));
  more.append(el("summary","","Audience & tags"),list);page.append(more);
 }
 return page;
}
const journeyFilm={id:"meet-yashi",title:"Yashi’s introduction",video:{src:"films/journey.mp4",poster:"films/journey.jpg",label:"Meet Yashi"}};
const journeyButton=document.getElementById("watch-journey");
journeyButton.onclick=e=>{e.preventDefault();openFilm(journeyFilm,journeyButton)};
const player=document.getElementById("filmDialog");
let filmButton;
function openFilm(s,trigger){
 filmButton=trigger;
 history.pushState({...history.state,filmOpen:s.id},"",location.href);
 displayFilm(s);
}
function displayFilm(s){
 const back=el("button","film-back","← Back to "+s.title);
 back.onclick=()=>history.back();
 const v=el("video");v.controls=true;v.playsInline=true;v.preload="metadata";
 v.setAttribute("aria-label",s.video.label||s.title+" project video");
 if(s.video.poster)v.poster=s.video.poster;
 v.src=s.video.src;
 if(s.video.captions){
  const track=el("track");track.kind="captions";track.srclang="en";track.label="English";track.src=s.video.captions;track.default=true;v.append(track);
 }
 player.replaceChildren(back,v);
 if(s.video.chap){
  const details=el("details","film-chapters");details.append(el("summary","","Video chapters"));
  for(const [seconds,title,text] of s.video.chap){
   const b=el("button","","▶ "+Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0")+"  ·  "+title);
   b.onclick=()=>{v.currentTime=seconds;details.open=false;v.focus();v.play().catch(()=>{})};
   details.append(b,el("p","",text));
  }
  player.append(details);
 }
 v.onerror=()=>player.append(el("p","","The video couldn’t load. You can return to the project above."));
 player.showModal();player.scrollTop=0;v.play().catch(()=>{});
}
player.oncancel=e=>{e.preventDefault();history.back()};
player.addEventListener("click",e=>{if(e.target!==player)return;const box=player.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)history.back()});
addEventListener("popstate",e=>{
 if(player.open){
  const video=player.querySelector("video");video.pause();video.onerror=null;video.removeAttribute("src");video.load();
  player.close();player.replaceChildren();
  if(filmButton?.isConnected)filmButton.focus({preventScroll:true});
  if((e.state?.run&&$("thunder").open&&e.state.type==="world")||location.hash.startsWith("#story/"))e.stopImmediatePropagation();
 }else if(e.state?.filmOpen===journeyFilm.id){displayFilm(journeyFilm)}else if(e.state?.filmOpen&&($("thunder").open||$("story").open)){
  e.stopImmediatePropagation();displayFilm(entries.get(e.state.filmOpen));
 }
});

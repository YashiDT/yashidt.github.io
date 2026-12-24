"use strict";
(() => {
 const modal=$("thunder"), reduce=matchMedia("(prefers-reduced-motion: reduce)");
 const media=name=>"thunder/"+name+".webp";
 let muted=false,run="",depth=0,origin,scene,clock=[],frame=0,sceneStart=0,sounds={},stars=[];
 const spot=[[50,13],[80,25],[84,58],[68,85],[32,85],[16,58],[20,25]];
 const inventory=fields.map((f,i)=>[...new Set([...quests[i].items,...f.ids])]);
 const picture=(who,i,alt="")=>{const img=el("img",who);img.alt=alt;img.src=media(who+i);
  img.onerror=()=>{img.replaceWith(el("span","fallback",who==="knight"?"🐱":"✧"))};return img};
 function button(text,cls,fn){const b=el("button",cls,text);b.type="button";b.onclick=fn;return b}
 function play(key){
  if(muted||!modal.open)return;
  if(!sounds[key]){
   sounds[key]=new Audio("thunder/"+key+".wav");
   sounds[key].volume=({overture:.94,bolt:.34,meow:.67,portal:.87})[key];
  }
  const a=sounds[key];a.currentTime=0;a.play().catch(()=>{});
 }
 function silence(){Object.values(sounds).forEach(a=>a.pause())}
 function clearScene(){clock.forEach(clearTimeout);clock=[];cancelAnimationFrame(frame);silence()}
 function later(ms,f){clock.push(setTimeout(f,ms))}
 function exit(){
  clearScene();sounds={};run="";depth=0;
  if(modal.open)modal.close();
  modal.replaceChildren();
  if(origin){$("summon").focus({preventScroll:true});scrollTo({top:origin.y,behavior:"instant"});origin=null}
 }
 function leave(){
  if(!run)return;
  const back=depth;exit();history.go(-back)
 }
 function travel(type,i,replace=false){
  const target={type,i,run,depth:replace?depth:depth+1};
  history[replace?"replaceState":"pushState"](target,"","#thunder");
  render(target);
 }
 function start(){
  run=String(Date.now());origin={y:scrollY};depth=0;muted=false;
  modal.showModal();travel("opening")
 }
 $("summon").onclick=start;
 window.addEventListener("popstate",e=>{
  if(e.state?.run&&e.state.run===run){render(e.state);return}
  if(modal.open)exit();
  if(!run&&location.hash==="#thunder")history.replaceState(null,"","#meet")
 });
 if(location.hash==="#thunder")history.replaceState(null,"","#meet");
 modal.oncancel=e=>{e.preventDefault();if(scene.type==="map")leave();else map()};
 function map(){if(scene.type==="world"){history.back();return}travel("map",null,true)}
 function enter(i){travel("world",i)}
 function showScene(target){
  const {type,i}=target;
  const world=fields[i],chapter=quests[i];
  const shade=world?.color||"#ffdc95";
  modal.style.setProperty("--light",shade);
  modal.style.setProperty("--land","url('"+media("sky"+(world?i:7))+"')");
  modal.dataset.view=type;
  const canvas=el("canvas","sky-effects");canvas.ariaHidden="true";
  const controls=el("div","th-controls");
  const mute=button(muted?"Sound off":"Sound on","sound",()=>{
   muted=!muted;if(muted)silence();else play("portal");
   mute.textContent=muted?"Sound off":"Sound on";mute.setAttribute("aria-pressed",String(!muted))
  });mute.setAttribute("aria-pressed",String(!muted));
  if(type==="opening"){const skip=button("Skip intro →","skip-intro",map);skip.id="skip-scene";controls.append(skip)}
  else if(type==="map")controls.append(button("← Leave Thunder","exit",leave));
  else{
   controls.append(button("✧ Constellation","to-map",map));
   controls.append(button("Leave Thunder","th-back",leave));
  }
  controls.append(mute);
  const place=el("div","stage");
  modal.replaceChildren(canvas,controls,place);modal.scrollTop=0;
  if(type==="opening")intro(place);
  else if(type==="map")constellation(place);
  else if(type==="world")room(place,world,chapter);
  const focus=place.querySelector("h2");
  if(focus){focus.tabIndex=-1;focus.focus({preventScroll:true})}else controls.firstChild.focus({preventScroll:true});
  if(type!=="opening")play("portal");
  sky(canvas);
 }
 function render(target){clearScene();scene=target;depth=target.depth;sceneStart=performance.now();showScene(target)}
 function intro(place){
  const theater=el("div","theater"),subtitle=el("div","subtitle");
  subtitle.setAttribute("aria-live","polite");
  theater.append(picture("knight",0,"The little guardian in silver armor"));
  const cue=el("span","cue"),line=el("p"),voices=el("div","voices");
  fields.forEach((f,i)=>{const img=picture("yashi",i);img.style.setProperty("--delay",i*65+"ms");voices.append(img)});
  subtitle.append(cue,line);place.append(theater,voices,subtitle);
  const say=(action,words)=>{cue.textContent=action;line.textContent=words};
  function reveal(){theater.classList.add("appeared");say("A tiny knight emerges","Meow.");play("meow")}
  function call(){say("Keeper of the seven worlds","“Yashi! Come forth!”")}
  function reply(){
   theater.classList.add("struck");voices.classList.add("visible");
   say("One tap. Seven replies.","“Here!”");play("bolt")
  }
  function joke(){say("The Multiverse of Yashi","“I only tapped it once.”")}
  if(!reduce.matches)play("overture");
  if(reduce.matches){
   theater.classList.add("appeared");say("Thunder rolls · Meow!","“One Yashi, seven worlds. Come forth!”");play("meow");
   const next=button("Summon Yashi","next-beat",()=>{silence();reply();next.textContent="Choose a world →";line.textContent="“Here!” × 7  ·  “I only tapped it once.”";next.onclick=map});
   subtitle.append(next);return;
  }
  say("Thunder rolls · Armor clinks","A shadow falls across the scrapbook…");
  later(1300,()=>play("bolt"));
  later(3200,()=>{sounds.overture?.pause();reveal()});
  later(4750,()=>say("Keeper of the seven worlds","“She designs for doctors, borrowers and builders alike.”"));
  later(7650,call);later(9300,reply);later(10900,joke);later(13100,map);
 }
 function heading(place,kicker,title){
  const head=el("div","th-head");head.append(el("small","",kicker),el("h2","",title));place.append(head)
 }
 function constellation(place){
  heading(place,"✦   THE MULTIVERSE OF YASHI   ✦","Which Yashi will you meet?");
  const sky=el("div","orbits"),guide=el("div","guardian");
  guide.append(picture("knight",0,"Silver knight kitten"),el("p","","“I only tapped it once.”"));
  sky.append(guide);
  fields.forEach((f,i)=>{
   const b=button("","gate",()=>enter(i));
   b.style.cssText="--x:"+spot[i][0]+"%;--y:"+spot[i][1]+"%;--hue:"+f.color+";--delay:"+i*55+"ms";
   b.append(picture("yashi",i),el("b","",f.name),el("span","",f.label));sky.append(b)
  });place.append(sky);
 }
 function room(place,w,q){
  const i=w.index,ids=inventory[i],head=el("div","world-head"),title=el("div");
  title.append(el("small","","✦ THE "+w.name.toUpperCase()),el("h2","",w.label),el("p","",q.intro));
  head.append(picture("yashi",i),title,picture("knight",i+1,w.name+"’s guardian"));
  const frame=el("div","library"),menu=el("div","project-menu"),list=el("div","project-list"),body=el("article","world-sheet");
  const picker=el("select","project-picker");picker.setAttribute("aria-label","Choose a project");
  const counter=el("div","project-counter",ids.length+" projects");
  body.setAttribute("aria-live","polite");body.setAttribute("aria-atomic","true");body.tabIndex=0;
  function select(id){
   picker.value=id;
   for(const row of list.children)row.setAttribute("aria-pressed",String(row.dataset.id===id));
   body.replaceChildren(projectSheet(entries.get(id),true));body.scrollTop=0;
   scene.id=id;history.replaceState(scene,"","#thunder");
  }
  for(const id of ids){
   const s=entries.get(id);
   const b=button("","project-row",()=>select(id));b.dataset.id=id;
   b.append(el("b","",s.title),el("small","",s.organization+(s.video?"  ·  ▶ Video":"")));
   list.append(b);picker.append(new Option(s.title+(s.video?"  ▶":""),id));
  }
  picker.onchange=()=>select(picker.value);
  menu.append(counter,picker,list);frame.append(menu,body);place.append(head,frame);
  select(scene.id||ids[0]);
  const active=list.querySelector("[aria-pressed=true]");if(active&&active.offsetTop>list.clientHeight)list.scrollTop=active.offsetTop-list.offsetTop-8;
 }
 function sky(canvas){
  const ctx=canvas.getContext("2d");
  if(!ctx||reduce.matches)return;
  const W=canvas.width=modal.clientWidth,H=canvas.height=modal.clientHeight;
  stars=Array.from({length:100},()=>[Math.random()*W,Math.random()*H,Math.random()*6,Math.random()*1.4+.3]);
  function bolt(a,b,x,y,n){
   if(!n){ctx.lineTo(x,y);return}
   const mid=(a+x)/2+(Math.random()-.5)*(y-b)*.32,up=(b+y)/2+(Math.random()-.5)*(x-a)*.16;
   bolt(a,b,mid,up,n-1);bolt(mid,up,x,y,n-1)
  }
  let last=-100;
  function draw(now){
   if(!modal.open||reduce.matches)return;
   if(now-last<32){frame=requestAnimationFrame(draw);return}
   last=now;
   const t=(now-sceneStart)/1000;ctx.clearRect(0,0,W,H);
   ctx.fillStyle="#ffe9ba";
   for(const [x,y,d,r] of stars){ctx.globalAlpha=.48+.38*Math.sin(d+now*.0016);ctx.beginPath();ctx.arc(x,(y+H-t*r*3%H)%H,r,0,7);ctx.fill()}
   if(scene.type==="opening"&&((t>.25&&t<.75)||(t>2&&t<2.4)||(t>9.3&&t<9.9))){
    const split=t>6;ctx.save();ctx.globalAlpha=.68;ctx.strokeStyle="#dfdcff";ctx.lineWidth=2;ctx.shadowBlur=14;ctx.shadowColor="#986dff";
    for(const [x,y] of split?spot:[[t<1?26:77,88]]){
     const a=split?W*.48:W*.54,b=split?H*.24:0;
     ctx.beginPath();ctx.moveTo(a,b);bolt(a,b,x*W/100,y*H/100,5);ctx.stroke()
    }ctx.restore()
   }
   frame=requestAnimationFrame(draw)
  }frame=requestAnimationFrame(draw)
 }
 reduce.addEventListener("change",()=>{if(modal.open)render(scene)});
})();

(()=>{
 const garden=document.querySelector("#garden"),bar=document.querySelector("#progress");
 const petals=Array.from({length:6},(_,i)=>'<ellipse cx="32" cy="17" rx="8" ry="13" transform="rotate('+i*60+' 32 32)"/>').join("");
 garden.innerHTML=[[1,27,47],[94,20,73],[89,83,39],[3,78,63],[56,12,24],[48,90,28]].map(([x,y,w],i)=>'<svg viewBox="0 0 64 64" style="left:'+x+'%;top:'+y+'%;width:'+w+'px;animation-delay:-'+i*3+'s" stroke="#ac7686" fill="'+["#f7bcca","#fff8e7","#d9cdf7"][i%3]+'">'+petals+'<circle cx="32" cy="32" r="8" fill="#ffde74"/></svg>').join("");
 document.querySelectorAll("[data-story]").forEach(b=>b.onclick=()=>openStory(b.dataset.story,b));
 let pending=false;
 function update(){
  pending=false;
  bar.style.transform="scaleX("+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+")";
  if(!document.documentElement.classList.contains("paused"))garden.style.setProperty("--shift",(-36*Math.sin(scrollY/450))+"px");
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
 addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule);update();
 new ResizeObserver(schedule).observe(document.body);
 const observer=new IntersectionObserver(items=>items.forEach(item=>{
  if(!item.isIntersecting)return;
  observer.unobserve(item.target);
  if(item.boundingClientRect.top>0&&!document.documentElement.classList.contains("paused"))item.target.classList.add("arriving");
 }),{threshold:.06});
 document.querySelectorAll(".evidence,.page h2,.notebook button,.stops,.spotlight figure,footer").forEach(n=>observer.observe(n));
})();

;(()=>{
 const link=document.getElementById('watch-journey');
 const player=document.getElementById('journey-player');
 const film=player.querySelector('video');
 link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!player.showModal)return;
  event.preventDefault();
  document.getElementById('featured').pause();
  player.showModal();
  film.play().catch(()=>{ /* Native controls remain available. */ });
 });
 player.querySelector('button').onclick=()=>player.close();
 player.addEventListener('click',event=>{
  if(event.target!==player)return;
  const r=player.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)player.close();
 });
 player.addEventListener('close',()=>{
  film.pause();
  link.focus({preventScroll:true});
 });
 window.addEventListener('hashchange',()=>{if(player.open)player.close()});
})();

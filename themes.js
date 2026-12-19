(() => {
 const buttons = document.querySelectorAll("[data-theme-choice]");
 const sky = document.getElementById("cosmos");
 const themeColor = document.querySelector('meta[name="theme-color"]');
 function addStars() {
  if (sky.childElementCount) return;
  const field = document.createDocumentFragment();
  for (let i=0; i<56; i++) {
   const star = document.createElement("i");
   star.style.left = Math.random()*100+"%";
   star.style.top = Math.random()*100+"%";
   star.style.setProperty("--size",(.8+Math.random()*1.55)+"px");
   star.style.setProperty("--period",(2.3+Math.random()*4.7)+"s");
   star.style.setProperty("--delay",(-Math.random()*8)+"s");
   star.style.setProperty("--light",["#deefff","#f4dcb8","#b8ccff"][i%3]);
   field.append(star);
  }
  sky.append(field);
 }
 function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (theme==="space") addStars();
  themeColor.content = theme==="space"?"#080b14":"#fcf8ee";
  buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.themeChoice===theme)));
 }
 buttons.forEach(b=>b.onclick=()=>{
  setTheme(b.dataset.themeChoice);
  try { localStorage.setItem("yashi-theme",b.dataset.themeChoice); } catch {}
 });
 setTheme(document.documentElement.dataset.theme==="space"?"space":"flower");
})();

"use strict";
// The first three IDs are the professional lead and two supporting stories.
const fields=[
 ["Product Management","🧩","Architect","#ffdb8c","I turn interviews into product decisions. At Nexoraa I helped build a workflow editor and designed how people read its results.",["Nexoraa AI","Product discovery","Zero to one"],"studio onboarding nodes outputs modes discovery haluvance ask materials workflows goodmonk credmitra cardiac aquasense teaching appopener niviraa yvette teardowns risk uml ather gdc"],
 ["Life Sciences & Healthcare","🧬","Alchemist","#88edd1","I curated biomedical data at Elucidata and designed a way for care teams to follow patients after discharge.",["GATE Biotechnology · Qualified 2024","B.Tech · Bioinformatics","Biocurator · Elucidata"],"polly cardiac review elder merck owkin trials omics species audits thesis nextgen ensembl epigenetics schrodinger yvette coffee vitadyn fitsense fitme aquasense gdc"],
 ["AI & Tech","🤖","Machine Whisperer","#84dfff","At Nexoraa, I worked with engineers to turn business processes into agent workflows and design controls for the people overseeing them.",["Nexoraa AI","Agent workflows","AI governance"],"haluvance workflows ask studio outputs modes onboarding nodes discovery intelligence whitepaper growth trust cash materials fitsense momecho environ godavari owkin ensembl gdc uml showcase ather"],
 ["Finance & Fintech","💳","Treasurer","#dfbaff","I explored credit access for low-income borrowers at IIIT Hyderabad and worked on automation for cash management at Nexoraa.",["CredMitra","Financial inclusion","Enterprise workflows"],"credmitra cash positioning workflows"],
 ["IoT & Wearables","⌚","Inventor","#ffc193","I explored how connected devices can recognize a change and decide when to alert someone or act, from a hydration wearable to a smart cradle.",["IIIT Hyderabad","Wearables","Embedded systems"],"aquasense momecho cardiac"],
 ["Consumer Products & UX","🎨","Dreamweaver","#ffb5d9","I study moments when people need a little help, like checking exercise form, using a kiosk or finding care while living alone.",["IIIT Hyderabad","User research","Inclusive design"],"fitsense bigbasket elder credmitra teaching aquasense momecho cardiac vitadyn coffee yvette appopener ather"],
 ["Growth & Strategy","🌱","Strategist","#c9bcff","I’ve studied how buyers discover enterprise tools, compared competing products and tested early ideas for a nutrition venture.",["Market research","Product strategy","Entrepreneurship"],"teardowns discovery growth intelligence positioning amplitude trust takedown whitepaper flexible goodmonk merck yvette coffee vitadyn appopener fitme niviraa ask events"]
].map(([label,icon,name,color,bio,badges,ids],index)=>({label,icon,name,color,bio,badges,ids:ids.split(" "),index}));
const board=$("highlights"),picker=$("paths");
const controls=fields.map((field,i)=>{
 const button=el("button","sticker");
 const art=el("span","",field.icon);art.ariaHidden="true";
 button.append(art,field.label);button.setAttribute("aria-pressed","false");
 button.onclick=()=>setField(i);
 $("fields").append(button);return button;
});
function setField(i){
 const f=fields[i];picker.hidden=!!f;board.hidden=!f;
 controls.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
 $("meet").classList.toggle("chosen",!!f);
 if(f){
  const top=el("div","routes"),label=el("span","field-name","✓ "+f.label);
  const change=el("button","change","Change field");
  change.onclick=()=>{setField(-1);controls[i].focus({preventScroll:true})};
  top.append(label,change);
  const bio=el("p","bio",f.bio),stickers=el("div","credentials");
  stickers.append(...f.badges.map(t=>el("span","",t)));
  const picks=el("div","picks");
  f.ids.slice(0,3).forEach((id,n)=>{
   const s=entries.get(id),b=el("button","pick");
   b.append(el("small","",n?s.organization:"✦  Featured case  ·  "+s.organization),el("b","",s.title+" ↗"));
   if(!n)b.append(el("span","",s.role));
   if(s.video)b.append(el("small","","▶ Project video"));
   b.append(el("small","",s.result||s.status||s.type));
   b.onclick=()=>openStory(id,b);picks.append(b);
  });
  const links=el("div","routes");
  for(const [caption,idx] of [["Explore this field ↓",i],["All work ↓",-1]]){
   const link=el("a","",caption);link.href="#work";link.onclick=()=>filterField(idx);links.append(link);
  }
  board.replaceChildren(top,bio,stickers,picks,links);
  filterField(i);change.focus({preventScroll:true});
 }else filterField(-1);
 $("meet").scrollIntoView({block:"start",behavior:"instant"});
}
const fieldFilter=el("select");fieldFilter.id="area";
const areaLabel=el("label","","Field");areaLabel.append(fieldFilter);$("facets").prepend(areaLabel);
fieldFilter.append(new Option("Any field",""));
fields.forEach(f=>fieldFilter.append(new Option(f.label,String(f.index))));
fieldFilter.onchange=restartResults;
function filterField(idx){resetFilters();fieldFilter.value=idx<0?"":String(idx);restartResults()}
document.querySelector(".routes .all").onclick=()=>filterField(-1);

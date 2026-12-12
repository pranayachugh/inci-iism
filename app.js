const PAGES={home:"Home",news:"Newsletter",schedule:"Fixtures & schedule",leaderboard:"Leaderboard",guide:"Campus guide",gallery:"Gallery",docs:"Documents & links",chat:"Live chat",lost:"Lost & found",rules:"Rules",help:"Help & FAQ",contacts:"Contacts"};
const $=s=>document.querySelector(s);
const filter={sport:"All",cat:"All"};
const card=(t,b,s="")=>`<div class="item"><h3>${t}</h3><p>${b}</p><small>${s}</small></div>`;
const list=(a,f,empty="Nothing posted yet.")=>a.length?a.map(f).join(""):`<p>${empty}</p>`;
const table=(head,rows)=>`<div class="scroll"><table><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
const select=(key,opts)=>`<select aria-label="${key}" onchange="filter.${key}=this.value;render()">${opts.map(o=>`<option ${filter[key]===o?"selected":""}>${o}</option>`).join("")}</select>`;
const match=m=>card(`${m.a} vs ${m.b}`,`${m.sport} (${m.cat}), ${m.round}<br><b>${m.score||"Not started"}</b> ${m.status==="live"?"🔴 Live":m.status==="done"?"Final":""}`,`${m.date}, ${m.time}, ${m.venue}`);

function standings(){
  const t=Object.fromEntries(INFO.teams.map(n=>[n,[0,0,0]]));
  MATCHES.medals.forEach(m=>[m.gold,m.silver,m.bronze].forEach((team,i)=>{if(t[team])t[team][i]++}));
  const pts=v=>v.reduce((s,n,i)=>s+n*INFO.points[i],0);
  return Object.entries(t).sort((a,b)=>pts(b[1])-pts(a[1])||b[1][0]-a[1][0]||b[1][1]-a[1][1])
    .map(([n,v])=>[n,...v,pts(v)]);
}

const VIEWS={
  home:()=>`<h1>Inter IISER Sports Meet</h1><p>IISER Mohali, ${INFO.dates}</p>
    <h2>Live now</h2>${list(MATCHES.fixtures.filter(m=>m.status==="live"),match,"No match is live right now.")}
    <h2>Announcements</h2>${list(DAILY.announcements,a=>card(a.title,a.text,a.date))}
    <h2>Participating institutes</h2><p>${INFO.teams.join(", ")}</p>`,
  news:()=>`<h1>Daily newsletter</h1>${list(DAILY.newsletter,n=>card(n.title,n.text+(n.link?`<br><a href="${n.link}">Read the full issue</a>`:""),n.date))}`,
  schedule:()=>`<h1>Fixtures and schedule</h1>${select("sport",["All",...INFO.sports])} ${select("cat",["All","Men","Women"])}
    ${list(MATCHES.fixtures.filter(m=>(filter.sport==="All"||m.sport===filter.sport)&&(filter.cat==="All"||m.cat===filter.cat)),match,"No fixtures for this choice yet.")}`,
  leaderboard:()=>`<h1>Leaderboard</h1>${table(["Institute","Gold","Silver","Bronze","Points"],standings())}
    <h2>Medal results</h2>${list(MATCHES.medals,m=>card(`${m.event} (${m.cat})`,`🥇 ${m.gold} 🥈 ${m.silver} 🥉 ${m.bronze}`))}`,
  guide:()=>`<h1>Campus guide</h1><iframe title="Map of IISER Mohali" src="https://maps.google.com/maps?q=IISER+Mohali&z=15&output=embed"></iframe>
    ${INFO.guide.map(g=>`<h2>${g.heading}</h2>`+g.places.map(p=>card(p[0],p[1],`<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p[2]||p[0]+" Mohali")}">Open in Maps</a>`)).join("")).join("")}`,
  gallery:()=>`<h1>Photo gallery</h1>${MEDIA.albums.map(a=>`<a class="btn" href="${a.url}">${a.title}</a> `).join("")}
    <div class="grid">${list(MEDIA.photos,p=>`<figure><a href="${p.src}"><img loading="lazy" src="${p.src}" alt="${p.caption}"></a><figcaption>${p.caption}</figcaption></figure>`,"Photos will appear here.")}</div>`,
  docs:()=>`<h1>Documents and links</h1>${list(MEDIA.documents,d=>card(d.title,`<a href="${d.url}" target="_blank">Open</a>`))}
    ${MEDIA.embeds.map(e=>`<h2>${e.title}</h2><iframe title="${e.title}" src="${e.url}" allowfullscreen></iframe>`).join("")}`,
  chat:()=>`<h1>Live group chat</h1><p>Be kind. Don’t share phone numbers or personal details.</p>${INFO.chatEmbed?`<iframe title="Group chat" src="${INFO.chatEmbed}"></iframe>`:"<p>Chat opens soon.</p>"}`,
  lost:()=>`<h1>Lost and found</h1>${INFO.lostForm?`<a class="btn" href="${INFO.lostForm}">Report an item</a>`:"<p>To report an item, visit the help desk.</p>"}${list(DAILY.lostFound,x=>card(x.item,x.details,x.status),"No items reported.")}`,
  rules:()=>`<h1>Rules and regulations</h1>${INFO.rules.map(r=>card(r[0],r[1])).join("")}`,
  help:()=>`<h1>Help and FAQ</h1><p>Emergency: call 112, or 108 for an ambulance.</p>${INFO.faq.map(f=>`<details class="item"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")}`,
  contacts:()=>`<h1>Contacts</h1>${INFO.contacts.map(c=>card(c[0],c[1],c[2])).join("")}`
};

let current="";
function render(){
  const id=VIEWS[location.hash.slice(1)]?location.hash.slice(1):"home";
  $("#nav").innerHTML=Object.entries(PAGES).map(([k,v])=>`<a href="#${k}" class="${k===id?"on":""}">${v}</a>`).join("");
  current=id;
  try{$("#page").innerHTML=VIEWS[id]()}
  catch(e){$("#page").innerHTML="<p>This page has a data error. Check the last file edited in the data folder.</p>";console.error(e)}
}
$("#menu").onclick=()=>$("#menu").setAttribute("aria-expanded",$("#nav").classList.toggle("open"));
addEventListener("hashchange",()=>{$("#nav").classList.remove("open");render();scrollTo(0,0)});
render();
// Fetch fresh scores every 60 seconds (chat and map are left alone)
setInterval(()=>["daily","matches","media"].forEach(n=>{
  const s=document.createElement("script");s.src=`data/${n}.js?t=${Date.now()}`;
  s.onload=()=>{s.remove();if(!["chat","guide","help","gallery","docs"].includes(current))render()};
  document.body.append(s);
}),60000);

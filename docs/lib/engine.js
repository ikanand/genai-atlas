/* GenAI Atlas lesson engine. Inlined into every lesson by scripts/build_lessons.py.
   A lesson file (lessons/<id>.js) provides: buildWorld(), STEPS[], N[], LEARN[], LMAP[], MQ[].
   Helpers available to lessons: $, mk, txt, pill, box, panel, S, hid, inn, out, draw, count, ih, iconEl,
   svg, W (world object), resetWorld(), colour constants. */
{
const $=id=>document.getElementById(id);
const NS="http://www.w3.org/2000/svg";
const pas=s=>s.split("-").map(w=>w[0].toUpperCase()+w.slice(1)).join("");
function iconEl(name,size=18){try{const e=lucide.createElement(lucide.icons[pas(name)]);e.setAttribute("width",size);e.setAttribute("height",size);return e}catch(err){const e=document.createElementNS(NS,"svg");e.setAttribute("width",size);e.setAttribute("height",size);return e}}
const ih=(n,s)=>iconEl(n,s).outerHTML;
document.querySelectorAll("[data-i]").forEach(x=>x.replaceWith(iconEl(x.dataset.i,14)));
$("replay").innerHTML=ih("rotate-ccw");$("expand").innerHTML=ih("maximize-2");

/* ---- course tree (META is injected by the build script) ---- */
const HUE=["#7fae6a","#6aa5d6","#e0b052","#9c8ade","#e07f6a","#c98ac6","#6bbfb0","#d98fa8","#b9c25e","#8fa0c9"];
const C=window.ATLAS_COURSE; /* central course data (docs/lib/course.js); falls back to the META baked into this page */
if(C){
  const done=m=>m.topics.filter(t=>t[1]).length;
  $("mods").innerHTML=C.chapters.map((m,i)=>{const cur=m.topics.some(t=>t[1]===META.id);return `<li><div class="mrow" data-toggle="1" style="cursor:pointer"><svg viewBox="0 0 24 24"><path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="${HUE[i%10]}" fill-opacity=".6" stroke="${HUE[i%10]}" stroke-width="1.5"/></svg><span>${String(m.n).padStart(2,"0")}. ${m.name}</span><em>${done(m)}/${m.topics.length}</em></div><ul class="tops"${cur?"":" hidden"}>${m.topics.map(t=>{const c=t[1]===META.id,ic=c?"circle-play":t[1]?"circle-check":"circle";const lab=t[1]&&!c?`<a href="${t[1]}.html" style="color:inherit;text-decoration:none">${t[0]}</a>`:t[0];return `<li class="${c?"cur":t[1]?"done":""}">${ih(ic,13)}${lab}</li>`}).join("")}</ul></li>`}).join("");
  $("mods").addEventListener("click",e=>{const r=e.target.closest("[data-toggle]");if(r){const u=r.nextElementSibling;u.hidden=!u.hidden}});
  const k=C.order.indexOf(META.id);META.nextUrl=k>=0&&k<C.order.length-1?C.order[k+1]+".html":META.nextUrl;
}else{
$("mods").innerHTML=META.chapters.map((m,i)=>`<li><div class="mrow"><svg viewBox="0 0 24 24"><path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="${HUE[i%10]}" fill-opacity=".6" stroke="${HUE[i%10]}" stroke-width="1.5"/></svg><span>${String(i).padStart(2,"0")}. ${m.name}</span><em>${m.done}/${m.total}</em></div>${m.cur?`<ul class="tops">${META.topics.map(t=>`<li class="${t[1]||""}">${ih(t[1]==="done"?"circle-check":t[1]==="cur"?"circle-play":"circle",13)}${t[2]&&t[1]!=="cur"?`<a href="${t[2]}" style="color:inherit;text-decoration:none">${t[0]}</a>`:t[0]}</li>`).join("")}</ul>`:""}</li>`).join("");
}

/* ---- scene primitives ---- */
const svg=$("scene");
const mk=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const defs=mk("defs",{});
defs.innerHTML=`<pattern id="iso" width="40" height="23.09" patternUnits="userSpaceOnUse"><path d="M0 0L40 23.09M40 0L0 23.09" stroke="var(--grid)" stroke-width="1"/></pattern><filter id="sh" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#3c2814" flood-opacity=".15"/></filter>
<marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#5c5248"/></marker>`;
const EDGE="#2b2621",PAPER="#fffaf3",TXT="#1d1b18",MUTE="#6f6961",GOOD="#3f7a22",BAD="#b3261e",BLUE="#dbe7ff",GREENBG="#e6f1dc",AMBER="#fde9d6",DARK="#4b4339";
let W={};
const S=(t,v)=>gsap.set(t,v);
const hid=(...els)=>S(els.flat(),{autoAlpha:0});
function resetWorld(){svg.innerHTML="";svg.appendChild(defs);W={};mk("rect",{x:-100,y:-100,width:800,height:800,fill:"url(#iso)"},svg)}
const txt=(p,x,y,s,o={})=>{const t=mk("text",{x,y,"font-family":"IBM Plex Mono,monospace","font-size":o.fs||15,"font-weight":o.wt||500,fill:o.fill||TXT,"text-anchor":o.a||"start"},p);t.textContent=s;return t};
function pill(p,text,o={}){const fs=o.fs||15,w=(o.w||text.length*fs*.6)+(o.icon?fs+24:22),h=o.h||fs+14;const g=mk("g",{},p);
mk("rect",{x:-w/2,y:-h/2,width:w,height:h,rx:h/2,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.8},g);
let tx=0;if(o.icon){const ic=iconEl(o.icon,fs);ic.setAttribute("x",-w/2+10);ic.setAttribute("y",-fs/2);ic.setAttribute("color",o.ic||TXT);g.appendChild(ic);tx=(fs+6)/2}
const t=mk("text",{x:tx,y:1,"text-anchor":"middle","dominant-baseline":"central","font-family":"IBM Plex Mono,monospace","font-size":fs,"font-weight":o.wt||600,fill:o.tc||TXT},g);t.textContent=text;g.pw=w;return g}
const box=(p,x,y,w,h,o={})=>mk("rect",{x,y,width:w,height:h,rx:o.rx||12,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.8,filter:o.flat?"":"url(#sh)"},p);
/* titled card: header band with icon and title */
function panel(p,x,y,w,h,title,icon,o={}){const g=mk("g",{},p);box(g,x,y,w,h,o);const hf=o.head||BLUE;mk("rect",{x,y,width:w,height:38,rx:12,fill:hf,stroke:EDGE,"stroke-width":1.8},g);mk("rect",{x:x+1,y:y+24,width:w-2,height:14,fill:hf},g);mk("line",{x1:x,y1:y+38,x2:x+w,y2:y+38,stroke:EDGE,"stroke-width":1.8},g);
let tx=x+14;if(icon){const e=iconEl(icon,18);e.setAttribute("x",x+12);e.setAttribute("y",y+10);e.setAttribute("color",TXT);g.appendChild(e);tx=x+38}
txt(g,tx,y+25,title,{fs:15,wt:700});return g}
const arrow=(p,x1,y1,x2,y2,o={})=>mk("line",{x1,y1,x2,y2,stroke:o.stroke||"#5c5248","stroke-width":o.sw||2.2,"marker-end":"url(#ar)",...(o.dash?{"stroke-dasharray":"6 5"}:{})},p);
const dot=(p,r=8,fill="#e0b052")=>mk("circle",{r,fill,stroke:"#fff","stroke-width":3},p);

/* ---- animation helpers ---- */
const count=(tl,el,from,to,at,d=.7,fmt=v=>v.toFixed(2))=>{const o={v:from};tl.to(o,{v:to,duration:d,ease:"power2.out",onUpdate:()=>el.textContent=fmt(o.v)},at)};
const draw=(tl,path,at,d=.8)=>{const L=path.getTotalLength();tl.set(path,{autoAlpha:1,attr:{"stroke-dasharray":`${L} ${L}`,"stroke-dashoffset":L}},at);tl.to(path,{attr:{"stroke-dashoffset":0},duration:d,ease:"power2.inOut"},at)};
const inn=(tl,el,at,o={})=>tl.fromTo(el,{autoAlpha:0,y:(o.y0??0)+(o.dy??12),x:o.x},{autoAlpha:1,y:o.y0??0,x:o.x,duration:o.d||.5,ease:o.ease||"power2.out"},at);
const out=(tl,els,at,d=.4)=>tl.to(els,{autoAlpha:0,duration:d},at);
/* a packet that travels from (x1,y1) to (x2,y2) */
const travel=(tl,g,x1,y1,x2,y2,at,d=.9)=>{tl.set(g,{x:x1,y:y1,autoAlpha:1},at);tl.to(g,{x:x2,y:y2,duration:d,ease:"power2.inOut"},at);tl.to(g,{autoAlpha:0,duration:.2},at+d)};

/*LESSON*/

/* ---- player ---- */
window.__atlas={tl:()=>tl,n:()=>n,go:i=>go(i)};
let n=0,tl=null,playing=true;const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.style.setProperty("--n",N.length);
function setPlay(p){playing=p;$("play").innerHTML=ih(p?"pause":"play");$("play").setAttribute("aria-label",p?"Pause":"Play")}
function build(i){buildWorld();for(let k=0;k<i;k++){const t=gsap.timeline({paused:true});STEPS[k](t);t.progress(1);t.kill()}tl=gsap.timeline({paused:true,onUpdate:()=>{$("prog").style.width=(tl.progress()*100)+"%"},onComplete:()=>{setPlay(false);$("next").classList.add("pulse")}});STEPS[i](tl)}
function ui(){const x=N[n];$("sn").textContent=`Step ${n+1} of ${N.length}`;$("tag").textContent=x.tag;$("tag").style.color=n===0?"#b3261e":n===N.length-1?"var(--acc)":"var(--warn)";$("ask").innerHTML=ih("circle-help",15)+`<span>${x.q}</span>`;$("st").textContent=x.h;$("cap").textContent=x.h;
$("sb").innerHTML=x.b+`<div class="key">${ih("lightbulb",17)}<div><small>KEY IDEA</small>${x.k}</div></div>`+(x.f?`<div class="fine">${x.f}</div>`:"");
$("back").disabled=n===0;$("next").innerHTML=n<N.length-1?`<span>Next: ${N[n+1].t}</span>${ih("arrow-right",16)}`:`<span>Next lesson</span>${ih("check",16)}`;
$("dots").innerHTML=N.map((s,j)=>`<button data-i="${j}" class="${j===n?"on":j<n?"done":""}" aria-label="${s.t}"><b>${j+1}</b><span>${s.t}</span></button>`).join("");$("tlc").textContent=`${n+1} / ${N.length}`;
$("stn").innerHTML=`<span class="on">${x.tag}</span><span>${x.h}</span>`;
$("learn").innerHTML=LEARN.map((s,j)=>`<li class="${j<LMAP[n]?"done":""}">${ih(j<LMAP[n]?"circle-check":"circle",15)}${s}</li>`).join("")}
function go(i){if(i<0||i>=N.length)return;n=i;if(tl)tl.kill();build(n);ui();$("next").classList.remove("pulse");if(RM){tl.progress(1);setPlay(false)}else{tl.play(0);setPlay(true)}}
$("back").onclick=()=>go(n-1);$("next").onclick=()=>{if(n<N.length-1)go(n+1);else if(META.nextUrl)location.href=META.nextUrl};$("replay").onclick=()=>go(n);
$("play").onclick=()=>{if(!tl)return;if(tl.progress()>=1){go(n);return}if(playing){tl.pause();setPlay(false)}else{tl.play();setPlay(true)}};
$("dots").addEventListener("click",e=>{const b=e.target.closest("button");if(b)go(+b.dataset.i)});
addEventListener("keydown",e=>{if(e.target.matches("input,textarea"))return;if(e.key==="ArrowRight")go(n+1);else if(e.key==="ArrowLeft")go(n-1);else if(e.key===" "){e.preventDefault();$("play").click()}else if(e.key==="r"||e.key==="R")go(n);else if(e.key==="Escape"&&$("wrap").classList.contains("big"))$("expand").click()});
let tx0=null;$("stage").addEventListener("touchstart",e=>{tx0=e.touches[0].clientX},{passive:true});$("stage").addEventListener("touchend",e=>{if(tx0===null)return;const dx=e.changedTouches[0].clientX-tx0;if(Math.abs(dx)>50)go(n+(dx<0?1:-1));tx0=null});
$("expand").onclick=()=>{const b=$("wrap").classList.toggle("big");$("expand").innerHTML=ih(b?"minimize-2":"maximize-2");document.body.style.overflow=b?"hidden":""};
const root=document.documentElement;const dark=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
const ti=()=>{$("theme").innerHTML=ih(dark()?"sun":"moon")};$("theme").onclick=()=>{root.dataset.theme=dark()?"light":"dark";try{localStorage.setItem("atlas-theme",root.dataset.theme)}catch(e){}ti()};
try{const t=localStorage.getItem("atlas-theme");if(t)root.dataset.theme=t}catch(e){}ti();
$("mcq").innerHTML=MQ.map((q,i)=>`<button data-i="${i}">${q[0]}</button>`).join("");
$("mcq").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const q=MQ[+b.dataset.i];$("mcq").querySelectorAll("button").forEach(x=>x.className="");b.className=q[1]?"ok":"no";$("fb").textContent=q[2]});
if(innerWidth<1220)$("side").open=false;
if(!window.gsap)$("stage").innerHTML='<p style="padding:20px">The animation library could not load.</p>';else go(0);
}

/* helpers (local to this lesson) */
const reg=e=>{(W.all=W.all||[]).push(e);return e};
const G=()=>reg(mk("g",{},svg));
const PL=(x,y,t,o)=>{const g=reg(pill(svg,t,o));S(g,{x,y});return g};
const TX=(x,y,s,o={})=>reg(txt(svg,x,y,s,{a:"middle",fs:13.5,fill:MUTE,...o}));
const PN=(x,y,w,h,t,i,o)=>reg(panel(svg,x,y,w,h,t,i,o));
const show=(tl,g,at,o={})=>inn(tl,g,at,{x:gsap.getProperty(g,"x"),y0:gsap.getProperty(g,"y"),...o});
const clear=(tl,keep=[])=>out(tl,W.all.filter(e=>!keep.flat().includes(e)),0);
const fin=()=>hid(W.all);
const RC=(p,x,y,w,h,fill,o={})=>mk("rect",{x,y,width:w,height:h,rx:o.rx??5,fill,stroke:o.stroke||"none","stroke-width":o.sw||1.8,...(o.a?{"fill-opacity":o.a}:{})},p);
const LN=(p,x1,y1,x2,y2,c="#5c5248",o={})=>mk("line",{x1,y1,x2,y2,stroke:c,"stroke-width":o.sw||2,...(o.dash?{"stroke-dasharray":"5 4"}:{}),...(o.arrow?{"marker-end":"url(#ar)"}:{})},p);
const OKP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},BADP={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD},MDL={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},INP={fill:"#fde68a",stroke:"#b4561c"};
/* Running example: a support bot at launch. 300 requests a minute, each about 3,000 tokens (2,500 in, 500 out). Quota numbers are examples. */
const RPM=300,TPR=3000,NEED=RPM*TPR,QUOTA=500000,fmt=v=>Math.round(v).toLocaleString("en-US");
function buildWorld(){resetWorld();
/* 0 problem */
W.app=PL(120,90,"support bot",{fs:15,icon:"message-square",...INP});W.api=PL(480,90,"model API",{fs:15,icon:"brain",...MDL});
W.e=[0,1,2,3].map(i=>{const g=G();LN(g,170,150+i*58,430,150+i*58,"#5c5248",{arrow:1});const p=pill(g,"429 too many requests",{fs:13,icon:"x",...BADP});S(p,{x:300,y:178+i*58});return g});
W.p0=TX(300,420,"Launch day: the provider starts refusing requests.",{fs:14,fill:TXT,wt:600});W.p1=TX(300,444,"Every provider limits how much you may send. This is a quota.",{fs:13.5});W.p2=TX(300,468,"Error 429 means: you went over the limit, try later.",{fs:13.5});
/* 1 TPM */
W.m=PN(30,50,540,330,"Tokens per minute (TPM)","gauge");
txt(W.m,50,118,"Demand: "+RPM+" requests a minute × "+fmt(TPR)+" tokens",{fs:14,wt:600});
W.mn=txt(W.m,50,150,"= 0 tokens a minute",{fs:20,wt:700,fill:BAD});
txt(W.m,50,200,"Quota",{fs:13,wt:700});RC(W.m,50,210,470,22,"#e8dfd2",{rx:5});W.qb=RC(W.m,50,210,0,22,"#3f7a22",{rx:5});W.qt=txt(W.m,520,252,"0",{fs:13,wt:700,a:"end"});
txt(W.m,50,285,"Demand",{fs:13,wt:700});RC(W.m,50,295,470,22,"#e8dfd2",{rx:5});W.db=RC(W.m,50,295,0,22,"#c2410c",{rx:5});W.dt=txt(W.m,520,337,"0",{fs:13,wt:700,a:"end"});
W.m1=TX(300,420,"The quota is counted in tokens per minute, often with a limit on",{fs:13.5});W.m1b=TX(300,442,"requests per minute too. Hit either one and you get a 429.",{fs:13.5});W.m2=TX(300,474,"Only "+Math.round(QUOTA/NEED*100)+" percent of the demand fits (example quota).",{fs:14,fill:BAD,wt:700});
/* 2 retries */
W.l1=PL(130,60,"our app",{fs:14,icon:"smartphone",...INP});W.l2=PL(470,60,"model API",{fs:14,icon:"brain",...MDL});
W.lf=G();LN(W.lf,130,85,130,380,"#b9ad9b",{dash:1});LN(W.lf,470,85,470,380,"#b9ad9b",{dash:1});
const sq=[["request",120,0,1],["429, retry after 2 s",170,1,0],["wait 2 s",215,2],["request again",250,0,1],["429, retry after 4 s",300,1,0],["wait 4 s, then retry",340,2]];
W.sq=sq.map(r=>{const g=G();if(r[2]==2){RC(g,60,r[1]-18,160,26,"#fde68a",{stroke:"#b4561c",sw:1.5,rx:6});txt(g,140,r[1]+1,r[0],{fs:12.5,wt:700,a:"middle"})}else{LN(g,r[3]?138:462,r[1],r[3]?462:138,r[1],r[3]?"#5c5248":BAD,{arrow:1,sw:2.2});txt(g,300,r[1]-8,r[0],{fs:13,wt:600,a:"middle",fill:r[3]?TXT:BAD})}return g});
W.r1=TX(300,420,"Do not retry at once: wait, and wait longer each time (backoff).",{fs:14,fill:TXT,wt:600});W.r2=TX(300,444,"Many APIs say how long in a Retry-After header. Add a little random delay",{fs:13});W.r3=TX(300,464,"so a thousand clients do not all retry at the same moment.",{fs:13});
/* 3 payg vs provisioned */
W.c1=PN(30,60,255,310,"Pay-as-you-go","coins");W.c2=PN(315,60,255,310,"Provisioned","lock");
W.t1=G();[["you pay per token used",150],["shared pool of capacity",190],["cheap when quiet",230],["can slow or throttle when busy",270]].forEach(r=>txt(W.t1,157,r[1]+30,r[0],{fs:13,wt:r[1]==150?700:500,a:"middle",fill:r[1]>=230?(r[1]==230?GOOD:BAD):TXT}));
W.t2=G();[["you pay a fixed fee per hour",150],["capacity reserved for you",190],["steady speed under load",230],["paid even when idle",270]].forEach(r=>txt(W.t2,442,r[1]+30,r[0],{fs:13,wt:r[1]==150?700:500,a:"middle",fill:r[1]==230?GOOD:(r[1]==270?BAD:TXT)}));
W.c3=TX(300,420,"Start pay-as-you-go. Reserve when load is steady.",{fs:14,fill:TXT,wt:600});W.c4=TX(300,444,"Names and rules differ by provider, so read their capacity pages.",{fs:13});
/* 4 regions */
W.g=PN(30,60,540,300,"Quotas are per region and model deployment","globe");
W.gr=[["Region 1",50],["Region 2",160]].map((r,i)=>{const g=G();txt(g,50,150+i*80,r[0],{fs:14,wt:700});RC(g,150,134+i*80,300,24,"#e8dfd2",{rx:5});RC(g,150,134+i*80,300*QUOTA/(2*QUOTA),24,"#3f7a22",{rx:5});txt(g,462,152+i*80,fmt(QUOTA),{fs:14,wt:700});return g});
W.gs=G();LN(W.gs,50,300,540,300,EDGE,{sw:1.5});txt(W.gs,50,330,"Together",{fs:15,wt:700});W.gsv=txt(W.gs,540,330,fmt(2*QUOTA)+" tokens a minute",{fs:17,wt:700,a:"end",fill:GOOD});
W.g1=TX(300,410,"Each region or deployment has its own quota, so spreading",{fs:13.5});W.g1b=TX(300,432,"traffic raises the total. Extra quota may need a request.",{fs:13.5});W.g2=TX(300,464,"Keep headroom: plan to use about 70 to 80 percent, not 100.",{fs:14,fill:TXT,wt:600});
/* 5 recap */
W.s=[["300 requests a minute × 3,000 tokens","calculator",INP],["= "+fmt(NEED)+" tokens a minute needed","hash",{fill:"#dbe7ff",stroke:EDGE}],["two regions, "+fmt(QUOTA)+" each","globe",{fill:"#dbe7ff",stroke:EDGE}],["retries with backoff for the odd 429","refresh-cw",{fill:"#dbe7ff",stroke:EDGE}],["reserve capacity if the load stays high","lock",{fill:"#dbe7ff",stroke:EDGE}],["no more 429s at launch","check",OKP]].map((r,i)=>PL(300,70+i*70,r[0],{fs:14,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.app,.3);show(tl,W.api,.3);W.e.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},1+i*.7));[W.p0,W.p1,W.p2].forEach((e,i)=>show(tl,e,3.8+i*.9))},
tl=>{clear(tl,[W.m,W.m1,W.m1b,W.m2]);tl.to(W.m,{autoAlpha:1,duration:.5},.3);count(tl,W.mn,0,NEED,.9,1,v=>"= "+fmt(v)+" tokens a minute");tl.to(W.qb,{attr:{width:470*QUOTA/NEED},duration:.8},2.2);count(tl,W.qt,0,QUOTA,2.2,.8,fmt);tl.to(W.db,{attr:{width:470},duration:.8},3.4);count(tl,W.dt,0,NEED,3.4,.8,fmt);show(tl,W.m1,4.4);show(tl,W.m1b,4.8);show(tl,W.m2,5.8)},
tl=>{clear(tl,[W.l1,W.l2,W.lf,W.sq,W.r1,W.r2,W.r3]);show(tl,W.l1,.3);show(tl,W.l2,.3);tl.to(W.lf,{autoAlpha:1,duration:.4},.6);W.sq.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},1+i*.9));[W.r1,W.r2,W.r3].forEach((e,i)=>show(tl,e,6.4+i*.5))},
tl=>{clear(tl,[W.c1,W.c2,W.t1,W.t2,W.c3,W.c4]);tl.to([W.c1,W.c2],{autoAlpha:1,duration:.5},.3);tl.to(W.t1,{autoAlpha:1,duration:.5},.9);tl.to(W.t2,{autoAlpha:1,duration:.5},2.4);show(tl,W.c3,4.2);show(tl,W.c4,5)},
tl=>{clear(tl,[W.g,W.gr,W.gs,W.g1,W.g1b,W.g2]);tl.to(W.g,{autoAlpha:1,duration:.5},.3);W.gr.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.9+i*.6));tl.to(W.gs,{autoAlpha:1,duration:.5},2.4);[W.g1,W.g1b,W.g2].forEach((e,i)=>show(tl,e,3.4+i*.8))},
tl=>{clear(tl);W.s.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does our bot start failing on launch day?",h:"The provider says no",b:`<p>Our support bot gets busy and the model provider starts replying <b>429, too many requests</b>.</p><p>Providers limit how much each customer may send. That limit is a <b>quota</b>.</p>`,k:"A quota is a cap on how much you may send.",f:"The bot and numbers in this lesson are examples."},
{t:"TPM",tag:"STEP 1",q:"How big is the limit, and how big is our need?",h:"Quotas are counted in tokens per minute",b:`<p>The main quota is <b>tokens per minute (TPM)</b>, often with a separate limit on requests per minute. We send 300 requests a minute at about 3,000 tokens each, so we need 900,000 tokens a minute.</p><p>Our example quota is 500,000, so only 56 percent fits.</p>`,k:"Multiply requests by tokens to find the need, then compare with the quota.",f:"Some providers also count the maximum output you allow, not only what is used. Check your provider's rules."},
{t:"Retry",tag:"STEP 2",q:"What should the app do when it gets a 429?",h:"Wait, then try again, waiting longer each time",b:`<p>Retrying at once only adds load. Wait a moment, and double the wait after each failure. This is called <b>backoff</b>.</p><p>Many APIs tell you how long to wait. A small random delay stops all clients retrying together.</p>`,k:"Backoff with a little randomness turns 429s into short waits.",f:"Retries cover short spikes. They cannot fix a quota that is too small."},
{t:"Capacity",tag:"STEP 3",q:"Can we buy a guarantee?",h:"Shared pool or reserved capacity",b:`<p><b>Pay-as-you-go</b> uses a shared pool and charges per token, cheap when quiet but it may slow down when busy.</p><p><b>Provisioned</b> capacity is reserved for you for a fixed hourly fee, with steady speed, even if you leave it idle.</p>`,k:"Reserve capacity only when the load is steady and high.",f:"Providers name and price these differently; check the provider's own pages."},
{t:"Regions",tag:"STEP 4",q:"What if one quota is still too small?",h:"Quotas are per region and deployment",b:`<p>Each region and each model deployment has its own quota. Two regions at 500,000 give 1,000,000 tokens a minute together.</p><p>Keep headroom: aim to use 70 to 80 percent, not all of it.</p>`,k:"Spreading across regions raises the total, if data rules allow it.",f:"The 70 to 80 percent figure is a rule of thumb, not a standard."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does the launch go smoothly?",h:"Plan the quota before the traffic",b:`<p>We worked out 900,000 tokens a minute, spread them over two regions, and added backoff for the odd spike.</p><p>If the load stays high, we reserve capacity.</p>`,k:"Estimate tokens per minute, add headroom, and retry politely."}];
const LEARN=["What a 429 means","How to size tokens per minute","How to retry politely","Shared vs reserved capacity","Why regions add quota"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Estimate tokens per minute and compare with the quota, then retry with backoff for spikes",1,"Right. Plan first, retry for the rest."],["Retry instantly in a loop until it works",0,"No. That adds load and makes the 429s worse."],["Only count requests, not tokens",0,"No. The token quota is often the one you hit first."]];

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
/* Running example: "analyse a 300-page contract" takes about 4 minutes. Times are examples. */
const MSG=(g,lbl,y,right,c)=>{LN(g,right?138:462,y,right?462:138,y,c||"#5c5248",{arrow:1,sw:2.2});txt(g,300,y-8,lbl,{fs:13,wt:600,a:"middle",fill:c||TXT})};
const LIFE=(a,b,l1,l2,i1,i2)=>{W.l1=PL(130,60,l1,{fs:14,icon:i1,...INP});W.l2=PL(470,60,l2,{fs:14,icon:i2,...MDL});W.lf=G();LN(W.lf,130,85,130,380,"#b9ad9b",{dash:1});LN(W.lf,470,85,470,380,"#b9ad9b",{dash:1})};
function buildWorld(){resetWorld();
/* 0 problem */
W.u=PL(130,100,"user waits",{fs:14,icon:"user",...INP});W.s=PL(470,100,"AI service",{fs:14,icon:"brain",...MDL});
W.pl=G();LN(W.pl,130,130,130,330,"#b9ad9b",{dash:1});LN(W.pl,470,130,470,330,"#b9ad9b",{dash:1});LN(W.pl,138,160,462,160,"#5c5248",{arrow:1,sw:2.2});txt(W.pl,300,150,"analyse this 300-page contract",{fs:13,wt:600,a:"middle"});
W.wt=G();RC(W.wt,445,175,50,130,"#fde68a",{stroke:"#b4561c",sw:1.5,rx:6});txt(W.wt,470,245,"4 min",{fs:12.5,wt:700,a:"middle"});
W.to=PL(130,280,"gives up at 60 s",{fs:13.5,icon:"x",...BADP});
W.p0=TX(300,400,"A web request normally times out after about a minute (example).",{fs:13.5,fill:TXT,wt:600});W.p1=TX(300,424,"The work takes 4 minutes. Close the tab and the result is lost.",{fs:13.5});
/* 1 submit and poll */
LIFE(0,0,"client","API","smartphone","server");
W.sq=[["POST new job",120,1],["202 accepted, job-42",158,0],["GET job-42",208,1],["running, 40 percent",244,0],["GET job-42 again",292,1],["done, here is the result",328,0]].map(r=>{const g=G();MSG(g,r[0],r[1],r[2],r[0].startsWith("done")?GOOD:null);return g});
W.q1=TX(300,420,"The server answers at once with a job ID (status code 202, accepted).",{fs:13.5,fill:TXT,wt:600});W.q2=TX(300,444,"The client asks again every few seconds. That is polling.",{fs:13.5});
/* 2 architecture */
W.a1=PL(100,150,"API",{fs:15,icon:"server",fill:"#dbe7ff",stroke:EDGE});W.a2=PL(300,150,"queue",{fs:15,icon:"list-ordered",fill:"#fde68a",stroke:"#b4561c"});W.a3=PL(500,150,"workers",{fs:15,icon:"cpu",...MDL});
W.a4=PL(300,300,"job status",{fs:15,icon:"table-2",...OKP});W.a5=PL(500,300,"stored results",{fs:15,icon:"database",...OKP});
W.aw=G();[[100,178,300,178,0],[150,150,250,150],[350,150,450,150],[470,178,330,278],[500,178,500,272],[270,285,120,180]].forEach((l,i)=>{if(i==0)return;LN(W.aw,l[0],l[1],l[2],l[3],"#5c5248",{arrow:1})});
W.a6=TX(300,380,"The API writes the job to a queue, then replies. Workers pull jobs",{fs:13.5,fill:TXT,wt:600});W.a6b=TX(300,402,"one at a time, save the result and update the job status.",{fs:13.5,fill:TXT,wt:600});W.a7=TX(300,434,"A queue absorbs spikes, and you add workers to work through it faster.",{fs:13});
/* 3 webhooks */
LIFE(0,0,"our app","AI service","smartphone","brain");
W.wh=[["submit job + callback URL",120,1],["202 accepted, job-42",158,0]].map(r=>{const g=G();MSG(g,r[0],r[1],r[2]);return g});
W.wi=G();RC(W.wi,50,185,160,40,"#fde68a",{stroke:"#b4561c",sw:1.5,rx:6});txt(W.wi,130,210,"app is free",{fs:12.5,wt:700,a:"middle"});
W.wd=G();MSG(W.wd,"job done: POST to callback URL",270,0,GOOD);W.we=G();MSG(W.we,"200 OK",310,1);
W.w1=TX(300,420,"A webhook is an address you give the service to call.",{fs:13.5,fill:TXT,wt:600});W.w2=TX(300,444,"Check the signature on the call, and keep polling as a fallback.",{fs:13.5});
/* 4 progress and cancel */
W.pg=PN(30,60,540,260,"Job job-42: 6 chunks of the contract","list-checks");
W.ck=[0,1,2,3,4,5].map(i=>{const g=G();const r=RC(g,52+i*84,130,70,50,"#e8dfd2",{stroke:EDGE,sw:1.8,rx:8});txt(g,87+i*84,160,"part "+(i+1),{fs:13,wt:700,a:"middle"});return{g,r}});
W.pb=G();RC(W.pb,52,215,490,20,"#e8dfd2",{rx:5});W.pbf=RC(W.pb,52,215,0,20,"#3f7a22",{rx:5});W.pbt=txt(W.pb,52,262,"0 of 6 done",{fs:14,wt:700});
W.cx=PL(480,282,"Cancel",{fs:14,icon:"x",...BADP});
W.g1=TX(300,380,"The worker reports progress after each chunk, so the screen can show it.",{fs:13.5,fill:TXT,wt:600});W.g2=TX(300,404,"Cancel sets a flag. The worker checks it between chunks and stops.",{fs:13.5});W.g3=TX(300,428,"Work already done is kept; the rest is skipped.",{fs:13});
/* 5 failures */
const ST=[["queued",90,190,INP],["running",260,190,{fill:"#dbe7ff",stroke:EDGE}],["done",470,190,OKP],["failed",260,330,BADP],["dead letters",470,330,BADP]];
W.st=ST.map(r=>PL(r[1],r[2],r[0],{fs:15,...r[3]}));
W.sa=G();[[135,190,212,190],[310,190,425,190],[250,215,250,302],[272,302,272,217],[310,330,402,330]].forEach(l=>LN(W.sa,...l,"#5c5248",{arrow:1}));
W.sl=G();txt(W.sl,230,262,"error",{fs:12.5,fill:BAD,a:"end",wt:600});txt(W.sl,290,262,"retry",{fs:12.5,fill:MUTE,a:"start",wt:600});txt(W.sl,357,320,"3 fails",{fs:12.5,fill:MUTE,a:"middle"});
W.f1=TX(300,400,"Retry a failed job a few times, waiting longer each time.",{fs:13.5,fill:TXT,wt:600});W.f2=TX(300,424,"Give every job one ID, so a retry never does the work twice.",{fs:13.5});W.f3=TX(300,448,"Jobs that keep failing go to a dead-letter queue for review.",{fs:13});
/* 6 recap */
W.r=[["submit: job ID back at once","send",INP],["queue and workers do the 4 minutes","cpu",{fill:"#dbe7ff",stroke:EDGE}],["progress shown, cancel possible","list-checks",{fill:"#dbe7ff",stroke:EDGE}],["webhook or poll when done","bell",{fill:"#dbe7ff",stroke:EDGE}],["retries, then a dead-letter queue","refresh-cw",{fill:"#dbe7ff",stroke:EDGE}],["contract analysed, nothing lost","check",OKP]].map((r,i)=>PL(300,70+i*70,r[0],{fs:14,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.u,.3);show(tl,W.s,.3);tl.to(W.pl,{autoAlpha:1,duration:.5},.8);tl.to(W.wt,{autoAlpha:1,duration:.5},1.6);show(tl,W.to,3.2);[W.p0,W.p1].forEach((e,i)=>show(tl,e,4+i*.9))},
tl=>{clear(tl,[W.l1,W.l2,W.lf,W.sq,W.q1,W.q2]);show(tl,W.l1,.3);show(tl,W.l2,.3);tl.to(W.lf,{autoAlpha:1,duration:.4},.6);W.sq.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},1+i*.9));show(tl,W.q1,2.2);show(tl,W.q2,4.6)},
tl=>{clear(tl,[W.a1,W.a2,W.a3,W.a4,W.a5,W.aw,W.a6,W.a6b,W.a7]);[W.a1,W.a2,W.a3,W.a4,W.a5].forEach((e,i)=>show(tl,e,.3+i*.5));tl.to(W.aw,{autoAlpha:1,duration:.5},3);[W.a6,W.a6b,W.a7].forEach((e,i)=>show(tl,e,3.4+i*.8))},
tl=>{clear(tl,[W.l1,W.l2,W.lf,W.wh,W.wi,W.wd,W.we,W.w1,W.w2]);show(tl,W.l1,.3);show(tl,W.l2,.3);tl.to(W.lf,{autoAlpha:1,duration:.4},.6);W.wh.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},1+i*.8));tl.to(W.wi,{autoAlpha:1,duration:.4},2.8);tl.to(W.wd,{autoAlpha:1,duration:.4},3.8);tl.to(W.we,{autoAlpha:1,duration:.4},4.6);show(tl,W.w1,3.2);show(tl,W.w2,5.4)},
tl=>{clear(tl,[W.pg,W.ck.map(c=>c.g),W.pb,W.cx,W.g1,W.g2,W.g3]);tl.to(W.pg,{autoAlpha:1,duration:.5},.3);W.ck.forEach((c,i)=>{tl.to(c.g,{autoAlpha:1,duration:.3},.6);});tl.to(W.pb,{autoAlpha:1,duration:.4},.8);
[0,1,2].forEach(i=>{tl.to(W.ck[i].r,{attr:{fill:"#cfe5b4"},duration:.3},1.4+i*.7);});tl.to(W.pbf,{attr:{width:245},duration:2.1},1.4);count(tl,W.pbt,0,3,1.4,2.1,v=>Math.floor(v+.0001)+" of 6 done");
show(tl,W.g1,2.4);show(tl,W.cx,4);[3,4,5].forEach(i=>tl.to(W.ck[i].r,{attr:{fill:"#e8dfd2",stroke:BAD},duration:.3},4.6));show(tl,W.g2,4.8);show(tl,W.g3,5.6)},
tl=>{clear(tl,[W.st,W.sa,W.sl,W.f1,W.f2,W.f3]);W.st.forEach((e,i)=>show(tl,e,.3+i*.4));tl.to([W.sa,W.sl],{autoAlpha:1,duration:.5},2.4);[W.f1,W.f2,W.f3].forEach((e,i)=>show(tl,e,3+i*.8))},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if the AI job takes minutes?",h:"The web request gives up first",b:`<p>Our user asks the service to analyse a 300-page contract. It takes about 4 minutes.</p><p>A normal web request times out after around a minute, and if the user closes the tab the result is lost.</p>`,k:"Long jobs do not fit inside one request.",f:"The 4 minutes and 60 seconds are examples; real limits depend on your servers and proxies."},
{t:"Poll",tag:"STEP 1",q:"How does the user get the result later?",h:"Answer at once with a job ID",b:`<p>The server accepts the job, replies right away with a <b>job ID</b>, and works in the background.</p><p>The client asks for the job's status every few seconds. That is called <b>polling</b>.</p>`,k:"Submit, get an ID, check back."},
{t:"Queue",tag:"STEP 2",q:"Who does the work in the background?",h:"A queue, workers and a store",b:`<p>The API writes the job to a <b>queue</b>, a waiting line. <b>Workers</b> take jobs from it, save the result and update the job's status.</p><p>A queue absorbs spikes, and more workers drain it faster.</p>`,k:"Accept fast, process separately."},
{t:"Webhook",tag:"STEP 3",q:"Can we avoid asking again and again?",h:"Let the service call you",b:`<p>A <b>webhook</b> is a web address you give the service. When the job is done, it sends a request to that address.</p><p>Check the call's signature so nobody can fake it, and keep polling as a fallback in case a call is lost.</p>`,k:"Polling asks; a webhook tells."},
{t:"Progress",tag:"STEP 4",q:"What does the user see while waiting?",h:"Progress and a cancel button",b:`<p>The worker reports progress after each chunk, so the screen shows 3 of 6 done.</p><p>Cancel sets a flag. The worker checks it between chunks and stops, keeping the work already done.</p>`,k:"Long jobs need visible progress and a way out.",f:"Splitting into 6 chunks is an example."},
{t:"Failures",tag:"STEP 5",q:"What if a job fails halfway?",h:"Retry, then dead letters",b:`<p>Retry a failed job a few times, waiting longer each time. Give every job one ID so a retry does not repeat finished work.</p><p>Jobs that keep failing move to a <b>dead-letter queue</b>, where a person can inspect them.</p>`,k:"Safe retries and a place for the stubborn failures."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did the contract get analysed?",h:"Submit, wait, collect",b:`<p>The user got a job ID at once. Workers did the 4 minutes, progress showed on screen, and a webhook or poll delivered the result.</p><p>Closing the tab lost nothing.</p>`,k:"Queue, process, store and notify."}];
const LEARN=["Why long jobs break normal requests","Submit and poll","Queue and workers","Webhooks","Progress and cancel","Retries and dead letters"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The API replies at once with a job ID and workers finish the job in the background",1,"Right. The user comes back for the result with the ID."],["Raise the web request timeout to 10 minutes",0,"No. Proxies, browsers and tabs closing still break it."],["Retry failed jobs forever",0,"No. After a few tries, send them to a dead-letter queue."]];

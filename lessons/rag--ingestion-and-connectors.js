let ALL=[];const R=e=>(ALL.push(e),e);
const T=(p,x,y,s,fs,o)=>{const e=txt(p,x,y,s,{fs:fs||13,a:"middle",...(o||{})});return p===svg?R(e):e};
const L=(p,x,y,s,fs,o)=>{const e=txt(p,x,y,s,{fs:fs||13,...(o||{})});return p===svg?R(e):e};
const G=()=>R(mk("g",{},svg));
const CARD=(x,y,w,h,o)=>{const g=G();box(g,x,y,w,h,o);return g};
const P=(s,x,y,o)=>{const g=R(pill(svg,s,o));S(g,{x,y});return g};
const AR=(x1,y1,x2,y2,o)=>R(arrow(svg,x1,y1,x2,y2,o));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:AMBER,stroke:BAD,tc:BAD,ic:BAD},NT={fill:AMBER,stroke:"#b4561c",tc:"#7a3410"},MD={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"};
const PANEL=(x,y,w,h,ti,ic,o)=>R(panel(svg,x,y,w,h,ti,ic,o));
const IC=(g,name,x,y,s)=>{const e=iconEl(name,s||18);e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("color",TXT);g.appendChild(e);return e};
const TILE=(x,y,w,h,label,sub,icon,fill)=>{const g=CARD(x,y,w,h,{fill:fill||PAPER});IC(g,icon,x+10,y+10,20);L(g,x+38,y+27,label,14,{wt:700});L(g,x+12,y+h-14,sub,12,{fill:MUTE});return g};
const BAR=(g,x,y,w,h,fill)=>mk("rect",{x,y,width:w,height:h,rx:5,fill:fill||"#e8dfd2"},g);
/* Running example: the leave policy wiki page changes from 25 to 28 days. Counts, hashes and times are examples. */
function buildWorld(){resetWorld();ALL=[];
/* 0 stale */
W.src=CARD(40,110,240,134);IC(W.src,"file-text",56,124,18);L(W.src,82,138,"Wiki: Leave policy",14,{wt:700});L(W.src,58,184,"now says 28 days",17,{wt:700,fill:GOOD});L(W.src,58,222,"edited last week",12,{fill:MUTE});
W.cp=AR(284,177,316,177,{dash:true});
W.idx=CARD(320,110,240,134);IC(W.idx,"database",336,124,18);L(W.idx,362,138,"Index copy",14,{wt:700});L(W.idx,338,184,"still says 25 days",17,{wt:700,fill:BAD});L(W.idx,338,222,"copied once, in March",12,{fill:MUTE});
W.a0=AR(440,246,440,298,{stroke:BAD});W.as=P("Assistant: 25 days",440,328,{fs:15,icon:"x",...NO});
W.t0a=T(svg,300,420,"The wiki changed, but nobody told the index.",14,{fill:MUTE});W.t0b=T(svg,300,446,"Getting data in once is not enough.",14,{fill:MUTE});
/* 1 connectors */
const SRC=[["File share","PDF and Word files","folder",110],["Wiki","pages via web API","file-text",220],["Database","tickets in SQL","database",330]];
W.s1=SRC.map(r=>TILE(30,r[3],170,70,r[0],r[1],r[2]));
W.c1=SRC.map(r=>P("connector",285,r[3]+35,{fs:12,fill:BLUE}));
W.ar1=SRC.map(r=>AR(200,r[3]+35,236,r[3]+35));W.ar1b=SRC.map(r=>AR(334,r[3]+35,378,r[3]+35));
W.rec=CARD(380,150,190,230,{fill:GREENBG});L(W.rec,394,176,"one common record",12,{fill:MUTE,wt:600});
[["id","wiki-104"],["text","(page text)"],["source","wiki"],["modified","Mar 3"]].forEach((f,i)=>{L(W.rec,394,218+i*36,f[0],13,{wt:700});L(W.rec,470,218+i*36,f[1],12,{fill:MUTE})});
W.t1a=T(svg,300,450,"A connector logs in, lists the items and reads them.",13.5,{fill:MUTE});W.t1b=T(svg,300,476,"Every source ends up as the same record shape.",13.5,{fill:MUTE});
/* 2 batch */
W.bc=CARD(40,110,520,230);L(W.bc,60,140,"One nightly run (example numbers)",12,{fill:MUTE,wt:600});
L(W.bc,60,180,"Documents read",14,{wt:700});BAR(W.bc,60,192,400,22);W.bf1=mk("rect",{x:60,y:192,width:0,height:22,rx:5,fill:"#e0b052"},W.bc);W.bn1=txt(W.bc,540,210,"0",{fs:16,wt:700,a:"end"});
L(W.bc,60,262,"Actually changed",14,{wt:700});BAR(W.bc,60,274,400,22);W.bf2=mk("rect",{x:60,y:274,width:0,height:22,rx:5,fill:GOOD},W.bc);W.bn2=txt(W.bc,540,292,"0",{fs:16,wt:700,a:"end"});
L(W.bc,60,324,"Run every night at 02:00",12,{fill:MUTE});
W.late=P("edit at 09:00, indexed at 02:00: 17 hours stale",300,390,{fs:14,icon:"timer",...NO});
W.t2=T(svg,300,440,"Simple and robust, but slow to notice and wasteful.",13.5,{fill:MUTE});
/* 3 events */
W.e=[["Wiki","page changed","file-text",30],["Queue","holds messages","list",225],["Ingest","reads that page","download",420]].map(r=>TILE(r[3],120,150,64,r[0],r[1],r[2]));
W.ea=[AR(180,152,222,152),AR(375,152,417,152)];
W.lane=mk("line",{x1:105,y1:222,x2:495,y2:222,stroke:"#b8afa3","stroke-width":2,"stroke-dasharray":"5 5"},svg);R(W.lane);
W.pk=P("page changed",105,222,{fs:12,fill:"#fde68a",stroke:"#b4561c"});
W.ec=CARD(40,262,520,120);L(W.ec,60,290,"Documents read for this one edit (example)",12,{fill:MUTE,wt:600});
L(W.ec,60,326,"Batch",13,{wt:700});BAR(W.ec,130,312,330,16);mk("rect",{x:130,y:312,width:330,height:16,rx:5,fill:"#e0b052"},W.ec);L(W.ec,540,325,"10,000",14,{wt:700,a:"end"});
L(W.ec,60,360,"Event",13,{wt:700});BAR(W.ec,130,346,330,16);mk("rect",{x:130,y:346,width:4,height:16,rx:2,fill:GOOD},W.ec);L(W.ec,540,359,"1",14,{wt:700,a:"end"});
W.t3a=T(svg,300,430,"Events can be lost or repeated, so keep a slower",13.5,{fill:MUTE});W.t3b=T(svg,300,454,"batch sweep as a safety net.",13.5,{fill:MUTE});
/* 4 hashes */
W.hp=PANEL(30,100,540,296,"Compare stored and current fingerprints","hash");
const HR=[["leave-policy","a41f","9c2e","re-process","#cfe5b4",GOOD],["expenses","77b0","77b0","skip","#e8dfd2",MUTE],["holiday-calendar","5d19","gone","remove","#fde9d6",BAD],["new-starter-guide","none","e3a8","add","#dbe7ff","#1d4ed8"]];
L(W.hp,46,166,"document",12,{fill:MUTE,wt:600});L(W.hp,262,166,"stored",12,{fill:MUTE,wt:600});L(W.hp,340,166,"now",12,{fill:MUTE,wt:600});L(W.hp,430,166,"action",12,{fill:MUTE,wt:600});
W.hr=HR.map((r,i)=>{const g=mk("g",{},svg);const y=210+i*50;mk("line",{x1:44,y1:y-26,x2:556,y2:y-26,stroke:"#e0d6c6","stroke-width":1.2},g);L(g,46,y+4,r[0],13,{wt:700});L(g,262,y+4,r[1],13,{fill:MUTE});L(g,340,y+4,r[2],13,{fill:r[2]==="gone"?BAD:TXT});mk("rect",{x:428,y:y-14,width:120,height:28,rx:14,fill:r[4],stroke:r[5],"stroke-width":1.6},g);txt(g,488,y+4,r[3],{fs:13,wt:700,a:"middle",fill:r[5]===MUTE?TXT:r[5]});return R(g)});
W.t4a=T(svg,300,440,"A hash is computed from the content: same text, same hash.",13,{fill:MUTE});W.t4b=T(svg,300,464,"The hashes shown are made-up examples.",12.5,{fill:MUTE});
/* 5 pipeline states */
W.q=P("queued",70,150,{fs:14,fill:"#e8dfd2"});W.r=P("running",220,150,{fs:14,fill:BLUE});W.d=P("done",400,150,{fs:14,icon:"circle-check",...OK});W.f=P("failed",220,280,{fs:14,icon:"x",...NO});W.al=P("alert a person",440,280,{fs:14,icon:"bell",...NO});
W.sa=[AR(108,150,178,150),AR(264,150,356,150),AR(250,172,250,256,{stroke:BAD}),AR(190,258,190,172),AR(264,280,366,280,{stroke:BAD})];
W.sl=[T(svg,310,138,"success",12,{fill:MUTE}),T(svg,282,222,"error",12,{fill:BAD,a:"start"}),T(svg,180,222,"retry later",12,{fill:MUTE,a:"end"}),T(svg,316,268,"3 failures",12,{fill:BAD})];
W.t5a=T(svg,300,370,"An orchestrator runs the steps in order, retries failures",13.5,{fill:MUTE});W.t5b=T(svg,300,394,"and keeps a log of every run.",13.5,{fill:MUTE});W.t5c=T(svg,300,436,"Make each job safe to run twice with the same result.",13.5,{fill:MUTE});
/* 6 solved */
const r6=(arr,y,o)=>arr.map((s,i)=>P(s,[100,300,500][i],y,{fs:13,...o}));
W.k1=r6(["page edited","event sent","hash differs"],150,{icon:null});W.k2=r6(["re-process it","index updated","answer: 28 days"],330,{fill:"#cfe5b4",stroke:GOOD});
W.k1a=[AR(160,150,240,150),AR(360,150,440,150)];W.k2a=[AR(166,330,234,330),AR(366,330,434,330)];W.kd=AR(500,180,500,300,{dash:true});
W.rc=P("only 1 of 10,000 documents was read",300,450,{fs:13.5,icon:"sparkles",...OK});
hid(ALL);}
const STEPS=[
tl=>{tl.to(W.src,{autoAlpha:1,duration:.5},.3);tl.to(W.idx,{autoAlpha:1,duration:.5},1.2);tl.to(W.cp,{autoAlpha:1,duration:.4},1.8);draw(tl,W.a0,2.8,.6);inn(tl,W.as,3.5,{y0:328});inn(tl,W.t0a,4.6);inn(tl,W.t0b,5.2)},
tl=>{out(tl,[W.src,W.idx,W.cp,W.a0,W.as,W.t0a,W.t0b],0,.4);W.s1.forEach((g,i)=>{inn(tl,g,.5+i*.3);tl.to(W.c1[i],{autoAlpha:1,duration:.4},1.2+i*.3);tl.to(W.ar1[i],{autoAlpha:1,duration:.3},1+i*.3)});tl.to(W.rec,{autoAlpha:1,duration:.5},2.8);W.ar1b.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.3},3.2+i*.2));inn(tl,W.t1a,4.4);inn(tl,W.t1b,5)},
tl=>{out(tl,[...W.s1,...W.c1,...W.ar1,...W.ar1b,W.rec,W.t1a,W.t1b],0,.4);tl.to(W.bc,{autoAlpha:1,duration:.5},.5);tl.to(W.bf1,{attr:{width:400},duration:.9,ease:"power2.out"},1.2);count(tl,W.bn1,0,10000,1.2,.9,v=>Math.round(v).toLocaleString("en-US"));tl.to(W.bf2,{attr:{width:4},duration:.4},2.6);count(tl,W.bn2,0,12,2.6,.6,v=>Math.round(v));inn(tl,W.late,4,{y0:390});inn(tl,W.t2,5.2)},
tl=>{out(tl,[W.bc,W.late,W.t2],0,.4);W.e.forEach((g,i)=>inn(tl,g,.5+i*.3));W.ea.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.3},.9+i*.3));tl.to(W.lane,{autoAlpha:1,duration:.3},1.8);travel(tl,W.pk,105,222,495,222,2.2,1.6);tl.to(W.ec,{autoAlpha:1,duration:.5},4.2);inn(tl,W.t3a,5.4);inn(tl,W.t3b,5.9)},
tl=>{out(tl,[...W.e,...W.ea,W.lane,W.ec,W.t3a,W.t3b],0,.4);tl.to(W.hp,{autoAlpha:1,duration:.5},.5);W.hr.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,x:20},{autoAlpha:1,x:0,duration:.5},1.2+i*.9));inn(tl,W.t4a,5.2);inn(tl,W.t4b,5.7)},
tl=>{out(tl,[W.hp,...W.hr,W.t4a,W.t4b],0,.4);[W.q,W.r,W.d].forEach((p,i)=>inn(tl,p,.5+i*.3,{y0:150}));tl.to(W.sa[0],{autoAlpha:1,duration:.3},1);tl.to(W.sa[1],{autoAlpha:1,duration:.3},1.3);tl.to(W.sl[0],{autoAlpha:1,duration:.3},1.5);
inn(tl,W.f,2.4,{y0:280});tl.to(W.sa[2],{autoAlpha:1,duration:.3},2.2);tl.to(W.sl[1],{autoAlpha:1,duration:.3},2.4);tl.to(W.sa[3],{autoAlpha:1,duration:.3},3.2);tl.to(W.sl[2],{autoAlpha:1,duration:.3},3.4);inn(tl,W.al,4.2,{y0:280});tl.to(W.sa[4],{autoAlpha:1,duration:.3},4);tl.to(W.sl[3],{autoAlpha:1,duration:.3},4.2);inn(tl,W.t5a,5);inn(tl,W.t5b,5.4);inn(tl,W.t5c,6.2)},
tl=>{out(tl,[W.q,W.r,W.d,W.f,W.al,...W.sa,...W.sl,W.t5a,W.t5b,W.t5c],0,.4);W.k1.forEach((p,i)=>{inn(tl,p,.5+i*.5,{y0:150});if(i<2)tl.to(W.k1a[i],{autoAlpha:1,duration:.3},.8+i*.5)});tl.to(W.kd,{autoAlpha:1,duration:.5},2);W.k2.forEach((p,i)=>{inn(tl,p,2.6+i*.5,{y0:330});if(i<2)tl.to(W.k2a[i],{autoAlpha:1,duration:.3},2.9+i*.5)});inn(tl,W.rc,4.8,{y0:450})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is the assistant behind?",h:"The index is a copy that went stale",b:`<p>Last week the wiki page changed from 25 to 28 days of paid leave. Our index still holds the copy we made in March.</p><p>So the assistant answers <b>25 days</b>. Getting data in once is not enough: it must stay connected to where the data lives.</p>`,k:"A RAG index is only as fresh as its link to the sources.",f:"Dates and day counts are examples."},
{t:"Connectors",tag:"STEP 1",q:"Where does the data come from?",h:"Connectors read each source system",b:`<p>Company knowledge sits in many <b>source systems</b>: a file share, a wiki, a database. Each one is read in a different way.</p><p>A <b>connector</b> is a small adapter that logs in, lists the items and reads them. It hands over one common record: id, text, source and last-modified time.</p>`,k:"Connectors hide each source's quirks behind one record shape.",f:"Real records carry more fields. We show four."},
{t:"Batch",tag:"STEP 2",q:"How often should we read them?",h:"Batch: re-read everything on a schedule",b:`<p>The simplest way is a <b>batch</b> job: every night at 02:00, read all 10,000 documents. Only 12 of them changed.</p><p>It is simple and robust, but wasteful. An edit made at 09:00 waits 17 hours for the next run.</p>`,k:"Batch is simple, but slow to notice a change and it re-reads a lot of unchanged data.",f:"10,000 and 12 are example numbers. The 17 hours is 09:00 to 02:00 the next day."},
{t:"Events",tag:"STEP 3",q:"Can we react to a change instead?",h:"Event-driven: react when something changes",b:`<p>Many sources can send an <b>event</b>, a small message saying "this page changed". It may come from a webhook (a web address the source calls) or from a database change feed.</p><p>A queue holds the messages, and the ingest step reads only that page. Events can be lost or repeated, so keep a slower batch sweep as a safety net.</p>`,k:"Events give freshness, a batch sweep gives safety. Many systems use both.",f:"Which sources can send events depends on the system. A plain file share often cannot."},
{t:"Changes",tag:"STEP 4",q:"How do we know which documents changed?",h:"Change detection: compare fingerprints",b:`<p>Store a <b>hash</b> for each document: a short fingerprint computed from its content. Same content gives the same hash, so a different hash means it changed.</p><p>Compare stored and current: same means skip, different means re-process, gone means remove, new means add.</p>`,k:"Comparing hashes tells you what to add, update, skip or delete.",f:"The hashes are made-up examples. A last-modified time is cheaper, but it can change without the content changing."},
{t:"Pipelines",tag:"STEP 5",q:"What if a step fails halfway?",h:"Pipelines and orchestration: run, retry, alert",b:`<p>Each document goes through a job: fetch, parse, embed, write. Jobs fail: a source is down, a file is damaged.</p><p>An <b>orchestrator</b> runs the steps in order, retries a failure a few times and alerts a person if it keeps failing. Each job should be safe to run twice.</p>`,k:"Make jobs repeatable, retry failures, and tell a human when retries run out.",f:"Three tries is an example. Choose it per source."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does the wiki edit reach the assistant?",h:"The edit reaches the index soon after",b:`<p>The wiki page is edited. The source sends an event, the hash differs, so only that page is re-processed and its index entry is replaced.</p><p>Asked again, the assistant answers <b>28 days</b>.</p>`,k:"Connectors, events, hashes and retries keep the index in step with the sources.",f:"Handling deletes and document versions in depth is covered in Keeping the index fresh."}];
const LEARN=["Why a one-time copy goes stale","What a connector does","Batch ingestion","Event-driven ingestion","How hashes detect changes","How retries keep jobs reliable"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["A different hash means the content changed, so only that document needs re-processing",1,"Right. Hashes let you skip everything that did not change."],["A hash tells you what the document means",0,"No. A hash is only a fingerprint of the exact content. It says nothing about meaning."],["Hashes make the documents smaller",0,"No. The hash is stored next to the document, it does not shrink it."]];

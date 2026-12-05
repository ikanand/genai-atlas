/* Running example: a help-centre assistant with 2,000,000 article chunks of 768 numbers, in an existing Postgres database, needing filters by tenant and keyword plus vector search, with a team of 3. All requirements and sizes are examples. */
const NV=2e6,DIM=768,GB1=NV*DIM*4/1e9;
let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...k)=>{const kk=k.flat();out(tl,ALL.filter(e=>!kk.includes(e)),0,.4)};
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const G=()=>reg(mk("g",{},svg));
const wrap=(g,s,x,y,max,o,lh)=>{const w=s.split(" ");let line="",n=0;w.forEach(t=>{if((line+" "+t).trim().length>max){txt(g,x,y+n*(lh||18),line.trim(),o);n++;line=t}else line+=" "+t});txt(g,x,y+n*(lh||18),line.trim(),o);return n+1};
function buildWorld(){resetWorld();ALL=[];
/* 0 requirement sheet + options */
W.t0=P("help-centre assistant: pick a store",300,56,{fs:15,icon:"bot",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.o0=G();[["Vector library","a code library you embed in your app","library"],["Extension in your database","vectors added to a database you run","database"],["Search engine with vectors","keyword engine that also does vectors","search"],["Dedicated vector database","built only for vector search","scatter-chart"],["Cloud managed service","someone else runs it for you","cloud"]].forEach((o,i)=>{const y=90+i*56;box(W.o0,40,y,520,46,{fill:["#f2ead9","#e6f1dc","#dbe7ff","#fde9d6","#fff3d1"][i]});const ic=iconEl(o[2],20);ic.setAttribute("x",54);ic.setAttribute("y",y+13);W.o0.appendChild(ic);txt(W.o0,88,y+20,o[0],{fs:14,wt:700});txt(W.o0,88,y+38,o[1],{fs:12,fill:MUTE})});
W.n0=T(300,392,"Our need (examples): 2,000,000 article chunks, tenant filters,",{fs:13,fill:MUTE,a:"middle"});
W.n0b=T(300,414,"keyword plus vector search, a team of 3.",{fs:13,fill:MUTE,a:"middle"});
W.n0c=T(300,440,"Many kinds of store: how do we choose? By criteria, one at a time.",{fs:13,fill:TXT,a:"middle",wt:700});
/* 1 where data lives */
W.t1=P("1. where does the data already live?",300,56,{fs:15,icon:"map-pin",fill:BLUE,stroke:EDGE});
W.tr=G();const rt=pill(W.tr,"Where is the source data?",{fs:14,fill:"#fff3d1",stroke:EDGE});S(rt,{x:300,y:120});
[[40,"A SQL database","extension in it","#e6f1dc",true],[220,"A search engine","its vector feature","#dbe7ff",false],[400,"Nowhere yet","managed or dedicated","#fde9d6",false]].forEach(o=>{arrow(W.tr,300,140,o[0]+80,196);box(W.tr,o[0],200,160,100,{fill:o[3],stroke:o[4]?GOOD:EDGE,sw:o[4]?3:1.8});txt(W.tr,o[0]+80,232,o[1],{fs:13,wt:700,a:"middle"});txt(W.tr,o[0]+80,262,"use:",{fs:12,fill:MUTE,a:"middle"});txt(W.tr,o[0]+80,282,o[2],{fs:12.5,wt:700,a:"middle"})});
W.tr.ck=txt(W.tr,120,330,"Ours: Postgres",{fs:14,wt:700,a:"middle",fill:GOOD});
W.n1=T(300,380,"Fewer systems means fewer copies to sync and fewer things to secure.",{fs:13,fill:MUTE,a:"middle"});
W.n1b=T(300,402,"Start from what you already run, and leave it only for a reason.",{fs:13,fill:MUTE,a:"middle"});
/* 2 matrix */
W.t2=P("2. hybrid and filter needs",300,56,{fs:15,icon:"filter",fill:BLUE,stroke:EDGE});
W.mx=G();const MH=["","Keyword + vector","Filters"];
const MR=[["Library","you build it","you build it"],["In your database","combine SQL text search and vectors","ordinary SQL"],["Search engine","keyword built in, vectors added","built in"],["Dedicated DB","often built in: check","built in: check how"]];
box(W.mx,30,92,540,290,{fill:PAPER});MH.forEach((h,i)=>txt(W.mx,[44,190,400][i],122,h,{fs:12,fill:MUTE,wt:700}));
MR.forEach((r,i)=>{const y=150+i*56;mk("line",{x1:42,y1:y-22,x2:558,y2:y-22,stroke:"#d9cdbb","stroke-width":1.2},W.mx);txt(W.mx,44,y,r[0],{fs:12.5,wt:700});wrap(W.mx,r[1],190,y-6,22,{fs:12},16);wrap(W.mx,r[2],400,y-6,19,{fs:12},16)});
W.mxh=G();mk("rect",{x:36,y:176,width:528,height:42,rx:7,fill:"none",stroke:GOOD,"stroke-width":2.6},W.mxh);
W.n2=T(300,410,"Our needs: tenant filters and keyword plus vector. Also security trimming:",{fs:13,fill:MUTE,a:"middle"});
W.n2b=T(300,432,"users must only see their own articles (Security trimming, earlier lesson).",{fs:13,fill:MUTE,a:"middle"});
W.n2c=T(300,454,"Qualitative: features differ by product, so check each one.",{fs:13,fill:MUTE,a:"middle"});
/* 3 scale */
W.t3=P("3. scale and latency",300,56,{fs:15,icon:"gauge",fill:BLUE,stroke:EDGE});
W.sc=G();panel(W.sc,40,92,520,276,"Vectors of 768 numbers (bar length is log scale)","ruler");
W.scr=[[1e5,"100,000","fits in memory on one server"],[NV,"2,000,000 (ours)","fits in memory on one server"],[2e8,"200,000,000","compress, use disk, or split across servers"]].map((r,i)=>{const g=mk("g",{},W.sc);const y=166+i*68;txt(g,60,y,r[1],{fs:14,wt:700});txt(g,540,y,(r[0]*DIM*4/1e9).toLocaleString("en-US",{maximumFractionDigits:1})+" GB",{fs:14,wt:700,a:"end"});mk("rect",{x:60,y:y+10,width:480,height:14,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:60,y:y+10,width:0,height:14,rx:5,fill:i==1?"#7fae6a":"#e0b052"},g);return{g,f,w:480*Math.log10(r[0])/9,note:r[2]}});
W.scn=G();W.scr.forEach((r,i)=>txt(W.scn,60,166+i*68+42,r.note,{fs:12,fill:MUTE}));
W.n3=T(300,404,"Memory for the raw vectors: 2,000,000 x 768 x 4 bytes = "+GB1.toFixed(1)+" GB.",{fs:13,fill:MUTE,a:"middle"});
W.n3b=T(300,426,"Small enough for one server. Latency also includes the network hop,",{fs:13,fill:MUTE,a:"middle"});
W.n3c=T(300,448,"so test the whole path against your target, not the index alone.",{fs:13,fill:MUTE,a:"middle"});
/* 4 managed vs self */
W.t4=P("4. managed or self-hosted?",300,56,{fs:15,icon:"server",fill:BLUE,stroke:EDGE});
W.ms=G();[["Managed service","cloud","#dbe7ff",["Less to run: backups, upgrades, scaling","Pay for size and use","Check where data is stored","Limits set by the vendor"]],["Self-hosted","server","#fde9d6",["Full control of settings and data","You do upgrades and backups","You size and scale it","Someone is on call"]]].forEach((c,k)=>{const x=40+k*270;box(W.ms,x,92,250,262,{fill:c[2]});const ic=iconEl(c[1],22);ic.setAttribute("x",x+14);ic.setAttribute("y",106);W.ms.appendChild(ic);txt(W.ms,x+46,124,c[0],{fs:15,wt:700});let yy=162;c[3].forEach(l=>{const n=wrap(W.ms,l,x+16,yy,26,{fs:12.5},17);yy+=n*17+14})});
W.n4=T(300,392,"Our team of 3 has little time for operations, which leans toward",{fs:13,fill:MUTE,a:"middle"});
W.n4b=T(300,414,"a managed database we already use, not a new system to run.",{fs:13,fill:MUTE,a:"middle"});
/* 5 net+cost */
W.t5=P("5. networking and cost",300,56,{fs:15,icon:"coins",fill:BLUE,stroke:EDGE});
W.nc=G();[["Memory","memory-stick",GB1.toFixed(1)+" GB of vectors, x2 replicas = "+(GB1*2).toFixed(1)+" GB in RAM, plus the index (HNSW lesson)","#fff3d1"],["Private network","network","Keep traffic inside your network. Check endpoint fees and data leaving the region","#dbe7ff"],["Re-embedding","refresh-cw","A new embedding model means re-embedding all "+NV.toLocaleString("en-US")+" chunks and rebuilding the index","#e6f1dc"],["Query load","activity","Peak queries per second decide replicas and the price of a managed plan","#fde9d6"]].forEach((o,i)=>{const x=40+(i%2)*270,y=92+Math.floor(i/2)*150;box(W.nc,x,y,250,134,{fill:o[3]});const ic=iconEl(o[1],20);ic.setAttribute("x",x+14);ic.setAttribute("y",y+12);W.nc.appendChild(ic);txt(W.nc,x+44,y+28,o[0],{fs:14,wt:700});wrap(W.nc,o[2],x+14,y+62,27,{fs:12.5},19)});
W.n5=T(300,408,"For an in-memory index, memory is often the largest cost.",{fs:13,fill:MUTE,a:"middle"});
W.n5b=T(300,430,"Prices and fees vary by provider: price your own numbers.",{fs:13,fill:MUTE,a:"middle"});
/* 6 sheet */
W.t6=P("decision for the help-centre assistant",300,56,{fs:15,icon:"circle-check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.sh=G();box(W.sh,40,92,520,300,{fill:PAPER});[["Data lives in","Postgres","use an extension there"],["Hybrid and filters","tenant filter, hybrid","SQL filters, text search, RRF"],["Scale and latency",GB1.toFixed(1)+" GB, one server","in-memory HNSW index is enough"],["Managed or self-hosted","team of 3","managed Postgres we already run"],["Network and cost","private network","no new system or extra copy"]].forEach((r,i)=>{const y=126+i*56;if(i>0)mk("line",{x1:52,y1:y-26,x2:548,y2:y-26,stroke:"#d9cdbb","stroke-width":1.2},W.sh);txt(W.sh,56,y,r[0],{fs:12.5,fill:MUTE,wt:700});txt(W.sh,56,y+20,r[1],{fs:13,wt:700});txt(W.sh,540,y+20,r[2],{fs:12.5,a:"end",fill:GOOD,wt:700})});
W.rec=P("choice: pgvector in our Postgres (example product)",300,426,{fs:14,icon:"database",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.n6=T(300,468,"Revisit when a measured limit is hit, for example vectors far beyond memory.",{fs:13,fill:MUTE,a:"middle"});
W.n6b=T(300,490,"This is the answer for these example needs, not for every project.",{fs:13,fill:MUTE,a:"middle"});
hid(ALL);
}
const STEPS=[
tl=>{only(tl,[W.t0,W.o0,W.n0,W.n0b,W.n0c]);inn(tl,W.t0,.3,{x:300,y0:56});tl.to(W.o0,{autoAlpha:1,duration:.5},.8);inn(tl,W.n0,3.0);inn(tl,W.n0b,3.6);inn(tl,W.n0c,4.4)},
tl=>{only(tl,[W.t1,W.tr,W.n1,W.n1b]);inn(tl,W.t1,.3,{x:300,y0:56});tl.to(W.tr,{autoAlpha:1,duration:.6},.8);inn(tl,W.n1,3.0);inn(tl,W.n1b,3.7)},
tl=>{only(tl,[W.t2,W.mx,W.mxh,W.n2,W.n2b,W.n2c]);inn(tl,W.t2,.3,{x:300,y0:56});tl.to(W.mx,{autoAlpha:1,duration:.6},.8);tl.to(W.mxh,{autoAlpha:1,duration:.5},3.0);inn(tl,W.n2,3.8);inn(tl,W.n2b,4.5);inn(tl,W.n2c,5.2)},
tl=>{only(tl,[W.t3,W.sc,W.scn,W.n3,W.n3b,W.n3c]);inn(tl,W.t3,.3,{x:300,y0:56});tl.to(W.sc,{autoAlpha:1,duration:.5},.8);W.scr.forEach((r,i)=>tl.to(r.f,{attr:{width:r.w},duration:.7,ease:"power2.out"},1.4+i*.7));tl.to(W.scn,{autoAlpha:1,duration:.5},3.6);inn(tl,W.n3,4.4);inn(tl,W.n3b,5.1);inn(tl,W.n3c,5.8)},
tl=>{only(tl,[W.t4,W.ms,W.n4,W.n4b]);inn(tl,W.t4,.3,{x:300,y0:56});tl.to(W.ms,{autoAlpha:1,duration:.6},.8);inn(tl,W.n4,3.0);inn(tl,W.n4b,3.7)},
tl=>{only(tl,[W.t5,W.nc,W.n5,W.n5b]);inn(tl,W.t5,.3,{x:300,y0:56});tl.to(W.nc,{autoAlpha:1,duration:.6},.8);inn(tl,W.n5,3.0);inn(tl,W.n5b,3.7)},
tl=>{only(tl,[W.t6,W.sh,W.rec,W.n6,W.n6b]);inn(tl,W.t6,.3,{x:300,y0:56});tl.to(W.sh,{autoAlpha:1,duration:.6},.8);inn(tl,W.rec,3.0,{x:300,y0:426});inn(tl,W.n6,4.0);inn(tl,W.n6b,4.7)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Which vector store should we use?",h:"Five kinds of store, one need",b:`<p>We are building a help-centre assistant: ${NV.toLocaleString("en-US")} article chunks, filters by tenant, keyword plus vector search, and a team of 3.</p><p>A library, a database extension, a search engine, a dedicated database or a cloud service could all store vectors. We choose by criteria.</p>`,k:"Pick a store from your needs, not from popularity.",f:"The needs are examples for one imagined project."},
{t:"Data",tag:"STEP 1",q:"Where should vectors live?",h:"Start from where your data already is",b:`<p>Our articles are in Postgres, a relational database. Adding vectors there means no second copy, no sync job and one place to secure.</p><p>If the data were in a search engine, its vector feature would be the first candidate.</p>`,k:"Each extra system adds copies, sync and security work.",f:"Moving off an existing system needs a measured reason."},
{t:"Features",tag:"STEP 2",q:"What must the search do?",h:"Hybrid search and filters",b:`<p>We need keyword plus vector search (<b>hybrid</b>) and filters by tenant. Check how each kind of store supports them: built in, done with ordinary SQL, or left for you to build.</p><p>Users must only see their own articles, so filtering must be reliable.</p>`,k:"Check hybrid, filters and access rules before scale.",f:"The table is qualitative. Features differ by product and version: read the documentation."},
{t:"Scale",tag:"STEP 3",q:"Will it be big and fast enough?",h:"Size the vectors and test latency",b:`<p>${NV.toLocaleString("en-US")} vectors of ${DIM} numbers take about <b>${GB1.toFixed(1)} GB</b>. That fits in memory on one server. At 200,000,000 it would not, and we would need compression, a disk index or several servers.</p><p>Test latency end to end, including the network.</p>`,k:"Memory for vectors is size times length times 4 bytes, before the index.",f:"Sizes assume 4-byte numbers and exclude index overhead."},
{t:"Operate",tag:"STEP 4",q:"Who runs it?",h:"Managed or self-hosted",b:`<p>A <b>managed</b> service removes backups, upgrades and scaling work, in exchange for fees and vendor limits. <b>Self-hosting</b> gives control but someone must operate it.</p><p>With a team of 3, we prefer not to add a new system to run.</p>`,k:"Count the operations work, not only the licence price.",f:"Both models can be secure and reliable; the difference is who does the work."},
{t:"Cost",tag:"STEP 5",q:"What will it cost and how is it connected?",h:"Memory, network and re-embedding",b:`<p>Memory is the main cost: ${GB1.toFixed(1)} GB of vectors, doubled for two replicas. Keep traffic on a private network and check fees for data leaving it.</p><p>A new embedding model means re-embedding every chunk.</p>`,k:"Price memory, replicas, network traffic and re-embedding together.",f:"No prices are shown: they vary by provider and change over time."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what do we choose?",h:"An extension in our existing Postgres",b:`<p>Data in Postgres, SQL filters, ${GB1.toFixed(1)} GB that fits one server, a small team and a private network: an extension in our Postgres, pgvector as one example, fits.</p><p>We revisit it if measurements hit a limit.</p>`,k:"Choose by data location, features, scale, operations and cost.",f:"This is the answer for these example needs only."}];
const LEARN=["Why to start from where data lives","Which features to check","How to size the vectors","Managed or self-hosted","What drives cost","How the criteria give a choice"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Where the data already lives, the features you need, scale, who runs it and cost",1,"Right. Check each criterion against your own needs."],["Whichever store is most popular",0,"No. Popularity does not tell you whether it fits your needs."],["Always a dedicated vector database",0,"No. For many projects an extension in an existing database is enough."]];

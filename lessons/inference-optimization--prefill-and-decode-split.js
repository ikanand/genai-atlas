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
/* Running example: a chat service where user A is reading a streamed answer while user B sends a 3,000-token document. Times are examples. */
const DC="#bcd4f7",PC="#fde68a";
function buildWorld(){resetWorld();
/* 0 problem */
W.ua=PL(300,60,"user A: reading a streamed answer",{fs:14,icon:"user",...INP});
const TKS=["Refunds","usually","take","5","to","7","days"];
W.tk=TKS.map((t,i)=>{const p=pill(svg,t,{fs:13,fill:PAPER,stroke:EDGE});S(p,{x:[65,145,215,266,308,470,530][i],y:140});return reg(p)});
W.gp=G();LN(W.gp,335,140,445,140,BAD,{sw:2.5,dash:1});W.gpl=PL(390,185,"pause",{fs:13,icon:"pause",...BADP});
W.ub=PL(300,260,"user B just sent a 3,000-token document",{fs:13.5,icon:"file-text",fill:PC,stroke:"#b4561c"});
W.p0=TX(300,330,"Every time a long prompt arrives, other users' answers stutter.",{fs:13.5,fill:TXT,wt:600});W.p1=TX(300,354,"Why would one user's input stop another user's output?",{fs:13.5});
/* 1 prefill */
W.pf=G();txt(W.pf,40,58,"3,000 prompt tokens, drawn as 60 blocks",{fs:12.5,fill:MUTE,wt:600});
W.pc=[];for(let r=0;r<4;r++)for(let c=0;c<15;c++){RC(W.pf,50+c*34,70+r*38,30,32,PC,{stroke:EDGE,sw:1,rx:4})}
W.pa=G();LN(W.pa,300,235,300,270,"#5c5248",{arrow:1,sw:2});
W.po=PL(300,300,"one big step: all tokens at once",{fs:14,icon:"layers",fill:PC,stroke:"#b4561c"});
W.pr=PL(300,350,"result: KV cache + the first answer token",{fs:13.5,icon:"check",...OKP});
W.q1=TX(300,410,"Prefill reads the whole prompt in parallel. It is heavy on computing,",{fs:13.5,fill:TXT,wt:600});W.q1b=TX(300,432,"and its time sets how long you wait for the first token.",{fs:13.5,fill:TXT,wt:600});
/* 2 decode */
W.dd=G();for(let i=0;i<6;i++){const x=40+i*92;RC(W.dd,x,90,80,50,DC,{stroke:EDGE,sw:1.8,rx:8});txt(W.dd,x+40,120,"step "+(i+1),{fs:12.5,wt:700,a:"middle"});if(i<5)LN(W.dd,x+82,115,x+90,115,"#5c5248",{arrow:1,sw:1.5});txt(W.dd,x+40,170,["Refunds","usually","take","5","to","7"][i],{fs:13,a:"middle",fill:GOOD,wt:700})}
W.dl=TX(300,215,"each step produces one new token",{fs:12.5});
W.dm=PL(300,265,"each step re-reads the weights and the KV cache",{fs:13.5,icon:"database",fill:DC,stroke:EDGE});
W.d1=TX(300,325,"Decode writes the answer one token per step.",{fs:13,fill:TXT,wt:600});W.d1b=TX(300,347,"Each step does little maths but moves a lot of memory.",{fs:13,fill:TXT,wt:600});W.d2=TX(300,379,"So decode is limited by memory speed, prefill by computing.",{fs:13.5});
/* 3 mixing */
W.l1=G();txt(W.l1,40,70,"one GPU, over time",{fs:12.5,fill:MUTE,wt:600});
const SEQ=[["d",0],["d",1],["d",2],["d",3],["p",4],["d",5],["d",6],["d",7]];let xx=40;W.lane=SEQ.map(([k,i])=>{const w=k=="p"?200:36;const rc=RC(W.l1,xx,85,w,50,k=="p"?PC:DC,{stroke:EDGE,sw:1.6,rx:6});if(k=="p")txt(W.l1,xx+w/2,115,"prefill of user B",{fs:12.5,wt:700,a:"middle"});else txt(W.l1,xx+w/2,115,"d",{fs:13,wt:700,a:"middle"});const o={x:xx,w,k};xx+=w+6;return o});
W.l2=G();txt(W.l2,40,185,"user A receives tokens",{fs:12.5,fill:MUTE,wt:600});W.dots=W.lane.filter(l=>l.k=="d").map(l=>{mk("circle",{cx:l.x+18,cy:215,r:9,fill:GOOD,stroke:EDGE,"stroke-width":1.5},W.l2)});
W.gp2=G();RC(W.gp2,W.lane[4].x,195,200,40,"#fde9d6",{stroke:BAD,sw:2,rx:6});txt(W.gp2,W.lane[4].x+100,220,"no tokens: user A waits",{fs:12.5,wt:700,a:"middle",fill:BAD});
W.m1=TX(300,300,"One GPU alternates between jobs. While it runs a long prefill,",{fs:13.5,fill:TXT,wt:600});W.m1b=TX(300,322,"decode steps for everyone else have to wait.",{fs:13.5,fill:TXT,wt:600});W.m2=TX(300,354,"Different needs, same hardware: they compete.",{fs:13.5});
/* 4 split */
W.cl=PL(300,60,"requests",{fs:14,icon:"users",...INP});
W.pp=PN(40,120,230,170,"Prefill pool","layers");W.dp=PN(330,120,230,170,"Decode pool","list-ordered");
W.pg=G();[0,1].forEach(i=>{RC(W.pg,70+i*100,190,80,60,PC,{stroke:EDGE,sw:1.8,rx:8});txt(W.pg,110+i*100,226,"GPU",{fs:13,wt:700,a:"middle"})});
W.dg=G();[0,1,2].forEach(i=>{RC(W.dg,350+i*68,190,60,60,DC,{stroke:EDGE,sw:1.8,rx:8});txt(W.dg,380+i*68,226,"GPU",{fs:12.5,wt:700,a:"middle"})});
W.ar=G();LN(W.ar,272,205,328,205,"#5c5248",{arrow:1,sw:2.4});W.arl=PL(300,330,"KV cache copied across",{fs:13,icon:"arrow-right",fill:"#fde68a",stroke:"#b4561c"});
W.ra=G();LN(W.ra,230,80,155,118,"#5c5248",{arrow:1,sw:1.6});
W.s1=TX(300,385,"Prefill and decode run on separate groups of GPUs. This is called",{fs:13,fill:TXT,wt:600});W.s1b=TX(300,407,"disaggregated serving. Each pool is sized and tuned for its own job.",{fs:13,fill:TXT,wt:600});W.s2=TX(300,439,"A long prompt no longer interrupts anyone's answer.",{fs:13.5});
/* 5 tradeoffs */
W.tp=PN(30,50,540,300,"Is it worth it?","scale");
W.pro=G();txt(W.pro,50,120,"Gains",{fs:14,wt:700,fill:GOOD});["steadier answer speed","tune each pool on its own","meet first-token and per-token targets separately"].forEach((t,i)=>txt(W.pro,50,150+i*34,"• "+t,{fs:13,wt:600}));
W.cc=G();txt(W.cc,50,260,"Costs",{fs:14,wt:700,fill:BAD});["the KV cache must travel between GPU pools","more parts to run and balance"].forEach((t,i)=>txt(W.cc,50,290+i*30,"• "+t,{fs:13,wt:600}));
W.t1=TX(300,395,"Research systems such as DistServe and Splitwise report gains in how much",{fs:12.5,fill:TXT,wt:600});W.t1b=TX(300,415,"traffic they serve within latency targets. Results depend on the workload.",{fs:12.5,fill:TXT,wt:600});
/* 6 recap */
W.r=[["user B sends a 3,000-token document","file-text",INP],["prefill pool reads it all at once","layers",{fill:"#fde68a",stroke:"#b4561c"}],["KV cache copied to the decode pool","arrow-right",{fill:"#dbe7ff",stroke:EDGE}],["decode pool streams the answer token by token","list-ordered",{fill:"#dbe7ff",stroke:EDGE}],["user A's answer never stuttered","check",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:13,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.ua,.3);W.tk.forEach((e,i)=>show(tl,e,.8+i*.3));tl.to(W.gp,{autoAlpha:1,duration:.4},2.4);show(tl,W.gpl,2.6);show(tl,W.ub,3.2);show(tl,W.p0,4);show(tl,W.p1,4.7)},
tl=>{clear(tl,[W.pf,W.pa,W.po,W.pr,W.q1,W.q1b]);tl.to(W.pf,{autoAlpha:1,duration:.6},.3);tl.to(W.pa,{autoAlpha:1,duration:.4},1.4);show(tl,W.po,1.8);show(tl,W.pr,2.8);show(tl,W.q1,3.6);show(tl,W.q1b,4.2)},
tl=>{clear(tl,[W.dd,W.dl,W.dm,W.d1,W.d1b,W.d2]);tl.to(W.dd,{autoAlpha:1,duration:.6},.3);show(tl,W.dl,1.4);show(tl,W.dm,2);[W.d1,W.d1b,W.d2].forEach((e,i)=>show(tl,e,2.8+i*.7))},
tl=>{clear(tl,[W.l1,W.l2,W.gp2,W.m1,W.m1b,W.m2]);tl.to(W.l1,{autoAlpha:1,duration:.5},.3);tl.to(W.l2,{autoAlpha:1,duration:.5},1.2);tl.to(W.gp2,{autoAlpha:1,duration:.4},2);[W.m1,W.m1b,W.m2].forEach((e,i)=>show(tl,e,2.8+i*.7))},
tl=>{clear(tl,[W.cl,W.pp,W.dp,W.pg,W.dg,W.ar,W.arl,W.ra,W.s1,W.s1b,W.s2]);show(tl,W.cl,.3);tl.to(W.ra,{autoAlpha:1,duration:.4},.6);tl.to([W.pp,W.dp],{autoAlpha:1,duration:.5},.8);tl.to([W.pg,W.dg],{autoAlpha:1,duration:.5},1.4);tl.to(W.ar,{autoAlpha:1,duration:.4},2.2);show(tl,W.arl,2.4);[W.s1,W.s1b,W.s2].forEach((e,i)=>show(tl,e,3.2+i*.7))},
tl=>{clear(tl,[W.tp,W.pro,W.cc,W.t1,W.t1b]);tl.to(W.tp,{autoAlpha:1,duration:.5},.3);tl.to(W.pro,{autoAlpha:1,duration:.5},.8);tl.to(W.cc,{autoAlpha:1,duration:.5},1.8);show(tl,W.t1,3);show(tl,W.t1b,3.6)},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does one user's long prompt slow another user's answer?",h:"Answers stutter when a big prompt arrives",b:`<p>User A is reading an answer as it streams in. User B sends a 3,000-token document, and A's stream pauses.</p><p>Why would one user's input stop another's output?</p>`,k:"Mixed workloads interfere with each other.",f:"The pause length is an example."},
{t:"Prefill",tag:"STEP 1",q:"What happens when a prompt arrives?",h:"Prefill: read the whole prompt at once",b:`<p><b>Prefill</b> is the phase that reads the prompt. All 3,000 tokens are processed together, in one big step, which is heavy on computing.</p><p>It ends with the KV cache (covered in KV cache) and the first answer token, so it sets how long you wait for that token.</p>`,k:"Prefill is one big, compute-heavy step."},
{t:"Decode",tag:"STEP 2",q:"And after the first token?",h:"Decode: one token per step",b:`<p><b>Decode</b> makes the answer one token at a time. Each step does little arithmetic but must re-read the model weights and the KV cache from memory.</p><p>So decode is limited by memory speed, while prefill is limited by computing.</p>`,k:"Two phases, two different bottlenecks.",f:"Which limit dominates depends on batch size and hardware; this is the usual picture for serving."},
{t:"Clash",tag:"STEP 3",q:"What goes wrong when both share a GPU?",h:"A long prefill blocks the decoders",b:`<p>One GPU alternates between jobs. While it runs B's long prefill, the decode steps for everyone else must wait.</p><p>User A sees no tokens for that moment. Two phases that need different things compete for the same hardware.</p>`,k:"A big prefill stalls everyone's decode.",f:"Some engines soften this by splitting long prompts into chunks; that is a related but different fix."},
{t:"Split",tag:"STEP 4",q:"Can we keep them apart?",h:"Disaggregated serving: separate pools",b:`<p>Run prefill on one group of GPUs and decode on another. This is called <b>disaggregated serving</b>. After prefill, the KV cache is copied across to a decode GPU.</p><p>Each pool can be sized and set up for its own job, and a long prompt no longer interrupts anyone's answer.</p>`,k:"Separate hardware for separate phases."},
{t:"Trade-offs",tag:"STEP 5",q:"Is it always better?",h:"The copy has a cost",b:`<p>The gains are steadier answer speed, separate tuning of each pool, and a better chance of meeting both first-token and per-token targets.</p><p>The costs are the KV cache copy between pools and more parts to run. Small deployments may not benefit.</p>`,k:"Worth it at scale with strict latency targets.",f:"Research systems such as DistServe and Splitwise report better throughput within latency limits; results depend on the workload."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to user A's stream?",h:"It never stuttered",b:`<p>User B's document went to the prefill pool. Its KV cache was copied to the decode pool, which streams tokens.</p><p>User A's decode steps were never blocked by B's prefill.</p>`,k:"Prefill and decode on separate hardware."}];
const LEARN=["Why mixed workloads clash","What prefill does","What decode does","Why one GPU struggles with both","How disaggregation helps","What it costs"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Run prefill and decode on separate GPU pools and copy the KV cache between them",1,"Right. Each phase gets hardware suited to it."],["Run decode first, then prefill",0,"No. Decode needs the prompt's KV cache, which prefill makes."],["Prefill is limited by memory speed, decode by computing",0,"No. It is the other way round."]];

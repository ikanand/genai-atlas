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
/* Running example: a support assistant built from customer tickets. Customer, record IDs and retention periods are examples. */
const BUB=(g,x,y,w,h,f)=>RC(g,x,y,w,h,f||"#fffaf3",{stroke:EDGE,sw:2,rx:12});
function buildWorld(){resetWorld();
/* 0 problem */
W.cu=PL(300,60,"customer: \"delete my data, and tell me where it went\"",{fs:13.5,icon:"user",...INP});
W.t=PL(300,140,"support assistant, built from customer tickets",{fs:14,icon:"brain",...MDL});
W.qs=["Which tickets did it use?","Did customers agree to that?","Where is the data stored?","Can we really delete it?"].map((t,i)=>{const p=pill(svg,t,{fs:14,fill:"#fde9d6",stroke:BAD,tc:BAD});S(p,{x:i%2?440:160,y:230+Math.floor(i/2)*60});return reg(p)});
W.p0=TX(300,390,"The team built the assistant fast and kept no record of the data.",{fs:13.5,fill:TXT,wt:600});W.p1=TX(300,414,"Now nobody can answer.",{fs:13.5,fill:TXT,wt:600});
/* 1 lineage */
W.ln=[["tickets database","database",INP,300,70],["cleaned copy","sparkles",{fill:"#dbe7ff",stroke:EDGE},300,150],["search index","search",{fill:"#dbe7ff",stroke:EDGE},300,230],["assistant answers","brain",MDL,300,310]].map(r=>{const p=pill(svg,r[0],{fs:14.5,icon:r[2]==undefined?"":r[1],...r[2]});S(p,{x:r[3],y:r[4]});return reg(p)});
W.la=G();[0,1,2].forEach(i=>LN(W.la,300,92+i*80,300,126+i*80,"#5c5248",{arrow:1}));
W.lt=G();[["t-1042, 2023",70],["c-1042, no name",150],["chunks k-5521..24",230],["cites k-5522",310]].forEach(r=>txt(W.lt,420,r[1]+5,r[0],{fs:12,fill:MUTE,wt:600}));
W.ll=TX(300,380,"Lineage is the trail from each data source to everything made from it.",{fs:13.5,fill:TXT,wt:600});W.ll2=TX(300,404,"Keep IDs at every step, so one ticket can be found everywhere it went.",{fs:13.5});
/* 2 consent */
W.ct=PN(30,50,540,300,"Allowed uses, per record","check-check");
txt(W.ct,50,118,"record",{fs:12.5,fill:MUTE,wt:600});txt(W.ct,200,118,"answer support questions",{fs:12.5,fill:MUTE,wt:600});txt(W.ct,430,118,"train a model",{fs:12.5,fill:MUTE,wt:600});
W.cr=[["ticket t-1042",1,0],["ticket t-1043",1,1],["ticket t-1044",1,0],["chat c-77",0,0]].map((r,i)=>{const g=G();const y=150+i*46;RC(g,42,y-20,516,38,i%2?"#f3ebdd":"#fffaf3",{rx:6});txt(g,56,y+5,r[0],{fs:13.5,wt:700});txt(g,230,y+5,r[1]?"allowed":"not allowed",{fs:13.5,wt:700,fill:r[1]?GOOD:BAD});txt(g,440,y+5,r[2]?"allowed":"not allowed",{fs:13.5,wt:700,fill:r[2]?GOOD:BAD});return g});
W.c1=TX(300,395,"Consent is the permission a person gave, for a stated purpose.",{fs:13.5,fill:TXT,wt:600});W.c2=TX(300,419,"Data collected for support is not automatically free to train models.",{fs:13.5});
/* 3 retention and deletion */
W.dr=PL(300,60,"delete request: customer 1042",{fs:14,icon:"trash-2",...BADP});
W.dl=[["tickets database","database",110],["cleaned copy","sparkles",178],["search index","search",246],["logs and prompts","scroll-text",314]].map((r,i)=>{const g=G();const p=pill(g,r[0],{fs:14,icon:r[1],fill:PAPER,stroke:EDGE});S(p,{x:200,y:r[2]});const c=pill(g,"deleted",{fs:13,icon:"check",...OKP});S(c,{x:430,y:r[2]});LN(g,300,r[2],360,r[2],"#5c5248",{arrow:1,sw:1.6});return g});
W.d1=TX(300,385,"Deleting from the source alone is not enough.",{fs:13,fill:TXT,wt:600});W.d2=TX(300,409,"Copies, indexes and logs hold it too. Expire prompts (example: 90 days).",{fs:13.5});W.d3=TX(300,433,"A model trained on the data is harder to fix. Avoid that.",{fs:13});
/* 4 residency */
W.e=PN(30,60,250,200,"EU region","globe");W.u=PN(320,60,250,200,"Another region","globe");
W.ed=PL(155,140,"customer data",{fs:13.5,icon:"database",...INP});W.em=PL(155,215,"model endpoint",{fs:13.5,icon:"brain",...MDL});
W.ud=PL(445,215,"model endpoint",{fs:13.5,icon:"brain",fill:"#ece4d6",stroke:"#b9ad9b",tc:MUTE,ic:MUTE});
W.ok=G();LN(W.ok,155,162,155,190,GOOD,{arrow:1,sw:2.2});
W.bk=G();LN(W.bk,235,215,365,215,BAD,{sw:2.5,dash:1});W.bkx=PL(300,215,"not allowed",{fs:12.5,icon:"x",...BADP});
W.x1=TX(300,305,"Data residency means data must stay in a stated country or region.",{fs:13.5,fill:TXT,wt:600});W.x2=TX(300,329,"Check where the model endpoint, index, logs and backups all run.",{fs:13.5});W.x3=TX(300,353,"Rules differ by country and contract, so ask your legal team.",{fs:13});
/* 5 recap */
W.r=[["lineage: every ticket traced to its uses","git-branch",INP],["consent: purpose recorded per record","check-check",{fill:"#dbe7ff",stroke:EDGE}],["retention: prompts and logs expire","clock",{fill:"#dbe7ff",stroke:EDGE}],["deletion reaches index, copies and logs","trash-2",{fill:"#dbe7ff",stroke:EDGE}],["residency: EU data stays in the EU","globe",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:13.5,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.cu,.3);show(tl,W.t,1);W.qs.forEach((e,i)=>show(tl,e,1.8+i*.5));show(tl,W.p0,4);show(tl,W.p1,4.6)},
tl=>{clear(tl,[W.ln,W.la,W.lt,W.ll,W.ll2]);W.ln.forEach((e,i)=>show(tl,e,.3+i*.5));tl.to(W.la,{autoAlpha:1,duration:.5},1.2);tl.to(W.lt,{autoAlpha:1,duration:.5},2.4);show(tl,W.ll,3.4);show(tl,W.ll2,4.2)},
tl=>{clear(tl,[W.ct,W.cr,W.c1,W.c2]);tl.to(W.ct,{autoAlpha:1,duration:.5},.3);W.cr.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.8+i*.5));show(tl,W.c1,3);show(tl,W.c2,3.8)},
tl=>{clear(tl,[W.dr,W.dl,W.d1,W.d2,W.d3]);show(tl,W.dr,.3);W.dl.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.9+i*.6));[W.d1,W.d2,W.d3].forEach((e,i)=>show(tl,e,3.4+i*.7))},
tl=>{clear(tl,[W.e,W.u,W.ed,W.em,W.ud,W.ok,W.bk,W.bkx,W.x1,W.x2,W.x3]);tl.to([W.e,W.u],{autoAlpha:1,duration:.5},.3);show(tl,W.ed,.8);show(tl,W.em,1.2);tl.to(W.ok,{autoAlpha:1,duration:.4},1.8);show(tl,W.ud,2.4);tl.to(W.bk,{autoAlpha:1,duration:.4},3);show(tl,W.bkx,3);[W.x1,W.x2,W.x3].forEach((e,i)=>show(tl,e,3.6+i*.7))},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What do we say when asked about the data?",h:"A customer asks where their data went",b:`<p>Our support assistant was built from customer tickets. A customer asks us to delete their data and to tell them where it went.</p><p>We kept no record of what data was used, where, or under what permission.</p>`,k:"Without data records you cannot answer basic questions.",f:"The customer and records are examples."},
{t:"Lineage",tag:"STEP 1",q:"How do we find a ticket everywhere it went?",h:"Trace each source to what was made from it",b:`<p><b>Lineage</b> is the trail from each data source to everything built from it. Ticket t-1042 became a cleaned copy, then chunks in the search index, and an answer cites one of those chunks.</p><p>Keep an ID at every step.</p>`,k:"IDs at every step make data findable."},
{t:"Consent",tag:"STEP 2",q:"Were we allowed to use it?",h:"Record the permitted purposes",b:`<p><b>Consent</b> is the permission a person gave, for a stated purpose. Store the allowed uses with each record.</p><p>Tickets collected for support are not automatically free to train a model. Here t-1043 is allowed for training and the others are not.</p>`,k:"Data comes with purposes, and they must be kept."},
{t:"Deletion",tag:"STEP 3",q:"Can we really delete it?",h:"Deletion has to reach every copy",b:`<p><b>Retention</b> is how long data is kept. Prompts and answers count as data too, so give them an expiry.</p><p>A deletion request must reach the source, the cleaned copy, the index and the logs, which lineage lets us do.</p>`,k:"Delete everywhere, and expire what you do not need.",f:"90 days is an example. A model already trained on data is much harder to correct, so avoid that by design."},
{t:"Residency",tag:"STEP 4",q:"Where may the data be processed?",h:"Keep data in the right region",b:`<p><b>Data residency</b> means data must stay in a stated country or region. For EU customers, the model endpoint, index, logs and backups should all run in the EU.</p><p>A call to an endpoint in another region may break the rule.</p>`,k:"Check every place the data travels, not just the database.",f:"Rules differ by country and contract; ask your legal team. Regulations are covered in the next lesson."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do we answer the customer?",h:"We can show and delete",b:`<p>Lineage lists every use of their tickets, consent records show the allowed purposes, and the deletion reached the index, copies and logs.</p><p>EU data never left the EU.</p>`,k:"Know where data came from, what it may do and where it lives."}];
const LEARN=["Why data records are needed","What lineage is","What consent covers","How deletion must work","What residency requires"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Lineage IDs at every step, so one ticket can be found and deleted everywhere",1,"Right. You cannot delete what you cannot find."],["Delete from the source database only",0,"No. Copies, indexes and logs still hold it."],["Support data may always be used to train models",0,"No. Use must match the purpose people agreed to."]];

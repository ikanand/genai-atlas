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
/* Running example: a customer says "your assistant promised me a $500 refund". Names, IDs and hashes are examples. */
const BUB=(g,x,y,w,h,f)=>RC(g,x,y,w,h,f||"#fffaf3",{stroke:EDGE,sw:2,rx:12});
const HS=["a41f","9c07","e2b8"];
function buildWorld(){resetWorld();
/* 0 problem */
W.cu=PL(300,60,"customer: \"your AI promised me a $500 refund\"",{fs:13.5,icon:"user",...INP});
W.q=[["Did it say that?","help-circle"],["Who was it talking to?","help-circle"],["Which version of the system?","help-circle"],["Did it actually pay out?","help-circle"]];
W.qs=W.q.map((r,i)=>{const p=pill(svg,r[0],{fs:14,fill:"#fde9d6",stroke:BAD,tc:BAD});S(p,{x:300,y:140+i*52});return reg(p)});
W.em=PL(300,380,"no records, so nobody can say",{fs:14,icon:"x",...BADP});
W.p0=TX(300,440,"AI systems act and answer in seconds. If nothing was written down,",{fs:13.5,fill:TXT,wt:600});W.p1=TX(300,462,"there is nothing to check afterwards.",{fs:13.5,fill:TXT,wt:600});
/* 1 what to record */
W.rc=PN(40,50,520,340,"One audit record","scroll-text");
[["when","2 March, 14:03:12 UTC"],["who","user u-7731 (signed in)"],["asked","\"Can I get a refund for order 1042?\""],["system","assistant v7, model-x, prompt v12"],["sources","refund policy, 3 March"],["action","refund tool called: $0, declined"],["answer","\"Refunds need manager approval.\""],["record id","log-88412"]].forEach((r,i)=>{const y=118+i*33;txt(W.rc,60,y,r[0],{fs:12.5,fill:MUTE,wt:600});txt(W.rc,160,y,r[1],{fs:13,wt:700})});
W.w1=TX(300,425,"Record who, when, what was asked, which version answered, and what it did.",{fs:13,fill:TXT,wt:600});W.w2=TX(300,449,"Actions matter most: refunds, emails sent, data changed.",{fs:13.5});
/* 2 privacy */
W.l=PN(30,60,255,240,"Careless log","eye");W.r=PN(315,60,255,240,"Careful log","shield-check");
W.lt=G();["full card number","home address","every message, forever","anyone can read it"].forEach((t,i)=>txt(W.lt,157,150+i*40,t,{fs:13.5,a:"middle",fill:BAD,wt:600}));
W.rt=G();["mask personal data","store IDs, not full text","only auditors can read","every read is logged too"].forEach((t,i)=>txt(W.rt,442,150+i*40,t,{fs:13.5,a:"middle",fill:GOOD,wt:600}));
W.m1=TX(300,350,"A log full of private data is itself a risk.",{fs:14,fill:TXT,wt:600});W.m2=TX(300,374,"Record enough to reconstruct events, and protect the log like the data.",{fs:13});
/* 3 retention */
W.tp=PN(30,60,540,240,"How long to keep (example periods)","clock");
const SG=[["fast search",0,30,"#3f7a22","30 days"],["archive",30,365,"#b45309","1 year"],["deleted",365,420,"#c2410c",""]];
W.sg=SG.map((r,i)=>{const x0=50+r[1]/420*480,w=(r[2]-r[1])/420*480;const rc=RC(W.tp,x0,150,0,34,r[3],{rx:4});return{rc,w}});
W.sl=G();[["fast search 30 days",50,"#3f7a22"],["archive to 1 year",140,"#b45309"],["then delete",290,"#c2410c"]].forEach((r,i)=>txt(W.sl,50,215+i*24,"■ "+r[0],{fs:13.5,wt:700,fill:r[2]}));
W.t1=TX(300,350,"Keep long enough to investigate, and no longer than the rules allow.",{fs:13.5,fill:TXT,wt:600});W.t2=TX(300,374,"The right period depends on law, contract and risk. Ask your legal team.",{fs:13});
/* 4 tamper evidence */
W.bk=HS.map((h,i)=>{const g=G();const x=40+i*180;RC(g,x,70,160,120,"#fffaf3",{stroke:EDGE,sw:2,rx:10});txt(g,x+12,98,"log-"+(88410+i),{fs:13.5,wt:700});txt(g,x+12,124,"entry text",{fs:12.5,fill:MUTE});txt(g,x+12,152,"previous: "+(i?HS[i-1]:"0000"),{fs:12.5,wt:600});txt(g,x+12,174,"own hash: "+h,{fs:12.5,wt:700,fill:GOOD});return g});
W.ba=G();[[200,130,218,130],[380,130,398,130]].forEach(l=>LN(W.ba,...l,"#5c5248",{arrow:1,sw:1.8}));
W.ed=PL(300,250,"someone edits entry 2 (middle)",{fs:14,icon:"pencil",...BADP});
W.br=G();RC(W.br,400,70,160,120,"none",{stroke:BAD,sw:3,rx:10});txt(W.br,480,215,"link broken",{fs:13,a:"middle",fill:BAD,wt:700});LN(W.br,380,130,398,130,BAD,{sw:3});
W.h1=TX(300,320,"Each entry stores a fingerprint (hash) of the one before it.",{fs:13.5,fill:TXT,wt:600});W.h2=TX(300,344,"Change an old entry and every later link stops matching.",{fs:13.5});W.h3=TX(300,368,"Also write logs to storage that cannot be edited, only added to.",{fs:13.5});W.h4=TX(300,392,"Hashes shown are made-up examples.",{fs:12.5});
/* 5 recap */
W.r5=[["customer disputes a $500 refund","user",INP],["search the audit log by customer and date","search",{fill:"#dbe7ff",stroke:EDGE}],["record log-88412: asked, declined, answer","scroll-text",{fill:"#dbe7ff",stroke:EDGE}],["hash chain shows nothing was altered","link",{fill:"#dbe7ff",stroke:EDGE}],["answer: the AI declined, no money paid","check",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:13.5,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.cu,.3);W.qs.forEach((e,i)=>show(tl,e,1+i*.5));show(tl,W.em,3.4);show(tl,W.p0,4.2);show(tl,W.p1,4.8)},
tl=>{clear(tl,[W.rc,W.w1,W.w2]);tl.to(W.rc,{autoAlpha:1,duration:.5},.3);show(tl,W.w1,2);show(tl,W.w2,2.8)},
tl=>{clear(tl,[W.l,W.r,W.lt,W.rt,W.m1,W.m2]);tl.to([W.l,W.r],{autoAlpha:1,duration:.5},.3);tl.to(W.lt,{autoAlpha:1,duration:.5},.8);tl.to(W.rt,{autoAlpha:1,duration:.5},2);show(tl,W.m1,3.2);show(tl,W.m2,3.9)},
tl=>{clear(tl,[W.tp,W.sg.map(s=>s.rc),W.sl,W.t1,W.t2]);tl.to(W.tp,{autoAlpha:1,duration:.5},.3);W.sg.forEach((s,i)=>tl.to(s.rc,{attr:{width:s.w},duration:.7},.8+i*.6));tl.to(W.sl,{autoAlpha:1,duration:.5},2.4);show(tl,W.t1,3.2);show(tl,W.t2,3.9)},
tl=>{clear(tl,[W.bk,W.ba,W.ed,W.br,W.h1,W.h2,W.h3,W.h4]);W.bk.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.3+i*.4));tl.to(W.ba,{autoAlpha:1,duration:.4},1.6);show(tl,W.h1,1.8);show(tl,W.ed,3);tl.to(W.br,{autoAlpha:1,duration:.4},3.8);show(tl,W.h2,4.2);show(tl,W.h3,4.9);show(tl,W.h4,5.5)},
tl=>{clear(tl);W.r5.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we settle \"your AI promised me a refund\"?",h:"No records, no answer",b:`<p>A customer says our assistant promised a $500 refund. Did it say that? Who was it talking to? Which version? Did it pay anything?</p><p>If nothing was written down, nobody can say.</p>`,k:"What is not recorded cannot be checked.",f:"The scenario is an example."},
{t:"Record",tag:"STEP 1",q:"What should be written down?",h:"Who, when, what, which version, which action",b:`<p>An <b>audit log</b> is a record of who asked what and what the system did. Each entry holds the time, the user, the request, the system and prompt version, the sources used, any action taken and the answer.</p><p>Actions matter most: refunds, emails sent, data changed.</p>`,k:"Enough detail to replay what happened.",f:"Fields are examples; choose them with your risk and legal teams."},
{t:"Privacy",tag:"STEP 2",q:"Is it safe to log everything?",h:"Logs are sensitive too",b:`<p>A log that stores card numbers, addresses and every message forever is a risk of its own.</p><p>Mask personal data, store IDs instead of full text where you can, limit who may read it, and log every read.</p>`,k:"Protect the log like the data it describes."},
{t:"Retention",tag:"STEP 3",q:"How long do we keep it?",h:"Long enough to investigate, not forever",b:`<p><b>Retention</b> is how long records are kept. A common pattern is fast search for recent entries, cheaper archive for older ones, then deletion.</p><p>The periods come from law, contracts and risk, not from a single rule.</p>`,k:"Set a retention period and delete after it.",f:"30 days and 1 year are examples only."},
{t:"Tamper",tag:"STEP 4",q:"How do we know nobody edited it?",h:"Chain the entries with hashes",b:`<p>A <b>hash</b> is a short fingerprint of some data. Each entry stores the previous entry's hash, so changing an old entry breaks every link after it.</p><p>Also write logs to storage that can only be added to, not changed.</p>`,k:"Tamper-evident means edits cannot hide.",f:"Real systems use standard hash functions; the short codes here are made up."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened with the refund?",h:"The record answers it",b:`<p>We search the log for the customer and date, and find record log-88412: the assistant declined and paid nothing. The hash chain shows it was not changed.</p><p>The dispute is settled with facts.</p>`,k:"Record, protect, retain and make tampering visible."}];
const LEARN=["Why records matter","What an entry holds","Why logs need protecting","How retention works","How hash chains show tampering"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Each entry stores the hash of the previous one, so an edit breaks the chain",1,"Right. Changes become visible."],["Keep every log forever with open access",0,"No. Logs hold sensitive data and need retention limits."],["Log only the final answer",0,"No. You also need who, version, sources and actions."]];

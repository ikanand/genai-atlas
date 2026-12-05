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
/* Running example: a document assistant sold to two customers (tenants), Acme and Globex. Names and numbers are examples. */
const ACME="#dbe7ff",GLOB="#fde6c4";
function buildWorld(){resetWorld();
/* 0 problem */
W.q=PL(300,60,"Acme user: what is our refund policy?",{fs:14,icon:"user",...INP});
W.ix=PN(60,110,480,150,"One shared document index","database");
W.docs=[0,1,2,3,4,5].map(i=>{const g=G();RC(g,86+i*74,170,60,60,i%2?GLOB:ACME,{stroke:EDGE,sw:1.8,rx:8});txt(g,116+i*74,205,i%2?"G":"A",{fs:18,wt:700,a:"middle"});return g});
W.ak=TX(300,248,"A = Acme documents, G = Globex documents",{fs:12});
W.aa=G();LN(W.aa,300,86,300,108,"#5c5248",{arrow:1});LN(W.aa,300,262,300,300,"#5c5248",{arrow:1});
W.ans=PL(300,335,"answer quotes a Globex contract",{fs:14,icon:"x",...BADP});
W.p0=TX(300,400,"One shared index and no filter: search returns anyone's data.",{fs:13.5,fill:TXT,wt:600});W.p1=TX(300,424,"A tenant is one customer. Tenants must never see each other's data.",{fs:13});
/* 1 levels */
W.lv=[["Shared index + tenant filter","every query filtered by tenant ID","$",1],["Separate index per tenant","each tenant's data in its own index","$$",2],["Separate deployment per tenant","own index, own model setup","$$$",3]].map((r,i)=>{const g=G();const y=70+i*110;RC(g,40,y,520,90,i==0?"#e6f1dc":i==1?"#dbe7ff":"#e4dcf7",{stroke:EDGE,sw:2,rx:12});txt(g,60,y+36,r[0],{fs:16,wt:700});txt(g,60,y+62,r[1],{fs:13,fill:MUTE});txt(g,520,y+36,r[2],{fs:20,wt:700,a:"end",fill:i==2?BAD:TXT});txt(g,520,y+62,["lowest isolation","stronger","strongest"][i],{fs:12.5,fill:MUTE,a:"end"});return g});
W.l1=TX(300,420,"More separation means more safety and more cost.",{fs:14,fill:TXT,wt:600});W.l2=TX(300,444,"Pick by how sensitive the data is. The tenant ID must come from sign-in,",{fs:13});W.l3=TX(300,464,"never from text the user typed.",{fs:13});
/* 2 indexes */
W.u=PL(300,60,"Acme user, signed in as tenant acme",{fs:14,icon:"user",...INP});
W.ia=PN(40,150,240,150,"Index: acme","database");W.ib=PN(320,150,240,150,"Index: globex","lock");
W.ida=G();[0,1,2].forEach(i=>{RC(W.ida,70+i*70,215,56,56,ACME,{stroke:EDGE,sw:1.8,rx:8});txt(W.ida,98+i*70,250,"A",{fs:17,wt:700,a:"middle"})});
W.idb=G();[0,1,2].forEach(i=>{RC(W.idb,350+i*70,215,56,56,GLOB,{stroke:EDGE,sw:1.8,rx:8});txt(W.idb,378+i*70,250,"G",{fs:17,wt:700,a:"middle"})});
W.ua=G();LN(W.ua,260,86,160,148,"#5c5248",{arrow:1});W.ux=PL(440,115,"not searched",{fs:13.5,icon:"lock",fill:"#ece4d6",stroke:"#b9ad9b",tc:MUTE,ic:MUTE});
W.i1=TX(300,350,"Acme's question searches only the acme index. Globex data is out of reach.",{fs:13.5,fill:TXT,wt:600});W.i2=TX(300,374,"The index is chosen by the system from the tenant ID, never by the user.",{fs:13});W.i3=TX(300,398,"Per-tenant keys for the stored data add another layer.",{fs:13});
/* 3 quotas */
W.qp=PN(30,50,540,300,"Daily token budget per tenant (example)","gauge");
const QT=[["Acme",100,"1,000,000 of 1,000,000"],["Globex",25,"250,000 of 1,000,000"]];
W.qb=QT.map((r,i)=>{const y=130+i*100;txt(W.qp,50,y,r[0],{fs:15,wt:700});RC(W.qp,50,y+12,480,26,"#e8dfd2",{rx:6});const b=RC(W.qp,50,y+12,0,26,i==0?"#c2410c":"#3f7a22",{rx:6});const t=txt(W.qp,530,y+62,r[2],{fs:13,wt:700,a:"end"});return{b,w:480*r[1]/100}});
W.qx=PL(300,380,"Acme is throttled. Globex carries on.",{fs:14,icon:"gauge",...OKP});
W.q1=TX(300,430,"Each tenant gets its own budget, so one tenant cannot use up",{fs:13.5,fill:TXT,wt:600});W.q1b=TX(300,452,"everyone's tokens or the whole bill.",{fs:13.5,fill:TXT,wt:600});W.q2=TX(300,480,"The AI gateway (covered earlier) is a common place to enforce this.",{fs:13});
/* 4 noisy neighbour */
W.nb=PN(30,50,540,330,"Globex answer time while Acme runs a bulk job","timer");
const NB=[["No fairness: one shared queue",20,"#c2410c","20 s"],["Fair share: a queue per tenant",2,"#3f7a22","2 s"]];
W.nbr=NB.map((r,i)=>{const y=130+i*100;txt(W.nb,50,y,r[0],{fs:14,wt:700});RC(W.nb,50,y+12,420,26,"#e8dfd2",{rx:6});const b=RC(W.nb,50,y+12,0,26,r[2],{rx:6});const t=txt(W.nb,530,y+32,"0 s",{fs:16,wt:700,a:"end"});return{b,t,w:420*r[1]/20,v:r[1]}});
W.n1=TX(300,430,"A noisy neighbour is a tenant whose heavy use slows the others.",{fs:13.5,fill:TXT,wt:600});W.n2=TX(300,454,"Give each tenant its own queue and serve them in turn.",{fs:13.5});W.n3=TX(300,478,"Times are examples.",{fs:12.5});
/* 5 recap */
W.r=[["Acme user asks, signed in as acme","user",INP],["system picks the acme index","database",{fill:"#dbe7ff",stroke:EDGE}],["acme budget and queue apply","gauge",{fill:"#dbe7ff",stroke:EDGE}],["answer uses only Acme documents","check",OKP],["Globex is untouched and unslowed","shield-check",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:14,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.q,.3);tl.to(W.ix,{autoAlpha:1,duration:.5},.8);W.docs.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.3},1.2+i*.12));show(tl,W.ak,2);tl.to(W.aa,{autoAlpha:1,duration:.4},2.4);show(tl,W.ans,3.2);show(tl,W.p0,4);show(tl,W.p1,4.8)},
tl=>{clear(tl,[W.lv,W.l1,W.l2,W.l3]);W.lv.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.4+i*.9));[W.l1,W.l2,W.l3].forEach((e,i)=>show(tl,e,3.4+i*.6))},
tl=>{clear(tl,[W.u,W.ia,W.ib,W.ida,W.idb,W.ua,W.ux,W.i1,W.i2,W.i3]);show(tl,W.u,.3);tl.to([W.ia,W.ib],{autoAlpha:1,duration:.5},.6);tl.to([W.ida,W.idb],{autoAlpha:1,duration:.5},1);tl.to(W.ua,{autoAlpha:1,duration:.4},2);show(tl,W.ux,2.6);[W.i1,W.i2,W.i3].forEach((e,i)=>show(tl,e,3+i*.8))},
tl=>{clear(tl,[W.qp,W.qx,W.q1,W.q1b,W.q2]);tl.to(W.qp,{autoAlpha:1,duration:.5},.3);W.qb.forEach((r,i)=>tl.to(r.b,{attr:{width:r.w},duration:1.2},.9+i*.3));show(tl,W.qx,3);[W.q1,W.q1b,W.q2].forEach((e,i)=>show(tl,e,3.8+i*.7))},
tl=>{clear(tl,[W.nb,W.n1,W.n2,W.n3]);tl.to(W.nb,{autoAlpha:1,duration:.5},.3);W.nbr.forEach((r,i)=>{tl.to(r.b,{attr:{width:r.w},duration:.9},.9+i*1.2);count(tl,r.t,0,r.v,.9+i*1.2,.9,v=>Math.round(v)+" s")});[W.n1,W.n2,W.n3].forEach((e,i)=>show(tl,e,3.6+i*.7))},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What goes wrong when two customers share one system?",h:"One tenant sees another's data",b:`<p>Our document assistant serves Acme and Globex. Each is a <b>tenant</b>, one customer of the system.</p><p>With one shared index and no filter, Acme's question can return Globex's contract.</p>`,k:"Sharing a system must not mean sharing data.",f:"Tenant names and documents are examples."},
{t:"Isolation",tag:"STEP 1",q:"How separate do tenants need to be?",h:"Choose a level of isolation",b:`<p>The cheapest option is one shared index where every query is filtered by tenant ID. Next is a separate index per tenant, and the strongest is a separate deployment per tenant.</p><p>More separation costs more. The tenant ID comes from the sign-in, never from what the user typed.</p>`,k:"Match isolation to how sensitive the data is."},
{t:"Indexes",tag:"STEP 2",q:"What does a separate index look like?",h:"Each tenant searches only its own index",b:`<p>Acme's documents live in the acme index and Globex's in the globex index. The system picks the index from the signed-in tenant.</p><p>A question from Acme never even reaches Globex's documents.</p>`,k:"The system, not the user, chooses the index.",f:"Many vector stores offer namespaces or filters for the same job; a filter needs care to be sure it is always applied."},
{t:"Budgets",tag:"STEP 3",q:"What if one tenant uses everything?",h:"Give each tenant its own limits",b:`<p>Each tenant gets its own daily token budget. Acme reaches its limit, and only Acme is throttled.</p><p>Globex, at 250,000 of 1,000,000, carries on and nobody else pays for Acme's burst.</p>`,k:"Per-tenant quotas protect everyone's service and bill.",f:"Budgets are examples."},
{t:"Neighbours",tag:"STEP 4",q:"Can one tenant still slow the others?",h:"Noisy neighbours need fair queues",b:`<p>A <b>noisy neighbour</b> is a tenant whose heavy use slows everyone else. In one shared queue, Acme's bulk job makes Globex wait 20 seconds.</p><p>A queue per tenant, served in turns, keeps Globex at 2 seconds.</p>`,k:"Fair scheduling keeps one tenant's load from becoming everyone's delay.",f:"Wait times are examples."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how is Acme's question answered safely?",h:"Only Acme's data, only Acme's budget",b:`<p>The sign-in says acme, so the system searches the acme index, applies Acme's budget and queue, and answers from Acme's documents.</p><p>Globex is neither exposed nor slowed.</p>`,k:"Isolate data, budgets and queues per tenant."}];
const LEARN=["Why shared data is risky","Levels of isolation","Per-tenant indexes","Per-tenant budgets","Noisy neighbours"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Pick the index and limits from the signed-in tenant, not from the request text",1,"Right. The user must not be able to choose another tenant."],["Let users type their tenant name in the prompt",0,"No. That lets anyone ask for another tenant's data."],["One shared queue is fine because the model is fast",0,"No. One heavy tenant can then delay everyone."]];

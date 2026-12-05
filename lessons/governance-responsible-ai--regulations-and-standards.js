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
/* Running example: a company in the EU plans two AI features, a CV-screening tool and a support chatbot. This lesson is plain-language orientation, not legal advice. */
const BUB=(g,x,y,w,h,f)=>RC(g,x,y,w,h,f||"#fffaf3",{stroke:EDGE,sw:2,rx:12});
function buildWorld(){resetWorld();
/* 0 problem */
W.f1=PL(150,70,"CV-screening tool",{fs:14.5,icon:"file-user",...INP});W.f2=PL(450,70,"support chatbot",{fs:14.5,icon:"message-square",...INP});
W.nm=["EU AI Act","GDPR","NIST AI RMF","ISO/IEC 42001"].map((t,i)=>{const p=pill(svg,t,{fs:14.5,fill:"#fde9d6",stroke:BAD,tc:BAD});S(p,{x:i%2?440:160,y:210+Math.floor(i/2)*64});return reg(p)});
W.q=PL(300,135,"which rules apply to us?",{fs:14,icon:"help-circle",fill:"#fde68a",stroke:"#b4561c"});
W.p0=TX(300,350,"Four names, each a different kind of thing. Some are laws,",{fs:13.5,fill:TXT,wt:600});W.p1=TX(300,372,"some are voluntary guides. Let us sort them out.",{fs:13.5,fill:TXT,wt:600});
/* 1 EU AI Act */
const TI=[["Unacceptable risk","banned, for example social scoring","#fde9d6",BAD,60,200],["High risk","strict duties, for example hiring tools","#fde68a","#b45309",110,300],["Limited risk","tell people it is AI, for example chatbots","#dbe7ff",EDGE,160,400],["Minimal risk","no extra rules, for example spam filters","#e6f1dc",GOOD,210,500]];
W.ti=TI.map((r,i)=>{const g=G();const y=60+i*76;const x=60+i*20,w=480-i*40;RC(g,x-i*0,y,w,64,r[2],{stroke:r[3],sw:2.2,rx:10});txt(g,300,y+26,r[0],{fs:15,wt:700,a:"middle"});txt(g,300,y+48,r[1],{fs:12.5,a:"middle",fill:MUTE});return g});
W.m1=PL(150,395,"CV screening: high risk",{fs:13.5,icon:"triangle-alert",fill:"#fde68a",stroke:"#b45309"});W.m2=PL(450,395,"chatbot: say it is AI",{fs:13.5,icon:"info",fill:"#dbe7ff",stroke:EDGE});
W.t1=TX(300,445,"The EU AI Act sorts AI uses into four tiers; duties grow with the risk.",{fs:13,fill:TXT,wt:600});W.t2=TX(300,469,"Check the current text and dates; the rules phase in over several years.",{fs:12.5});
/* 2 GDPR */
W.gp=PN(40,50,520,280,"GDPR: the EU law on personal data","shield");
[["A lawful reason for using personal data","e.g. a contract or consent"],["Use only what you need","data minimisation"],["People can ask what you hold","and ask for it to be deleted"],["Care with automated decisions","on people, with real effects"]].forEach((r,i)=>{const y=118+i*52;txt(W.gp,62,y,"•",{fs:15,wt:700,fill:GOOD});txt(W.gp,82,y,r[0],{fs:14,wt:700});txt(W.gp,82,y+20,r[1],{fs:12.5,fill:MUTE})});
W.g1=TX(300,375,"It applies to both features, because both handle personal data.",{fs:13.5,fill:TXT,wt:600});W.g2=TX(300,399,"A CV is personal data, and a rejection is a decision about a person.",{fs:13.5});
/* 3 NIST */
W.ng=G();[["Govern",300,80,"landmark"],["Map",490,220,"map"],["Measure",300,360,"ruler"],["Manage",110,220,"settings"]].forEach(r=>{const p=pill(W.ng,r[0],{fs:15,icon:r[3],fill:"#dbe7ff",stroke:EDGE});S(p,{x:r[1],y:r[2]})});["Govern: roles and policies","Map: know the context","Measure: test the risks","Manage: act and watch"].forEach((t,i)=>txt(W.ng,300,175+i*28,t,{fs:12.5,a:"middle",wt:600,fill:TXT}));
W.nl=G();[[345,95,445,190],[445,255,345,340],[255,340,160,255],[160,190,255,105]].forEach(l=>LN(W.nl,...l,"#5c5248",{arrow:1,sw:1.8}));
W.ni=TX(300,150,"NIST AI RMF",{fs:13,wt:700,fill:EDGE});
W.n1=TX(300,425,"A voluntary US framework: four functions to run again and again.",{fs:13.5,fill:TXT,wt:600});W.n2=TX(300,449,"Not a law, but widely used as a shared language for AI risk.",{fs:13.5});
/* 4 law vs standard */
W.cp=PN(30,50,540,300,"Law or guide?","scale");
txt(W.cp,235,118,"EU AI Act, GDPR",{fs:13.5,wt:700,a:"middle"});txt(W.cp,455,118,"NIST AI RMF, ISO/IEC 42001",{fs:12.5,wt:700,a:"middle"});
[["what it is","law","framework / standard"],["mandatory?","yes, where it applies","no, voluntary"],["who checks","regulators","you, or an auditor"],["if you fail","fines and orders","no legal penalty by itself"]].forEach((r,i)=>{const y=160+i*48;txt(W.cp,50,y+5,r[0],{fs:12.5,fill:MUTE,wt:600});txt(W.cp,235,y+5,r[1],{fs:13,a:"middle",wt:700,fill:i?BAD:TXT});txt(W.cp,455,y+5,r[2],{fs:13,a:"middle",wt:700,fill:GOOD})});
W.c1=TX(300,395,"ISO/IEC 42001 sets requirements for an AI management system,",{fs:13.5,fill:TXT,wt:600});W.c1b=TX(300,417,"which an outside auditor can certify.",{fs:13.5,fill:TXT,wt:600});W.c2=TX(300,447,"Following one can help show you meet a law, but does not replace it.",{fs:13});
/* 5 recap */
W.r=[["CV screening: high risk, strict duties","file-user",{fill:"#fde68a",stroke:"#b45309"}],["chatbot: tell users it is AI","message-square",{fill:"#dbe7ff",stroke:EDGE}],["both: GDPR for personal data","shield",{fill:"#dbe7ff",stroke:EDGE}],["run risk work with NIST AI RMF","refresh-cw",{fill:"#dbe7ff",stroke:EDGE}],["optionally certify under ISO/IEC 42001","badge-check",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:13.5,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.f1,.3);show(tl,W.f2,.3);show(tl,W.q,1);W.nm.forEach((e,i)=>show(tl,e,1.8+i*.4));show(tl,W.p0,3.8);show(tl,W.p1,4.4)},
tl=>{clear(tl,[W.ti,W.m1,W.m2,W.t1,W.t2]);W.ti.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.3+i*.6));show(tl,W.m1,3);show(tl,W.m2,3.6);show(tl,W.t1,4.2);show(tl,W.t2,4.9)},
tl=>{clear(tl,[W.gp,W.g1,W.g2]);tl.to(W.gp,{autoAlpha:1,duration:.5},.3);show(tl,W.g1,2);show(tl,W.g2,2.8)},
tl=>{clear(tl,[W.ng,W.nl,W.ni,W.n1,W.n2]);tl.to(W.ng,{autoAlpha:1,duration:.6},.3);tl.to(W.nl,{autoAlpha:1,duration:.5},1.4);show(tl,W.ni,1.8);show(tl,W.n1,2.8);show(tl,W.n2,3.5)},
tl=>{clear(tl,[W.cp,W.c1,W.c1b,W.c2]);tl.to(W.cp,{autoAlpha:1,duration:.5},.3);[W.c1,W.c1b,W.c2].forEach((e,i)=>show(tl,e,1.8+i*.7))},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Which rules apply to our two AI features?",h:"Four names, three kinds of thing",b:`<p>We plan a CV-screening tool and a support chatbot for customers in the EU. The legal team lists four names: the EU AI Act, GDPR, NIST AI RMF and ISO/IEC 42001.</p><p>Some are laws and some are voluntary guides.</p>`,k:"First sort laws from guides.",f:"This lesson is plain-language orientation, not legal advice. Check the current text with your legal team."},
{t:"EU AI Act",tag:"STEP 1",q:"How does the AI Act treat our features?",h:"Four risk tiers",b:`<p>The EU AI Act sorts AI uses into four tiers: unacceptable (banned), high risk (strict duties), limited risk (transparency) and minimal risk (no extra rules).</p><p>Recruitment tools are on its high-risk list, and chatbots must tell people they are talking to AI.</p>`,k:"Duties grow with the risk of the use.",f:"Application dates have been phased in and amended, so check the current dates and texts."},
{t:"GDPR",tag:"STEP 2",q:"What about personal data?",h:"GDPR covers any personal data",b:`<p><b>GDPR</b> is the EU law on personal data. You need a lawful reason to use it, should use only what you need, and must let people ask what you hold and have it deleted.</p><p>It has special care for automated decisions about people, such as rejecting a CV.</p>`,k:"If it touches personal data, GDPR applies, AI or not."},
{t:"NIST",tag:"STEP 3",q:"Is there a guide for managing AI risk?",h:"NIST AI Risk Management Framework",b:`<p>The <b>NIST AI RMF</b> is a voluntary framework from the US standards body. It has four functions: Govern, Map, Measure and Manage.</p><p>You go round them repeatedly. It is not a law, but gives teams a shared language for AI risk.</p>`,k:"Govern, Map, Measure, Manage, repeat."},
{t:"ISO",tag:"STEP 4",q:"Can an outsider confirm we do this well?",h:"ISO/IEC 42001 and the law-versus-guide split",b:`<p><b>ISO/IEC 42001</b> sets requirements for an AI management system that an outside auditor can certify.</p><p>Laws are mandatory and enforced by regulators. Frameworks and standards are voluntary, and can help show you meet a law without replacing it.</p>`,k:"Laws set the duty; standards help you show it."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what applies to our two features?",h:"A sorted list",b:`<p>CV screening is high risk under the AI Act. The chatbot must say it is AI. Both fall under GDPR.</p><p>We run the risk work with NIST AI RMF, and may certify under ISO/IEC 42001.</p>`,k:"Classify the use, check the laws, structure the work.",f:"Final classification of a real system needs legal review."}];
const LEARN=["Which names are laws and which are guides","The four AI Act tiers","What GDPR covers","The NIST AI RMF functions","What ISO/IEC 42001 adds"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The AI Act and GDPR are laws; NIST AI RMF and ISO/IEC 42001 are voluntary guides",1,"Right. Laws are mandatory, standards help you show good practice."],["All four are laws with fines",0,"No. NIST AI RMF and ISO/IEC 42001 are voluntary."],["GDPR only applies to non-AI systems",0,"No. It applies wherever personal data is used."]];

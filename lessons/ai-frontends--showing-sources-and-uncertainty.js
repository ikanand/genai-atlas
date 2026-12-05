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
/* Running example: a help assistant answers "How long do refunds take?" Documents and dates are examples. */
const BUB=(g,x,y,w,h,f)=>RC(g,x,y,w,h,f||"#fffaf3",{stroke:EDGE,sw:2,rx:12});
const CARD=(g,x,y,w,h,title,sub,f)=>{BUB(g,x,y,w,h,f);txt(g,x+14,y+26,title,{fs:13.5,wt:700});txt(g,x+14,y+48,sub,{fs:12,fill:MUTE})};
function buildWorld(){resetWorld();
/* 0 problem */
W.u=PL(300,50,"How long do refunds take?",{fs:14,icon:"user",...INP});
W.a=G();BUB(W.a,60,90,480,100);txt(W.a,84,140,"Refunds usually take 5 to 7 working days.",{fs:16,wt:600});txt(W.a,84,166,"Is this from our policy, or did the model guess?",{fs:12.5,fill:MUTE});
W.x=PL(300,250,"nothing to check, so no reason to trust it",{fs:14,icon:"x",...BADP});
W.p0=TX(300,320,"The answer sounds sure. The user cannot tell where it came from,",{fs:13.5,fill:TXT,wt:600});W.p1=TX(300,342,"and a wrong answer looks exactly like a right one.",{fs:13.5,fill:TXT,wt:600});
/* 1 citations */
W.a2=G();BUB(W.a2,40,50,520,90);txt(W.a2,60,100,"Refunds usually take 5 to 7 working days.",{fs:15,wt:600});W.c1=PL(496,95,"1",{fs:13,w:30,fill:"#dbe7ff",stroke:EDGE});
W.s1=G();CARD(W.s1,40,190,520,86,"[1] Refund policy, updated 3 March (example)","\"Refunds are issued within 5 to 7 working days.\"","#e6f1dc");
W.sa=G();LN(W.sa,496,112,496,188,"#5c5248",{arrow:1,dash:1});
W.k1=TX(300,330,"A citation is a numbered marker that links a claim to its source.",{fs:13.5,fill:TXT,wt:600});W.k2=TX(300,354,"Show the title, a date and the exact passage, and make it clickable.",{fs:13.5});W.k3=TX(300,378,"Now the user can check in one click.",{fs:13.5});
/* 2 real sources */
W.l=PN(30,60,255,240,"Model's reference","message-square");W.r=PN(315,60,255,240,"App's source","link");
W.lt=G();["\"see Refund Policy, page 4\"","the page may not exist","the model can invent it"].forEach((t,i)=>txt(W.lt,157,150+i*44,t,{fs:13,a:"middle",wt:i==0?600:500,fill:i?BAD:TXT}));
W.rt=G();["retrieval finds document 17","the app keeps its ID and text","the link is built by the app"].forEach((t,i)=>txt(W.rt,442,150+i*44,t,{fs:13,a:"middle",wt:i==0?600:500,fill:i?GOOD:TXT}));
W.m1=TX(300,350,"Build citations from the documents you retrieved, not from",{fs:13.5,fill:TXT,wt:600});W.m1b=TX(300,372,"names the model typed. Then check the passage supports the claim.",{fs:13.5,fill:TXT,wt:600});W.m2=TX(300,404,"Studies found many statements not backed by their citations.",{fs:12.5});
/* 3 confidence */
W.cf=[["Strong","policy found, clear match","#e6f1dc",GOOD,"Refunds take 5 to 7 working days [1]."],["Weak","only an old or partial match","#fde68a","#b45309","Policy dated 2021 says 5 to 7 days [2]. It may be out of date."],["None","nothing relevant found","#fde9d6",BAD,"I could not find this in our policies. Please contact support."]].map((r,i)=>{const g=G();const y=50+i*112;BUB(g,40,y,520,100,r[2]);const p=pill(g,"evidence: "+r[0].toLowerCase(),{fs:13,fill:PAPER,stroke:r[3],tc:r[3]});S(p,{x:128,y:y+24});txt(g,270,y+29,r[1],{fs:12,fill:MUTE});txt(g,56,y+72,r[4],{fs:13,wt:700});return g});
W.u1=TX(300,400,"Match the wording to the evidence, including finding nothing.",{fs:13,fill:TXT,wt:600});W.u2=TX(300,424,"The model's own \"90 percent sure\" is not reliable.",{fs:13});
/* 4 why this result */
W.w=PN(40,50,520,300,"Why this answer?","info");
[["Sources used","Refund policy (3 March), Returns FAQ"],["Searched","help centre, policies"],["Not searched","your order history"],["Last updated","3 March (example)"]].forEach((r,i)=>{const y=120+i*54;txt(W.w,60,y,r[0],{fs:12.5,fill:MUTE,wt:600});txt(W.w,60,y+22,r[1],{fs:14,wt:700})});
W.v1=TX(300,400,"A why-this-result panel: what was used, what was not seen.",{fs:13,fill:TXT,wt:600});W.v2=TX(300,424,"Add a way to report a wrong source (see Collecting feedback).",{fs:13});
/* 5 recap */
W.rc=[["answer: 5 to 7 working days","message-square",INP],["citation [1] to the refund policy","link",{fill:"#dbe7ff",stroke:EDGE}],["source built by the app from retrieval","database",{fill:"#dbe7ff",stroke:EDGE}],["wording matches the evidence","gauge",{fill:"#dbe7ff",stroke:EDGE}],["why-this-result panel, one click away","info",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:14,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.u,.3);tl.to(W.a,{autoAlpha:1,duration:.5},.9);show(tl,W.x,2.2);show(tl,W.p0,3.2);show(tl,W.p1,3.8)},
tl=>{clear(tl,[W.a2,W.c1,W.s1,W.sa,W.k1,W.k2,W.k3]);tl.to(W.a2,{autoAlpha:1,duration:.5},.3);show(tl,W.c1,1);tl.to(W.sa,{autoAlpha:1,duration:.4},1.6);tl.to(W.s1,{autoAlpha:1,duration:.5},2);[W.k1,W.k2,W.k3].forEach((e,i)=>show(tl,e,3+i*.8))},
tl=>{clear(tl,[W.l,W.r,W.lt,W.rt,W.m1,W.m1b,W.m2]);tl.to([W.l,W.r],{autoAlpha:1,duration:.5},.3);tl.to(W.lt,{autoAlpha:1,duration:.5},.9);tl.to(W.rt,{autoAlpha:1,duration:.5},2.2);[W.m1,W.m1b,W.m2].forEach((e,i)=>show(tl,e,3.6+i*.7))},
tl=>{clear(tl,[W.cf,W.u1,W.u2]);W.cf.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.4+i*.9));show(tl,W.u1,3.4);show(tl,W.u2,4.2)},
tl=>{clear(tl,[W.w,W.v1,W.v2]);tl.to(W.w,{autoAlpha:1,duration:.5},.3);show(tl,W.v1,1.6);show(tl,W.v2,2.4)},
tl=>{clear(tl);W.rc.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why should the user believe the answer?",h:"A confident answer with no proof",b:`<p>Our help assistant says "Refunds usually take 5 to 7 working days". It sounds sure, but the user cannot tell whether it came from our policy or from a guess.</p><p>A wrong answer would look exactly the same.</p>`,k:"Without a source, trust is blind.",f:"The assistant, policy and dates are examples."},
{t:"Citations",tag:"STEP 1",q:"How can the user check it?",h:"Link each claim to its source",b:`<p>A <b>citation</b> is a numbered marker linking a claim to the document it came from. Show the title, a date and the exact passage.</p><p>Make it clickable, so checking takes one click.</p>`,k:"A citation turns \"trust me\" into \"check me\"."},
{t:"Real",tag:"STEP 2",q:"What if the model invents a reference?",h:"Build citations from what was retrieved",b:`<p>A model can type a convincing reference to a page that does not exist. So the app builds citations itself, from the documents it retrieved, and keeps each document's ID and text.</p><p>Then it checks that the passage really supports the claim.</p>`,k:"The app attaches sources; the model does not make them up.",f:"Studies of generative search tools have found many statements not fully supported by the sources cited."},
{t:"Confidence",tag:"STEP 3",q:"What if the evidence is weak or missing?",h:"Say how sure you are, honestly",b:`<p>Match the wording to the evidence. A strong match gets a plain answer. An old or partial match gets a warning. No match gets "I could not find this".</p><p>Do not rely on the model's own percent-sure claims. Use what retrieval found.</p>`,k:"Show uncertainty from the evidence, not from the model's tone.",f:"How well a model's stated confidence matches reality varies; treat it as weak evidence at best."},
{t:"Why",tag:"STEP 4",q:"Can the user see how the answer was made?",h:"A why-this-result panel",b:`<p>A small panel shows which sources were used, what was searched, what was not, and when the documents were last updated.</p><p>It helps users judge the answer, and helps you find bad sources.</p>`,k:"Show what the answer used and what it could not see."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does the user trust the refund answer?",h:"They can check it",b:`<p>The answer carries citation 1 to the refund policy, built by the app from retrieval. The wording matches the evidence, and a panel explains the rest.</p><p>If the policy had not been found, the answer would say so.</p>`,k:"Cite, check and be honest about gaps."}];
const LEARN=["Why unchecked answers are risky","What a citation is","Why the app builds citations","How to word uncertainty","What a why-panel shows"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Build citations from retrieved documents and say so when nothing was found",1,"Right. The user can check, and gaps are visible."],["Let the model write its own references",0,"No. It can invent references that look real."],["Always show the model's own confidence percentage",0,"No. It is not a reliable measure."]];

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
/* Running example: the big model is finishing "The capital of France is Paris, a city on the Seine." Draft guesses are examples. */
const TOK=["Paris",",","a","city","on","the","Seine","."];
const DR=["Paris",",","a","town"];
const chip=(p,x,y,w,t,fill,o={})=>{RC(p,x,y,w,o.h||38,fill,{stroke:o.stroke||EDGE,sw:1.8,rx:8});txt(p,x+w/2,y+(o.h||38)/2+5,t,{fs:o.fs||14,wt:700,a:"middle",fill:o.tc||TXT})};
const EXP=(a,g)=>(1-Math.pow(a,g+1))/(1-a);
function buildWorld(){resetWorld();
/* 0: big alone */
W.s0=PN(20,50,560,230,"Big model alone: one token per slow pass","brain");
TOK.forEach((t,i)=>{const x=36+i*65;chip(W.s0,x,110,60,t,"#4b4339",{tc:"#fffaf3",fs:13});txt(W.s0,x+30,176,"pass "+(i+1),{fs:11.5,fill:MUTE,a:"middle"})});
txt(W.s0,300,222,"8 tokens, 8 passes over the big model",{fs:15,wt:700,a:"middle",fill:BAD});txt(W.s0,300,250,"Each pass reads all the weights, and the next waits for it.",{fs:12.5,fill:MUTE,a:"middle"});
W.t0=TX(300,330,"The text so far: The capital of France is",{fs:14,fill:TXT,wt:600});W.t0b=TX(300,356,"Can a faster model help the big one go faster?",{fs:13.5});
/* 1: draft */
W.dp=PL(150,70,"small draft model",{fs:15,icon:"zap",fill:"#c9ece8",stroke:EDGE});W.bp=PL(450,70,"big model",{fs:15,icon:"brain",...MDL});
W.dc=G();DR.forEach((t,i)=>{chip(W.dc,70+i*115,150,100,t,"#c9ece8")});
W.da=G();LN(W.da,150,95,150,142,"#5c5248",{arrow:1});
W.dn=TX(300,232,"The draft model is much smaller, so it is fast but less accurate.",{fs:13.5,fill:TXT,wt:600});W.dn2=TX(300,258,"It quickly guesses the next 4 tokens. These are only guesses.",{fs:13.5});W.dn3=TX(300,284,"Guesses in the example: Paris , a town",{fs:13});
/* 2: verify */
W.vf=G();DR.forEach((t,i)=>{chip(W.vf,70+i*115,330,100,t,"#c9ece8")});
W.va=G();LN(W.va,450,95,450,120,"#5c5248",{arrow:1});
W.vb=PL(300,230,"one pass: the big model scores all 4 positions",{fs:13.5,icon:"brain",...MDL});
W.vl=G();DR.forEach((t,i)=>LN(W.vl,120+i*115,322,300,256,"#5c5248",{arrow:1,sw:1.6}));
W.vv=G();["check","check","check","x"].forEach((ic,i)=>{});
W.vk=[0,1,2,3].map(i=>PL(120+i*115,400,i<3?"agrees":"says: city",i<3?{fs:12.5,icon:"check",...OKP}:{fs:12.5,icon:"x",...BADP}));
W.vn=TX(300,462,"Checking 4 tokens in one pass costs about the same as making 1,",{fs:13.5,fill:TXT,wt:600});W.vn2=TX(300,486,"because the weights are read once for all positions.",{fs:13.5});
/* 3: accept */
W.ar=PN(20,50,560,250,"Keep the longest correct start","list-checks");
[["Paris",1],[",",1],["a",1],["town → city",0]].forEach((r,i)=>{chip(W.ar,40+i*135,110,120,r[0],r[1]?"#cfe5b4":"#fde9d6",{stroke:r[1]?GOOD:BAD,fs:13.5});txt(W.ar,100+i*135,174,r[1]?"accepted":"replaced",{fs:12.5,a:"middle",fill:r[1]?GOOD:BAD,wt:600})});
txt(W.ar,300,212,"3 guesses kept + 1 token from the big model = 4 tokens",{fs:14,wt:700,a:"middle"});txt(W.ar,300,240,"for 1 big pass (plus 4 quick draft passes).",{fs:14,wt:700,a:"middle"});txt(W.ar,300,274,"",{fs:12});
W.ar1=TX(300,340,"The check uses a rule (rejection sampling) so the final text",{fs:13.5,fill:TXT,wt:600});W.ar2=TX(300,364,"has the same distribution as the big model alone would give.",{fs:13.5,fill:TXT,wt:600});W.ar3=TX(300,392,"Wrong guesses cost time, never quality.",{fs:13.5});
/* 4: acceptance */
W.ac=PN(30,50,540,300,"Tokens per big pass, 4 guesses (example rates)","gauge");
[[0.5,"50% of guesses right"],[0.7,"70% right"],[0.9,"90% right"]].forEach((r,i)=>{const y=118+i*66,e=EXP(r[0],4);txt(W.ac,50,y+14,r[1],{fs:13.5,wt:700});RC(W.ac,50,y+26,e/5*300,24,i==2?"#cfe5b4":"#fde68a",{stroke:EDGE,sw:1.6});txt(W.ac,50+e/5*300+10,y+44,e.toFixed(2)+" tokens",{fs:14,wt:700})});
txt(W.ac,50,330,"1 token per pass is normal decoding.",{fs:12.5,fill:MUTE});
W.ac1=TX(300,395,"The share of guesses the big model accepts is the acceptance rate.",{fs:13.5,fill:TXT,wt:600});W.ac2=TX(300,420,"Formula from the paper: (1 - a^(k+1)) / (1 - a), a rate, k guesses.",{fs:13});W.ac3=TX(300,444,"It ignores the draft's own time, so real speed-ups are smaller.",{fs:13});
/* 5: tradeoffs */
W.tr=PN(30,60,540,300,"What it needs","scale");
[["A similar draft","a draft that writes like the big model gets accepted more"],["Memory for both","both models and both caches live on the GPU"],["Spare compute","best when the GPU is waiting on memory, not busy"],["No quality change","output matches the big model, by design"]].forEach((r,i)=>{const y=116+i*58;RC(W.tr,44,y-4,512,48,i%2?"#f3ecdf":"#fffaf3",{rx:8,a:.8});txt(W.tr,58,y+16,r[0],{fs:15,wt:700,fill:"#1d4ed8"});txt(W.tr,58,y+36,r[1],{fs:12.5,fill:MUTE})});
W.tr1=TX(300,400,"The papers report roughly 2 to 3 times faster decoding on their models.",{fs:13});
/* 6: recap */
W.r0=G();txt(W.r0,300,60,"Passes over the big model for the 8 tokens",{fs:14,wt:700,a:"middle"});
[["alone",8,"#4b4339"],["with drafts",2,"#cfe5b4"]].forEach((r,i)=>{const y=90+i*70;txt(W.r0,40,y+26,r[0],{fs:14,wt:700});for(let k=0;k<r[1];k++)RC(W.r0,150+k*50,y+4,44,34,r[2],{stroke:EDGE,sw:1.6,rx:6})});
W.r1=PL(300,260,"draft guesses, big model checks, keep what matches",{fs:14,icon:"zap",...INP});
W.r2=PL(300,330,"same text, fewer slow passes",{fs:15,icon:"check",...OKP});
W.r3=TX(300,390,"2 passes assumes the second round of guesses is all right too.",{fs:12.5});
fin()}
const STEPS=[
tl=>{tl.to(W.s0,{autoAlpha:1,duration:.5},.3);show(tl,W.t0,3);show(tl,W.t0b,4)},
tl=>{clear(tl);show(tl,W.dp,.3);show(tl,W.bp,.7);tl.set(W.da,{autoAlpha:1},1);tl.to(W.dc.children,{autoAlpha:1,duration:0},0);tl.to(W.da,{autoAlpha:1,duration:.4},1.0);tl.to(W.dc,{autoAlpha:1,duration:.5},1.6);[W.dn,W.dn2,W.dn3].forEach((e,i)=>show(tl,e,2.6+i*1))},
tl=>{clear(tl,[W.dp,W.bp,W.dc,W.vf,W.vb,W.vl,W.vk,W.vn,W.vn2]);tl.to(W.dc,{y:180,duration:.5},.3);tl.to(W.vf,{autoAlpha:0},0);tl.set(W.vf,{autoAlpha:0},0);tl.to(W.dc,{autoAlpha:0,duration:.01},.9);tl.set(W.dc,{y:0},.95);tl.to(W.vf,{autoAlpha:1,duration:.3},.9);show(tl,W.vb,1.3);tl.to(W.vl,{autoAlpha:1,duration:.5},1.9);W.vk.forEach((k,i)=>show(tl,k,3+i*.5));show(tl,W.vn,5.2);show(tl,W.vn2,5.9)},
tl=>{clear(tl,[W.ar]);tl.to(W.ar,{autoAlpha:1,duration:.5},.5);[W.ar1,W.ar2,W.ar3].forEach((e,i)=>show(tl,e,3+i*1))},
tl=>{clear(tl,[W.ac]);tl.to(W.ac,{autoAlpha:1,duration:.5},.5);[W.ac1,W.ac2,W.ac3].forEach((e,i)=>show(tl,e,3+i*1))},
tl=>{clear(tl,[W.tr]);tl.to(W.tr,{autoAlpha:1,duration:.5},.5);show(tl,W.tr1,3.5)},
tl=>{clear(tl);tl.to(W.r0,{autoAlpha:1,duration:.5},.4);show(tl,W.r1,2);show(tl,W.r2,3);show(tl,W.r3,4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is a big model slow at writing?",h:"One slow pass for every token",b:`<p>The big model finishes "The capital of France is" with <b>Paris, a city on the Seine.</b> That is 8 tokens, and each needs a full pass over all the weights.</p><p>Each pass must wait for the one before it. Could a cheaper model do some of the work?</p>`,k:"Normal decoding makes one token per slow pass."},
{t:"Draft",tag:"STEP 1",q:"Who can guess ahead cheaply?",h:"A small draft model guesses",b:`<p>A <b>draft model</b> is a much smaller model, fast but less accurate. It guesses the next 4 tokens: Paris, comma, a, town.</p><p>These are only guesses, not yet part of the answer.</p>`,k:"A small model drafts several tokens quickly.",f:"The guesses are an example."},
{t:"Verify",tag:"STEP 2",q:"How do we trust the guesses?",h:"The big model checks them all at once",b:`<p>The big model reads the 4 guessed tokens in one pass, the way it reads a prompt, and says what it would have written at each position.</p><p>It agrees with Paris, comma and "a", but would write "city", not "town".</p>`,k:"Checking many tokens in one pass costs about one token's time."},
{t:"Accept",tag:"STEP 3",q:"What do we keep?",h:"Keep the correct start, fix the first miss",b:`<p>We keep guesses up to the first mismatch and take the big model's own token there. This round gives 3 kept guesses plus "city": 4 tokens from one big pass.</p><p>A sampling rule makes the result match what the big model alone would produce.</p>`,k:"Wrong guesses cost time, not quality.",f:"With random sampling the check uses rejection sampling, described in the two papers below."},
{t:"Rate",tag:"STEP 4",q:"When does this pay off?",h:"It depends on the acceptance rate",b:`<p>The <b>acceptance rate</b> is how often the big model agrees with a guess. With 4 guesses, a 50% rate gives about 1.9 tokens per big pass, 70% gives 2.8 and 90% gives 4.1.</p><p>The more the draft writes like the big model, the more you gain.</p>`,k:"Tokens per big pass rise with the acceptance rate.",f:"Rates are examples. The formula ignores the time spent in the draft model."},
{t:"Costs",tag:"STEP 5",q:"What is the catch?",h:"Extra memory and a good draft",b:`<p>Both models must sit on the GPU with their own KV caches. If the GPU is already busy with large batches, there is less spare compute to spend on checking guesses.</p><p>Papers report roughly 2 to 3 times faster decoding on their setups.</p>`,k:"Great when the GPU waits on memory; weaker when it is already full.",f:"Speed-ups differ by model, draft and traffic. Measure your own."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to our sentence?",h:"Fewer slow passes, same text",b:`<p>The draft guesses, the big model checks, and the matching start is kept. Our 8 tokens needed about 2 big passes instead of 8, if the second round of guesses is also right.</p><p>The text is the same one the big model would have written.</p>`,k:"Draft cheaply, verify in parallel."}];
const LEARN=["Why decoding is slow","What a draft model is","How verification works","What is kept","What the acceptance rate does","What speculative decoding needs"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["A small model guesses tokens and the big model checks them in one pass",1,"Right. Accepted guesses save slow passes."],["The big model is replaced by the small model",0,"No. The big model still decides every token."],["The model skips the checking step to save time",0,"No. Checking is what keeps the quality."]];

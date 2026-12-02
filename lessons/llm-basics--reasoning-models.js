let ALL;
const R=e=>{ALL.push(e);return e};
const P=(text,o,x,y)=>{const g=pill(svg,text,o);S(g,{x,y});g.px=x;g.py=y;ALL.push(g);return g};
const shw=(tl,g,at)=>inn(tl,g,at,{x:g.px,y0:g.py});
const clr=(tl,keep=[],at=0)=>out(tl,ALL.filter(e=>!keep.flat().includes(e)),at);
const T=(x,y,s,o={})=>R(txt(svg,x,y,s,o));
const TL=(x,y,lines,o={})=>lines.map((s,i)=>T(x,y+i*(o.lh||21),s,o));
const RC=(x,y,w,h,fill,o={})=>R(mk("rect",{x,y,width:w,height:h,rx:o.rx??6,fill,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},svg));
const LN=(x1,y1,x2,y2,o={})=>R(mk("line",{x1,y1,x2,y2,stroke:o.stroke||EDGE,"stroke-width":o.sw||2,...(o.dash?{"stroke-dasharray":"6 4"}:{})},svg));
const AR=(x1,y1,x2,y2,o={})=>R(arrow(svg,x1,y1,x2,y2,o));
const G=()=>R(mk("g",{},svg));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const AM={fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"},MD={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},BL={fill:BLUE,stroke:"#1d4ed8",tc:"#1e3a8a",ic:"#1d4ed8"};
const fmt=v=>Math.round(v).toLocaleString("en-US");
const showAll=(tl,els,at,gap=.3)=>els.forEach((e,i)=>inn(tl,e,at+i*gap));
const TCOL=["#dbe7ff","#e6f1dc","#fde9d6","#e4dcf7","#fde68a","#d9ecc6","#fbe3b8"];
const chipRow=(items,cy,fs=15,x0)=>{const ws=items.map(s=>s.length*fs*.6+22),gap=6,tot=ws.reduce((a,b)=>a+b,0)+gap*(items.length-1);let x=x0===undefined?300-tot/2:x0;const g=G();items.forEach((s,i)=>{mk("rect",{x,y:cy-18,width:ws[i],height:36,rx:8,fill:TCOL[i%7],stroke:EDGE,"stroke-width":1.8},g);txt(g,x+ws[i]/2,cy+5,s,{fs,wt:700,a:"middle"});x+=ws[i]+gap});return g};
const IC=(g,name,x,y,sz=20,col)=>{const e=iconEl(name,sz);e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("color",col||TXT);g.appendChild(e);return e};
const BAR=(g,x,y,w,v,max,fill,h=18)=>{mk("rect",{x,y,width:w,height:h,rx:5,fill:"#e8dfd2"},g);return mk("rect",{x,y,width:Math.max(1,w*v/max),height:h,rx:5,fill},g)};
/* Running example: a train leaves at 9:40, trip takes 2 h 35 min. Answer 12:15. Token counts and times are examples. */
function buildWorld(){resetWorld();ALL=[];
const Q=(g,label)=>{box(g,60,70,480,70);txt(g,76,94,label,{fs:12,fill:MUTE,wt:600});txt(g,76,114,"A train leaves at 9:40. The trip takes 2 h 35 min.",{fs:13.5,wt:600});txt(g,76,132,"When does it arrive?",{fs:13.5,wt:600})};
/* 0 problem */
W.u0=G();Q(W.u0,"Question");
W.m0=G();box(W.m0,60,166,480,80,{fill:"#4b4339"});txt(W.m0,76,190,"Standard model answers at once",{fs:12,fill:"#d8cfc2",wt:600});txt(W.m0,76,224,"12:05",{fs:20,wt:700,fill:"#fffaf3"});
W.x0=P("wrong: it guessed in one go (correct is 12:15)",{fs:13.5,icon:"x",...NO},300,296);
W.n0=T(300,356,"The model writes one token at a time and commits to each.",{fs:12.5,fill:MUTE,a:"middle"});
W.n0b=T(300,378,"With no room to work things out, multi-step questions go wrong.",{fs:12.5,fill:MUTE,a:"middle"});
W.n0c=T(300,400,"What if it could write its working first?",{fs:12.5,fill:MUTE,a:"middle",wt:600});
/* 1 thinking */
W.u1=G();box(W.u1,60,70,480,44);txt(W.u1,76,98,"Question: 9:40 train, 2 h 35 min trip. Arrival time?",{fs:12,wt:600});
W.a1=AR(300,118,300,138);
W.th1=G();box(W.th1,60,142,480,170,{fill:"#eef3ff",stroke:"#1d4ed8"});IC(W.th1,"brain",76,154,20,"#1d4ed8");txt(W.th1,106,170,"Thinking (written before the answer)",{fs:12.5,fill:"#1e3a8a",wt:700});
W.tl1=["9:40 + 2 h = 11:40","11:40 + 35 min = 12:15","check: 12:15 - 9:40 = 2 h 35 min. Yes."].map((s,i)=>{const g=G();txt(g,76,212+i*32,s,{fs:14,wt:600});return g});
W.a1b=AR(300,316,300,336);
W.ans1=P("Answer: 12:15",{fs:16,icon:"check",...OK},300,370);
W.n1=T(300,424,"A reasoning model first writes its working, then the answer.",{fs:12.5,fill:MUTE,a:"middle"});
W.n1b=T(300,446,"Providers differ in how much of the thinking you can see.",{fs:12.5,fill:MUTE,a:"middle"});
/* 2 training */
const LP=[["1  Try a problem",40,90,"file-text"],["2  Think, then answer",320,90,"brain"],["3  Check the answer",320,200,"circle-check"],["4  Reward if correct",40,200,"coins"]];
W.l2=LP.map(l=>{const g=G();box(g,l[1],l[2],240,70);IC(g,l[3],l[1]+12,l[2]+24,22);txt(g,l[1]+44,l[2]+31,l[0].slice(3),{fs:13.5,wt:700});txt(g,l[1]+44,l[2]+52,"step "+l[0][0],{fs:12,fill:MUTE});return g});
W.la2=[AR(280,125,320,125),AR(440,160,440,200),AR(320,235,280,235),AR(160,200,160,160)];
W.m2=G();box(W.m2,40,320,520,86);txt(W.m2,56,346,"Problems with answers that can be checked automatically",{fs:12,fill:MUTE,wt:600});
W.m2c=["maths","code with tests","logic puzzles"].map((s,i)=>P(s,{fs:13,...AM},120+i*180,382));
W.n2=T(300,442,"Thinking that leads to correct answers gets reinforced, so the model",{fs:12.5,fill:MUTE,a:"middle"});
W.n2b=T(300,464,"learns to work step by step. Covered in the RLVR and GRPO lessons.",{fs:12.5,fill:MUTE,a:"middle"});
/* 3 tokens and cost */
W.c3=G();box(W.c3,40,70,520,230);txt(W.c3,56,96,"Tokens produced for our question (example numbers)",{fs:12,fill:MUTE,wt:600});
txt(W.c3,56,126,"Standard",{fs:14,wt:700});txt(W.c3,56,198,"Reasoning",{fs:14,wt:700});
W.b3=[[128,0,20,"#b45309"],[200,600,20,"#1d4ed8"]].map(r=>{const y=r[0];const th=mk("rect",{x:56,y:y+6,width:0,height:20,rx:5,fill:"#1d4ed8"},W.c3);const an=mk("rect",{x:56,y:y+6,width:0,height:20,rx:5,fill:GOOD},W.c3);const t=txt(W.c3,544,y+22,"0",{fs:14,wt:700,a:"end"});return{th,an,t,th_n:r[1],an_n:r[2]}});
txt(W.c3,56,268,"blue: thinking tokens",{fs:12,fill:"#1d4ed8",wt:700});txt(W.c3,250,268,"green: answer tokens",{fs:12,fill:"#2c4a17",wt:700});
W.p3=P("thinking tokens are usually billed as output tokens",{fs:13,icon:"coins",...AM},300,340);
W.n3=T(300,392,"Long thinking means a higher cost per question and a longer wait.",{fs:12.5,fill:MUTE,a:"middle"});
W.n3b=T(300,414,"Counts are examples; real questions vary a lot.",{fs:12.5,fill:MUTE,a:"middle"});
/* 4 time and errors */
W.c4=G();box(W.c4,40,70,520,170);txt(W.c4,56,96,"Time to a complete answer (example)",{fs:12,fill:MUTE,wt:600});
txt(W.c4,56,140,"Standard",{fs:14,wt:700});txt(W.c4,56,196,"Reasoning",{fs:14,wt:700});
W.t4=[[128,1,"1 s","#b45309"],[184,12,"12 s","#1d4ed8"]].map(r=>{const f=mk("rect",{x:170,y:r[0]+6,width:0,height:20,rx:5,fill:r[3]},W.c4);const t=txt(W.c4,544,r[0]+22,r[2],{fs:14,wt:700,a:"end"});t.style&&0;return{f,t,w:Math.max(8,300*r[1]/12)}});
W.p4=P("more steps help, but it can still be wrong",{fs:13.5,icon:"circle-help",...NO},300,290);
W.n4=T(300,340,"Thinking raises accuracy on many multi-step tasks. It does not",{fs:12.5,fill:MUTE,a:"middle"});
W.n4b=T(300,362,"guarantee a correct answer, so check results that matter.",{fs:12.5,fill:MUTE,a:"middle"});
/* 5 when to use */
W.w5=G();
box(W.w5,40,70,250,300,{fill:"#eef7e4",stroke:GOOD});box(W.w5,310,70,250,300,{fill:"#fdf0e6",stroke:BAD});
txt(W.w5,56,98,"Use for",{fs:15,wt:700,fill:"#2c4a17"});txt(W.w5,326,98,"Skip for",{fs:15,wt:700,fill:BAD});
["maths and logic","multi-step planning","hard code problems","analysing long tricky cases"].forEach((s,i)=>{txt(W.w5,56,138+i*52,s,{fs:12.5,wt:600});IC(W.w5,"check",264,124+i*52,16,GOOD)});
["simple lookups","rewriting or summarising","chit-chat","instant replies needed"].forEach((s,i)=>{txt(W.w5,326,138+i*52,s,{fs:12.5,wt:600});IC(W.w5,"x",534,124+i*52,16,BAD)});
W.n5=T(300,414,"Start with a standard model; move up only where it fails.",{fs:12.5,fill:MUTE,a:"middle"});
W.n5b=T(300,436,"The thinking amount is often adjustable (Reasoning effort lesson).",{fs:12.5,fill:MUTE,a:"middle"});
/* 6 solved */
W.u6=G();Q(W.u6,"Question");
W.m6=G();box(W.m6,60,166,480,80,{fill:"#4b4339"});txt(W.m6,76,190,"Reasoning model",{fs:12,fill:"#d8cfc2",wt:600});txt(W.m6,76,224,"12:15",{fs:20,wt:700,fill:"#fffaf3"});
W.ok6=P("correct, after thinking it through",{fs:14,icon:"check",...OK},300,294);
W.r6=["question","think","answer"].map((t,i)=>P(t,{fs:13,...BL},140+i*160,356));
W.ra6=[0,1].map(i=>AR(200+i*160,356,230+i*160,356));
W.n6=T(300,414,"Extra tokens spent on thinking buy better answers on hard questions.",{fs:12.5,fill:MUTE,a:"middle",wt:600});
hid(ALL);
}
const STEPS=[
tl=>{inn(tl,W.u0,.3);inn(tl,W.m0,1.4);shw(tl,W.x0,3);inn(tl,W.n0,4.4);inn(tl,W.n0b,4.9);inn(tl,W.n0c,5.8)},
tl=>{clr(tl,[]);inn(tl,W.u1,.3);tl.to(W.a1,{autoAlpha:1,duration:.3},.9);inn(tl,W.th1,1.2);W.tl1.forEach((g,i)=>inn(tl,g,2.2+i*1));tl.to(W.a1b,{autoAlpha:1,duration:.3},5.3);shw(tl,W.ans1,5.6);inn(tl,W.n1,6.6);inn(tl,W.n1b,7)},
tl=>{clr(tl,[]);W.l2.forEach((g,i)=>{inn(tl,g,.3+i*.8);tl.to(W.la2[i],{autoAlpha:1,duration:.3},.9+i*.8)});inn(tl,W.m2,4);W.m2c.forEach((g,i)=>shw(tl,g,4.4+i*.3));inn(tl,W.n2,5.8);inn(tl,W.n2b,6.2)},
tl=>{clr(tl,[]);inn(tl,W.c3,.3);W.b3.forEach((b,i)=>{const at=1+i*1.4;tl.to(b.th,{attr:{width:400*b.th_n/600},duration:.9,ease:"power2.out"},at);tl.fromTo(b.an,{attr:{x:56+400*b.th_n/600,width:0}},{attr:{x:56+400*b.th_n/600,width:Math.max(6,400*b.an_n/600)},duration:.4},at+.9);count(tl,b.t,0,b.th_n+b.an_n,at,1.2,fmt)});shw(tl,W.p3,4.2);inn(tl,W.n3,5.2);inn(tl,W.n3b,5.6)},
tl=>{clr(tl,[]);inn(tl,W.c4,.3);W.t4.forEach((b,i)=>tl.to(b.f,{attr:{width:b.w},duration:.8,ease:"power2.out"},1+i*1.2));shw(tl,W.p4,3.8);inn(tl,W.n4,4.8);inn(tl,W.n4b,5.2)},
tl=>{clr(tl,[]);inn(tl,W.w5,.3);inn(tl,W.n5,3);inn(tl,W.n5b,3.5)},
tl=>{clr(tl,[]);inn(tl,W.u6,.3);inn(tl,W.m6,1.2);shw(tl,W.ok6,2.4);W.r6.forEach((g,i)=>{shw(tl,g,3.2+i*.4);if(i<2)tl.to(W.ra6[i],{autoAlpha:1,duration:.3},3.5+i*.4)});inn(tl,W.n6,5.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why do quick answers fail on multi-step questions?",h:"A fast guess misses the working",b:`<p>A train leaves at 9:40 and the trip takes 2 h 35 min. A standard model answers <b>12:05</b> at once. The right answer is 12:15.</p><p>It produces the answer one token at a time and writes no working first, so it has little room to work the steps out.</p>`,k:"Without working, multi-step questions are easy to get wrong.",f:"The wrong answer is an example of the kind of slip that happens, not a measured result."},
{t:"Thinking",tag:"STEP 1",q:"What if it writes its working first?",h:"Think first, then answer",b:`<p>A <b>reasoning model</b> writes out a chain of steps before it answers: 9:40 plus 2 h is 11:40, plus 35 min is 12:15, and a check agrees.</p><p>Each written step becomes context for the next one, so the final answer rests on its own working.</p>`,k:"A reasoning model spends tokens on working before it commits.",f:"Whether and how much of the thinking is shown to you depends on the provider."},
{t:"Training",tag:"STEP 2",q:"How does a model learn to think like that?",h:"Practise on problems with checkable answers",b:`<p>Training gives the model problems whose answers can be checked automatically, such as maths and code with tests. It thinks, answers, and gets a reward when the answer is correct.</p><p>Thinking that leads to right answers is reinforced.</p>`,k:"Reward for correct answers teaches useful step-by-step thinking.",f:"Labs differ in the details. The DeepSeek-R1 paper describes one openly published approach."},
{t:"Cost",tag:"STEP 3",q:"What does thinking cost?",h:"Thinking tokens are tokens you pay for",b:`<p>The thinking is made of tokens, and they are usually billed like output tokens. A 20-token answer may be preceded by hundreds of thinking tokens.</p><p>So reasoning models cost more per question and add waiting time.</p>`,k:"More thinking tokens mean more cost and more delay.",f:"The 600 and 20 tokens are example numbers, not measurements."},
{t:"Limits",tag:"STEP 4",q:"Is the answer now always right?",h:"Slower, and still fallible",b:`<p>Thinking takes time: in our example 12 seconds instead of 1. It helps on many multi-step tasks, but the model can still make a wrong step.</p><p>Check results that matter.</p>`,k:"Thinking raises the odds of a right answer; it does not guarantee one.",f:"The times are examples. Real latency depends on the model and the question."},
{t:"When to use",tag:"STEP 5",q:"When is it worth it?",h:"Use it where steps matter",b:`<p>Use reasoning models for maths, logic, planning, hard code and tricky multi-part cases. Skip them for simple lookups, rewriting, chat or anything that needs an instant reply.</p><p>Start cheap and move up only where the cheap model fails.</p>`,k:"Match the model to the task: thinking costs, so spend it where it pays."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What happens to our train question now?",h:"12:15, worked out",b:`<p>The reasoning model works through the steps and answers <b>12:15</b>, which is correct.</p><p>The price was extra thinking tokens and a few more seconds. Spending more compute at answer time is the topic of <i>Test-time compute</i>.</p>`,k:"Question, think, answer: better results on hard questions for more tokens."}];
const LEARN=["Why quick answers slip","What thinking before answering is","How reasoning is trained","Why thinking costs tokens","Its limits","When to use it"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It writes out its steps first, which costs extra tokens and time",1,"Right. Working first improves hard answers at a price."],["It looks the answer up on the web",0,"No. The thinking is the model's own written working, not a search."],["It is guaranteed to be correct",0,"No. It can still take a wrong step, so check what matters."]];

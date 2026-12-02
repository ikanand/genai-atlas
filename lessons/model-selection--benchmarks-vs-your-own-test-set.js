/* Running example: Lumen, a team that extracts due dates from invoice scans. All scores are made-up examples. */
const DK="#4b4339",CR="#fffaf3",MCc={X:"#4b6cb7",Y:"#3f7a22",Z:"#b4561c"};
function hbar(p,y,label,v,max,col,x0=210,w=270){txt(p,60,y+5,label,{fs:14,wt:700});mk("rect",{x:x0,y,width:w,height:22,rx:6,fill:"#e8dfd2",transform:"translate(0,-11)"},p);const f=mk("rect",{x:x0,y:y-11,width:0,height:22,rx:6,fill:col},p);const t=txt(p,540,y+6,"0%",{fs:17,wt:700,a:"end"});return{f,t,v,w:w*v/max}}
function growBars(tl,bs,at0,gap=.8){bs.forEach((b,i)=>{const at=at0+i*gap;tl.to(b.f,{attr:{width:b.w},duration:.8,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.8,v=>Math.round(v)+"%")})}
function buildWorld(){resetWorld();
/* 0 problem */
W.task=pill(svg,"Task: read the due date from invoice scans",{fs:15,icon:"receipt",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.task,{x:300,y:70});
W.k1=mk("g",{},svg);box(W.k1,40,130,240,200,{fill:"#e4f0d4"});txt(W.k1,160,170,"Public benchmark",{fs:14,a:"middle",fill:MUTE,wt:600});txt(W.k1,160,246,"92%",{fs:52,wt:700,a:"middle",fill:GOOD});txt(W.k1,160,290,"Model X's published score",{fs:12.5,a:"middle",fill:MUTE});txt(W.k1,160,312,"(example)",{fs:12.5,a:"middle",fill:MUTE});
W.k2=mk("g",{},svg);mk("rect",{x:320,y:130,width:240,height:200,rx:12,fill:PAPER,stroke:EDGE,"stroke-width":1.8,"stroke-dasharray":"7 5"},W.k2);txt(W.k2,440,170,"Our invoices",{fs:14,a:"middle",fill:MUTE,wt:600});txt(W.k2,440,246,"not tested",{fs:24,wt:700,a:"middle",fill:MUTE});txt(W.k2,440,290,"We have no number yet",{fs:12.5,a:"middle",fill:MUTE});
W.q0=txt(svg,300,390,"A high public score looks reassuring.",{fs:15,wt:700,a:"middle"});W.q1=txt(svg,300,420,"That number may not predict our invoices.",{fs:13.5,fill:MUTE,a:"middle"});
/* 1 what benchmarks measure */
const FB=[["Fixed questions","with known answers","list-checks"],["Model answers","every question","brain"],["Marked against","the answer key","check-check"]];
W.fb=FB.map((f,i)=>{const g=mk("g",{},svg);box(g,0,0,160,100,{fill:i==1?DK:PAPER});txt(g,80,44,f[0],{fs:14,wt:700,a:"middle",fill:i==1?CR:TXT});txt(g,80,68,f[1],{fs:12.5,a:"middle",fill:i==1?"#d9cfc1":MUTE});S(g,{x:30+i*200,y:130});return g});
W.fa=[arrow(svg,192,180,226,180),arrow(svg,392,180,426,180)];
W.fs=pill(svg,"score = share answered correctly",{fs:15,icon:"percent",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.fs,{x:300,y:300});
W.fn=[txt(svg,300,360,"A benchmark is a fixed set of questions with known answers,",{fs:13.5,fill:MUTE,a:"middle"}),txt(svg,300,384,"so any model can be scored the same way.",{fs:13.5,fill:MUTE,a:"middle"}),txt(svg,300,424,"One well-known example asks questions from 57 subjects.",{fs:13,fill:MUTE,a:"middle"})];
/* 2 gap */
W.gp=panel(svg,40,100,520,190,"Same model, two tests (example scores)","bar-chart-3");
W.gb=[hbar(W.gp,170,"Benchmark",92,100,"#4b6cb7"),hbar(W.gp,230,"Our invoices",61,100,"#b4561c")];
W.gt=mk("g",{},svg);box(W.gt,40,320,520,120,{flat:1});txt(W.gt,60,352,"Benchmark: general knowledge and reasoning questions",{fs:13.5});txt(W.gt,60,380,"Our job: messy scans, odd layouts, our own wording",{fs:13.5,wt:700});txt(W.gt,60,414,"Different skills, so the score does not carry over.",{fs:13,fill:MUTE});
W.gn=txt(svg,300,480,"A public score shows general ability, not fit for your task.",{fs:13.5,fill:MUTE,a:"middle",wt:600});
/* 3 contamination */
W.tp=panel(svg,40,100,250,190,"Training data","database");
W.tr=[0,1,2,3].map(i=>{const y=152+i*24;return mk("rect",{x:58,y,width:[190,150,200,120][i],height:12,rx:4,fill:"#d9cfc1"},W.tp)});
W.th=mk("g",{},W.tp);mk("rect",{x:54,y:252,width:218,height:28,rx:6,fill:AMBER,stroke:"#b4561c","stroke-width":1.5},W.th);txt(W.th,163,271,"benchmark Q + answer",{fs:12.5,a:"middle",fill:"#7a3410",wt:700});
W.tm=pill(svg,"Model",{fs:17,icon:"brain",fill:DK,stroke:EDGE,tc:CR,ic:CR});S(W.tm,{x:430,y:195});W.ta=arrow(svg,292,195,376,195);
W.tl_=txt(svg,430,250,"memorised the answer",{fs:12.5,a:"middle",fill:BAD,wt:700});
W.cp=panel(svg,40,320,520,140,"Score on the benchmark (example)","clipboard-check");
W.cb=[hbar(W.cp,392,"Original Qs",92,100,"#4b6cb7",190,290),hbar(W.cp,430,"Fresh Qs",78,100,"#b4561c",190,290)];
W.cn=txt(svg,300,500,"This is contamination: test questions leaked into training data.",{fs:13,fill:MUTE,a:"middle"});W.cn2=txt(svg,300,524,"The score is inflated, and for closed models it is hard to check.",{fs:13,fill:MUTE,a:"middle"});
/* 4 build own */
W.sp=panel(svg,40,100,520,300,"Our test set: 12 of 100 invoices (example)","table-2");
const CL=["normal","normal","normal","normal","normal","normal","no date","blurry scan","other language","two dates","handwritten","rotated page"];
W.cells=CL.map((c,i)=>{const col=i%4,row=Math.floor(i/4);const g=mk("g",{},W.sp);const edge=i>=6;mk("rect",{x:56+col*125,y:150+row*78,width:113,height:62,rx:8,fill:edge?AMBER:"#dbe7ff",stroke:EDGE,"stroke-width":1.4},g);txt(g,56+col*125+56,150+row*78+28,c,{fs:12,wt:700,a:"middle",fill:edge?"#7a3410":TXT});txt(g,56+col*125+56,150+row*78+48,"→ due date",{fs:11.5,a:"middle",fill:MUTE});return g});
W.sn=[txt(svg,300,440,"Real invoices, each with the right answer written by a person.",{fs:13,fill:MUTE,a:"middle"}),txt(svg,300,464,"Include awkward cases (amber). Keep it apart from prompt examples.",{fs:13,fill:MUTE,a:"middle"}),txt(svg,300,488,"A few dozen to a few hundred examples is a normal start.",{fs:13,fill:MUTE,a:"middle"})];
/* 5 ranking */
W.rp=panel(svg,40,100,520,300,"Rank of three models (example scores)","arrow-left-right");
txt(W.rp,150,160,"Public benchmark",{fs:12.5,fill:MUTE,wt:600,a:"middle"});txt(W.rp,450,160,"Our test set",{fs:12.5,fill:MUTE,wt:600,a:"middle"});
const RK=[["X",92,61,0,1],["Y",88,74,1,0],["Z",80,58,2,2]];
const ry=r=>205+r*70;
W.rl=RK.map(r=>mk("line",{x1:215,y1:ry(r[3]),x2:385,y2:ry(r[4]),stroke:MCc[r[0]],"stroke-width":4},svg));
W.rpl=RK.map(r=>{const g=pill(svg,"Model "+r[0]+" "+r[1]+"%",{fs:13.5,fill:PAPER,stroke:MCc[r[0]],w:130});S(g,{x:150,y:ry(r[3])});return g});
W.rpr=RK.map(r=>{const g=pill(svg,"Model "+r[0]+" "+r[2]+"%",{fs:13.5,fill:PAPER,stroke:MCc[r[0]],w:130});S(g,{x:450,y:ry(r[4])});return g});
W.rn=[txt(svg,300,440,"The best public score is not the best on our invoices.",{fs:13.5,fill:TXT,a:"middle",wt:700}),txt(svg,300,466,"Only our own examples can tell us which model fits.",{fs:13,fill:MUTE,a:"middle"})];
/* 6 solved */
W.v=panel(svg,40,100,520,250,"Lumen's decision","check-circle",{head:"#cfe5b4"});
txt(W.v,60,176,"Benchmark winner: Model X (92%)",{fs:14.5});txt(W.v,60,206,"Our test set winner: Model Y (74%)",{fs:14.5,wt:700});
mk("line",{x1:56,y1:228,x2:544,y2:228,stroke:EDGE,"stroke-width":1.2},W.v);txt(W.v,60,258,"Keep the test set. Re-run it when:",{fs:14,wt:700});
["we try a new model","we change the prompt","a provider updates a model"].forEach((s,i)=>txt(W.v,76,288+i*24,"→ "+s,{fs:13.5}));
W.vp=pill(svg,"Choose Model Y",{fs:17,icon:"badge-check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.vp,{x:300,y:410});
W.vn=txt(svg,300,462,"Public scores help build a shortlist.",{fs:13,fill:MUTE,a:"middle"});W.vn2=txt(svg,300,486,"Your own test set makes the final call.",{fs:13,fill:MUTE,a:"middle",wt:700});
hid(W.task,W.k1,W.k2,W.q0,W.q1,...W.fb,...W.fa,W.fs,...W.fn,W.gp,W.gt,W.gn,W.tp,W.tm,W.ta,W.tl_,W.cp,W.cn,W.cn2,W.sp,...W.sn,W.rp,...W.rl,...W.rpl,...W.rpr,...W.rn,W.v,W.vp,W.vn,W.vn2);
S(W.cells,{autoAlpha:0});
}
const STEPS=[
tl=>{inn(tl,W.task,.3,{x:300,y0:70});inn(tl,W.k1,1.2);inn(tl,W.k2,2.2);inn(tl,W.q0,3.4);inn(tl,W.q1,4.2)},
tl=>{out(tl,[W.task,W.k1,W.k2,W.q0,W.q1],0,.4);W.fb.forEach((g,i)=>inn(tl,g,.6+i*.8,{x:30+i*200,y0:130}));W.fa.forEach((a,i)=>draw(tl,a,1.2+i*.8,.4));count(tl,W.fs.querySelector("text"),0,92,3.4,.8,v=>"score = "+Math.round(v)+"% answered correctly");inn(tl,W.fs,3.2,{x:300,y0:300});W.fn.forEach((t,i)=>inn(tl,t,4.2+i*.5))},
tl=>{out(tl,[...W.fb,...W.fa,W.fs,...W.fn],0,.4);tl.to(W.gp,{autoAlpha:1,duration:.5},.5);growBars(tl,W.gb,1.2,1);inn(tl,W.gt,3.4);inn(tl,W.gn,4.4)},
tl=>{out(tl,[W.gp,W.gt,W.gn],0,.4);tl.to(W.tp,{autoAlpha:1,duration:.5},.5);draw(tl,W.ta,1.4,.5);tl.to(W.tm,{autoAlpha:1,duration:.4},1.6);inn(tl,W.tl_,2.2);tl.to(W.cp,{autoAlpha:1,duration:.5},2.8);growBars(tl,W.cb,3.4,.9);inn(tl,W.cn,5.2);inn(tl,W.cn2,5.6)},
tl=>{out(tl,[W.tp,W.tm,W.ta,W.tl_,W.cp,W.cn,W.cn2],0,.4);tl.to(W.sp,{autoAlpha:1,duration:.5},.5);tl.to(W.cells,{autoAlpha:1,duration:.3,stagger:.15},1);W.sn.forEach((t,i)=>inn(tl,t,3.2+i*.5))},
tl=>{out(tl,[W.sp,...W.cells,...W.sn],0,.4);tl.to(W.rp,{autoAlpha:1,duration:.5},.5);W.rpl.forEach((g,i)=>inn(tl,g,1+i*.3,{x:150,y0:[205,275,345][i]}));tl.to(W.rl,{autoAlpha:1,duration:.5},2.4);W.rpr.forEach((g,i)=>inn(tl,g,2.8+i*.3,{x:450,y0:[275,205,345][i]}));W.rn.forEach((t,i)=>inn(tl,t,4.2+i*.5))},
tl=>{out(tl,[W.rp,...W.rl,...W.rpl,...W.rpr,...W.rn],0,.4);tl.to(W.v,{autoAlpha:1,duration:.5},.5);inn(tl,W.vp,1.8,{x:300,y0:410});inn(tl,W.vn,2.6);inn(tl,W.vn2,3.1)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Lumen needs a model to read invoice due dates. Model X scores 92% on a public benchmark. Is that enough?",h:"A high score on someone else's test",b:`<p>Lumen's task is to read the due date from invoice scans. A candidate, Model X, has a published score of 92%.</p><p>That number looks great. But it comes from a test Lumen did not write.</p>`,k:"A published score does not tell you how a model does on your task.",f:"All scores in this lesson are made-up examples."},
{t:"Benchmark",tag:"STEP 1",q:"What does a benchmark measure?",h:"Fixed questions, known answers",b:`<p>A <b>benchmark</b> is a fixed set of questions with known answers. Each model answers them, and the answers are marked against the key.</p><p>The score is the share answered correctly. It lets anyone compare models the same way.</p>`,k:"Benchmarks make models comparable on the same questions.",f:"MMLU is one well-known example, with questions from 57 subjects."},
{t:"The gap",tag:"STEP 2",q:"Why isn't 92% enough?",h:"General ability is not your task",b:`<p>The benchmark tests general knowledge and reasoning. Lumen's job is messy scans, odd layouts and its own wording.</p><p>On Lumen's invoices the same model might score far lower. The two tests ask for different skills.</p>`,k:"A public score shows general ability, not fit for your task.",f:"The 61% is an example, not a measured result."},
{t:"Contamination",tag:"STEP 3",q:"Can the public score even be trusted?",h:"The test may have leaked",b:`<p>Models learn from huge piles of scraped text. If benchmark questions and answers were in that text, the model may have memorised them.</p><p>This is <b>contamination</b>. The score is inflated, and fresh questions give a lower one.</p>`,k:"A leaked test measures memory, not skill.",f:"Researchers have found signs of this in some benchmarks, and it is hardest to check for closed models whose training data is not shared. Numbers here are examples."},
{t:"Your test set",tag:"STEP 4",q:"So what do we measure instead?",h:"Build a test set from your own data",b:`<p>Lumen collects real invoices and a person writes the right due date for each. That is its <b>test set</b>.</p><p>It includes awkward cases: no date, blurry scans, another language, two dates. Keep it separate from any examples you put in prompts.</p>`,k:"Real examples, correct answers, awkward cases included.",f:"Sizes vary by task. A few dozen to a few hundred examples is a common start."},
{t:"Compare",tag:"STEP 5",q:"Does the ranking change?",h:"Run every candidate on it",b:`<p>Lumen runs three models on its own test set. On the public benchmark, X is first and Y second.</p><p>On Lumen's invoices, Y is first and X second. The ranking flipped.</p>`,k:"The best model for the world is not always the best for you.",f:"Scores are examples."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So which model does Lumen choose?",h:"Benchmarks shortlist, your set decides",b:`<p>Lumen uses public scores to pick candidates, then picks Model Y because it wins on Lumen's own invoices.</p><p>It keeps the test set and runs it again whenever the model, the prompt or the provider's version changes.</p>`,k:"Shortlist with public scores. Decide with your own test set.",f:"All numbers are examples."}];
const LEARN=["Why a public score is not enough","What a benchmark measures","Why general ability is not task fit","What contamination is","How to build your own test set","Why the ranking can change"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Use public scores to shortlist, then decide on your own test set",1,"Right. Public scores narrow the field; your examples pick the winner."],["Trust the model with the highest public score",0,"No. The score may not match your task, and the test may have leaked."],["Skip testing because benchmarks are free",0,"No. Skipping tests means you find the problems in production."]];

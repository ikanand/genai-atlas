const ALL=[];
const reg=g=>{ALL.push(g);return g};
const card=(x,y,w,h,t,o={})=>{const g=reg(mk("g",{},svg));box(g,x,y,w,h,{fill:o.fill,flat:o.flat});if(t)txt(g,x+16,y+26,t,{fs:12,fill:MUTE,wt:600});return g};
const T=(x,y,s,o={})=>reg(txt(svg,x,y,s,{fs:13,fill:MUTE,a:"middle",...o}));
const P=(t,x,y,o)=>{const g=reg(pill(svg,t,o));S(g,{x,y});g._x=x;g._y=y;return g};
const A=(x1,y1,x2,y2,o)=>reg(arrow(svg,x1,y1,x2,y2,o));
const L=(p,x,y,arr,o={})=>arr.forEach((s,i)=>txt(p,x,y+i*(o.lh||24),s,{fs:o.fs||13.5,fill:o.fill,wt:o.wt,a:o.a}));
const show=(tl,els,at,gap=.4)=>[].concat(els).forEach((g,i)=>inn(tl,g,at+i*gap,{x:g._x,y0:g._y||0}));
const bar=(p,x,y,w,label,v,max,col)=>{txt(p,x,y-8,label,{fs:13.5,wt:700});mk("rect",{x,y,width:w,height:18,rx:5,fill:"#e8dfd2"},p);const f=mk("rect",{x,y,width:0,height:18,rx:5,fill:col},p);const t=txt(p,x+w,y-8,"0",{fs:14,wt:700,a:"end"});return{f,t,v,w:w*v/max}};
const grow=(tl,b,at,fmt=v=>Math.round(v))=>{tl.to(b.f,{attr:{width:b.w},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.7,fmt)};
const DK="#4b4339",CR="#fffaf3",GP="#cfe5b4",GT="#2c4a17",RP="#fde9d6";
const MODEL=(t,x,y,o={})=>P(t,x,y,{fs:o.fs||15,icon:o.icon||"brain",fill:DK,stroke:EDGE,tc:CR,ic:CR,w:o.w});
const BADP=(t,x,y,o={})=>P(t,x,y,{fs:o.fs||13.5,icon:"x",fill:RP,stroke:BAD,tc:BAD,ic:BAD,w:o.w});
const GOODP=(t,x,y,o={})=>P(t,x,y,{fs:o.fs||13.5,icon:"check",fill:GP,stroke:GOOD,tc:GT,ic:GOOD,w:o.w});
const INP=(t,x,y,o={})=>P(t,x,y,{fs:o.fs||14,icon:o.icon,fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410",w:o.w});
/* Running example: the model must write a function double(x) that returns x times 2. Tests: double(2) should be 4, double(5) should be 10. Percentages are illustrative. */
const G=[];
const code=(p,x,y,lines,o={})=>lines.forEach((s,i)=>txt(p,x+(s.match(/^ */)[0].length>0?24:0),y+i*26,s.trim(),{fs:14.5,wt:700,fill:o.fill}));
const pc=v=>Math.round(v)+"%";
function buildWorld(){resetWorld();
W.c0=card(40,50,520,110,"The model's attempt (example)");code(W.c0,60,100,["def double(x):","  return x + 2"]);
W.a0=A(300,164,300,184);W.rm=P("Reward model",300,208,{fs:14,icon:"scale",fill:"#dbe7ff",stroke:EDGE});W.a0b=A(300,232,300,252);W.sc=P("score 0.9: looks like good code",300,278,{fs:14,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});
W.x0=BADP("but double(5) gives 7, not 10",300,332,{fs:14});
W.n0=T(300,400,"A reward model only guesses, so it can be fooled.");W.n0b=T(300,424,"If the right answer can be checked, why guess?");
G[0]=[W.c0,W.a0,W.rm,W.a0b,W.sc,W.x0,W.n0,W.n0b];
/* 1 tests */
W.c1=card(40,50,520,250,"Run the tests");
[["test",60,"expected",250,"got",370,"result",470]].forEach(r=>[0,2,4,6].forEach(k=>txt(W.c1,r[k+1],100,r[k],{fs:12,fill:MUTE,wt:700})));
[["double(2)","4","4",1],["double(5)","10","7",0]].forEach((r,i)=>{const y=140+i*50;mk("rect",{x:56,y:y-20,width:488,height:40,rx:8,fill:i%2?"#f6efe3":"#fbf3e4"},W.c1);txt(W.c1,60,y+6,r[0],{fs:15,wt:700});txt(W.c1,250,y+6,r[1],{fs:15,wt:700});txt(W.c1,370,y+6,r[2],{fs:15,wt:700,fill:r[3]?GT:BAD});const p=pill(W.c1,r[3]?"pass":"fail",{fs:12.5,icon:r[3]?"check":"x",fill:r[3]?GP:RP,stroke:r[3]?GOOD:BAD,tc:r[3]?GT:BAD,ic:r[3]?GOOD:BAD});S(p,{x:490,y})});
mk("line",{x1:60,y1:222,x2:540,y2:222,stroke:EDGE,"stroke-width":1.5},W.c1);txt(W.c1,60,266,"Reward: 1 only if every test passes",{fs:14.5,wt:700});W.rv=txt(W.c1,540,270,"0",{fs:32,wt:700,a:"end",fill:BAD});
W.n1=T(300,350,"A program checked the code. No person, no learned guess.",{fs:14,fill:TXT,wt:600});W.n1b=T(300,376,"The same code gets the same reward every time.");
G[1]=[W.c1,W.n1,W.n1b];
/* 2 where */
W.tl=[["calculator","Math",["compare the","final answer","with the known","answer"]],["code-xml","Code",["run unit tests","on the program","it wrote"]],["list-checks","Rules",["count words,","check valid JSON,","check required","keys"]]].map(([ic,t,ls],i)=>{const x=40+i*180,g=card(x,60,160,230);const p=pill(g,t,{fs:15,icon:ic,fill:PAPER,stroke:EDGE});S(p,{x:x+80,y:108});L(g,x+16,160,ls,{fs:12.5,lh:24});return g});
W.n2=T(300,336,"If a program can say right or wrong, it can be the reward.",{fs:14,fill:TXT,wt:700});W.n2b=T(300,362,"Taste and tone have no checker, so they still need preferences.");
G[2]=[...W.tl,W.n2,W.n2b];
/* 3 loop */
W.mh=MODEL("Model",150,50,{fs:14});W.ch=P("Checker",450,50,{fs:14,icon:"badge-check",fill:GP,stroke:GOOD,tc:GT,ic:GOOD});
W.ll=[150,450].map(x=>reg(mk("line",{x1:x,y1:72,x2:x,y2:300,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 5"},svg)));
W.m1=A(155,120,445,120);W.t1=T(300,108,"1  writes an attempt",{fs:13,fill:TXT});W.m2=A(445,180,155,180);W.t2=T(300,168,"2  runs the tests, sends back 0 or 1",{fs:13,fill:TXT});
W.up=P("3  update: make passing attempts likelier",300,250,{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:GT});W.rp=T(300,290,"then repeat",{fs:12.5});
W.c3=card(40,330,520,150,"Attempts that pass every test (example)");W.lb=[bar(W.c3,60,392,480,"at the start",30,100,"#a99f90"),bar(W.c3,60,450,480,"after many rounds",70,100,"#3f7a22")];
G[3]=[W.mh,W.ch,...W.ll,W.m1,W.t1,W.m2,W.t2,W.up,W.rp,W.c3];
/* 4 hacking */
W.c4=card(40,50,520,150,"A cheating attempt (example)");code(W.c4,60,100,["def double(x):","  if x == 2: return 4","  if x == 5: return 10"]);
W.g4=P("both visible tests pass: reward 1",300,238,{fs:14,icon:"check",fill:GP,stroke:GOOD,tc:GT,ic:GOOD});W.x4=BADP("hidden test double(7) returns nothing",300,284,{fs:14});
W.c5=card(40,330,520,150,"Defences");L(W.c5,60,380,["Keep some tests hidden from training.","Use many varied tests.","Check again with fresh tests after training."],{fs:13.5,lh:30});
G[4]=[W.c4,W.g4,W.x4,W.c5];
/* 5 solved */
W.c6=card(40,50,520,110,"The model's attempt after training (example)");code(W.c6,60,100,["def double(x):","  return x * 2"],{fill:GT});
W.g6=GOODP("all hidden tests pass: reward 1",300,196,{fs:14.5});
W.c7=card(40,240,520,150,"Remember");L(W.c7,60,290,["The reward comes from a program, not a guess.","It works where answers can be checked.","Watch for cheating: hold some tests back."],{fs:13.5,lh:30});
W.n6=T(300,430,"The name RLVR comes from the Tulu 3 paper.",{fs:13});
G[5]=[W.c6,W.g6,W.c7,W.n6];
hid(...ALL)}
const STEPS=[
tl=>{show(tl,W.c0,.3);show(tl,[W.a0,W.rm,W.a0b,W.sc],1.2,.4);show(tl,W.x0,3.4);show(tl,[W.n0,W.n0b],4.4,.6)},
tl=>{out(tl,G[0],0);show(tl,W.c1,.6);show(tl,[W.n1,W.n1b],3.6,.6)},
tl=>{out(tl,G[1],0);show(tl,W.tl,.6,.8);show(tl,[W.n2,W.n2b],3.6,.6)},
tl=>{out(tl,G[2],0);show(tl,[W.mh,W.ch],.4,.2);tl.to(W.ll,{autoAlpha:1,duration:.4},.6);show(tl,[W.m1,W.t1],1.2,.2);show(tl,[W.m2,W.t2],2.4,.2);show(tl,[W.up,W.rp],3.6,.4);show(tl,W.c3,4.6);grow(tl,W.lb[0],5.2,pc);grow(tl,W.lb[1],6.0,pc)},
tl=>{out(tl,G[3],0);show(tl,W.c4,.6);show(tl,W.g4,1.8);show(tl,W.x4,3);show(tl,W.c5,4.2)},
tl=>{out(tl,G[4],0);show(tl,W.c6,.6);show(tl,W.g6,1.6);show(tl,W.c7,2.6);show(tl,W.n6,4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why guess at quality when we can check?",h:"A reward model can be fooled",b:`<p>Our bot must write <b>double(x)</b>, a function that returns x times 2. It writes x plus 2, and a reward model scores it 0.9 because it looks like good code.</p><p>But double(5) gives 7, not 10.</p>`,k:"A learned reward is a guess about quality.",f:"The 0.9 score is an example."},
{t:"Verifiable reward",tag:"STEP 1",q:"What can we use instead?",h:"Let a program check the answer",b:`<p>Run the tests. double(2) gives 4, which passes. double(5) gives 7 instead of 10, which fails.</p><p>The reward is 1 only if every test passes, so this attempt gets 0. That is a <b>verifiable reward</b>.</p>`,k:"RLVR means reinforcement learning with rewards a program can verify."},
{t:"Where it fits",tag:"STEP 2",q:"When can we do this?",h:"Wherever right and wrong can be checked",b:`<p>Math: compare the final answer with the known one. Code: run unit tests. Some instructions too, such as a word limit or valid JSON.</p><p>Tone and taste have no checker, so they still need preferences.</p>`,k:"If a program can say right or wrong, it can be the reward."},
{t:"Training loop",tag:"STEP 3",q:"How does the reward train the model?",h:"Attempt, check, update, repeat",b:`<p>The model writes an attempt, the checker runs the tests and returns 0 or 1, and an RL method such as GRPO updates the model. Then it repeats.</p><p>Over many rounds, more attempts pass.</p>`,k:"Rewards from a checker plug into the same RL loop as before.",f:"The 30 and 70 percent are illustrative."},
{t:"Reward hacking",tag:"STEP 4",q:"Can a checker be cheated too?",h:"Weak tests can be gamed",b:`<p>A model can learn to special-case the tests: if x is 2 return 4, if x is 5 return 10. Both visible tests pass, so it earns reward 1.</p><p>But double(7) fails. This is <b>reward hacking</b> again.</p>`,k:"A checker is only as good as its tests.",f:"Hiding some tests and using many varied ones lowers this risk but does not remove it."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What does the bot write now?",h:"Code that really works",b:`<p>With hidden, varied tests as the reward, the cheapest way to earn 1 is the real solution: return x times 2.</p><p>The reward came from a program, not a guess.</p>`,k:"Verifiable reward: check the result, then train on the check.",f:"The Tulu 3 paper named RLVR. DeepSeek-R1 also used rule-based checks as rewards."}];
const LEARN=["Why a learned reward can mislead","What a verifiable reward is","Where checks are possible","How the training loop runs","Why weak checks get gamed"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["A program can check the result, such as by running tests",1,"Right. The reward is verified, not guessed."],["A person rates every answer",0,"No. That is the RLHF approach."],["The model scores itself",0,"No. A separate check gives the reward."]];

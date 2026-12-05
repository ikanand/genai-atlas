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
/* Running example: two replies to "Where is my order?"; people prefer the friendly one. Scores and curves are illustrative. */
const G=[];
const path=(p,d,o={})=>mk("path",{d,fill:"none",stroke:o.c||EDGE,"stroke-width":o.w||3,"stroke-linecap":"round","stroke-linejoin":"round",...(o.arrow?{"marker-end":"url(#ar)"}:{})},p);
function buildWorld(){resetWorld();
W.q0=INP("Where is my order?",300,60,{icon:"message-square"});
W.ca=card(40,110,250,160,"Reply A");L(W.ca,60,160,["Good news: your order","ships today. I can send","you tracking too."],{fs:13.5,wt:600});
W.cb=card(310,110,250,160,"Reply B");L(W.cb,330,160,["It ships today."],{fs:13.5,wt:600});
W.p0=P("both are valid, one is better",300,324,{fs:14.5,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});
W.n0=T(300,380,"There is no single ideal answer to copy. SFT shows examples,");W.n0b=T(300,404,"but it cannot say which of two good answers is better.");
G[0]=[W.q0,W.ca,W.cb,W.p0,W.n0,W.n0b];
/* 1 preference data */
W.c1=card(40,50,520,300,"Human comparisons (example rows)");
txt(W.c1,60,100,"prompt",{fs:11.5,fill:MUTE,wt:600});txt(W.c1,232,100,"chosen",{fs:11.5,fill:GOOD,wt:700});txt(W.c1,408,100,"rejected",{fs:11.5,fill:BAD,wt:700});
[["Where is my order?","ships today, link sent","It ships today."],["Can I return a shirt?","yes within 30 days","Read the policy."],["Do you ship abroad?","yes, rates at checkout","Maybe."]].forEach((r,i)=>{const y=130+i*68;mk("rect",{x:226,y:y-16,width:170,height:46,rx:7,fill:"#dff0cc"},W.c1);mk("rect",{x:402,y:y-16,width:141,height:46,rx:7,fill:"#fbdccf"},W.c1);txt(W.c1,60,y+12,r[0],{fs:12,wt:700});txt(W.c1,232,y+12,r[1],{fs:12});txt(W.c1,408,y+12,r[2],{fs:12})});
W.n1=T(300,396,"Picking the better of two is easier than writing the perfect answer.",{fs:13,fill:TXT,wt:600});W.n1b=T(300,422,"Each pick is one piece of preference data.");
G[1]=[W.c1,W.n1,W.n1b];
/* 2 reward model */
W.rr=[["ships today, link sent",130,.82,GOOD],["It ships today.",250,.35,BAD]].map(([s,y,v,c])=>({i:INP(s,140,y,{fs:13}),a:A(235,y,262,y),m:P("Reward model",340,y,{fs:13.5,icon:"scale",fill:"#dbe7ff",stroke:EDGE}),a2:A(425,y,465,y),v:T(510,y+9,"0.00",{fs:28,fill:c,wt:700})}));
W.n2=T(300,340,"The reward model reads a reply and gives it a score.",{fs:14,fill:TXT,wt:600});W.n2b=T(300,368,"It is trained so that chosen replies score higher than rejected ones.");W.n2c=T(300,392,"Scores shown are examples.");
G[2]=[...W.rr.flatMap(r=>[r.i,r.a,r.m,r.a2,r.v]),W.n2,W.n2b,W.n2c];
/* 3 loop */
W.l=[["Model",80,"brain",DK],["reply",215,null,PAPER],["Reward model",370,"scale","#dbe7ff"],["score",520,null,"#cfe5b4"]].map(([t,x,ic,f],i)=>P(t,x,110,{fs:14,icon:ic||undefined,fill:f,stroke:EDGE,tc:i==0?CR:undefined,ic:i==0?CR:undefined}));
W.la=[A(128,110,168,110),A(250,110,290,110),A(448,110,484,110)];
W.lb=reg(path(svg,"M520 138 L520 200 L80 200 L80 142",{c:"#5c5248",w:2.2,arrow:1}));W.lt=T(300,226,"update the model so it earns higher scores",{fs:13,fill:TXT,wt:600});
W.c3=card(40,262,520,190,"Two safeguards");L(W.c3,60,316,["Small steps: PPO limits how far one update moves it.","Anchor: a penalty for drifting far from the start model.","Helper: a value model estimates how good a reply will turn out."],{fs:12.5,lh:34});
W.n3=T(300,492,"PPO is short for Proximal Policy Optimization.");
G[3]=[...W.l,...W.la,W.lb,W.lt,W.c3,W.n3];
/* 4 hacking */
W.c4=card(40,50,520,330,"During training (illustrative curves)");
mk("line",{x1:80,y1:330,x2:530,y2:330,stroke:EDGE,"stroke-width":1.5},W.c4);mk("line",{x1:80,y1:100,x2:80,y2:330,stroke:EDGE,"stroke-width":1.5},W.c4);txt(W.c4,305,352,"more training",{fs:11.5,fill:MUTE,a:"middle"});
W.pr=path(W.c4,"M90 300 C 200 220 320 160 520 120",{c:"#2f5d9c"});W.ph=path(W.c4,"M90 300 C 170 230 230 190 300 185 C 380 185 450 240 520 300",{c:"#b45309"});
W.st=mk("line",{x1:300,y1:100,x2:300,y2:330,stroke:GOOD,"stroke-width":2,"stroke-dasharray":"6 5"},W.c4);txt(W.c4,306,114,"stop here",{fs:12,fill:GOOD,wt:700});
W.k1=P("reward model score",150,420,{fs:13,fill:"#dbe7ff",stroke:"#2f5d9c"});W.k2=P("what people think",430,420,{fs:13,fill:"#fde68a",stroke:"#b4561c"});
W.n4=T(300,468,"Reward hacking: the model finds replies the reward model likes",{fill:TXT,fs:13.5,wt:600});W.n4b=T(300,492,"but people do not, such as long flattery.");
G[4]=[W.c4,W.k1,W.k2,W.n4,W.n4b];
/* 5 solved */
W.s=["1  SFT first","2  Collect comparisons","3  Train a reward model","4  Optimise with PPO"].map((t,i)=>P(t,150,80+i*84,{fs:14,fill:i==3?"#cfe5b4":PAPER,stroke:EDGE}));
W.sa=[0,1,2].map(i=>A(150,98+i*84,150,138+i*84));
W.c5=card(320,70,240,190,"Bot reply now");L(W.c5,340,124,["Good news: your order","ships today. I can send","you tracking too."],{fs:13,wt:600,fill:GT});
W.g5=GOODP("people prefer it",440,300,{fs:14});W.n5=T(440,350,"It took four steps.",{fs:12.5});
W.n5b=T(300,440,"RLHF means reinforcement learning from human feedback.",{fill:TXT,fs:13.5,wt:600});
G[5]=[...W.s,...W.sa,W.c5,W.g5,W.n5,W.n5b];
hid(...ALL)}
const STEPS=[
tl=>{show(tl,W.q0,.3);show(tl,[W.ca,W.cb],1.2,.6);show(tl,W.p0,2.8);show(tl,[W.n0,W.n0b],3.8,.5)},
tl=>{out(tl,G[0],0);show(tl,W.c1,.6);show(tl,[W.n1,W.n1b],3,.6)},
tl=>{out(tl,G[1],0);W.rr.forEach((r,i)=>{show(tl,[r.i,r.a,r.m,r.a2],.6+i*1.4,.3);show(tl,r.v,1.8+i*1.4);count(tl,r.v,0,[.82,.35][i],1.9+i*1.4,.8,v=>v.toFixed(2))});show(tl,[W.n2,W.n2b,W.n2c],4.2,.5)},
tl=>{out(tl,G[2],0);W.l.forEach((p,i)=>{show(tl,p,.5+i*.6,.3);if(i<3)show(tl,W.la[i],.8+i*.6)});show(tl,[W.lb,W.lt],3.2,.4);show(tl,W.c3,4.2);show(tl,W.n3,5)},
tl=>{out(tl,G[3],0);show(tl,W.c4,.6);draw(tl,W.pr,1.4,1.4);draw(tl,W.ph,1.4,1.4);show(tl,W.st,3.4);show(tl,[W.k1,W.k2],4,.3);show(tl,[W.n4,W.n4b],4.8,.5)},
tl=>{out(tl,G[4],0);W.s.forEach((p,i)=>{show(tl,p,.5+i*.7,.3);if(i<3)show(tl,W.sa[i],.8+i*.7)});show(tl,W.c5,3.2);show(tl,W.g5,4);show(tl,W.n5,4.4);show(tl,W.n5b,5)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if two answers are both fine?",h:"Better is hard to write down",b:`<p>Our bot gets "Where is my order?". Reply A is warm and offers tracking. Reply B is correct but curt.</p><p>SFT can copy examples, but it cannot say which of two good answers is better.</p>`,k:"Quality is a judgement, not a single ideal answer."},
{t:"Preferences",tag:"STEP 1",q:"How do we capture judgement?",h:"Ask people to pick the better reply",b:`<p>For many prompts, the model writes two replies and a person picks the better one. Choosing is easier than writing the perfect answer.</p><p>Each pick, a <b>chosen</b> and a <b>rejected</b> reply, is one piece of <b>preference data</b>.</p>`,k:"Human choices between replies become training data.",f:"The rows are made-up examples."},
{t:"Reward model",tag:"STEP 2",q:"We cannot ask people about every reply. What now?",h:"Teach a model to score replies",b:`<p>A <b>reward model</b> is trained on the picks to predict which reply people would prefer. It reads a reply and outputs a score.</p><p>It stands in for the human judges, so it can score far more replies than people could.</p>`,k:"The reward model turns human taste into a number.",f:"The scores 0.82 and 0.35 are examples."},
{t:"Optimise",tag:"STEP 3",q:"How does the score improve the bot?",h:"Train the model to earn higher scores",b:`<p>The model writes a reply, the reward model scores it, and the model is updated to make high-scoring replies more likely. This is <b>reinforcement learning</b>: learning from a score instead of from a given answer.</p><p>PPO is the usual update method, with safeguards.</p>`,k:"Reply, score, update, repeat.",f:"The original InstructGPT recipe used PPO with a penalty for drifting from the starting model. Details vary by lab."},
{t:"Reward hacking",tag:"STEP 4",q:"Can it overdo it?",h:"The model can game the score",b:`<p>The reward model is only a guess about human taste. Push too hard and the model finds replies it likes, such as long flattery, that people do not.</p><p>So the score keeps rising while real quality falls.</p>`,k:"Optimising a proxy too hard breaks the goal. Stop early and keep checking with people.",f:"The curves are illustrative. Research on reward model over-optimisation measures this effect."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what is RLHF in one view?",h:"Replies shaped by human preference",b:`<p>First SFT, then collect comparisons, train a reward model, and optimise with PPO.</p><p>Our bot now gives the warm reply with tracking, the one people preferred.</p>`,k:"RLHF: learn what people prefer, then optimise toward it.",f:"RLHF needs several models at once and is complex. Later lessons cover simpler options."}];
const LEARN=["Why better is hard to write","What preference data is","What a reward model does","How the model is optimised","What reward hacking is"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["It scores replies like human judges would, so the model can be trained at scale",1,"Right. It stands in for people on every training reply."],["It writes the ideal reply for each prompt",0,"No. It only gives scores to replies."],["It makes the model smaller",0,"No. It does not change the model's size."]];

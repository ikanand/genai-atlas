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
/* Running example: "A $20 shirt is 25% off. What does it cost?" The right answer is $15. Group size, rewards and the 50 to 75 percent result are illustrative. */
const G=[];
const SM=[["25% of 20 is 5.","20 - 5 = 15. Answer: $15",1],["25% off means pay 25%.","Answer: $5",0],["Add the 25%: 20 + 5.","Answer: $25",0],["0.75 x 20 = 15.","Answer: $15",1]];
function buildWorld(){resetWorld();
W.q0=card(40,40,520,70,"Question (example)");txt(W.q0,60,88,"A $20 shirt is 25% off. What does it cost?",{fs:14.5,wt:700});
W.a0=A(300,114,300,142);W.m0=MODEL("Policy model",300,168);W.a0b=A(300,192,300,214);W.an=P("answer: $15",300,238,{fs:15,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});W.a0c=A(300,262,300,284);W.rw=GOODP("reward 1",300,308,{fs:14.5});
W.p0=P("is 1 good or bad? it needs a baseline",300,356,{fs:13.5,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});
W.c0=card(40,396,520,100,"PPO's answer: a value model");L(W.c0,60,446,["A second large model, often as big as the policy,","trained to predict the reward to expect."],{fs:13.5,lh:24});
G[0]=[W.q0,W.a0,W.m0,W.a0b,W.an,W.a0c,W.rw,W.p0,W.c0];
/* 1 group */
W.q1=card(40,30,520,64,"Question (example)");txt(W.q1,60,78,"A $20 shirt is 25% off. What does it cost?",{fs:14,wt:700});
W.s1=SM.map((s,i)=>{const x=40+(i%2)*270,y=116+Math.floor(i/2)*134;const g=card(x,y,250,114,"Sample "+(i+1));L(g,x+16,y+58,[s[0],s[1]],{fs:12.5,wt:600,lh:24});return g});
W.n1=T(300,420,"The model writes a group of answers to the same question,",{fs:13.5,fill:TXT,wt:600});W.n1b=T(300,446,"using some randomness, so they differ.");W.n1c=T(300,470,"Real runs use bigger groups.");
G[1]=[W.q1,...W.s1,W.n1,W.n1b,W.n1c];
/* 2 reward */
W.c2=card(40,50,520,300,"A check scores each answer");
SM.forEach((s,i)=>{const y=120+i*58;mk("rect",{x:56,y:y-22,width:488,height:46,rx:8,fill:i%2?"#f6efe3":"#fbf3e4"},W.c2);txt(W.c2,70,y+5,"Sample "+(i+1),{fs:14,wt:700});txt(W.c2,190,y+5,s[1].split("Answer: ")[1],{fs:16,wt:700});const p=pill(W.c2,s[2]?"correct":"wrong",{fs:12.5,icon:s[2]?"check":"x",fill:s[2]?GP:RP,stroke:s[2]?GOOD:BAD,tc:s[2]?GT:BAD,ic:s[2]?GOOD:BAD});S(p,{x:350,y});txt(W.c2,530,y+6,"reward "+s[2],{fs:14,wt:700,a:"end",fill:s[2]?GOOD:BAD})});
W.n2=T(300,396,"Reward 1 if the final answer is 15, otherwise 0.",{fs:14,fill:TXT,wt:600});W.n2b=T(300,422,"A program can do this check. A reward model could score instead.");
G[2]=[W.c2,W.n2,W.n2b];
/* 3 relative */
W.c3=card(40,40,520,340,"Compare each reward with the group");
W.av=txt(W.c3,60,90,"average reward: 0.5      spread: 0.5",{fs:14,wt:700});
mk("line",{x1:300,y1:112,x2:300,y2:350,stroke:EDGE,"stroke-width":2},W.c3);
W.ab=SM.map((s,i)=>{const y=130+i*58,v=s[2]?1:-1;txt(W.c3,60,y+19,"Sample "+(i+1),{fs:13,wt:700});const r=mk("rect",{x:300,y,width:0,height:26,rx:5,fill:v>0?"#3f7a22":"#b43c2a"},W.c3);const t=txt(W.c3,v>0?428:172,y+19,"",{fs:15,wt:700,a:v>0?"start":"end",fill:v>0?GOOD:BAD});return{r,t,v}});
W.n3=T(300,420,"advantage = (reward - average) / spread",{fs:14,fill:TXT,wt:700});W.n3b=T(300,448,"Better than the group: push up. Worse: push down.");
G[3]=[W.c3,W.n3,W.n3b];
/* 4 no value model */
W.cp=card(40,50,250,300,"PPO");W.pp=["Policy model","Reference model","Reward model","Value model"].map((t,i)=>P(t,165,126+i*58,{fs:13.5,icon:"brain",fill:i==3?RP:PAPER,stroke:i==3?BAD:EDGE}));
W.cg=card(310,50,250,300,"GRPO");W.gp=["Policy model","Reference model","Reward or check"].map((t,i)=>P(t,435,126+i*58,{fs:13.5,icon:i==2?"scale":"brain",fill:PAPER,stroke:EDGE}));W.gb=P("group average",435,300,{fs:13.5,icon:"users",fill:GP,stroke:GOOD,tc:GT,ic:GOOD});
W.n4=T(300,396,"GRPO drops the value model: the group is the baseline.",{fs:14,fill:TXT,wt:700});W.n4b=T(300,422,"It keeps PPO's small, safe steps and the anchor to the reference.");
G[4]=[W.cp,...W.pp,W.cg,...W.gp,W.gb,W.n4,W.n4b];
/* 5 solved */
W.c5=card(40,50,520,190,"Share of right answers on this kind of question (example)");
W.sb=[bar(W.c5,60,126,480,"before training",50,100,"#a99f90"),bar(W.c5,60,196,480,"after rounds of GRPO",75,100,"#3f7a22")];
W.c6=card(40,270,520,170,"One round, repeated");L(W.c6,60,322,["1  Sample a group of answers","2  Score each one with a check","3  Push up above-average, push down below-average"],{fs:13.5,lh:34});
W.n5=T(300,478,"DeepSeekMath introduced GRPO. DeepSeek-R1 used it too.");
G[5]=[W.c5,W.c6,W.n5];
hid(...ALL)}
const pc=v=>Math.round(v)+"%";
const STEPS=[
tl=>{show(tl,W.q0,.3);show(tl,[W.a0,W.m0,W.a0b],.9,.25);show(tl,W.an,1.8);show(tl,[W.a0c,W.rw],2.4,.3);show(tl,W.p0,3.4);show(tl,W.c0,4.4)},
tl=>{out(tl,G[0],0);show(tl,W.q1,.4);show(tl,W.s1,1.1,.6);show(tl,[W.n1,W.n1b,W.n1c],3.8,.5)},
tl=>{out(tl,G[1],0);show(tl,W.c2,.6);show(tl,[W.n2,W.n2b],3.4,.5)},
tl=>{out(tl,G[2],0);show(tl,W.c3,.6);W.ab.forEach((b,i)=>{tl.to(b.r,{attr:{x:b.v>0?300:180,width:120},duration:.7,ease:"power2.out"},1.6+i*.7);count(tl,b.t,0,b.v,1.6+i*.7,.7,v=>(v>0?"+":"")+v.toFixed(1))});show(tl,[W.n3,W.n3b],4.8,.5)},
tl=>{out(tl,G[3],0);show(tl,[W.cp,W.cg],.5,.4);show(tl,W.pp,1.2,.4);show(tl,W.gp,1.6,.4);show(tl,W.gb,3.2);show(tl,[W.n4,W.n4b],4.2,.5)},
tl=>{out(tl,G[4],0);show(tl,W.c5,.6);grow(tl,W.sb[0],1.4,pc);grow(tl,W.sb[1],2.4,pc);show(tl,W.c6,3.6);show(tl,W.n5,4.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How does the model know an answer is good?",h:"A score needs something to compare with",b:`<p>Our question: "A $20 shirt is 25% off. What does it cost?" The model answers $15 and gets reward 1. Is that good or bad?</p><p>PPO answers with a value model: a second large model that predicts the reward to expect.</p>`,k:"A reward means little without a baseline.",f:"The value model is often about the size of the policy, which adds memory and training cost."},
{t:"Group",tag:"STEP 1",q:"Can we get a baseline without another model?",h:"Sample a group of answers",b:`<p>Ask the same question several times. Because of randomness, the model writes different answers: two reach $15, one says $5 and one says $25.</p><p>That set of answers is the <b>group</b>.</p>`,k:"GRPO writes a group of answers for each question.",f:"Four samples are shown for clarity. Real runs use larger groups."},
{t:"Rewards",tag:"STEP 2",q:"How is each answer scored?",h:"Check each answer",b:`<p>Each answer gets a reward. Here a simple check gives 1 if the final answer is 15 and 0 if not.</p><p>So the group gets rewards 1, 0, 0 and 1.</p>`,k:"Every answer in the group gets its own reward.",f:"The reward can also come from a reward model. Checks a program can run are covered in RLVR."},
{t:"Relative",tag:"STEP 3",q:"How do the rewards become a signal?",h:"Compare each answer with the group",b:`<p>The group average is 0.5, with a spread of 0.5. An answer's <b>advantage</b> is how far its reward is above or below the average, divided by the spread.</p><p>Right answers get +1 and wrong answers get -1.</p>`,k:"Better than its own group: push up. Worse: push down.",f:"The spread is the standard deviation of the group's rewards."},
{t:"No value model",tag:"STEP 4",q:"What did we save?",h:"The group replaces the value model",b:`<p>The group average is the baseline, so GRPO needs no value model. That cuts memory and one training job.</p><p>It still takes small, safe steps and stays anchored to a reference model.</p>`,k:"GRPO is PPO-style training with a group baseline.",f:"The GRPO objective in the paper keeps a clipped update and a penalty toward the reference."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Did it help our question?",h:"More right answers, one model fewer",b:`<p>Round after round, the model does more of what the right answers did and less of what the wrong ones did.</p><p>So on questions like our shirt, the share of right answers goes up.</p>`,k:"Sample a group, score it, compare with the group, update.",f:"The 50 and 75 percent are illustrative, not measured."}];
const LEARN=["Why a baseline is needed","What a group is","How answers are scored","What advantage means","What GRPO drops"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The average reward of the group of answers",1,"Right. Each answer is compared with its own group."],["A separate value model as large as the policy",0,"No. That is PPO. GRPO removes it."],["A human rating for every answer",0,"No. Here a check or a reward model scores the answers."]];

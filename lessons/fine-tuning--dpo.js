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
/* Running example: the same preference pair as in RLHF (friendly reply A chosen, curt reply B rejected). Percentages are simplified examples. */
const G=[];
const pc=v=>Math.round(v)+"%";
function buildWorld(){resetWorld();
W.m=[["Policy model","the model being tuned"],["Reference model","frozen copy of the start"],["Reward model","scores each reply"],["Value model","estimates future reward"]].map(([a,b],i)=>({p:P(a,170,80+i*62,{fs:14,icon:"brain",fill:i==0?DK:PAPER,stroke:EDGE,tc:i==0?CR:undefined,ic:i==0?CR:undefined}),t:T(320,85+i*62,b,{fs:13,a:"start",fill:TXT})}));
W.x0=BADP("four models to run and tune together",300,350);W.n0=T(300,404,"RLHF works, but it is heavy and can be hard to keep stable.");
G[0]=[...W.m.flatMap(m=>[m.p,m.t]),W.x0,W.n0];
/* 1 pair */
W.q1=INP("Where is my order?",300,60,{icon:"message-square"});
W.ca=card(40,110,250,160,"Chosen",{fill:"#e6f3d6"});L(W.ca,60,160,["Good news: your order","ships today. I can send","you tracking too."],{fs:13.5,wt:600});
W.cb=card(310,110,250,160,"Rejected",{fill:"#fbe6dc"});L(W.cb,330,160,["It ships today."],{fs:13.5,wt:600});
W.n1=T(300,326,"These are the same preference pairs RLHF collects.",{fill:TXT,fs:14,wt:600});W.n1b=T(300,352,"DPO needs no new kind of data.");
G[1]=[W.q1,W.ca,W.cb,W.n1,W.n1b];
/* 2 probabilities */
W.c2=card(40,50,520,300,"Chance the model writes each reply (simplified example)");
W.pb=[bar(W.c2,60,118,480,"Reply A, chosen: before",20,100,"#a99f90"),bar(W.c2,60,170,480,"Reply A, chosen: after",55,100,"#3f7a22"),bar(W.c2,60,230,480,"Reply B, rejected: before",30,100,"#a99f90"),bar(W.c2,60,282,480,"Reply B, rejected: after",10,100,"#b43c2a")];
W.n2=T(300,396,"Raise the chosen reply, lower the rejected one.",{fill:TXT,fs:14,wt:600});W.n2b=T(300,422,"Both measured against a frozen copy of the starting model.");
G[2]=[W.c2,W.n2,W.n2b];
/* 3 no reward model */
W.q3=INP("preference pairs",300,60,{icon:"table-2"});W.a3=A(300,84,300,112);
W.mt=MODEL("Model being tuned",190,140,{fs:14});W.rf=P("Reference, frozen",420,140,{fs:14,icon:"lock",fill:PAPER,stroke:EDGE});W.a3b=A(230,166,285,206);W.a3c=A(390,166,320,206);
W.ls=P("one loss: raise chosen, lower rejected",300,228,{fs:13.5,icon:"scale",fill:"#dbe7ff",stroke:EDGE});W.a3d=A(300,252,300,286);W.og=GOODP("tuned model",300,312,{fs:14});
W.c3=card(40,352,520,110,"What is gone");W.g1=P("no separate reward model",300,402,{fs:13,icon:"check",fill:GP,stroke:GOOD,tc:GT,ic:GOOD});W.g2=P("no reinforcement learning loop",300,440,{fs:13,icon:"check",fill:GP,stroke:GOOD,tc:GT,ic:GOOD});
W.n3=T(300,496,"A setting called beta limits how far it may drift from the reference.",{fs:12.5});
G[3]=[W.q3,W.a3,W.mt,W.rf,W.a3b,W.a3c,W.ls,W.a3d,W.og,W.c3,W.g1,W.g2,W.n3];
/* 4 table */
W.c4=card(40,50,520,350,"RLHF and DPO side by side");
txt(W.c4,180,102,"RLHF",{fs:14,wt:700});txt(W.c4,372,102,"DPO",{fs:14,wt:700,fill:GOOD});
[["Reward model",["trained separately"],["none"]],["Training",["reinforcement learning"],["a plain loss on pairs"]],["Data",["pairs, plus fresh","model replies"],["a fixed set of pairs"]],["Memory",["policy, reference,","reward, value models"],["policy and frozen","reference copy"]]].forEach(([l,a,b],i)=>{const y=134+i*66;mk("rect",{x:56,y:y-20,width:488,height:56,rx:8,fill:i%2?"#f6efe3":"#fbf3e4"},W.c4);txt(W.c4,66,y+4,l,{fs:12,fill:MUTE,wt:700});L(W.c4,180,y-2,a,{fs:12,lh:18});L(W.c4,372,y-2,b,{fs:12,lh:18,fill:GT,wt:600})});
W.n4=T(300,442,"DPO uses the same pairs with a simpler recipe.",{fill:TXT,fs:14,wt:600});
G[4]=[W.c4,W.n4];
/* 5 solved */
W.f1=INP("preference pairs",110,70,{fs:13});W.f1a=A(190,70,236,70);W.f2=P("DPO",290,70,{fs:15,icon:"scale",fill:"#dbe7ff",stroke:EDGE});W.f2a=A(334,70,386,70);W.f3=MODEL("Tuned bot",480,70,{fs:14});
W.c5=card(40,120,520,130,"Bot reply now");L(W.c5,60,172,["Good news: your order ships today.","I can send you tracking too."],{fs:15,wt:700,fill:GT});
W.g5=GOODP("the chosen style is now more likely",300,290,{fs:14});
W.c6=card(40,330,520,150,"Remember");L(W.c6,60,380,["Preferred vs rejected: raise one, lower the other.","No reward model: the tuned model is its own judge.","Anchored to a frozen reference copy of itself."],{fs:13,lh:30});
G[5]=[W.f1,W.f1a,W.f2,W.f2a,W.f3,W.c5,W.g5,W.c6];
hid(...ALL)}
const STEPS=[
tl=>{W.m.forEach((m,i)=>show(tl,[m.p,m.t],.4+i*.9,.3));show(tl,W.x0,4.4);show(tl,W.n0,5.2)},
tl=>{out(tl,G[0],0);show(tl,W.q1,.4);show(tl,[W.ca,W.cb],1.2,.6);show(tl,[W.n1,W.n1b],3,.6)},
tl=>{out(tl,G[1],0);show(tl,W.c2,.6);W.pb.forEach((b,i)=>grow(tl,b,1.4+i*.9,pc));show(tl,[W.n2,W.n2b],5.2,.5)},
tl=>{out(tl,G[2],0);show(tl,[W.q3,W.a3],.4,.3);show(tl,[W.mt,W.rf],1.2,.3);show(tl,[W.a3b,W.a3c],1.9,.2);show(tl,W.ls,2.5);show(tl,[W.a3d,W.og],3.2,.4);show(tl,W.c3,4.2);show(tl,[W.g1,W.g2],4.7,.4);show(tl,W.n3,5.6)},
tl=>{out(tl,G[3],0);show(tl,W.c4,.6);show(tl,W.n4,3.2)},
tl=>{out(tl,G[4],0);show(tl,[W.f1,W.f1a,W.f2,W.f2a,W.f3],.4,.3);show(tl,W.c5,2.2);show(tl,W.g5,3.2);show(tl,W.c6,4.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Is there a lighter way to learn preferences?",h:"RLHF needs four models at once",b:`<p>In RLHF, we run four models together: the policy (the model being trained), a frozen reference copy of it, a reward model, and a value model (a helper that predicts the score to expect).</p><p>That is a lot of machinery for the bot to learn that warm replies beat curt ones.</p>`,k:"RLHF is heavy to run and tune.",f:"The four models are those of the classic PPO-based recipe."},
{t:"Pairs",tag:"STEP 1",q:"What data do we start from?",h:"A preferred and a rejected reply",b:`<p>The same preference data as before: for "Where is my order?", reply A is <b>chosen</b> and reply B is <b>rejected</b>.</p><p>People already picked which is better.</p>`,k:"DPO learns straight from these pairs."},
{t:"The idea",tag:"STEP 2",q:"How can pairs train the model directly?",h:"Make chosen likelier, rejected less likely",b:`<p><b>DPO</b>, Direct Preference Optimization, nudges the model to write the chosen reply more often and the rejected one less often.</p><p>It measures this against a frozen copy of the starting model, so it does not drift wildly.</p>`,k:"Raise the chosen reply, lower the rejected, relative to a reference.",f:"Real reply probabilities are tiny numbers. The percentages are simplified to show the direction."},
{t:"No reward model",tag:"STEP 3",q:"Where did the reward model and RL loop go?",h:"One simple training step",b:`<p>The DPO paper shows the model itself can play the part of the reward model, so none is trained.</p><p>Training is one loss on the pairs, like SFT. A setting called <b>beta</b> limits how far the model may drift from the reference.</p>`,k:"No reward model and no reinforcement learning loop.",f:"The paper's title says it: the language model is secretly a reward model."},
{t:"Compare",tag:"STEP 4",q:"So how does it differ from RLHF?",h:"RLHF and DPO side by side",b:`<p>DPO has no separate reward model, uses a plain training loss, learns from a fixed set of pairs and needs only the policy and a frozen reference.</p><p>RLHF also samples fresh replies as it trains.</p>`,k:"DPO trades the full RL loop for a simpler recipe.",f:"Simpler does not mean always better: RL can learn from replies the pairs never contained."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did our bot get?",h:"Warm replies, with far less machinery",b:`<p>From the same pairs, DPO tuned the bot so the warm reply with tracking is now more likely than the curt one.</p><p>No reward model, no RL loop.</p>`,k:"DPO: learn preferences directly from chosen and rejected pairs.",f:"Quality still depends on the pairs. Evaluate on a test set."}];
const LEARN=["Why RLHF is heavy","What a preference pair is","How DPO uses the pair","What is removed","How DPO differs from RLHF"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["It learns directly from preferred and rejected pairs, with no reward model",1,"Right. The pairs train the model in one simple step."],["It needs a reward model and a value model",0,"No. Those belong to RLHF with PPO."],["It needs no preference data",0,"No. It needs chosen and rejected pairs."]];

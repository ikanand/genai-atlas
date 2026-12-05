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
/* Running example: a support bot that sorts and answers tickets. Accuracy, prices and times are illustrative examples. */
const G=[];
const pc=v=>Math.round(v)+"%";
function buildWorld(){resetWorld();
const spec=(g,x,rows)=>rows.forEach((r,i)=>{txt(g,x,128+i*70,r[0],{fs:12,fill:MUTE,wt:600});txt(g,x,160+i*70,r[1],{fs:24,wt:700,fill:r[2]})});
W.c0=card(40,50,250,260,"Large model");spec(W.c0,60,[["accuracy on our task","92%",GOOD],["price per 1M tokens","$10",BAD],["reply time","3.0 s",BAD]]);
W.c1=card(310,50,250,260,"Small model");spec(W.c1,330,[["accuracy on our task","61%",BAD],["price per 1M tokens","$0.50",GOOD],["reply time","0.5 s",GOOD]]);
W.n0=T(300,356,"All numbers are examples.",{fs:12.5});W.n0b=T(300,386,"The large model is good but costly and slow.",{fs:14,fill:TXT,wt:600});W.n0c=T(300,412,"The small one is cheap, but weak at our task.");
G[0]=[W.c0,W.c1,W.n0,W.n0b,W.n0c];
/* 1 teacher student */
W.t=card(40,70,200,220,"Teacher");W.t.firstChild.setAttribute("fill","#4b4339");W.t.children[1].setAttribute("fill","#d9cdb8");txt(W.t,60,160,"large model",{fs:16,wt:700,fill:CR});txt(W.t,60,190,"can already do",{fs:13,fill:CR});txt(W.t,60,212,"the task well",{fs:13,fill:CR});
W.ar=A(244,180,356,180);W.ar2=T(300,164,"its answers",{fs:12.5,fill:TXT});
W.s=card(360,120,200,120,"Student");txt(W.s,380,190,"small model",{fs:16,wt:700});txt(W.s,380,214,"learns to copy",{fs:13,fill:MUTE});
W.n1=T(300,340,"Distillation: a small student model learns from",{fs:14,fill:TXT,wt:600});W.n1b=T(300,364,"the outputs of a large teacher model.",{fs:14,fill:TXT,wt:600});
G[1]=[W.t,W.ar,W.ar2,W.s,W.n1,W.n1b];
/* 2 data */
W.qs=["Where is my order?","Can I return a shirt?","Do you ship abroad?"].map((s,i)=>INP(s,120,70+i*48,{fs:13}));
W.qa=[A(205,70,250,108),A(205,118,250,118),A(205,166,250,128)];W.tm=MODEL("Teacher",300,118,{fs:15});W.qd=A(300,144,300,206);
W.c2=card(40,214,520,230,"Training set made by the teacher");W.cn=txt(W.c2,60,290,"0",{fs:38,wt:700});txt(W.c2,200,290,"pairs (example size)",{fs:13,fill:MUTE});
L(W.c2,60,336,["input:  Where is my order?",'output: {"answer":"It ships today."}'],{fs:13,wt:600,lh:26});txt(W.c2,60,410,"The teacher's answers become the labels.",{fs:12.5,fill:MUTE});
G[2]=[...W.qs,...W.qa,W.tm,W.qd,W.c2];
/* 3 train */
W.c3=card(40,50,520,290,"Accuracy on our test set (example)");
W.sb=[bar(W.c3,60,124,480,"Small model, before",61,100,"#a99f90"),bar(W.c3,60,194,480,"Small model, after learning from the teacher",88,100,"#3f7a22"),bar(W.c3,60,264,480,"Large teacher",92,100,"#2f5d9c")];
W.n3=T(300,386,"The student trains on those pairs, as in SFT.",{fs:14,fill:TXT,wt:600});W.n3b=T(300,412,"On this narrow task it gets close to the teacher.");
G[3]=[W.c3,W.n3,W.n3b];
/* 4 tradeoff */
W.c4=card(40,50,520,340,"Quality against cost (example)");
mk("line",{x1:90,y1:340,x2:530,y2:340,stroke:EDGE,"stroke-width":1.5},W.c4);mk("line",{x1:90,y1:100,x2:90,y2:340,stroke:EDGE,"stroke-width":1.5},W.c4);
txt(W.c4,310,366,"cost to run, higher to the right",{fs:12,fill:MUTE,a:"middle"});txt(W.c4,100,96,"quality",{fs:12,fill:MUTE});
[[130,284,"small, not tuned 61%","#a99f90",1],[150,164,"distilled student 88%","#3f7a22",1],[470,146,"large teacher 92%","#2f5d9c",0]].forEach(([x,y,l,c,r])=>{mk("circle",{cx:x,cy:y,r:9,fill:c,stroke:EDGE,"stroke-width":2},W.c4);txt(W.c4,r?x+16:x-16,y+5,l,{fs:13,wt:700,a:r?"start":"end"})});
W.n4=T(300,430,"A student rarely beats its teacher, and loses a little quality.",{fs:13.5,fill:TXT,wt:600});W.n4b=T(300,456,"Check the teacher's terms of use before training on its outputs.");
G[4]=[W.c4,W.n4,W.n4b];
/* 5 solved */
W.f=[["Teacher",70,"brain"],["pairs",300,"table-2"],["Student",510,"brain"]].map(([t,x,ic],i)=>P(t,i==1?300:(i==0?90:500),66,{fs:14,icon:ic,fill:i==1?AMBER:(i==0?DK:PAPER),stroke:EDGE,tc:i==0?CR:undefined,ic:i==0?CR:undefined}));W.fa=[A(150,66,236,66),A(366,66,438,66)];
W.c5=card(40,110,520,200,"Our support bot now (example)");
[["accuracy","88%","teacher 92%"],["price per 1M tokens","$0.50","teacher $10"],["reply time","0.5 s","teacher 3.0 s"]].forEach((r,i)=>{const y=162+i*46;txt(W.c5,60,y,r[0],{fs:14,wt:700});txt(W.c5,330,y,r[1],{fs:18,wt:700,a:"end",fill:GOOD});txt(W.c5,350,y,r[2],{fs:13,fill:MUTE})});
W.g5=GOODP("close to the teacher, at a fraction of the cost",300,360,{fs:14});W.n5=T(300,420,"The same idea works for any narrow task with a strong teacher.",{fs:13});
G[5]=[...W.f,...W.fa,W.c5,W.g5,W.n5];
hid(...ALL)}
const STEPS=[
tl=>{show(tl,[W.c0,W.c1],.4,.7);show(tl,[W.n0,W.n0b,W.n0c],2.6,.6)},
tl=>{out(tl,G[0],0);show(tl,W.t,.6);show(tl,[W.ar,W.ar2],1.8,.3);show(tl,W.s,2.6);show(tl,[W.n1,W.n1b],3.8,.5)},
tl=>{out(tl,G[1],0);show(tl,W.qs,.4,.3);show(tl,W.qa,1.2,.2);show(tl,W.tm,1.8);show(tl,W.qd,2.6);show(tl,W.c2,3.2);count(tl,W.cn,0,5000,3.8,1.2,v=>Math.round(v).toLocaleString("en-US"))},
tl=>{out(tl,G[2],0);show(tl,W.c3,.6);W.sb.forEach((b,i)=>grow(tl,b,1.4+i*1,pc));show(tl,[W.n3,W.n3b],4.8,.5)},
tl=>{out(tl,G[3],0);show(tl,W.c4,.6);show(tl,[W.n4,W.n4b],3.4,.6)},
tl=>{out(tl,G[4],0);show(tl,[W.f[0],W.fa[0],W.f[1],W.fa[1],W.f[2]],.4,.3);show(tl,W.c5,2.2);show(tl,W.g5,3.6);show(tl,W.n5,4.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Can we keep the quality and drop the cost?",h:"The big model is good but expensive",b:`<p>Our support bot works best on a large model. But it is costly and takes seconds to reply, while a small model is cheap and fast but gets many tickets wrong.</p><p>Can the small one learn from the large one?</p>`,k:"Large models give quality, small models give speed and low cost.",f:"All numbers here are examples, not measurements."},
{t:"Teacher and student",tag:"STEP 1",q:"How does a small model learn from a large one?",h:"The student copies the teacher",b:`<p>In <b>distillation</b>, the large model is the <b>teacher</b> and the small model is the <b>student</b>. The student is trained to produce what the teacher produces.</p><p>The teacher already does the task well.</p>`,k:"The student learns by imitating the teacher's outputs."},
{t:"Making the data",tag:"STEP 2",q:"Where do the training examples come from?",h:"The teacher writes them",b:`<p>Collect many real questions and ask the teacher to answer each one. Every question and answer is one training pair.</p><p>No people have to write the answers.</p>`,k:"The teacher's answers become the labels.",f:"Original distillation matched the teacher's output probabilities. With LLMs, training on the teacher's generated text is common too."},
{t:"Training",tag:"STEP 3",q:"How does the student learn?",h:"Fine-tune the student on the pairs",b:`<p>The student is fine-tuned on the pairs, as in the SFT lesson. Then we test it on a held-out test set.</p><p>On our narrow task it gets close to the teacher.</p>`,k:"Distillation is SFT on a teacher's outputs.",f:"88 and 92 percent are example results."},
{t:"Trade-off",tag:"STEP 4",q:"What do we give up?",h:"Quality against size",b:`<p>The student costs as little as the small model but scores close to the large one. A student rarely beats its teacher.</p><p>Also check the teacher provider's terms of use before training on its outputs.</p>`,k:"Distillation trades a little quality for much lower cost.",f:"The positions on the chart are illustrative."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What does our bot look like now?",h:"Near-teacher quality, small-model cost",b:`<p>Our small student now answers with about 88 percent accuracy at a fraction of the price and a much faster reply time.</p><p>The teacher is used once, to make the data.</p>`,k:"A big model teaches, a small model serves.",f:"Figures are examples."}];
const LEARN=["Why big models cost too much","What teacher and student mean","How the teacher makes the data","How the student is trained","What quality you give up"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The teacher's outputs become the student's training data",1,"Right. The student is fine-tuned on what the teacher wrote."],["The student is a copy of the teacher at the same size",0,"No. The student is smaller, that is the point."],["The teacher is used for every request in production",0,"No. After training, only the small student is deployed."]];

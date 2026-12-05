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
/* Running example: the support bot's training examples. Counts and rows are examples. */
const G=[];
const flag=(g,t,x,y,good)=>{const p=pill(g,t,{fs:12.5,fill:good?GP:RP,stroke:good?GOOD:BAD,tc:good?GT:BAD});S(p,{x,y})};
function buildWorld(){resetWorld();
W.c0=card(40,50,520,310,"Raw support chats, collected as they are (example)");
[["Where is my order?","reply: It ships today.","fine",1],["Where is my order?","reply: It ships today.","duplicate"],["What is your return window?","reply: 90 days. (policy says 30)","wrong answer"],["I am Ana, ana@mail.example","reply: Hi Ana, it ships today.","private data"],["hi","reply: Hello! How can I help?","not JSON"]].forEach((r,i)=>{const y=96+i*54;txt(W.c0,60,y,r[0],{fs:13,wt:700});txt(W.c0,60,y+19,r[1],{fs:12.5,fill:MUTE});flag(W.c0,r[2],480,y+8,r[3])});
W.m0=MODEL("Model learns all of it",300,404);W.x0=BADP("including the mistakes",300,452);
G[0]=[W.c0,W.m0,W.x0];
/* 1 collect */
W.src=[["Past tickets agents approved",110],["Examples written by experts",190],["Chats users rated as helpful",270]].map(([s,y])=>({a:INP(s,150,y),b:A(290,y,346,y)}));
W.pile=card(350,90,210,200,"Training examples");W.cn=txt(W.pile,455,206,"0",{fs:38,wt:700,a:"middle"});txt(W.pile,455,238,"raw examples (example)",{fs:12,fill:MUTE,a:"middle"});txt(W.pile,455,262,"input and ideal reply",{fs:12,fill:MUTE,a:"middle"});
W.n1=T(300,350,"One training example is an input and the ideal reply to it.",{fill:TXT,fs:14,wt:600});W.n1b=T(300,376,"Replies you already trust are the best source.");
G[1]=[...W.src.flatMap(s=>[s.a,s.b]),W.pile,W.n1,W.n1b];
/* 2 clean */
W.c2=card(40,50,520,330,"Cleaning 2,000 raw examples (example numbers)");
[["Remove duplicates","-350",BAD],["Remove wrong answers","-150",BAD],["Mask private data (kept)","100 masked",GOOD]].forEach((r,i)=>{const g=mk("g",{},W.c2);const y=110+i*48;txt(g,60,y,r[0],{fs:15,wt:700});txt(g,540,y,r[1],{fs:16,wt:700,a:"end",fill:r[2]});(W["r"+i]=g)});
mk("line",{x1:60,y1:238,x2:540,y2:238,stroke:EDGE,"stroke-width":1.5},W.c2);txt(W.c2,60,286,"Examples left",{fs:16,wt:700});W.tot2=txt(W.c2,540,290,"2,000",{fs:30,wt:700,a:"end",fill:GOOD});
W.n2=T(300,424,"Masking swaps a name or email for a placeholder like [NAME].");W.n2b=T(300,448,"Fewer, trustworthy examples beat more with mistakes.",{fill:TXT,wt:600,fs:14});
G[2]=[W.c2,W.n2,W.n2b];
/* 3 format */
W.c3=card(40,50,520,270,"One training example, stored as chat messages");
[["system","You are our support bot.",120],["user","Where is my order?",180],["assistant",'{"answer":"It ships today.","next_step":"track"}',240]].forEach(([r,s,y])=>{const p=pill(W.c3,r,{fs:13,fill:r==="assistant"?"#cfe5b4":(r==="user"?AMBER:"#dbe7ff"),stroke:EDGE});S(p,{x:112,y});txt(W.c3,176,y+5,s,{fs:13,wt:600})});
W.n3=T(300,366,"Roles are the same as in a chat API call.");W.n3b=T(300,392,"A file holds one example per line (a .jsonl file).");W.n3c=T(300,418,"The exact layout depends on the training tool you use.");
G[3]=[W.c3,W.n3,W.n3b,W.n3c];
/* 4 split */
W.c4=card(40,50,520,150,"1,500 clean examples (example)");
W.sg=[["#6f9bd8",384,0],["#e0b052",48,384],["#8fc16a",48,432]].map(([c,w,x])=>mk("rect",{x:60+x,y:100,width:0,height:44,fill:c,stroke:EDGE,"stroke-width":1.5},W.c4));W.sgw=[384,48,48];W.sgx=[60,444,492];
txt(W.c4,60,172,"80 percent",{fs:12,fill:MUTE});txt(W.c4,444,172,"10",{fs:12,fill:MUTE,a:"middle"});txt(W.c4,516,172,"10",{fs:12,fill:MUTE,a:"middle"});
W.lb=[["#6f9bd8","Train: 1,200","the model learns from these"],["#e0b052","Validation: 150","checks progress while training"],["#8fc16a","Test: 150","kept untouched until the end"]].map(([c,a,b],i)=>{const g=mk("g",{},svg);const y=250+i*56;mk("rect",{x:60,y:y-14,width:22,height:22,rx:5,fill:c,stroke:EDGE,"stroke-width":1.5},g);txt(g,98,y+2,a,{fs:16,wt:700});txt(g,300,y+2,b,{fs:13.5,fill:MUTE});return reg(g)});
W.n4=T(300,440,"Keep near-copies of one example on the same side of the split.");
G[4]=[W.c4,...W.lb,W.n4];
/* 5 quality */
W.c5=card(40,60,520,200,"Accuracy after fine-tuning (example %)");
W.qb=[bar(W.c5,60,126,480,"5,000 messy examples",71,100,"#b45309"),bar(W.c5,60,200,480,"500 clean examples",84,100,"#3f7a22")];
W.n5=T(300,310,"Same model, same task. Only the data differs.",{fill:TXT,fs:14,wt:600});W.n5b=T(300,340,"Quality beats quantity: the model copies what it is shown.");
G[5]=[W.c5,W.n5,W.n5b];
/* 6 solved */
W.ch=[["Collect","inbox","2,000"],["Clean","filter","1,500"],["Format","file-text","jsonl"],["Split","split","3 sets"]].map(([a,ic,v],i)=>{const x=100+i*133;return{p:P(a,x,200,{fs:15,icon:ic,fill:i<2?AMBER:GP,stroke:EDGE,tc:"#2a2118",ic:"#2a2118"}),v:T(x,246,v,{fs:13,fill:TXT,wt:700}),a:i<3?A(x+52,200,x+82,200):null}});
W.f6=P("Ready to train on",300,340,{fs:16,icon:"sparkles",fill:GP,stroke:GOOD,tc:GT,ic:GOOD});W.n6=T(300,400,"Counts are examples. The data is clean and ready.");
G[6]=[...W.ch.flatMap(c=>[c.p,c.v,c.a].filter(Boolean)),W.f6,W.n6];
hid(...ALL)}
const STEPS=[
tl=>{show(tl,W.c0,.3);show(tl,W.m0,3.4);show(tl,W.x0,4.2)},
tl=>{out(tl,G[0],0);W.src.forEach((s,i)=>show(tl,[s.a,s.b],.6+i*.8,.3));show(tl,W.pile,3.2);count(tl,W.cn,0,2000,3.6,1,v=>Math.round(v).toLocaleString("en-US"));show(tl,[W.n1,W.n1b],4.8,.5)},
tl=>{out(tl,G[1],0);show(tl,W.c2,.6);[W.r0,W.r1,W.r2].forEach((g,i)=>inn(tl,g,1.4+i*1.0));count(tl,W.tot2,2000,1500,4.6,.9,v=>Math.round(v).toLocaleString("en-US"));show(tl,[W.n2,W.n2b],5.6,.5)},
tl=>{out(tl,G[2],0);show(tl,W.c3,.6);show(tl,[W.n3,W.n3b,W.n3c],2.4,.7)},
tl=>{out(tl,G[3],0);show(tl,W.c4,.6);W.sg.forEach((r,i)=>{tl.set(r,{attr:{x:W.sgx[i]}},0);tl.to(r,{attr:{width:W.sgw[i]},duration:.7,ease:"power2.out"},1.4+i*.5)});show(tl,W.lb,2.6,.8);show(tl,W.n4,5.2)},
tl=>{out(tl,G[4],0);show(tl,W.c5,.6);grow(tl,W.qb[0],1.4);grow(tl,W.qb[1],2.4);show(tl,[W.n5,W.n5b],3.8,.5)},
tl=>{out(tl,G[5],0);W.ch.forEach((c,i)=>{show(tl,[c.p,c.v],.6+i*.8,.3);if(c.a)show(tl,c.a,1.0+i*.8)});show(tl,W.f6,4.2);show(tl,W.n6,4.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Can we train on our chats as they are?",h:"Raw data teaches the mess",b:`<p>Our support bot will learn from past chats. But raw chats hold duplicates, wrong answers, private details and replies in the wrong format.</p><p>The model copies what it sees, mistakes included.</p>`,k:"A model fine-tuned on messy data learns messy behaviour.",f:"The rows are made-up examples."},
{t:"Collecting",tag:"STEP 1",q:"Where do good examples come from?",h:"Collect input and ideal reply pairs",b:`<p>A <b>training example</b> is one input plus the ideal reply to it. Good sources are past tickets that agents approved, examples written by experts, and chats users rated helpful.</p><p>Say we gather 2,000 raw ones.</p>`,k:"Start from replies you already trust.",f:"2,000 is an example size."},
{t:"Cleaning",tag:"STEP 2",q:"What do we throw away?",h:"Clean before you train",b:`<p>Remove exact duplicates, which would overweight one answer. Remove wrong answers, such as the 90 day return window.</p><p>Mask private data, replacing a name or email with a placeholder, and keep the example.</p>`,k:"Fewer, trustworthy examples beat more with mistakes.",f:"The numbers removed are examples."},
{t:"Formatting",tag:"STEP 3",q:"What does the model actually receive?",h:"Put each example in the chat format",b:`<p>Each example becomes a short conversation with a <b>system</b> message, a <b>user</b> message and the ideal <b>assistant</b> reply.</p><p>All examples sit in one file, one per line.</p>`,k:"Training data should look exactly like the requests the model will get.",f:"Field names differ between training tools. Check your tool's documentation."},
{t:"Splitting",tag:"STEP 4",q:"How will we know it worked?",h:"Train, validation and test sets",b:`<p>Split the clean examples into three sets. The model learns from the <b>train</b> set. The <b>validation</b> set checks progress while training, to see it is not just memorising.</p><p>The <b>test</b> set stays untouched until the end.</p>`,k:"Never test on examples the model trained on.",f:"The 80, 10, 10 split is a common choice, not a rule."},
{t:"Quality",tag:"STEP 5",q:"Should we gather even more?",h:"Quality beats quantity",b:`<p>A few hundred clean, consistent examples can beat thousands of messy ones.</p><p>A research paper called LIMA reached strong results with about 1,000 carefully chosen examples.</p>`,k:"Spend your effort on better examples, not just more.",f:"The 71 and 84 are example numbers to show the idea, not measured results."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did we end up with?",h:"A clean, correctly formatted set",b:`<p>Our 2,000 raw chats became 1,500 clean examples, in the chat format, split into train, validation and test.</p><p>Now the bot learns the right behaviour, and we can measure it honestly.</p>`,k:"Collect, clean, format, split."}];
const LEARN=["Why raw data is risky","Where examples come from","What cleaning removes","What the chat format looks like","Why we split the data","Why quality beats quantity"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Hold the test set back so it measures examples the model never saw",1,"Right. Otherwise the score only shows memorising."],["Train on every example, including the test ones",0,"No. Then the test no longer shows how it does on new requests."],["Add more examples without checking them",0,"No. Mistakes in the data become mistakes in the model."]];

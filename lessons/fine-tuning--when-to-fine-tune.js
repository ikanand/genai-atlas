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
/* Running example: a support bot that must reply in a fixed JSON format and house tone. All numbers are examples. */
const G=[];
function buildWorld(){resetWorld();
W.p=card(40,60,520,160,"Prompt sent with every request (example)");L(W.p,60,112,["Answer as JSON with fields answer and next_step.","Use our friendly, short house tone.","Never promise a refund.","... about 600 tokens of rules in total"]);
W.a0=A(300,224,300,246);W.m0=MODEL("Model",300,268);W.a0b=A(300,292,300,322);
W.r0=card(40,330,520,80,"Reply");txt(W.r0,60,384,"Sure! Your refund is on its way.",{fs:15,wt:700});
W.x0=BADP("not JSON, and a promise we never make",300,448);W.n0=T(300,500,"A long prompt costs tokens on every call and can still be ignored.");
G[0]=[W.p,W.a0,W.m0,W.a0b,W.r0,W.x0,W.n0];
/* 1 habit */
W.c1=card(40,70,250,240,"Prompt only");W.c2=card(310,70,250,240,"After fine-tuning");
[[W.c1,7],[W.c2,10]].forEach(([g,n])=>{for(let i=0;i<10;i++){mk("rect",{x:(g===W.c1?59:329)+(i%5)*44,y:112+Math.floor(i/5)*48,width:36,height:36,rx:7,fill:i<n?"#9ccc6b":"#f0a58a",stroke:EDGE,"stroke-width":1.5},g)}txt(g,(g===W.c1?165:435),262,n+" of 10 in the right format",{fs:13,wt:700,a:"middle"})});
W.n1=T(300,350,"Example numbers: replies in the right format, out of 10 tries.");W.n1b=T(300,392,"Fine-tuning shows the model many finished examples,",{fill:TXT,fs:14.5,wt:600});W.n1c=T(300,416,"so the format and tone become its habit.",{fill:TXT,fs:14.5,wt:600});
G[1]=[W.c1,W.c2,W.n1,W.n1b,W.n1c];
/* 2 narrow */
W.c3=card(40,60,520,270,"Sorting support tickets into 5 types (example accuracy, %)");
W.bb=[bar(W.c3,60,130,480,"Large general model",91,100,"#2f5d9c"),bar(W.c3,60,200,480,"Small model, not tuned",62,100,"#b45309"),bar(W.c3,60,270,480,"Small model, fine-tuned",90,100,"#3f7a22")];
W.n2=T(300,376,"A narrow task has one clear job and many examples.");W.n2b=T(300,400,"There a small tuned model can match a large one,");W.n2c=T(300,424,"and it is cheaper and faster to run.");
G[2]=[W.c3,W.n2,W.n2b,W.n2c];
/* 3 cost */
W.c4=card(40,60,520,300,"Prompt tokens in every request (example)");
W.cb=[bar(W.c4,60,130,480,"Long prompt with all the rules",650,700,"#b45309"),bar(W.c4,60,200,480,"Short prompt after fine-tuning",60,700,"#3f7a22")];
txt(W.c4,60,260,"1,000 requests at an example $1 per million tokens",{fs:12,fill:MUTE,wt:600});
txt(W.c4,60,292,"long prompt",{fs:14.5,wt:700});W.v1=txt(W.c4,540,292,"$0",{fs:18,wt:700,a:"end",fill:BAD});
txt(W.c4,60,330,"short prompt",{fs:14.5,wt:700});W.v2=txt(W.c4,540,330,"$0",{fs:18,wt:700,a:"end",fill:GOOD});
W.n3=T(300,404,"Training costs money once, so it pays off at high volume.");W.n3b=T(300,428,"Shorter prompts also let the answer start sooner.");
G[3]=[W.c4,W.n3,W.n3b];
/* 4 stale */
W.c5=card(40,60,250,130,"Monday: tuned on the list");txt(W.c5,60,130,"Pro plan: $20",{fs:20,wt:700});
W.c6=card(310,60,250,130,"Friday: real price changes");txt(W.c6,330,130,"Pro plan: $24",{fs:20,wt:700,fill:GOOD});
W.m4=MODEL("Tuned model",300,236);W.x4=BADP("says $20, which is out of date",300,290);
W.g4=GOODP("a lookup at question time says $24",300,350);
W.n4=T(300,412,"Weights are the numbers a model learned in training.",{fs:13});W.n4b=T(300,436,"Facts that change belong in a lookup (RAG end to end),",{fs:13});W.n4c=T(300,460,"not in the weights.",{fs:13});
G[4]=[W.c5,W.c6,W.m4,W.x4,W.g4,W.n4,W.n4b,W.n4c];
/* 5 order */
const ST=[["1  Prompt","Try first. Cheap and instant to change."],["2  Retrieval","For facts that are missing or change often."],["3  Fine-tune","For format, style, a narrow task or lower cost."]];
W.st=ST.map((s,i)=>{const g=card(60,60+i*130,480,88);txt(g,80,100+i*130,s[0],{fs:17,wt:700});txt(g,80,128+i*130,s[1],{fs:13.5,fill:MUTE});return g});
W.sa=[A(300,150,300,186),A(300,280,300,316)];
W.n5=T(300,478,"Test after each step. Move on only if the problem remains.");
G[5]=[...W.st,...W.sa,W.n5];
/* 6 solved */
W.rw=[["Fixed JSON format and tone","fine-tune"],["Weekly price list","retrieval"],["Plain instructions","prompt first"]].map((r,i)=>{const y=110+i*90;return{a:INP(r[0],160,y),b:A(290,y,340,y),c:GOODP(r[1],450,y,{fs:14})}});
W.f6=P("Lightest tool for each need",300,420,{fs:15,icon:"sparkles",fill:GP,stroke:GOOD,tc:GT,ic:GOOD});
G[6]=[...W.rw.flatMap(r=>[r.a,r.b,r.c]),W.f6];
hid(...ALL)}
const STEPS=[
tl=>{show(tl,[W.p],.3);show(tl,[W.a0,W.m0,W.a0b],1.2,.3);show(tl,W.r0,2.4);show(tl,W.x0,3.4);show(tl,W.n0,4.4)},
tl=>{out(tl,G[0],0);show(tl,[W.c1,W.c2],.6,.5);show(tl,[W.n1,W.n1b,W.n1c],2.2,.7)},
tl=>{out(tl,G[1],0);show(tl,W.c3,.6);W.bb.forEach((b,i)=>grow(tl,b,1.4+i*.9));show(tl,[W.n2,W.n2b,W.n2c],4.4,.5)},
tl=>{out(tl,G[2],0);show(tl,W.c4,.6);grow(tl,W.cb[0],1.4);grow(tl,W.cb[1],2.4);count(tl,W.v1,0,.65,3.4,.7,v=>"$"+v.toFixed(2));count(tl,W.v2,0,.06,3.8,.7,v=>"$"+v.toFixed(2));show(tl,[W.n3,W.n3b],5,.5)},
tl=>{out(tl,G[3],0);show(tl,[W.c5,W.c6],.6,.6);show(tl,W.m4,2);show(tl,W.x4,2.8);show(tl,W.g4,4.2);show(tl,[W.n4,W.n4b,W.n4c],5.4,.5)},
tl=>{out(tl,G[4],0);W.st.forEach((g,i)=>{show(tl,g,.6+i*1.2);if(i<2)show(tl,W.sa[i],1.1+i*1.2)});show(tl,W.n5,4.6)},
tl=>{out(tl,G[5],0);W.rw.forEach((r,i)=>{show(tl,[r.a,r.b,r.c],.6+i*1.1,.35)});show(tl,W.f6,4.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why would anyone change the model itself?",h:"A long prompt that is still ignored",b:`<p>Our running example is a support bot. It must always reply in a fixed <b>JSON</b> format (a strict, machine-readable layout) and in a friendly house tone.</p><p>We paste about 600 tokens of rules into every request, and it still sometimes breaks them.</p>`,k:"Instructions in the prompt are repeated on every call and can still be ignored.",f:"All numbers in this lesson are examples to show the idea."},
{t:"Format and style",tag:"STEP 1",q:"Can we teach the habit instead of repeating the rules?",h:"Fine-tuning builds in a format and style",b:`<p><b>Fine-tuning</b> means training an existing model a little more on your own examples of good answers.</p><p>After seeing many finished replies, the model follows the format by habit, so it breaks the rules less often.</p>`,k:"Fine-tuning is best at behaviour: format, tone and style.",f:"The 7 and 10 are example results, not a promise. Always measure on your own test set."},
{t:"Narrow tasks",tag:"STEP 2",q:"Do we need a big model for a small job?",h:"A small tuned model can win a narrow job",b:`<p>Take one narrow job, such as sorting tickets into 5 types. A small model trained on your labelled tickets can score close to a large general model.</p><p>Small models cost less to run and answer faster.</p>`,k:"Narrow job plus many examples is where a small tuned model shines.",f:"Accuracy values are examples. Results depend on the task and the data."},
{t:"Cost and speed",tag:"STEP 3",q:"What does that save?",h:"A short prompt on every request",b:`<p>Once the rules live inside the model, the prompt can shrink from 650 tokens to 60. Over 1,000 requests at an example price of $1 per million tokens, that is $0.65 against $0.06.</p><p>Fewer tokens also means a faster first word.</p>`,k:"At high volume, shorter prompts and a smaller model cut cost and latency.",f:"The saving counts only the prompt. Training has its own one-time cost, and prices are examples."},
{t:"Not for facts",tag:"STEP 4",q:"Can we also teach it our facts?",h:"Fine-tuning is a poor way to add changing facts",b:`<p>Say we train on Monday's price list, and on Friday the price changes. The model still says $20, because the old number is baked into its <b>weights</b>, the numbers it learned.</p><p>Looking the price up when the question arrives gives $24 and stays current.</p>`,k:"Use fine-tuning for how to answer, and a lookup for what is true now."},
{t:"The order",tag:"STEP 5",q:"So which tool do I try first?",h:"Lightest tool first",b:`<p>Start with the prompt, because it is cheap and instant to change. Add retrieval when facts are missing or change.</p><p>Fine-tune last, for format, style, a narrow task or cost, and test after each step.</p>`,k:"Prompt, then retrieval, then fine-tuning, one at a time.",f:"Retrieval is covered in the RAG chapter and the choice in Prompt, RAG or fine-tune."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What does our support bot use?",h:"Each need gets the right tool",b:`<p>The fixed JSON format and house tone go into the model by fine-tuning. The weekly price list comes from a lookup.</p><p>The prompt keeps only plain instructions, so it is short.</p>`,k:"Fine-tune behaviour, look up facts, keep the prompt short."}];
const LEARN=["Why long prompts struggle","What fine-tuning is good at","When a small tuned model wins","How cost and speed improve","Why facts do not belong in weights","The order: prompt, retrieval, fine-tune"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Fine-tune for format and tone, and look up the weekly prices",1,"Right. Behaviour goes into the model; facts that change stay in a lookup."],["Fine-tune on each week's price list",0,"No. The tuned model would be stale again by the next change."],["Make the prompt longer",0,"No. That raises cost on every call and rules can still be ignored."]];

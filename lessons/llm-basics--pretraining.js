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
/* Running example: "The capital of France is". Percentages and sizes are examples unless stated. */
function buildWorld(){resetWorld();ALL=[];
/* 0 problem */
W.u0=G();box(W.u0,60,70,480,56);txt(W.u0,76,94,"Prompt",{fs:12,fill:MUTE,wt:600});txt(W.u0,76,116,"The capital of France is",{fs:15,wt:600});
W.m0=G();box(W.m0,60,150,480,90,{fill:"#4b4339"});txt(W.m0,76,174,"Brand-new model, parameters set at random",{fs:12,fill:"#d8cfc2",wt:600});txt(W.m0,76,212,"zq flum 7 tree oven",{fs:16,wt:600,fill:"#fffaf3"});
W.x0=P("random output: it knows nothing yet",{fs:14.5,icon:"x",...NO},300,290);
W.n0=T(300,350,"A model is made of millions to billions of numbers, called parameters.",{fs:12.5,fill:MUTE,a:"middle"});
W.n0b=T(300,372,"New, they are random. Training adjusts them until the model is useful.",{fs:12.5,fill:MUTE,a:"middle"});
W.n0c=T(300,394,"What text do we train it on, and what is the lesson?",{fs:12.5,fill:MUTE,a:"middle",wt:600});
/* 1 data */
const SRC=[["Web pages","globe","pages, forums, news"],["Books","book-open","long, careful writing"],["Code","code","programs and docs"],["Reference","file-text","encyclopedia style text"]];
W.s1=SRC.map((s,i)=>{const x=i%2?310:40,y=76+Math.floor(i/2)*96;const g=G();box(g,x,y,250,80);IC(g,s[1],x+16,y+16,22);txt(g,x+48,y+33,s[0],{fs:15,wt:700});txt(g,x+16,y+62,s[2],{fs:12.5,fill:MUTE});return g});
W.a1=AR(300,270,300,300);
W.c1=P("clean: remove duplicates and junk",{fs:13.5,icon:"filter",...BL},300,326);
W.a1b=AR(300,350,300,378);
W.t1=P("tokens: trillions of them",{fs:14.5,icon:"hash",...OK},300,402);
W.n1=T(300,452,"Large models are trained on trillions of tokens. Exact data sets",{fs:12.5,fill:MUTE,a:"middle"});
W.n1b=T(300,473,"are usually not published; the four sources shown are typical.",{fs:12.5,fill:MUTE,a:"middle"});
/* 2 objective */
W.q2=chipRow(["The"," capital"," of"," France"," is"].map(s=>s.replace(/^ /,"·")),80,15,70);
W.slot2=G();mk("rect",{x:440,y:62,width:70,height:36,rx:8,fill:"none",stroke:BAD,"stroke-width":2,"stroke-dasharray":"5 4"},W.slot2);txt(W.slot2,475,86,"hidden",{fs:13,fill:BAD,a:"middle",wt:700});
W.k2=T(300,130,"The real next token in the text is Paris. That is the answer key.",{fs:13,fill:MUTE,a:"middle",wt:600});
W.p2=G();box(W.p2,60,160,480,230);txt(W.p2,76,186,"Model's guess for the hidden token (example, early in training)",{fs:12,fill:MUTE,wt:600});
const GS=[["Paris",4,GOOD],["London",6,"#b45309"],["banana",3,"#b45309"],["the",9,"#b45309"],["all other tokens",78,"#b8ad9d"]];
GS.forEach((r,i)=>{const y=208+i*34;txt(W.p2,76,y+14,r[0],{fs:14,wt:700});BAR(W.p2,230,y,240,r[1],100,r[2]);txt(W.p2,524,y+14,r[1]+"%",{fs:14,wt:700,a:"end"})});
W.x2=P("the real token got only 4 percent",{fs:14,icon:"x",...NO},300,424);
W.n2=T(300,472,"No person labels anything: the text itself holds the question and the answer.",{fs:12.5,fill:MUTE,a:"middle"});
/* 3 loop */
const LP=[["1  Take a piece of text",40,90,"file-text"],["2  Predict the next token",320,90,"brain"],["3  Compare with the real token",320,200,"scale"],["4  Nudge the parameters a little",40,200,"sliders-horizontal"]];
W.l3=LP.map(l=>{const g=G();box(g,l[1],l[2],240,70);IC(g,l[3],l[1]+12,l[2]+24,22);txt(g,l[1]+44,l[2]+31,l[0].slice(3),{fs:13.5,wt:700});txt(g,l[1]+44,l[2]+52,"step "+l[0][0],{fs:12,fill:MUTE});return g});
W.la=[AR(280,125,320,125),AR(440,160,440,200),AR(320,235,280,235),AR(160,200,160,160)];
W.m3=G();box(W.m3,40,320,520,110);txt(W.m3,56,346,"Chance given to Paris (example)",{fs:12,fill:MUTE,wt:600});
W.mb3=BAR(W.m3,56,366,400,0,100,GOOD,24);W.mt3=txt(W.m3,544,385,"0%",{fs:20,wt:700,a:"end"});
W.mn3=txt(W.m3,56,418,"after many repeats",{fs:12.5,fill:MUTE});
W.n3=T(300,466,"Repeat this for trillions of tokens. Facts and grammar get stored",{fs:12.5,fill:MUTE,a:"middle"});
W.n3b=T(300,487,"in the parameters because they make predictions better.",{fs:12.5,fill:MUTE,a:"middle"});
/* 4 base model */
W.b4=G();box(W.b4,40,70,520,150);txt(W.b4,56,94,"Text to continue",{fs:12,fill:MUTE,wt:600});txt(W.b4,56,122,"The capital of France is",{fs:15,wt:600});
W.ar4=AR(300,136,300,152);txt(W.b4,56,176,"Base model continues:  Paris, a city on the Seine.",{fs:14.5,wt:700,fill:GOOD});
W.ok4=P("knowledge is there",{fs:13.5,icon:"check",...OK},300,246);
W.b4b=G();box(W.b4b,40,290,520,150,{fill:"#eef3ff",stroke:"#1d4ed8"});txt(W.b4b,56,314,"A question to answer",{fs:12,fill:MUTE,wt:600});txt(W.b4b,56,342,"What is the capital of France?",{fs:15,wt:600});
txt(W.b4b,56,384,"Base model continues:  What is the capital of Germany?",{fs:13.5,wt:700,fill:BAD});txt(W.b4b,56,408,"What is the capital of Italy? What is the capital of ...",{fs:13.5,wt:700,fill:BAD});
W.x4=P("it continues text, it does not answer you",{fs:13.5,icon:"x",...NO},300,470);
W.n4=T(300,512,"A model at this stage is called a base model. Next lesson: manners.",{fs:12.5,fill:MUTE,a:"middle"});
/* 5 cost */
const CO=[["Data","database","trillions of tokens, cleaned and filtered"],["Hardware","cpu","thousands of GPUs, chips built for this maths"],["Time","timer","weeks to months of continuous running"],["Money","coins","very large at frontier scale; few can afford it"]];
W.c5=CO.map((c,i)=>{const y=74+i*72;const g=G();box(g,40,y,520,60);IC(g,c[1],56,y+19,22);txt(g,96,y+27,c[0],{fs:15,wt:700});txt(g,96,y+47,c[2],{fs:12.5,fill:MUTE});return g});
W.sc5=P("more parameters, data and compute: lower prediction error",{fs:13,icon:"trending-down",...OK},300,386);
W.n5=T(300,436,"Typical orders of magnitude, not the figures of one model.",{fs:12.5,fill:MUTE,a:"middle"});
W.n5b=T(300,457,"Most teams start from a model someone else pretrained.",{fs:12.5,fill:MUTE,a:"middle"});
/* 6 solved */
W.u6=G();box(W.u6,60,70,480,56);txt(W.u6,76,94,"Prompt",{fs:12,fill:MUTE,wt:600});txt(W.u6,76,116,"The capital of France is",{fs:15,wt:600});
W.m6=G();box(W.m6,60,150,480,90,{fill:"#4b4339"});txt(W.m6,76,174,"Pretrained base model",{fs:12,fill:"#d8cfc2",wt:600});txt(W.m6,76,212,"Paris",{fs:18,wt:700,fill:"#fffaf3"});
W.ok6=P("a sensible next token, learned from text",{fs:14,icon:"check",...OK},300,282);
W.r6=["text","predict","compare","nudge"].map((t,i)=>P(t,{fs:13,...BL},105+i*130,350));
W.ra6=[0,1,2].map(i=>AR(155+i*130,350,185+i*130,350));
W.n6=T(300,410,"Knowledge: yes. Following instructions: not yet.",{fs:13,fill:MUTE,a:"middle",wt:600});
hid(ALL);
}
const STEPS=[
tl=>{inn(tl,W.u0,.3);inn(tl,W.m0,1.4);shw(tl,W.x0,3);inn(tl,W.n0,4.4);inn(tl,W.n0b,4.8);inn(tl,W.n0c,5.6)},
tl=>{clr(tl,[]);W.s1.forEach((g,i)=>inn(tl,g,.3+i*.5));tl.to(W.a1,{autoAlpha:1,duration:.3},2.5);shw(tl,W.c1,2.8);tl.to(W.a1b,{autoAlpha:1,duration:.3},3.8);shw(tl,W.t1,4.1);inn(tl,W.n1,5.4);inn(tl,W.n1b,5.8)},
tl=>{clr(tl,[]);inn(tl,W.q2,.3);inn(tl,W.slot2,1);inn(tl,W.k2,1.8);inn(tl,W.p2,3);shw(tl,W.x2,5);inn(tl,W.n2,6.2)},
tl=>{clr(tl,[]);W.l3.forEach((g,i)=>{inn(tl,g,.3+i*.8);tl.to(W.la[i],{autoAlpha:1,duration:.3},.9+i*.8)});inn(tl,W.m3,4);tl.fromTo(W.mb3,{attr:{width:16}},{attr:{width:364},duration:2.4,ease:"power2.out"},4.4);count(tl,W.mt3,4,91,4.4,2.4,v=>Math.round(v)+"%");inn(tl,W.n3,7);inn(tl,W.n3b,7.4)},
tl=>{clr(tl,[]);inn(tl,W.b4,.3);shw(tl,W.ok4,1.8);inn(tl,W.b4b,3);shw(tl,W.x4,5);inn(tl,W.n4,6.2)},
tl=>{clr(tl,[]);W.c5.forEach((g,i)=>inn(tl,g,.3+i*.8));shw(tl,W.sc5,3.9);inn(tl,W.n5,5);inn(tl,W.n5b,5.4)},
tl=>{clr(tl,[]);inn(tl,W.u6,.3);inn(tl,W.m6,1.2);shw(tl,W.ok6,2.4);W.r6.forEach((g,i)=>{shw(tl,g,3.2+i*.4);if(i<3)tl.to(W.ra6[i],{autoAlpha:1,duration:.3},3.5+i*.4)});inn(tl,W.n6,5.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Where does a model's knowledge come from?",h:"A new model knows nothing",b:`<p>We give a brand-new model the start of a sentence: <b>"The capital of France is"</b>. It answers with nonsense.</p><p>A model is made of billions of numbers called <b>parameters</b>. At the start they are random, so training has to set them.</p>`,k:"Training is the process that sets the parameters."},
{t:"Data",tag:"STEP 1",q:"What do we train it on?",h:"A huge pile of ordinary text",b:`<p>We collect text from web pages, books, code and reference works. We remove duplicates and junk, then cut it into tokens, the small pieces of text from the <i>Token</i> lesson.</p><p>The amount is trillions of tokens for large models.</p>`,k:"Pretraining data is a very large collection of cleaned text.",f:"Real data sets differ and are mostly not published. Sizes are typical, not exact."},
{t:"Objective",tag:"STEP 2",q:"What is the model asked to do with it?",h:"Guess the next token",b:`<p>Take a sentence from the data and hide its last token. The model guesses it, and the real token in the text is the answer key.</p><p>Early on it gives Paris only 4 percent. Nobody had to label anything.</p>`,k:"The task is next-token prediction, and the text provides the answers.",f:"The percentages are examples."},
{t:"Learning",tag:"STEP 3",q:"How does a wrong guess become knowledge?",h:"Compare, nudge, repeat",b:`<p>After each guess, training compares it with the real token and nudges the parameters so that the real token becomes slightly more likely.</p><p>Repeated for trillions of tokens, the chance for Paris climbs. Facts and grammar end up stored in the parameters.</p>`,k:"Each small nudge makes real text a bit more likely. Millions of nudges add up.",f:"The 91 percent is an example for one sentence."},
{t:"Base model",tag:"STEP 4",q:"So is it ready to use?",h:"It knows a lot but has no manners",b:`<p>The result is a <b>base model</b>. It continues text well, so it completes our sentence with Paris.</p><p>But asked a question, it may just continue with more questions. It was trained to continue documents, not to help you.</p>`,k:"Pretraining gives knowledge, not behaviour.",f:"Base models vary; continuing a question with more questions is a common failure."},
{t:"Cost",tag:"STEP 5",q:"What does all this cost?",h:"Weeks of compute on thousands of chips",b:`<p>Pretraining needs a lot of data, many GPUs (chips built for this kind of maths) and weeks to months of running.</p><p>Bigger models with more data and compute usually predict better. That is why few organisations pretrain from scratch.</p>`,k:"Pretraining is the most expensive step, so most teams reuse a pretrained model.",f:"Scale words are typical orders of magnitude, not figures for one model."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did we get for our sentence?",h:"Paris, from learned knowledge",b:`<p>After pretraining, the same sentence gets a sensible answer, <b>Paris</b>. The model learned it by guessing the next token over and over.</p><p>To make it answer questions politely, we need a second stage, covered in <i>Post-training</i>.</p>`,k:"Text, predict, compare, nudge: repeated on a huge scale."}];
const LEARN=["Why a new model is useless","What pretraining data is","The next-token objective","How guesses become knowledge","What a base model is","Why pretraining is costly"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It learns to predict the next token on a huge amount of text",1,"Right. Knowledge comes from that one simple task at huge scale."],["People write the right answer for every sentence",0,"No. The next token in the text is the answer key, so no labelling is needed."],["It is told the rules of grammar first",0,"No. Grammar is learned from examples, not written in as rules."]];

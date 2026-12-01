/* Running example: the text "The capital of France is" and the answer "Paris". */
const MODEL={x:150,y:190,w:300,h:210};
function llmBox(p){const g=mk("g",{},p);mk("rect",{x:MODEL.x,y:MODEL.y,width:MODEL.w,height:MODEL.h,rx:16,fill:DARK,stroke:EDGE,"stroke-width":2,filter:"url(#sh)"},g);return g}
function buildWorld(){resetWorld();
/* step 1: text in, black box, text out */
W.inp=mk("g",{},svg);box(W.inp,100,50,400,56);const mi=iconEl("message-square",18);mi.setAttribute("x",116);mi.setAttribute("y",69);mi.setAttribute("color",TXT);W.inp.appendChild(mi);txt(W.inp,146,85,"The capital of France is",{fs:16,wt:600});txt(W.inp,300,40,"text in",{fs:12.5,fill:MUTE,a:"middle"});
W.a1=arrow(svg,300,108,300,186);
W.box=llmBox(svg);const bi=iconEl("brain",34);bi.setAttribute("x",283);bi.setAttribute("y",232);bi.setAttribute("color","#fffaf3");W.box.appendChild(bi);W.boxT=txt(W.box,300,306,"LLM",{fs:26,wt:700,fill:"#fffaf3",a:"middle"});W.boxS=txt(W.box,300,334,"large language model",{fs:13,fill:"#d8cdbd",a:"middle"});
W.a2=arrow(svg,300,402,300,476);
W.outp=pill(svg,"Paris",{fs:22,fill:"#cfe5b4",stroke:GOOD});S(W.outp,{x:300,y:512});W.outT=txt(svg,300,560,"text out",{fs:12.5,fill:MUTE,a:"middle"});
W.pk=dot(svg);
/* step 2: snapshot of text */
const docs=[["file-text","book"],["globe","web page"],["code","code"],["newspaper","article"],["messages-square","forum"],["graduation-cap","manual"]];
W.docs=docs.map((d,i)=>{const g=mk("g",{},svg);box(g,-48,-24,96,48,{rx:8,flat:1});const e=iconEl(d[0],16);e.setAttribute("x",-40);e.setAttribute("y",-8);e.setAttribute("color",TXT);g.appendChild(e);txt(g,-20,5,d[1],{fs:12,wt:600});return g});
W.snapT=txt(svg,300,150,"a snapshot of text, collected once",{fs:15,wt:600,a:"middle"});
W.frz=pill(svg,"frozen after training",{fs:14,icon:"snowflake",fill:"#dbe7ff",stroke:"#1d4ed8",tc:"#1e3a8a",ic:"#1d4ed8"});S(W.frz,{x:300,y:440});
/* step 3: learn what follows */
W.ex=["The capital of France is Paris","Paris is the capital of France","The Eiffel Tower is in Paris"].map((s,i)=>{const g=mk("g",{},svg);box(g,60,120+i*80,480,56,{flat:1});const last=s.split(" ").pop();const w=s.length*9.6;mk("rect",{x:80+(s.length-last.length)*9.6-3,y:138+i*80,width:last.length*9.6+6,height:24,rx:5,fill:"#fde68a"},g);txt(g,80,156+i*80,s,{fs:16,wt:600});return g});
W.exT=pill(svg,"learning task: guess the word that comes next",{fs:14,icon:"target",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"});S(W.exT,{x:300,y:394});
W.exN=txt(svg,300,448,"The model sees this pattern again and again in different texts.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 4: parameters */
W.dots=[];for(let r=0;r<6;r++)for(let c=0;c<15;c++){W.dots.push(mk("circle",{cx:168+c*17.6,cy:244+r*19,r:5,fill:"#e0b052","fill-opacity":.25+((c*7+r*13)%10)/14},svg))}
W.parT=txt(svg,300,222,"parameters",{fs:15,wt:700,fill:"#fffaf3",a:"middle"});
W.parN=pill(svg,"0",{fs:24,w:230,fill:PAPER});S(W.parN,{x:300,y:450});W.parNt=W.parN.querySelector("text");
W.parL=txt(svg,300,500,"numbers set during training. This model: 7 billion (example size).",{fs:13,fill:MUTE,a:"middle"});
W.parL2=txt(svg,300,522,"The model stores patterns in them, not a copy of the pages.",{fs:13,fill:MUTE,a:"middle"});
/* step 5: base vs chat */
W.col=[0,1].map(i=>{const x=20+i*300;const g=mk("g",{},svg);panel(g,x,70,260,420,i?"Chat model":"Base model",i?"message-circle":"file-pen-line",{head:i?"#cfe5b4":"#fde9d6"});txt(g,x+16,128,"You type",{fs:12,fill:MUTE,wt:600});box(g,x+12,138,236,48,{flat:1,rx:8});txt(g,x+22,167,"What is the capital of France?",{fs:12,wt:600});
txt(g,x+16,224,i?"It answers":"It continues the text",{fs:12,fill:MUTE,wt:600});return g});
W.baseOut=mk("g",{},svg);box(W.baseOut,32,234,236,150,{flat:1,rx:8,fill:"#fde9d6"});["What is the capital of Germany?","What is the capital of Italy?","What is the capital of Spain?"].forEach((s,i)=>txt(W.baseOut,42,262+i*34,s,{fs:11.5,wt:600}));txt(W.baseOut,42,372,"...",{fs:14});
W.chatOut=mk("g",{},svg);box(W.chatOut,332,234,236,60,{flat:1,rx:8,fill:"#cfe5b4"});txt(W.chatOut,342,270,"The capital of France is Paris.",{fs:12,wt:600});
W.bNote=txt(svg,150,430,"keeps writing more of the same",{fs:12.5,fill:BAD,a:"middle",wt:600});W.cNote=txt(svg,450,330,"does what you asked",{fs:12.5,fill:GOOD,a:"middle",wt:600});
W.cNote2=txt(svg,450,430,"trained to follow instructions",{fs:12,fill:MUTE,a:"middle"});
/* step 6: can do */
const can=[["file-text","Summarise"],["languages","Translate"],["pen-line","Draft"],["tags","Classify"],["code","Write code"],["lightbulb","Explain"]];
W.can=can.map((c,i)=>{const g=mk("g",{},svg);const x=60+(i%2)*250,y=100+Math.floor(i/2)*120;box(g,x,y,230,92,{fill:"#e6f1dc"});const e=iconEl(c[0],30);e.setAttribute("x",x+20);e.setAttribute("y",y+31);e.setAttribute("color",GOOD);g.appendChild(e);txt(g,x+66,y+53,c[1],{fs:18,wt:700});return g});
W.canT=pill(svg,"all of these are language tasks",{fs:14,fill:GREENBG,stroke:GOOD,tc:"#2c4a17"});S(W.canT,{x:300,y:500});
/* step 7: cannot do */
const lim=[["calendar-x","Knows only what was in its snapshot","lesson: Knowledge cutoff"],["badge-alert","Can sound sure and still be wrong","lesson: Hallucination"],["eraser","Keeps no memory between calls","lesson: Stateless calls"]];
W.lim=lim.map((c,i)=>{const g=mk("g",{},svg);const y=90+i*130;box(g,50,y,500,104,{fill:"#fde9d6"});const e=iconEl(c[0],30);e.setAttribute("x",72);e.setAttribute("y",y+37);e.setAttribute("color",BAD);g.appendChild(e);txt(g,120,y+48,c[1],{fs:16,wt:700});txt(g,120,y+76,c[2],{fs:13,fill:MUTE});return g});
/* step 8: recap */
W.rc=pill(svg,"snapshot → patterns in frozen numbers → text in, text out",{fs:13,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rc,{x:300,y:584});
W.chatTag=pill(svg,"chat model",{fs:13,icon:"message-circle",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.chatTag,{x:150,y:170});
W.snapTag=pill(svg,"learned from a text snapshot",{fs:12.5,icon:"snowflake",fill:"#dbe7ff",stroke:"#1d4ed8",tc:"#1e3a8a",ic:"#1d4ed8"});S(W.snapTag,{x:300,y:422});
hid(W.inp,W.a1,W.box,W.a2,W.outp,W.outT,W.pk,...W.docs,W.snapT,W.frz,...W.ex,W.exT,W.exN,...W.dots,W.parT,W.parN,W.parL,W.parL2,...W.col,W.baseOut,W.chatOut,W.bNote,W.cNote,W.cNote2,...W.can,W.canT,...W.lim,W.rc,W.chatTag,W.snapTag);
}
const DOCPOS=[[70,120],[70,200],[70,280],[70,360],[530,160],[530,280]];
const STEPS=[
/* 1 problem: a black box */
tl=>{inn(tl,W.inp,.3);tl.to(W.a1,{autoAlpha:1,duration:.4},1.0);tl.to(W.box,{autoAlpha:1,duration:.6},1.2);
travel(tl,W.pk,300,110,300,196,1.8,.8);tl.to(W.box,{scale:1.03,svgOrigin:"300 295",duration:.3,yoyo:true,repeat:1},2.6);
tl.to(W.a2,{autoAlpha:1,duration:.4},3.2);travel(tl,W.pk,300,404,300,486,3.5,.8);inn(tl,W.outp,4.2,{y0:512});inn(tl,W.outT,4.6)},
/* 2 snapshot */
tl=>{out(tl,[W.inp,W.a1,W.a2,W.outp,W.outT],0,.4);inn(tl,W.snapT,.5);
W.docs.forEach((g,i)=>{tl.fromTo(g,{autoAlpha:0,x:DOCPOS[i][0],y:DOCPOS[i][1]},{autoAlpha:1,duration:.4},.9+i*.25);tl.to(g,{x:300,y:295,scale:.3,autoAlpha:0,duration:.9,ease:"power2.in"},2.6+i*.3)});
tl.to(W.box,{scale:1.04,svgOrigin:"300 295",duration:.25,yoyo:true,repeat:5},3.0);inn(tl,W.frz,5.0,{y0:440})},
/* 3 learn what follows */
tl=>{out(tl,[W.snapT,W.frz,W.box],0,.4);W.ex.forEach((g,i)=>inn(tl,g,.5+i*.9));tl.to(W.ex.map(g=>g.querySelector("rect:nth-of-type(2)")),{attr:{fill:"#fbbf24"},duration:.25,yoyo:true,repeat:3},3.4);inn(tl,W.exT,4.4,{y0:394});inn(tl,W.exN,5.2)},
/* 4 parameters */
tl=>{out(tl,[...W.ex,W.exT,W.exN],0,.4);tl.to(W.box,{autoAlpha:1,duration:.5},.4);tl.to(W.boxT,{autoAlpha:0,duration:.2},.4);tl.to(W.boxS,{autoAlpha:0,duration:.2},.4);tl.to(W.box.querySelector("svg"),{autoAlpha:0,duration:.2},.4);
tl.to(W.parT,{autoAlpha:1,duration:.4},.9);tl.fromTo(W.dots,{autoAlpha:0},{autoAlpha:1,duration:.5,stagger:{each:.012,from:"random"}},1.0);
tl.to(W.dots,{attr:{"fill-opacity":.9},duration:.3,stagger:{each:.01,from:"random"},yoyo:true,repeat:1},2.4);
inn(tl,W.parN,3.2,{y0:450});count(tl,W.parNt,0,7e9,3.4,1.8,v=>Math.round(v).toLocaleString("en-US"));inn(tl,W.parL,5.4);inn(tl,W.parL2,6.0)},
/* 5 base vs chat */
tl=>{out(tl,[W.box,W.parT,...W.dots,W.parN,W.parL,W.parL2],0,.4);tl.to(W.col[0],{autoAlpha:1,duration:.5},.5);tl.to(W.col[1],{autoAlpha:1,duration:.5},.9);
tl.to(W.baseOut,{autoAlpha:1,duration:.5},1.8);W.baseOut.querySelectorAll("text").forEach((t,i)=>tl.fromTo(t,{autoAlpha:0},{autoAlpha:1,duration:.3},1.9+i*.4));inn(tl,W.bNote,3.4);
tl.to(W.chatOut,{autoAlpha:1,duration:.5},4.2);inn(tl,W.cNote,4.9);inn(tl,W.cNote2,5.6)},
/* 6 can do */
tl=>{out(tl,[...W.col,W.baseOut,W.chatOut,W.bNote,W.cNote,W.cNote2],0,.4);W.can.forEach((g,i)=>inn(tl,g,.5+i*.5));inn(tl,W.canT,3.8,{y0:500})},
/* 7 cannot do */
tl=>{out(tl,[...W.can,W.canT],0,.4);W.lim.forEach((g,i)=>inn(tl,g,.5+i*.9))},
/* 8 solved */
tl=>{out(tl,W.lim,0,.4);tl.set(W.outT,{autoAlpha:0},0);
tl.set(W.inp,{y:0},0);inn(tl,W.inp,.6);tl.to(W.a1,{autoAlpha:1,duration:.4},1.2);
tl.to(W.box,{autoAlpha:1,duration:.6},1.4);tl.to([W.boxT,W.box.querySelector("svg")],{autoAlpha:1,duration:.3},1.6);tl.to(W.boxS,{autoAlpha:1,duration:.3},1.6);
inn(tl,W.snapTag,2.2,{y0:422});inn(tl,W.chatTag,2.6,{y0:170});
travel(tl,W.pk,300,110,300,196,3.4,.8);tl.to(W.a2,{autoAlpha:1,duration:.4},4.2);travel(tl,W.pk,300,404,300,486,4.5,.8);inn(tl,W.outp,5.2,{y0:512});inn(tl,W.rc,6.0,{y0:584})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What actually happens when I type into a chatbot?",h:"Text goes in, text comes out",b:`<p>You type <b>"The capital of France is"</b> and the answer <b>"Paris"</b> comes back.</p><p>What sits in the middle is a <b>large language model</b>, or <b>LLM</b>: a program that takes text in and gives text back.</p>`,k:"An LLM is a program: text in, text out.",f:"For now it is a black box. The next steps open it."},
{t:"Snapshot",tag:"STEP 1",q:"How does it know anything about France?",h:"It read a snapshot of text",b:`<p>Before you ever used it, the model was shown a huge pile of text: books, web pages, code, articles and forum posts. This is called <b>training</b>.</p><p>Training happens once. Afterwards the model is <b>frozen</b>: it does not read anything new while you chat.</p>`,k:"It learned from a snapshot, then it was frozen.",f:"Recent open models report training on trillions of pieces of text (Llama 3: 15 trillion)."},
{t:"Learning",tag:"STEP 2",q:"What did it learn from all that text?",h:"It learned what comes next",b:`<p>The learning task is simple: look at some text and guess the word that comes next.</p><p>After seeing "Paris" follow "The capital of France is" in many different texts, the model learns that pattern.</p>`,k:"Training means practising next-word guesses on a huge amount of text.",f:"How the guess is made is the next lesson."},
{t:"Parameters",tag:"STEP 3",q:"Where is that learning stored?",h:"In billions of numbers",b:`<p>Each guess nudges a huge list of numbers called <b>parameters</b>. After training, those numbers hold what the model learned.</p><p>A 7-billion-parameter model has seven billion of them. The model is mostly patterns in these numbers, not a library of pages.</p>`,k:"Parameters = the numbers that store what training taught.",f:"The 7 billion is an example size. Published models range from about 1 billion to over 400 billion."},
{t:"Base vs chat",tag:"STEP 4",q:"Why does a chatbot answer me instead of just continuing my text?",h:"Base model and chat model",b:`<p>A <b>base model</b> only continues text. Give it a question and it may write more questions.</p><p>A <b>chat model</b> is a base model trained further to follow instructions, so it answers. Chatbots use chat models.</p>`,k:"Base model = continues text. Chat model = follows instructions.",f:"The extra training is called post-training, covered later in this chapter."},
{t:"Strengths",tag:"STEP 5",q:"So what is an LLM good at?",h:"Language tasks",b:`<p>Anything where the input and the output are text: summarising, translating, drafting, classifying, writing code and explaining.</p><p>The same model can do all of them, just by being asked differently.</p>`,k:"One model, many language tasks."},
{t:"Limits",tag:"STEP 6",q:"What should I not expect from it?",h:"What it does not do by itself",b:`<p>It knows only what was in its snapshot. It can write a wrong answer in a confident voice. And it keeps no memory between calls.</p><p>Each of these has its own lesson, and the fixes come later in the course.</p>`,k:"Know the three limits before you build on it."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what is in the black box?",h:"A frozen model of patterns",b:`<p>Back to our example. "The capital of France is" goes in. The frozen chat model, which learned from a text snapshot, gives "Paris" back.</p><p>That is all an LLM is: patterns learned once, then used to turn text into text.</p>`,k:"Snapshot of text → patterns in frozen numbers → text in, text out."}];
const LEARN=["What an LLM is","Where its knowledge comes from","What training teaches it","What parameters are","Base model vs chat model","Strengths and limits"];
const LMAP=[1,2,3,4,5,5,6,6];
const MQ=[["A base model is bigger than a chat model",0,"Not necessarily. The difference is the extra training, not the size."],["A base model continues text; a chat model is trained further to follow instructions",1,"Right. Chat models are base models that were trained further on instructions."],["A base model can see the internet; a chat model cannot",0,"No. Neither reads the internet while you chat unless a tool is added."]];

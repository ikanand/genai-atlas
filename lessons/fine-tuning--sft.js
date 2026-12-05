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
/* Running example: teach a base model to answer "Where is my order?" in our JSON format. Curves and numbers are illustrative. */
const G=[];
const path=(p,d,o={})=>mk("path",{d,fill:"none",stroke:o.c||EDGE,"stroke-width":o.w||3,"stroke-linecap":"round","stroke-linejoin":"round",...(o.dash?{"stroke-dasharray":"6 5"}:{}),...(o.arrow?{"marker-end":"url(#ar)"}:{})},p);
function buildWorld(){resetWorld();
W.q0=INP("Where is my order?",300,60,{icon:"message-square"});W.a0=A(300,84,300,126);W.m0=MODEL("Base model",300,152);W.a0b=A(300,178,300,218);
W.r0=card(40,226,520,120,"Reply");L(W.r0,60,282,["Where is my invoice? Where is my refund?","Where is my password? Where is my ..."],{fs:14,wt:600});
W.x0=BADP("it continues the text instead of answering",300,392);W.n0=T(300,446,"A base model was trained only to continue text (see Pretraining).");W.n0b=T(300,470,"Nobody taught it that a question should get an answer.");
G[0]=[W.q0,W.a0,W.m0,W.a0b,W.r0,W.x0,W.n0,W.n0b];
/* 1 pairs */
W.c1=card(40,50,520,290,"Training pairs: an input and its ideal output");
[["Where is my order?",'{"answer":"It ships today."}'],["Can I return a shirt?",'{"answer":"Yes, 30 days."}'],["Do you ship abroad?",'{"answer":"Yes, see rates."}']].forEach((r,i)=>{const y=100+i*78;mk("rect",{x:60,y:y-16,width:480,height:58,rx:8,fill:i%2?"#f6efe3":"#fbf3e4"},W.c1);txt(W.c1,72,y,"input",{fs:11.5,fill:MUTE,wt:600});txt(W.c1,72,y+24,r[0],{fs:13.5,wt:700});txt(W.c1,300,y,"ideal output",{fs:11.5,fill:MUTE,wt:600});txt(W.c1,300,y+24,r[1],{fs:13,wt:700,fill:GOOD})});
W.n1=T(300,384,"Training makes the model produce the output when it sees the input.",{fs:13});W.n1b=T(300,410,"This is supervised: a person supplied the right answers.",{fs:13,fill:TXT,wt:600});
G[1]=[W.c1,W.n1,W.n1b];
/* 2 loop */
W.lp=["1  Model guesses the reply","2  Compare with the ideal reply","3  Measure the error (loss)","4  Nudge its weights to shrink it"].map((t,i)=>P(t,200,80+i*70,{fs:14,fill:i==3?"#cfe5b4":(i==0?"#dbe7ff":PAPER),stroke:EDGE}));
W.la=[0,1,2].map(i=>A(200,98+i*70,200,122+i*70));
W.lr=reg(path(svg,"M345 290 C 470 290 470 80 330 80",{c:"#5c5248",w:2.2,arrow:1}));W.lt=T(500,190,"repeat",{fs:13,fill:MUTE});
W.c2=card(40,370,520,100,"Error (loss) on our example, over rounds (illustrative)");W.ls=txt(W.c2,300,440,"2.90",{fs:34,wt:700,a:"middle",fill:BAD});
W.n2=T(300,510,"Weights are the numbers inside the model that training adjusts.");
G[2]=[...W.lp,...W.la,W.lr,W.lt,W.c2,W.n2];
/* 3 epochs and learning rate */
W.c3=card(40,50,250,310,"Epochs");W.eb=[0,1,2].map(i=>{txt(W.c3,60,125+i*70,"Epoch "+(i+1),{fs:14,wt:700});mk("rect",{x:60,y:138+i*70,width:210,height:16,rx:5,fill:"#e8dfd2"},W.c3);return mk("rect",{x:60,y:138+i*70,width:0,height:16,rx:5,fill:"#6f9bd8"},W.c3)});
txt(W.c3,60,340,"one full pass over all examples",{fs:11.5,fill:MUTE});
W.c4=card(310,50,250,310,"Learning rate");path(W.c4,"M332 120 C 380 170 430 190 538 196",{c:GOOD});txt(W.c4,332,232,"small steps: steady, slower",{fs:11.5,fill:GOOD,wt:600});
path(W.c4,"M332 270 L362 318 L392 262 L422 328 L456 256 L490 336 L536 250",{c:BAD});txt(W.c4,332,352,"huge steps: jumpy",{fs:11.5,fill:BAD,wt:600});
W.n3=T(300,404,"Learning rate is the size of each nudge to the weights.",{fill:TXT,fs:14,wt:600});W.n3b=T(300,430,"Common starting points: about 1 to 3 epochs, a small rate.");W.n3c=T(300,454,"Tune both by watching the validation error.");
G[3]=[W.c3,W.c4,W.n3,W.n3b,W.n3c];
/* 4 overfitting */
W.c5=card(40,50,520,330,"Error as training goes on (illustrative curves)");
mk("line",{x1:80,y1:330,x2:530,y2:330,stroke:EDGE,"stroke-width":1.5},W.c5);mk("line",{x1:80,y1:100,x2:80,y2:330,stroke:EDGE,"stroke-width":1.5},W.c5);txt(W.c5,305,352,"more epochs",{fs:11.5,fill:MUTE,a:"middle"});
W.pt=path(W.c5,"M90 120 C 200 230 300 290 520 310",{c:"#2f5d9c"});W.pv=path(W.c5,"M90 130 C 170 210 230 245 290 248 C 370 250 440 225 520 170",{c:"#b45309"});
W.st=mk("line",{x1:290,y1:100,x2:290,y2:330,stroke:GOOD,"stroke-width":2,"stroke-dasharray":"6 5"},W.c5);txt(W.c5,296,114,"stop here",{fs:12,fill:GOOD,wt:700});
W.k1=P("training error",150,420,{fs:13,fill:"#dbe7ff",stroke:"#2f5d9c"});W.k2=P("validation error",420,420,{fs:13,fill:"#fde68a",stroke:"#b4561c"});
W.n4=T(300,468,"Overfitting: the model memorises the training examples",{fill:TXT,fs:13.5,wt:600});W.n4b=T(300,492,"instead of learning the pattern. Validation error turns up.");
G[4]=[W.c5,W.k1,W.k2,W.n4,W.n4b];
/* 5 solved */
W.q5=INP("Where is my order?",300,60,{icon:"message-square"});W.a5=A(300,84,300,126);W.m5=MODEL("Tuned model",300,152);W.a5b=A(300,178,300,218);
W.r5=card(40,226,520,80,"Reply");txt(W.r5,60,282,'{"answer":"It ships today.","next_step":"track"}',{fs:14,wt:700,fill:GOOD});W.g5=GOODP("answers, in our format",300,344);
W.c6=card(40,386,520,120,"What we did");L(W.c6,60,436,["1  Showed it input and ideal output pairs","2  Trained a few epochs at a small learning rate","3  Stopped where validation error was lowest"],{fs:13.5});
G[5]=[W.q5,W.a5,W.m5,W.a5b,W.r5,W.g5,W.c6];
hid(...ALL)}
const STEPS=[
tl=>{show(tl,W.q0,.3);show(tl,[W.a0,W.m0,W.a0b],1,.3);show(tl,W.r0,2.2);show(tl,W.x0,3.4);show(tl,[W.n0,W.n0b],4.2,.5)},
tl=>{out(tl,G[0],0);show(tl,W.c1,.6);show(tl,[W.n1,W.n1b],3,.6)},
tl=>{out(tl,G[1],0);W.lp.forEach((p,i)=>{show(tl,p,.6+i*.8);if(i<3)show(tl,W.la[i],1+i*.8)});show(tl,[W.lr,W.lt],3.9,.3);show(tl,W.c2,4.4);count(tl,W.ls,2.9,.4,4.8,1.2);show(tl,W.n2,5.6)},
tl=>{out(tl,G[2],0);show(tl,[W.c3,W.c4],.6,.5);W.eb.forEach((r,i)=>tl.to(r,{attr:{width:210},duration:.7},1.6+i*.8));show(tl,[W.n3,W.n3b,W.n3c],4.2,.5)},
tl=>{out(tl,G[3],0);show(tl,W.c5,.6);draw(tl,W.pt,1.4,1.2);draw(tl,W.pv,2.2,1.4);show(tl,W.st,3.8);show(tl,[W.k1,W.k2],4.4,.3);show(tl,[W.n4,W.n4b],5.2,.5)},
tl=>{out(tl,G[4],0);show(tl,[W.q5,W.a5,W.m5,W.a5b],.5,.3);show(tl,W.r5,1.8);show(tl,W.g5,2.8);show(tl,W.c6,3.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does a base model not answer?",h:"It continues text, it does not answer",b:`<p>Our support bot starts as a base model. Ask it "Where is my order?" and it carries on with more questions.</p><p>It has only learned to continue text, not to help.</p>`,k:"A base model needs to be taught how to respond.",f:"The reply shown is an example of typical base model behaviour."},
{t:"Pairs",tag:"STEP 1",q:"How do we teach it?",h:"Show it inputs and ideal outputs",b:`<p><b>Supervised fine-tuning</b>, or <b>SFT</b>, trains the model on pairs: an input and the ideal output a person wrote.</p><p>Training makes it produce that output when it sees that input.</p>`,k:"SFT means learning from examples with known right answers."},
{t:"The loop",tag:"STEP 2",q:"What happens during training?",h:"Guess, compare, nudge, repeat",b:`<p>The model guesses a reply, we compare it with the ideal reply, and measure the error, called the <b>loss</b>.</p><p>Training then nudges the model's <b>weights</b>, its inner numbers, to shrink the error, and repeats.</p>`,k:"Training is a loop that makes the ideal reply more likely.",f:"The loss values are illustrative. Real training does this over many small batches."},
{t:"Epochs and rate",tag:"STEP 3",q:"How long, and how big a nudge?",h:"Epochs and learning rate",b:`<p>An <b>epoch</b> is one full pass over all training examples. The <b>learning rate</b> is the size of each nudge.</p><p>Too large and learning jumps around. Too small and it is slow.</p>`,k:"Two settings to tune: how many passes, and how big the steps.",f:"1 to 3 epochs and a small rate are common starting points, not rules. Check against validation error."},
{t:"Overfitting",tag:"STEP 4",q:"Is more training always better?",h:"Stop before it memorises",b:`<p>Keep training and the error on training examples keeps falling. But the error on the held-back validation set turns up.</p><p>That is <b>overfitting</b>: the model memorises the examples instead of learning the pattern.</p>`,k:"Watch validation error, and stop at its lowest point.",f:"The curves are illustrative, not from a real run."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Does the bot answer now?",h:"It answers in our format",b:`<p>After SFT, the question "Where is my order?" gets a short JSON answer instead of more questions.</p><p>We used example pairs, a few epochs, and stopped where validation error was lowest.</p>`,k:"SFT turns a text continuer into an assistant that follows your format."}];
const LEARN=["Why a base model needs teaching","What SFT pairs are","The train, compare, nudge loop","Epochs and learning rate","Why overfitting happens"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Stop around the lowest validation error",1,"Right. After that the model mostly memorises."],["Train until training error is zero",0,"No. That is usually overfitting."],["Raise the learning rate as high as possible",0,"No. Huge steps make learning jump around."]];

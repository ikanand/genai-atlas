let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...keep)=>{const k=keep.flat();out(tl,ALL.filter(e=>!k.includes(e)),0,.4)};
const G=()=>reg(mk("g",{},svg));
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});g._x=x;g._y=y;return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const note=(x,y,s,o)=>T(x,y,s,Object.assign({fs:13,fill:MUTE,a:"middle"},o||{}));
const pin=(tl,g,at)=>inn(tl,g,at,{x:g._x,y0:g._y});
const fade=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
/* Running example: one training budget of 1.2 x 10^20 operations, three ways to split it. All sizes are examples.
   compute = 6 x parameters x tokens: 6 x 4e9 x 5e9 = 6 x 1e9 x 2e10 = 6 x 2.5e8 x 8e10 = 1.2e20. */
const OPT=[["A","big model, little text",4,5,"1.25","too big"],["B","balanced",1,20,"20","balanced"],["C","small model, lots of text",.25,80,"320","too small"]];
const PXP=b=>90*b,PXT=t=>4.5*t;
function buildWorld(){resetWorld();ALL=[];
/* 0 + 6: the three splits */
W.h0=T(60,66,"the same budget, three splits",{fs:14,wt:700});
W.b0=G();OPT.forEach((o,i)=>{const y0=96+i*110;
txt(W.b0,60,y0,o[0]+": "+(o[2]<1?"0.25":o[2])+" billion parameters",{fs:13,wt:700});mk("rect",{x:60,y:y0+6,width:PXP(o[2]),height:20,rx:5,fill:"#6aa5d6",stroke:EDGE,"stroke-width":1.5},W.b0);
txt(W.b0,60,y0+46,o[3]+" billion tokens of text",{fs:13,wt:700});mk("rect",{x:60,y:y0+52,width:PXT(o[3]),height:20,rx:5,fill:"#e0b052",stroke:EDGE,"stroke-width":1.5},W.b0)});
W.x0=P("no rule yet says which split is best",300,470,Object.assign({fs:15,icon:"x"},NO));
W.n0=note(300,516,"Bars are to scale for parameters and for tokens, each on its own scale.");
W.v6=G();txt(W.v6,500,70,"tokens per",{fs:12.5,fill:MUTE,a:"middle",wt:600});txt(W.v6,500,86,"parameter",{fs:12.5,fill:MUTE,a:"middle",wt:600});
OPT.forEach((o,i)=>{const y0=96+i*110;txt(W.v6,500,y0+34,o[4],{fs:22,wt:700,a:"middle",fill:i==1?GOOD:TXT});const p=pill(W.v6,o[5],{fs:12,fill:i==1?"#cfe5b4":"#fde9d6",stroke:i==1?GOOD:BAD,tc:i==1?"#2c4a17":BAD});S(p,{x:500,y:y0+60})});
W.p6=P("B is the compute-optimal split (rule of thumb)",300,448,Object.assign({fs:14,icon:"check"},OK));
W.n6=note(300,494,"Chinchilla itself: 70 billion parameters, 1.4 trillion tokens,");W.n6b=note(300,514,"also about 20 tokens per parameter.");
/* 1 knobs */
W.k1=G();[["parameters","box","the numbers","inside the model;","its size"],["tokens","text","pieces of text","it trains on","(see Token)"],["compute","cpu","arithmetic","operations needed","to train it"]].forEach((c,i)=>{const x=40+i*180;panel(W.k1,x,50,160,130,c[0],c[1]);c.slice(2).forEach((l,j)=>txt(W.k1,x+80,112+j*20,l,{fs:12.5,a:"middle",fill:j==2&&i==1?MUTE:TXT}))});
W.f1=G();box(W.f1,40,206,520,64,{flat:1});txt(W.f1,300,248,"compute = about 6 x parameters x tokens",{fs:19,wt:700,a:"middle"});
W.e1=G();txt(W.e1,300,312,"B: 6 x 1 billion x 20 billion",{fs:15,wt:700,a:"middle"});W.e1v=txt(W.e1,300,344,"= 0.00 x 10^20 operations",{fs:20,wt:700,a:"middle",fill:GOOD});
W.e1n=note(300,390,"A and C come to the same 1.2 x 10^20: same budget, different split.");
W.p1=P("the same compute buys a big model or more text",300,450,Object.assign({fs:14,icon:"check"},OK));W.n1=note(300,498,"6 x parameters x tokens is an approximation for training a Transformer.");
/* 2 smooth law */
W.s2=G();box(W.s2,40,50,520,400,{});arrow(W.s2,84,410,536,410);arrow(W.s2,84,410,84,86);txt(W.s2,536,436,"more compute (log scale)",{fs:12.5,fill:MUTE,a:"end",wt:600});txt(W.s2,96,100,"loss (log scale)",{fs:12.5,fill:MUTE,wt:600});
W.s2l=reg(mk("line",{x1:110,y1:150,x2:330,y2:278,stroke:"#4a90c8","stroke-width":3.2},svg));
W.s2d=reg(mk("line",{x1:330,y1:278,x2:480,y2:365,stroke:"#4a90c8","stroke-width":3.2,"stroke-dasharray":"8 7"},svg));
W.s2p=[0,1,2,3,4].map(i=>{const g=G();const x=110+i*55,y=150+(x-110)*(128/220);const c=dot(g,8,"#4a90c8");S(c,{x,y});return g});
W.s2h=G();{const c=dot(W.s2h,9,PAPER);c.setAttribute("stroke","#4a90c8");c.setAttribute("stroke-width",3);S(c,{x:480,y:365})}
W.s2a=P("small runs we trained",190,262,{fs:12.5});W.s2b=P("bigger run: predicted",396,384,{fs:12.5,fill:"#fff3d1",stroke:"#e0b052"});
W.s2n=note(300,482,"loss: how wrong the model's next-token guesses are (lower is better)");
W.s2q=P("smooth and predictable: small runs forecast big runs",300,538,Object.assign({fs:14,icon:"check"},OK));
/* 3 kaplan vs chinchilla */
W.c3=G();[[40,"Kaplan, 2020","mostly a bigger model",180,80,"3x","1.3x","#6aa5d6"],[310,"Chinchilla, 2022","both grow equally",120,120,"2x","2x","#7fae6a"]].forEach(c=>{const x=c[0];panel(W.c3,x,50,250,300,c[1],"scale");txt(W.c3,x+125,108,"compute grows 4 times:",{fs:12.5,fill:MUTE,a:"middle"});
txt(W.c3,x+16,130,"model size",{fs:13,wt:700});mk("rect",{x:x+16,y:138,width:60,height:20,rx:5,fill:"#e0d8c8",stroke:EDGE,"stroke-width":1.4},W.c3);mk("rect",{x:x+16,y:164,width:c[3],height:20,rx:5,fill:c[7],stroke:EDGE,"stroke-width":1.4},W.c3);txt(W.c3,x+16+c[3]+6,180,c[5],{fs:14,wt:700});
txt(W.c3,x+16,224,"training text",{fs:13,wt:700});mk("rect",{x:x+16,y:232,width:60,height:20,rx:5,fill:"#e0d8c8",stroke:EDGE,"stroke-width":1.4},W.c3);mk("rect",{x:x+16,y:258,width:c[4],height:20,rx:5,fill:"#e0b052",stroke:EDGE,"stroke-width":1.4},W.c3);txt(W.c3,x+16+c[4]+6,274,c[6],{fs:14,wt:700});
txt(W.c3,x+125,322,c[2],{fs:13,wt:700,a:"middle",fill:GOOD})});
W.p3=P("Chinchilla: double the model, double the text",300,404,Object.assign({fs:15,icon:"check"},OK));W.n3=note(300,452,"The 2022 study trained over 400 models and found the equal split.");W.n3b=note(300,474,"The bar sizes are an invented split of a 4 times larger budget.");
/* 4 gopher vs chinchilla */
W.g4=G();panel(W.g4,40,50,520,290,"Same training compute","equal");
[["Gopher: 280 billion parameters",280,"data: 1 x",1,"#b8ad9b",96],["Chinchilla: 70 billion parameters",70,"data: 4 x",4,"#7fae6a",212]].forEach(r=>{const y=r[5]+20;txt(W.g4,60,y,r[0],{fs:13,wt:700});mk("rect",{x:60,y:y+6,width:r[1]*1.2,height:20,rx:5,fill:r[4],stroke:EDGE,"stroke-width":1.5},W.g4);txt(W.g4,60,y+50,r[2],{fs:13,wt:700});mk("rect",{x:60,y:y+56,width:r[3]*80,height:20,rx:5,fill:"#e0b052",stroke:EDGE,"stroke-width":1.5},W.g4)});
W.p4=P("smaller model, more data, better results",300,392,Object.assign({fs:15,icon:"check"},OK));
W.n4=note(300,440,"Chinchilla did better on a wide range of tasks,");W.n4b=note(300,460,"and as a smaller model it is cheaper to run.");
/* 5 model choice */
W.t5=G();box(W.t5,40,50,520,390,{});txt(W.t5,60,80,"you see",{fs:12.5,fill:MUTE,wt:700});txt(W.t5,290,80,"what it tells you",{fs:12.5,fill:MUTE,wt:700});
[[["a bigger model"],["usually lower loss,","but costs more to run"]],[["the same size,","more training text"],["usually lower loss,","no extra cost to run"]],[["a small model,","a huge amount of text"],["cheap to run: some recent","models are trained this way"]],[["a better loss or","benchmark score"],["does not prove it fits","your task: test it"]]].forEach((r,i)=>{const y=100+i*84;mk("line",{x1:50,y1:y-8,x2:550,y2:y-8,stroke:"#d5cab7","stroke-width":1.4},W.t5);r[0].forEach((l,j)=>txt(W.t5,60,y+26+j*22,l,{fs:14,wt:700}));r[1].forEach((l,j)=>txt(W.t5,290,y+26+j*22,l,{fs:14,fill:i==3?BAD:TXT,wt:i==3?700:500}))});
W.p5=P("size alone does not rank models",300,484,Object.assign({fs:15,icon:"check"},OK));
hid(ALL);
}
const STEPS=[
tl=>{only(tl,W.h0,W.b0,W.x0,W.n0);fade(tl,W.h0,.4);fade(tl,W.b0,1.0,.8);pin(tl,W.x0,4.2);inn(tl,W.n0,5.0)},
tl=>{only(tl,W.k1,W.f1,W.e1,W.e1v,W.e1n,W.p1,W.n1);fade(tl,W.k1,.5);fade(tl,W.f1,2.6);fade(tl,W.e1,4.0);count(tl,W.e1v,0,1.2,4.4,1.0,v=>"= "+v.toFixed(2)+" x 10^20 operations");inn(tl,W.e1n,5.6);pin(tl,W.p1,6.4);inn(tl,W.n1,7.0)},
tl=>{only(tl,W.s2,W.s2l,W.s2d,W.s2p,W.s2h,W.s2a,W.s2b,W.s2n,W.s2q);fade(tl,W.s2,.5);W.s2p.forEach((g,i)=>fade(tl,g,1.0+i*.45,.4));fade(tl,W.s2l,1.0,.4);tl.fromTo(W.s2l,{attr:{x2:110,y2:150}},{attr:{x2:330,y2:278},duration:2,ease:"none"},1.0);pin(tl,W.s2a,3.4);draw(tl,W.s2d,3.6,.9);fade(tl,W.s2h,4.4,.4);pin(tl,W.s2b,4.7);inn(tl,W.s2n,5.4);pin(tl,W.s2q,6.2)},
tl=>{only(tl,W.c3,W.p3,W.n3,W.n3b);fade(tl,W.c3,.5);pin(tl,W.p3,4.6);inn(tl,W.n3,5.4);inn(tl,W.n3b,5.9)},
tl=>{only(tl,W.g4,W.p4,W.n4,W.n4b);fade(tl,W.g4,.5);pin(tl,W.p4,3.6);inn(tl,W.n4,4.4);inn(tl,W.n4b,4.8)},
tl=>{only(tl,W.t5,W.p5);fade(tl,W.t5,.5);pin(tl,W.p5,5.6)},
tl=>{only(tl,W.h0,W.b0,W.v6,W.p6,W.n6,W.n6b);fade(tl,[W.h0,W.b0],.4);fade(tl,W.v6,1.4);pin(tl,W.p6,3.8);inn(tl,W.n6,4.8);inn(tl,W.n6b,5.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Which split is the best use of a training budget?",h:"One budget, three ways to spend it",b:`<p>You can afford one training run. The same budget can buy a <b>big model</b> trained on little text, a <b>medium</b> one, or a <b>small model</b> trained on a lot of text.</p><p>Nothing tells us yet which split gives the best model.</p>`,k:"A fixed budget forces a choice between a bigger model and more data.",f:"Example budget and sizes. Bars are to scale for parameters and for tokens, each on its own scale."},
{t:"Three knobs",tag:"STEP 1",q:"What is the budget made of?",h:"Parameters, tokens and compute",b:`<p><b>Parameters</b> are the numbers inside the model, so they set its size. <b>Tokens</b> are the pieces of text it trains on (see Token).</p><p><b>Compute</b> is the arithmetic needed to train it. All three splits cost the same: 1.2 x 10^20 operations.</p>`,k:"Compute is about 6 x parameters x tokens, so one budget buys a big model or more text.",f:"6 x parameters x tokens is a common approximation for training a Transformer. The sizes are examples."},
{t:"Smooth law",tag:"STEP 2",q:"Can we predict a model's quality before paying for it?",h:"Loss falls smoothly with scale",b:`<p>Researchers trained many models and measured the <b>loss</b>, a score of how wrong the model's next-token guesses are. Lower is better.</p><p>The loss falls as a smooth power law as parameters, data and compute grow, a straight line on a log-log chart. Small runs can forecast a bigger one.</p>`,k:"Scaling laws: quality improves in a smooth, predictable way with scale.",f:"Illustrative shape, not real data. The 2020 study saw such trends over more than seven orders of magnitude."},
{t:"Kaplan vs Chinchilla",tag:"STEP 3",q:"How should extra compute be split?",h:"Kaplan versus Chinchilla",b:`<p>The 2020 study by Kaplan and colleagues said that for a fixed budget you should mostly make the model bigger and stop before it has seen much data.</p><p>The 2022 Chinchilla study found that model size and training tokens should grow equally: double one, double the other.</p>`,k:"Chinchilla: grow parameters and tokens together.",f:"The bars show an invented split of a 4 times larger budget: 3 x 1.3 and 2 x 2 both make about 4."},
{t:"The test",tag:"STEP 4",q:"Was the Chinchilla claim tested?",h:"A smaller model with more data wins",b:`<p>The authors trained Chinchilla with the same compute as Gopher, a 280 billion parameter model. Chinchilla has 70 billion parameters and saw 4 times more data.</p><p>It did better on a wide range of tasks, and being smaller it is cheaper to run.</p>`,k:"For the same compute, balance size and data.",f:"Bars are to scale. The paper reports 67.5% on the MMLU benchmark, more than a 7% improvement over Gopher."},
{t:"Model choice",tag:"STEP 5",q:"What does this mean when I pick a model?",h:"What it means for model choice",b:`<p>Parameter count alone does not rank models, because the amount of training text matters too. A bigger model costs more to run, while more training text does not.</p><p>Scaling laws predict loss, not your task, so a better score still needs your own test.</p>`,k:"Look at size, training data and your own test, not size alone.",f:"Some recent models are reported to use far more training text than the compute-optimal amount, to get a smaller model that is cheaper to serve."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So which split should we pick?",h:"The balanced split wins on this budget",b:`<p>Chinchilla used about 20 tokens per parameter: 1.4 trillion tokens for 70 billion parameters. Option B, with 1 billion parameters and 20 billion tokens, matches that ratio.</p><p>A has too few tokens for its size. C has far more than the rule suggests.</p>`,k:"At a fixed budget, grow the model and the data together.",f:"A rule of thumb, not a guarantee: the best ratio depends on the data and the fit. A small model trained on more text can still make sense when cheap running matters."}];
const LEARN=["Why a budget forces a choice","What parameters, tokens and compute are","How loss falls with scale","What Kaplan and Chinchilla found","How Chinchilla was tested","What it means for choosing a model","How the budget is best split"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["Grow the model size and the number of training tokens together",1,"Right. Chinchilla found that doubling the model should come with doubling the training tokens."],["Make the model as large as possible and train it on little text",0,"No. That was closer to the 2020 advice, which the 2022 study corrected."],["Train a small model on the same text again and again",0,"No. Scaling laws are about more data, not repeating the same data."]];

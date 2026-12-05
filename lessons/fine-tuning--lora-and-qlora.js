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
/* Running example: tune a 7-billion-weight model on one 24 GB GPU. Memory figures are estimates or simple arithmetic, labelled in the scene. */
const G=[];
const gb=v=>Math.round(v)+" GB",gb1=v=>v.toFixed(1)+" GB";
function buildWorld(){resetWorld();
W.c0=card(40,50,520,290,"Memory to train a 7B model (estimates)");
W.b0=[bar(W.c0,60,124,480,"Weights only, 16 bits each",14,120,"#2f5d9c"),bar(W.c0,60,194,480,"Full fine-tune with Adam",112,120,"#b45309")];
W.g0=mk("g",{},W.c0);[[126,150],[196,222]].forEach(([a,b])=>mk("line",{x1:156,y1:a,x2:156,y2:b,stroke:BAD,"stroke-width":2.5},W.g0));txt(W.g0,164,264,"one 24 GB GPU (example)",{fs:12.5,fill:BAD,wt:700});
W.x0=BADP("does not fit on one GPU",300,386);W.n0=T(300,440,"And every task would need its own full copy of the model.");
G[0]=[W.c0,W.x0,W.n0];
/* 1 adapters */
W.c1=card(40,70,300,290,"Original weights",{fill:"#ece5d8"});txt(W.c1,60,200,"one matrix",{fs:13,fill:MUTE});txt(W.c1,60,226,"4,096 × 4,096",{fs:18,wt:700});txt(W.c1,60,252,"16.8 million numbers",{fs:13.5,wt:600});
W.p1=P("frozen",190,310,{fs:14,icon:"lock",fill:PAPER,stroke:EDGE});
W.pl=T(370,222,"+",{fs:34,fill:TXT,wt:700});
W.c2=card(400,150,160,170,"Adapter",{fill:"#dbe7ff"});txt(W.c2,420,222,"small, new",{fs:13.5,wt:700});txt(W.c2,420,246,"numbers",{fs:13.5,wt:700});W.p2=P("trained",480,292,{fs:13,icon:"sliders-horizontal",fill:GP,stroke:GOOD,tc:GT,ic:GOOD});
W.n1=T(300,410,"Only the adapter is trained. The original weights stay untouched.",{fill:TXT,fs:14,wt:600});W.n1b=T(300,436,"How can an adapter be so small? By using a low rank.");
G[1]=[W.c1,W.p1,W.pl,W.c2,W.p2,W.n1,W.n1b];
/* 2 rank */
W.n2=T(300,104,"Shapes not to scale. The rank r is the thin size, here 8.");
W.B=reg(mk("rect",{x:70,y:130,width:26,height:190,rx:4,fill:"#9bb8e8",stroke:EDGE,"stroke-width":1.8},svg));W.A=reg(mk("rect",{x:150,y:213,width:190,height:24,rx:4,fill:"#9bb8e8",stroke:EDGE,"stroke-width":1.8},svg));
W.R=reg(mk("rect",{x:380,y:130,width:170,height:190,rx:6,fill:"#e8dfd2",stroke:EDGE,"stroke-width":1.8,"stroke-dasharray":"6 5"},svg));
W.mx=T(123,232,"×",{fs:28,fill:TXT,wt:700});W.eq=T(360,232,"=",{fs:28,fill:TXT,wt:700});
W.l1=T(83,345,"B",{fs:14,fill:TXT,wt:700});W.l1b=T(83,365,"4096 × 8",{fs:12});W.l2=T(245,262,"A: 8 × 4096",{fs:12.5});W.l3=T(465,345,"same size as the original",{fs:12});
W.c3=card(40,390,520,110,"Numbers to train, one matrix at rank 8");txt(W.c3,60,440,"A and B together",{fs:14,wt:600});txt(W.c3,540,440,"65,536",{fs:16,wt:700,a:"end",fill:GOOD});txt(W.c3,60,472,"full matrix",{fs:14,wt:600});txt(W.c3,540,472,"16,777,216",{fs:16,wt:700,a:"end"});W.sh=txt(W.c3,300,466,"",{fs:13,fill:MUTE,a:"middle"});
G[2]=[W.n2,W.B,W.A,W.R,W.mx,W.eq,W.l1,W.l1b,W.l2,W.l3,W.c3];
/* 3 quantized */
W.c4=card(40,50,520,290,"Memory for the 7B base weights (bits per number)");
W.b4=[bar(W.c4,60,124,480,"16 bits per number",14,14,"#2f5d9c"),bar(W.c4,60,194,480,"8 bits per number",7,14,"#6f9bd8"),bar(W.c4,60,264,480,"4 bits per number (QLoRA)",3.5,14,"#3f7a22")];
W.n4=T(300,384,"Quantizing stores each number with fewer bits, so it takes less room.",{fs:13});W.n4b=T(300,410,"The base stays frozen. Only the small adapters train.",{fill:TXT,fs:14,wt:600});W.n4c=T(300,436,"Weights only: training adds adapter and activation memory.",{fs:12.5});
G[3]=[W.c4,W.n4,W.n4b,W.n4c];
/* 4 merging */
W.c5=card(40,60,200,150,"Base model");txt(W.c5,140,142,"7B",{fs:40,wt:700,a:"middle"});txt(W.c5,140,176,"shared, frozen",{fs:12.5,fill:MUTE,a:"middle"});
W.pl2=T(285,146,"+",{fs:34,fill:TXT,wt:700});
W.ad=["support adapter","legal adapter","sales adapter"].map((s,i)=>P(s,440,90+i*50,{fs:14,icon:"puzzle",fill:"#dbe7ff",stroke:EDGE}));
W.c6=card(40,260,520,200,"Two ways to use an adapter");
L(W.c6,60,312,["Keep it separate: swap adapters per task,","one shared base model."],{fs:14,wt:600,lh:24});
L(W.c6,60,386,["Merge it: add its numbers into the weights.","One plain model, no extra delay when answering."],{fs:14,wt:600,lh:24});
W.n5=T(300,500,"An adapter is megabytes, not gigabytes (example: about 8 MB).");
G[4]=[W.c5,W.pl2,...W.ad,W.c6,W.n5];
/* 5 solved */
W.c7=card(40,60,520,150,"One 24 GB GPU (example)");
W.sa=mk("rect",{x:60,y:110,width:0,height:40,fill:"#3f7a22",stroke:EDGE,"stroke-width":1.5},W.c7);mk("rect",{x:60,y:110,width:480,height:40,fill:"none",stroke:EDGE,"stroke-width":1.8},W.c7);
txt(W.c7,60,176,"4-bit base: 3.5 GB",{fs:13,fill:GOOD,wt:700});txt(W.c7,540,176,"the rest: room for training",{fs:13,fill:MUTE,a:"end"});
W.q=[["4-bit base model, frozen","database"],["small LoRA adapter, trained","puzzle"],["merge it, or swap it per task","git-merge"]].map(([s,ic],i)=>P(s,300,266+i*58,{fs:15,icon:ic,fill:i==1?"#dbe7ff":PAPER,stroke:EDGE}));
W.g7=GOODP("a 7B model tuned on one GPU",300,450,{fs:15});W.n7=T(300,496,"Sizes are the estimates from the earlier steps.");
G[5]=[W.c7,...W.q,W.g7,W.n7];
hid(...ALL)}
const STEPS=[
tl=>{show(tl,W.c0,.3);grow(tl,W.b0[0],1.2,gb);grow(tl,W.b0[1],2.2,gb);tl.fromTo(W.g0,{autoAlpha:0},{autoAlpha:1,duration:.5},3.4);show(tl,W.x0,4.2);show(tl,W.n0,5)},
tl=>{out(tl,G[0],0);show(tl,W.c1,.6);show(tl,W.p1,1.4);show(tl,W.pl,2.4);show(tl,W.c2,2.8);show(tl,W.p2,3.6);show(tl,[W.n1,W.n1b],4.6,.6)},
tl=>{out(tl,G[1],0);show(tl,W.n2,.5);show(tl,[W.B,W.mx,W.A],1,.5);show(tl,[W.l1,W.l1b,W.l2],1.3,.2);show(tl,[W.eq,W.R,W.l3],2.8,.4);show(tl,W.c3,4.2);count(tl,W.sh,0,.39,5,.8,v=>"= "+v.toFixed(2)+" %")},
tl=>{out(tl,G[2],0);show(tl,W.c4,.6);W.b4.forEach((b,i)=>grow(tl,b,1.4+i*1,gb1));show(tl,[W.n4,W.n4b,W.n4c],4.8,.6)},
tl=>{out(tl,G[3],0);show(tl,[W.c5,W.pl2],.6,.4);show(tl,W.ad,1.4,.5);show(tl,W.c6,3.2);show(tl,W.n5,4.4)},
tl=>{out(tl,G[4],0);show(tl,W.c7,.6);tl.to(W.sa,{attr:{width:70},duration:.8},1.4);show(tl,W.q,2.2,.8);show(tl,W.g7,4.8);show(tl,W.n7,5.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why not just fine-tune every weight?",h:"Training the whole model needs huge memory",b:`<p>Our bot uses a model with 7 billion weights. Holding it takes about 14 GB. Training every weight also keeps extra copies, so a common estimate is around 112 GB.</p><p>Our one GPU has 24 GB.</p>`,k:"Updating all weights costs far more memory than the model itself.",f:"112 GB is an estimate from about 16 bytes per weight with the Adam optimizer. Real setups vary."},
{t:"Adapters",tag:"STEP 1",q:"Can we train less?",h:"Freeze the model, train a small add-on",b:`<p><b>LoRA</b> keeps the original weights frozen, which means unchanged. It trains a small <b>adapter</b> of new numbers that is added to them.</p><p>Only the adapter needs training memory.</p>`,k:"LoRA trains a small add-on and leaves the model alone."},
{t:"Rank",tag:"STEP 2",q:"How can the adapter be so small?",h:"A big matrix from two thin ones",b:`<p>The adapter is two thin matrices, B and A. Multiplied, they make a matrix as big as the original. The thin size is the <b>rank</b>, here 8.</p><p>That is 65,536 numbers instead of 16,777,216, about 0.39 percent.</p>`,k:"A low rank adapter changes the weights using very few numbers.",f:"Shown for one 4,096 × 4,096 matrix at rank 8. A higher rank can learn more but costs more."},
{t:"Quantized base",tag:"STEP 3",q:"Can the frozen base shrink too?",h:"QLoRA stores the base in 4 bits",b:`<p><b>Quantizing</b> stores each number with fewer bits. The 7B base drops from 14 GB to 7 GB at 8 bits and 3.5 GB at 4 bits.</p><p><b>QLoRA</b> trains the LoRA adapters on top of that 4-bit base.</p>`,k:"QLoRA is LoRA on a compressed base model.",f:"Weights only. Training also needs memory for the adapters and activations. The QLoRA paper reports quality close to 16-bit fine-tuning."},
{t:"Merging",tag:"STEP 4",q:"How do we use the adapter afterwards?",h:"Swap it, or merge it in",b:`<p>You can keep adapters separate and swap them per task on one shared base. Or <b>merge</b> an adapter, adding its numbers into the weights.</p><p>A merged model is one plain model with no extra delay.</p>`,k:"Adapters are small files, easy to store, swap or merge.",f:"About 8 MB is the arithmetic for 2 matrices per layer at rank 8 in a 7B-sized model with 32 layers."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Does it fit now?",h:"A 7B model, tuned on one GPU",b:`<p>The base sits frozen in 4 bits, about 3.5 GB. We train only a small adapter.</p><p>That fits a 24 GB GPU, and we can merge the adapter or swap it per task.</p>`,k:"LoRA trains a tiny add-on, QLoRA also compresses the base.",f:"The QLoRA paper reports fine-tuning a 65B model on a single 48 GB GPU."}];
const LEARN=["Why full fine-tuning is heavy","What an adapter is","What rank means","What a quantized base is","How adapters are merged"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Train a small adapter and keep the original weights frozen",1,"Right. Only the small adapter needs training memory."],["Train every weight but on fewer examples",0,"No. Memory depends on the weights trained, not the example count."],["Raise the rank as high as possible",0,"No. A higher rank costs more numbers and memory."]];

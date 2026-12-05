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
/* Running example: a support bot with 200 real example questions that needs thousands. All counts and shares are illustrative. */
const G=[];
const k0=v=>Math.round(v).toLocaleString("en-US");
function buildWorld(){resetWorld();
W.c0=card(40,50,520,240,"Labelled examples (example numbers)");
W.b0=[bar(W.c0,60,124,480,"real examples we have",200,2000,"#b45309"),bar(W.c0,60,194,480,"examples we want",2000,2000,"#a99f90")];
W.x0=BADP("writing 1,800 more by hand is slow and costly",300,336,{fs:14});W.n0=T(300,390,"A language model can write practice examples for us.");
G[0]=[W.c0,W.x0,W.n0];
/* 1 generate */
W.sd=card(40,70,230,150,"Seed examples (real)");L(W.sd,56,122,["Where is my order?","Can I return a shirt?","Do you ship abroad?"],{fs:12.5,lh:28,wt:600});
W.ins=INP("Write 5 new, different ones",430,50,{fs:12.5});W.a1=A(430,72,430,96);W.gm=MODEL("Generator LLM",430,120,{fs:14});W.a1b=A(275,140,340,124);W.a1c=A(430,146,430,246);
W.c1=card(40,250,520,190,"New examples (synthetic)");L(W.c1,60,306,["Is express delivery available?","My parcel arrived damaged.","How do I change my address?","Can I pay by invoice?","Where do I find my receipt?"],{fs:13.5,lh:28,wt:600});
G[1]=[W.sd,W.ins,W.a1,W.gm,W.a1b,W.a1c,W.c1];
/* 2 filter */
W.c2=card(40,40,520,340,"What survives each filter (example counts)");
W.fr=[["generated",2000],["after removing duplicates",1700],["after format and rule checks",1400],["after a judge model checks quality",1200]].map(([l,v],i)=>{const y=98+i*70;txt(W.c2,60,y,l,{fs:12.5,fill:MUTE,wt:600});const w=480*v/2000;const r=mk("rect",{x:300,y:y+8,width:0,height:34,rx:6,fill:["#a99f90","#9bb8e8","#b9d99a","#6fae42"][i]},W.c2);const t=txt(W.c2,300,y+31,k0(v),{fs:16,wt:700,a:"middle"});t.setAttribute("opacity",0);return{r,t,w}});
W.n2=T(300,420,"A judge model is an LLM that grades each example (see LLM-as-judge).");W.n2b=T(300,446,"Then read a sample yourself.",{fill:TXT,wt:600,fs:14});
G[2]=[W.c2,W.n2,W.n2b];
/* 3 diversity */
W.c3=card(40,50,520,300,"Share of questions by topic (example)");
const SC=["#6f9bd8","#e0b052","#8fc16a","#c9a0dc"],TP=["Shipping","Returns","Billing","Other"];
W.sg=[["Plain prompt",[70,15,10,5],112],["Prompt asking for varied topics, tones, lengths",[30,25,25,20],200]].map(([l,v,y])=>{txt(W.c3,60,y-10,l,{fs:13.5,wt:700});let x=60;return v.map((n,i)=>{const w=480*n/100;const r=mk("rect",{x,y,width:w,height:38,fill:SC[i],stroke:EDGE,"stroke-width":1.5},W.c3);txt(W.c3,x+w/2,y+25,String(n),{fs:13,wt:700,a:"middle"});x+=w;return r})});
TP.forEach((t,i)=>{mk("rect",{x:60+i*120,y:278,width:16,height:16,rx:4,fill:SC[i],stroke:EDGE,"stroke-width":1.5},W.c3);txt(W.c3,84+i*120,291,t,{fs:13,wt:600})});
W.n3=T(300,396,"Ask for different topics, tones, lengths and phrasings.",{fs:14,fill:TXT,wt:600});W.n3b=T(300,422,"Otherwise the model repeats its favourite patterns.");
G[3]=[W.c3,W.n3,W.n3b];
/* 4 risks */
const DC=["#6f9bd8","#e0b052","#8fc16a","#c9a0dc","#e08a6f"],GS=[[0,1,2,3,4,5,6,7,8],[1,3,4,5,7],[4,5]];
W.gn=GS.map((s,gi)=>{const x=40+gi*190,g=card(x,50,140,140,"Copy "+(gi+1));s.forEach(p=>mk("circle",{cx:x+34+(p%3)*36,cy:96+Math.floor(p/3)*36,r:11,fill:DC[p%5],stroke:EDGE,"stroke-width":1.8},g));return g});
W.ga=[A(184,120,224,120),A(374,120,414,120)];W.gt=T(300,212,"Each copy trains on the previous copy's output.",{fs:12.5});W.gt2=T(300,230,"Variety shrinks (illustrative).",{fs:12.5});
W.c4=card(40,262,520,190,"Other risks");L(W.c4,60,314,["It copies the generator's mistakes and bias.","Made-up facts can look real.","Keep a test set of real examples."],{fs:14,lh:36,wt:600});
G[4]=[...W.gn,...W.ga,W.gt,W.gt2,W.c4];
/* 5 solved */
W.c5=card(40,50,520,150,"Training mix (example)");
W.mxr=mk("rect",{x:60,y:96,width:0,height:36,fill:"#b45309",stroke:EDGE,"stroke-width":1.5},W.c5);W.mxs=mk("rect",{x:129,y:96,width:0,height:36,fill:"#6fae42",stroke:EDGE,"stroke-width":1.5},W.c5);
txt(W.c5,60,160,"200 real",{fs:13.5,wt:700,fill:"#b45309"});txt(W.c5,540,160,"1,200 synthetic, filtered",{fs:13.5,wt:700,fill:GT,a:"end"});
W.c6=card(40,230,520,200,"Recipe");L(W.c6,60,282,["1  Seed with real examples","2  Generate, asking for variety","3  Filter hard and read a sample","4  Test on real examples only"],{fs:14,lh:34,wt:600});
W.n5=T(300,470,"It supplements real data. It does not replace it.",{fs:13.5,fill:TXT,wt:600});
G[5]=[W.c5,W.c6,W.n5];
hid(...ALL)}
const STEPS=[
tl=>{show(tl,W.c0,.3);grow(tl,W.b0[0],1.2,k0);grow(tl,W.b0[1],2.2,k0);show(tl,W.x0,3.4);show(tl,W.n0,4.4)},
tl=>{out(tl,G[0],0);show(tl,W.sd,.4);show(tl,[W.ins,W.a1,W.gm],1,.35);show(tl,W.a1b,1.9);show(tl,W.a1c,2.6);show(tl,W.c1,3.2);},
tl=>{out(tl,G[1],0);show(tl,W.c2,.5);W.fr.forEach((f,i)=>{tl.to(f.r,{attr:{x:300-f.w/2,width:f.w},duration:.7,ease:"power2.out"},1.2+i*.9);tl.to(f.t,{attr:{opacity:1},duration:.3},1.6+i*.9)});show(tl,[W.n2,W.n2b],4.8,.5)},
tl=>{out(tl,G[2],0);show(tl,W.c3,.5);W.sg.forEach((row,ri)=>{let x=60;row.forEach((r,i)=>{const v=[[70,15,10,5],[30,25,25,20]][ri][i],w=480*v/100;tl.set(r,{attr:{x:60+row.slice(0,i).reduce((a,_,j)=>a+480*[[70,15,10,5],[30,25,25,20]][ri][j]/100,0)}},0);tl.to(r,{attr:{width:w},duration:.6},1.2+ri*1.2+i*.1)})});show(tl,[W.n3,W.n3b],4.2,.5)},
tl=>{out(tl,G[3],0);W.gn.forEach((g,i)=>{show(tl,g,.5+i*1);if(i<2)show(tl,W.ga[i],.9+i*1)});show(tl,[W.gt,W.gt2],3.4,.3);show(tl,W.c4,4.2)},
tl=>{out(tl,G[4],0);show(tl,W.c5,.5);tl.to(W.mxr,{attr:{width:69},duration:.6},1.2);tl.to(W.mxs,{attr:{width:411},duration:.8},1.8);show(tl,W.c6,3);show(tl,W.n5,4.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if we do not have enough examples?",h:"Too few real examples",b:`<p>Our support bot has 200 real, labelled example questions. To train and test it well, we want about 2,000.</p><p>Writing 1,800 more by hand is slow and costly.</p>`,k:"Real labelled data is scarce and expensive.",f:"200 and 2,000 are example numbers."},
{t:"Generating",tag:"STEP 1",q:"Can a model write practice examples?",h:"Ask an LLM for more",b:`<p><b>Synthetic data</b> is data written by a model instead of people. We show a generator LLM some real seed examples and ask for new, different ones.</p><p>It returns fresh questions in seconds.</p>`,k:"Seed with real examples, then let a model write variations.",f:"Self-Instruct is an early example of this approach."},
{t:"Filtering",tag:"STEP 2",q:"Can we trust all of it?",h:"Filter what the model wrote",b:`<p>Not every generated example is good. Remove duplicates, drop anything in the wrong format, then have a judge model grade the rest.</p><p>From 2,000 generated, 1,200 survive in our example.</p>`,k:"Generate a lot, keep only what passes the filters.",f:"The counts are illustrative. A judge model can be wrong, so check a sample by hand."},
{t:"Diversity",tag:"STEP 3",q:"Are the survivors varied enough?",h:"Steer it for variety",b:`<p>A plain prompt makes the model repeat its favourite patterns, so most questions end up about shipping.</p><p>Ask for different topics, tones and lengths, and the spread evens out.</p>`,k:"Variety must be requested, or the model will not give it.",f:"The shares are illustrative."},
{t:"Risks",tag:"STEP 4",q:"What can go wrong?",h:"Copies of copies lose variety",b:`<p>A model's output copies the model's mistakes and bias, and made-up facts can look real. Training on one model's output generation after generation also narrows variety, a problem researchers call model collapse.</p><p>So keep real data in the mix.</p>`,k:"Synthetic data inherits the generator's flaws.",f:"The shrinking dots are an illustration of the effect described in The Curse of Recursion paper."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do we use it?",h:"A mix of real and filtered synthetic",b:`<p>Our bot trains on 200 real examples plus 1,200 filtered synthetic ones. The test set stays real.</p><p>Synthetic data supplements real data, it does not replace it.</p>`,k:"Seed, generate with variety, filter hard, test on real data.",f:"Synthetic test data is covered in the Evaluation chapter."}];
const LEARN=["Why more data helps","How an LLM generates examples","Why filtering matters","Why variety must be requested","What the risks are"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Keep a test set of real examples, not generated ones",1,"Right. Real examples show how the bot does on real users."],["Train and test only on generated data",0,"No. Generated data can share the generator's blind spots."],["Skip filtering to save time",0,"No. Unfiltered output includes duplicates and mistakes."]];

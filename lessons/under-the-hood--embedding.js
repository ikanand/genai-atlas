let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...keep)=>{const k=keep.flat();out(tl,ALL.filter(e=>!k.includes(e)),0,.4)};
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const G=()=>reg(mk("g",{},svg));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD},HL={fill:"#fff3d1",stroke:"#e0b052"};
const chips=(g,words,cy,o={})=>{const fs=o.fs||15;const ws=words.map(w=>w.length*fs*.6+22);const tot=ws.reduce((a,b)=>a+b,0)+8*(words.length-1);let x=(o.cx||300)-tot/2;return words.map((w,i)=>{const p=pill(g,w,Object.assign({fs},o.hl&&o.hl.includes(w)?HL:{}));S(p,{x:x+ws[i]/2,y:cy});x+=ws[i]+8;return p})};
const strip=(g,x,y,vals,cw,ch,col)=>vals.map((v,i)=>{mk("rect",{x:x+i*(cw+3),y,width:cw,height:ch,rx:4,fill:col||"#6aa5d6","fill-opacity":.12+.78*v,stroke:EDGE,"stroke-width":1.2},g);if(cw>=26)txt(g,x+i*(cw+3)+cw/2,y+ch/2+5,v.toFixed(1),{fs:13,wt:700,a:"middle"})});
const note=(x,y,s,o)=>T(x,y,s,Object.assign({fs:13,fill:MUTE,a:"middle"},o||{}));
/* Running example: a help-desk question and two articles. Vector numbers are made-up examples (real ones have hundreds). */
const SA="I forgot my password",SB="How do I reset my login?",SC="Best pizza near me";
const VA=[.8,.1,.7,.2,.6,.1],VB=[.7,.2,.8,.1,.5,.2],VC=[.1,.9,.1,.8,.1,.7];
const MP={A:[150,250],B:[215,330],C:[450,440]};
function buildWorld(){resetWorld();ALL=[];
/* 0 problem */
W.p0=G();txt(W.p0,300,70,"A user asks",{fs:13,fill:MUTE,a:"middle",wt:600});W.p0a=chips(W.p0,SA.split(" "),110,{hl:["I","my"]});
txt(W.p0,300,185,"Help article",{fs:13,fill:MUTE,a:"middle",wt:600});W.p0b=chips(W.p0,SB.split(" "),225,{hl:["I","my"],fs:14});
txt(W.p0,300,300,"Another article",{fs:13,fill:MUTE,a:"middle",wt:600});W.p0c=chips(W.p0,SC.split(" "),340,{fs:14});
W.p0x=P("same meaning, almost no shared words",300,420,Object.assign({fs:15,icon:"x"},NO));
W.p0n=note(300,480,"Matching words finds only I and my. It cannot see that article 1 is the answer.");
/* 1 text to numbers */
W.s1=G();W.s1p=pill(W.s1,SA,{fs:16});S(W.s1p,{x:300,y:90});
W.s1m=mk("g",{},W.s1);box(W.s1m,170,170,260,80,{fill:DARK});txt(W.s1m,300,206,"embedding model",{fs:16,wt:700,fill:"#fff",a:"middle"});txt(W.s1m,300,230,"a trained neural network",{fs:12,fill:"#d9d0c0",a:"middle"});
W.s1a=arrow(W.s1,300,115,300,166);W.s1b=arrow(W.s1,300,254,300,306);
W.s1v=mk("g",{},W.s1);strip(W.s1v,70,320,VA,62,48,"#6aa5d6");
W.s1l=note(300,396,"one vector: an ordered list of 6 numbers (example)",{fill:TXT,wt:600});
W.s1n=note(300,440,"Real embedding models output hundreds or thousands of numbers,");W.s1n2=note(300,462,"for example 384, 768 or 1,536 (typical sizes).");
/* 2 numbers */
W.s2=G();panel(W.s2,40,60,520,250,"Three texts, three vectors (example numbers)","rows-3");
for(let j=0;j<6;j++)txt(W.s2,299+j*43+19,106,"n"+(j+1),{fs:12,fill:MUTE,a:"middle",wt:600});
[[SA,VA,"#6aa5d6"],[SB,VB,"#6aa5d6"],[SC,VC,"#c4a25a"]].forEach((r,i)=>{const y=120+i*60;txt(W.s2,58,y+30,r[0],{fs:13,wt:600});strip(W.s2,299,y+6,r[1],40,40,r[2])});
W.s2t=G();txt(W.s2t,300,350,"No single number means a word or a topic you could name.",{fs:14,a:"middle",wt:700});
txt(W.s2t,300,384,"The meaning is spread across all the numbers together.",{fs:13,fill:MUTE,a:"middle"});
txt(W.s2t,300,420,"The first two texts get similar patterns of numbers.",{fs:13,fill:MUTE,a:"middle"});txt(W.s2t,300,442,"The pizza text gets a very different pattern.",{fs:13,fill:MUTE,a:"middle"});
/* 3 map */
W.m=G();box(W.m,40,60,520,440,{fill:"#fbf6ec"});txt(W.m,60,86,"map of meaning (2 of the many dimensions)",{fs:12,fill:MUTE,wt:600});
W.md=[["A",SA,0],["B",SB,0],["C",SC,0]].map(r=>{const g=mk("g",{},W.m);const [x,y]=MP[r[0]];const d=dot(g,10,r[0]=="C"?"#c4a25a":"#4a90c8");S(d,{x,y});const l=pill(g,r[1],{fs:13});S(l,{x:r[0]=="C"?x-10:x+20,y:y-28});return g});
W.mc=mk("ellipse",{cx:182,cy:290,rx:95,ry:70,fill:"none",stroke:GOOD,"stroke-width":2.5,"stroke-dasharray":"7 5"},W.m);
W.mp=P("similar meaning lands close together",300,540,Object.assign({fs:15,icon:"check"},OK));
/* 4 word vs sentence */
W.w=G();panel(W.w,40,50,520,230,"Word embeddings: one vector per word","scissors");
["reset","my","login"].forEach((w,i)=>{const x=130+i*170;const p=pill(W.w,w,{fs:16});S(p,{x,y:130});arrow(W.w,x,150,x,176);strip(W.w,x-30,184,[.7,.2,.8].map(v=>v*(i?.9:1)),18,36,"#6aa5d6");});
W.wn=T(300,258,"3 words give 3 vectors",{fs:13,fill:MUTE,a:"middle"});
W.se=G();panel(W.se,40,310,520,200,"Sentence embedding: one vector for the whole text","file-text");
{const p=pill(W.se,"reset my login",{fs:16});S(p,{x:300,y:380});arrow(W.se,300,400,300,424);strip(W.se,243,432,[.7,.2,.8,.1,.5,.2],18,36,"#6aa5d6");}
W.wp=P("search uses sentence (or paragraph) embeddings",300,545,Object.assign({fs:14,icon:"search"},OK));
/* 5 context */
W.c=G();[["reset my password",[.8,.1,.7],0],["reset the clock",[.1,.7,.3],1]].forEach((r,i)=>{const y=100+i*190;box(W.c,40,y-30,520,160,{fill:PAPER});const ch=chips(W.c,r[0].split(" "),y+10,{fs:16,hl:["reset"]});arrow(W.c,300,y+40,300,y+62);txt(W.c,150,y+100,"vector of the word reset",{fs:13,fill:MUTE,wt:600,a:"middle"});strip(W.c,300,y+78,r[1],60,40,i?"#c4a25a":"#6aa5d6")});
W.cn=P("same word, two different vectors: the other words change it",300,508,Object.assign({fs:14,icon:"git-compare"},OK));
W.cn2=note(300,550,"Example numbers. Modern embedding models read the whole text before producing vectors.");
/* 6 same model */
W.x=G();panel(W.x,40,60,250,230,"Documents","database");panel(W.x,310,60,250,230,"Query","search");
txt(W.x,165,125,"embedded with",{fs:13,fill:MUTE,a:"middle"});txt(W.x,165,150,"model X",{fs:18,wt:700,a:"middle"});txt(W.x,165,190,"768 numbers each",{fs:14,a:"middle"});txt(W.x,165,250,"meaning of each slot:",{fs:12,fill:MUTE,a:"middle"});txt(W.x,165,270,"defined by model X",{fs:12,fill:MUTE,a:"middle"});
txt(W.x,435,125,"embedded with",{fs:13,fill:MUTE,a:"middle"});txt(W.x,435,150,"model Y",{fs:18,wt:700,a:"middle"});txt(W.x,435,190,"1,536 numbers",{fs:14,a:"middle"});txt(W.x,435,250,"meaning of each slot:",{fs:12,fill:MUTE,a:"middle"});txt(W.x,435,270,"defined by model Y",{fs:12,fill:MUTE,a:"middle"});
W.xn=P("cannot be compared",300,340,Object.assign({fs:16,icon:"x"},NO));
W.xr=P("Rule: use the same model for query and documents",300,410,Object.assign({fs:15,icon:"check"},OK));
W.xn2=note(300,460,"Different models also have different sizes. Example numbers: 768 and 1,536.");
/* 7 solved */
W.f=G();W.fm=G();box(W.fm,40,60,520,420,{fill:"#fbf6ec"});
W.fq=P(SA,300,95,{fs:15,icon:"message-square",fill:"#fff3d1",stroke:"#e0b052"});
W.fa=P(SB,300,300,Object.assign({fs:15,icon:"check"},OK));W.fc=P(SC,300,400,{fs:15,fill:PAPER,stroke:"#9b8f80",tc:MUTE});
W.fl=arrow(svg,300,120,300,270,{stroke:GOOD,sw:3});reg(W.fl);
W.fn=note(300,150,"close: embeddings are neighbours",{fill:GOOD,wt:700});W.fn2=note(300,500,"The question and the right article use different words but land next to each other.");
W.fn3=note(300,524,"Pizza lands far away. How closeness is measured is covered in Similarity and distance.");
hid(ALL);
}
const STEPS=[
tl=>{only(tl,W.p0,W.p0x,W.p0n);tl.to(W.p0,{autoAlpha:1,duration:.5},.4);inn(tl,W.p0x,3.0,{x:300,y0:420});inn(tl,W.p0n,4.0)},
tl=>{only(tl,W.s1,W.s1a,W.s1b,W.s1m,W.s1v,W.s1l,W.s1n,W.s1n2);tl.set(W.s1,{autoAlpha:1},0);[W.s1p,W.s1a,W.s1m,W.s1b,W.s1v].forEach((e,i)=>tl.fromTo(e,{autoAlpha:0},{autoAlpha:1,duration:.5},.4+i*.9));inn(tl,W.s1l,4.8);inn(tl,W.s1n,5.6);inn(tl,W.s1n2,6.0)},
tl=>{only(tl,W.s2,W.s2t);tl.to(W.s2,{autoAlpha:1,duration:.5},.5);tl.to(W.s2t,{autoAlpha:1,duration:.5},3.0)},
tl=>{only(tl,W.m,W.md,W.mc,W.mp);tl.to(W.m,{autoAlpha:1,duration:.5},.5);W.md.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.5},1.0+i*.7));tl.to(W.mc,{autoAlpha:1,duration:.5},3.4);inn(tl,W.mp,4.4,{x:300,y0:540})},
tl=>{only(tl,W.w,W.wn,W.se,W.wp);tl.to(W.w,{autoAlpha:1,duration:.5},.5);tl.to(W.se,{autoAlpha:1,duration:.5},2.8);inn(tl,W.wp,4.8,{x:300,y0:545})},
tl=>{only(tl,W.c,W.cn,W.cn2);tl.to(W.c,{autoAlpha:1,duration:.5},.5);inn(tl,W.cn,3.2,{x:300,y0:508});inn(tl,W.cn2,4.2)},
tl=>{only(tl,W.x,W.xn,W.xr,W.xn2);tl.to(W.x,{autoAlpha:1,duration:.5},.5);inn(tl,W.xn,2.4,{x:300,y0:340});inn(tl,W.xr,3.8,{x:300,y0:410});inn(tl,W.xn2,4.8)},
tl=>{only(tl,W.f,W.fm,W.fq,W.fa,W.fc,W.fl,W.fn,W.fn2,W.fn3);tl.set(W.f,{autoAlpha:1},0);tl.to(W.fm,{autoAlpha:1,duration:.4},.4);inn(tl,W.fq,.8,{x:300,y0:95});inn(tl,W.fa,1.6,{x:300,y0:300});inn(tl,W.fc,2.2,{x:300,y0:400});draw(tl,W.fl,3.0,.8);inn(tl,W.fn,3.8);inn(tl,W.fn2,4.8);inn(tl,W.fn3,5.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is matching words not enough?",h:"Same meaning, different words",b:`<p>A user writes "I forgot my password". A help article is titled "How do I reset my login?".</p><p>They share only the small words <b>I</b> and <b>my</b>, so a word match cannot tell that this article is the answer.</p>`,k:"We need a way to compare meaning, not spelling."},
{t:"Text to numbers",tag:"STEP 1",q:"How can a computer hold a meaning?",h:"A model turns text into a vector",b:`<p>An <b>embedding model</b> is a neural network trained for this job. You give it a text and it returns a <b>vector</b>, an ordered list of numbers.</p><p>That vector is the <b>embedding</b> of the text.</p>`,k:"An embedding is a vector made by a model to represent a text.",f:"The 6 numbers are examples. Real vectors are much longer."},
{t:"The numbers",tag:"STEP 2",q:"What does each number mean?",h:"Meaning is spread over all numbers",b:`<p>You cannot point at one number and say "this is passwords". The meaning sits in the whole pattern.</p><p>Texts with similar meaning get similar patterns. Different meaning gives a different pattern.</p>`,k:"Compare whole vectors, not single numbers.",f:"Example numbers. In real models the individual numbers have no human-readable names."},
{t:"Map",tag:"STEP 3",q:"What do similar patterns look like together?",h:"Similar meaning lands close together",b:`<p>Draw each vector as a point, as in the Vector lesson. The password question and the reset article land near each other.</p><p>The pizza text lands far away. The model was trained so that texts with similar meaning get nearby vectors.</p>`,k:"Close in space means close in meaning.",f:"A 2D picture of vectors that really have many dimensions."},
{t:"Word or sentence",tag:"STEP 4",q:"What exactly gets a vector?",h:"A word, a sentence or a whole passage",b:`<p>A <b>word embedding</b> gives one vector to each word. A <b>sentence embedding</b> gives one vector to a whole text.</p><p>For search you embed sentences or passages, because you compare whole ideas.</p>`,k:"Search embeds whole passages, not single words."},
{t:"Context",tag:"STEP 5",q:"Does a word always get the same vector?",h:"Context changes the vector",b:`<p>The word "reset" in "reset my password" and in "reset the clock" means different things.</p><p>A modern embedding model reads the whole text, so the word gets a different vector in each.</p>`,k:"Neighbouring words change the meaning, so they change the numbers.",f:"Example numbers. Older word-vector methods gave one fixed vector per word."},
{t:"Same model",tag:"STEP 6",q:"Can we mix models?",h:"Use the same model for query and documents",b:`<p>Each model builds its own space. A number in one model's vector means something else in another's.</p><p>Vectors from two models are not comparable, and they may not even have the same length.</p>`,k:"Embed queries and documents with the same model, or the match is meaningless.",f:"768 and 1,536 are example sizes."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Does it fix the help-desk problem?",h:"The question finds the right article",b:`<p>Both the question and the articles are embedded by the same model.</p><p>"I forgot my password" lands next to "How do I reset my login?" and far from the pizza text.</p>`,k:"Embeddings turn meaning into position, so similar texts become neighbours.",f:"The positions are a drawn example, not real model output."}];
const LEARN=["Why word matching fails","What an embedding is","How meaning sits in the numbers","Similar meaning lands close","Word vs sentence embeddings","How context changes a vector","Why one model must be used","How it solves the problem"];
const LMAP=[0,1,2,3,4,5,6,7,8];
const MQ=[["A vector made by a model that represents the meaning of a text",1,"Right. Similar texts get nearby vectors."],["A list of the words in a text",0,"No. An embedding is numbers, not words."],["A compressed copy of the text that can be decoded back",0,"No. It keeps the meaning as numbers, not the text itself, and it is not made to be decoded back (though it is not a safe way to hide a text either)."]];

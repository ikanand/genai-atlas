/* helpers (local to this lesson) */
const reg=e=>{(W.all=W.all||[]).push(e);return e};
const G=()=>reg(mk("g",{},svg));
const PL=(x,y,t,o)=>{const g=reg(pill(svg,t,o));S(g,{x,y});return g};
const TX=(x,y,s,o={})=>reg(txt(svg,x,y,s,{a:"middle",fs:13.5,fill:MUTE,...o}));
const PN=(x,y,w,h,t,i,o)=>reg(panel(svg,x,y,w,h,t,i,o));
const show=(tl,g,at,o={})=>inn(tl,g,at,{x:gsap.getProperty(g,"x"),y0:gsap.getProperty(g,"y"),...o});
const clear=(tl,keep=[])=>out(tl,W.all.filter(e=>!keep.flat().includes(e)),0);
const fin=()=>hid(W.all);
const RC=(p,x,y,w,h,fill,o={})=>mk("rect",{x,y,width:w,height:h,rx:o.rx??5,fill,stroke:o.stroke||"none","stroke-width":o.sw||1.8,...(o.a?{"fill-opacity":o.a}:{})},p);
const LN=(p,x1,y1,x2,y2,c="#5c5248",o={})=>mk("line",{x1,y1,x2,y2,stroke:c,"stroke-width":o.sw||2,...(o.dash?{"stroke-dasharray":"5 4"}:{}),...(o.arrow?{"marker-end":"url(#ar)"}:{})},p);
const OKP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},BADP={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD},MDL={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},INP={fill:"#fde68a",stroke:"#b4561c"};
/* Running example: a model writing "The cat sat on the mat", one token at a time. Memory sizes use a made-up but typical-shaped model. */
const TKS=["The","cat","sat","on","the","mat"];
const LAY=32,KVH=8,HD=128,BY=2,PERTOK=2*LAY*KVH*HD*BY; /* bytes per token */
const GB=b=>b/1e9;
function buildWorld(){resetWorld();
/* grid */
const gx=150,gy=120,cw=48,ch=38;
W.grid=G();W.cells=[];
TKS.forEach((t,c)=>txt(W.grid,gx+c*cw+cw/2,gy-12,t,{fs:13,wt:700,a:"middle"}));
for(let r=0;r<6;r++){txt(W.grid,gx-12,gy+r*ch+24,"step "+(r+1),{fs:12.5,fill:MUTE,a:"end"});for(let c=0;c<=r;c++){const e=RC(W.grid,gx+c*cw+2,gy+r*ch+4,cw-4,ch-8,"#fde68a",{stroke:EDGE,sw:1.4,rx:4});W.cells.push({e,r,c})}}
W.g1=TX(300,375,"Each row is one step of writing. Each cell is the key and value",{fs:13});
W.g1b=TX(300,396,"work for one earlier token (attention uses them, see Attention).",{fs:13});
W.g2=TX(300,430,"Step 6 redoes the work for the 5 tokens it already saw.",{fs:13.5,fill:BAD,wt:600});
W.g3=PL(300,480,"21 cells of work for 6 tokens",{fs:15,icon:"x",...BADP});
/* step 1 */
W.k1=TX(300,375,"Keep each token's key and value after it is computed.",{fs:13.5,fill:TXT,wt:600});
W.k2=TX(300,398,"That saved store is the KV cache (K for keys, V for values).",{fs:13});
W.k3=TX(300,421,"A new step reads the cache and computes only its own cell.",{fs:13});
W.lg1=G();RC(W.lg1,430,150,16,16,"#cfe5b4",{stroke:GOOD,sw:1.4,rx:3});txt(W.lg1,452,163,"read from cache",{fs:12});RC(W.lg1,430,180,16,16,"#fde68a",{stroke:EDGE,sw:1.4,rx:3});txt(W.lg1,452,193,"computed now",{fs:12});
/* step 2: counts */
W.cmp=PN(30,70,540,300,"Work for writing tokens","gauge");
const bw=n=>n/21*300;
[["No cache",21,"#fde9d6",BAD],["KV cache",6,"#cfe5b4",GOOD]].forEach((r,i)=>{const y=130+i*64;txt(W.cmp,50,y+22,r[0],{fs:14,wt:700});RC(W.cmp,170,y,bw(r[1]),34,r[2],{stroke:EDGE,sw:1.8});txt(W.cmp,170+bw(r[1])+10,y+23,r[1]+" cells",{fs:14,wt:700})});
txt(W.cmp,50,276,"At 1,000 tokens: "+(1000*1001/2).toLocaleString("en-US")+" cells without a cache",{fs:14,wt:600});txt(W.cmp,50,304,"against 1,000 cells with a cache.",{fs:14,wt:600});txt(W.cmp,50,340,"No cache: work grows with the square of the length.",{fs:13,fill:MUTE});
W.c2=TX(300,410,"The cache turns repeated work into one memory read.",{fs:14,fill:TXT,wt:600});W.c3=TX(300,434,"The result is identical, only faster.",{fs:13.5});
/* step 3: memory */
W.mm=PN(30,60,540,330,"What one token costs in the cache","table-2");
const rows=[["2","keys and values"],["× "+LAY,"layers"],["× "+KVH,"key-value heads"],["× "+HD,"numbers per head"],["× "+BY,"bytes per number"]];
rows.forEach((r,i)=>{const y=118+i*34;txt(W.mm,60,y+8,r[0],{fs:17,wt:700,fill:"#1d4ed8"});txt(W.mm,150,y+8,r[1],{fs:15})});
mk("line",{x1:50,y1:290,x2:550,y2:290,stroke:EDGE,"stroke-width":1.5},W.mm);
txt(W.mm,60,326,"= "+PERTOK.toLocaleString("en-US")+" bytes per token",{fs:17,wt:700,fill:GOOD});
txt(W.mm,60,356,"4,000 tokens = "+GB(PERTOK*4000).toFixed(2)+" GB for one conversation",{fs:15,wt:700});
W.m2=TX(300,420,"Example model shape (invented, typical in size).",{fs:12.5});W.m3=TX(300,442,"The cache grows with every token and every user.",{fs:13.5,fill:TXT,wt:600});
/* step 4: many users */
W.us=PN(30,60,540,330,"Cache for many users","users");
for(let i=0;i<10;i++){RC(W.us,50+i*50,120,42,56,"#cfe5b4",{stroke:GOOD,sw:1.6,rx:6})}
txt(W.us,50,208,"Each block is one user with 4,000 tokens",{fs:13,fill:MUTE});
txt(W.us,50,250,"10 users: "+GB(PERTOK*4000*10).toFixed(1)+" GB",{fs:17,wt:700});
txt(W.us,50,286,"100 users: "+GB(PERTOK*4000*100).toFixed(1)+" GB of cache alone",{fs:17,wt:700,fill:BAD});
txt(W.us,50,326,"On top of the weights. Memory, not arithmetic, becomes",{fs:13.5});txt(W.us,50,348,"the limit on how many users one GPU can serve.",{fs:13.5});
W.u2=TX(300,420,"Next lessons: batching and paging make this memory go further.",{fs:13.5});
/* step 5: reuse */
W.ra=PN(30,60,250,200,"Request A","message-square");W.rb=PN(320,60,250,200,"Request B","message-square");
[W.ra,W.rb].forEach((p,i)=>{const x=i?340:50;RC(p,x,118,210,36,"#cfe5b4",{stroke:GOOD,sw:1.8});txt(p,x+105,141,"same system prompt",{fs:13,wt:600,a:"middle"});RC(p,x,166,210,36,"#fde68a",{stroke:EDGE,sw:1.8});txt(p,x+105,189,i?"question about tea":"question about cats",{fs:13,wt:600,a:"middle"});txt(p,x+105,232,i?"new work":"new work",{fs:12,fill:MUTE,a:"middle"})});
W.rc=G();RC(W.rc,150,310,300,56,"#cfe5b4",{stroke:GOOD,sw:2});txt(W.rc,300,334,"stored cache of the shared start",{fs:14,wt:700,a:"middle"});txt(W.rc,300,354,"computed once, reused",{fs:12.5,fill:MUTE,a:"middle"});
W.ar1=G();LN(W.ar1,300,310,165,262,GOOD,{arrow:1,sw:2.4});LN(W.ar1,300,310,435,262,GOOD,{arrow:1,sw:2.4});
W.r2=TX(300,415,"Requests that start with the same text can share its cache.",{fs:13.5,fill:TXT,wt:600});W.r3=TX(300,438,"Providers sell this as prompt caching (see Prompt caching).",{fs:13});W.r4=TX(300,460,"The match must be the exact same start of the prompt.",{fs:13});
/* step 6 */
W.s1=PL(300,60,"The cat sat on the mat",{fs:17,icon:"message-square",...INP});
W.s2=G();TKS.forEach((t,i)=>{RC(W.s2,70+i*80,120,72,50,"#cfe5b4",{stroke:GOOD,sw:1.8,rx:8});txt(W.s2,106+i*80,142,t,{fs:13,wt:700,a:"middle"});txt(W.s2,106+i*80,160,"K V",{fs:12,fill:MUTE,a:"middle"})});
W.s3=PL(300,230,"1 new cell of work per token",{fs:15,icon:"check",...OKP});
W.s4=PL(300,300,"grows "+(PERTOK/1024)+" KiB per token (example model)",{fs:14,icon:"database",...INP});
W.s5=PL(300,370,"shared starts reused across requests",{fs:14,icon:"history",...OKP});
W.s6=PL(300,460,"cache: no repeated work, but it uses memory",{fs:14,icon:"sparkles",...OKP});
fin()}
const STEPS=[
tl=>{show(tl,W.grid,.3);tl.to(W.grid,{autoAlpha:1,duration:.4},.3);tl.set(W.cells.map(c=>c.e),{attr:{fill:"#fde68a"}},0);W.cells.forEach(c=>tl.fromTo(c.e,{opacity:0},{opacity:1,duration:.25},.6+c.r*.5+c.c*.06));show(tl,W.g1,3.8);show(tl,W.g1b,4.0);show(tl,W.g2,5);show(tl,W.g3,5.8)},
tl=>{clear(tl,[W.grid]);tl.set(W.grid,{autoAlpha:1},0);W.cells.forEach(c=>{if(c.c<c.r)tl.to(c.e,{attr:{fill:"#cfe5b4",stroke:GOOD},duration:.5},.6+c.r*.25)});[W.k1,W.k2,W.k3].forEach((e,i)=>show(tl,e,1.5+i*1.2));tl.to(W.lg1,{autoAlpha:1,duration:.4},2)},
tl=>{clear(tl,[W.cmp]);tl.to(W.cmp,{autoAlpha:1,duration:.5},.5);show(tl,W.c2,3.5);show(tl,W.c3,4.3)},
tl=>{clear(tl,[W.mm]);tl.to(W.mm,{autoAlpha:1,duration:.5},.5);show(tl,W.m2,2.5);show(tl,W.m3,3.5)},
tl=>{clear(tl,[W.us]);tl.to(W.us,{autoAlpha:1,duration:.5},.5);show(tl,W.u2,3.5)},
tl=>{clear(tl,[W.ra,W.rb,W.rc,W.ar1]);tl.to([W.ra,W.rb],{autoAlpha:1,duration:.5},.5);tl.to(W.rc,{autoAlpha:1,duration:.5},1.5);draw(tl,W.ar1.children[0],2.4,.6);draw(tl,W.ar1.children[1],2.4,.6);tl.set(W.ar1,{autoAlpha:1},2.3);[W.r2,W.r3,W.r4].forEach((e,i)=>show(tl,e,3.2+i*1))},
tl=>{clear(tl);show(tl,W.s1,.3);tl.to(W.s2,{autoAlpha:1,duration:.5},.9);[W.s3,W.s4,W.s5,W.s6].forEach((e,i)=>show(tl,e,1.8+i*1))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is writing text slow and wasteful?",h:"Every new token redoes old work",b:`<p>A model writes <b>"The cat sat on the mat"</b> one token at a time. To choose the next token, attention needs a <b>key</b> and a <b>value</b> (two lists of numbers) for every earlier token.</p><p>Without a store, step 6 recomputes them for the 5 tokens it already processed.</p>`,k:"Without a store, earlier work is repeated at every step."},
{t:"The cache",tag:"STEP 1",q:"Can we keep that work?",h:"Store keys and values once",b:`<p>Earlier keys and values do not change when a new token arrives, so we can save them. This saved store is the <b>KV cache</b>.</p><p>Each step reads the cache and computes only the new token's own cell.</p>`,k:"The KV cache holds past keys and values so they are computed once."},
{t:"Savings",tag:"STEP 2",q:"How much work does that save?",h:"From squared growth to straight-line growth",b:`<p>For 6 tokens, 21 cells of work become 6. At 1,000 tokens, over 500,000 become 1,000.</p><p>The answer is exactly the same; only repeated work is gone.</p>`,k:"Caching makes each new token cost one cell, not all of them."},
{t:"Memory",tag:"STEP 3",q:"What does the cache cost?",h:"It takes memory for every token",b:`<p>Every token stores keys and values for every layer. For our example model that is 131,072 bytes per token, so 4,000 tokens take about 0.5 GB.</p><p>The cache grows with every token that is read or written.</p>`,k:"Cache size = 2 × layers × heads × head size × bytes × tokens.",f:"The model shape (32 layers, 8 key-value heads, 128 numbers per head, 2 bytes) is an invented example. Real models differ."},
{t:"Many users",tag:"STEP 4",q:"What happens with many users?",h:"The cache becomes the limit",b:`<p>Each user has their own cache. 100 users at 4,000 tokens would need about 52 GB for caches alone, on top of the weights.</p><p>So memory, not arithmetic, often decides how many users one GPU can serve.</p>`,k:"Cache memory limits how many requests run at once.",f:"Numbers come from the example model above."},
{t:"Reuse",tag:"STEP 5",q:"Can requests share a cache?",h:"Same start, same cache",b:`<p>Two requests that begin with the same system prompt produce identical keys and values for that part. The server can compute them once and reuse them.</p><p>Providers offer this as prompt caching, covered in <b>Prompt caching</b>.</p>`,k:"A shared prompt start can reuse one stored cache.",f:"Only an identical start can be shared, because a token's keys and values depend on everything before it."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to our sentence now?",h:"Each token is computed once",b:`<p>"The cat sat on the mat" costs one new cell per token instead of repeating everything.</p><p>The price is cache memory, which grows with length and users.</p>`,k:"The KV cache trades memory for speed."}];
const LEARN=["Why decoding repeats work","What the KV cache is","How much work it saves","How big the cache is","Why it limits users","How requests share it"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Past keys and values, so they are not recomputed for each new token",1,"Right. The cache stores them once."],["The model weights",0,"No. Weights are fixed and always in memory; the cache holds per-request keys and values."],["The final answers of past users",0,"No. It holds attention keys and values, not answers."]];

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
/* Running example: 4 slots on one GPU. Reply lengths (in tokens) are examples: A=2, B=8, C=3, D=5. */
const COL={A:"#dbe7ff",B:"#fde68a",C:"#d9ecc6",D:"#e4dcf7",E:"#fbe3b8",F:"#c9ece8",G:"#f7d4dc",H:"#e0e0b8"};
const STAT=[["A",0,0,2],["B",1,0,8],["C",2,0,3],["D",3,0,5]];
const CONT=[["A",0,0,2],["E",0,2,4],["H",0,6,2],["B",1,0,8],["C",2,0,3],["F",2,3,5],["D",3,0,5],["G",3,5,3]];
function grid(p,x0,y0,sched){const cw=44,ch=34;txt(p,x0-8,y0-10,"time: one column = one step",{fs:12,fill:MUTE,a:"start"});
 for(let s=0;s<4;s++){txt(p,x0-10,y0+s*ch+ch/2+5,"slot "+(s+1),{fs:12,fill:MUTE,a:"end"});for(let t=0;t<8;t++)RC(p,x0+t*cw+1,y0+s*ch+1,cw-2,ch-2,"#ece4d6",{rx:4,a:.7})}
 sched.forEach(([n,s,t0,len])=>{for(let t=t0;t<t0+len;t++)RC(p,x0+t*cw+1,y0+s*ch+1,cw-2,ch-2,COL[n],{stroke:EDGE,sw:1.3,rx:4});txt(p,x0+t0*cw+8,y0+s*ch+ch/2+5,n,{fs:14,wt:700})})}
function buildWorld(){resetWorld();
/* 0,1 weights */
W.wt=PL(300,70,"model weights in GPU memory",{fs:15,icon:"brain",...MDL});
W.pass=TX(300,130,"One pass makes the next token for every request in it.",{fs:13,fill:TXT,wt:600});
W.t1=G();W.chips=[];["A","B","C","D"].forEach((n,i)=>{const c=PL(120+i*120,250,"request "+n,{fs:13,icon:"message-square",fill:COL[n],stroke:EDGE});W.chips.push(c)});
W.oa=G();[0,1,2,3].forEach(i=>LN(W.oa,120+i*120,225,300,150,"#5c5248",{arrow:1,sw:1.8}));
W.o0=TX(300,330,"One pass for one request: the GPU is mostly idle.",{fs:14,fill:BAD,wt:600});
W.o0b=TX(300,354,"A batch is several requests processed together in one pass.",{fs:13.5});
W.o1=TX(300,330,"One pass for four requests: same weights read, 4 tokens made.",{fs:14,fill:GOOD,wt:600});
W.o1b=TX(300,354,"Batching is how a GPU stays busy.",{fs:13.5});
W.o1c=TX(300,380,"Each request keeps its own KV cache (see KV cache).",{fs:13.5});
/* static */
W.gs=PN(20,50,560,190,"Static batching: the batch ends together","clock");grid(W.gs,100,110,STAT);
W.gs1=TX(300,285,"A and C finish early, but their slots sit idle until B is done.",{fs:13.5,fill:BAD,wt:600});W.gs2=TX(300,310,"A new request must wait for the whole batch to finish.",{fs:13.5});
/* continuous */
W.gc=PN(20,50,560,190,"Continuous batching: refill every step","refresh-cw");grid(W.gc,100,110,CONT);
W.gc1=TX(300,285,"A finished request frees its slot; a waiting one takes it.",{fs:13.5,fill:GOOD,wt:600});W.gc2=TX(300,310,"E, F, G and H joined while B was still running.",{fs:13.5});
/* compare */
W.cp=PN(30,60,540,300,"Same 8 steps, 4 slots (32 cells)","gauge");
const cmp=[["Static",18,4,"#fde9d6",BAD],["Continuous",32,7,"#cfe5b4",GOOD]];W.cn=[];
cmp.forEach((r,i)=>{const y=120+i*100;txt(W.cp,50,y+16,r[0],{fs:15,wt:700});RC(W.cp,50,y+28,r[1]/32*320,30,r[3],{stroke:EDGE,sw:1.8});const t=txt(W.cp,50+r[1]/32*320+10,y+49,"0",{fs:15,wt:700});W.cn.push({t,v:r[1]});txt(W.cp,440,y+16,r[2]+" requests done",{fs:13.5,wt:600,fill:r[4]})});
W.cp1=TX(300,395,"Busy cells: 18 of 32 against 32 of 32. Counted from the grids.",{fs:13.5,fill:TXT,wt:600});W.cp2=TX(300,420,"Real gains depend on how different the reply lengths are.",{fs:13});
/* limits */
W.lm=PN(30,60,540,300,"What the server must handle","list-checks");
[["Scheduler","chooses at every step who runs"],["KV cache memory","every slot needs room for its cache"],["New prompts","must be processed before joining (prefill)"],["Fairness","long prompts should not stall the rest"]].forEach((r,i)=>{const y=116+i*58;RC(W.lm,44,y-4,512,48,i%2?"#f3ecdf":"#fffaf3",{rx:8,a:.8});txt(W.lm,58,y+16,r[0],{fs:15,wt:700,fill:"#1d4ed8"});txt(W.lm,58,y+36,r[1],{fs:12.5,fill:MUTE})});
W.lm1=TX(300,400,"Orca introduced scheduling per step; serving engines now do it.",{fs:13.5});W.lm2=TX(300,422,"Splitting prefill from decode is covered in Prefill and decode split.",{fs:13});
/* recap */
W.s1=PL(300,60,"8 steps, 4 slots, requests A to H",{fs:15,icon:"message-square",...INP});
W.s2=PL(300,150,"each step: refill any free slot",{fs:15,icon:"refresh-cw",fill:"#dbe7ff",stroke:EDGE});
W.s3=PL(300,240,"GPU stays busy: 7 requests, not 4",{fs:15,icon:"check",...OKP});
W.s4=PL(300,330,"new requests wait one step, not one batch",{fs:15,icon:"timer",...OKP});
W.s5=PL(300,430,"batch changes every step",{fs:15,icon:"sparkles",...OKP});
fin();hid(W.oa.children)}
const STEPS=[
tl=>{show(tl,W.wt,.3);tl.to(W.chips[0],{autoAlpha:1,duration:.5},1.0);tl.set(W.oa,{autoAlpha:1},0);tl.to(W.oa.children[0],{autoAlpha:1,duration:.5},1.6);show(tl,W.pass,2.4);show(tl,W.o0,3.6);show(tl,W.o0b,4.5)},
tl=>{clear(tl,[W.wt,W.pass,W.oa,W.chips]);tl.set(W.oa,{autoAlpha:1},0);tl.to(W.oa.children,{autoAlpha:1,duration:.4,stagger:.4},.5);tl.to(W.chips,{autoAlpha:1,duration:.5,stagger:.4},.5);show(tl,W.o1,3);show(tl,W.o1b,3.8);show(tl,W.o1c,4.6)},
tl=>{clear(tl,[W.gs]);tl.to(W.gs,{autoAlpha:1,duration:.6},.5);show(tl,W.gs1,3);show(tl,W.gs2,4.2)},
tl=>{clear(tl,[W.gc]);tl.to(W.gc,{autoAlpha:1,duration:.6},.5);show(tl,W.gc1,3);show(tl,W.gc2,4.2)},
tl=>{clear(tl,[W.cp]);tl.to(W.cp,{autoAlpha:1,duration:.5},.5);W.cn.forEach((c,i)=>count(tl,c.t,0,c.v,1.4+i*1.2,.9,v=>Math.round(v)+" cells busy"));show(tl,W.cp1,4);show(tl,W.cp2,4.8)},
tl=>{clear(tl,[W.lm]);tl.to(W.lm,{autoAlpha:1,duration:.5},.5);show(tl,W.lm1,3.2);show(tl,W.lm2,4)},
tl=>{clear(tl);[W.s1,W.s2,W.s3,W.s4,W.s5].forEach((e,i)=>show(tl,e,.4+i*.9))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is a GPU often idle while serving?",h:"One request at a time wastes the GPU",b:`<p>To make one token, the GPU reads all the model weights. If only request A is running, that whole read produces a single token.</p><p>A <b>batch</b> means several requests processed together in one pass. Could we serve more at once?</p>`,k:"A pass over the weights is expensive; one token per pass wastes it."},
{t:"Batching",tag:"STEP 1",q:"What does batching change?",h:"Four requests share one pass",b:`<p>With A, B, C and D in the same batch, one pass over the weights makes a new token for all four.</p><p>Each request keeps its own KV cache, so they do not mix.</p>`,k:"Batching turns one weight read into many tokens."},
{t:"Static",tag:"STEP 2",q:"What if replies have different lengths?",h:"Static batching waits for the slowest",b:`<p>Say A needs 2 tokens, B 8, C 3 and D 5. A <b>static batch</b> stays together until the last reply is done.</p><p>Slots of A, C and D sit idle for several steps, and waiting requests cannot start.</p>`,k:"In a static batch, finished slots go to waste.",f:"Reply lengths are example numbers. Real servers do not know them in advance."},
{t:"Continuous",tag:"STEP 3",q:"Can a finished slot be reused at once?",h:"Continuous batching refills every step",b:`<p>After each step the server checks which requests finished and fills the free slots with waiting ones. The batch is rebuilt at every step.</p><p>In the same 8 steps, requests E, F, G and H also run.</p>`,k:"Continuous batching adds and removes requests at every step."},
{t:"Gains",tag:"STEP 4",q:"How much better is it?",h:"More requests in the same time",b:`<p>In our grid, static batching keeps 18 of 32 cells busy and finishes 4 requests. Continuous keeps all 32 busy and finishes 7.</p><p>Waiting requests start after one step, not after a whole batch.</p>`,k:"Higher throughput and shorter waits.",f:"The gain depends on the traffic. These numbers come from the example grids, not a benchmark."},
{t:"Limits",tag:"STEP 5",q:"What does it need?",h:"A smarter scheduler and enough memory",b:`<p>The server must choose who runs at each step, keep room for every slot's KV cache, and process new prompts before they join.</p><p>The idea was introduced as iteration-level scheduling in the Orca paper, and serving engines use it today.</p>`,k:"It trades a simple loop for a scheduler and cache memory management.",f:"Engines differ in how they schedule new prompts."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to our four slots?",h:"The GPU stays busy",b:`<p>Instead of idling after A finished, its slot immediately served E and then H.</p><p>The same GPU served 7 requests in the time static batching served 4.</p>`,k:"Rebuild the batch every step so no slot waits."}];
const LEARN=["Why one request wastes the GPU","What a batch is","Why static batches waste slots","How continuous batching works","What it gains","What it needs"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It refills freed slots at every step, so the GPU keeps working",1,"Right. The batch changes at every step."],["It waits for all requests to finish before starting new ones",0,"No. That is static batching."],["It makes each request use a smaller model",0,"No. The model is unchanged."]];

const OKB="#cfe5b4",REDB="#fde9d6",AMS="#b4561c",AMT="#7a3410",GT="#2c4a17";
let A=[];
const R=g=>{A.push(g);return g};
const P=(g,x,y)=>{S(g,{x,y});g._y=y;return R(g)};
const T=(x,y,s,o={})=>R(txt(svg,x,y,s,{fs:12.5,fill:MUTE,a:"middle",...o}));
const sh=(tl,g,at)=>tl.fromTo(g,{autoAlpha:0,y:(g._y||0)+12},{autoAlpha:1,y:g._y||0,duration:.5,ease:"power2.out"},at);
const okp=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:OKB,stroke:GOOD,tc:GT,ic:GOOD}),x,y);
const bad=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic||"x",fill:REDB,stroke:BAD,tc:BAD,ic:BAD}),x,y);
const amb=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:AMBER,stroke:AMS,tc:AMT,ic:AMT}),x,y);
const blu=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:BLUE,stroke:EDGE}),x,y);
const pap=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic}),x,y);
const drk=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:DARK,stroke:EDGE,tc:PAPER,ic:PAPER}),x,y);
const ARW=(x1,y1,x2,y2,o)=>R(arrow(svg,x1,y1,x2,y2,o));
const PN=(x,y,w,h,t,ic,o)=>R(panel(svg,x,y,w,h,t,ic,o));
const BX=(x,y,w,h,o)=>R(box(svg,x,y,w,h,o));
const RC=(p,x,y,w,h,fill,o={})=>mk("rect",{x,y,width:w,height:h,rx:o.rx??5,fill,stroke:o.stroke,"stroke-width":o.sw},p);
const run=(tl,prev,items,t0=.6,gap=.55)=>{out(tl,prev,0);items.forEach((g,i)=>sh(tl,g,t0+i*gap))};
/* Running example: a support bot with a long instruction block. Token counts, scores and thresholds are examples. */
const segRow=(y,list,x0=40)=>{const g=mk("g",{});svg.appendChild(g);let x=x0;list.forEach(([l,w,f,s])=>{RC(g,x,y,w,40,f,{stroke:s||EDGE,sw:1.6});txt(g,x+w/2,y+25,l,{fs:12,wt:600,a:"middle"});x+=w+4});return R(g)};
const rowQ=(y,n,lab,fill,done)=>{const g=mk("g",{});svg.appendChild(g);txt(g,30,y+27,"Request "+n,{fs:13,wt:700});RC(g,130,y,300,44,fill,{stroke:EDGE,sw:1.6});txt(g,280,y+27,lab,{fs:12.5,wt:600,a:"middle"});RC(g,436,y,130,44,AMBER,{stroke:EDGE,sw:1.6});txt(g,501,y+27,"new question",{fs:12.5,wt:600,a:"middle"});return R(g)};
function buildWorld(){resetWorld();A=[];W.s=[];
const a=[1,2,3].map((n,i)=>rowQ(110+i*80,n,"instructions: 2,000 tokens",BLUE));
W.s[0]=[...a,bad("same 2,000 tokens read again, 3 times",300,380,"repeat"),T(300,425,"The model must process the whole prompt every time.",{wt:600}),T(300,448,"Only the question changes. Token counts are examples.")];
const b=[rowQ(110,1,"processed once",BLUE),rowQ(190,2,"from cache",OKB),rowQ(270,3,"from cache",OKB)];
W.s[1]=[...b,okp("only the new part is processed",300,380,"zap"),T(300,425,"The stored work on the repeated start is the prefix cache.",{wt:600}),T(300,448,"The model still runs, so the answer is always fresh.")];
const pa=PN(30,90,540,150,"Static text first","check",{head:OKB});
const pb=PN(30,270,540,150,"Question first","x",{head:REDB});
W.s[2]=[pa,segRow(145,[["instructions",150,BLUE],["examples",150,OKB],["question A",200,AMBER]],45),segRow(190,[["instructions",150,BLUE],["examples",150,OKB],["question B",200,AMBER]],45),
pb,segRow(325,[["question A",150,AMBER],["instructions",190,BLUE],["examples",160,OKB]],45),segRow(370,[["question B",150,AMBER],["instructions",190,BLUE],["examples",160,OKB]],45),
T(300,460,"A prefix cache matches from the first token on, up to the first difference.",{wt:600}),T(300,483,"So put the text that never changes at the start of the prompt.")];
const t=PN(40,90,520,130,"Answer cache: exact question","database",{head:OKB});
const tr=mk("g",{});svg.appendChild(tr);R(tr);txt(tr,60,152,"key: how do i reset my password?",{fs:13,wt:700});txt(tr,60,180,"value: Open Settings, then Security, then Reset.",{fs:13});txt(tr,60,204,"stored after the first answer",{fs:12,fill:MUTE});
W.s[3]=[t,tr,pap("How do I reset my password?",170,290),ARW(312,290,348,290),okp("hit: model not called",458,290,"zap"),pap("How can I change my password?",185,360),ARW(340,360,372,360),bad("miss: other words",470,360),T(300,430,"An answer cache skips the model, but only on an exact match.",{wt:600}),T(300,453,"The next step makes matching smarter.")];
const sc=[["How can I change my password?",.93,GOOD],["I forgot my password",.88,"#b45309"],["How do I delete my account?",.62,BAD]];
const pn4=PN(30,80,540,320,"Closeness to the stored question","ruler");
const bars=sc.map(([q,v,c],i)=>{const g=mk("g",{});svg.appendChild(g);const y=150+i*85;txt(g,50,y-8,q,{fs:13,wt:700});RC(g,50,y,300,18,"#e8dfd2");g.f=RC(g,50,y,0,18,c);g.t=txt(g,400,y+14,"0.00",{fs:14,wt:700,a:"end"});g.v=v;g.c=c;txt(g,415,y+14,i==0?"reuse":"call model",{fs:12,wt:700,fill:i==0?GOOD:BAD});return R(g)});
W.bars=bars;
const thr=R(mk("line",{x1:320,y1:120,x2:320,y2:380,stroke:BAD,"stroke-width":2,"stroke-dasharray":"5 4"},svg));
W.s[4]=[pn4,...bars,thr,T(320,418,"threshold 0.90",{fs:12.5,fill:BAD,wt:700}),T(300,460,"Score near 1 means close in meaning (an embedding comparison).",{wt:600}),T(300,483,"Too low a threshold reuses wrong answers; too high gives few hits.")];
const bd=PN(40,90,240,140,"Day 1","calendar",{head:BLUE});const bd2=PN(320,90,240,140,"Day 10","calendar",{head:REDB});
const x1=mk("g",{});svg.appendChild(x1);R(x1);txt(x1,60,155,"Refund window",{fs:13,wt:700});txt(x1,60,180,"14 days",{fs:18,wt:700});txt(x1,60,205,"answer stored",{fs:12,fill:MUTE});
const x2=mk("g",{});svg.appendChild(x2);R(x2);txt(x2,340,155,"Policy is now",{fs:13,wt:700});txt(x2,340,180,"30 days",{fs:18,wt:700});txt(x2,340,205,"cache still says 14",{fs:12,fill:BAD,wt:700});
W.s[5]=[bd,x1,ARW(284,160,316,160),bd2,x2,bad("stale answer served",300,270,"alert-triangle"),amb("expire after a set time",160,335,"timer"),amb("clear when the source changes",420,335,"trash-2"),amb("put a version in the key",160,385,"tag"),T(300,440,"Invalidation means removing or replacing stored data that is no longer true.",{wt:600}),T(300,463,"Provider prefix caches expire on their own after a short time.")];
const hd=[["","Prompt cache","Semantic cache"],["Reuses","prefix work","whole answer"],["Model call","yes","no"],["Answer","fresh","may be stale"],["Main risk","none for truth","wrong match"]];
const tb=PN(30,80,540,240,"Same support bot, two caches","columns-2");const tg=mk("g",{});svg.appendChild(tg);R(tg);
hd.forEach((r,i)=>{const y=134+i*42;if(i>0)RC(tg,40,y-20,520,36,i%2?"#f3ebdd":PAPER,{rx:6});txt(tg,56,y+3,r[0],{fs:13,wt:700,fill:MUTE});txt(tg,230,y+3,r[1],{fs:i?13.5:13,wt:700});txt(tg,410,y+3,r[2],{fs:i?13.5:13,wt:700})});
W.s[6]=[tb,tg,okp("stack both: cache answers first, then the prefix",300,375,"layers",13),T(300,425,"Exact order in a real system is a design choice.",{}),T(300,448,"Use the prefix cache by default; add answer caching for repeats.")];
hid(A)}
const STEPS=[
tl=>{W.s[0].forEach((g,i)=>sh(tl,g,.3+i*.55))},
tl=>run(tl,W.s[0],W.s[1]),
tl=>run(tl,W.s[1],W.s[2],.6,.6),
tl=>run(tl,W.s[2],W.s[3],.6,.5),
tl=>{out(tl,W.s[3],0);W.s[4].forEach((g,i)=>{sh(tl,g,.6+Math.min(i,2)*.3)});W.bars.forEach((b,i)=>{const at=1.6+i*.8;tl.to(b.f,{attr:{width:300*b.v},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.7)});[5,6,7].forEach((k,j)=>0)},
tl=>run(tl,W.s[4],W.s[5],.6,.55),
tl=>run(tl,W.s[5],W.s[6],.6,.6)];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is my support bot slow and costly for repeated work?",h:"The same instructions are read every time",b:`<p>Our support bot sends a long block of instructions with every question. The model must process those same 2,000 tokens again for each request.</p><p>Only the question changes, yet we pay for all of it.</p>`,k:"Repeated text means repeated work.",f:"2,000 tokens is an example size."},
{t:"Prefix cache",tag:"STEP 1",q:"Can the model skip work it already did?",h:"Reuse the processed start of the prompt",b:`<p>A <b>prompt cache</b> keeps the model's work on the start of a prompt, called the <b>prefix</b>. The next request with the same prefix reuses it and processes only the new part.</p><p>The model still runs, so each answer is generated fresh.</p>`,k:"A prompt cache saves work, not the answer.",f:"Providers often need a minimum prompt length and apply a discount to cached tokens. Details differ per provider."},
{t:"Prefix rule",tag:"STEP 2",q:"When does the cache actually hit?",h:"Only an identical start matches",b:`<p>The cache matches from the first token up to the first difference. If the instructions come first and the question last, requests share a long prefix.</p><p>If the question comes first, the very first tokens differ and nothing is reused.</p>`,k:"Put fixed text first, changing text last."},
{t:"Answer cache",tag:"STEP 3",q:"Can we skip the model entirely?",h:"Store the whole answer",b:`<p>An <b>answer cache</b> stores a finished answer under the question text. When the exact same question arrives, we return the stored answer and never call the model.</p><p>But a question in other words, like "change" for "reset", finds nothing.</p>`,k:"Exact matching is fast but misses rewordings."},
{t:"Similarity",tag:"STEP 4",q:"How do we catch the same question in other words?",h:"Match by meaning, with a threshold",b:`<p>A <b>semantic cache</b> turns each question into an embedding, a list of numbers for its meaning, and compares closeness. If the score passes a <b>threshold</b>, a cut-off we choose, we reuse the answer.</p><p>Too low and we return wrong answers. Too high and we rarely hit.</p>`,k:"The threshold trades savings against wrong matches.",f:"Scores and the 0.90 threshold are examples. Tune on your own questions."},
{t:"Invalidation",tag:"STEP 5",q:"What if the stored answer becomes wrong?",h:"Old answers must be removed",b:`<p>On day 1 the bot answers "14 days" for refunds. On day 10 the policy becomes 30 days, but the cache still says 14.</p><p><b>Invalidation</b> fixes this: expire entries after a set time, clear them when the source changes, or put a version in the key.</p>`,k:"A cache is only as correct as its freshness rules."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to our support bot?",h:"Less repeated work, two ways",b:`<p>The prompt cache reuses the repeated instructions and still gives a fresh answer. The semantic cache skips the model when a question was already answered.</p><p>Use the first by default, the second where repeats are common and old answers are safe.</p>`,k:"Prompt cache saves work. Semantic cache saves the whole call.",f:"Real savings depend on your traffic. Measure the hit rate before trusting a number."}];
const LEARN=["Why repeated prompts waste work","What a prompt (prefix) cache is","Why prompt order matters","What an answer cache is","How a similarity threshold works","Why stored answers need invalidation"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It reuses the model's work on a repeated prompt start but still generates a fresh answer",1,"Right. The semantic cache is the one that returns a stored answer."],["It stores every answer and returns it for similar questions",0,"No. That describes a semantic cache."],["It makes the model smaller",0,"No. The model is unchanged; only repeated work is skipped."]];

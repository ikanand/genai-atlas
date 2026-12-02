/* Running example: "how do I cancel my annual plan". Scores and timings are examples. */
const PS=[["Plans and pricing overview",0.84],["Upgrade your plan",0.82],["Billing dates explained",0.79],["Cancel an annual plan: steps",0.77],["Invoice and tax details",0.75]];
const RS=[0.12,0.20,0.15,0.96,0.08]; /* example reranker scores */
function buildWorld(){resetWorld();
W.q=pill(svg,"how do I cancel my annual plan",{fs:14,icon:"search"});S(W.q,{x:300,y:50});
/* 1 */
W.lst=panel(svg,40,90,520,330,"Top 5 by vector search","list-ordered");
W.rows=PS.map((r,i)=>{const y=148+i*52,g=mk("g",{},W.lst);const best=i==3;box(g,54,y,492,42,{flat:1,fill:best?"#cfe5b4":PAPER,stroke:best?GOOD:EDGE});txt(g,66,y+26,"#"+(i+1),{fs:14,wt:700,fill:MUTE});txt(g,108,y+26,r[0],{fs:13.5,wt:best?700:500});txt(g,534,y+26,r[1].toFixed(2),{fs:14,wt:700,a:"end"});return g});
W.cut=mk("g",{},svg);mk("line",{x1:40,y1:248,x2:560,y2:248,stroke:BAD,"stroke-width":2.5,"stroke-dasharray":"6 4"},W.cut);
W.cutT=pill(svg,"only the top 2 fit in the prompt",{fs:12.5,icon:"scissors",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.cutT,{x:400,y:248});
W.n1=txt(svg,300,462,"The passage that answers the question is number 4.",{fs:13.5,fill:MUTE,a:"middle"});W.n1b=txt(svg,300,484,"It would never reach the model.",{fs:13.5,fill:MUTE,a:"middle"});
/* 2 */
function enc(g,x,y,label){const p=pill(g,label,{fs:12.5});S(p,{x,y});return p}
W.bi=mk("g",{},svg);box(W.bi,40,90,520,200);txt(W.bi,58,120,"Bi-encoder (used for vector search)",{fs:15,wt:700});
enc(W.bi,100,175,"query");enc(W.bi,100,240,"passage");
const m1=pill(W.bi,"model",{fs:12.5,fill:DARK,stroke:EDGE,tc:"#fffaf3"});S(m1,{x:230,y:175});const m2=pill(W.bi,"model",{fs:12.5,fill:DARK,stroke:EDGE,tc:"#fffaf3"});S(m2,{x:230,y:240});
arrow(W.bi,150,175,192,175,{sw:1.8});arrow(W.bi,150,240,192,240,{sw:1.8});
const v1=pill(W.bi,"vector",{fs:12.5,fill:BLUE});S(v1,{x:340,y:175});const v2=pill(W.bi,"vector",{fs:12.5,fill:BLUE});S(v2,{x:340,y:240});
arrow(W.bi,268,175,300,175,{sw:1.8});arrow(W.bi,268,240,300,240,{sw:1.8});
arrow(W.bi,380,180,440,205,{sw:1.8});arrow(W.bi,380,235,440,212,{sw:1.8});
const s1=pill(W.bi,"compare",{fs:12.5,fill:GREENBG,stroke:GOOD});S(s1,{x:490,y:208});
W.bit=txt(W.bi,58,278,"Passage vectors are made ahead of time. Fast.",{fs:12.5,fill:MUTE});
W.cr=mk("g",{},svg);box(W.cr,40,320,520,200);txt(W.cr,58,350,"Cross-encoder (used for reranking)",{fs:15,wt:700});
enc(W.cr,100,405,"query");enc(W.cr,100,455,"passage");
const m3=pill(W.cr,"one model reads both",{fs:12.5,fill:DARK,stroke:EDGE,tc:"#fffaf3"});S(m3,{x:320,y:430});
arrow(W.cr,148,408,208,424,{sw:1.8});arrow(W.cr,148,452,208,436,{sw:1.8});
const s3=pill(W.cr,"score",{fs:12.5,fill:GREENBG,stroke:GOOD});S(s3,{x:510,y:430});arrow(W.cr,432,430,478,430,{sw:1.8});
W.crt=txt(W.cr,58,505,"Sees every word of both together, so more accurate. Slow.",{fs:12.5,fill:MUTE});
/* 3 funnel */
const FU=[["whole collection","about 1,000,000 passages",500,"#e8dfd2"],["fast vector search","top 50 candidates",340,BLUE],["reranker","top 5 kept",200,"#cfe5b4"]];
W.fu=FU.map((r,i)=>{const y=110+i*110,g=mk("g",{},svg);mk("rect",{x:300-r[2]/2,y,width:r[2],height:80,rx:12,fill:r[3],stroke:EDGE,"stroke-width":1.8},g);txt(g,300,y+34,r[0],{fs:15,wt:700,a:"middle"});txt(g,300,y+58,r[1],{fs:12.5,fill:MUTE,a:"middle"});if(i<2)arrow(g,300,y+82,300,y+108,{sw:1.8});return g});
W.fl=pill(svg,"then the LLM",{fs:14,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.fl,{x:300,y:470});
W.fn=txt(svg,300,525,"Wide and cheap first, narrow and careful second. Counts are examples.",{fs:12.5,fill:MUTE,a:"middle"});
/* 4 rerank call */
W.rk=panel(svg,40,90,520,330,"Rerank call: query plus 5 passages","arrow-up-down");
txt(W.rk,56,150,"passage",{fs:12,fill:MUTE,wt:600});txt(W.rk,420,150,"vector",{fs:12,fill:MUTE,wt:600,a:"end"});txt(W.rk,520,150,"rerank",{fs:12,fill:MUTE,wt:600,a:"end"});
W.rr=PS.map((r,i)=>{const g=mk("g",{},svg);box(g,54,0,492,40,{flat:1,fill:i==3?"#cfe5b4":PAPER,stroke:i==3?GOOD:EDGE});txt(g,66,25,r[0],{fs:13,wt:i==3?700:500});txt(g,420,25,r[1].toFixed(2),{fs:13.5,fill:MUTE,a:"end"});g.sc=txt(g,520,25,RS[i].toFixed(2),{fs:14,wt:700,a:"end"});return g});
W.rr.forEach((g,i)=>S(g,{y:166+i*48}));
W.rk2=txt(svg,300,458,"Sorted by the new score, number 4 moves to number 1.",{fs:13.5,fill:MUTE,a:"middle",wt:600});
W.rk3=txt(svg,300,482,"Many search services offer this as a rerank API or semantic ranker.",{fs:12.5,fill:MUTE,a:"middle"});
/* 5 latency */
W.lt=panel(svg,40,90,520,300,"Time added to one request (example)","timer");
const LT=[["Vector search, top 50",20,"#1d4ed8"],["Rerank 50 passages",150,"#b45309"],["LLM answer",900,"#3f7a22"]];
W.lr=LT.map((r,i)=>{const y=160+i*70,g=mk("g",{},W.lt);txt(g,58,y,r[0],{fs:13.5,wt:700});mk("rect",{x:58,y:y+10,width:340,height:18,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:58,y:y+10,width:0,height:18,rx:5,fill:r[2]},g);const t=txt(g,540,y+25,"0 ms",{fs:14,wt:700,a:"end"});return{g,f,t,v:r[1]}});
W.l1=txt(svg,300,430,"The reranker reads each candidate with the query,",{fs:13.5,fill:MUTE,a:"middle"});W.l2=txt(svg,300,452,"so its cost grows with the number of candidates.",{fs:13.5,fill:MUTE,a:"middle"});
W.l3=txt(svg,300,482,"Rerank tens, not thousands, and measure it.",{fs:13.5,fill:MUTE,a:"middle",wt:600});
/* 6 solved */
W.fin=panel(svg,40,90,520,190,"Sent to the LLM","brain",{head:"#cfe5b4"});
const FN=[["#1","Cancel an annual plan: steps"],["#2","Billing dates explained"]];
W.fg=FN.map((r,i)=>{const y=150+i*56,g=mk("g",{},W.fin);box(g,54,y,492,44,{flat:1,fill:i==0?"#cfe5b4":PAPER,stroke:i==0?GOOD:EDGE});txt(g,66,y+27,r[0],{fs:14,wt:700,fill:MUTE});txt(g,108,y+27,r[1],{fs:13.5,wt:600});return g});
W.fx=txt(svg,300,330,"The passage that answers the question is now first.",{fs:13.5,fill:MUTE,a:"middle"});
W.fz=pill(svg,"search wide and fast, rerank narrow and careful",{fs:13,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.fz,{x:300,y:400});
W.rr.forEach(g=>S(g.sc,{autoAlpha:0}));
hid(W.q,W.lst,W.cut,W.cutT,W.n1,W.n1b,W.bi,W.cr,...W.fu,W.fl,W.fn,W.rk,...W.rr,W.rk2,W.rk3,W.lt,W.l1,W.l2,W.l3,W.fin,W.fx,W.fz);
}
const STEPS=[
tl=>{inn(tl,W.q,.3,{y0:50});inn(tl,W.lst,1.0);W.rows.forEach((g,i)=>inn(tl,g,1.6+i*.3));tl.to([W.cut,W.cutT],{autoAlpha:1,duration:.4},3.4);inn(tl,W.n1,4.4);inn(tl,W.n1b,4.8)},
tl=>{out(tl,[W.q,W.lst,W.cut,W.cutT,W.n1,W.n1b],0,.4);inn(tl,W.bi,.6);inn(tl,W.cr,3.0)},
tl=>{out(tl,[W.bi,W.cr],0,.4);W.fu.forEach((g,i)=>inn(tl,g,.6+i*1.2));inn(tl,W.fl,4.4,{y0:470});inn(tl,W.fn,5.2)},
tl=>{out(tl,[...W.fu,W.fl,W.fn],0,.4);inn(tl,W.rk,.6);W.rr.forEach((g,i)=>{tl.fromTo(g,{autoAlpha:0},{autoAlpha:1,duration:.4},1.0+i*.15);});
W.rr.forEach((g,i)=>{tl.fromTo(g.sc,{autoAlpha:0},{autoAlpha:1,duration:.3},2.4+i*.1)});
const order=[3,1,2,0,4];const pos={};order.forEach((idx,k)=>pos[idx]=k);/* sort by rerank score: .96,.20,.15,.12,.08 */
W.rr.forEach((g,i)=>tl.to(g,{y:166+pos[i]*48,duration:.9,ease:"power2.inOut"},4.0));inn(tl,W.rk2,5.4);inn(tl,W.rk3,5.9)},
tl=>{out(tl,[W.rk,...W.rr,W.rk2,W.rk3],0,.4);inn(tl,W.lt,.6);W.lr.forEach((l,i)=>{const at=1.2+i*.9;tl.to(l.f,{attr:{width:340*l.v/900},duration:.7,ease:"power2.out"},at);count(tl,l.t,0,l.v,at,.7,v=>Math.round(v)+" ms")});inn(tl,W.l1,4.6);inn(tl,W.l2,5.0);inn(tl,W.l3,5.6)},
tl=>{out(tl,[W.lt,W.l1,W.l2,W.l3],0,.4);inn(tl,W.q,.6,{y0:50});inn(tl,W.fin,1.2);W.fg.forEach((g,i)=>inn(tl,g,1.8+i*.5));inn(tl,W.fx,3.4);inn(tl,W.fz,4.4,{y0:400})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is the best passage not first?",h:"Fast search puts the answer fourth",b:`<p>For <b>"how do I cancel my annual plan"</b>, vector search returns five passages. The one that answers it is number 4.</p><p>Only the top two fit in the prompt, so the model never sees it.</p>`,k:"Fast search finds the right passage but may not rank it first.",f:"Passages and scores are examples."},
{t:"Two encoders",tag:"STEP 1",q:"Why does fast search rank so roughly?",h:"Bi-encoder vs cross-encoder",b:`<p>Vector search uses a <b>bi-encoder</b>: query and passage each become a vector separately, and the vectors are compared. Passage vectors are made ahead of time, so it is fast.</p><p>A <b>cross-encoder</b> reads query and passage together in one model and outputs a score. It sees how the words relate, so it is more accurate, but it needs one model pass per passage.</p>`,k:"Separate vectors are fast. Reading both together is accurate."},
{t:"Top k then rerank",tag:"STEP 2",q:"Can we use the accurate one everywhere?",h:"Narrow with the cheap one, then rerank",b:`<p>Running a cross-encoder over a million passages would take far too long. So fast search first picks about 50 candidates.</p><p>The reranker re-scores only those and keeps the top 5. <b>Reranking</b> means re-ordering a short list with a stronger model.</p>`,k:"Wide and cheap first, narrow and careful second.",f:"The counts are examples, not recommendations."},
{t:"Rerank call",tag:"STEP 3",q:"What does a reranker return?",h:"New scores, new order",b:`<p>You send the query and the candidate passages. The reranker returns a new score for each one.</p><p>Sort by the new score and passage 4 jumps to the top. Search services often sell this as a <b>semantic ranker</b> or rerank API, and open models can do the same job.</p>`,k:"Reranking only reorders; it cannot find what retrieval missed.",f:"Scores are examples."},
{t:"Latency",tag:"STEP 4",q:"What does it cost?",h:"Extra time per request",b:`<p>The reranker reads each candidate together with the query, so time grows with the number of candidates. In this example it adds 150 ms.</p><p>Rerank tens of passages, not thousands, and measure the gain against the delay.</p>`,k:"More candidates means more latency.",f:"The timings are examples. Real numbers depend on the model, hardware and passage length."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What reaches the model now?",h:"The answer comes first",b:`<p>After reranking, the passage with the cancellation steps is number 1.</p><p>It goes into the prompt, so the model can answer how to cancel.</p>`,k:"Search wide and fast, rerank narrow and careful."}];
const LEARN=["Why the best passage can rank low","Bi-encoder vs cross-encoder","Top k then rerank","What a reranker returns","What reranking costs"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["It needs one model pass per passage, which is too slow at that scale",1,"Right. That is why we narrow the list first."],["It cannot read text",0,"No. It reads both texts together, which is why it is accurate."],["It gives worse scores than vectors",0,"No. It is usually more accurate, just slower."]];

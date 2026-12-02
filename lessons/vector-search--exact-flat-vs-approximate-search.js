/* Running example: one query against a collection. The map is 96 vectors drawn as dots in 2D (real vectors have hundreds of dimensions). Scale numbers (1,000,000 vectors, 768 numbers) are examples. */
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const PTS=[];for(let r=0;r<8;r++)for(let c=0;c<12;c++)PTS.push([50+c*45.4+(rnd()-.5)*22,140+r*34+(rnd()-.5)*18]);
const QP=[280,250];
const cellOf=p=>[Math.floor((p[0]-40)/130),Math.floor((p[1]-125)/135)];
const DS=PTS.map((p,i)=>[Math.hypot(p[0]-QP[0],p[1]-QP[1]),i]).sort((a,b)=>a[0]-b[0]);
const TRUE=DS.slice(0,5).map(d=>d[1]);
const qc=cellOf(QP),cx=40+130*qc[0]+65,CELLS=[qc,[qc[0]+(QP[0]>cx?1:-1),qc[1]]];
const inC=i=>{const c=cellOf(PTS[i]);return CELLS.some(k=>k[0]==c[0]&&k[1]==c[1])};
const CHK=PTS.map((p,i)=>i).filter(inC);
const FOUND=DS.filter(d=>inC(d[1])).slice(0,5).map(d=>d[1]);
const HIT=FOUND.filter(i=>TRUE.includes(i)).length,MISS=TRUE.filter(i=>!FOUND.includes(i));
const NV=1e6,DIM=768,MULT=NV*DIM;
let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...keep)=>{const k=keep.flat();out(tl,ALL.filter(e=>!k.includes(e)),0,.4)};
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const G=()=>reg(mk("g",{},svg));
const GREY="#cdbfae",BL="#6aa5d6";
function buildWorld(){resetWorld();ALL=[];
W.dg=G();W.dots=PTS.map(p=>mk("circle",{cx:p[0],cy:p[1],r:5,fill:GREY,stroke:EDGE,"stroke-width":1.2},W.dg));
W.q=G();mk("circle",{cx:QP[0],cy:QP[1],r:9,fill:"#e0b052",stroke:EDGE,"stroke-width":2.2},W.q);W.ql=T(QP[0]+16,QP[1]-14,"query",{fs:13,wt:700});
W.cellLines=G();[1,2,3].forEach(i=>mk("line",{x1:40+130*i,y1:125,x2:40+130*i,y2:395,stroke:BLUE,"stroke-width":2,"stroke-dasharray":"5 4"},W.cellLines));mk("line",{x1:40,y1:260,x2:560,y2:260,stroke:BLUE,"stroke-width":2,"stroke-dasharray":"5 4"},W.cellLines);
W.rings=TRUE.map(i=>reg(mk("circle",{cx:PTS[i][0],cy:PTS[i][1],r:11,fill:"none",stroke:GOOD,"stroke-width":3},svg)));
W.fring=FOUND.map(i=>reg(mk("circle",{cx:PTS[i][0],cy:PTS[i][1],r:11,fill:"none",stroke:GOOD,"stroke-width":3},svg)));
W.mring=MISS.map(i=>reg(mk("circle",{cx:PTS[i][0],cy:PTS[i][1],r:11,fill:"none",stroke:BAD,"stroke-width":3,"stroke-dasharray":"4 3"},svg)));
/* step 0 */
W.q0=P("1,000,000 vectors, 768 numbers each",300,60,{fs:15,icon:"database",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.n0=T(300,430,"Each dot stands for one vector. We show 96 of them.",{fs:13,fill:MUTE,a:"middle"});
W.n0b=T(300,452,"To find the nearest to the query, how many do we look at?",{fs:13,fill:MUTE,a:"middle"});
/* step 1 */
W.cnt=P("compared 0 of 96",300,60,{fs:15,icon:"scan-search",fill:BLUE,stroke:EDGE,w:200});W.cntT=W.cnt.querySelector("text");
W.n1=T(300,430,"Brute force: compare the query with every vector, sort, keep the top 5.",{fs:13,fill:MUTE,a:"middle"});
W.n1b=T(300,452,"Exact, but the work grows with the collection size.",{fs:13,fill:MUTE,a:"middle"});
W.work=G();box(W.work,40,480,520,86,{fill:"#fff3d1"});txt(W.work,56,508,"At the example scale, one query costs",{fs:13,fill:MUTE,wt:600});W.workT=txt(W.work,56,544,"0",{fs:24,wt:700});txt(W.work,300,544,"multiplications",{fs:14,fill:MUTE});
/* step 2 */
W.cnt2=P("compared 24 of 96",300,60,{fs:15,icon:"zap",fill:BLUE,stroke:EDGE,w:200});
W.n2=T(300,430,"An index sends the query to the part of the space where it lives,",{fs:13,fill:MUTE,a:"middle"});
W.n2b=T(300,452,"so it only compares with the vectors in that area (how: next lessons).",{fs:13,fill:MUTE,a:"middle"});
W.n2c=T(300,474,"A quarter of the work. The answer is an approximation.",{fs:13,fill:MUTE,a:"middle"});
/* step 3 recall */
W.lst=G();[["Exact: true top 5",TRUE,0],["Index: found top 5",FOUND,1]].forEach(([t,L,k])=>{const x=40+k*270;panel(W.lst,x,110,250,250,t,k?"zap":"scan-search",{head:k?BLUE:GREENBG});L.forEach((id,j)=>{const ok=TRUE.includes(id);const y=170+j*34;mk("rect",{x:x+12,y:y-16,width:226,height:28,rx:6,fill:ok?"#e6f1dc":"#fde9d6"},W.lst);txt(W.lst,x+24,y+3,"vector "+id,{fs:14,wt:700});txt(W.lst,x+226,y+3,ok?"in both":"not exact",{fs:12,a:"end",fill:ok?GOOD:BAD,wt:600})});});
W.lst2=G();txt(W.lst2,300,384,"The exact list also has vector "+MISS[0]+", which the index never looked at.",{fs:13,fill:BAD,a:"middle",wt:600});
W.rec=P("recall = "+HIT+" of 5 = "+Math.round(HIT/5*100)+"%",300,440,{fs:18,icon:"target",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.n3=T(300,490,"Recall: the share of the true nearest neighbours that the search found.",{fs:13,fill:MUTE,a:"middle"});
W.n3b=T(300,512,"This is why it is called approximate nearest neighbour (ANN) search.",{fs:13,fill:MUTE,a:"middle"});
/* step 4 dial */
W.dial=G();panel(W.dial,40,110,520,290,"Search effort setting (example numbers)","sliders-horizontal");
txt(W.dial,60,170,"effort",{fs:12,fill:MUTE,wt:600});txt(W.dial,170,170,"vectors compared",{fs:12,fill:MUTE,wt:600});txt(W.dial,400,170,"recall",{fs:12,fill:MUTE,wt:600});
const DR=[["low","0.1%",.80,"#e0b052"],["medium","1%",.95,"#6aa5d6"],["high","10%",.99,"#7fae6a"]];
W.dr=DR.map((r,i)=>{const g=mk("g",{},W.dial);const y=210+i*60;txt(g,60,y+5,r[0],{fs:15,wt:700});txt(g,170,y+5,r[1],{fs:15,wt:700});mk("rect",{x:300,y:y-12,width:170,height:22,rx:6,fill:"#e8dfd2"},g);const f=mk("rect",{x:300,y:y-12,width:0,height:22,rx:6,fill:r[3]},g);const t=txt(g,550,y+5,"0",{fs:15,wt:700,a:"end"});return{g,f,t,v:r[2]}});
W.n4=T(300,440,"More effort finds more of the true neighbours but costs more time.",{fs:13,fill:MUTE,a:"middle"});
W.n4b=T(300,462,"You choose the setting by measuring recall on your own data.",{fs:13,fill:MUTE,a:"middle"});
/* step 5 when exact */
W.when=G();[["Exact is fine","Up to roughly tens of thousands of vectors","(example, measure yours), or when you must be certain.","#e6f1dc","circle-check"],["Approximate","Millions of vectors, or tight latency:","a small recall loss buys a large speedup.","#dbe7ff","zap"],["Filters","If a filter keeps only a few hundred records,","comparing all of them exactly can be enough.","#fff3d1","filter"]].forEach((o,i)=>{const y=110+i*120;box(W.when,40,y,520,100,{fill:o[3]});const ic=iconEl(o[4],20);ic.setAttribute("x",58);ic.setAttribute("y",y+16);W.when.appendChild(ic);txt(W.when,92,y+34,o[0],{fs:16,wt:700});txt(W.when,60,y+62,o[1],{fs:13});txt(W.when,60,y+82,o[2],{fs:13,fill:MUTE})});
W.n5=T(300,500,"Many databases offer both: a flat index for exact, and an ANN index.",{fs:13,fill:MUTE,a:"middle"});
/* step 6 solved */
W.sv=G();panel(W.sv,40,110,520,250,"The same query at 1,000,000 vectors (example)","gauge");
txt(W.sv,60,176,"Exact (flat)",{fs:14,wt:700});txt(W.sv,60,236,"With an index",{fs:14,wt:700});
mk("rect",{x:60,y:188,width:480,height:22,rx:6,fill:"#e0b052"},W.sv);txt(W.sv,550,226,"",{});
W.svE=txt(W.sv,60,224,"",{fs:12});
W.svBar=mk("rect",{x:60,y:248,width:0,height:22,rx:6,fill:"#7fae6a"},W.sv);
txt(W.sv,60,206,"",{});W.eT=txt(W.sv,548,176,"1,000,000 compared, recall 100%",{fs:13,a:"end",fill:MUTE});W.iT=txt(W.sv,548,236,"about 10,000 compared, recall about 95%",{fs:13,a:"end",fill:MUTE});
W.svNote=txt(W.sv,60,310,"Index numbers are illustrative: real values depend on the index and settings.",{fs:12.5,fill:MUTE});
W.svNote2=txt(W.sv,60,334,"The bar is drawn to scale: 1% of the work.",{fs:12.5,fill:MUTE});
W.n6=T(300,410,"Same question, same dataset: nearly the same answer for a hundredth of the work.",{fs:13,fill:MUTE,a:"middle"});
hid(ALL);
}
const paint=(idx,col)=>idx.forEach(i=>W.dots[i].setAttribute("fill",col));
const reset=(tl,at)=>tl.call(()=>paint(PTS.map((p,i)=>i),GREY),null,at);
const dotsOn=(tl,idx,col,at,dur)=>{const o={v:0};tl.to(o,{v:idx.length,duration:dur,ease:"none",onUpdate:()=>paint(idx.slice(0,Math.round(o.v)),col)},at)};
const STEPS=[
tl=>{only(tl,[W.dg,W.q,W.ql,W.q0,W.n0,W.n0b]);reset(tl,0);tl.fromTo(W.dg,{autoAlpha:0},{autoAlpha:1,duration:.5},.3);inn(tl,W.q0,.4,{x:300,y0:60});tl.to(W.q,{autoAlpha:1,duration:.4},1.4);tl.to(W.ql,{autoAlpha:1,duration:.4},1.4);inn(tl,W.n0,2.6);inn(tl,W.n0b,3.4)},
tl=>{only(tl,[W.dg,W.q,W.ql,W.cnt,W.rings,W.n1,W.n1b,W.work]);tl.set(W.dg,{autoAlpha:1},0);tl.set(W.q,{autoAlpha:1},0);tl.set(W.ql,{autoAlpha:1},0);reset(tl,0);inn(tl,W.cnt,.3,{x:300,y0:60});
dotsOn(tl,PTS.map((p,i)=>i).sort((a,b)=>PTS[a][0]-PTS[b][0]||PTS[a][1]-PTS[b][1]),BL,.8,2.9);count(tl,W.cntT,0,96,.8,2.9,v=>"compared "+Math.round(v)+" of 96");
W.rings.forEach((r,i)=>tl.to(r,{autoAlpha:1,duration:.3},4.0+i*.15));inn(tl,W.n1,4.2);inn(tl,W.n1b,4.8);tl.to(W.work,{autoAlpha:1,duration:.4},5.2);count(tl,W.workT,0,MULT,5.4,1.2,v=>Math.round(v).toLocaleString("en-US"))},
tl=>{only(tl,[W.dg,W.q,W.ql,W.cnt2,W.cellLines,W.fring,W.mring,W.n2,W.n2b,W.n2c]);tl.set(W.dg,{autoAlpha:1},0);tl.set(W.q,{autoAlpha:1},0);tl.set(W.ql,{autoAlpha:1},0);reset(tl,.1);inn(tl,W.cnt2,.3,{x:300,y0:60});tl.to(W.cellLines,{autoAlpha:1,duration:.5},.8);
dotsOn(tl,CHK,BL,1.6,1.2);W.fring.forEach((r,i)=>tl.to(r,{autoAlpha:1,duration:.3},3.6+i*.15));inn(tl,W.n2,3.4);inn(tl,W.n2b,4.0);inn(tl,W.n2c,4.6);tl.to(W.mring,{autoAlpha:1,duration:.4},5.2)},
tl=>{only(tl,[W.lst,W.lst2,W.rec,W.n3,W.n3b]);tl.to(W.lst,{autoAlpha:1,duration:.5},.5);inn(tl,W.lst2,2.0);inn(tl,W.rec,3.0,{x:300,y0:440});inn(tl,W.n3,4.2);inn(tl,W.n3b,4.8)},
tl=>{only(tl,[W.dial,W.n4,W.n4b]);tl.to(W.dial,{autoAlpha:1,duration:.5},.5);W.dr.forEach((r,i)=>{const at=1.2+i*.9;tl.to(r.f,{attr:{width:170*r.v},duration:.7,ease:"power2.out"},at);count(tl,r.t,0,r.v*100,at,.7,v=>Math.round(v)+"%")});inn(tl,W.n4,4.2);inn(tl,W.n4b,4.8)},
tl=>{only(tl,[W.when,W.n5]);tl.to(W.when,{autoAlpha:1,duration:.5},.5);inn(tl,W.n5,3.0)},
tl=>{only(tl,[W.sv,W.n6]);tl.to(W.sv,{autoAlpha:1,duration:.5},.5);tl.fromTo(W.svBar,{attr:{width:0}},{attr:{width:4.8},duration:.8},1.6);inn(tl,W.n6,3.0)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we find the nearest vector in a huge collection?",h:"One query, a million vectors",b:`<p>A collection holds 1,000,000 vectors of 768 numbers each. A user query arrives and we want its 5 nearest vectors.</p><p>The picture shows 96 vectors as dots. How many must we look at?</p>`,k:"Nearest-vector search must stay fast as the collection grows.",f:"Dots are a 2D picture. Real vectors have hundreds of dimensions."},
{t:"Exact",tag:"STEP 1",q:"What is the obvious way?",h:"Compare against every vector",b:`<p><b>Brute force</b>, also called <b>flat</b> search, compares the query with all 96 dots and keeps the 5 closest. The answer is always exact.</p><p>At 1,000,000 vectors of 768 numbers, one query needs about <b>${MULT.toLocaleString("en-US")}</b> multiplications.</p>`,k:"Flat search is exact, but its cost grows with every vector added.",f:"The scale numbers are examples: 1,000,000 x 768."},
{t:"Index",tag:"STEP 2",q:"Can we skip most of them?",h:"An index looks only near the query",b:`<p>An <b>index</b> splits the space into areas. For our query it compares only the ${CHK.length} dots in the nearby areas, not all 96.</p><p>It does a quarter of the work. The price: it may overlook a good vector.</p>`,k:"Approximate search trades a little accuracy for a lot of speed.",f:"The grid is a simple stand-in. Real indexes (HNSW, IVF) are the next lessons."},
{t:"Recall",tag:"STEP 3",q:"How do we measure what it missed?",h:"Recall counts the true neighbours found",b:`<p>Compare the index's top 5 with the exact top 5. It found <b>${HIT} of 5</b>, so <b>recall</b> is ${Math.round(HIT/5*100)}%.</p><p>Vector ${MISS[0]} was a true neighbour but sat in an area we skipped.</p>`,k:"Recall = true neighbours found divided by true neighbours wanted.",f:"Computed from the dots shown, with true distances in the picture."},
{t:"Speed dial",tag:"STEP 4",q:"Can we get more recall?",h:"Spend more effort, get more recall",b:`<p>Every index has a setting for how much to search. Looking at more of the collection raises recall but costs time.</p><p>You pick the point that is good enough for your users by testing on your own data.</p>`,k:"Recall and speed are a dial, not a fixed fact.",f:"The three rows are example numbers to show the shape, not a measurement."},
{t:"When exact",tag:"STEP 5",q:"Do we always need an index?",h:"Small or filtered data can stay exact",b:`<p>On a small collection, flat search is fast and exact, and nothing can be missed.</p><p>If a filter leaves only a few hundred records, comparing all of them can also be enough.</p>`,k:"Use exact search when it is fast enough; use an index when it is not.",f:"No universal size limit exists. Measure latency on your hardware."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did we gain?",h:"Almost the same answer for far less work",b:`<p>At the example scale, flat search compares 1,000,000 vectors. An index compares about 10,000, one hundredth, at roughly 95% recall.</p><p>The next lessons show how indexes decide where to look.</p>`,k:"Approximate search: nearly exact answers at a fraction of the cost.",f:"Index numbers are illustrative, not from a benchmark. Real values depend on index, data and settings."}];
const LEARN=["Why scanning everything is slow","What flat (exact) search is","What an index skips","What recall means","Recall versus speed","When exact is enough"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Share of the true nearest neighbours that the search returned",1,"Right. Found true neighbours divided by wanted ones."],["Share of the collection that was searched",0,"No. That is the effort; recall is about answer quality."],["How many milliseconds a query takes",0,"No. That is latency; recall measures accuracy."]];

/* Running example: one query among 60 vectors drawn as dots in 2D (real vectors have hundreds of dimensions). Hops and counts are computed from the dots shown. Scale numbers are examples. */
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const PT=[];for(let r=0;r<6;r++)for(let c=0;c<10;c++)PT.push([60+c*53+(rnd()-.5)*26,135+r*52+(rnd()-.5)*24]);
const QP=[500,180];
const D=(a,b)=>Math.hypot(PT[a][0]-PT[b][0],PT[a][1]-PT[b][1]);
const dq=i=>Math.hypot(PT[i][0]-QP[0],PT[i][1]-QP[1]);
const FPS=[0];while(FPS.length<14){let best=-1,bd=-1;PT.forEach((p,i)=>{if(FPS.includes(i))return;const m=Math.min(...FPS.map(j=>D(i,j)));if(m>bd){bd=m;best=i}});FPS.push(best)}
const L2=FPS.slice(0,4),L1=FPS,L0=PT.map((p,i)=>i);
function graph(nodes,k){const E=new Set();nodes.forEach(a=>{nodes.filter(b=>b!=a).sort((x,y)=>D(a,x)-D(a,y)).slice(0,k).forEach(b=>E.add(a<b?a+"-"+b:b+"-"+a))});return [...E].map(s=>s.split("-").map(Number))}
const adjOf=E=>{const a={};E.forEach(([x,y])=>{(a[x]=a[x]||[]).push(y);(a[y]=a[y]||[]).push(x)});return a};
const E2=graph(L2,2),E1=graph(L1,3),E0=graph(L0,3),A2=adjOf(E2),A1=adjOf(E1),A0=adjOf(E0);
function walk(adj,start,seen){let cur=start,path=[start],fresh=[[]];const add=n=>{if(!seen.has(n)){seen.add(n);fresh[fresh.length-1].push(n)}};add(start);adj[start].forEach(add);
while(true){let b=cur;adj[cur].forEach(n=>{if(dq(n)<dq(b))b=n});if(b==cur)break;cur=b;path.push(cur);fresh.push([]);add(cur);adj[cur].forEach(add)}return{path,fresh}}
const TRUE1=L0.slice().sort((a,b)=>dq(a)-dq(b))[0];
const SF=new Set(),WF=walk(A0,0,SF);
const SL=new Set(),W2=walk(A2,L2[0],SL),W1=walk(A1,W2.path.at(-1),SL),W0=walk(A0,W1.path.at(-1),SL);
const FLAT_SEEN=SF.size,LAY_SEEN=SL.size,FLAT_HOPS=WF.path.length-1,H2=W2.path.length-1,H1=W1.path.length-1,H0=W0.path.length-1;
const FOUND=W0.path.at(-1);
const VB=1e6*768*4,LB=1e6*32*4;
let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...k)=>{const kk=k.flat();out(tl,ALL.filter(e=>!kk.includes(e)),0,.4)};
const stay=(tl,...k)=>tl.set(k.flat(),{autoAlpha:1},0);
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const G=()=>reg(mk("g",{},svg));
const GREY="#cdbfae",BL="#6aa5d6",PC=[GOOD,"#2f6fb5","#b4561c"];
const lines=(g,E,col,sw,op)=>E.map(([a,b])=>mk("line",{x1:PT[a][0],y1:PT[a][1],x2:PT[b][0],y2:PT[b][1],stroke:col,"stroke-width":sw,"stroke-opacity":op||1},g));
const segs=(g,path,col,sw)=>path.slice(1).map((n,i)=>mk("line",{x1:PT[path[i]][0],y1:PT[path[i]][1],x2:PT[n][0],y2:PT[n][1],stroke:col,"stroke-width":sw,"stroke-linecap":"round"},g));
function buildWorld(){resetWorld();ALL=[];
W.e0=G();lines(W.e0,E0,"#b9ab98",1.3);
W.e1=G();lines(W.e1,E1,"#2f6fb5",2.2);W.e2=G();lines(W.e2,E2,DARK,3.4);
W.dg=G();W.dots=PT.map(p=>mk("circle",{cx:p[0],cy:p[1],r:5.5,fill:GREY,stroke:EDGE,"stroke-width":1.2},W.dg));
W.n1=G();L1.forEach(i=>mk("circle",{cx:PT[i][0],cy:PT[i][1],r:9,fill:"none",stroke:"#2f6fb5","stroke-width":2.6},W.n1));
W.n2=G();L2.forEach(i=>mk("circle",{cx:PT[i][0],cy:PT[i][1],r:13,fill:"none",stroke:DARK,"stroke-width":3.4},W.n2));
W.q=G();mk("circle",{cx:QP[0],cy:QP[1],r:9,fill:"#e0b052",stroke:EDGE,"stroke-width":2.2},W.q);W.ql=T(QP[0]-16,QP[1]+26,"query",{fs:13,wt:700,a:"end"});W.ql.setAttribute("stroke",PAPER);W.ql.setAttribute("stroke-width",4);W.ql.setAttribute("paint-order","stroke");
W.en=G();W.enT=txt(W.en,PT[0][0]+14,PT[0][1]-14,"entry",{fs:13,wt:700});
W.pf=G();W.pfs=segs(W.pf,WF.path,"#b4561c",4);
W.p2=G();W.p2s=segs(W.p2,W2.path,PC[0],5);W.p1=G();W.p1s=segs(W.p1,W1.path,PC[1],5);W.p0=G();W.p0s=segs(W.p0,W0.path,PC[2],5);
W.tr=G();mk("circle",{cx:PT[TRUE1][0],cy:PT[TRUE1][1],r:12,fill:"none",stroke:GOOD,"stroke-width":3.2},W.tr);
/* step 0 */
W.t0=P("1,000,000 vectors (we draw 60)",300,60,{fs:15,icon:"database",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.n0=T(300,452,"Flat search compares the query with every dot: 60 of 60.",{fs:13,fill:MUTE,a:"middle"});
W.n0b=T(300,474,"Can we reach the nearest dot without looking at them all?",{fs:13,fill:MUTE,a:"middle"});
/* step 1 */
W.t1=P("each vector linked to its 3 nearest",300,60,{fs:15,icon:"network",fill:BLUE,stroke:EDGE});
W.n1t=T(300,452,"The links form a graph: dots are nodes, links are edges.",{fs:13,fill:MUTE,a:"middle"});
W.n1b=T(300,474,"The neighbours of a close dot are likely close to the query too.",{fs:13,fill:MUTE,a:"middle"});
/* counters */
W.c2=P("hops 0, dots measured 0 of 60",300,60,{fs:15,icon:"footprints",fill:"#fde9d6",stroke:"#b4561c",w:300});W.c2T=W.c2.querySelector("text");
W.n2t=T(300,452,"At each stop: measure the neighbours, move to the one closest",{fs:13,fill:MUTE,a:"middle"});
W.n2b=T(300,474,"to the query, and stop when no neighbour is closer.",{fs:13,fill:MUTE,a:"middle"});
/* step 3 */
W.t3=P("layers: top ones hold fewer vectors",300,60,{fs:15,icon:"layers",fill:BLUE,stroke:EDGE});
W.lg=G();[[DARK,"layer 2: "+L2.length+" vectors, long jumps",3.4],["#2f6fb5","layer 1: "+L1.length+" vectors",2.2],["#b9ab98","layer 0: all 60 vectors, short steps",1.3]].forEach((r,i)=>{mk("line",{x1:60,y1:446+i*26,x2:100,y2:446+i*26,stroke:r[0],"stroke-width":r[2]*1.4},W.lg);txt(W.lg,114,451+i*26,r[1],{fs:13.5,wt:600})});
W.n3=T(300,540,"A vector is on a higher layer by chance, so the top layers are a sample.",{fs:13,fill:MUTE,a:"middle"});
/* step 4 */
W.c4=P("hops 0, dots measured 0 of 60",300,60,{fs:15,icon:"footprints",fill:"#cfe5b4",stroke:GOOD,w:300});W.c4T=W.c4.querySelector("text");
W.lg4=G();[[PC[0],"layer 2: "+H2+" hop"],[PC[1],"layer 1: "+H1+" hop"],[PC[2],"layer 0: "+H0+" hop"]].forEach((r,i)=>{mk("line",{x1:60+i*180,y1:455,x2:92+i*180,y2:455,stroke:r[0],"stroke-width":5,"stroke-linecap":"round"},W.lg4);txt(W.lg4,100+i*180,460,r[1],{fs:13.5,wt:600})});
W.n4=T(300,500,"The best dot of each layer is where the search starts in the layer below.",{fs:13,fill:MUTE,a:"middle"});
W.n4b=T(300,522,"Few long jumps first, then short careful steps.",{fs:13,fill:MUTE,a:"middle"});
/* step 5 params */
W.par=G();panel(W.par,40,100,520,150,"M: links per vector","git-fork");txt(W.par,60,160,"Here every dot has about 3 links; real indexes often use 16.",{fs:13});txt(W.par,60,184,"More links: higher recall, more memory, slower to build.",{fs:13,fill:MUTE});
panel(W.par,40,270,520,100,"Search width: ef","sliders-horizontal",{head:GREENBG});txt(W.par,60,330,"ef = how many candidates the search keeps in play.",{fs:13});txt(W.par,60,352,"ef at build time and ef at query time are separate settings.",{fs:13,fill:MUTE});
W.efg=G();box(W.efg,40,390,520,110,{fill:"#fff3d1"});txt(W.efg,56,414,"Query-time ef against recall (example numbers)",{fs:12,fill:MUTE,wt:600});
const EF=[["ef 10",.80,"#e0b052"],["ef 50",.95,BL],["ef 200",.99,"#7fae6a"]];
W.ef=EF.map((r,i)=>{const y=438+i*22;txt(W.efg,56,y+4,r[0],{fs:13,wt:700});mk("rect",{x:150,y:y-8,width:300,height:14,rx:5,fill:"#e8dfd2"},W.efg);const f=mk("rect",{x:150,y:y-8,width:0,height:14,rx:5,fill:r[2]},W.efg);const t=txt(W.efg,544,y+4,"0",{fs:13,wt:700,a:"end"});return{f,t,v:r[1]}});
/* step 6 memory */
W.mem=G();panel(W.mem,40,100,520,270,"Memory for 1,000,000 vectors (example)","memory-stick");
txt(W.mem,60,168,"The vectors: 768 numbers of 4 bytes each",{fs:13,wt:600});txt(W.mem,60,252,"The links: 32 per vector at layer 0, 4 bytes each",{fs:13,wt:600});
mk("rect",{x:60,y:182,width:480,height:26,rx:6,fill:"#e8dfd2"},W.mem);W.vb=mk("rect",{x:60,y:182,width:0,height:26,rx:6,fill:"#e0b052"},W.mem);W.vt=txt(W.mem,540,230,"0",{fs:14,wt:700,a:"end"});
mk("rect",{x:60,y:266,width:480,height:26,rx:6,fill:"#e8dfd2"},W.mem);W.lb=mk("rect",{x:60,y:266,width:0,height:26,rx:6,fill:BL},W.mem);W.lt=txt(W.mem,540,314,"0",{fs:14,wt:700,a:"end"});
txt(W.mem,60,348,"M = 16: up to 2 x 16 links at layer 0. Upper layers add a little.",{fs:12,fill:MUTE});
W.n6=T(300,410,"The whole graph is searched in memory to be fast.",{fs:13,fill:MUTE,a:"middle"});
W.n6b=T(300,432,"Compressing vectors or using disk is the next lessons.",{fs:13,fill:MUTE,a:"middle"});
/* step 7 */
W.t7=P("found vector "+FOUND+", the true nearest",300,60,{fs:15,icon:"target",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.cmp=G();box(W.cmp,40,440,520,100,{fill:"#fff3d1"});txt(W.cmp,56,468,"Same query, same 60 dots (hops from the pictures)",{fs:12,fill:MUTE,wt:600});
txt(W.cmp,56,494,"Flat: 60 of 60 measured",{fs:14,wt:700});txt(W.cmp,56,518,"HNSW: "+LAY_SEEN+" of 60 measured, "+(H2+H1+H0)+" hops over 3 layers",{fs:14,wt:700,fill:GOOD});
W.n7=T(300,566,"Search cost grows slowly with size, so a million vectors stays fast.",{fs:13,fill:MUTE,a:"middle"});
hid(ALL);
}
const paint=(i,c)=>W.dots[i].setAttribute("fill",c);
const resetDots=tl=>tl.call(()=>PT.forEach((p,i)=>paint(i,GREY)),null,0);
function hopAnim(tl,w,segsArr,t0,dt,counter,ctxt,base){let n=base;w.fresh.forEach((fr,k)=>{const at=t0+k*dt;if(k>0)tl.fromTo(segsArr[k-1],{autoAlpha:0},{autoAlpha:1,duration:.3},at-.2);tl.call(()=>{fr.forEach(i=>paint(i,BL))},null,at);n+=fr.length})}
const setC=(tl,el,txtf,at)=>tl.call(()=>{el.textContent=txtf},null,at);
const STEPS=[
tl=>{only(tl,[W.dg,W.q,W.ql,W.t0,W.n0,W.n0b]);resetDots(tl);inn(tl,W.t0,.3,{x:300,y0:60});tl.fromTo(W.dg,{autoAlpha:0},{autoAlpha:1,duration:.6},.4);tl.to([W.q,W.ql],{autoAlpha:1,duration:.4},1.4);inn(tl,W.n0,2.4);inn(tl,W.n0b,3.2)},
tl=>{only(tl,[W.dg,W.q,W.ql,W.e0,W.t1,W.n1t,W.n1b]);stay(tl,W.dg,W.q,W.ql);resetDots(tl);inn(tl,W.t1,.3,{x:300,y0:60});tl.fromTo(W.e0,{autoAlpha:0},{autoAlpha:1,duration:1.6},.8);inn(tl,W.n1t,2.6);inn(tl,W.n1b,3.4)},
tl=>{only(tl,[W.dg,W.q,W.ql,W.e0,W.en,W.pf,W.c2,W.n2t,W.n2b]);stay(tl,W.dg,W.q,W.ql,W.e0);resetDots(tl);setC(tl,W.c2T,"hops 0, dots measured 0 of 60",0);inn(tl,W.c2,.3,{x:300,y0:60});tl.to(W.en,{autoAlpha:1,duration:.4},.6);
let n=0;WF.fresh.forEach((fr,k)=>{const at=1.0+k*.5;if(k>0)tl.fromTo(W.pfs[k-1],{autoAlpha:0},{autoAlpha:1,duration:.3},at-.25);n+=fr.length;tl.call(()=>{fr.forEach(i=>paint(i,BL))},null,at);setC(tl,W.c2T,"hops "+k+", dots measured "+n+" of 60",at)});
tl.set(W.pf,{autoAlpha:1},0);inn(tl,W.n2t,5.4);inn(tl,W.n2b,6.0)},
tl=>{only(tl,[W.dg,W.q,W.ql,W.e0,W.e1,W.e2,W.n1,W.n2,W.t3,W.lg,W.n3]);stay(tl,W.dg,W.q,W.ql);resetDots(tl);tl.to(W.e0,{autoAlpha:.3,duration:.4},0);inn(tl,W.t3,.3,{x:300,y0:60});
tl.fromTo([W.n2,W.e2],{autoAlpha:0},{autoAlpha:1,duration:.6},1.0);tl.fromTo([W.n1,W.e1],{autoAlpha:0},{autoAlpha:1,duration:.7},2.4);tl.to(W.e0,{autoAlpha:.5,duration:.5},3.8);inn(tl,W.lg,4.4);inn(tl,W.n3,5.4)},
tl=>{only(tl,[W.dg,W.q,W.ql,W.e0,W.e1,W.e2,W.n1,W.n2,W.p2,W.p1,W.p0,W.c4,W.lg4,W.n4,W.n4b,W.en]);stay(tl,W.dg,W.q,W.ql,W.n1,W.n2,W.e1,W.e2,W.p2,W.p1,W.p0);tl.set(W.e0,{autoAlpha:.5},0);resetDots(tl);setC(tl,W.c4T,"hops 0, dots measured 0 of 60",0);inn(tl,W.c4,.3,{x:300,y0:60});tl.to(W.en,{autoAlpha:1,duration:.4},.5);
let n=0,t=1.0;[[W2,W.p2s],[W1,W.p1s],[W0,W.p0s]].forEach(([w,sg],li)=>{let hops=0;w.fresh.forEach((fr,k)=>{const at=t+k*.6;if(k>0)tl.fromTo(sg[k-1],{autoAlpha:0},{autoAlpha:1,duration:.3},at-.25);n+=fr.length;tl.call(()=>{fr.forEach(i=>paint(i,BL))},null,at);const hh=(li==0?0:li==1?H2:H2+H1)+k;setC(tl,W.c4T,"hops "+hh+", dots measured "+n+" of 60",at)});t+=Math.max(1,w.fresh.length)*.6+.5});
inn(tl,W.lg4,t,{});inn(tl,W.n4,t+.6);inn(tl,W.n4b,t+1.2)},
tl=>{only(tl,[W.par,W.efg]);tl.to(W.par,{autoAlpha:1,duration:.5},.4);tl.to(W.efg,{autoAlpha:1,duration:.5},2.4);W.ef.forEach((r,i)=>{const at=3.0+i*.8;tl.to(r.f,{attr:{width:300*r.v},duration:.7,ease:"power2.out"},at);count(tl,r.t,0,r.v*100,at,.7,v=>Math.round(v)+"%")})},
tl=>{only(tl,[W.mem,W.n6,W.n6b]);tl.to(W.mem,{autoAlpha:1,duration:.5},.4);tl.fromTo(W.vb,{attr:{width:0}},{attr:{width:480},duration:.9},1.2);count(tl,W.vt,0,VB/1e9,1.2,.9,v=>v.toFixed(2)+" GB");tl.fromTo(W.lb,{attr:{width:0}},{attr:{width:480*LB/VB},duration:.9},2.6);count(tl,W.lt,0,LB/1e9,2.6,.9,v=>v.toFixed(2)+" GB");inn(tl,W.n6,4.2);inn(tl,W.n6b,4.8)},
tl=>{only(tl,[W.dg,W.q,W.ql,W.tr,W.p2,W.p1,W.p0,W.n1,W.n2,W.t7,W.cmp,W.n7]);stay(tl,W.dg,W.q,W.ql,W.p2,W.p1,W.p0,W.n1,W.n2);tl.call(()=>{PT.forEach((p,i)=>paint(i,SL.has(i)?BL:GREY))},null,0);inn(tl,W.t7,.4,{x:300,y0:60});tl.to(W.tr,{autoAlpha:1,duration:.4},1.0);tl.to(W.cmp,{autoAlpha:1,duration:.5},2.0);inn(tl,W.n7,3.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we find the nearest vector without checking every one?",h:"One query, many vectors",b:`<p>We have a collection of 1,000,000 vectors and a query. The picture shows 60 vectors as dots.</p><p>Flat search measures the distance to all of them. Can we get to the nearest dot while looking at only a few?</p>`,k:"We need a path from anywhere in the collection to the neighbourhood of the query.",f:"Dots are a 2D picture. Real vectors have hundreds of dimensions."},
{t:"Graph",tag:"STEP 1",q:"What could such a path be made of?",h:"Link every vector to its near neighbours",b:`<p>Draw a link from each dot to its 3 nearest dots. The result is a <b>graph</b>: dots are nodes and links are edges.</p><p>If a dot is close to the query, its neighbours probably are too, so links lead us toward the answer.</p>`,k:"A proximity graph links each vector to the vectors near it."},
{t:"Walk",tag:"STEP 2",q:"How do we search the graph?",h:"Hop to the neighbour closest to the query",b:`<p>Start at an entry dot. Measure the distance from the query to its neighbours and move to the closest one. Repeat until no neighbour is closer.</p><p>Here that takes <b>${FLAT_HOPS} hops</b> and measures <b>${FLAT_SEEN} of 60</b> dots. It finds vector ${WF.path.at(-1)}${WF.path.at(-1)==TRUE1?", the true nearest":""}. Starting far away costs many small hops.</p>`,k:"Greedy walk: always move to the neighbour that is closer to the query.",f:"Counts come from the 60 dots in the picture."},
{t:"Layers",tag:"STEP 3",q:"How do we avoid many small hops?",h:"Add layers with long jumps",b:`<p>Pick a few vectors to also join a sparse upper layer. Layer 2 has ${L2.length}, layer 1 has ${L1.length}, and layer 0 has all 60.</p><p>Sparse layers have long links, so one hop crosses a big distance. This is <b>HNSW</b>, Hierarchical Navigable Small World.</p>`,k:"Upper layers hold fewer vectors with longer links.",f:"We pick the upper-layer dots by spreading them out. Real HNSW picks them randomly, so each layer is a random sample."},
{t:"Search",tag:"STEP 4",q:"How do the layers work together?",h:"Walk down from the top layer",b:`<p>Search the top layer first, then continue from its best dot in the layer below, down to layer 0.</p><p>Same query: <b>${H2+H1+H0} hops</b> and <b>${LAY_SEEN} of 60</b> dots measured, instead of ${FLAT_HOPS} hops and ${FLAT_SEEN}. The gap grows with the collection size.</p>`,k:"Coarse jumps on top, fine steps at the bottom.",f:"Real HNSW keeps a list of ef candidates at layer 0 instead of one dot. We show the simple greedy form."},
{t:"Settings",tag:"STEP 5",q:"What can we tune?",h:"Two settings: M and ef",b:`<p><b>M</b> is how many links each vector keeps. <b>ef</b> is how many candidates the search keeps in play: bigger means higher recall and slower search.</p><p>You choose them by measuring recall and latency on your own data.</p>`,k:"M shapes the graph; ef sets how hard each query searches.",f:"The ef bars are example numbers to show the shape, not a measurement."},
{t:"Memory",tag:"STEP 6",q:"What does the speed cost?",h:"The graph lives in memory",b:`<p>At 1,000,000 vectors of 768 numbers, the vectors alone take about <b>${(VB/1e9).toFixed(2)} GB</b>. The layer 0 links add about <b>${(LB/1e9).toFixed(2)} GB</b> at M = 16.</p><p>Memory is the main price of HNSW. Shrinking it is the next lessons.</p>`,k:"HNSW is fast and accurate, but wants the vectors and the graph in RAM.",f:"4-byte numbers and 4-byte link ids are assumed. Real stores add overhead."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did we gain?",h:"The nearest vector, found by walking",b:`<p>The query reached vector ${FOUND}, the true nearest, in ${H2+H1+H0} hops across three layers.</p><p>It measured ${LAY_SEEN} of 60 dots instead of all 60, and the saving grows with the collection.</p>`,k:"HNSW: a layered graph, searched from coarse to fine.",f:"Counts are from the 60 dots shown. Real recall is below 100% and depends on M and ef."}];
const LEARN=["Why a graph of neighbours helps","How a greedy walk works","Why layers shorten the path","How a search descends the layers","What M and ef do","What HNSW costs in memory"];
const LMAP=[0,1,2,3,4,5,6,6];
const MQ=[["The number of links each vector keeps",1,"Right. M is the links per vector; more links raise recall and memory."],["How many vectors the collection holds",0,"No. The collection size is not a setting of the index."],["How many layers the query is allowed to skip",0,"No. Search always starts at the top layer and goes down."]];

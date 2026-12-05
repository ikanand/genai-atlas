/* Running example: one query among 96 vectors drawn as dots in 2D (real vectors have hundreds of dimensions). Cluster sizes, comparisons and recall are computed from the dots. Scale numbers (1,000,000 vectors, 768 numbers, 1,000 lists) and the PQ table numbers are examples. */
let seed=5;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const PTS=[];for(let r=0;r<8;r++)for(let c=0;c<12;c++)PTS.push([50+c*45.4+(rnd()-.5)*22,130+r*34+(rnd()-.5)*18]);
const QP=[280,250],K=6;
let CEN=[0,15,30,60,77,92].map(i=>PTS[i].slice()),AS=[];
for(let it=0;it<12;it++){AS=PTS.map(p=>{let b=0;CEN.forEach((c,j)=>{if(Math.hypot(p[0]-c[0],p[1]-c[1])<Math.hypot(p[0]-CEN[b][0],p[1]-CEN[b][1]))b=j});return b});CEN=CEN.map((c,j)=>{const m=PTS.filter((p,i)=>AS[i]==j);return m.length?[m.reduce((a,p)=>a+p[0],0)/m.length,m.reduce((a,p)=>a+p[1],0)/m.length]:c})}
const SZ=CEN.map((c,j)=>AS.filter(a=>a==j).length),SMIN=Math.min(...SZ),SMAX=Math.max(...SZ);
const DS=PTS.map((p,i)=>[Math.hypot(p[0]-QP[0],p[1]-QP[1]),i]).sort((a,b)=>a[0]-b[0]);
const TRUE=DS.slice(0,5).map(d=>d[1]);
const CD=CEN.map((c,j)=>[Math.hypot(c[0]-QP[0],c[1]-QP[1]),j]).sort((a,b)=>a[0]-b[0]);
const probe=n=>{const ls=CD.slice(0,n).map(x=>x[1]);const cand=PTS.map((p,i)=>i).filter(i=>ls.includes(AS[i]));const found=DS.filter(d=>cand.includes(d[1])).slice(0,5).map(d=>d[1]);return{ls,cand,found,hit:found.filter(i=>TRUE.includes(i)).length}};
const R1=probe(1),R2=probe(2),MISS1=TRUE.filter(i=>!R1.found.includes(i));
const COL=["#8fb8e8","#9ccc7e","#f0a56b","#b9a2e6","#e8c64f","#e58f8f"],GREY="#cdbfae";
const NV=1e6,DIM=768,VB=NV*DIM*4,PQM=8,NLIST=1000,NPROBE=10;
const SUBS=PQM*256*(DIM/PQM)*4;
const LK=[.8,.3,1.1,.5,.9,.2,.6,.4],LKS=LK.reduce((a,b)=>a+b,0);
const CODES=[17,203,5,88,141,29,250,64];
let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...k)=>{const kk=k.flat();out(tl,ALL.filter(e=>!kk.includes(e)),0,.4)};
const stay=(tl,...k)=>tl.set(k.flat(),{autoAlpha:1},0);
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const G=()=>reg(mk("g",{},svg));
function buildWorld(){resetWorld();ALL=[];
W.dg=G();W.dots=PTS.map(p=>mk("circle",{cx:p[0],cy:p[1],r:5.5,fill:GREY,stroke:EDGE,"stroke-width":1.2},W.dg));
W.q=G();mk("circle",{cx:QP[0],cy:QP[1],r:9,fill:"#e0b052",stroke:EDGE,"stroke-width":2.2},W.q);W.ql=T(QP[0]+14,QP[1]+26,"query",{fs:13,wt:700});
W.cen=G();CEN.forEach((c,j)=>{mk("rect",{x:c[0]-8,y:c[1]-8,width:16,height:16,rx:3,fill:COL[j],stroke:EDGE,"stroke-width":2.6},W.cen)});
W.ring=reg(mk("g",{},svg));TRUE.forEach(i=>mk("circle",{cx:PTS[i][0],cy:PTS[i][1],r:11,fill:"none",stroke:GOOD,"stroke-width":3},W.ring));
W.mring=G();MISS1.forEach(i=>mk("circle",{cx:PTS[i][0],cy:PTS[i][1],r:11,fill:"none",stroke:BAD,"stroke-width":3,"stroke-dasharray":"4 3"},W.mring));
/* 0 */
W.t0=P("1,000,000 vectors, 768 numbers each",300,60,{fs:15,icon:"database",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.n0=T(300,430,"Scanning all of them is slow, and the vectors alone take",{fs:13,fill:MUTE,a:"middle"});
W.n0b=T(300,452,(VB/1e9).toFixed(2)+" GB of memory (1,000,000 x 768 x 4 bytes).",{fs:13,fill:MUTE,a:"middle"});
W.n0c=T(300,474,"Can we search fewer vectors, and store each one smaller?",{fs:13,fill:MUTE,a:"middle"});
/* 1 */
W.t1=P("6 lists, found by k-means",300,60,{fs:15,icon:"boxes",fill:BLUE,stroke:EDGE});
W.n1=T(300,430,"Square = centre of a list. Each dot joins the list of its nearest centre.",{fs:13,fill:MUTE,a:"middle"});
W.n1b=T(300,452,"k-means: place centres, assign dots, move centres to the middle, repeat.",{fs:13,fill:MUTE,a:"middle"});
W.n1c=T(300,474,"Lists hold "+SMIN+" to "+SMAX+" dots each. This is the IVF (inverted file) index.",{fs:13,fill:MUTE,a:"middle"});
/* 2 */
W.c2=P("nprobe 1: compared "+R1.cand.length+" of 96",300,60,{fs:15,icon:"scan-search",fill:BLUE,stroke:EDGE,w:300});W.c2T=W.c2.querySelector("text");
W.n2=T(300,430,"The query goes to the nearest centre and searches only that list.",{fs:13,fill:MUTE,a:"middle"});
W.n2b=T(300,452,"nprobe = how many lists to search. With 1 we found "+R1.hit+" of the 5 true nearest.",{fs:13,fill:MUTE,a:"middle"});
W.n2c=T(300,474,"With 2 lists: "+R2.cand.length+" compared, "+R2.hit+" of 5 found.",{fs:13,fill:MUTE,a:"middle"});
/* 3 PQ split */
W.pq=G();panel(W.pq,40,100,520,400,"One vector, compressed (example)","archive");
txt(W.pq,60,168,"768 numbers x 4 bytes = 3,072 bytes",{fs:13.5,wt:700});
W.full=G();mk("rect",{x:60,y:180,width:480,height:30,rx:5,fill:"#e0b052",stroke:EDGE,"stroke-width":1.5},W.full);
W.split=G();for(let i=1;i<PQM;i++)mk("line",{x1:60+i*60,y1:176,x2:60+i*60,y2:214,stroke:EDGE,"stroke-width":2.5},W.split);
W.pcs=G();for(let i=0;i<PQM;i++)txt(W.pcs,90+i*60,232,"96",{fs:12,fill:MUTE,a:"middle"});
W.cap1=T(300,262,"cut into 8 pieces of 96 numbers",{fs:13,fill:MUTE,a:"middle"});
W.cb=G();txt(W.cb,60,300,"Each piece is replaced by the number of its closest pattern",{fs:13.5,wt:700});txt(W.cb,60,322,"in a codebook of 256 patterns (learned from the data).",{fs:13,fill:MUTE});
W.codes=CODES.map((c,i)=>{const g=mk("g",{},W.pq);mk("rect",{x:62+i*60,y:344,width:56,height:34,rx:6,fill:COL[i%6],stroke:EDGE,"stroke-width":1.6},g);txt(g,90+i*60,367,String(c),{fs:15,wt:700,a:"middle"});return g});
W.cap2=G();txt(W.cap2,60,412,"8 codes x 1 byte = 8 bytes (example codes)",{fs:13.5,wt:700,fill:GOOD});txt(W.cap2,60,436,"3,072 bytes shrink to 8 bytes, "+(3072/PQM)+" times smaller.",{fs:13});txt(W.cap2,60,460,"This is product quantization (PQ). Codes are approximate.",{fs:13,fill:MUTE});
/* 4 lookup */
W.lk=G();panel(W.lk,40,100,520,360,"Distance by table lookup (example numbers)","table-2");
txt(W.lk,60,166,"piece",{fs:12,fill:MUTE,wt:600});txt(W.lk,160,166,"stored code",{fs:12,fill:MUTE,wt:600});txt(W.lk,330,166,"looked up in the query's table",{fs:12,fill:MUTE,wt:600});
W.lkr=LK.map((v,i)=>{const g=mk("g",{},W.lk);const y=190+i*28;mk("rect",{x:52,y:y-14,width:496,height:24,rx:5,fill:COL[i%6],"fill-opacity":.45},g);txt(g,64,y+4,String(i+1),{fs:13.5,wt:700});txt(g,184,y+4,"code "+CODES[i],{fs:13.5});txt(g,520,y+4,v.toFixed(1),{fs:14,wt:700,a:"end"});return g});
mk("line",{x1:60,y1:424,x2:540,y2:424,stroke:EDGE,"stroke-width":1.5},W.lk);txt(W.lk,60,448,"approximate distance",{fs:14,wt:700});W.lkS=txt(W.lk,520,448,"0.0",{fs:18,wt:700,a:"end",fill:GOOD});
W.n4=T(300,490,"Per query, build the table once: 8 pieces x 256 patterns = 2,048 entries.",{fs:13,fill:MUTE,a:"middle"});
W.n4b=T(300,512,"Each stored vector then costs 8 lookups, not 768 multiplications.",{fs:13,fill:MUTE,a:"middle"});
/* 5 trade-off */
W.to=G();panel(W.to,40,100,520,250,"Recall for the same query (example numbers)","target");
const TO=[["IVF, full vectors",.95,"#7fae6a"],["IVF + PQ codes",.85,"#e0b052"],["IVF + PQ + re-score",.93,"#6aa5d6"]];
W.tor=TO.map((r,i)=>{const g=mk("g",{},W.to);const y=166+i*52;txt(g,60,y,r[0],{fs:13.5,wt:700});mk("rect",{x:60,y:y+10,width:400,height:20,rx:6,fill:"#e8dfd2"},g);const f=mk("rect",{x:60,y:y+10,width:0,height:20,rx:6,fill:r[2]},g);const t=txt(g,540,y+26,"0",{fs:15,wt:700,a:"end"});return{f,t,v:r[1]}});
W.n5=T(300,390,"Rounding every piece to a pattern loses detail, so recall drops.",{fs:13,fill:MUTE,a:"middle"});
W.n5b=T(300,412,"Fix: take the best candidates and re-score them with the original",{fs:13,fill:MUTE,a:"middle"});
W.n5c=T(300,434,"vectors, kept in cheaper storage. More nprobe also raises recall.",{fs:13,fill:MUTE,a:"middle"});
/* 6 solved */
W.sv=G();panel(W.sv,40,100,520,330,"1,000,000 vectors, same query (example)","gauge");
txt(W.sv,60,166,"Vectors compared per query",{fs:13.5,wt:700});txt(W.sv,60,290,"Memory for the vectors",{fs:13.5,wt:700});
mk("rect",{x:60,y:178,width:480,height:22,rx:6,fill:"#e0b052"},W.sv);txt(W.sv,540,218,"flat: 1,000,000",{fs:12.5,a:"end",fill:MUTE});
W.sv1=mk("rect",{x:60,y:230,width:0,height:22,rx:6,fill:"#7fae6a"},W.sv);W.s1t=txt(W.sv,540,270,"IVF: about "+(NV/NLIST*NPROBE).toLocaleString("en-US")+" ("+NPROBE+" of "+NLIST+" lists)",{fs:12.5,a:"end",fill:MUTE});
mk("rect",{x:60,y:302,width:480,height:22,rx:6,fill:"#e0b052"},W.sv);txt(W.sv,540,342,"full: "+(VB/1e9).toFixed(2)+" GB",{fs:12.5,a:"end",fill:MUTE});
W.sv2=mk("rect",{x:60,y:354,width:0,height:22,rx:6,fill:"#7fae6a"},W.sv);txt(W.sv,540,394,"PQ codes: "+(NV*PQM/1e6)+" MB + small codebooks",{fs:12.5,a:"end",fill:MUTE});
W.n6=T(300,468,"Bars are to scale; the PQ bar is drawn a little wider to be seen.",{fs:13,fill:MUTE,a:"middle"});
W.n6b=T(300,490,"Real recall falls a little. 1,000 lists, 10 probed: examples, not a benchmark.",{fs:13,fill:MUTE,a:"middle"});
hid(ALL);
}
const paint=(idx,c)=>idx.forEach(i=>W.dots[i].setAttribute("fill",c));
const reset=tl=>tl.call(()=>paint(PTS.map((p,i)=>i),GREY),null,0);
const colorAll=()=>PTS.forEach((p,i)=>W.dots[i].setAttribute("fill",COL[AS[i]]));
const STEPS=[
tl=>{only(tl,[W.dg,W.q,W.ql,W.t0,W.n0,W.n0b,W.n0c]);reset(tl);inn(tl,W.t0,.3,{x:300,y0:60});tl.fromTo(W.dg,{autoAlpha:0},{autoAlpha:1,duration:.6},.4);tl.to([W.q,W.ql],{autoAlpha:1,duration:.4},1.2);inn(tl,W.n0,2.2);inn(tl,W.n0b,2.9);inn(tl,W.n0c,3.8)},
tl=>{only(tl,[W.dg,W.q,W.ql,W.cen,W.t1,W.n1,W.n1b,W.n1c]);stay(tl,W.dg,W.q,W.ql);reset(tl);inn(tl,W.t1,.3,{x:300,y0:60});tl.fromTo(W.cen,{autoAlpha:0},{autoAlpha:1,duration:.6},.8);
for(let j=0;j<K;j++)tl.call(()=>{PTS.forEach((p,i)=>{if(AS[i]==j)W.dots[i].setAttribute("fill",COL[j])})},null,1.8+j*.45);
inn(tl,W.n1,4.8);inn(tl,W.n1b,5.4);inn(tl,W.n1c,6.2)},
tl=>{only(tl,[W.dg,W.q,W.ql,W.cen,W.c2,W.ring,W.mring,W.n2,W.n2b,W.n2c]);stay(tl,W.dg,W.q,W.ql,W.cen);tl.call(()=>{PTS.forEach((p,i)=>W.dots[i].setAttribute("fill",R1.cand.includes(i)?COL[AS[i]]:GREY))},null,0);tl.call(()=>{W.c2T.textContent="nprobe 1: compared "+R1.cand.length+" of 96"},null,0);inn(tl,W.c2,.3,{x:300,y0:60});
tl.fromTo(W.ring,{autoAlpha:0},{autoAlpha:1,duration:.4},1.6);tl.to(W.mring,{autoAlpha:1,duration:.4},2.2);inn(tl,W.n2,2.6);inn(tl,W.n2b,3.4);
tl.call(()=>{PTS.forEach((p,i)=>W.dots[i].setAttribute("fill",R2.cand.includes(i)?COL[AS[i]]:GREY));W.c2T.textContent="nprobe 2: compared "+R2.cand.length+" of 96"},null,4.6);tl.to(W.mring,{autoAlpha:0,duration:.4},4.6);inn(tl,W.n2c,5.2)},
tl=>{only(tl,[W.pq,W.full,W.split,W.pcs,W.cap1,W.cb,W.codes,W.cap2]);tl.to(W.pq,{autoAlpha:1,duration:.5},.3);tl.set([W.full,W.split,W.pcs,W.cap1],{autoAlpha:0},0);
tl.fromTo(W.full,{autoAlpha:0},{autoAlpha:1,duration:.5},.8);tl.fromTo(W.split,{autoAlpha:0},{autoAlpha:1,duration:.6},1.8);tl.fromTo(W.pcs,{autoAlpha:0},{autoAlpha:1,duration:.5},2.4);inn(tl,W.cap1,2.8);
tl.fromTo(W.cb,{autoAlpha:0},{autoAlpha:1,duration:.5},3.8);W.codes.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,y:-30},{autoAlpha:1,y:0,duration:.4},4.6+i*.2));tl.fromTo(W.cap2,{autoAlpha:0},{autoAlpha:1,duration:.5},6.6)},
tl=>{only(tl,[W.lk,W.n4,W.n4b]);tl.to(W.lk,{autoAlpha:1,duration:.5},.3);let run=0;W.lkr.forEach((g,i)=>{tl.fromTo(g,{autoAlpha:0,x:20},{autoAlpha:1,x:0,duration:.4},.9+i*.45)});count(tl,W.lkS,0,LKS,1.2,8*.45,v=>v.toFixed(1));inn(tl,W.n4,5.2);inn(tl,W.n4b,5.9)},
tl=>{only(tl,[W.to,W.n5,W.n5b,W.n5c]);tl.to(W.to,{autoAlpha:1,duration:.5},.3);W.tor.forEach((r,i)=>{const at=1.0+i*.9;tl.to(r.f,{attr:{width:400*r.v},duration:.7,ease:"power2.out"},at);count(tl,r.t,0,r.v*100,at,.7,v=>Math.round(v)+"%")});inn(tl,W.n5,4.0);inn(tl,W.n5b,4.8);inn(tl,W.n5c,5.4)},
tl=>{only(tl,[W.sv,W.n6,W.n6b]);tl.to(W.sv,{autoAlpha:1,duration:.5},.3);tl.fromTo(W.sv1,{attr:{width:0}},{attr:{width:480*NV/NLIST*NPROBE/NV},duration:.8},1.6);tl.fromTo(W.sv2,{attr:{width:0}},{attr:{width:Math.max(2,480*(NV*PQM)/VB)},duration:.8},3.0);inn(tl,W.n6,4.4);inn(tl,W.n6b,5.0)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if there are too many vectors to scan, or to store?",h:"Too slow, too big",b:`<p>We have 1,000,000 vectors of 768 numbers, and one query. Scanning all of them is slow, and just holding them takes about <b>${(VB/1e9).toFixed(2)} GB</b> of memory.</p><p>The picture shows 96 vectors as dots. Can we search fewer and store less?</p>`,k:"Two costs to cut: how many vectors we compare, and how much memory each takes.",f:"Dots are a 2D picture. Real vectors have hundreds of dimensions."},
{t:"Lists",tag:"STEP 1",q:"How do we search only part of the collection?",h:"Group the vectors into lists",b:`<p><b>k-means</b> is a way to find group centres: place centres, give each dot to its nearest centre, move each centre to the middle of its dots, repeat.</p><p>Each group is a <b>list</b>. Our 96 dots fall into 6 lists. This is an <b>IVF</b>, inverted file, index.</p>`,k:"IVF splits the collection into lists around cluster centres.",f:"Real indexes use hundreds or thousands of lists. We use 6 so you can see them."},
{t:"nprobe",tag:"STEP 2",q:"Which lists do we search?",h:"Search only the nearest lists",b:`<p>Find the centre nearest to the query and search only its list: ${R1.cand.length} of 96 dots. That finds ${R1.hit} of the 5 true nearest.</p><p><b>nprobe</b> is how many lists we search. With 2 lists we compare ${R2.cand.length} dots and find ${R2.hit} of 5.</p>`,k:"A bigger nprobe finds more true neighbours and costs more work.",f:"True neighbours are computed from the dots shown. The result depends on the data."},
{t:"Compress",tag:"STEP 3",q:"How do we make each vector smaller?",h:"Replace pieces with short codes",b:`<p>Cut a 768-number vector into 8 pieces. For each piece, find the closest of 256 learned patterns (a <b>codebook</b>) and keep only its number.</p><p>The vector becomes 8 bytes instead of 3,072. This is <b>product quantization</b> (PQ).</p>`,k:"PQ stores a vector as a few codebook numbers, not all its values.",f:"The codes shown are examples. Codebooks are learned from your data."},
{t:"Search",tag:"STEP 4",q:"How do we compare a query with codes?",h:"Add up looked-up distances",b:`<p>For the query, compute once how far each piece is from each of the 256 patterns. A stored vector's distance is then 8 table lookups added together.</p><p>The result is approximate, because the codes are rounded.</p>`,k:"Distance from codes is table lookups and additions, not full arithmetic.",f:"Table values are example numbers."},
{t:"Trade-off",tag:"STEP 5",q:"What do we give up?",h:"Some accuracy, which we can win back",b:`<p>Rounding loses detail, so recall drops. Searching more lists with a larger nprobe, or re-scoring the best candidates with the original vectors, wins it back.</p><p>You tune this by measuring recall on your own data.</p>`,k:"Smaller and faster costs recall; re-scoring and nprobe buy it back.",f:"The bars are example numbers to show the shape, not a measurement."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did we gain?",h:"Less to scan and far less to store",b:`<p>With ${NLIST.toLocaleString("en-US")} lists and ${NPROBE} probed, a query compares about <b>${(NV/NLIST*NPROBE).toLocaleString("en-US")}</b> vectors, not 1,000,000.</p><p>PQ codes take about <b>${NV*PQM/1e6} MB</b> instead of ${(VB/1e9).toFixed(2)} GB.</p>`,k:"IVF cuts the vectors compared; PQ cuts the bytes stored.",f:"The list counts are example settings. Real recall falls a little and depends on your data."}];
const LEARN=["Why scanning and storing everything hurts","What an IVF list is","What nprobe does","How PQ makes a vector small","How distance works on codes","The accuracy trade-off"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Fewer vectors compared (IVF) and fewer bytes stored (PQ)",1,"Right. IVF narrows the search; PQ compresses each vector."],["It makes every search exact",0,"No. Both techniques are approximate."],["It adds links between neighbouring vectors",0,"No. Links between neighbours are HNSW, the previous lesson."]];

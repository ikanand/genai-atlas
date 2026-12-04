/* Running example: 1,000,000,000 vectors of 768 numbers on one machine with 64 GB of RAM. Sizes are computed from these example numbers. Latency figures are rough orders of magnitude, labelled as examples. */
const NV=1e9,DIM=768,VB=NV*DIM*4,RAM=64e9,PQB=32,CODES=NV*PQB,RDEG=64,REC=DIM*4+RDEG*4,PAGE=4096;
const GB=x=>(x/1e9).toLocaleString("en-US",{maximumFractionDigits:0})+" GB";
let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...k)=>{const kk=k.flat();out(tl,ALL.filter(e=>!kk.includes(e)),0,.4)};
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const G=()=>reg(mk("g",{},svg));
const bar=(g,x,y,w,h,col)=>mk("rect",{x,y,width:w,height:h,rx:6,fill:col},g);
function buildWorld(){resetWorld();ALL=[];
/* 0 */
W.t0=P("1,000,000,000 vectors, 768 numbers each",300,60,{fs:15,icon:"database",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.p0=G();panel(W.p0,40,100,520,250,"Memory needed against memory available","memory-stick");
txt(W.p0,60,170,"The vectors: 1,000,000,000 x 768 x 4 bytes",{fs:13.5,wt:700});bar(W.p0,60,182,480,26,"#e8dfd2");W.b0=bar(W.p0,60,182,0,26,"#e0b052");W.v0=txt(W.p0,540,232,"0",{fs:14,wt:700,a:"end"});
txt(W.p0,60,268,"RAM in our machine (example)",{fs:13.5,wt:700});bar(W.p0,60,280,480,26,"#e8dfd2");W.b0b=bar(W.p0,60,280,0,26,"#7fae6a");txt(W.p0,540,330,GB(RAM),{fs:14,wt:700,a:"end"});
W.n0=T(300,390,"An in-memory graph such as HNSW needs the vectors in RAM.",{fs:13,fill:MUTE,a:"middle"});
W.n0b=T(300,412,"Here they are about "+Math.round(VB/RAM)+" times bigger than the RAM.",{fs:13,fill:MUTE,a:"middle"});
W.n0c=T(300,434,"Buying that much RAM is very expensive. What else can hold them?",{fs:13,fill:MUTE,a:"middle"});
/* 1 */
W.t1=P("split the index across RAM and SSD",300,60,{fs:15,icon:"hard-drive",fill:BLUE,stroke:EDGE});
W.ram=G();panel(W.ram,40,100,240,250,"RAM (fast, small)","memory-stick",{head:GREENBG});txt(W.ram,60,170,"compressed codes",{fs:14,wt:700});txt(W.ram,60,194,"PQ: "+PQB+" bytes per vector",{fs:12.5,fill:MUTE});
bar(W.ram,60,212,200,22,"#e8dfd2");W.rb=bar(W.ram,60,212,0,22,"#7fae6a");txt(W.ram,60,262,GB(CODES)+" in all",{fs:16,wt:700,fill:GOOD});txt(W.ram,60,286,"of "+GB(RAM)+" RAM",{fs:12.5,fill:MUTE});txt(W.ram,60,312,"used to score candidates",{fs:12.5,fill:MUTE});
W.ssd=G();panel(W.ssd,320,100,240,250,"SSD (big, slower)","hard-drive",{head:"#fde9d6"});txt(W.ssd,340,170,"full vectors + graph",{fs:14,wt:700});txt(W.ssd,340,194,"one record per vector",{fs:12.5,fill:MUTE});
bar(W.ssd,340,212,200,22,"#e8dfd2");W.sb=bar(W.ssd,340,212,0,22,"#e0b052");txt(W.ssd,340,262,"about "+GB(NV*REC),{fs:16,wt:700,fill:"#b4561c"});txt(W.ssd,340,286,"of a 4 TB drive (example)",{fs:12.5,fill:MUTE});txt(W.ssd,340,312,"used to fetch exact data",{fs:12.5,fill:MUTE});
W.rec=G();box(W.rec,40,380,520,92,{fill:"#fff3d1"});txt(W.rec,56,404,"One SSD record (example: "+RDEG+" neighbours, 4-byte ids)",{fs:12,fill:MUTE,wt:600});
mk("rect",{x:56,y:416,width:360,height:30,rx:5,fill:"#f3d38a",stroke:EDGE,"stroke-width":1.5},W.rec);txt(W.rec,236,436,"full vector: "+DIM*4+" bytes",{fs:13,wt:700,a:"middle"});
mk("rect",{x:416,y:416,width:128,height:30,rx:5,fill:"#cfe0f5",stroke:EDGE,"stroke-width":1.5},W.rec);txt(W.rec,480,436,RDEG*4+" B links",{fs:12.5,wt:700,a:"middle"});
W.n1=T(300,500,"The SSD is read in blocks of about 4 KB, so one record costs one read.",{fs:13,fill:MUTE,a:"middle"});
W.n1b=T(300,522,"Total: "+REC+" bytes, which fits one "+PAGE+"-byte block.",{fs:13,fill:MUTE,a:"middle"});
/* 2 sequence */
W.seq=G();const LX=[90,300,510],LN=["Query","RAM codes","SSD records"],LI=["search","memory-stick","hard-drive"];
LN.forEach((n,i)=>{const p=pill(W.seq,n,{fs:14,icon:LI[i],fill:i==0?"#fff3d1":i==1?GREENBG:"#fde9d6",stroke:EDGE,w:100});S(p,{x:LX[i],y:112});mk("line",{x1:LX[i],y1:132,x2:LX[i],y2:440,stroke:"#bfae98","stroke-width":1.6,"stroke-dasharray":"5 4"},W.seq)});
const MSG=[[1,2,170,"read best record"],[2,1,206,"vector + neighbours"],[1,2,300,"read next record"],[2,1,336,"vector + neighbours"]];
W.msg=MSG.map(m=>{const g=mk("g",{},W.seq);const a=LX[m[0]],b=LX[m[1]];arrow(g,a+(b>a?6:-6),m[2],b+(b>a?-6:6),m[2]);txt(g,(a+b)/2,m[2]-8,m[3],{fs:12.5,wt:600,a:"middle"});return g});
W.sc=mk("g",{},W.seq);box(W.sc,190,230,220,40,{fill:GREENBG,flat:true});txt(W.sc,300,255,"score neighbours by codes",{fs:12.5,wt:700,a:"middle"});
W.sc2=mk("g",{},W.seq);box(W.sc2,190,360,220,40,{fill:GREENBG,flat:true});txt(W.sc2,300,385,"repeat until none is closer",{fs:12.5,wt:700,a:"middle"});
W.res=mk("g",{},W.seq);arrow(W.res,294,420,96,420);txt(W.res,195,412,"top results",{fs:12.5,wt:600,a:"middle"});
W.n2=T(300,478,"This walk follows a graph like the HNSW lesson's, here called Vamana.",{fs:13,fill:MUTE,a:"middle"});
W.n2b=T(300,500,"Its links reach far, so a few hops (reads) get close to the query.",{fs:13,fill:MUTE,a:"middle"});
W.n2c=T(300,522,"Only about one SSD read per hop. The codes in RAM decide where.",{fs:13,fill:MUTE,a:"middle"});
/* 3 latency */
W.lat=G();panel(W.lat,40,100,520,300,"Why the number of reads matters (rough orders)","timer");
txt(W.lat,60,168,"One read from RAM: about 0.0001 ms",{fs:13.5,wt:700});bar(W.lat,60,180,480,18,"#e8dfd2");bar(W.lat,60,180,2,18,"#7fae6a");
txt(W.lat,60,228,"One random read from an SSD: about 0.1 ms",{fs:13.5,wt:700});bar(W.lat,60,240,480,18,"#e8dfd2");W.lb=bar(W.lat,60,240,0,18,"#e0b052");
txt(W.lat,60,300,"A query that needs 20 record reads (example)",{fs:13.5,wt:700});txt(W.lat,60,328,"20 reads x 0.1 ms =",{fs:18,wt:700});W.lms=txt(W.lat,540,328,"0 ms",{fs:24,wt:700,a:"end",fill:GOOD});
txt(W.lat,60,372,"Several reads can be issued at once (beam width).",{fs:12.5,fill:MUTE});
W.n3=T(300,440,"So the design keeps hops few, and reads each record only once.",{fs:13,fill:MUTE,a:"middle"});
W.n3b=T(300,462,"Latency is a few milliseconds, slower than RAM but still interactive.",{fs:13,fill:MUTE,a:"middle"});
/* 4 rerank */
W.rr=G();[["By codes","memory-stick",GREENBG,[["vector 812","0.31"],["vector 77","0.33"],["vector 405","0.34"]]],["By full vectors","hard-drive","#fde9d6",[["vector 77","0.29"],["vector 812","0.32"],["vector 405","0.34"]]]].forEach((c,k)=>{const x=40+k*270;panel(W.rr,x,110,250,230,c[0],c[1],{head:c[2]});c[3].forEach((r,j)=>{const y=170+j*44;mk("rect",{x:x+12,y:y-18,width:226,height:34,rx:6,fill:k?"#e6f1dc":"#f2ead9"},W.rr);txt(W.rr,x+24,y+4,r[0],{fs:14,wt:700});txt(W.rr,x+226,y+4,r[1],{fs:14,wt:700,a:"end"})});txt(W.rr,x+16,320,k?"exact distances (example)":"rounded distances (example)",{fs:12,fill:MUTE})});
W.n4=T(300,380,"The walk already read each visited record, which holds the full vector.",{fs:13,fill:MUTE,a:"middle"});
W.n4b=T(300,402,"So the final list is re-ranked with exact distances at no extra reads.",{fs:13,fill:MUTE,a:"middle"});
W.n4c=T(300,424,"Compression only guides the walk; it does not decide the answer.",{fs:13,fill:MUTE,a:"middle"});
/* 5 compare */
W.cmp=G();const CR=[["","In-memory graph (HNSW)","Disk-based (DiskANN)"],["RAM holds","vectors and graph","compressed codes only"],["Scale","fits in RAM","far more than RAM"],["Latency","lowest","a few SSD reads"],["Updates","inserts supported","later work adds them"]];
box(W.cmp,40,100,520,300,{fill:PAPER});CR.forEach((r,i)=>{const y=134+i*58;if(i>0)mk("line",{x1:52,y1:y-24,x2:548,y2:y-24,stroke:"#d9cdbb","stroke-width":1.2},W.cmp);txt(W.cmp,56,y,r[0],{fs:12.5,fill:MUTE,wt:700});txt(W.cmp,150,y,r[1],{fs:i?12.5:12,wt:i?500:700,fill:i?TXT:MUTE});txt(W.cmp,350,y,r[2],{fs:i?12.5:12,wt:i?700:700,fill:i?"#b4561c":MUTE})});
W.n5=T(300,440,"Choose by dataset size and latency budget, and measure recall.",{fs:13,fill:MUTE,a:"middle"});
W.n5b=T(300,462,"FreshDiskANN is a later paper on streaming inserts and deletes.",{fs:13,fill:MUTE,a:"middle"});
/* 6 solved */
W.sv=G();panel(W.sv,40,100,520,300,"1,000,000,000 vectors on one machine (example)","gauge");
txt(W.sv,60,168,"In RAM: PQ codes",{fs:13.5,wt:700});bar(W.sv,60,180,480,24,"#e8dfd2");W.s1=bar(W.sv,60,180,0,24,"#7fae6a");txt(W.sv,540,226,GB(CODES)+" of "+GB(RAM),{fs:13,a:"end",fill:MUTE});
txt(W.sv,60,262,"On SSD: records",{fs:13.5,wt:700});bar(W.sv,60,274,480,24,"#e8dfd2");W.s2=bar(W.sv,60,274,480*NV*REC/4e12,24,"#e0b052");txt(W.sv,540,320,"about "+GB(NV*REC)+" of a 4 TB drive (example)",{fs:13,a:"end",fill:MUTE});
txt(W.sv,60,364,"Per query: about 20 SSD reads, a few milliseconds (example)",{fs:12.5,fill:MUTE});
W.n6=T(300,440,"The same billion vectors that did not fit in RAM are now searchable.",{fs:13,fill:MUTE,a:"middle"});
W.n6b=T(300,462,"Real size, speed and recall depend on the data, the SSD and the settings.",{fs:13,fill:MUTE,a:"middle"});
hid(ALL);
}
const STEPS=[
tl=>{only(tl,[W.t0,W.p0,W.n0,W.n0b,W.n0c]);inn(tl,W.t0,.3,{x:300,y0:60});tl.to(W.p0,{autoAlpha:1,duration:.5},.8);tl.fromTo(W.b0,{attr:{width:0}},{attr:{width:480},duration:.8},1.5);count(tl,W.v0,0,VB/1e9,1.5,.8,v=>Math.round(v).toLocaleString("en-US")+" GB");tl.fromTo(W.b0b,{attr:{width:0}},{attr:{width:480*RAM/VB},duration:.8},2.8);inn(tl,W.n0,4.0);inn(tl,W.n0b,4.7);inn(tl,W.n0c,5.4)},
tl=>{only(tl,[W.t1,W.ram,W.ssd,W.rec,W.n1,W.n1b]);inn(tl,W.t1,.3,{x:300,y0:60});tl.to(W.ssd,{autoAlpha:1,duration:.5},.8);tl.fromTo(W.sb,{attr:{width:0}},{attr:{width:200*NV*REC/4e12},duration:.8},1.2);tl.to(W.ram,{autoAlpha:1,duration:.5},2.4);tl.fromTo(W.rb,{attr:{width:0}},{attr:{width:200*CODES/RAM},duration:.8},2.8);tl.to(W.rec,{autoAlpha:1,duration:.5},4.2);inn(tl,W.n1,5.2);inn(tl,W.n1b,5.8)},
tl=>{only(tl,[W.seq,W.n2,W.n2b,W.n2c]);tl.set(W.seq,{autoAlpha:1},0);tl.fromTo(W.seq,{autoAlpha:0},{autoAlpha:1,duration:.5},.3);
const seqs=[W.msg[0],W.msg[1],W.sc,W.msg[2],W.msg[3],W.sc2,W.res];seqs.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,y:8},{autoAlpha:1,y:0,duration:.4},1.2+i*.7));inn(tl,W.n2,6.4);inn(tl,W.n2b,7.0);inn(tl,W.n2c,7.6)},
tl=>{only(tl,[W.lat,W.n3,W.n3b]);tl.to(W.lat,{autoAlpha:1,duration:.5},.3);tl.fromTo(W.lb,{attr:{width:0}},{attr:{width:480},duration:.9},1.6);count(tl,W.lms,0,2,3.0,1.0,v=>v.toFixed(1)+" ms");inn(tl,W.n3,4.6);inn(tl,W.n3b,5.2)},
tl=>{only(tl,[W.rr,W.n4,W.n4b,W.n4c]);tl.to(W.rr,{autoAlpha:1,duration:.5},.4);inn(tl,W.n4,2.4);inn(tl,W.n4b,3.2);inn(tl,W.n4c,4.0)},
tl=>{only(tl,[W.cmp,W.n5,W.n5b]);tl.to(W.cmp,{autoAlpha:1,duration:.5},.4);inn(tl,W.n5,2.2);inn(tl,W.n5b,2.9)},
tl=>{only(tl,[W.sv,W.n6,W.n6b]);tl.to(W.sv,{autoAlpha:1,duration:.5},.4);tl.fromTo(W.s1,{attr:{width:0}},{attr:{width:480*CODES/RAM},duration:.9},1.4);inn(tl,W.n6,3.4);inn(tl,W.n6b,4.0)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if the vectors do not fit in memory?",h:"A billion vectors, 64 GB of RAM",b:`<p>We have 1,000,000,000 vectors of 768 numbers. Stored as 4-byte numbers they take about <b>${GB(VB)}</b>, and our machine has ${GB(RAM)} of RAM.</p><p>An in-memory graph index needs the vectors in RAM. Where else can they live?</p>`,k:"At very large scale the vectors are bigger than any single machine's RAM.",f:"1,000,000,000 vectors and 64 GB of RAM are example numbers."},
{t:"Split",tag:"STEP 1",q:"What can we keep in RAM and what on disk?",h:"Codes in RAM, full records on SSD",b:`<p>Keep a small compressed copy of each vector in RAM: <b>PQ codes</b> of ${PQB} bytes, as in the previous lesson. That is ${GB(CODES)} for all of them.</p><p>On an <b>SSD</b> (a fast solid-state drive) keep one record per vector: its full vector plus its list of neighbours. This is the idea of <b>DiskANN</b>.</p>`,k:"RAM guides the search; the SSD holds the truth.",f:"A record of 64 neighbours is an example. Real settings differ."},
{t:"Walk",tag:"STEP 2",q:"How does a search use the two stores?",h:"Walk the graph, one read per hop",b:`<p>Read the best candidate's record from the SSD. It gives the full vector and its neighbours.</p><p>Score those neighbours with the codes in RAM, pick the best, read its record, and repeat until nothing is closer.</p>`,k:"Codes in RAM choose where to go; each hop reads one record from the SSD.",f:"The graph is called Vamana. Its links are chosen to reach far, so few hops are needed."},
{t:"Latency",tag:"STEP 3",q:"Is reading from a disk not too slow?",h:"Each read costs about a thousand RAM reads",b:`<p>A random read from an SSD takes roughly 0.1 ms, about a thousand times longer than from RAM.</p><p>A search needing 20 reads takes about <b>2 ms</b>. Few hops, and several reads at once, keep it interactive.</p>`,k:"Disk indexes spend latency to save memory, so they minimise the number of reads.",f:"Latency figures are rough orders of magnitude. The 20 reads are an example."},
{t:"Re-rank",tag:"STEP 4",q:"Do the compressed codes spoil the answer?",h:"The final ranking uses full vectors",b:`<p>Every record the walk read contains the full vector, so we can compute the <b>exact</b> distance for each visited vector.</p><p>The results are re-ranked by exact distance. The codes only steered the walk.</p>`,k:"Compression guides the search; exact vectors rank the answers.",f:"The distances in the picture are example numbers."},
{t:"Compare",tag:"STEP 5",q:"When do I pick this over HNSW?",h:"Pick by scale and latency budget",b:`<p>When everything fits in RAM, an in-memory graph is faster. When the data is much bigger than RAM, a disk index keeps cost down.</p><p>Early disk indexes were hard to update; later work, such as FreshDiskANN, adds inserts and deletes.</p>`,k:"RAM-first for lowest latency; disk-first for the largest collections.",f:"Product support for updates varies. Check your store's documentation."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did we gain?",h:"A billion vectors on one machine",b:`<p>${GB(CODES)} of codes fit in ${GB(RAM)} of RAM. The full records, about ${GB(NV*REC)}, sit on the SSD.</p><p>A query makes about 20 reads and returns exact-ranked results in a few milliseconds.</p>`,k:"DiskANN: compressed vectors in RAM, the graph and full vectors on SSD.",f:"Sizes follow from the example numbers. The DiskANN paper reports serving a billion points on a machine with 64 GB of RAM and an SSD."}];
const LEARN=["Why a billion vectors do not fit in RAM","What lives in RAM and what on SSD","How one search walks","Why reads must be few","How exact ranking is kept","When to pick a disk index"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Compressed codes in RAM, full vectors and the graph on SSD",1,"Right. Codes steer the search; records on the SSD give exact data."],["The whole graph and all vectors in RAM",0,"No. That is what an in-memory index like HNSW does."],["Only the query, with the data fetched from the internet",0,"No. The data stays on the machine's own SSD."]];

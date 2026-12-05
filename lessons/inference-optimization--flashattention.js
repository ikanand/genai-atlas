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
/* Running example: attention over a 4,096-token prompt, one head. Sizes are computed from that; speed-ups are the paper's reported numbers. */
const NT=4096,SC=NT*NT,MB=SC*2/1e6;
const em=(a)=>Math.exp(a);
function buildWorld(){resetWorld();
/* 0 problem: big table */
W.tb=G();const gx=150,gy=80,cs=36;W.cell=[];
for(let r=0;r<8;r++)for(let c=0;c<8;c++){const e=RC(W.tb,gx+c*cs+1,gy+r*cs+1,cs-2,cs-2,"#fde68a",{stroke:EDGE,sw:1,rx:3});W.cell.push({e,r,c})}
txt(W.tb,gx+144,gy-12,"4,096 tokens",{fs:13,wt:700,a:"middle"});txt(W.tb,gx-14,gy+148,"4,096",{fs:13,wt:700,a:"end"});
W.t0=TX(300,400,"Attention scores every token against every other token:",{fs:14,fill:TXT,wt:600});
W.t1=TX(300,424,"4,096 × 4,096 = "+SC.toLocaleString("en-US")+" numbers, "+MB.toFixed(1)+" MB per head per layer.",{fs:14,fill:BAD,wt:700});
W.t2=TX(300,450,"(The picture shows it as 8 × 8 blocks.)",{fs:12.5});W.t3=TX(300,474,"The slow part is moving this table, not the arithmetic.",{fs:13.5});
/* 1 memories */
W.hb=G();RC(W.hb,40,90,520,120,"#dbe7ff",{stroke:EDGE,sw:2,rx:12});txt(W.hb,60,124,"GPU main memory (HBM)",{fs:16,wt:700});txt(W.hb,60,152,"large (many GB), slower to read and write",{fs:13.5,fill:MUTE});
W.sb=G();RC(W.sb,190,260,220,80,"#cfe5b4",{stroke:GOOD,sw:2,rx:12});txt(W.sb,300,292,"on-chip memory (SRAM)",{fs:14,wt:700,a:"middle"});txt(W.sb,300,316,"tiny, very fast, next to the compute",{fs:11.5,fill:MUTE,a:"middle"});
W.ma=G();LN(W.ma,270,212,270,256,"#5c5248",{arrow:1});LN(W.ma,330,256,330,214,"#5c5248",{arrow:1});
W.mt=TX(300,390,"Every trip between the two costs time.",{fs:14,fill:TXT,wt:600});W.mt2=TX(300,414,"Fewer trips means a faster attention, even with the same arithmetic.",{fs:13.5});W.mt3=TX(300,438,"Method: count reads and writes, not just calculations.",{fs:13.5});
/* 2 standard trips */
W.sq=G();[[70,"chip + SRAM","cpu"],[430,"HBM","database"]].forEach(([x,t])=>{});
W.l1=PL(130,60,"chip",{fs:14,icon:"cpu",fill:"#cfe5b4",stroke:GOOD});W.l2=PL(470,60,"HBM",{fs:14,icon:"database",fill:"#dbe7ff",stroke:EDGE});
W.life=G();LN(W.life,130,85,130,400,"#b9ad9b",{dash:1});LN(W.life,470,85,470,400,"#b9ad9b",{dash:1});
W.tr=[["1 write the scores",120,1],["2 read scores, softmax",190,0],["3 write the result",260,1],["4 read it, multiply by values",330,0]].map(r=>{const g=G();LN(g,r[2]?138:462,r[1],r[2]?462:138,r[1],r[2]?BAD:"#5c5248",{arrow:1,sw:2.2});txt(g,300,r[1]-10,r[0],{fs:13.5,wt:600,a:"middle"});return g});
W.q1=TX(300,445,"Each of the 4 trips moves the whole "+MB.toFixed(1)+" MB table.",{fs:13.5,fill:TXT,wt:600});W.q2=TX(300,470,"Softmax turns scores into weights that add up to 1.",{fs:13});
/* 3 tiling */
W.tl=G();const g2=G();
for(let r=0;r<8;r++)for(let c=0;c<8;c++){RC(W.tl,gx+c*cs+1,gy+r*cs+1,cs-2,cs-2,"#ece4d6",{stroke:EDGE,sw:1,rx:3,a:.7})}
W.win=G();RC(W.win,gx,gy,cs*2,cs*2,"#cfe5b4",{stroke:GOOD,sw:3,rx:4,a:.8});
W.tn=TX(300,400,"Cut the table into small tiles that fit in SRAM.",{fs:14,fill:TXT,wt:600});W.tn2=TX(300,424,"Load one tile of queries and keys, finish its work on-chip,",{fs:13.5});W.tn3=TX(300,446,"keep a running result, then move to the next tile.",{fs:13.5});W.tn4=TX(300,472,"The full table is never written to main memory.",{fs:14,fill:GOOD,wt:700});
/* 4 online softmax */
const s1=[2,1],s2=[3,0],e1=s1.map(v=>em(v-2)),e2=s2.map(v=>em(v-3)),sm1=e1[0]+e1[1],sm2=e2[0]+e2[1],comb=sm1*em(2-3)+sm2;
W.os=PN(30,50,540,330,"Softmax in two tiles (4 example scores)","sigma",{});
txt(W.os,50,112,"Scores 2, 1 | 3, 0. Softmax needs the sum over all four.",{fs:13.5,fill:MUTE});
txt(W.os,50,150,"Tile 1: biggest 2, running sum "+sm1.toFixed(3),{fs:14,wt:600});
txt(W.os,50,184,"Tile 2: biggest 3, running sum "+sm2.toFixed(3),{fs:14,wt:600});
txt(W.os,50,224,"New biggest is 3, so shrink the old sum:",{fs:14});
txt(W.os,50,252,sm1.toFixed(3)+" × "+em(2-3).toFixed(3)+" + "+sm2.toFixed(3)+" = "+comb.toFixed(3),{fs:16,wt:700,fill:GOOD});
const full=em(2-3)+em(1-3)+em(0)+em(0-3);
txt(W.os,50,292,"All four at once with biggest 3: "+full.toFixed(3),{fs:14,wt:600});txt(W.os,50,320,"Same answer, without ever holding all scores together.",{fs:13.5,fill:MUTE});
W.o1=TX(300,418,"Keeping a running biggest value and sum is the trick.",{fs:13.5,fill:TXT,wt:600});W.o2=TX(300,442,"So the result is exact, not an approximation.",{fs:13.5});
/* 5 speedups */
W.sp=PN(30,50,540,310,"Reported by the FlashAttention paper","gauge");
[["BERT-large, 512 tokens","15% faster end to end",.15/3],["GPT-2, 1,000 tokens","3× faster",1],["Long-range tasks, 1,000 to 4,000","2.4× faster",.8]].forEach((r,i)=>{const y=108+i*72;txt(W.sp,50,y+8,r[0],{fs:13.5,wt:700});RC(W.sp,50,y+20,Math.max(8,r[2]*300),22,i==1?"#cfe5b4":"#fde68a",{stroke:EDGE,sw:1.6});txt(W.sp,50+Math.max(8,r[2]*300)+10,y+37,r[1],{fs:14,wt:700})});
txt(W.sp,50,332,"These are training speeds from the paper's own tests.",{fs:12.5,fill:MUTE});
W.p1=TX(300,410,"Same output as standard attention, because it is exact.",{fs:13.5,fill:TXT,wt:600});W.p2=TX(300,434,"It also needs memory proportional to length, not length squared.",{fs:13.5});W.p3=TX(300,458,"Later versions (FlashAttention-2) improve how work is split.",{fs:13});
/* 6 recap */
W.r1=PL(300,60,"4,096 tokens, one head",{fs:15,icon:"file-text",...INP});
W.r2=PL(300,140,"tile the table, work inside fast SRAM",{fs:14,icon:"layout-grid",fill:"#dbe7ff",stroke:EDGE});
W.r3=PL(300,220,"running softmax joins the tiles",{fs:14,icon:"sigma",fill:"#dbe7ff",stroke:EDGE});
W.r4=PL(300,300,"no "+MB.toFixed(0)+" MB table in main memory",{fs:14,icon:"check",...OKP});
W.r5=PL(300,400,"same exact answer, far fewer memory trips",{fs:14,icon:"sparkles",...OKP});
fin();hid(W.win)}
const STEPS=[
tl=>{tl.to(W.tb,{autoAlpha:1,duration:.5},.3);W.cell.forEach(c=>tl.fromTo(c.e,{opacity:0},{opacity:1,duration:.2},.6+(c.r+c.c)*.05));[W.t0,W.t1,W.t2,W.t3].forEach((e,i)=>show(tl,e,1.8+i*1))},
tl=>{clear(tl,[W.hb,W.sb,W.ma]);tl.to(W.hb,{autoAlpha:1,duration:.5},.4);tl.to(W.sb,{autoAlpha:1,duration:.5},1.4);tl.to(W.ma,{autoAlpha:1,duration:.5},2.4);[W.mt,W.mt2,W.mt3].forEach((e,i)=>show(tl,e,3.2+i*1))},
tl=>{clear(tl,[W.l1,W.l2,W.life,W.tr,W.q1,W.q2]);show(tl,W.l1,.3);show(tl,W.l2,.3);tl.to(W.life,{autoAlpha:1,duration:.4},.6);W.tr.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.5},1+i*1.1));show(tl,W.q1,5.4);show(tl,W.q2,6.2)},
tl=>{clear(tl,[W.tl,W.win]);tl.to(W.tl,{autoAlpha:1,duration:.5},.3);tl.set(W.win,{autoAlpha:1,x:0,y:0},.6);[[0,0],[2*cs,0],[4*cs,0],[6*cs,0],[0,2*cs],[2*cs,2*cs]].forEach((p,i)=>tl.to(W.win,{x:p[0],y:p[1],duration:.45,ease:"power2.inOut"},1.2+i*.7));[W.tn,W.tn2,W.tn3,W.tn4].forEach((e,i)=>show(tl,e,1+i*1.2))},
tl=>{clear(tl,[W.os]);tl.to(W.os,{autoAlpha:1,duration:.5},.5);show(tl,W.o1,3.5);show(tl,W.o2,4.3)},
tl=>{clear(tl,[W.sp]);tl.to(W.sp,{autoAlpha:1,duration:.5},.5);[W.p1,W.p2,W.p3].forEach((e,i)=>show(tl,e,2.5+i*1))},
tl=>{clear(tl);[W.r1,W.r2,W.r3,W.r4,W.r5].forEach((e,i)=>show(tl,e,.4+i*.9))}
];
const cs=36,gx=150,gy=80;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is attention slow on long prompts?",h:"A huge table of scores",b:`<p>Attention compares every token with every other token. For a 4,096-token prompt that is <b>4,096 × 4,096 = 16.8 million</b> scores, about 33.5 MB per head per layer.</p><p>Most of the time goes into moving that table around, not into the maths.</p>`,k:"Attention builds a table that grows with the square of the length.",f:"Sizes assume 2 bytes per score, one head, one layer."},
{t:"Memories",tag:"STEP 1",q:"Where does the table go?",h:"A GPU has a big slow memory and a tiny fast one",b:`<p>Main GPU memory (<b>HBM</b>) is large but slower. On-chip memory (<b>SRAM</b>) is tiny but very fast and sits next to the compute.</p><p>Every trip between them costs time.</p>`,k:"Speed depends on how many trips go to the slow memory."},
{t:"Standard",tag:"STEP 2",q:"How many trips does normal attention make?",h:"The whole table goes there and back",b:`<p>Standard attention writes the scores to HBM, reads them back to apply <b>softmax</b>, writes the result, and reads it again to mix the values.</p><p>That is four trips with the entire table.</p>`,k:"Four large trips through slow memory, every time."},
{t:"Tiling",tag:"STEP 3",q:"Can we avoid writing the table?",h:"Work on small tiles inside SRAM",b:`<p><b>Tiling</b> means cutting the table into small blocks. Load one block into SRAM, finish all its work there, and move on.</p><p>The full table is never stored in main memory.</p>`,k:"Process tile by tile so the big table never exists."},
{t:"Softmax",tag:"STEP 4",q:"But softmax needs every score. How?",h:"Keep a running biggest value and sum",b:`<p>Softmax divides by a sum over a whole row. FlashAttention keeps the biggest score and the sum so far, and rescales them when a later tile has a bigger score.</p><p>With scores 2, 1, 3, 0 split in two tiles, it reaches the same sum as doing all four together.</p>`,k:"A running max and sum let tiles be combined exactly.",f:"Real kernels also carry the running weighted output; the idea is the same."},
{t:"Speed",tag:"STEP 5",q:"What does this buy us?",h:"Faster, exact and less memory",b:`<p>The paper reports 15% faster end-to-end training for BERT-large, 3 times for GPT-2, and 2.4 times on long-range tasks.</p><p>The answer is exact attention, and memory grows with length instead of length squared.</p>`,k:"Same result, fewer trips, faster.",f:"Speed-ups are the paper's own training results on its hardware. Yours will differ."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to our 4,096-token table?",h:"It was never written out",b:`<p>Tiles went through fast SRAM, softmax was joined by running values, and only the final output reached main memory.</p><p>The result equals standard attention.</p>`,k:"FlashAttention: exact attention with far fewer memory trips."}];
const LEARN=["Why the score table is big","Fast and slow GPU memory","Why standard attention is slow","How tiling avoids the table","How softmax works in tiles","What speed-up it brings"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It computes attention in small tiles so the big score table is never written to slow memory",1,"Right. Fewer memory trips, same answer."],["It skips the tokens that matter least",0,"No. It is exact, not approximate."],["It uses a smaller model",0,"No. The model is unchanged."]];

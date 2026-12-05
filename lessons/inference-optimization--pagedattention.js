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
/* Running example: a GPU with room for 8,192 tokens of KV cache, serving chat requests that each end up about 500 tokens long. Memory sizes are examples; the 2 to 4 times figure is the PagedAttention paper's. */
const CW=32,CX=44,COL=["#fde68a","#bcd4f7","#d7c3f0","#f6b9a0"];
const cellsRow=(g,x,y,n,fill,o={})=>{for(let i=0;i<n;i++)RC(g,x+i*CW+1,y,CW-2,34,fill,{stroke:EDGE,sw:o.sw||1.3,rx:4,a:o.a})};
function buildWorld(){resetWorld();
/* 0 problem */
W.mem=G();txt(W.mem,44,70,"KV cache memory: 64 blocks of 128 tokens = 8,192 tokens (example)",{fs:12.5,fill:MUTE,wt:600});
W.rows=[0,1,2,3].map(i=>{const g=G();const y=90+i*52;txt(g,300,y-4,"",{fs:1});cellsRow(g,CX,y,4,"#cfe5b4");cellsRow(g,CX+4*CW,y,12,"#fde9d6",{sw:1});txt(g,CX+6,y+22,"",{fs:1});return g});
W.rl=G();txt(W.rl,CX,300,"green: used, about 500 tokens",{fs:13,wt:700,fill:GOOD});txt(W.rl,CX,322,"pink: reserved for 2,048 tokens, never used",{fs:13,wt:700,fill:BAD});
W.r1=PL(300,370,"only 4 requests fit; the memory is 24 percent used",{fs:14,icon:"x",...BADP});
W.p0=TX(300,425,"The KV cache grows one token at a time, and nobody knows the final length.",{fs:13,fill:TXT,wt:600});W.p1=TX(300,449,"So each request reserves room for the longest possible answer.",{fs:13.5});
/* 1 gaps */
W.st=G();const seq=[["A",0,5,2,"#cfe5b4"],["free",5,2,0,"#fffaf3"],["B",7,5,4,"#cfe5b4"],["free",12,4,0,"#fffaf3"]];
seq.forEach(r=>{if(r[0]=="free"){cellsRow(W.st,CX+r[1]*CW,120,r[2],"#fffaf3");}else{cellsRow(W.st,CX+r[1]*CW,120,r[3],"#cfe5b4");cellsRow(W.st,CX+(r[1]+r[3])*CW,120,r[2]-r[3],"#fde9d6",{sw:1})}});
W.sl=G();txt(W.sl,CX+80,185,"request A",{fs:12.5,a:"middle",wt:700});txt(W.sl,CX+5*CW+32,185,"gap",{fs:12.5,a:"middle",fill:MUTE,wt:700});txt(W.sl,CX+9.5*CW,185,"request B",{fs:12.5,a:"middle",wt:700});txt(W.sl,CX+14*CW,185,"gap",{fs:12.5,a:"middle",fill:MUTE,wt:700});
W.nw=PL(300,245,"new request needs 5 blocks in a row",{fs:13.5,icon:"plus",fill:"#fde68a",stroke:"#b4561c"});
W.nx=PL(300,295,"6 blocks are free, but in gaps of 2 and 4: it cannot start",{fs:13,icon:"x",...BADP});
W.g1=TX(300,350,"Green: used. Pink: reserved, unused. White: free, but split into gaps.",{fs:12.5});W.g2=TX(300,378,"Wasted memory means fewer requests at once, so lower throughput.",{fs:13.5,fill:TXT,wt:600});W.g3=TX(300,402,"Fewer requests per GPU means a higher cost per token.",{fs:13.5});
/* 2 pages */
W.tb=G();txt(W.tb,60,70,"Request A: logical blocks",{fs:12.5,fill:MUTE,wt:600});txt(W.tb,60,230,"GPU memory: physical blocks",{fs:12.5,fill:MUTE,wt:600});
const LA=[5,1,6],LB=[2,7];
W.pb=[0,1,2,3,4,5,6,7].map(i=>{const g=G();const own=LA.indexOf(i)>=0?0:LB.indexOf(i)>=0?1:-1;RC(g,60+i*62,250,56,50,own<0?"#fffaf3":COL[own],{stroke:EDGE,sw:1.6,rx:6});txt(g,88+i*62,282,String(i),{fs:14,wt:700,a:"middle"});return g});
W.lb=LA.map((p,i)=>{const g=G();RC(g,60+i*62,90,56,44,COL[0],{stroke:EDGE,sw:1.6,rx:6});txt(g,88+i*62,118,"L"+i,{fs:13.5,wt:700,a:"middle"});LN(g,88+i*62,136,88+p*62,248,"#5c5248",{arrow:1,sw:1.6});return g});
W.tn=G();txt(W.tn,60+3*62+30,118,"block table: L0 to 5, L1 to 1, L2 to 6",{fs:12.5,wt:600});
W.t1=TX(300,350,"Cut the KV cache into small fixed blocks (for example 16 tokens each).",{fs:13,fill:TXT,wt:600});W.t2=TX(300,374,"A block table says where each of a request's blocks really is.",{fs:13.5});W.t3=TX(300,398,"Blocks need not sit side by side. Operating systems page memory the same way.",{fs:13});
/* 3 on demand */
W.od=PN(30,50,540,230,"Request A grows (blocks of 16 tokens)","layers");
W.ob=[0,1,2].map(i=>{const g=G();RC(g,70+i*150,120,130,50,"#fffaf3",{stroke:EDGE,sw:1.8,rx:8});const f=RC(g,70+i*150,120,0,50,COL[0],{rx:8});txt(g,135+i*150,108,"block "+(i+1),{fs:12.5,fill:MUTE,a:"middle",wt:600});return{g,f}});
W.otk=txt(W.od,50,215,"",{fs:15,wt:700});W.otw=txt(W.od,50,245,"",{fs:13,fill:MUTE});
W.o1=TX(300,330,"A new block is taken only when the last one is full.",{fs:14,fill:TXT,wt:600});W.o2=TX(300,354,"The most that can be wasted is part of one block per request.",{fs:13.5});W.o3=TX(300,378,"No more reserving for the longest answer.",{fs:13.5});
/* 4 sharing */
W.sh=G();txt(W.sh,60,30,"Two requests with the same system prompt",{fs:12.5,fill:MUTE,wt:600});
const SA=[5,1,6],SB=[5,1,2];
W.sp=[0,1,2,3,4,5,6,7].map(i=>{const g=G();const sh=(i==5||i==1);RC(g,60+i*62,150,56,50,sh?"#cfe5b4":(i==6?COL[0]:i==2?COL[1]:"#fffaf3"),{stroke:sh?GOOD:EDGE,sw:sh?2.6:1.6,rx:6});txt(g,88+i*62,182,String(i),{fs:14,wt:700,a:"middle"});return g});
W.sa=[["A",SA,60,COL[0]],["B",SB,60+0,COL[1]]].map((r,k)=>{const g=G();const y=k?250:70;r[1].forEach((p,i)=>{RC(g,150+i*62,y,56,40,r[3],{stroke:EDGE,sw:1.6,rx:6});txt(g,178+i*62,y+26,"L"+i,{fs:13,wt:700,a:"middle"});LN(g,178+i*62,k?y:y+42,88+p*62,k?202:148,p==5||p==1?GOOD:"#5c5248",{arrow:1,sw:p==5||p==1?2.4:1.4})});txt(g,126,y+26,r[0],{fs:15,wt:700,a:"end"});return g});
W.sk=PL(300,335,"blocks 5 and 1 are stored once and shared",{fs:13.5,icon:"copy",...OKP});
W.h1=TX(300,385,"Both block tables point to the same physical blocks.",{fs:13.5,fill:TXT,wt:600});W.h2=TX(300,409,"If one request later changes a shared block, it gets its own copy first.",{fs:13});
/* 5 result */
W.rs=PN(30,50,540,230,"Requests that fit in the same memory (example)","bar-chart-3");
[["Reserve the maximum",4,"#c2410c"],["Pages (500 tokens = 32 blocks of 16)",16,"#3f7a22"]].forEach((r,i)=>{const y=118+i*70;txt(W.rs,50,y,r[0],{fs:13.5,wt:700});W.rs["b"+i]=RC(W.rs,50,y+12,0,26,r[2],{rx:6});W.rs["w"+i]=r[1]*30;W.rs["n"+i]=txt(W.rs,50+r[1]*30+10,y+31,"",{fs:15,wt:700})});
W.q1=TX(300,330,"8,192 tokens divided by about 512 per request gives 16 requests.",{fs:13.5,fill:TXT,wt:600});W.q2=TX(300,354,"More requests at once means higher throughput. The vLLM paper reports",{fs:13.5});W.q3=TX(300,376,"2 to 4 times the throughput of earlier systems at similar latency.",{fs:13.5});
/* 6 recap */
W.r=[["KV cache grows, final length unknown","message-square",INP],["old way: reserve the maximum, waste and gaps","x",BADP],["PagedAttention: fixed blocks plus a block table","layout-grid",{fill:"#dbe7ff",stroke:EDGE}],["blocks taken on demand, shared when equal","copy",{fill:"#dbe7ff",stroke:EDGE}],["4 requests became 16 in the same memory","check",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:13,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{tl.to(W.mem,{autoAlpha:1,duration:.4},.3);W.rows.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.6+i*.4));tl.to(W.rl,{autoAlpha:1,duration:.4},2.4);show(tl,W.r1,3.2);show(tl,W.p0,4);show(tl,W.p1,4.7)},
tl=>{clear(tl,[W.st,W.sl,W.nw,W.nx,W.g1,W.g2,W.g3]);tl.to(W.st,{autoAlpha:1,duration:.5},.3);tl.to(W.sl,{autoAlpha:1,duration:.4},.8);show(tl,W.nw,1.6);show(tl,W.nx,2.6);[W.g1,W.g2,W.g3].forEach((e,i)=>show(tl,e,3.4+i*.7))},
tl=>{clear(tl,[W.tb,W.pb,W.lb,W.tn,W.t1,W.t2,W.t3]);tl.to(W.tb,{autoAlpha:1,duration:.4},.3);W.pb.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.25},.5+i*.08));W.lb.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},1.5+i*.6));[W.t1,W.t2,W.t3].forEach((e,i)=>show(tl,e,3.4+i*.7))},
tl=>{clear(tl,[W.od,W.ob.map(b=>[b.g]),W.otk,W.otw,W.o1,W.o2,W.o3]);tl.to(W.od,{autoAlpha:1,duration:.5},.3);W.ob.forEach(b=>tl.to(b.g,{autoAlpha:1,duration:.3},.6));
tl.to(W.ob[0].f,{attr:{width:130},duration:.8},1);tl.to(W.ob[1].f,{attr:{width:130},duration:.8},1.9);tl.to(W.ob[2].f,{attr:{width:65},duration:.5},2.8);count(tl,W.otk,0,40,1,2.3,v=>"A has "+Math.round(v)+" tokens");count(tl,W.otw,0,1,3.4,.1,v=>"3 blocks taken (48 slots), 8 slots unused");[W.o1,W.o2,W.o3].forEach((e,i)=>show(tl,e,3.6+i*.7))},
tl=>{clear(tl,[W.sh,W.sp,W.sa,W.sk,W.h1,W.h2]);tl.to(W.sh,{autoAlpha:1,duration:.4},.3);W.sp.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.25},.4+i*.08));W.sa.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},1.4+i*.6));show(tl,W.sk,2.8);show(tl,W.h1,3.4);show(tl,W.h2,4.1)},
tl=>{clear(tl,[W.rs,W.q1,W.q2,W.q3]);tl.to(W.rs,{autoAlpha:1,duration:.5},.3);[0,1].forEach(i=>{tl.to(W.rs["b"+i],{attr:{width:W.rs["w"+i]},duration:.8},.8+i*.8);count(tl,W.rs["n"+i],0,[4,16][i],.8+i*.8,.8,v=>String(Math.round(v)))});[W.q1,W.q2,W.q3].forEach((e,i)=>show(tl,e,2.6+i*.7))},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why do GPUs serve so few requests at once?",h:"Memory is reserved for answers that never come",b:`<p>Each request has a KV cache, the stored keys and values it reuses at every new token (covered in KV cache). It grows token by token, and nobody knows the final length.</p><p>So the system reserves room for the longest possible answer, 2,048 tokens. Our requests really use about 500.</p>`,k:"Reserving the maximum wastes most of the memory.",f:"Sizes are examples: 8,192 tokens of cache space, 4 requests reserved, about 500 used each (24 percent)."},
{t:"Gaps",tag:"STEP 1",q:"Is reserving the only waste?",h:"Free memory splits into gaps",b:`<p>When requests finish, they leave holes. Six blocks are free, but in gaps of 2 and 4, so a request that needs 5 blocks in a row cannot start.</p><p>The memory is there but unusable, so fewer requests run together and each token costs more.</p>`,k:"Reserved-but-unused space and scattered gaps both limit the batch.",f:"The block counts are an example."},
{t:"Pages",tag:"STEP 2",q:"How can memory be used without needing a run of free space?",h:"Cut the cache into blocks with a table",b:`<p><b>PagedAttention</b> splits the KV cache into small fixed blocks, for example 16 tokens each. A <b>block table</b> records where each of a request's blocks is.</p><p>Blocks can sit anywhere, just as an operating system pages memory.</p>`,k:"Any free block will do, so gaps stop mattering.",f:"Pictured blocks are far larger than a real 16-token block."},
{t:"On demand",tag:"STEP 3",q:"How many blocks does a request take?",h:"Only as many as it has filled",b:`<p>A new block is taken only when the last one is full. A request of 40 tokens holds 3 blocks of 16, with 8 slots unused in the last.</p><p>At most part of one block per request is wasted.</p>`,k:"Waste shrinks from thousands of tokens to under one block.",f:"Block size 16 is a common example, and it is a tunable setting."},
{t:"Sharing",tag:"STEP 4",q:"What if two requests start with the same text?",h:"Point both tables at the same blocks",b:`<p>Two requests share the same system prompt. Their block tables point to the same physical blocks, so those blocks are stored once.</p><p>If one request later needs to change a shared block, it first gets its own copy.</p>`,k:"Equal text can share cache memory."},
{t:"Result",tag:"STEP 5",q:"What does this buy us?",h:"More requests in the same memory",b:`<p>In our example, 8,192 tokens divided by about 512 per request gives 16 requests instead of 4.</p><p>The vLLM paper, which introduced PagedAttention, reports 2 to 4 times the throughput of earlier systems at similar latency.</p>`,k:"Better memory use turns into more requests per GPU.",f:"The 4 and 16 are example arithmetic; the 2 to 4 times is the paper's measured range on its tests."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to our wasted memory?",h:"It went to more requests",b:`<p>The cache is cut into blocks, taken on demand, found through a block table and shared when equal.</p><p>The same GPU memory now holds 16 requests instead of 4.</p>`,k:"PagedAttention: cache memory managed in pages."}];
const LEARN=["Why the KV cache is wasted","Why gaps hurt","What blocks and the block table do","How on-demand blocks cut waste","How blocks are shared","What throughput it brings"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It stores the KV cache in small blocks found through a table, so little memory is wasted",1,"Right. More requests fit at once."],["It makes the model smaller",0,"No. The model is unchanged."],["It skips tokens that matter less",0,"No. The attention result is the same."]];

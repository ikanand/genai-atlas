const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c";
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},OK={fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:BADBG,stroke:BAD,tc:BAD,ic:BAD},WARN={fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG};
const G=[];
const add=(i,...es)=>{(G[i]=G[i]||[]).push(...es.flat());return es[0]};
const at=(g,x,y)=>{S(g,{x,y});g._p=[x,y];return g};
const note=(i,x,y,lines,o={})=>lines.forEach((s,k)=>add(i,txt(svg,x,y+k*22,s,{fs:13,fill:MUTE,a:"middle",...o})));
const show=(tl,i,gap=.4,t0=.6)=>{if(i>0)out(tl,G.slice(0,i).flat(),0,.4);G[i].forEach((e,j)=>inn(tl,e,t0+j*gap,e._p?{x:e._p[0],y0:e._p[1]}:{}))};
/* Running example: an invented company "Acme" and its quarterly reports. The gain figures in step 4 are from one published vendor test. */
const TX="The company's revenue grew by 3% over the previous quarter.";
const cc=(i,x,y,w,ctx,body,o={})=>{const g=mk("g",{},svg);mk("rect",{x,y,width:w,height:ctx?62:44,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":1.7},g);if(ctx){txt(g,x+14,y+24,ctx,{fs:12,fill:"#1d4ed8",wt:600});txt(g,x+14,y+48,body,{fs:12})}else txt(g,x+14,y+27,body,{fs:12});add(i,g);return g};
function buildWorld(){resetWorld();G.length=0;
/* 0 problem */
add(0,ck(svg,50,24,500,40,"Question: What was Acme's revenue growth in Q2 2023?",{fill:AMBER,stroke:ORG,fs:12.5}));
[["Acme report, Q2 2023"],["Orbit report, Q2 2023"],["Acme report, Q1 2023"]].forEach((r,i)=>{const y=100+i*86;cc(0,40,y,520,"",TX);add(0,txt(svg,54,y+62,"came from: "+r[0]+" (not in the text)",{fs:12,fill:MUTE}))});
add(0,at(pill(svg,"to the search, all three chunks look the same",{fs:13.5,icon:"x",...NO}),300,380));
note(0,300,430,["Cutting a document into chunks removed 'who' and 'when'.","The chunk says 'the company' and 'the previous quarter'."],{fs:13});
/* 1 idea */
add(1,txt(svg,40,48,"Chunk as cut from the report",{fs:12.5,fill:MUTE,wt:600}));cc(1,40,60,520,"",TX);
add(1,arrow(svg,300,118,300,176));add(1,at(pill(svg,"write a short context and put it in front",{fs:13.5,icon:"plus",...DK}),300,148));
add(1,txt(svg,40,214,"Chunk that is embedded and indexed",{fs:12.5,fill:MUTE,wt:600}));cc(1,40,226,520,"This chunk is from Acme's Q2 2023 report, revenue section.",TX,{fill:GB,stroke:GOOD});
note(1,300,340,["The blue sentence is the context. It is stored with the chunk","and embedded together with it, so the vector now knows","which company and which quarter."],{fs:13});
/* 2 generate */
add(2,ck(svg,30,50,200,56,"whole document",{fs:13,fill:"#fffdf8"}),ck(svg,30,128,200,56,"one chunk",{fs:13,fill:"#fffdf8"}));
add(2,arrow(svg,232,78,276,112),arrow(svg,232,156,276,128));
add(2,at(pill(svg,"LLM",{fs:15,icon:"brain",...DK}),316,120));
add(2,arrow(svg,350,120,392,120));
add(2,ck(svg,396,82,170,76,"short context",{fs:13,fill:BLUE}));
add(2,arrow(svg,480,160,480,226));
add(2,at(pill(svg,"embed: context + chunk",{fs:13.5,icon:"hash",...OK}),400,252));add(2,at(pill(svg,"also keyword index",{fs:13,icon:"search",fill:BLUE}),400,300));
add(2,at(pill(svg,"repeat for every chunk",{fs:13.5,icon:"repeat",...WARN}),150,276));
note(2,300,370,["The context is usually 50 to 100 tokens. The instruction is roughly:","'Here is the whole document and a chunk. Write a short context","that places this chunk in the document.' Keyword search can use it too."],{fs:12.5});
/* 3 cost */
W.cs=mk("g",{},svg);
txt(W.cs,40,40,"Without caching: read the 8,000-token document 10 times",{fs:13,wt:700});
txt(W.cs,40,214,"With prompt caching: full price once, then a cheaper cached read",{fs:13,wt:700});
W.sq=[];for(let r=0;r<2;r++)for(let k=0;k<10;k++){const x=40+k*52,y=60+r*174;const full=r==0||k==0;const e=mk("rect",{x,y,width:44,height:60,rx:7,fill:full?"#4b4339":"#cfe5b4",stroke:full?EDGE:GOOD,"stroke-width":1.6},W.cs);txt(W.cs,x+22,y+36,full?"8k":"8k",{fs:13,a:"middle",wt:700,fill:full?"#fffaf3":"#2c4a17"});}
txt(W.cs,40,148,"10 chunks x 8,000 tokens = 80,000 tokens at full price",{fs:12.5,fill:MUTE});
txt(W.cs,40,322,"8,000 tokens at full price + 9 x 8,000 at the cached price",{fs:12.5,fill:MUTE});
add(3,W.cs);
add(3,at(pill(svg,"one-time cost at indexing, not per question",{fs:13.5,icon:"coins",...WARN}),300,390));
note(3,300,436,["The vendor who published this method estimated about $1.02 per million","document tokens with caching, under its own sizes and prices.","Check current prices; it is an estimate, not a promise."],{fs:12.5});
/* 4 gains */
W.gn=mk("g",{},svg);txt(W.gn,40,40,"Chunks that missed the right answer in the top 20 (lower is better)",{fs:12.5,fill:MUTE,wt:600});
W.gb=[["plain embeddings",5.7,"#c9b99c"],["+ context",3.7,"#a8c8ee"],["+ context, keyword search",2.9,"#7fae6a"],["+ context, keyword, reranking",1.9,GOOD]].map((r,i)=>{const y=70+i*66;txt(W.gn,40,y+14,r[0],{fs:13.5,wt:700});mk("rect",{x:40,y:y+24,width:430,height:24,rx:6,fill:"#e8dfd2"},W.gn);const f=mk("rect",{x:40,y:y+24,width:0,height:24,rx:6,fill:r[2]},W.gn);const t=txt(W.gn,560,y+43,"0",{fs:15,wt:700,a:"end"});return{f,t,v:r[1]}});add(4,W.gn);
add(4,at(pill(svg,"35% fewer misses, then 49%, then 67%",{fs:13.5,icon:"trending-down",...OK}),300,376));
note(4,300,420,["Averages over codebases, fiction, arXiv and science papers,","from one vendor's tests. Your data may differ."],{fs:12.5});
/* 5 limits */
[["flask-conical","Measure on your data","The published gains are averages from one test set. Run your own questions with and without context."],["coins","Extra work at indexing","One model call per chunk, repeated when a document changes."],["triangle-alert","The context can be wrong","A model wrote it. Read a sample before you trust it."]].forEach((r,i)=>{const y=40+i*126;const g=mk("g",{},svg);box(g,40,y,520,108,{flat:1,fill:"#fffdf8"});const c=mk("circle",{cx:80,cy:y+54,r:22,fill:PAPER,stroke:EDGE,"stroke-width":2},g);const ic=iconEl(r[0],22);ic.setAttribute("x",69);ic.setAttribute("y",y+43);g.appendChild(ic);txt(g,120,y+34,r[1],{fs:14.5,wt:700});
const w=r[2].split(" ");let L=[""],k=0;w.forEach(x=>{if((L[k]+" "+x).length>44){k++;L[k]=""}L[k]=(L[k]+" "+x).trim()});L.forEach((l,j)=>txt(g,120,y+58+j*20,l,{fs:12.5}));add(5,g)});
/* 6 solved */
add(6,ck(svg,50,24,500,40,"Question: What was Acme's revenue growth in Q2 2023?",{fill:AMBER,stroke:ORG,fs:12.5}));
add(6,at(pill(svg,"1st",{fs:13,...OK}),30,128));cc(6,60,100,500,"Acme report, Q2 2023, revenue section.",TX,{fill:GB,stroke:GOOD});
add(6,at(pill(svg,"2nd",{fs:13}),30,214));cc(6,60,186,500,"Acme report, Q1 2023, revenue section.",TX);
add(6,at(pill(svg,"3rd",{fs:13}),30,300));cc(6,60,272,500,"Orbit report, Q2 2023, revenue section.",TX);
add(6,at(pill(svg,"the right Acme quarter ranks first",{fs:14,icon:"circle-check",...OK}),300,392));
note(6,300,440,["Same words in the chunk, but the added context","lets the search tell the three reports apart."],{fs:13});
hid(G.flat());
}
const STEPS=[
tl=>{show(tl,0,.5,.3)},
tl=>{show(tl,1,.5)},
tl=>{show(tl,2,.4)},
tl=>{show(tl,3,.5)},
tl=>{show(tl,4,.5);W.gb.forEach((r,i)=>{tl.to(r.f,{attr:{width:430*r.v/6},duration:.7,ease:"power2.out"},1.0+i*.5);count(tl,r.t,0,r.v,1.0+i*.5,.7,v=>v.toFixed(1)+"%")})},
tl=>{show(tl,5,.5)},
tl=>{show(tl,6,.45)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does a chunk lose track of where it came from?",h:"A chunk may not say who or when",b:`<p>Acme's quarterly reports are cut into chunks. One chunk says <b>"The company's revenue grew by 3% over the previous quarter."</b></p><p>Which company? Which quarter? A user asks about Acme in Q2 2023, but chunks from other reports look the same.</p>`,k:"Cutting a document into chunks removes the context around each chunk.",f:"Acme, Orbit and their reports are invented."},
{t:"Idea",tag:"STEP 1",q:"How do we put the missing context back?",h:"Add a short context before embedding",b:`<p>Write one or two sentences that say where the chunk comes from, and put them in front of the chunk.</p><p>The combined text is what gets embedded and indexed. The vector now carries the company and the quarter.</p>`,k:"Embed the chunk together with a note about where it came from."},
{t:"Generate",tag:"STEP 2",q:"Who writes the context?",h:"An LLM reads the document and the chunk",b:`<p>For every chunk, an LLM gets the whole document and that chunk, and writes the short context. Typical length is 50 to 100 tokens.</p><p>The context is also fed to the keyword index (BM25, covered in Keyword search), so both kinds of search benefit.</p>`,k:"One LLM call per chunk, done once at indexing time."},
{t:"Cost",tag:"STEP 3",q:"Does this get expensive?",h:"The whole document is read once per chunk",b:`<p>For a document with 10 chunks, the model reads the whole document 10 times. With an 8,000-token document that is 80,000 tokens.</p><p><b>Prompt caching</b> (covered earlier) stores the document after the first read, so the other 9 reads are cheaper.</p>`,k:"Use prompt caching to make the repeated document read cheap.",f:"Document and chunk sizes are examples. The vendor's own estimate is cited in the picture; prices change."},
{t:"Gains",tag:"STEP 4",q:"Is it worth it?",h:"Fewer misses in one published test",b:`<p>Anthropic, who published the method, measured how often the right chunk was missing from the top 20 results. Context alone cut misses by 35%, from 5.7% to 3.7%.</p><p>With keyword search it was 49% (2.9%), and with reranking too, 67% (1.9%).</p>`,k:"In that test, adding context helped most when combined with keyword search and reranking.",f:"Figures are from one vendor's September 2024 write-up, averaged over their test sets. Verify on your own data before relying on them."},
{t:"Limits",tag:"STEP 5",q:"What should I watch?",h:"Measure it and check the context",b:`<p>Averages from someone else's test do not guarantee your result, so compare with and without context on your own questions.</p><p>It also adds indexing work, and a model may write a wrong context, so read a sample.</p>`,k:"Treat it as an upgrade to test, not a default."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to our question?",h:"The right quarter ranks first",b:`<p>Each chunk now starts with a note such as "Acme report, Q2 2023, revenue section". The same sentence in three reports is now three different vectors.</p><p>The search puts the Acme Q2 2023 chunk first.</p>`,k:"A chunk plus its context can be told apart from look-alikes."}];
const LEARN=["Why chunks lose context","Prepending a context","How it is generated","Cost and caching","Gains reported","Limits"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The chunk text is the same in several reports, so the vectors look alike",1,"Right. Without context, the search cannot tell them apart."],["The embedding model cannot read numbers",0,"No. The problem is missing context, not numbers."],["Chunks are always too short",0,"No. Length is not the issue; where the chunk came from is."]];

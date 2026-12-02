let ALL=[];const R=e=>(ALL.push(e),e);
const T=(p,x,y,s,fs,o)=>{const e=txt(p,x,y,s,{fs:fs||13,a:"middle",...(o||{})});return p===svg?R(e):e};
const L=(p,x,y,s,fs,o)=>{const e=txt(p,x,y,s,{fs:fs||13,...(o||{})});return p===svg?R(e):e};
const G=()=>R(mk("g",{},svg));
const CARD=(x,y,w,h,o)=>{const g=G();box(g,x,y,w,h,o);return g};
const P=(s,x,y,o)=>{const g=R(pill(svg,s,o));S(g,{x,y});return g};
const AR=(x1,y1,x2,y2,o)=>R(arrow(svg,x1,y1,x2,y2,o));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:AMBER,stroke:BAD,tc:BAD,ic:BAD},NT={fill:AMBER,stroke:"#b4561c",tc:"#7a3410"},MD={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"};
const PANEL=(x,y,w,h,ti,ic,o)=>R(panel(svg,x,y,w,h,ti,ic,o));
const IC=(g,name,x,y,s)=>{const e=iconEl(name,s||18);e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("color",TXT);g.appendChild(e);return e};
const TILE=(x,y,w,h,label,sub,icon,fill)=>{const g=CARD(x,y,w,h,{fill:fill||PAPER});IC(g,icon,x+10,y+10,20);L(g,x+38,y+27,label,14,{wt:700});L(g,x+12,y+h-14,sub,12,{fill:MUTE});return g};
const BAR=(g,x,y,w,h,fill)=>mk("rect",{x,y,width:w,height:h,rx:5,fill:fill||"#e8dfd2"},g);
/* Running example: the question "How many paid leave days do I get?" Scores, sizes and page numbers are examples. */
const CH=[["Annual leave: staff get 28 days a year",.82],["Carry over up to 5 unused days",.64],["Sick leave: see section 4",.58],["Office kitchen opening hours",.12],["Expense claims: 30 day limit",.09]];
function buildWorld(){resetWorld();ALL=[];
/* 0 problem */
W.q=P("How many paid leave days do I get?",300,60,{fs:15,icon:"message-square",fill:"#fde68a",stroke:"#b4561c"});
W.a1=AR(300,84,300,196);W.llm=P("LLM",300,225,{fs:20,w:60,icon:"brain",...MD});
W.a2=AR(300,254,300,320);W.guess=P("Probably 20 days",300,350,{fs:17,icon:"x",...NO});
W.g1=T(svg,300,430,"It learned from public text.",14,{fill:MUTE});W.g2=T(svg,300,454,"Our handbook was never part of it.",14,{fill:MUTE});W.g3=T(svg,300,478,"So it can only guess.",14,{fill:MUTE});
/* 1 too big */
W.win=CARD(40,150,520,300,{});L(W.win,60,184,"Size of text (example numbers)",12,{fill:MUTE,wt:600});
L(W.win,60,226,"What fits in one prompt",14,{wt:700});BAR(W.win,60,240,150,22,"#8fb979");L(W.win,220,257,"limit",13,{fill:MUTE});
L(W.win,60,306,"Whole handbook, 400 pages",14,{wt:700});BAR(W.win,60,320,480,22,"#e0b052");mk("rect",{x:60,y:320,width:150,height:22,rx:5,fill:"#8fb979",opacity:.0},W.win);
L(W.win,60,382,"Pages that answer this question",14,{wt:700});BAR(W.win,60,396,12,22,GOOD);L(W.win,84,413,"1 page",13,{fill:MUTE});
W.lim=G();[[236,268],[314,348]].forEach(r=>mk("line",{x1:210,y1:r[0],x2:210,y2:r[1],stroke:BAD,"stroke-width":2.4,"stroke-dasharray":"5 4"},W.lim));
W.big1=T(svg,300,490,"Too big to paste, slow and costly to send each time.",13.5,{fill:MUTE});
W.idea=P("RAG: look up the right pieces first",300,540,{fs:15,icon:"search",...OK});
/* 2 ingestion */
W.h2=T(svg,300,110,"INGESTION: prepare the knowledge ahead of time",13,{fill:MUTE,wt:700});
const ti=[["Documents","files and wikis","file-text",30,150],["Extract","text from files","scissors",225,150],["Clean","drop junk, dupes","sparkles",420,150],["Chunk","cut into pieces","scissors",420,290],["Embed","text to vectors","rows-3",225,290],["Index","store for search","database",30,290]];
W.ti=ti.map(r=>TILE(r[3],r[4],150,64,r[0],r[1],r[2],r[0]==="Index"?GREENBG:PAPER));
W.ia=[AR(180,182,222,182),AR(375,182,417,182),AR(495,214,495,288),AR(420,322,378,322),AR(225,322,183,322)];
W.i1=T(svg,300,410,"It runs before any question, and again when a document changes.",13.5,{fill:MUTE});W.i2=T(svg,300,436,"Each stage has its own lesson in this chapter.",13.5,{fill:MUTE});
/* 3 query */
W.qq=P("How many paid leave days do I get?",300,40,{fs:14,icon:"message-square",fill:"#fde68a",stroke:"#b4561c"});
W.qa=AR(300,62,300,92);W.qe=P("question to vector",300,112,{fs:14,icon:"rows-3"});W.qb=AR(300,134,300,168);
W.idx=PANEL(40,170,520,236,"Index: chunks and closeness","database");
W.rows=CH.map((c,i)=>{const g=mk("g",{},W.idx);const y=226+i*38;const top=i<3;if(top)mk("rect",{x:50,y:y-17,width:500,height:32,rx:7,fill:GREENBG,stroke:GOOD,"stroke-width":1.4},g);L(g,60,y+4,c[0],13,{fill:top?TXT:MUTE,wt:top?700:500});BAR(g,420,y-7,80,14);const f=mk("rect",{x:420,y:y-7,width:0,height:14,rx:5,fill:top?GOOD:"#b8afa3"},g);const s=txt(g,545,y+4,"0.00",{fs:13,wt:700,a:"end",fill:top?GOOD:MUTE});return{g,f,s,v:c[1]}});
W.top3=P("top 3 chunks go forward",300,448,{fs:14,icon:"circle-check",...OK});W.q3=T(svg,300,490,"Closeness scores are example numbers.",12.5,{fill:MUTE});
/* 4 prompt */
W.pr=PANEL(40,50,520,376,"Prompt sent to the model","message-square");
mk("rect",{x:56,y:104,width:488,height:76,rx:8,fill:AMBER,stroke:"#b4561c","stroke-width":1.4},W.pr);L(W.pr,70,124,"RULES",12,{wt:700,fill:"#7a3410"});L(W.pr,70,146,"Answer only from the context below.",13);L(W.pr,70,166,"If it is not there, say so. Cite like [1].",13);
mk("rect",{x:56,y:190,width:488,height:120,rx:8,fill:GREENBG,stroke:GOOD,"stroke-width":1.4},W.pr);L(W.pr,70,210,"CONTEXT (the 3 chunks)",12,{wt:700,fill:"#2c4a17"});L(W.pr,70,236,"[1] Annual leave: staff get 28 days a year",13);L(W.pr,70,260,"[2] Carry over up to 5 unused days",13);L(W.pr,70,284,"[3] Sick leave: see section 4",13);
mk("rect",{x:56,y:320,width:488,height:86,rx:8,fill:"#fde68a",stroke:"#b4561c","stroke-width":1.4},W.pr);L(W.pr,70,340,"QUESTION",12,{wt:700,fill:"#7a3410"});L(W.pr,70,372,"How many paid leave days do I get?",14,{wt:700});
W.g4=T(svg,300,470,"Grounding: the answer is tied to text we can point to.",13.5,{fill:MUTE});W.g5=T(svg,300,496,"Send a few good chunks: models can overlook the middle of a long context.",12.5,{fill:MUTE});
/* 5 answer */
W.pp=P("prompt with 3 chunks",300,45,{fs:14,icon:"message-square"});W.pa=AR(300,68,300,104);W.m5=P("LLM",300,132,{fs:18,w:50,icon:"brain",...MD});W.pb=AR(300,158,300,196);
W.ans=CARD(50,200,500,104,{});L(W.ans,68,226,"answer",12,{fill:MUTE,wt:600});L(W.ans,68,260,"Staff get 28 days of paid leave",18,{wt:700});L(W.ans,68,288,"per year [1].",18,{wt:700});
W.src=CARD(50,330,500,100,{fill:GREENBG});L(W.src,68,356,"sources",12,{fill:MUTE,wt:600});L(W.src,68,386,"[1] Staff Handbook, Leave policy, p. 12",14,{wt:600});L(W.src,68,410,"(example source)",12,{fill:MUTE});
W.chk=P("the reader can open [1] and check",300,480,{fs:14,icon:"circle-check",...OK});
/* 6 recap */
W.r1=T(svg,300,100,"AHEAD OF TIME",13,{fill:MUTE,wt:700});W.r2=T(svg,300,290,"WHEN A QUESTION ARRIVES",13,{fill:MUTE,wt:700});
const rr=(arr,y,o)=>arr.map((s,i)=>P(s,[75,225,375,525][i],y,{fs:13,...o}));
W.ra=rr(["documents","chunks","vectors","index"],160,{fill:PAPER});W.rb=rr(["question","search","prompt","answer"],350,{fill:"#cfe5b4",stroke:GOOD});
W.rar=[0,1,2].map(i=>AR(75+150*i+52,160,75+150*i+98,160));W.rbr=[0,1,2].map(i=>AR(75+150*i+48,350,75+150*i+102,350));
W.rd=AR(525,190,525,320,{dash:true});
W.rc=P("RAG: look up first, answer from what was found, cite it",300,480,{fs:13.5,icon:"sparkles",...OK});
hid(ALL);}
const STEPS=[
tl=>{inn(tl,W.q,.3,{y0:60});draw(tl,W.a1,1,.7);tl.to(W.llm,{autoAlpha:1,duration:.5},1.4);draw(tl,W.a2,2.2,.7);inn(tl,W.guess,3,{y0:350});[W.g1,W.g2,W.g3].forEach((e,i)=>inn(tl,e,4+i*.7))},
tl=>{out(tl,[W.a1,W.a2,W.llm,W.guess,W.g1,W.g2,W.g3,W.q],0,.4);tl.to(W.win,{autoAlpha:1,duration:.5},.6);tl.to(W.lim,{autoAlpha:1,duration:.3},1.4);inn(tl,W.big1,3.2);inn(tl,W.idea,5,{y0:540})},
tl=>{out(tl,[W.win,W.lim,W.big1,W.idea],0,.4);inn(tl,W.h2,.5,{y0:0});W.ti.forEach((g,i)=>{inn(tl,g,1+i*.9);if(i<5)tl.to(W.ia[i],{autoAlpha:1,duration:.4},1.5+i*.9)});inn(tl,W.i1,6.6);inn(tl,W.i2,7.1)},
tl=>{out(tl,[W.h2,...W.ti,...W.ia,W.i1,W.i2],0,.4);inn(tl,W.qq,.5,{y0:40});draw(tl,W.qa,1.1,.4);inn(tl,W.qe,1.5,{y0:112});draw(tl,W.qb,2.1,.4);tl.to(W.idx,{autoAlpha:1,duration:.5},2.4);
W.rows.forEach((r,i)=>{const at=3+i*.5;tl.to(r.f,{attr:{width:80*r.v},duration:.6},at);count(tl,r.s,0,r.v,at,.6,v=>v.toFixed(2))});inn(tl,W.top3,5.8,{y0:448});inn(tl,W.q3,6.3)},
tl=>{out(tl,[W.qq,W.qa,W.qe,W.qb,W.idx,W.top3,W.q3],0,.4);tl.to(W.pr,{autoAlpha:1,duration:.5},.5);inn(tl,W.g4,3);inn(tl,W.g5,3.6)},
tl=>{out(tl,[W.pr,W.g4,W.g5],0,.4);inn(tl,W.pp,.5,{y0:45});draw(tl,W.pa,1,.4);tl.to(W.m5,{autoAlpha:1,duration:.4},1.4);draw(tl,W.pb,1.9,.4);inn(tl,W.ans,2.5);inn(tl,W.src,4);inn(tl,W.chk,5.5,{y0:480})},
tl=>{out(tl,[W.pp,W.pa,W.m5,W.pb,W.ans,W.src,W.chk],0,.4);inn(tl,W.r1,.5,{y0:0});W.ra.forEach((p,i)=>{inn(tl,p,.8+i*.4,{y0:160});if(i<3)tl.to(W.rar[i],{autoAlpha:1,duration:.3},1.1+i*.4)});inn(tl,W.r2,3);W.rb.forEach((p,i)=>{inn(tl,p,3.3+i*.4,{y0:350});if(i<3)tl.to(W.rbr[i],{autoAlpha:1,duration:.3},3.6+i*.4)});tl.to(W.rd,{autoAlpha:1,duration:.5},5.4);inn(tl,W.rc,6,{y0:480})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why can't the model just answer?",h:"The model has never seen our handbook",b:`<p>You ask <b>"How many paid leave days do I get?"</b> The model answers with a guess, about 20 days.</p><p>It learned from public text. Your company handbook was never part of it, so it cannot know the real number.</p>`,k:"A model only knows what it learned or what is in the prompt.",f:"The guess of 20 days is an example."},
{t:"Too big",tag:"STEP 1",q:"Can we paste the whole handbook into the prompt?",h:"The handbook is too big to paste",b:`<p>A prompt has a size limit, the <b>context window</b>: the most text a model reads at once. A real handbook can be hundreds of pages, and sending all of it every time is slow and costly.</p><p>Only a page or two matters for this question. So <b>look up</b> the right pieces first. This idea is <b>RAG</b>, retrieval-augmented generation.</p>`,k:"RAG: retrieve the right pieces, then generate the answer from them.",f:"Sizes are examples. The name comes from a 2020 paper (see Papers)."},
{t:"Ingestion",tag:"STEP 2",q:"How do the pieces get ready for lookup?",h:"Ingestion: prepare the knowledge ahead of time",b:`<p>Before any question, a pipeline reads the documents, <b>extracts</b> the text, <b>cleans</b> it and cuts it into small <b>chunks</b>. Each chunk becomes a vector (an embedding) stored in a vector index.</p><p>It runs again whenever a document changes.</p>`,k:"Ingestion builds a searchable index of chunks, before any question."},
{t:"Query",tag:"STEP 3",q:"What happens when the question arrives?",h:"Query: find the closest chunks",b:`<p>The question becomes a vector with the same embedding model. The index returns the chunks whose vectors are closest in meaning.</p><p>We keep the top 3. The kitchen hours and expense rules score low and stay out.</p>`,k:"Use the same embedding model for chunks and question, and keep the top few.",f:"Scores are example closeness values."},
{t:"Grounding",tag:"STEP 4",q:"How does the model use the chunks?",h:"Grounding: put the chunks in the prompt",b:`<p>We build one prompt with three parts: <b>rules</b>, the <b>context</b> (the chunks) and the <b>question</b>. The rules say: answer only from the context, and cite.</p><p>This is <b>grounding</b>: the answer is tied to text we can point to.</p>`,k:"Rules, retrieved context, question: that is the whole prompt.",f:"Models can overlook text in the middle of a long context (see the Lost in the Middle paper), so send a few good chunks, not many."},
{t:"Citations",tag:"STEP 5",q:"What does the reader get?",h:"An answer with citations",b:`<p>The model reads the context and answers: staff get 28 days of paid leave per year, with <b>[1]</b> pointing to the chunk it used.</p><p>The reader can open the source and check. No more guessing.</p>`,k:"A citation turns an answer into something checkable.",f:"The source name and page are examples."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did our question get a real answer?",h:"Look up first, then answer",b:`<p>Ahead of time, documents became chunks, vectors and an index. When the question arrived, we searched, built a grounded prompt and got a cited answer.</p><p>The next lessons open each ingestion stage, starting with how data gets in.</p>`,k:"RAG = ingest ahead of time, retrieve, ground, answer with citations."}];
const LEARN=["Why a model cannot know your documents","What RAG is","What ingestion prepares","How a question finds chunks","How a prompt is grounded","Why citations matter"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Look up the relevant chunks, put them in the prompt and ask the model to answer from them",1,"Right. Retrieve first, then generate from what was found."],["Train a new model every time a document changes",0,"No. That is slow and costly. RAG leaves the model as it is and changes the index."],["Paste every document into every prompt",0,"No. It will not fit, and it is slow and costly."]];

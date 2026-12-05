let A=[];const R=e=>(A.push(e),e);
const P=(s,x,y,o={})=>{const g=R(pill(svg,s,o));S(g,{x,y});g._p=[x,y];return g};
const T=(x,y,s,fs=13.5,o={})=>R(txt(svg,x,y,s,{fs,a:"middle",fill:MUTE,...o}));
const G=()=>R(mk("g",{},svg));
const CARD=(x,y,w,h,title,icon,head)=>{const g=G();panel(g,x,y,w,h,title,icon,head?{head}:{});return g};
const ROW=(g,x,y,w,fill,s,o={})=>{mk("rect",{x,y:y-16,width:w,height:26,rx:6,fill,"fill-opacity":.9},g);return txt(g,x+10,y+2,s,{fs:13,wt:600,...o})};
const BAR=(g,x,y,w,h,frac,col)=>{mk("rect",{x,y,width:w,height:h,rx:5,fill:"#e8dfd2",stroke:EDGE,"stroke-width":1.2},g);return mk("rect",{x,y,width:Math.max(0,w*frac),height:h,rx:5,fill:col},g)};
const SH=(tl,l,at=.4,gap=.3)=>l.forEach((e,i)=>inn(tl,e,at+i*gap,{x:e._p?e._p[0]:0,y0:e._p?e._p[1]:0}));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},BADP={fill:AMBER,stroke:BAD,tc:BAD,ic:BAD},MOD={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},INP={fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"},PRC={fill:BLUE,stroke:"#2f4f9e",tc:"#1e3a8a",ic:"#1e3a8a"};
let L=[];const EX={};
const mkSteps=n=>Array.from({length:n},(_,i)=>tl=>{if(i)out(tl,L[i-1],0,.4);SH(tl,L[i],i?.5:.3,.35);if(EX[i])EX[i](tl)});
/* Running example: an agent answers "What is the refund window for annual plans?" using a docs folder of 500 files. The policy text and all sizes are made-up examples. */
function buildWorld(){resetWorld();A=[];L=[];
/* 0 problem */
const q0=P("What is the refund window for annual plans?",300,45,{fs:13.5,icon:"message-square",...INP});
const g0=G();txt(g0,50,110,"Window: 128,000 tokens (example)",{fs:12.5,fill:MUTE,wt:600});mk("rect",{x:50,y:120,width:160,height:28,rx:5,fill:"#e0b052",stroke:EDGE,"stroke-width":1.4},g0);
txt(g0,50,190,"All 500 docs preloaded: 500 x 800 = 400,000 tokens",{fs:12.5,fill:MUTE,wt:600});mk("rect",{x:50,y:200,width:500,height:28,rx:5,fill:"#b45309",stroke:EDGE,"stroke-width":1.4},g0);
const x0=P("about 3 times too big, and copies go stale",300,290,{fs:13.5,icon:"x",...BADP});
const n0=T(300,350,"Loading everything up front does not fit. Even if it did,");const n0b=T(300,374,"the copy is out of date when a doc changes tomorrow.");
L[0]=[q0,g0,x0,n0,n0b];
/* 1 references */
const c1=CARD(40,60,520,290,"What the agent holds: paths, not contents","folder-tree","#dbe7ff");
[["billing/annual-plans.md","#cfe5b4"],["billing/refunds.md","#cfe5b4"],["legal/terms-2024.md","#e8dfd2"],["archive/refunds-2019.md","#e8dfd2"],["... 496 more paths","#f2eadc"]].forEach((r,i)=>ROW(c1,56,130+i*40,488,r[1],r[0],{fs:13.5}));
txt(c1,56,338,"about 3,000 tokens for the whole list (example)",{fs:12,fill:MUTE});
const n1=T(300,410,"A reference is a light identifier, such as a file path. Folder and");const n1b=T(300,434,"file names already hint at what is inside and how current it is.");
L[1]=[c1,n1,n1b];
/* 2 tools */
const c2=CARD(40,60,520,250,"Lookup tools the agent can call","wrench","#e4dcf7");
[["search(query)","list paths that match the words","search"],["read(path, lines)","load one part of one file","file-text"],["list(folder)","show what is in a folder","folder"]].forEach((r,i)=>{const y=140+i*58;const p=pill(c2,r[0],{fs:13.5,icon:r[2],...PRC});S(p,{x:150,y});txt(c2,290,y+5,r[1],{fs:12.5})});
const n2=T(300,370,"Tools turn a reference into content only when the agent asks.");const n2b=T(300,394,"The agent decides what to look up, step by step.");
L[2]=[c2,n2,n2b];
/* 3 fetch */
const sq=G();
const ag=pill(sq,"Agent",{fs:14,icon:"bot",...MOD});S(ag,{x:110,y:50});const tl_=pill(sq,"Tools and docs",{fs:14,icon:"wrench",...PRC});S(tl_,{x:450,y:50});
mk("line",{x1:110,y1:72,x2:110,y2:420,stroke:EDGE,"stroke-width":1.4,"stroke-dasharray":"5 5"},sq);mk("line",{x1:450,y1:72,x2:450,y2:420,stroke:EDGE,"stroke-width":1.4,"stroke-dasharray":"5 5"},sq);
const SQ=[["search(\"refund annual\")",120,"->"],["3 paths, about 200 tokens",180,"<-"],["read(refunds.md, lines 10-40)",250,"->"],["the section, about 800 tokens",310,"<-"]];
SQ.forEach((r,i)=>{const y=r[1];mk("line",{x1:r[2]==="->"?116:444,y1:y+8,x2:r[2]==="->"?444:116,y2:y+8,stroke:"#5c5248","stroke-width":2.2,"marker-end":"url(#ar)"},sq);txt(sq,280,y-2,r[0],{fs:12.5,a:"middle",wt:600,fill:r[2]==="->"?"#1e3a8a":"#2c4a17"})});
const an=P("then it answers from the section",200,370,{fs:13,icon:"circle-check",...OK});
const n3=T(300,460,"Two small lookups bring in about 1,000 tokens. The agent");const n3b=T(300,484,"read only what it needed. Sizes are examples.");
L[3]=[sq,an,n3,n3b];
/* 4 vs preload */
const tb=G();box(tb,25,50,550,300);["","Preload","Just in time"].forEach((h,i)=>txt(tb,[42,190,345][i],82,h,{fs:13,wt:700,fill:MUTE}));
[["Speed","one step","several tool calls"],["Freshness","a stale copy","reads the current file"],["Context","large","small"],["Main risk","too much text","a poor search misses it"]].forEach((r,i)=>{const y=125+i*54;mk("rect",{x:37,y:y-24,width:526,height:46,rx:8,fill:i%2?"#fff3cf":"#e8f0ff","fill-opacity":.85,stroke:EDGE,"stroke-width":1.3},tb);txt(tb,48,y+5,r[0],{fs:13,wt:700});txt(tb,190,y+5,r[1],{fs:12.5});txt(tb,345,y+5,r[2],{fs:12.5})});
const n4=T(300,400,"Many agents mix both: small, stable notes are preloaded and the");const n4b=T(300,424,"rest is fetched when needed. Claude Code, for example, does this.");
L[4]=[tb,n4,n4b];
/* 5 solved */
const g5=G();txt(g5,50,70,"Preload everything",{fs:13.5,wt:700});mk("rect",{x:50,y:82,width:500,height:26,rx:5,fill:"#b45309",stroke:EDGE,"stroke-width":1.4},g5);txt(g5,550,128,"400,000 tokens",{fs:12.5,fill:MUTE,a:"end",wt:600});
txt(g5,50,170,"Fetch just in time",{fs:13.5,wt:700});mk("rect",{x:50,y:182,width:500,height:26,rx:5,fill:"#e8dfd2",stroke:EDGE,"stroke-width":1.4},g5);mk("rect",{x:50,y:182,width:5,height:26,fill:"#3f7a22"},g5);txt(g5,550,228,"4,000 tokens",{fs:12.5,fill:MUTE,a:"end",wt:600});
txt(g5,50,258,"3,000 path list + 200 search results + 800 section = 4,000",{fs:12.5,fill:MUTE});
const r5=P("Annual plans: refund within 30 days",300,320,{fs:14.5,icon:"circle-check",...OK});
const n5=T(300,370,"The 30-day policy is a made-up example. The agent found it by");const n5b=T(300,394,"looking up one section of one file, not by carrying all 500.");
L[5]=[g5,r5,n5,n5b];
hid(...A);}
const STEPS=mkSteps(6);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why not load all the documents first?",h:"Preloading everything does not fit",b:`<p>An agent must answer <b>"What is the refund window for annual plans?"</b> from a folder of 500 documents. At about 800 tokens each, that is 400,000 tokens, far more than our example window of 128,000.</p><p>A preloaded copy also goes stale when a document changes.</p>`,k:"Loading everything up front is too big and goes out of date.",f:"Sizes are examples; the refund policy is made up."},
{t:"References",tag:"STEP 1",q:"What does the agent keep instead?",h:"Keep light references",b:`<p>The agent holds only a list of <b>references</b>: file paths such as billing/refunds.md. That is about 3,000 tokens for all 500 files (a short path is only a few tokens).</p><p>Paths and folder names already hint at content: "archive" suggests old material.</p>`,k:"Hold identifiers, not contents."},
{t:"Tools",tag:"STEP 2",q:"How does a path become content?",h:"Give it lookup tools",b:`<p>The agent gets tools: <b>search</b> to find paths by words, <b>read</b> to load part of a file, <b>list</b> to see a folder. Tool calling was covered earlier.</p><p>Content enters the window only when a tool returns it.</p>`,k:"Tools fetch content at the moment it is needed."},
{t:"Fetch",tag:"STEP 3",q:"What does a lookup look like?",h:"Search, then read the part you need",b:`<p>The agent searches "refund annual" and gets three paths. It reads lines 10 to 40 of billing/refunds.md and answers.</p><p>About 1,000 tokens came in, not 400,000.</p>`,k:"Just-in-time retrieval: fetch the piece when the step needs it.",f:"Sizes are examples."},
{t:"Versus preload",tag:"STEP 4",q:"Is it always better?",h:"It trades speed for freshness and size",b:`<p>Fetching takes several tool calls, so it is slower than having text ready. In return the context stays small and reads the current file.</p><p>A poor search can miss the right file. Classic RAG, covered earlier, retrieves before the model runs; here the agent decides what to look up.</p>`,k:"Mix both: preload small stable notes, fetch the rest.",f:"Anthropic describes Claude Code as loading project notes up front and using search tools to fetch files just in time."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did our agent need in the end?",h:"Two lookups and 4,000 tokens",b:`<p>The agent carried 3,000 tokens of paths, searched, read one section and answered: annual plans can be refunded within 30 days.</p><p>It never held the other 499 files.</p>`,k:"Keep references in context and fetch the content on demand.",f:"All numbers and the policy are examples."}];
const LEARN=["Why preloading everything fails","What a light reference is","What lookup tools do","How a just-in-time lookup runs","How it compares with preloading"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Keep paths in context and fetch a section with a tool when needed",1,"Right. Content enters the window only when a step needs it."],["Load all 500 files into every prompt",0,"No. That is the approach that does not fit and goes stale."],["Never use tools, just guess from the filenames",0,"No. Names hint at content; the answer must come from reading the file."]];

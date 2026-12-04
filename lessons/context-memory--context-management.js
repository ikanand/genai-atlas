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
/* Running example: a coding assistant fixing one failing test in a 200-file project. Window size and token counts are examples. */
function buildWorld(){resetWorld();A=[];L=[];
/* 0 problem */
const t0=P("Task: fix the failing test",300,50,{fs:15,icon:"bug",...INP});
const w0=G();txt(w0,50,110,"Context window: 100,000 tokens (example)",{fs:12.5,fill:MUTE,wt:600});
mk("rect",{x:50,y:122,width:500,height:36,rx:6,fill:"#e8dfd2",stroke:EDGE,"stroke-width":1.6},w0);
mk("rect",{x:50,y:122,width:500,height:36,rx:6,fill:"#e0b052",stroke:EDGE,"stroke-width":1.6},w0);
txt(w0,300,146,"all 200 files, 120,000 tokens",{fs:14,wt:700,a:"middle"});
const o0=P("does not fit",300,215,{fs:15,icon:"x",...BADP});
const n0=T(300,290,"Pasting the whole project in is the easy choice. It is too big,");const n0b=T(300,314,"and the model also has no room left to write its answer.");
const n0c=T(300,360,"How much of the window may each kind of content use?",14,{fill:TXT,wt:700});
L[0]=[t0,w0,o0,n0,n0b,n0c];
/* 1 budget */
const b1=G();txt(b1,50,70,"Plan the window like a budget (100,000 tokens, example)",{fs:13,fill:MUTE,wt:600});
const BG=[["Instructions","3,000","#fde9d6",3],["Tool list","2,000","#dbe7ff",2],["Code and test output","60,000","#cfe5b4",60],["Conversation","20,000","#e8dfd2",20],["Reserve for the answer","15,000","#fde68a",15]];
let bx=50;BG.forEach((r,i)=>{const w=Math.max(r[3]*5,6);mk("rect",{x:bx,y:90,width:w,height:40,fill:r[2],stroke:EDGE,"stroke-width":1.6},b1);bx+=w;
const y=190+i*42;mk("rect",{x:60,y:y-14,width:16,height:16,fill:r[2],stroke:EDGE,"stroke-width":1.4},b1);txt(b1,90,y,r[0],{fs:14,wt:600});txt(b1,540,y,r[1],{fs:14,wt:700,a:"end"})});
const n1=T(300,430,"Window size minus the reserve is all you can fill.");const n1b=T(300,454,"Every kind of content competes for the same space.");
L[1]=[b1,n1,n1b];
/* 2 what goes in */
const c2=CARD(30,60,265,300,"Goes in","circle-check","#cfe5b4");
["the failing test output","the file with the bug","the style rules","the last 5 messages"].forEach((s,i)=>ROW(c2,44,128+i*52,237,"#e6f1dc",s,{fs:12.5}));
const c3=CARD(305,60,265,300,"Stays out","circle-x","#fde9d6");
["the other 198 files","old unrelated chat","a log from last week","every tool output so far"].forEach((s,i)=>ROW(c3,319,128+i*52,237,"#fde9d6",s,{fs:12.5}));
const n2=T(300,410,"Ask of each item: does the model need it for the next step?");const n2b=T(300,434,"If yes it goes in. If it can be fetched later, it stays out.");
L[2]=[c2,c3,n2,n2b];
/* 3 more is not better */
const sm=CARD(30,60,265,290,"5 lines of context","file-text");const bg=CARD(305,60,265,290,"60 lines of context","files");
for(let i=0;i<5;i++)mk("rect",{x:46,y:120+i*30,width:233,height:12,rx:3,fill:i===2?"#e0b052":"#e8dfd2"},sm);
for(let i=0;i<18;i++)mk("rect",{x:321+(i%2)*0,y:112+i*11,width:233,height:7,rx:3,fill:i===9?"#e0b052":"#e8dfd2"},bg);
txt(sm,46,296,"the needed line is easy to spot",{fs:12.5,fill:"#2c4a17",wt:600});txt(bg,321,330,"the same line is easier to miss",{fs:12.5,fill:BAD,wt:600});
const n3=T(300,400,"Research on long inputs finds that models use information less");const n3b=T(300,424,"reliably as context grows (often called context rot).");const n3c=T(300,456,"The picture is illustrative, not a measurement.",12.5);
L[3]=[sm,bg,n3,n3b,n3c];
/* 4 ordering */
const c4=G();box(c4,40,60,520,300);txt(c4,60,92,"How well a fact is used, by where it sits (shape only)",{fs:12.5,fill:MUTE,wt:600});
const hs=[.9,.62,.42,.34,.4,.58,.88];hs.forEach((h,i)=>{const x=70+i*68;mk("rect",{x,y:320-200*h,width:52,height:200*h,rx:4,fill:i<1||i>5?"#3f7a22":"#e0b052",stroke:EDGE,"stroke-width":1.3},c4)});
txt(c4,70,345,"start",{fs:12.5,fill:MUTE,wt:600});txt(c4,300,345,"middle",{fs:12.5,fill:MUTE,wt:600,a:"middle"});txt(c4,530,345,"end",{fs:12.5,fill:MUTE,wt:600,a:"end"});
const n4=T(300,410,"In tests on earlier models, facts in the middle of a long input");const n4b=T(300,434,"were used worse than facts at the start or end.");const n4c=T(300,466,"So place key facts near the edges. Bar heights are illustrative.",12.5);
L[4]=[c4,n4,n4b,n4c];
/* 5 order of blocks */
const c5=CARD(40,50,520,360,"Order of blocks in the window","list-ordered");
const OB=[["1 Instructions","stable","#fde9d6"],["2 Tool list","stable","#dbe7ff"],["3 Project facts","changes per task","#cfe5b4"],["4 Conversation","grows each turn","#e8dfd2"],["5 The question","last","#fde68a"]];
OB.forEach((r,i)=>{const y=120+i*52;ROW(c5,56,y,488,r[2],r[0],{fs:14});txt(c5,530,y+2,r[1],{fs:12.5,a:"end",fill:MUTE})});
mk("rect",{x:50,y:100,width:6,height:84,fill:GOOD},c5);
const n5=T(300,450,"Stable parts first can be reused by prompt caching (covered earlier).");const n5b=T(300,474,"The question goes last, close to where the model starts writing.");
L[5]=[c5,n5,n5b];
/* 6 solved */
const w6=G();txt(w6,50,80,"Context window: 100,000 tokens (example)",{fs:12.5,fill:MUTE,wt:600});
mk("rect",{x:50,y:92,width:500,height:36,rx:6,fill:"#e8dfd2",stroke:EDGE,"stroke-width":1.6},w6);
mk("rect",{x:50,y:92,width:77.5,height:36,rx:6,fill:"#cfe5b4",stroke:EDGE,"stroke-width":1.6},w6);
txt(w6,50,160,"15,500 tokens used",{fs:15,wt:700,fill:GOOD});txt(w6,50,186,"3,000 + 2,000 + 4,000 + 1,500 + 5,000",{fs:12.5,fill:MUTE});
const ok6=P("Test fixed with room to spare",300,260,{fs:15,icon:"circle-check",...OK});
const l6=G();["instructions 3,000","tools 2,000","the buggy file 4,000","test output 1,500","recent chat 5,000"].forEach((s,i)=>txt(l6,200,330+i*26,s,{fs:13.5,wt:600}));
const n6=T(300,490,"The window held the smallest set that did the job.");
L[6]=[w6,ok6,l6,n6];
hid(...A);}
const STEPS=mkSteps(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why not just give the model everything?",h:"The whole project does not fit",b:`<p>A coding assistant must fix one failing test in a project of 200 files. Pasting everything in would take 120,000 tokens, more than our example window of 100,000.</p><p>Even if it fit, nothing would be left for the answer. Who decides what goes in?</p>`,k:"The context window is limited, so something must choose its contents.",f:"Window size and token counts are examples."},
{t:"Budget",tag:"STEP 1",q:"How big can each part be?",h:"The window is a budget",b:`<p>The <b>context window</b> (covered in the Context window lesson) holds instructions, tool list, working material, the conversation and the model's own answer. All of them share one limit.</p><p>So set a <b>context budget</b>: a planned size for each part, with a reserve for the answer.</p>`,k:"Plan the window like a budget, answer reserve included."},
{t:"What goes in",tag:"STEP 2",q:"What earns a place?",h:"Include only what the next step needs",b:`<p>For our bug, the failing test output and the one buggy file go in. The other 198 files, old chat and last week's log stay out.</p><p>Test for each item: does the model need it now, or can it be fetched later?</p>`,k:"Include what the next step needs. Fetch the rest when needed."},
{t:"Less is more",tag:"STEP 3",q:"Is it harmful to add a bit more, just in case?",h:"Extra text can hide the useful text",b:`<p>Long contexts cost money and time, and models can find the needed fact less reliably as the input grows. This is often called <b>context rot</b>.</p><p>Extra material is not free: it can bury the line that matters.</p>`,k:"Aim for the smallest set of useful tokens, not the largest.",f:"The picture is illustrative. How fast quality drops differs by model."},
{t:"Position",tag:"STEP 4",q:"Does the position of a fact matter?",h:"Key facts belong near the edges",b:`<p>A study of long inputs, "Lost in the Middle", found that models used information at the start or end better than information in the middle.</p><p>So put the most important facts near the start or the end.</p>`,k:"Where you put a fact changes how well it is used.",f:"The study tested models available in 2023. Newer models may behave differently; bar heights show the shape only."},
{t:"Ordering",tag:"STEP 5",q:"So what order do the blocks go in?",h:"Stable first, the question last",b:`<p>Put parts that rarely change first: instructions, then tool list. Then facts for this task, then the conversation, then the question.</p><p>A stable start also lets <b>prompt caching</b> reuse work between calls, which cuts cost and delay.</p>`,k:"Stable parts first, the live question last."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did the assistant get in the end?",h:"15,500 tokens instead of 120,000",b:`<p>The assistant saw instructions, tools, the buggy file, the test output and recent chat. That is 15,500 tokens, well inside the budget.</p><p>It fixed the test, with room left to write the patch.</p>`,k:"Context management is deciding, on every step, what is in the window.",f:"All numbers are examples. How to keep a long chat within the window is covered in the next lessons."}];
const LEARN=["Why not everything fits","What a context budget is","What earns a place in the window","Why extra text hurts","Why position matters","How to order the blocks"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Include only what the next step needs and fetch the rest later",1,"Right. A small, relevant context is easier for the model to use."],["Fill the window to the limit so nothing is missed",0,"No. More text can bury the useful part and leaves no room for the answer."],["Put the most important fact in the middle",0,"No. Facts at the start or end tend to be used better."]];

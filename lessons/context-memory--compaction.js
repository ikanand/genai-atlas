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
/* Running example: a coding agent working for hours on a project. One fact must survive: "tests run on port 8081, not 8080". Window size and token counts are examples. */
function buildWorld(){resetWorld();A=[];L=[];
/* 0 problem */
const g0=G();txt(g0,50,64,"Window used as the agent works (example, 100,000 tokens)",{fs:12.5,fill:MUTE,wt:600});
[["turn 10",.2,"#3f7a22"],["turn 40",.55,"#3f7a22"],["turn 80",.9,"#b45309"],["turn 95",1,"#b3261e"]].forEach((r,i)=>{const y=100+i*56;txt(g0,50,y+16,r[0],{fs:13.5,wt:700});BAR(g0,140,y,370,24,r[1],r[2]);txt(g0,522,y+17,Math.round(r[1]*100)+"%",{fs:13,wt:700})});
const x0=P("full in the middle of the task",300,350,{fs:14.5,icon:"x",...BADP});
const n0=T(300,420,"Each step adds tool output and messages. In a long task the");const n0b=T(300,444,"window fills, but the work is not finished. What now?");
L[0]=[g0,x0,n0,n0b];
/* 1 compaction */
const b1=G();txt(b1,50,70,"Before: 95,000 tokens",{fs:13.5,wt:700});BAR(b1,50,82,500,30,.95,"#b45309");
const p1=P("the model summarises its own history",300,175,{fs:13.5,icon:"brain",...MOD});
const a1=R(arrow(svg,300,118,300,148));const a1b=R(arrow(svg,300,202,300,232));
const b2=G();txt(b2,50,254,"After: 14,000 tokens",{fs:13.5,wt:700});BAR(b2,50,266,500,30,.14,"#e8dfd2");
mk("rect",{x:50,y:266,width:42,height:30,rx:5,fill:"#fff3cf",stroke:EDGE,"stroke-width":1.4},b2);mk("rect",{x:92,y:266,width:28,height:30,fill:"#cfe5b4",stroke:EDGE,"stroke-width":1.4},b2);
txt(b2,50,324,"summary 6,000",{fs:12.5,fill:"#7a3410",wt:600});txt(b2,190,324,"latest messages 8,000",{fs:12.5,fill:"#2c4a17",wt:600});
const n1=T(300,390,"Compaction: when the window nears its limit, summarise the");const n1b=T(300,414,"history and start a fresh window with the summary plus recent work.");
L[1]=[b1,a1,p1,a1b,b2,n1,n1b];
/* 2 when */
const g2=G();txt(g2,50,70,"Window used (example)",{fs:12.5,fill:MUTE,wt:600});BAR(g2,50,84,500,34,.8,"#e0b052");
mk("line",{x1:450,y1:76,x2:450,y2:128,stroke:BAD,"stroke-width":3},g2);txt(g2,450,148,"trigger at 80%",{fs:13,wt:700,a:"middle",fill:BAD});
const c2=CARD(40,180,520,150,"Ways to decide","list","#dbe7ff");
ROW(c2,56,250,488,"#e8f0ff","at a size threshold, such as 80 percent",{fs:13});ROW(c2,56,292,488,"#e8f0ff","at a natural break, such as a finished subtask",{fs:13});
const w2=P("do it early: summarising needs room too",300,380,{fs:13.5,icon:"clock",...PRC});
const n2=T(300,440,"Waiting for 100% is risky: the summary call itself needs space,");const n2b=T(300,464,"and quality is already lower in a crowded window.");
L[2]=[g2,c2,w2,n2,n2b];
/* 3 keep */
const k=CARD(25,60,265,300,"Keep","circle-check","#cfe5b4");
["the goal of the task","decisions and why","files changed so far","open bugs, next step","tests: port 8081, not 8080"].forEach((s,i)=>ROW(k,37,130+i*46,241,"#e6f1dc",s,{fs:12}));
const d=CARD(310,60,265,300,"Drop","circle-x","#fde9d6");
["old tool output","dead ends","repeated chatter","text that can be re-read"].forEach((s,i)=>ROW(d,322,130+i*46,241,"#fde9d6",s,{fs:12}));
const n3=T(300,410,"Say in the summary prompt what to keep. Tool output that can");const n3b=T(300,434,"be fetched again from a file is safe to drop.");
L[3]=[k,d,n3,n3b];
/* 4 loss */
const l1=CARD(25,60,265,250,"Before","history","#e8dfd2");
["goal: migrate to the new API","decision: keep old route","6 files changed","next: run the tests","tests: port 8081"].forEach((s,i)=>ROW(l1,37,128+i*36,241,"#efe9dd",s,{fs:12}));
const l2=CARD(310,60,265,250,"After a vague summary","file-text","#fff3cf");
["goal: migrate to the new API","decision: keep old route","6 files changed","next: run the tests"].forEach((s,i)=>ROW(l2,322,128+i*36,241,"#fff3cf",s,{fs:12}));
const lost=ROW(l2,322,272,241,"#fde9d6","port 8081: missing",{fs:12,fill:BAD});
const x4=P("the agent now tests on 8080 and fails",300,350,{fs:13.5,icon:"x",...BADP});
const n4=T(300,410,"A summary is lossy. A small, important fact can vanish, and");const n4b=T(300,434,"the agent will not know it is missing.");
L[4]=[l1,l2,x4,n4,n4b];
/* 5 solved */
const g5=G();txt(g5,50,64,"Window used (example)",{fs:12.5,fill:MUTE,wt:600});
txt(g5,50,100,"before",{fs:13.5,wt:700});BAR(g5,140,84,370,26,.95,"#b45309");txt(g5,522,102,"95%",{fs:13,wt:700});
txt(g5,50,150,"after",{fs:13.5,wt:700});BAR(g5,140,134,370,26,.14,"#3f7a22");txt(g5,522,152,"14%",{fs:13,wt:700});
const s5=CARD(40,195,520,130,"Summary now says","file-text","#fff3cf");
ROW(s5,56,262,488,"#fff3cf","goal, decisions, files changed, next step",{fs:12.5});ROW(s5,56,300,488,"#cfe5b4","tests: port 8081, not 8080",{fs:12.5});
const r5=P("agent runs tests on port 8081: pass",300,380,{fs:14,icon:"circle-check",...OK});
const n5=T(300,440,"Because the summary prompt asked to keep it, the key fact");const n5b=T(300,464,"survived. Notes in files, covered later, add a second safety net.");
L[5]=[g5,s5,r5,n5,n5b];
hid(...A);}
const STEPS=mkSteps(6);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens when an agent works for hours?",h:"The window fills before the work ends",b:`<p>A coding agent migrates a project to a new API. Every step adds messages and tool output to the context window.</p><p>By turn 95 the window is full, and the task is only half done.</p>`,k:"In a long agent run, context grows with every step.",f:"Window size and percentages are examples."},
{t:"Compaction",tag:"STEP 1",q:"How can the work continue?",h:"Summarise the history, start fresh",b:`<p><b>Compaction</b> means taking the history near the limit, asking the model to summarise it, and starting a new window with that summary plus the latest messages.</p><p>Our 95,000 tokens become about 14,000, and the agent carries on.</p>`,k:"Compaction swaps a long history for a short summary."},
{t:"When",tag:"STEP 2",q:"When should it happen?",h:"Before the window is full",b:`<p>A common rule is a size threshold, for example at 80 percent full. Another is a natural break, such as a finished subtask.</p><p>Do not wait for 100 percent: the summary call itself needs room.</p>`,k:"Compact early, at a threshold or a natural break.",f:"80 percent is an example; the right value depends on your task and model."},
{t:"What to keep",tag:"STEP 3",q:"What goes into the summary?",h:"Keep decisions, drop what can be re-read",b:`<p>Keep the goal, decisions and their reasons, changed files, open problems and the next step, plus small facts like the test port.</p><p>Drop old tool output, dead ends and chatter. Anything stored in a file can be read again.</p>`,k:"Keep what the next step depends on."},
{t:"Quality loss",tag:"STEP 4",q:"Is anything lost?",h:"A summary can drop a key detail",b:`<p>A vague summary may leave out the small fact that matters, here that tests run on port <b>8081</b>. The agent then tests on 8080 and fails, without knowing why.</p><p>Compaction is lossy, so test it on long runs.</p>`,k:"Compaction trades detail for space. Check what survives."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"How do we make it safe?",h:"Tell the summary what must survive",b:`<p>We rewrite the summary prompt to say "always keep the goal, decisions, open problems and settings such as ports". Now the summary names port 8081.</p><p>The window is at 14 percent and the agent finishes the migration.</p>`,k:"Compact early, keep the essentials on purpose, and verify.",f:"Numbers are examples. Writing key facts to files as well is covered in Structured note-taking."}];
const LEARN=["Why long runs fill the window","What compaction is","When to compact","What to keep and drop","Why a summary can lose detail"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Summarise the history and continue in a fresh window with the summary",1,"Right. That is compaction."],["Wait until the window is exactly 100 percent full",0,"No. The summary call needs room, and quality drops in a crowded window."],["Drop the oldest messages and say nothing",0,"No. Plain trimming loses the key facts without any summary."]];

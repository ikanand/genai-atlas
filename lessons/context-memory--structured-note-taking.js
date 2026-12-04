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
/* Running example: an agent migrates 12 files from an old client library to a new one. Its context window resets partway. File names and timings are made-up examples. */
const FG=(g,x0,y0,done,unknown)=>{for(let i=0;i<12;i++){const c=i%4,r=Math.floor(i/4),x=x0+c*62,y=y0+r*50;const ok=i<done;mk("rect",{x,y,width:54,height:40,rx:7,fill:unknown?"#e8dfd2":ok?"#cfe5b4":"#fffaf3",stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":unknown?"4 3":""},g);txt(g,x+27,y+25,"f"+(i+1),{fs:13.5,wt:700,a:"middle",fill:unknown?MUTE:TXT})}};
function buildWorld(){resetWorld();A=[];L=[];
/* 0 problem */
const g0=G();txt(g0,40,72,"Before the reset",{fs:13.5,wt:700});FG(g0,40,88,7,false);txt(g0,330,72,"After the reset",{fs:13.5,wt:700});FG(g0,330,88,0,true);
const a0=R(arrow(svg,292,150,322,150));
const l0=T(135,270,"7 of 12 files done",13,{wt:600,fill:GOOD});const l1=T(425,270,"no record of progress",13,{wt:600,fill:BAD});
const x0=P("redoes finished work or skips files",300,330,{fs:14,icon:"x",...BADP});
const n0=T(300,400,"A reset (a new session, or after compaction) clears the window.");const n0b=T(300,424,"The agent does not know what it already did.");
L[0]=[g0,a0,l0,l1,x0,n0,n0b];
/* 1 todo */
const c1=CARD(60,50,480,300,"TODO.md (a file on disk)","list-checks","#cfe5b4");
[["[x] files 1 to 7 migrated",1],["[ ] 8 orders.py",0],["[ ] 9 billing.py",0],["[ ] 10 reports.py",0],["[ ] 11 export.py",0],["[ ] 12 admin.py",0]].forEach((r,i)=>ROW(c1,76,124+i*38,448,r[1]?"#e6f1dc":"#fffaf3",r[0],{fs:13.5,wt:r[1]?700:500}));
const n1=T(300,400,"A to-do file lists the steps and their state. The agent ticks");const n1b=T(300,424,"an item right after finishing it, so the file is always current.");
L[1]=[c1,n1,n1b];
/* 2 notes */
const c2=CARD(60,50,480,260,"NOTES.md (a file on disk)","notebook-pen","#fff3cf");
["The new client needs await on every call.","Run the tests with: npm test (about 40 s).","File 9 is blocked until the config changes.","Decision: keep the old function names."].forEach((s,i)=>ROW(c2,76,124+i*46,448,"#fff8e0",s,{fs:12.5}));
const n2=T(300,360,"Progress notes hold what the to-do list cannot: facts, decisions");const n2b=T(300,384,"and blockers, in the agent's own short words.");
L[2]=[c2,n2,n2b];
/* 3 why files */
const w=CARD(25,60,240,230,"Context window","brain","#fde9d6");const wt=txt(w,40,140,"cleared on reset",{fs:13,fill:BAD,wt:600});txt(w,40,170,"holds this session only",{fs:12.5,fill:MUTE});
const d=CARD(335,60,240,230,"Files on disk","hard-drive","#cfe5b4");
const f1=pill(d,"TODO.md",{fs:13.5,icon:"list-checks",...OK});S(f1,{x:455,y:140});const f2=pill(d,"NOTES.md",{fs:13.5,icon:"notebook-pen",...OK});S(f2,{x:455,y:190});txt(d,350,252,"survive every reset",{fs:12.5,fill:GOOD,wt:600});
const wr=R(arrow(svg,268,130,332,130));const rd=R(arrow(svg,332,210,268,210));
const wl=T(300,118,"write",12,{wt:600});const rl=T(300,236,"read",12,{wt:600});
const n3=T(300,350,"Files live outside the window. People can read and edit them,");const n3b=T(300,374,"and any new session can open them.");
L[3]=[w,d,wr,rd,wl,rl,n3,n3b];
/* 4 resume */
const s1=P("1 a new session starts, window empty",300,70,{fs:13.5,icon:"play",...PRC});
const a1=R(arrow(svg,300,98,300,128));
const s2=P("2 reads TODO.md and NOTES.md",300,150,{fs:13.5,icon:"book-open",...OK});const tkn=T(300,184,"about 600 tokens (example)",12.5);
const a2=R(arrow(svg,300,196,300,226));
const s3=P("3 continues at file 8, with the right rules",300,250,{fs:13.5,icon:"arrow-right",...OK});
const g4=G();FG(g4,180,285,7,false);
const n4=T(300,468,"The agent picks up where the last session stopped, using the");const n4b=T(300,492,"notes instead of guessing what happened.");
L[4]=[s1,a1,s2,tkn,a2,s3,g4,n4,n4b];
/* 5 habits */
const c5=CARD(40,50,520,330,"Habits that make notes work","list-checks","#e4dcf7");
["Use a fixed format: headings and checkboxes","Write after each step, not at the end","Keep it short; archive finished items","One writer at a time, or merge with care","Never store secrets in notes"].forEach((s,i)=>ROW(c5,56,126+i*46,488,"#efe9fb",s,{fs:13}));
const n5=T(300,420,"Notes are only useful if they are current and trustworthy.");
L[5]=[c5,n5];
/* 6 solved */
const g6=G();FG(g6,180,80,12,false);
const r6=P("migration finished: 12 of 12 files",300,280,{fs:14.5,icon:"circle-check",...OK});
const n6=T(300,340,"Two small files carried the plan across every reset. Anthropic's");const n6b=T(300,364,"long-running agent harness uses a progress file plus git history");const n6c=T(300,388,"in the same way.");
L[6]=[g6,r6,n6,n6b,n6c];
hid(...A);}
const STEPS=mkSteps(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens to a long task when the window resets?",h:"The agent forgets how far it got",b:`<p>An agent is migrating 12 files from an old client library to a new one. After 7 files its window resets, for example because a new session starts.</p><p>The new window has no record of progress, so the agent may redo files or skip some.</p>`,k:"A long task needs memory that outlives the context window.",f:"File names and counts are made-up examples."},
{t:"To-do file",tag:"STEP 1",q:"Where can progress be kept?",h:"A to-do file records the steps",b:`<p>The agent writes a <b>to-do file</b>, TODO.md, listing every step with a checkbox, and ticks each one when it is done.</p><p>It is plain text on disk, so it does not disappear when the window does.</p>`,k:"A to-do file is the task's state, saved outside the window."},
{t:"Progress notes",tag:"STEP 2",q:"What about things a checklist cannot say?",h:"Notes hold facts and decisions",b:`<p>A second file, NOTES.md, holds what was learned: the new client needs <b>await</b> on every call, how to run the tests, which file is blocked, and decisions already made.</p><p>These save the next session from rediscovering them.</p>`,k:"Notes keep the reasons and rules, not only the status."},
{t:"Why files",tag:"STEP 3",q:"Why files and not just the window?",h:"Files outlive the window",b:`<p>The agent <b>writes</b> to files as it works and <b>reads</b> them when it starts. The window is cleared on a reset; the files stay.</p><p>People can open and edit them, and any later session can use them.</p>`,k:"Structured note-taking = the agent keeps its own notes outside the window."},
{t:"Resume",tag:"STEP 4",q:"What does the next session do?",h:"Read the notes, continue",b:`<p>A new session starts with an empty window and first reads TODO.md and NOTES.md, about 600 tokens in our example.</p><p>It sees files 1 to 7 are done and continues at file 8 with the right rules.</p>`,k:"Reading the notes replaces re-discovering the work.",f:"The token count is an example."},
{t:"Habits",tag:"STEP 5",q:"How do I keep the notes useful?",h:"Keep them structured and current",b:`<p>Use a fixed format, write after each step, keep the files short, and avoid two writers overwriting each other. Never put secrets in notes.</p><p>A stale or wrong note is worse than none, because the agent will trust it.</p>`,k:"Update notes as you go, and keep them short and trustworthy."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did the migration end?",h:"All 12 files done, across resets",b:`<p>Each time the window reset, the agent re-read its two files and carried on. All 12 files were migrated, none twice.</p><p>Compaction (covered earlier) and note-taking work well together: one shrinks the history, the other saves the essentials.</p>`,k:"Write state to files so a long task can survive any reset.",f:"Anthropic's article on long-running agents describes a progress file and git history for this purpose."}];
const LEARN=["Why a reset breaks a long task","What a to-do file holds","What progress notes hold","Why files outlive the window","How a new session resumes","How to keep notes useful"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Read the saved to-do and notes files, then continue at file 8",1,"Right. The files carry the state across resets."],["Start the migration again from file 1",0,"No. That wastes work and may break files already changed."],["Keep progress only in the context window",0,"No. The window is exactly what the reset clears."]];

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
/* Running example: a team has two jobs. Job A: write release notes in the team format. Job B: security review that must only read code. Token numbers are examples. */
function buildWorld(){resetWorld();A=[];L=[];
/* 0 problem */
const ja=P("Job A: release notes in our format",300,45,{fs:13.5,icon:"file-text",...INP});
const jb=P("Job B: security review of the code",300,92,{fs:13.5,icon:"shield",...INP});
const a0=R(arrow(svg,300,118,300,148));
const c0=CARD(110,155,380,200,"A new agent for each job means","bot","#fde9d6");
["its own system prompt","its own tools and permissions","its own loop and limits","its own hosting and tests"].forEach((s,i)=>ROW(c0,126,227+i*34,348,"#fde9d6",s,{fs:13}));
const n0=T(300,415,"That is a lot to build and maintain for every job.");const n0b=T(300,439,"Do both jobs really need a separate agent?",14,{fill:TXT,wt:700});
L[0]=[ja,jb,a0,c0,n0,n0b];
/* 1 skill */
const c1=CARD(40,60,300,250,"Your agent","bot","#dbe7ff");
["same context window","same tools","same permissions"].forEach((s,i)=>ROW(c1,54,130+i*48,272,"#e8f0ff",s,{fs:13.5}));
const sk=P("release-notes skill",465,140,{fs:13,icon:"folder",...OK});
const a1b=R(arrow(svg,372,140,344,140));
const ad=P("adds know-how only",465,195,{fs:12.5,icon:"plus",...OK});
const n1=T(300,370,"A skill (see Agent skills) is a folder of instructions and files");const n1b=T(300,394,"that the same agent loads when it needs them.");
L[1]=[c1,sk,ad,a1b,n1,n1b];
/* 2 agent */
const m=CARD(25,60,240,230,"Main agent","bot","#dbe7ff");
["system prompt","context window","tools and permissions"].forEach((s,i)=>ROW(m,37,130+i*46,216,"#e8f0ff",s,{fs:13}));
const s2=CARD(335,60,240,230,"Separate agent","bot","#e4dcf7");
["own system prompt","own context window","own tools, permissions"].forEach((s,i)=>ROW(s2,347,130+i*46,216,"#efe9fb",s,{fs:12.5}));
const t1=P("task",300,150,{fs:12,...INP}),t2=P("result",300,210,{fs:12,...OK});
const a2=R(arrow(svg,266,350,334,350,{stroke:"transparent"}));
const n2=T(300,340,"A separate agent has a different role, window and rights.");const n2b=T(300,364,"The main agent hands it a task and gets a result back.");
L[2]=[m,s2,t1,t2,n2,n2b];
/* 3 context */
const g3=G();txt(g3,50,64,"Security review done inside the main agent",{fs:13,wt:700});BAR(g3,50,76,500,26,.8,"#b45309");txt(g3,50,124,"80,000 tokens of scanned files stay in its window",{fs:12.5,fill:MUTE});
txt(g3,50,170,"Security review done by a separate agent",{fs:13,wt:700});BAR(g3,50,182,500,26,.01,"#3f7a22");txt(g3,50,230,"files stay in the other window; only 600 tokens of findings return",{fs:12.5,fill:MUTE});
const p3=P("needs its own clean window: agent",300,300,{fs:14,icon:"bot",...PRC});
const n3=T(300,370,"If a job reads a lot and the main task needs only the result,");const n3b=T(300,394,"a separate agent keeps the main window small (see Subagents).");const n3c=T(300,430,"Token numbers are examples.",12.5);
L[3]=[g3,p3,n3,n3b,n3c];
/* 4 permissions */
const tb=G();box(tb,30,60,540,260);["","Skill","Separate agent"].forEach((h,i)=>txt(tb,[48,190,375][i],92,h,{fs:13,wt:700,fill:MUTE}));
[["Whose rights?","usually the agent's own","its own, can be narrower"],["Read-only?","not by itself","yes: read-only tools"],["Sees main chat?","yes","only what is handed over"]].forEach((r,i)=>{const y=140+i*60;mk("rect",{x:42,y:y-26,width:516,height:52,rx:8,fill:i%2?"#fff3cf":"#e8f0ff","fill-opacity":.85,stroke:EDGE,"stroke-width":1.3},tb);txt(tb,52,y+5,r[0],{fs:12.5,wt:700});txt(tb,190,y+5,r[1],{fs:12});txt(tb,375,y+5,r[2],{fs:12})});
const p4=P("job B must not edit files: agent",300,370,{fs:14,icon:"shield",...PRC});
const n4=T(300,430,"A skill adds know-how but runs with the agent's rights.");const n4b=T(300,454,"Narrower rights need a separate, restricted agent.");
L[4]=[tb,p4,n4,n4b];
/* 5 decision */
const d=G();
[["Different rights needed?",70],["Own clean window or run in parallel?",160],["Different role or persona?",250]].forEach((r,i)=>{mk("rect",{x:50,y:r[1],width:340,height:50,rx:10,fill:PAPER,stroke:EDGE,"stroke-width":1.8},d);txt(d,64,r[1]+30,r[0],{fs:13,wt:700});const y=r[1]+25;const e=pill(d,"yes: agent",{fs:12.5,...PRC});S(e,{x:490,y});mk("line",{x1:390,y1:y,x2:430,y2:y,stroke:"#5c5248","stroke-width":2},d);if(i<2){mk("line",{x1:220,y1:r[1]+50,x2:220,y2:r[1]+90,stroke:"#5c5248","stroke-width":2,"marker-end":"url(#ar)"},d);txt(d,232,r[1]+76,"no",{fs:12.5,fill:MUTE,wt:600})}});
mk("line",{x1:220,y1:300,x2:220,y2:340,stroke:"#5c5248","stroke-width":2,"marker-end":"url(#ar)"},d);txt(d,232,326,"no",{fs:12.5,fill:MUTE,wt:600});
const sk5=P("use a skill",220,370,{fs:15,icon:"folder",...OK});
const n5=T(300,440,"Start with a skill. Move to a separate agent only when one of");const n5b=T(300,464,"these questions has a real yes.");
L[5]=[d,sk5,n5,n5b];
/* 6 solved */
const ja2=P("Job A: release notes",160,70,{fs:13.5,icon:"file-text",...INP});
const ra=P("skill on the main agent",160,160,{fs:13.5,icon:"folder",...OK});const a6=R(arrow(svg,160,96,160,132));
const wa=T(160,205,"same rights, same chat",13);
const jb2=P("Job B: security review",440,70,{fs:13.5,icon:"shield",...INP});
const rb=P("read-only separate agent",440,160,{fs:13.5,icon:"bot",...PRC});const a6b=R(arrow(svg,440,96,440,132));
const wb=T(440,205,"narrow rights, clean window",13);
const n6=T(300,300,"Release notes are know-how: a skill. The security review");const n6b=T(300,324,"needs other rights and a clean window: an agent.");
L[6]=[ja2,a6,ra,wa,jb2,a6b,rb,wb,n6,n6b];
hid(...A);}
const STEPS=mkSteps(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Does every new job need its own agent?",h:"One agent per job is heavy",b:`<p>Our team has two jobs: <b>write release notes in our format</b>, and <b>review the code for security</b>. We could build a new agent for each.</p><p>Each agent needs its own prompt, tools, loop limits, hosting and tests.</p>`,k:"A separate agent is costly to build and maintain."},
{t:"Skill",tag:"STEP 1",q:"What is the lighter option?",h:"A skill adds know-how to one agent",b:`<p>A <b>skill</b> is a folder of instructions, scripts and files, covered in Agent skills. The same agent loads it when needed.</p><p>The agent keeps its context window, tools and permissions. Only its know-how grows.</p>`,k:"Skill = repeatable know-how for an agent you already have."},
{t:"Agent",tag:"STEP 2",q:"So what does a separate agent add?",h:"A separate agent is a different worker",b:`<p>A separate <b>agent</b> has its own system prompt, its own context window, and its own tools and permissions.</p><p>The main agent hands it a task and receives a result.</p>`,k:"Agent = a different role with its own window and rights."},
{t:"Context",tag:"STEP 3",q:"When is a separate window worth it?",h:"When a job is noisy for the main task",b:`<p>A security review reads many files, perhaps 80,000 tokens. Done in the main agent, that text fills its window.</p><p>A separate agent reads the files in its own window and returns only a short list of findings.</p>`,k:"Use an agent when the main task needs only the result, not the work.",f:"Token numbers are examples. Subagents are covered in the next lessons."},
{t:"Permissions",tag:"STEP 4",q:"What about what the job is allowed to do?",h:"Skills do not narrow rights",b:`<p>A skill usually runs with the rights of the agent that loads it. If the review must only read files, never edit them, give a separate agent read-only tools.</p><p>Different permissions are a strong reason for a separate agent.</p>`,k:"Need narrower rights? Use a separate agent.",f:"Some products let a skill limit its tools while it is active. Check your product before relying on it."},
{t:"Decision",tag:"STEP 5",q:"How do I decide quickly?",h:"Ask three questions",b:`<p>Does the job need different rights? Does it need its own clean window or to run in parallel? Does it need a different role?</p><p>Any real yes points to an agent. Otherwise use a skill.</p>`,k:"Default to a skill. Add an agent only for a real difference."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what do we build for our two jobs?",h:"One skill and one agent",b:`<p>Release notes are know-how: a skill on our main agent. The security review needs read-only rights and a clean window: a separate agent.</p><p>We built less, and each piece does what it should.</p>`,k:"Know-how goes in skills. Roles, windows and rights go in agents."}];
const LEARN=["Why one agent per job is heavy","What a skill adds","What a separate agent adds","When a clean window matters","Why permissions decide","How to choose"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["A separate agent with read-only tools",1,"Right. Narrow permissions need a separate, restricted agent."],["A skill, because skills restrict tools by default",0,"No. A skill normally runs with the rights of the agent using it."],["Paste the review rules into every prompt",0,"No. That does not change what the job is allowed to do."]];

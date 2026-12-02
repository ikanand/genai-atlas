/* Running example: an agent is asked to write release notes in the team's format. Token numbers are examples. */
let A=[];const R=e=>(A.push(e),e);
const P=(s,x,y,o={})=>{const g=R(pill(svg,s,o));S(g,{x,y});g._p=[x,y];return g};
const T=(x,y,s,fs=14,o={})=>R(txt(svg,x,y,s,{fs,a:"middle",...o}));
const G=()=>R(mk("g",{},svg));
const SH=(tl,l,at=.4,gap=.35)=>l.forEach((e,i)=>inn(tl,e,at+i*gap,{x:e._p?e._p[0]:0,y0:e._p?e._p[1]:0}));
const BADP={fill:AMBER,stroke:BAD,tc:BAD,ic:BAD},OKP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD};
const SK=[["release-notes","Release notes, team format","#cfe5b4"],["sql-style","Format and review SQL","#dbe7ff"],["security-review","Security review checklist","#fde9d6"],["slide-format","Slides in the house style","#e4dcf7"],["invoice-rules","Invoice checking rules","#fde68a"]];
let S0={},S1={},S2={},S3={},S4={},S5={},S6={};
function buildWorld(){resetWorld();A=[];
/* step 0: everything preloaded */
S0.task=P("Task: write release notes",300,50,{fs:15,icon:"file-text",fill:AMBER});
S0.cap=T(300,112,"System prompt with every rule-set loaded (example: 5 x 1,200 tokens)",13,{fill:MUTE,wt:600});
S0.bar=G();SK.forEach((s,i)=>{mk("rect",{x:50+i*100,y:130,width:100,height:56,fill:s[2],stroke:EDGE,"stroke-width":1.6},S0.bar);txt(S0.bar,100+i*100,164,["releases","SQL","security","slides","invoices"][i],{fs:13,wt:700,a:"middle"})});
S0.hl=G();mk("rect",{x:50,y:130,width:100,height:56,fill:"none",stroke:GOOD,"stroke-width":4},S0.hl);
S0.need=P("only this one is needed now",100,226,{fs:13,icon:"check",...OKP});
S0.o=P("6,000 tokens loaded, 1,200 used",300,300,{fs:15,icon:"x",...BADP});
S0.n1=T(300,370,"Every task pays for every rule-set, and the window",13.5,{fill:MUTE});S0.n2=T(300,394,"fills with text the task never uses.",13.5,{fill:MUTE});
S0.n3=T(300,440,"Can the agent load know-how only when a task needs it?",14,{fill:TXT,wt:700});
/* step 1: folder */
S1.f=G();panel(S1.f,40,70,520,300,"A skill is a folder","folder");
[["release-notes/",0,"the skill"],["SKILL.md",1,"instructions + short summary"],["scripts/",1,"code the agent can run"],["references/",1,"longer docs, read on demand"],["assets/",1,"templates and files to fill"]].forEach((r,i)=>{const y=150+i*44;txt(S1.f,66+r[1]*30,y,r[0],{fs:15,wt:700});if(i)txt(S1.f,250,y,r[2],{fs:13,fill:MUTE})});
S1.n1=T(300,420,"Only SKILL.md is required. The other folders are optional.",13.5,{fill:MUTE});
S1.n2=T(300,446,"They are plain files: read, edit and version them like code.",13.5,{fill:MUTE});
/* step 2: SKILL.md anatomy */
S2.f=G();panel(S2.f,50,60,500,370,"SKILL.md","file-text");
mk("rect",{x:66,y:112,width:468,height:120,rx:8,fill:AMBER,stroke:EDGE,"stroke-width":1.4},S2.f);
txt(S2.f,80,134,"top block: read for every skill, at start",{fs:12,fill:"#7a3410",wt:600});
txt(S2.f,80,168,"name: release-notes",{fs:14,wt:700});
txt(S2.f,80,194,"description: Writes release notes in our format.",{fs:13.5});
txt(S2.f,80,216,"Use when asked for release notes.",{fs:13.5});
mk("rect",{x:66,y:248,width:468,height:166,rx:8,fill:"#dbe7ff",stroke:EDGE,"stroke-width":1.4},S2.f);
txt(S2.f,80,270,"body: read only when the skill is used",{fs:12,fill:"#1e3a8a",wt:600});
["1. Collect the merged changes","2. Group them: Added, Fixed, Changed","3. Fill the template in assets/","4. Keep each line under 80 characters"].forEach((l,i)=>txt(S2.f,80,304+i*26,l,{fs:13.5}));
S2.n1=T(300,470,"The description tells the agent WHEN to use the skill,",13.5,{fill:MUTE});S2.n2=T(300,494,"so write it for the agent, not for people.",13.5,{fill:MUTE});
/* step 3: level 1 */
S3.f=G();panel(S3.f,40,60,520,300,"Loaded at start: name + description only","list");
SK.forEach((s,i)=>{const y=134+i*40;mk("rect",{x:54,y:y-20,width:492,height:32,rx:6,fill:s[2],"fill-opacity":.75},S3.f);txt(S3.f,64,y,s[0],{fs:13.5,wt:700});txt(S3.f,214,y,s[1],{fs:12.5,fill:MUTE});txt(S3.f,536,y,"~100",{fs:13,wt:600,a:"end"})});
S3.tot=P("5 skills = about 500 tokens (example)",300,410,{fs:15,icon:"coins",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});
S3.n1=T(300,462,"The bodies and files stay on disk. The agent only knows",13.5,{fill:MUTE});S3.n2=T(300,486,"each skill exists and when it applies.",13.5,{fill:MUTE});
/* step 4: level 2 */
S4.t=P("Task: write release notes",300,50,{fs:15,icon:"file-text",fill:AMBER});
S4.a1=R(arrow(svg,300,78,300,120));
S4.d=P("agent compares task with 5 descriptions",300,148,{fs:14,icon:"search",fill:BLUE});
S4.a2=R(arrow(svg,300,176,300,218));
S4.m=P("match: release-notes",300,246,{fs:15,icon:"check",...OKP});
S4.a3=R(arrow(svg,300,274,300,316));
S4.cx=G();txt(S4.cx,60,336,"Context now (example, 6,000 tokens = full bar)",{fs:12,fill:MUTE,wt:600});
mk("rect",{x:60,y:346,width:480,height:30,rx:5,fill:"#e8dfd2",stroke:EDGE,"stroke-width":1.4},S4.cx);
mk("rect",{x:60,y:346,width:40,height:30,rx:5,fill:"#dbe7ff",stroke:EDGE,"stroke-width":1.4},S4.cx);
mk("rect",{x:100,y:346,width:96,height:30,fill:"#cfe5b4",stroke:EDGE,"stroke-width":1.4},S4.cx);
txt(S4.cx,60,402,"descriptions ~500",{fs:12.5,fill:"#1e3a8a",wt:600});txt(S4.cx,196,402,"release-notes body ~1,200",{fs:12.5,fill:"#2c4a17",wt:600});
S4.n1=T(300,452,"Only the matching skill's body is loaded.",13.5,{fill:MUTE});S4.n2=T(300,476,"The other four stay on disk.",13.5,{fill:MUTE});
/* step 5: level 3 */
S5.b=P("SKILL.md body (loaded)",150,70,{fs:14,icon:"file-text",...OKP});
S5.r=P("references/style-guide.md",150,170,{fs:13,icon:"book-open",fill:AMBER});S5.rn=T(150,204,"read only if the task needs it",12.5,{fill:MUTE});
S5.s=P("scripts/collect_changes",150,290,{fs:13.5,icon:"terminal",fill:BLUE});S5.sn=T(150,324,"runs outside the window",12.5,{fill:MUTE});
S5.a=P("assets/template.md",150,400,{fs:13.5,icon:"file",fill:AMBER});S5.an=T(150,434,"filled in by the agent",12.5,{fill:MUTE});
S5.cx=G();panel(S5.cx,360,70,200,330,"Context window","brain");
S5.c1=P("short change list",460,170,{fs:13,icon:"list",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S5.c1n=T(460,204,"~200 tokens (example)",12.5,{fill:MUTE});
S5.c2=P("template text",460,290,{fs:13,icon:"file",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});
S5.ar=[R(arrow(svg,262,290,352,170)),R(arrow(svg,262,400,352,290))];
S5.c3=P("code is not copied in",460,360,{fs:12.5,icon:"x",fill:PAPER,stroke:EDGE});
S5.n1=T(300,488,"Extra files are opened only when the body points to them.",13.5,{fill:MUTE});S5.n2=T(300,512,"A script's output enters the window, not its source code.",13.5,{fill:MUTE});
/* step 6: solved */
S6.f=G();box(S6.f,40,60,520,300);txt(S6.f,60,92,"Tokens in context for this task (example numbers)",{fs:12.5,fill:MUTE,wt:600});
S6.r=[["Before: all rule-sets loaded","6,000",480,"#b45309"],["After: skill loaded on demand","1,900",152,"#3f7a22"]].map((r,i)=>{const y=150+i*100;txt(S6.f,60,y-14,r[0],{fs:14,wt:700});mk("rect",{x:60,y:y,width:480,height:26,rx:5,fill:"#e8dfd2"},S6.f);const f=mk("rect",{x:60,y:y,width:0,height:26,rx:5,fill:r[3]},S6.f);const t=txt(S6.f,540,y-14,r[1],{fs:14,wt:700,a:"end"});t.setAttribute("opacity",0);return{f,t,w:r[2]}});
S6.n=txt(S6.f,60,340,"500 descriptions + 1,200 body + 200 script output = 1,900",{fs:12.5,fill:MUTE});
S6.ok=P("release notes in the team format",300,410,{fs:15,icon:"circle-check",...OKP});
S6.n1=T(300,462,"The format is published as an open standard (agentskills.io),",13,{fill:MUTE});S6.n2=T(300,484,"and several agent products can read the same skill folders.",13,{fill:MUTE});
hid(...A);
}
const STEPS=[
tl=>{SH(tl,[S0.task],.3);inn(tl,S0.cap,.9);tl.to(S0.bar,{autoAlpha:1,duration:.6},1.2);tl.to(S0.hl,{autoAlpha:1,duration:.4},2.4);SH(tl,[S0.need],2.6);SH(tl,[S0.o],3.8);inn(tl,S0.n1,4.6);inn(tl,S0.n2,4.9);inn(tl,S0.n3,5.8)},
tl=>{out(tl,[S0.task,S0.cap,S0.bar,S0.hl,S0.need,S0.o,S0.n1,S0.n2,S0.n3],0,.4);tl.to(S1.f,{autoAlpha:1,duration:.5},.6);inn(tl,S1.n1,2.4);inn(tl,S1.n2,3.0)},
tl=>{out(tl,[S1.f,S1.n1,S1.n2],0,.4);tl.to(S2.f,{autoAlpha:1,duration:.5},.6);inn(tl,S2.n1,3.0);inn(tl,S2.n2,3.4)},
tl=>{out(tl,[S2.f,S2.n1,S2.n2],0,.4);tl.to(S3.f,{autoAlpha:1,duration:.5},.6);SH(tl,[S3.tot],1.8);inn(tl,S3.n1,2.6);inn(tl,S3.n2,2.9)},
tl=>{out(tl,[S3.f,S3.tot,S3.n1,S3.n2],0,.4);SH(tl,[S4.t],.5);[[S4.a1,1.0],[S4.d,1.4],[S4.a2,2.0],[S4.m,2.4],[S4.a3,3.0]].forEach(([e,t])=>e._p?SH(tl,[e],t):draw(tl,e,t,.5));tl.to(S4.cx,{autoAlpha:1,duration:.5},3.6);inn(tl,S4.n1,4.4);inn(tl,S4.n2,4.7)},
tl=>{out(tl,[S4.t,S4.a1,S4.d,S4.a2,S4.m,S4.a3,S4.cx,S4.n1,S4.n2],0,.4);SH(tl,[S5.b,S5.r],.5,.3);inn(tl,S5.rn,1.1);tl.to(S5.cx,{autoAlpha:1,duration:.4},1.2);SH(tl,[S5.s],1.5);inn(tl,S5.sn,1.9);SH(tl,[S5.c1],2.4);inn(tl,S5.c1n,2.7);draw(tl,S5.ar[0],2.2,.5);SH(tl,[S5.a],3.4);inn(tl,S5.an,3.8);draw(tl,S5.ar[1],4.2,.5);SH(tl,[S5.c2],4.7);SH(tl,[S5.c3],5.4);inn(tl,S5.n1,6.0);inn(tl,S5.n2,6.4)},
tl=>{out(tl,[S5.b,S5.r,S5.rn,S5.s,S5.sn,S5.a,S5.an,S5.cx,S5.c1,S5.c1n,S5.c2,S5.c3,...S5.ar,S5.n1,S5.n2],0,.4);tl.set(S6.r[0].f,{attr:{width:0}},0);tl.set(S6.r[1].f,{attr:{width:0}},0);tl.to(S6.f,{autoAlpha:1,duration:.5},.6);
S6.r.forEach((r,i)=>{const at=1.2+i*1.2;tl.to(r.f,{attr:{width:r.w},duration:.8,ease:"power2.out"},at);tl.to(r.t,{opacity:1,duration:.3},at+.5)});SH(tl,[S6.ok],3.8);inn(tl,S6.n1,4.6);inn(tl,S6.n2,4.9)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How does an agent know our team's way of doing things?",h:"Loading every rule up front is wasteful",b:`<p>An agent is asked to <b>write release notes</b> in our team's format. We could paste every rule-set we own into its system prompt: release notes, SQL style, security review, slides, invoices.</p><p>Now each task carries all five, though it needs one.</p>`,k:"Know-how loaded up front costs tokens on every task.",f:"Token numbers are examples."},
{t:"A skill",tag:"STEP 1",q:"What do we do instead?",h:"A skill is a folder of know-how",b:`<p>Put the rules in a <b>skill</b>: a folder with one required file, <b>SKILL.md</b>, plus optional folders for scripts, longer reference docs and templates.</p><p>It packages instructions, code and resources for one job.</p>`,k:"A skill = instructions + scripts + resources in one folder."},
{t:"SKILL.md",tag:"STEP 2",q:"What is inside the main file?",h:"A short summary on top, details below",b:`<p>SKILL.md starts with a small header: the skill's <b>name</b> and a <b>description</b> of what it does and when to use it. The step-by-step instructions come below.</p><p>The header is for choosing the skill, the body is for doing the job.</p>`,k:"Name and description decide when. The body says how.",f:"Folder names and fields follow the open Agent Skills format. Products may add their own extras."},
{t:"Level 1",tag:"STEP 3",q:"What does the agent load at the start?",h:"Only names and descriptions",b:`<p>At start the agent reads just each skill's name and description, about 100 tokens each in our example. Everything else stays on disk.</p><p>This is <b>progressive disclosure</b>: show only as much as is needed, when it is needed.</p>`,k:"Five skills cost about 500 tokens, not 6,000.",f:"Real descriptions vary in length, so real costs differ."},
{t:"Level 2",tag:"STEP 4",q:"What happens when a task arrives?",h:"The matching skill is loaded in full",b:`<p>The agent compares the task with the descriptions and sees that <b>release-notes</b> fits. Only now is its body read into the context.</p><p>The other four bodies never leave the disk.</p>`,k:"The description is the trigger; the body loads on a match."},
{t:"Level 3",tag:"STEP 5",q:"What about long docs and code?",h:"Extra files are read or run only if needed",b:`<p>The body can point to more files. A long style guide is opened only if the task needs it. A <b>script</b> can do the work, such as collecting the merged changes.</p><p>Only the script's output enters the window, not its code.</p>`,k:"Files and scripts cost tokens only when they are used.",f:"This is the usual design. Exact loading rules differ between products."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did we save?",h:"Same result, far fewer tokens",b:`<p>The agent wrote release notes in our format using about <b>1,900</b> tokens instead of 6,000. Other tasks load other skills the same way.</p><p>Skills are plain folders, so teams can share and version them.</p>`,k:"Skills load know-how in layers: name, body, then files.",f:"Numbers are examples. Whether to build a skill or a separate agent is covered in Skill vs agent."}];
const LEARN=["Why preloading everything wastes tokens","What a skill folder contains","What SKILL.md holds","What loads at start","What loads when a skill matches","How files and scripts load"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Only the name and description load at start; the rest loads when needed",1,"Right. That is progressive disclosure."],["The whole skill folder is pasted into every prompt",0,"No. That is the waste skills are designed to avoid."],["Skills cannot contain scripts",0,"No. A skill may bundle scripts and other files next to SKILL.md."]];

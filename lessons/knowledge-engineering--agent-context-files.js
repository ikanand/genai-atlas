/* Running example: a coding agent starting in a new project. Commands are invented examples. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const n0_0=pill(svg,"Agent opens project",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"bot"});S(n0_0,{x:170,y:156});
const a0_0=arrow(svg,170,173,170,235);
const n0_1=pill(svg,"Guesses: npm test",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"wrench"});S(n0_1,{x:170,y:252});
const a0_1=arrow(svg,170,269,170,331);
const t0_1=mk("g",{},svg);
txt(t0_1,330,256,"this project uses make",{fs:13,fill:MUTE});
const n0_2=pill(svg,"Command fails",{fs:13.5,fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD,icon:"x"});S(n0_2,{x:170,y:348});
const t0_2=mk("g",{},svg);
txt(t0_2,330,352,"time wasted, every session",{fs:13,fill:MUTE});
const pk0=dot(svg);
E0.push(n0_0,a0_0,n0_1,a0_1,t0_1,n0_2,t0_2);
E0.push(pk0);
Object.assign(W,{n0_0,a0_0,n0_1,a0_1,t0_1,n0_2,t0_2,pk0});
const E1=[];W.s1=E1;
const c1_0=panel(svg,20,140,560,158,"AGENTS.md","file-text",{head:"#d9ecc6"});
txt(c1_0,34,206,"plain markdown",{fs:13,fill:TXT,wt:500});
txt(c1_0,34,232,"in the project root",{fs:13,fill:TXT,wt:500});
txt(c1_0,34,258,"read at session start",{fs:13,fill:TXT,wt:500});
txt(c1_0,34,284,"for any agent",{fs:13,fill:TXT,wt:500});
const nt1_0=txt(svg,300,512,"It travels with the code in version control.",{fs:13,fill:MUTE,a:"middle"});
E1.push(c1_0,nt1_0);
Object.assign(W,{c1_0,nt1_0});
const E2=[];W.s2=E2;
const n2_0=pill(svg,"CLAUDE.md",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"file-text",w:183});S(n2_0,{x:150,y:190});
const t2_0=mk("g",{},svg);
txt(t2_0,150,226,"contains the line",{fs:12,fill:MUTE,a:"middle"});
txt(t2_0,150,244,"@AGENTS.md",{fs:12,fill:MUTE,a:"middle"});
const a2_0=arrow(svg,264,190,336,190);
const n2_1=pill(svg,"AGENTS.md",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"file-text",w:183});S(n2_1,{x:450,y:190});
const t2_1=mk("g",{},svg);
txt(t2_1,450,226,"holds the real",{fs:12,fill:MUTE,a:"middle"});
txt(t2_1,450,244,"rules",{fs:12,fill:MUTE,a:"middle"});
const nt2_0=txt(svg,300,512,"One copy of the rules, two entry points.",{fs:13,fill:MUTE,a:"middle"});
E2.push(n2_0,t2_0,a2_0,n2_1,t2_1,nt2_0);
Object.assign(W,{n2_0,t2_0,a2_0,n2_1,t2_1,nt2_0});
const E3=[];W.s3=E3;
const tb3=panel(svg,20,140,560,222,"Sections (examples)","list",{head:"#dbe7ff"});
txt(tb3,34,202,"Section",{fs:12,fill:MUTE,wt:600});
txt(tb3,186,202,"Example line",{fs:12,fill:MUTE,wt:600});
const r3_0=mk("g",{},svg);
txt(r3_0,34,242,"Commands",{fs:13,fill:TXT,wt:700});
txt(r3_0,186,242,"run tests with make test",{fs:13,fill:TXT,wt:500});
const r3_1=mk("g",{},svg);
txt(r3_1,34,276,"Layout",{fs:13,fill:TXT,wt:700});
txt(r3_1,186,276,"app code is in src/",{fs:13,fill:TXT,wt:500});
const r3_2=mk("g",{},svg);
txt(r3_2,34,310,"Rules",{fs:13,fill:TXT,wt:700});
txt(r3_2,186,310,"never commit secrets",{fs:13,fill:TXT,wt:500});
const r3_3=mk("g",{},svg);
txt(r3_3,34,344,"Workflow",{fs:13,fill:TXT,wt:700});
txt(r3_3,186,344,"open a pull request with tests",{fs:13,fill:TXT,wt:500});
E3.push(tb3,r3_0,r3_1,r3_2,r3_3);
Object.assign(W,{tb3,r3_0,r3_1,r3_2,r3_3});
const E4=[];W.s4=E4;
const c4_0=panel(svg,20,140,272,132,"Good","circle-check",{head:"#d9ecc6"});
txt(c4_0,34,206,"short and specific",{fs:13,fill:GOOD,wt:600});
txt(c4_0,34,232,"checked by tests",{fs:13,fill:GOOD,wt:600});
txt(c4_0,34,258,"updated with code",{fs:13,fill:GOOD,wt:600});
const c4_1=panel(svg,308,140,272,132,"Bad","x",{head:"#fbd5c8"});
txt(c4_1,322,206,"long essays",{fs:13,fill:BAD,wt:600});
txt(c4_1,322,232,"stale commands",{fs:13,fill:BAD,wt:600});
txt(c4_1,322,258,"secrets inside",{fs:13,fill:BAD,wt:600});
E4.push(c4_0,c4_1);
Object.assign(W,{c4_0,c4_1});
const E5=[];W.s5=E5;
const n5_0=pill(svg,"Agent opens project",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"bot"});S(n5_0,{x:170,y:154});
const a5_0=arrow(svg,170,171,170,233);
const n5_1=pill(svg,"Reads AGENTS.md",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"file-text"});S(n5_1,{x:170,y:250});
const a5_1=arrow(svg,170,267,170,329);
const t5_1=mk("g",{},svg);
txt(t5_1,330,254,"finds make test",{fs:13,fill:MUTE});
const n5_2=pill(svg,"Runs make test",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n5_2,{x:170,y:346});
const pk5=dot(svg);
const bd5=pill(svg,"Right command, first try",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd5,{x:300,y:482});
E5.push(n5_0,a5_0,n5_1,a5_1,t5_1,n5_2,bd5);
E5.push(pk5);
Object.assign(W,{n5_0,a5_0,n5_1,a5_1,t5_1,n5_2,bd5,pk5});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5);
}
const STEPS=[
tl=>{const {n0_0,a0_0,n0_1,a0_1,t0_1,n0_2,t0_2,pk0}=W;inn(tl,n0_0,0.50,{x:170,y0:156});inn(tl,a0_0,0.80);inn(tl,n0_1,0.95,{x:170,y0:252});inn(tl,a0_1,1.25);inn(tl,t0_1,1.40);inn(tl,n0_2,1.55,{x:170,y0:348});inn(tl,t0_2,1.85);tl.set(pk0,{x:170,y:156,autoAlpha:1},2.00);tl.to(pk0,{y:348,duration:1.05,ease:"power1.inOut"},2.00);tl.to(pk0,{autoAlpha:0,duration:.2},3.05);},
tl=>{const {c1_0,nt1_0}=W;out(tl,[...W.s0],0,.35);inn(tl,c1_0,0.50);inn(tl,nt1_0,1.00);},
tl=>{const {n2_0,t2_0,a2_0,n2_1,t2_1,nt2_0}=W;out(tl,[...W.s1],0,.35);inn(tl,n2_0,0.50,{x:150,y0:190});inn(tl,t2_0,0.80);inn(tl,a2_0,0.95);inn(tl,n2_1,1.10,{x:450,y0:190});inn(tl,t2_1,1.40);inn(tl,nt2_0,1.75);},
tl=>{const {tb3,r3_0,r3_1,r3_2,r3_3}=W;out(tl,[...W.s2],0,.35);inn(tl,tb3,0.50);inn(tl,r3_0,0.65);inn(tl,r3_1,0.95);inn(tl,r3_2,1.25);inn(tl,r3_3,1.55);},
tl=>{const {c4_0,c4_1}=W;out(tl,[...W.s3],0,.35);inn(tl,c4_0,0.50);inn(tl,c4_1,0.80);},
tl=>{const {n5_0,a5_0,n5_1,a5_1,t5_1,n5_2,bd5,pk5}=W;out(tl,[...W.s4],0,.35);inn(tl,n5_0,0.50,{x:170,y0:154});inn(tl,a5_0,0.80);inn(tl,n5_1,0.95,{x:170,y0:250});inn(tl,a5_1,1.25);inn(tl,t5_1,1.40);inn(tl,n5_2,1.55,{x:170,y0:346});inn(tl,bd5,2.05,{x:300,y0:482});tl.set(pk5,{x:170,y:154,autoAlpha:1},2.25);tl.to(pk5,{y:346,duration:1.05,ease:"power1.inOut"},2.25);tl.to(pk5,{autoAlpha:0,duration:.2},3.30);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "What goes wrong without instructions?",
"h": "The agent guesses",
"b": "<p>A coding agent opens a project it has never seen. It does not know the test command, so it tries one that this project does not use.</p><p>Every new session repeats the same guess.</p>",
"k": "An agent starts each session knowing nothing about your project."
},
{
"t": "AGENTS.md",
"tag": "STEP 1",
"q": "Where can we write the rules down?",
"h": "AGENTS.md",
"b": "<p><b>AGENTS.md</b> is a plain markdown file in the project root. It is an open convention that many coding agents read when they start.</p><p>Write it for a new teammate who cannot ask questions.</p>",
"k": "One file, read before the first command."
},
{
"t": "CLAUDE.md",
"tag": "STEP 2",
"q": "What about tool-specific files?",
"h": "CLAUDE.md",
"b": "<p>Claude Code reads a file named <b>CLAUDE.md</b>. Other tools use their own names.</p><p>To avoid two copies, CLAUDE.md can import AGENTS.md with a line like @AGENTS.md.</p>",
"k": "Keep one source of truth and point other files at it.",
"f": "File names and import syntax can differ by tool; check each tool's docs."
},
{
"t": "Content",
"tag": "STEP 3",
"q": "What should the file say?",
"h": "What to put in them",
"b": "<p>Put what the agent cannot guess: commands, where things live, rules and how to work.</p><p>Each line should answer a question the agent would otherwise get wrong.</p>",
"k": "Commands, layout, rules, workflow."
},
{
"t": "Keep short",
"tag": "STEP 4",
"q": "Why not write everything?",
"h": "Short and current",
"b": "<p>The file is placed in context every session, so each line costs tokens and attention (see Context window).</p><p>Old or wrong lines are worse than none, so review it like code.</p>",
"k": "Short, specific, reviewed."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "What does our agent do now?",
"h": "It starts with the right command",
"b": "<p>The agent reads AGENTS.md first, sees make test and uses it.</p><p>No guessing, no wasted turn.</p>",
"k": "Written conventions beat guessing."
}
];
const LEARN=["AGENTS.md", "Tool-specific files", "The four useful sections", "Good and bad files", "The same project with a context file"];
const LMAP=[0, 1, 2, 3, 4, 5];
const MQ=[["It is loaded into context every session, so extra text costs tokens and attention", 1, "Right. Keep only what the agent cannot guess."], ["Because markdown files cannot be long", 0, "No. Length is allowed; it just costs context."], ["Because agents ignore files longer than a page", 0, "No. They read it, but long files can bury the key points."]];

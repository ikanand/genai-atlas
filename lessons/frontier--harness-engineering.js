/* Running example: a coding agent asked to fix a failing test. Steps are invented examples. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const c0_0=panel(svg,20,140,272,132,"Plain chat","message-square",{head:"#fde68a"});
txt(c0_0,34,206,"suggests a fix",{fs:13,fill:TXT,wt:500});
txt(c0_0,34,232,"cannot open files",{fs:13,fill:BAD,wt:600});
txt(c0_0,34,258,"cannot run tests",{fs:13,fill:BAD,wt:600});
const c0_1=panel(svg,308,140,272,132,"With a harness","wrench",{head:"#d9ecc6"});
txt(c0_1,322,206,"opens the file",{fs:13,fill:GOOD,wt:600});
txt(c0_1,322,232,"runs the test",{fs:13,fill:GOOD,wt:600});
txt(c0_1,322,258,"sees the result",{fs:13,fill:GOOD,wt:600});
E0.push(c0_0,c0_1);
Object.assign(W,{c0_0,c0_1});
const E1=[];W.s1=E1;
const n1_0=pill(svg,"Model asks: run_tests",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain"});S(n1_0,{x:170,y:156});
const a1_0=arrow(svg,170,173,170,235);
const n1_1=pill(svg,"Harness runs the tool",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"wrench"});S(n1_1,{x:170,y:252});
const a1_1=arrow(svg,170,269,170,331);
const t1_1=mk("g",{},svg);
txt(t1_1,330,256,"in a sandbox",{fs:13,fill:MUTE});
const n1_2=pill(svg,"Result goes back",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"file-text"});S(n1_2,{x:170,y:348});
const t1_2=mk("g",{},svg);
txt(t1_2,330,352,"1 test failing",{fs:13,fill:MUTE});
const pk1=dot(svg);
E1.push(n1_0,a1_0,n1_1,a1_1,t1_1,n1_2,t1_2);
E1.push(pk1);
Object.assign(W,{n1_0,a1_0,n1_1,a1_1,t1_1,n1_2,t1_2,pk1});
const E2=[];W.s2=E2;
const n2_0=pill(svg,"Model picks",{fs:13,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain",w:88});S(n2_0,{x:82,y:190});
const a2_0=arrow(svg,149,190,161,190);
const n2_1=pill(svg,"Run tool",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"wrench",w:88});S(n2_1,{x:228,y:190});
const a2_1=arrow(svg,294,190,306,190);
const n2_2=pill(svg,"Add result",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"file-text",w:88});S(n2_2,{x:372,y:190});
const a2_2=arrow(svg,439,190,451,190);
const n2_3=pill(svg,"Repeat",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"repeat",w:88});S(n2_3,{x:518,y:190});
const nt2_0=txt(svg,300,512,"Stops on done, or on a limit.",{fs:13,fill:MUTE,a:"middle"});
E2.push(n2_0,a2_0,n2_1,a2_1,n2_2,a2_2,n2_3,nt2_0);
Object.assign(W,{n2_0,a2_0,n2_1,a2_1,n2_2,a2_2,n2_3,nt2_0});
const E3=[];W.s3=E3;
const tb3=panel(svg,20,140,560,222,"What goes in the window (example)","layers",{head:"#dbe7ff"});
txt(tb3,34,202,"Item",{fs:12,fill:MUTE,wt:600});
txt(tb3,324,202,"Kept",{fs:12,fill:MUTE,wt:600});
const r3_0=mk("g",{},svg);
txt(r3_0,34,242,"rules and instructions",{fs:13,fill:TXT,wt:700});
txt(r3_0,324,242,"always",{fs:13,fill:GOOD,wt:500});
const r3_1=mk("g",{},svg);
txt(r3_1,34,276,"the failing test output",{fs:13,fill:TXT,wt:700});
txt(r3_1,324,276,"latest",{fs:13,fill:GOOD,wt:500});
const r3_2=mk("g",{},svg);
txt(r3_2,34,310,"files it read",{fs:13,fill:TXT,wt:700});
txt(r3_2,324,310,"relevant parts",{fs:13,fill:GOOD,wt:500});
const r3_3=mk("g",{},svg);
txt(r3_3,34,344,"steps from long ago",{fs:13,fill:TXT,wt:700});
txt(r3_3,324,344,"summarised",{fs:13,fill:TXT,wt:500});
E3.push(tb3,r3_0,r3_1,r3_2,r3_3);
Object.assign(W,{tb3,r3_0,r3_1,r3_2,r3_3});
const E4=[];W.s4=E4;
const tb4=panel(svg,20,140,560,222,"Action rules (example)","shield-check",{head:"#dbe7ff"});
txt(tb4,34,202,"Action",{fs:12,fill:MUTE,wt:600});
txt(tb4,324,202,"Rule",{fs:12,fill:MUTE,wt:600});
const r4_0=mk("g",{},svg);
txt(r4_0,34,242,"read project files",{fs:13,fill:TXT,wt:700});
txt(r4_0,324,242,"allow",{fs:13,fill:GOOD,wt:500});
const r4_1=mk("g",{},svg);
txt(r4_1,34,276,"edit project files",{fs:13,fill:TXT,wt:700});
txt(r4_1,324,276,"allow",{fs:13,fill:GOOD,wt:500});
const r4_2=mk("g",{},svg);
txt(r4_2,34,310,"run shell commands",{fs:13,fill:TXT,wt:700});
txt(r4_2,324,310,"ask the user",{fs:13,fill:TXT,wt:500});
const r4_3=mk("g",{},svg);
txt(r4_3,34,344,"delete outside the project",{fs:13,fill:TXT,wt:700});
txt(r4_3,324,344,"deny",{fs:13,fill:BAD,wt:500});
E4.push(tb4,r4_0,r4_1,r4_2,r4_3);
Object.assign(W,{tb4,r4_0,r4_1,r4_2,r4_3});
const E5=[];W.s5=E5;
const c5_0=panel(svg,20,140,272,132,"Change the model","brain",{head:"#dbe7ff"});
txt(c5_0,34,206,"new weights",{fs:13,fill:TXT,wt:500});
txt(c5_0,34,232,"costly",{fs:13,fill:TXT,wt:500});
txt(c5_0,34,258,"outside your control",{fs:13,fill:TXT,wt:500});
const c5_1=panel(svg,308,140,272,132,"Change the harness","wrench",{head:"#d9ecc6"});
txt(c5_1,322,206,"better tool names",{fs:13,fill:TXT,wt:500});
txt(c5_1,322,232,"clearer feedback",{fs:13,fill:TXT,wt:500});
txt(c5_1,322,258,"in your control",{fs:13,fill:TXT,wt:500});
E5.push(c5_0,c5_1);
Object.assign(W,{c5_0,c5_1});
const E6=[];W.s6=E6;
const n6_0=pill(svg,"Failing test",{fs:13.5,fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD,icon:"x"});S(n6_0,{x:170,y:154});
const a6_0=arrow(svg,170,171,170,233);
const n6_1=pill(svg,"Read, edit, run",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"wrench"});S(n6_1,{x:170,y:250});
const a6_1=arrow(svg,170,267,170,329);
const t6_1=mk("g",{},svg);
txt(t6_1,330,254,"tool calls in a loop",{fs:13,fill:MUTE});
const n6_2=pill(svg,"Test passes",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n6_2,{x:170,y:346});
const pk6=dot(svg);
const bd6=pill(svg,"Tools, loop, context, permissions",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6);
E6.push(pk6);
Object.assign(W,{n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {c0_0,c0_1}=W;inn(tl,c0_0,0.50);inn(tl,c0_1,0.80);},
tl=>{const {n1_0,a1_0,n1_1,a1_1,t1_1,n1_2,t1_2,pk1}=W;out(tl,[...W.s0],0,.35);inn(tl,n1_0,0.50,{x:170,y0:156});inn(tl,a1_0,0.80);inn(tl,n1_1,0.95,{x:170,y0:252});inn(tl,a1_1,1.25);inn(tl,t1_1,1.40);inn(tl,n1_2,1.55,{x:170,y0:348});inn(tl,t1_2,1.85);tl.set(pk1,{x:170,y:156,autoAlpha:1},2.00);tl.to(pk1,{y:348,duration:1.05,ease:"power1.inOut"},2.00);tl.to(pk1,{autoAlpha:0,duration:.2},3.05);},
tl=>{const {n2_0,a2_0,n2_1,a2_1,n2_2,a2_2,n2_3,nt2_0}=W;out(tl,[...W.s1],0,.35);inn(tl,n2_0,0.50,{x:82,y0:190});inn(tl,a2_0,1.00);inn(tl,n2_1,1.25,{x:228,y0:190});inn(tl,a2_1,1.75);inn(tl,n2_2,2.00,{x:372,y0:190});inn(tl,a2_2,2.50);inn(tl,n2_3,2.75,{x:518,y0:190});inn(tl,nt2_0,3.45);},
tl=>{const {tb3,r3_0,r3_1,r3_2,r3_3}=W;out(tl,[...W.s2],0,.35);inn(tl,tb3,0.50);inn(tl,r3_0,0.65);inn(tl,r3_1,0.95);inn(tl,r3_2,1.25);inn(tl,r3_3,1.55);},
tl=>{const {tb4,r4_0,r4_1,r4_2,r4_3}=W;out(tl,[...W.s3],0,.35);inn(tl,tb4,0.50);inn(tl,r4_0,0.65);inn(tl,r4_1,0.95);inn(tl,r4_2,1.25);inn(tl,r4_3,1.55);},
tl=>{const {c5_0,c5_1}=W;out(tl,[...W.s4],0,.35);inn(tl,c5_0,0.50);inn(tl,c5_1,0.80);},
tl=>{const {n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6}=W;out(tl,[...W.s5],0,.35);inn(tl,n6_0,0.50,{x:170,y0:154});inn(tl,a6_0,0.80);inn(tl,n6_1,0.95,{x:170,y0:250});inn(tl,a6_1,1.25);inn(tl,t6_1,1.40);inn(tl,n6_2,1.55,{x:170,y0:346});inn(tl,bd6,2.05,{x:300,y0:482});tl.set(pk6,{x:170,y:154,autoAlpha:1},2.25);tl.to(pk6,{y:346,duration:1.05,ease:"power1.inOut"},2.25);tl.to(pk6,{autoAlpha:0,duration:.2},3.30);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why is a model alone not enough?",
"h": "A model cannot act by itself",
"b": "<p>We ask a model to fix a failing test. In a plain chat it can only suggest code: it cannot open the file, run the test or see the result.</p><p>Something must give it hands and eyes.</p>",
"k": "A model only produces text; the harness lets it act."
},
{
"t": "Tools",
"tag": "STEP 1",
"q": "How does it get hands?",
"h": "Tools",
"b": "<p>A <b>tool</b> is an action the model may request, such as read_file or run_tests. The harness runs it and returns the result.</p><p>Clear names and descriptions matter, because the model chooses tools by reading them.</p>",
"k": "Tools are the model's hands."
},
{
"t": "Loop",
"tag": "STEP 2",
"q": "How does it keep working?",
"h": "The loop",
"b": "<p>The harness repeats: ask the model, run the tool it chose, add the result, ask again.</p><p>It stops when the model says it is done or a limit is hit (see The agent loop).</p>",
"k": "A loop turns single answers into progress."
},
{
"t": "Context",
"tag": "STEP 3",
"q": "What does the model see?",
"h": "Context",
"b": "<p>Only what fits in the context window. The harness picks what goes in: instructions, files it opened and test output, and a short summary of old steps.</p><p>Too much hides the point; too little leaves the model guessing.</p>",
"k": "The harness decides what the model sees."
},
{
"t": "Permissions",
"tag": "STEP 4",
"q": "What stops mistakes?",
"h": "Permissions",
"b": "<p>Not every action should be allowed. The harness checks each request against rules: allow, ask the user, or deny.</p><p>This limits damage when the model is wrong.</p>",
"k": "Permissions bound the harm."
},
{
"t": "Same model",
"tag": "STEP 5",
"q": "Where do improvements come from?",
"h": "Change the harness, not just the model",
"b": "<p>With the same model, better tools and clearer feedback can change results a lot. Research on software agents found the design of the interface mattered.</p><p>So harness work is real engineering.</p>",
"k": "Harness design is a lever as large as model choice.",
"f": "Claims about size of effect depend on the task; see the SWE-agent paper."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "What happens to the failing test now?",
"h": "Test fixed",
"b": "<p>The model reads the test, edits the file, runs the test again and sees it pass. Each step was a tool call inside permissions.</p><p>The harness made the same model useful.</p>",
"k": "Tools, loop, context and permissions make a model act safely."
}
];
const LEARN=["Tools", "The loop", "Context", "Permissions", "Model or harness", "The failing test fixed"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["Tools, loop, context and permissions", 1, "Right. Those four shape what the model can do."], ["Model, data, GPU and cost", 0, "No. Those are about training and serving."], ["Prompt, answer, score and log", 0, "No. That is a request and its evaluation."]];

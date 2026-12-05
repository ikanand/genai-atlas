/* Running example: an in-browser agent asked to book a table for 2 at 7pm on a restaurant site. Names are invented. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const ex0=pill(svg,"Book a table for 2 at 7pm",{fs:14,icon:"message-square",fill:"#fffaf3"});S(ex0,{x:300,y:40});
const n0_0=pill(svg,"Agent reads the page",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"bot"});S(n0_0,{x:170,y:183});
const a0_0=arrow(svg,170,200,170,262);
const n0_1=pill(svg,"Guesses buttons",{fs:13.5,fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD,icon:"x"});S(n0_1,{x:170,y:279});
const a0_1=arrow(svg,170,296,170,358);
const t0_1=mk("g",{},svg);
txt(t0_1,330,283,"pixels and layout",{fs:13,fill:MUTE});
const n0_2=pill(svg,"Pop-up appears",{fs:13.5,fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD,icon:"x"});S(n0_2,{x:170,y:375});
const t0_2=mk("g",{},svg);
txt(t0_2,330,379,"the guess fails",{fs:13,fill:MUTE});
const pk0=dot(svg);
E0.push(ex0,n0_0,a0_0,n0_1,a0_1,t0_1,n0_2,t0_2);
E0.push(pk0);
Object.assign(W,{ex0,n0_0,a0_0,n0_1,a0_1,t0_1,n0_2,t0_2,pk0});
const E1=[];W.s1=E1;
const n1_0=pill(svg,"Web page",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"globe",w:183});S(n1_0,{x:150,y:190});
const t1_0=mk("g",{},svg);
txt(t1_0,150,226,"offers book_table",{fs:12,fill:MUTE,a:"middle"});
txt(t1_0,150,244,"(date, time, people)",{fs:12,fill:MUTE,a:"middle"});
const a1_0=arrow(svg,264,190,336,190);
const n1_1=pill(svg,"In-browser agent",{fs:13,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"bot",w:183});S(n1_1,{x:450,y:190});
const t1_1=mk("g",{},svg);
txt(t1_1,450,226,"calls the tool",{fs:12,fill:MUTE,a:"middle"});
E1.push(n1_0,t1_0,a1_0,n1_1,t1_1);
Object.assign(W,{n1_0,t1_0,a1_0,n1_1,t1_1});
const E2=[];W.s2=E2;
const c2_0=panel(svg,20,140,560,184,"Declarative","file-text",{head:"#d9ecc6"});
txt(c2_0,34,206,"on an HTML form",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,232,"for standard actions",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,258,"little new code",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,284,"page author adds a",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,310,"description for agents",{fs:13,fill:TXT,wt:500});
E2.push(c2_0);
Object.assign(W,{c2_0});
const E3=[];W.s3=E3;
const tb3=panel(svg,20,140,560,222,"A registered tool (simplified)","wrench",{head:"#dbe7ff"});
txt(tb3,34,202,"Part",{fs:12,fill:MUTE,wt:600});
txt(tb3,211,202,"Example",{fs:12,fill:MUTE,wt:600});
const r3_0=mk("g",{},svg);
txt(r3_0,34,242,"name",{fs:13,fill:TXT,wt:700});
txt(r3_0,211,242,"book_table",{fs:13,fill:TXT,wt:500});
const r3_1=mk("g",{},svg);
txt(r3_1,34,276,"description",{fs:13,fill:TXT,wt:700});
txt(r3_1,211,276,"books a table at this restaurant",{fs:13,fill:TXT,wt:500});
const r3_2=mk("g",{},svg);
txt(r3_2,34,310,"input schema",{fs:13,fill:TXT,wt:700});
txt(r3_2,211,310,"date, time, people",{fs:13,fill:TXT,wt:500});
const r3_3=mk("g",{},svg);
txt(r3_3,34,344,"handler",{fs:13,fill:TXT,wt:700});
txt(r3_3,211,344,"page code that books it",{fs:13,fill:TXT,wt:500});
E3.push(tb3,r3_0,r3_1,r3_2,r3_3);
Object.assign(W,{tb3,r3_0,r3_1,r3_2,r3_3});
const E4=[];W.s4=E4;
const n4_0=pill(svg,"Agent: book_table(2, 7pm)",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"bot"});S(n4_0,{x:170,y:156});
const a4_0=arrow(svg,170,173,170,235);
const n4_1=pill(svg,"Page runs its handler",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"globe"});S(n4_1,{x:170,y:252});
const a4_1=arrow(svg,170,269,170,331);
const t4_1=mk("g",{},svg);
txt(t4_1,330,256,"in the user's session",{fs:13,fill:MUTE});
const n4_2=pill(svg,"Result: booked",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n4_2,{x:170,y:348});
const pk4=dot(svg);
E4.push(n4_0,a4_0,n4_1,a4_1,t4_1,n4_2);
E4.push(pk4);
Object.assign(W,{n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,pk4});
const E5=[];W.s5=E5;
const tb5=panel(svg,20,140,560,222,"Status (at the time of writing)","gauge",{head:"#dbe7ff"});
txt(tb5,34,202,"Item",{fs:12,fill:MUTE,wt:600});
txt(tb5,227,202,"State",{fs:12,fill:MUTE,wt:600});
const r5_0=mk("g",{},svg);
txt(r5_0,34,242,"Specification",{fs:13,fill:TXT,wt:700});
txt(r5_0,227,242,"draft community report",{fs:13,fill:TXT,wt:500});
const r5_1=mk("g",{},svg);
txt(r5_1,34,276,"W3C standard",{fs:13,fill:TXT,wt:700});
txt(r5_1,227,276,"not yet",{fs:13,fill:BAD,wt:500});
const r5_2=mk("g",{},svg);
txt(r5_2,34,310,"Chrome",{fs:13,fill:TXT,wt:700});
txt(r5_2,227,310,"early preview",{fs:13,fill:TXT,wt:500});
const r5_3=mk("g",{},svg);
txt(r5_3,34,344,"Other browsers",{fs:13,fill:TXT,wt:700});
txt(r5_3,227,344,"not confirmed here",{fs:13,fill:TXT,wt:500});
E5.push(tb5,r5_0,r5_1,r5_2,r5_3);
Object.assign(W,{tb5,r5_0,r5_1,r5_2,r5_3});
const E6=[];W.s6=E6;
const n6_0=pill(svg,"Book a table for 2 at 7pm",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"message-square"});S(n6_0,{x:170,y:154});
const a6_0=arrow(svg,170,171,170,233);
const n6_1=pill(svg,"Call page tool book_table",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"wrench"});S(n6_1,{x:170,y:250});
const a6_1=arrow(svg,170,267,170,329);
const t6_1=mk("g",{},svg);
txt(t6_1,330,254,"no button guessing",{fs:13,fill:MUTE});
const n6_2=pill(svg,"Table booked",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n6_2,{x:170,y:346});
const pk6=dot(svg);
const bd6=pill(svg,"Structured tools on the page",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6);
E6.push(pk6);
Object.assign(W,{n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {ex0,n0_0,a0_0,n0_1,a0_1,t0_1,n0_2,t0_2,pk0}=W;inn(tl,ex0,.3,{x:300,y0:40});inn(tl,n0_0,0.50,{x:170,y0:183});inn(tl,a0_0,0.80);inn(tl,n0_1,0.95,{x:170,y0:279});inn(tl,a0_1,1.25);inn(tl,t0_1,1.40);inn(tl,n0_2,1.55,{x:170,y0:375});inn(tl,t0_2,1.85);tl.set(pk0,{x:170,y:183,autoAlpha:1},2.00);tl.to(pk0,{y:375,duration:1.05,ease:"power1.inOut"},2.00);tl.to(pk0,{autoAlpha:0,duration:.2},3.05);},
tl=>{const {n1_0,t1_0,a1_0,n1_1,t1_1}=W;out(tl,[...W.s0],0,.35);inn(tl,n1_0,0.50,{x:150,y0:190});inn(tl,t1_0,1.00);inn(tl,a1_0,1.25);inn(tl,n1_1,1.50,{x:450,y0:190});inn(tl,t1_1,2.00);},
tl=>{const {c2_0}=W;out(tl,[...W.s1],0,.35);inn(tl,c2_0,0.50);},
tl=>{const {tb3,r3_0,r3_1,r3_2,r3_3}=W;out(tl,[...W.s2],0,.35);inn(tl,tb3,0.50);inn(tl,r3_0,0.65);inn(tl,r3_1,0.95);inn(tl,r3_2,1.25);inn(tl,r3_3,1.55);},
tl=>{const {n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,pk4}=W;out(tl,[...W.s3],0,.35);inn(tl,n4_0,0.50,{x:170,y0:156});inn(tl,a4_0,0.80);inn(tl,n4_1,0.95,{x:170,y0:252});inn(tl,a4_1,1.25);inn(tl,t4_1,1.40);inn(tl,n4_2,1.55,{x:170,y0:348});tl.set(pk4,{x:170,y:156,autoAlpha:1},1.85);tl.to(pk4,{y:348,duration:1.05,ease:"power1.inOut"},1.85);tl.to(pk4,{autoAlpha:0,duration:.2},2.90);},
tl=>{const {tb5,r5_0,r5_1,r5_2,r5_3}=W;out(tl,[...W.s4],0,.35);inn(tl,tb5,0.50);inn(tl,r5_0,0.65);inn(tl,r5_1,0.95);inn(tl,r5_2,1.25);inn(tl,r5_3,1.55);},
tl=>{const {n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6}=W;out(tl,[...W.s5],0,.35);inn(tl,n6_0,0.50,{x:170,y0:154});inn(tl,a6_0,0.80);inn(tl,n6_1,0.95,{x:170,y0:250});inn(tl,a6_1,1.25);inn(tl,t6_1,1.40);inn(tl,n6_2,1.55,{x:170,y0:346});inn(tl,bd6,2.05,{x:300,y0:482});tl.set(pk6,{x:170,y:154,autoAlpha:1},2.25);tl.to(pk6,{y:346,duration:1.05,ease:"power1.inOut"},2.25);tl.to(pk6,{autoAlpha:0,duration:.2},3.30);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "How does an agent use a web page today?",
"h": "Guessing at the page",
"b": "<p>Our agent must book a table for 2 at 7pm. It looks at the page and guesses which fields and buttons to use.</p><p>A redesign, a pop-up or a hidden menu can break the guess.</p>",
"k": "Agents act through pages built for human eyes."
},
{
"t": "Idea",
"tag": "STEP 1",
"q": "What if the page told the agent what it offers?",
"h": "The page publishes tools",
"b": "<p><b>WebMCP</b> lets a page publish <b>tools</b> to an in-browser agent: named actions like book_table with typed inputs.</p><p>It borrows the idea of MCP tools (see What MCP is and why), but the page itself offers them.</p>",
"k": "The site declares what an agent may do.",
"f": "WebMCP is a draft community proposal with an early Chrome preview; details may change."
},
{
"t": "Declarative",
"tag": "STEP 2",
"q": "What is the easy way?",
"h": "Declarative API",
"b": "<p>The <b>declarative API</b> describes standard actions directly on HTML forms the page already has.</p><p>The booking form becomes a tool with little new code.</p>",
"k": "Reuse the form you already have.",
"f": "The exact attribute names are not shown because the draft is still changing."
},
{
"t": "Imperative",
"tag": "STEP 3",
"q": "What about dynamic pages?",
"h": "Imperative API",
"b": "<p>The <b>imperative API</b> uses JavaScript: the page registers a tool with a name, a description and an input schema, plus a function to run.</p><p>When the agent calls the tool, that function does the booking.</p>",
"k": "JavaScript registers tools for complex actions.",
"f": "The entry point object has changed between drafts; check the current spec."
},
{
"t": "Call",
"tag": "STEP 4",
"q": "What happens when the agent calls it?",
"h": "One structured call",
"b": "<p>The agent sends book_table with 2 people at 7pm. The page runs its own handler and returns the result.</p><p>No guessing at buttons.</p>",
"k": "A typed call replaces click-guessing."
},
{
"t": "Status",
"tag": "STEP 5",
"q": "Can I use it today?",
"h": "Draft and early preview",
"b": "<p>WebMCP is a draft report of a W3C community group, not a W3C standard. Chrome offers an early preview.</p><p>Because tools act in the user's logged-in session, consent and permissions matter.</p>",
"k": "Promising, early, and still changing.",
"f": "Status can change quickly; check the spec and Chrome documentation."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "So how does the table get booked?",
"h": "With a tool call",
"b": "<p>The page offered book_table. The agent called it with 2 people at 7pm, and the page did the booking.</p><p>Reliable, structured and visible to the user.</p>",
"k": "Pages offer tools; agents call them."
}
];
const LEARN=["The idea", "Declarative API", "Imperative API", "The call", "Browser support", "The booking done"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["Declarative, on HTML forms, and imperative, in JavaScript", 1, "Right. The page can describe tools either way."], ["Client and server", 0, "No. Those are MCP roles covered earlier."], ["Read and write", 0, "No. Those are not the WebMCP API names."]];

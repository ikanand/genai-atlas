/* Running example: a user says on Monday that they are vegetarian and asks for dinner ideas on Tuesday. Invented example. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const c0_0=panel(svg,20,140,272,106,"Monday chat","message-square",{head:"#fde68a"});
txt(c0_0,34,206,"I am vegetarian.",{fs:13,fill:TXT,wt:500});
const c0_1=panel(svg,308,140,272,106,"Tuesday chat","message-square",{head:"#fde68a"});
txt(c0_1,322,206,"Dinner ideas",{fs:13,fill:TXT,wt:500});
txt(c0_1,322,232,"suggests steak",{fs:13,fill:BAD,wt:600});
const nt0_0=txt(svg,300,512,"Pasting old chats back in is slow and costs tokens.",{fs:13,fill:MUTE,a:"middle"});
E0.push(c0_0,c0_1,nt0_0);
Object.assign(W,{c0_0,c0_1,nt0_0});
const E1=[];W.s1=E1;
const n1_0=pill(svg,"App",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"bot",w:123});S(n1_0,{x:100,y:190});
const a1_0=arrow(svg,184,190,216,190);
const n1_1=pill(svg,"Memory layer",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"history",w:123});S(n1_1,{x:300,y:190});
const t1_1=mk("g",{},svg);
txt(t1_1,300,226,"extract, store,",{fs:12,fill:MUTE,a:"middle"});
txt(t1_1,300,244,"retrieve",{fs:12,fill:MUTE,a:"middle"});
const a1_1=arrow(svg,384,190,416,190);
const n1_2=pill(svg,"LLM",{fs:13,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain",w:123});S(n1_2,{x:500,y:190});
E1.push(n1_0,a1_0,n1_1,t1_1,a1_1,n1_2);
Object.assign(W,{n1_0,a1_0,n1_1,t1_1,a1_1,n1_2});
const E2=[];W.s2=E2;
const n2_0=pill(svg,"Monday conversation",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"message-square"});S(n2_0,{x:170,y:156});
const a2_0=arrow(svg,170,173,170,235);
const n2_1=pill(svg,"Model finds facts",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain"});S(n2_1,{x:170,y:252});
const a2_1=arrow(svg,170,269,170,331);
const t2_1=mk("g",{},svg);
txt(t2_1,330,256,"drops small talk",{fs:13,fill:MUTE});
const n2_2=pill(svg,"diet: vegetarian",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"file-text"});S(n2_2,{x:170,y:348});
const t2_2=mk("g",{},svg);
txt(t2_2,330,352,"one short fact",{fs:13,fill:MUTE});
const pk2=dot(svg);
E2.push(n2_0,a2_0,n2_1,a2_1,t2_1,n2_2,t2_2);
E2.push(pk2);
Object.assign(W,{n2_0,a2_0,n2_1,a2_1,t2_1,n2_2,t2_2,pk2});
const E3=[];W.s3=E3;
const tb3=panel(svg,20,140,560,188,"New fact versus memory (examples)","table-2",{head:"#dbe7ff"});
txt(tb3,34,202,"New fact",{fs:12,fill:MUTE,wt:600});
txt(tb3,300,202,"Action",{fs:12,fill:MUTE,wt:600});
const r3_0=mk("g",{},svg);
txt(r3_0,34,242,"likes pasta",{fs:13,fill:TXT,wt:700});
txt(r3_0,300,242,"add",{fs:13,fill:GOOD,wt:500});
const r3_1=mk("g",{},svg);
txt(r3_1,34,276,"likes pasta, again",{fs:13,fill:TXT,wt:700});
txt(r3_1,300,276,"skip duplicate",{fs:13,fill:TXT,wt:500});
const r3_2=mk("g",{},svg);
txt(r3_2,34,310,"now eats fish",{fs:13,fill:TXT,wt:700});
txt(r3_2,300,310,"update diet fact",{fs:13,fill:TXT,wt:500});
E3.push(tb3,r3_0,r3_1,r3_2);
Object.assign(W,{tb3,r3_0,r3_1,r3_2});
const E4=[];W.s4=E4;
const n4_0=pill(svg,"Dinner ideas",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"message-square"});S(n4_0,{x:170,y:121});
const a4_0=arrow(svg,170,138,170,200);
const n4_1=pill(svg,"Search memory",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"search"});S(n4_1,{x:170,y:217});
const a4_1=arrow(svg,170,234,170,296);
const t4_1=mk("g",{},svg);
txt(t4_1,330,221,"finds diet: vegetarian",{fs:13,fill:MUTE});
const n4_2=pill(svg,"Prompt with fact",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"file-text"});S(n4_2,{x:170,y:313});
const a4_2=arrow(svg,170,330,170,392);
const t4_2=mk("g",{},svg);
txt(t4_2,330,317,"added before the model call",{fs:13,fill:MUTE});
const n4_3=pill(svg,"LLM answers",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain"});S(n4_3,{x:170,y:409});
const pk4=dot(svg);
E4.push(n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,a4_2,t4_2,n4_3);
E4.push(pk4);
Object.assign(W,{n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,a4_2,t4_2,n4_3,pk4});
const E5=[];W.s5=E5;
const c5_0=panel(svg,20,140,176,132,"User","user",{head:"#dbe7ff"});
txt(c5_0,34,206,"one person",{fs:13,fill:TXT,wt:500});
txt(c5_0,34,232,"across chats",{fs:13,fill:TXT,wt:500});
txt(c5_0,34,258,"diet: vegetarian",{fs:13,fill:TXT,wt:500});
const c5_1=panel(svg,212,140,176,132,"Session","message-square",{head:"#dbe7ff"});
txt(c5_1,226,206,"one conversation",{fs:13,fill:TXT,wt:500});
txt(c5_1,226,232,"gone after",{fs:13,fill:TXT,wt:500});
txt(c5_1,226,258,"plan for tonight",{fs:13,fill:TXT,wt:500});
const c5_2=panel(svg,404,140,176,132,"Agent","bot",{head:"#dbe7ff"});
txt(c5_2,418,206,"the agent itself",{fs:13,fill:TXT,wt:500});
txt(c5_2,418,232,"shared lessons",{fs:13,fill:TXT,wt:500});
txt(c5_2,418,258,"tool tips",{fs:13,fill:TXT,wt:500});
E5.push(c5_0,c5_1,c5_2);
Object.assign(W,{c5_0,c5_1,c5_2});
const E6=[];W.s6=E6;
const n6_0=pill(svg,"Dinner ideas",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"message-square"});S(n6_0,{x:170,y:154});
const a6_0=arrow(svg,170,171,170,233);
const n6_1=pill(svg,"Memory: vegetarian",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"history"});S(n6_1,{x:170,y:250});
const a6_1=arrow(svg,170,267,170,329);
const t6_1=mk("g",{},svg);
txt(t6_1,330,254,"user scope",{fs:13,fill:MUTE});
const n6_2=pill(svg,"Lentil curry",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n6_2,{x:170,y:346});
const pk6=dot(svg);
const bd6=pill(svg,"Remembered across chats",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6);
E6.push(pk6);
Object.assign(W,{n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {c0_0,c0_1,nt0_0}=W;inn(tl,c0_0,0.50);inn(tl,c0_1,0.80);inn(tl,nt0_0,1.30);},
tl=>{const {n1_0,a1_0,n1_1,t1_1,a1_1,n1_2}=W;out(tl,[...W.s0],0,.35);inn(tl,n1_0,0.50,{x:100,y0:190});inn(tl,a1_0,1.00);inn(tl,n1_1,1.25,{x:300,y0:190});inn(tl,t1_1,1.75);inn(tl,a1_1,2.00);inn(tl,n1_2,2.25,{x:500,y0:190});},
tl=>{const {n2_0,a2_0,n2_1,a2_1,t2_1,n2_2,t2_2,pk2}=W;out(tl,[...W.s1],0,.35);inn(tl,n2_0,0.50,{x:170,y0:156});inn(tl,a2_0,0.80);inn(tl,n2_1,0.95,{x:170,y0:252});inn(tl,a2_1,1.25);inn(tl,t2_1,1.40);inn(tl,n2_2,1.55,{x:170,y0:348});inn(tl,t2_2,1.85);tl.set(pk2,{x:170,y:156,autoAlpha:1},2.00);tl.to(pk2,{y:348,duration:1.05,ease:"power1.inOut"},2.00);tl.to(pk2,{autoAlpha:0,duration:.2},3.05);},
tl=>{const {tb3,r3_0,r3_1,r3_2}=W;out(tl,[...W.s2],0,.35);inn(tl,tb3,0.50);inn(tl,r3_0,0.65);inn(tl,r3_1,0.95);inn(tl,r3_2,1.25);},
tl=>{const {n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,a4_2,t4_2,n4_3,pk4}=W;out(tl,[...W.s3],0,.35);inn(tl,n4_0,0.50,{x:170,y0:121});inn(tl,a4_0,0.80);inn(tl,n4_1,0.95,{x:170,y0:217});inn(tl,a4_1,1.25);inn(tl,t4_1,1.40);inn(tl,n4_2,1.55,{x:170,y0:313});inn(tl,a4_2,1.85);inn(tl,t4_2,2.00);inn(tl,n4_3,2.15,{x:170,y0:409});tl.set(pk4,{x:170,y:121,autoAlpha:1},2.45);tl.to(pk4,{y:409,duration:1.40,ease:"power1.inOut"},2.45);tl.to(pk4,{autoAlpha:0,duration:.2},3.85);},
tl=>{const {c5_0,c5_1,c5_2}=W;out(tl,[...W.s4],0,.35);inn(tl,c5_0,0.50);inn(tl,c5_1,0.80);inn(tl,c5_2,1.10);},
tl=>{const {n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6}=W;out(tl,[...W.s5],0,.35);inn(tl,n6_0,0.50,{x:170,y0:154});inn(tl,a6_0,0.80);inn(tl,n6_1,0.95,{x:170,y0:250});inn(tl,a6_1,1.25);inn(tl,t6_1,1.40);inn(tl,n6_2,1.55,{x:170,y0:346});inn(tl,bd6,2.05,{x:300,y0:482});tl.set(pk6,{x:170,y:154,autoAlpha:1},2.25);tl.to(pk6,{y:346,duration:1.05,ease:"power1.inOut"},2.25);tl.to(pk6,{autoAlpha:0,duration:.2},3.30);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why does the assistant forget?",
"h": "Each chat starts empty",
"b": "<p>On Monday you tell an assistant: <b>I am vegetarian.</b> On Tuesday you start a new chat and ask for dinner ideas.</p><p>The model keeps nothing between calls, so it suggests steak.</p>",
"k": "The model itself does not remember."
},
{
"t": "Layer",
"tag": "STEP 1",
"q": "Where does memory live?",
"h": "A layer between app and model",
"b": "<p>A <b>memory layer</b> is a service between your app and the LLM. It listens to conversations, stores what matters and adds it back when needed.</p><p>The model stays unchanged.</p>",
"k": "Memory is added around the model, not inside it."
},
{
"t": "Extract",
"tag": "STEP 2",
"q": "What does it keep?",
"h": "Extract facts",
"b": "<p>After a chat, a model reads it and pulls out short <b>facts</b> worth keeping, such as diet: vegetarian.</p><p>Small talk is dropped.</p>",
"k": "Keep facts, not whole chats."
},
{
"t": "Consolidate",
"tag": "STEP 3",
"q": "What if facts repeat or change?",
"h": "Consolidate",
"b": "<p>Before saving, the layer compares each new fact with what it already has: add it, update an old one, or skip a duplicate.</p><p>Later you say you now eat fish: the diet fact is updated.</p>",
"k": "Memory must be merged and corrected, not just appended.",
"f": "The actions shown are examples; systems differ in details."
},
{
"t": "Retrieve",
"tag": "STEP 4",
"q": "How does it come back?",
"h": "Retrieve the relevant memories",
"b": "<p>On Tuesday the question is searched against the stored facts. The best matches are put into the prompt.</p><p>Only relevant facts are added, so the prompt stays small.</p>",
"k": "Fetch just what this question needs."
},
{
"t": "Scopes",
"tag": "STEP 5",
"q": "Whose memory is it?",
"h": "Scopes: user, session, agent",
"b": "<p>Memory has a <b>scope</b>: who it belongs to. User memory follows one person across chats; session memory lasts one conversation; agent memory belongs to the agent itself.</p><p>Pick the scope before you store, so facts do not leak between people.</p>",
"k": "Scope decides who may see a memory."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "What does Tuesday look like now?",
"h": "Vegetarian ideas",
"b": "<p>The layer retrieved <b>diet: vegetarian</b> and added it to the prompt.</p><p>The model suggests a lentil curry.</p>",
"k": "Extract, consolidate, retrieve, per scope."
}
];
const LEARN=["The memory layer", "Extract", "Consolidate", "Retrieve", "User, session, agent", "Tuesday with memory"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["Extract, consolidate and retrieve", 1, "Right. Facts are pulled out, merged and later fetched."], ["Compress, encrypt and delete", 0, "No. Those can be extra steps but are not the core three."], ["Train, test and deploy", 0, "No. Memory layers do not retrain the model."]];

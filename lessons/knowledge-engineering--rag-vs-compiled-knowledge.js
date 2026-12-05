/* Running example: the question 'What is our refund rule?' over three notes. Notes are invented examples. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const ex0=pill(svg,"What is our refund rule?",{fs:14,icon:"message-square",fill:"#fffaf3"});S(ex0,{x:300,y:40});
const c0_0=panel(svg,20,168,176,106,"Meeting, March","file-text",{head:"#fde68a"});
txt(c0_0,34,234,"refunds: 14 days",{fs:13,fill:TXT,wt:500});
const c0_1=panel(svg,212,168,176,106,"Email, June","file-text",{head:"#fde68a"});
txt(c0_1,226,234,"refunds: now",{fs:13,fill:TXT,wt:500});
txt(c0_1,226,260,"30 days",{fs:13,fill:TXT,wt:500});
const c0_2=panel(svg,404,168,176,106,"Policy file","file-text",{head:"#fde68a"});
txt(c0_2,418,234,"30 days, then",{fs:13,fill:TXT,wt:500});
txt(c0_2,418,260,"store credit",{fs:13,fill:TXT,wt:500});
const nt0_0=txt(svg,300,512,"The notes disagree. Someone must work out which one is current.",{fs:13,fill:MUTE,a:"middle"});
E0.push(ex0,c0_0,c0_1,c0_2,nt0_0);
Object.assign(W,{ex0,c0_0,c0_1,c0_2,nt0_0});
const E1=[];W.s1=E1;
const n1_0=pill(svg,"Question",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"message-square"});S(n1_0,{x:170,y:121});
const a1_0=arrow(svg,170,138,170,200);
const t1_0=mk("g",{},svg);
txt(t1_0,330,125,"asked fresh each time",{fs:13,fill:MUTE});
const n1_1=pill(svg,"Search the chunks",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"search"});S(n1_1,{x:170,y:217});
const a1_1=arrow(svg,170,234,170,296);
const t1_1=mk("g",{},svg);
txt(t1_1,330,212,"finds pieces that look",{fs:13,fill:MUTE});
txt(t1_1,330,230,"similar to the question",{fs:13,fill:MUTE});
const n1_2=pill(svg,"Model reads the pieces",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain"});S(n1_2,{x:170,y:313});
const a1_2=arrow(svg,170,330,170,392);
const t1_2=mk("g",{},svg);
txt(t1_2,330,308,"must work out 14 days",{fs:13,fill:MUTE});
txt(t1_2,330,326,"versus 30 days now",{fs:13,fill:MUTE});
const n1_3=pill(svg,"Answer",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n1_3,{x:170,y:409});
const t1_3=mk("g",{},svg);
txt(t1_3,330,404,"right only if the right",{fs:13,fill:MUTE});
txt(t1_3,330,422,"pieces were found",{fs:13,fill:MUTE});
const pk1=dot(svg);
E1.push(n1_0,a1_0,t1_0,n1_1,a1_1,t1_1,n1_2,a1_2,t1_2,n1_3,t1_3);
E1.push(pk1);
Object.assign(W,{n1_0,a1_0,t1_0,n1_1,a1_1,t1_1,n1_2,a1_2,t1_2,n1_3,t1_3,pk1});
const E2=[];W.s2=E2;
const tb2=panel(svg,20,140,560,188,"Three questions asked (example)","table-2",{head:"#dbe7ff"});
txt(tb2,34,202,"Question",{fs:12,fill:MUTE,wt:600});
txt(tb2,243,202,"Work each time",{fs:12,fill:MUTE,wt:600});
txt(tb2,471,202,"Kept",{fs:12,fill:MUTE,wt:600});
const r2_0=mk("g",{},svg);
txt(r2_0,34,242,"Refund window?",{fs:13,fill:TXT,wt:700});
txt(r2_0,243,242,"search, compare 3 notes",{fs:13,fill:TXT,wt:500});
txt(r2_0,471,242,"nothing",{fs:13,fill:BAD,wt:500});
const r2_1=mk("g",{},svg);
txt(r2_1,34,276,"Refund method?",{fs:13,fill:TXT,wt:700});
txt(r2_1,243,276,"search, compare 3 notes",{fs:13,fill:TXT,wt:500});
txt(r2_1,471,276,"nothing",{fs:13,fill:BAD,wt:500});
const r2_2=mk("g",{},svg);
txt(r2_2,34,310,"Who approves?",{fs:13,fill:TXT,wt:700});
txt(r2_2,243,310,"search, compare 3 notes",{fs:13,fill:TXT,wt:500});
txt(r2_2,471,310,"nothing",{fs:13,fill:BAD,wt:500});
const nt2_0=txt(svg,300,512,"Same sources, same reconciling, every time.",{fs:13,fill:MUTE,a:"middle"});
E2.push(tb2,r2_0,r2_1,r2_2,nt2_0);
Object.assign(W,{tb2,r2_0,r2_1,r2_2,nt2_0});
const E3=[];W.s3=E3;
const n3_0=pill(svg,"3 raw notes",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"file-text",w:123});S(n3_0,{x:100,y:190});
const t3_0=mk("g",{},svg);
txt(t3_0,100,226,"never changed",{fs:12,fill:MUTE,a:"middle"});
const a3_0=arrow(svg,184,190,216,190);
const n3_1=pill(svg,"Model writes",{fs:13,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain",w:123});S(n3_1,{x:300,y:190});
const t3_1=mk("g",{},svg);
txt(t3_1,300,226,"reads and",{fs:12,fill:MUTE,a:"middle"});
txt(t3_1,300,244,"reconciles",{fs:12,fill:MUTE,a:"middle"});
const a3_1=arrow(svg,384,190,416,190);
const n3_2=pill(svg,"refunds page",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"book-open",w:123});S(n3_2,{x:500,y:190});
const t3_2=mk("g",{},svg);
txt(t3_2,500,226,"kept and",{fs:12,fill:MUTE,a:"middle"});
txt(t3_2,500,244,"updated",{fs:12,fill:MUTE,a:"middle"});
const nt3_0=txt(svg,300,512,"A new note arrives: the model edits the page, not a pile of chunks.",{fs:13,fill:MUTE,a:"middle"});
E3.push(n3_0,t3_0,a3_0,n3_1,t3_1,a3_1,n3_2,t3_2,nt3_0);
Object.assign(W,{n3_0,t3_0,a3_0,n3_1,t3_1,a3_1,n3_2,t3_2,nt3_0});
const E4=[];W.s4=E4;
const c4_0=panel(svg,20,140,272,158,"RAG","search",{head:"#dbe7ff"});
txt(c4_0,34,206,"finds pieces per question",{fs:13,fill:TXT,wt:500});
txt(c4_0,34,232,"reconciles every time",{fs:13,fill:TXT,wt:500});
txt(c4_0,34,258,"no upkeep of pages",{fs:13,fill:TXT,wt:500});
txt(c4_0,34,284,"always sees raw sources",{fs:13,fill:GOOD,wt:600});
const c4_1=panel(svg,308,140,272,158,"Compiled","book-open",{head:"#d9ecc6"});
txt(c4_1,322,206,"reads a finished page",{fs:13,fill:TXT,wt:500});
txt(c4_1,322,232,"reconciled once",{fs:13,fill:TXT,wt:500});
txt(c4_1,322,258,"pages need upkeep",{fs:13,fill:BAD,wt:600});
txt(c4_1,322,284,"answers build on pages",{fs:13,fill:GOOD,wt:600});
E4.push(c4_0,c4_1);
Object.assign(W,{c4_0,c4_1});
const E5=[];W.s5=E5;
const tb5=panel(svg,20,140,560,222,"Which fits (examples)","scale",{head:"#dbe7ff"});
txt(tb5,34,202,"Situation",{fs:12,fill:MUTE,wt:600});
txt(tb5,397,202,"Better fit",{fs:12,fill:MUTE,wt:600});
const r5_0=mk("g",{},svg);
txt(r5_0,34,242,"Millions of changing documents",{fs:13,fill:TXT,wt:700});
txt(r5_0,397,242,"RAG",{fs:13,fill:TXT,wt:500});
const r5_1=mk("g",{},svg);
txt(r5_1,34,276,"Same policy asked daily",{fs:13,fill:TXT,wt:700});
txt(r5_1,397,276,"Compiled",{fs:13,fill:TXT,wt:500});
const r5_2=mk("g",{},svg);
txt(r5_2,34,310,"Need an exact quote",{fs:13,fill:TXT,wt:700});
txt(r5_2,397,310,"RAG",{fs:13,fill:TXT,wt:500});
const r5_3=mk("g",{},svg);
txt(r5_3,34,344,"Need a connected overview",{fs:13,fill:TXT,wt:700});
txt(r5_3,397,344,"Compiled",{fs:13,fill:TXT,wt:500});
const nt5_0=txt(svg,300,512,"Many teams combine them: compiled pages first, RAG for the rest.",{fs:13,fill:MUTE,a:"middle"});
E5.push(tb5,r5_0,r5_1,r5_2,r5_3,nt5_0);
Object.assign(W,{tb5,r5_0,r5_1,r5_2,r5_3,nt5_0});
const E6=[];W.s6=E6;
const n6_0=pill(svg,"What is our refund rule?",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"message-square"});S(n6_0,{x:170,y:154});
const a6_0=arrow(svg,170,171,170,233);
const n6_1=pill(svg,"Read the refunds page",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"book-open"});S(n6_1,{x:170,y:250});
const a6_1=arrow(svg,170,267,170,329);
const t6_1=mk("g",{},svg);
txt(t6_1,330,254,"already reconciled",{fs:13,fill:MUTE});
const n6_2=pill(svg,"30 days, then store credit",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n6_2,{x:170,y:346});
const pk6=dot(svg);
const bd6=pill(svg,"Compiled once, reused every time",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6);
E6.push(pk6);
Object.assign(W,{n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {ex0,c0_0,c0_1,c0_2,nt0_0}=W;inn(tl,ex0,.3,{x:300,y0:40});inn(tl,c0_0,0.50);inn(tl,c0_1,0.80);inn(tl,c0_2,1.10);inn(tl,nt0_0,1.60);},
tl=>{const {n1_0,a1_0,t1_0,n1_1,a1_1,t1_1,n1_2,a1_2,t1_2,n1_3,t1_3,pk1}=W;out(tl,[...W.s0],0,.35);inn(tl,n1_0,0.50,{x:170,y0:121});inn(tl,a1_0,0.80);inn(tl,t1_0,0.95);inn(tl,n1_1,1.10,{x:170,y0:217});inn(tl,a1_1,1.40);inn(tl,t1_1,1.55);inn(tl,n1_2,1.70,{x:170,y0:313});inn(tl,a1_2,2.00);inn(tl,t1_2,2.15);inn(tl,n1_3,2.30,{x:170,y0:409});inn(tl,t1_3,2.60);tl.set(pk1,{x:170,y:121,autoAlpha:1},2.75);tl.to(pk1,{y:409,duration:1.40,ease:"power1.inOut"},2.75);tl.to(pk1,{autoAlpha:0,duration:.2},4.15);},
tl=>{const {tb2,r2_0,r2_1,r2_2,nt2_0}=W;out(tl,[...W.s1],0,.35);inn(tl,tb2,0.50);inn(tl,r2_0,0.65);inn(tl,r2_1,0.95);inn(tl,r2_2,1.25);inn(tl,nt2_0,1.75);},
tl=>{const {n3_0,t3_0,a3_0,n3_1,t3_1,a3_1,n3_2,t3_2,nt3_0}=W;out(tl,[...W.s2],0,.35);inn(tl,n3_0,0.50,{x:100,y0:190});inn(tl,t3_0,1.00);inn(tl,a3_0,1.25);inn(tl,n3_1,1.50,{x:300,y0:190});inn(tl,t3_1,2.00);inn(tl,a3_1,2.25);inn(tl,n3_2,2.50,{x:500,y0:190});inn(tl,t3_2,3.00);inn(tl,nt3_0,3.45);},
tl=>{const {c4_0,c4_1}=W;out(tl,[...W.s3],0,.35);inn(tl,c4_0,0.50);inn(tl,c4_1,0.80);},
tl=>{const {tb5,r5_0,r5_1,r5_2,r5_3,nt5_0}=W;out(tl,[...W.s4],0,.35);inn(tl,tb5,0.50);inn(tl,r5_0,0.65);inn(tl,r5_1,0.95);inn(tl,r5_2,1.25);inn(tl,r5_3,1.55);inn(tl,nt5_0,2.05);},
tl=>{const {n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6}=W;out(tl,[...W.s5],0,.35);inn(tl,n6_0,0.50,{x:170,y0:154});inn(tl,a6_0,0.80);inn(tl,n6_1,0.95,{x:170,y0:250});inn(tl,a6_1,1.25);inn(tl,t6_1,1.40);inn(tl,n6_2,1.55,{x:170,y0:346});inn(tl,bd6,2.05,{x:300,y0:482});tl.set(pk6,{x:170,y:154,autoAlpha:1},2.25);tl.to(pk6,{y:346,duration:1.05,ease:"power1.inOut"},2.25);tl.to(pk6,{autoAlpha:0,duration:.2},3.30);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why is asking the same thing twice so wasteful?",
"h": "Three notes, one question",
"b": "<p>Our question is <b>What is our refund rule?</b> The answer is spread over three notes, and they disagree because the rule changed.</p><p>Each time we ask, the system must dig through them again.</p>",
"k": "Raw notes hold the facts but not the finished answer."
},
{
"t": "RAG",
"tag": "STEP 1",
"q": "How does RAG handle this?",
"h": "RAG searches again every time",
"b": "<p>You already know RAG: <b>retrieval-augmented generation</b> finds text pieces similar to the question and hands them to the model.</p><p>The model reads the pieces and reconciles them, then forgets.</p>",
"k": "RAG re-finds and re-reads the sources for every question.",
"f": "Example flow. Real systems add reranking and citations (covered in RAG end to end)."
},
{
"t": "Repeat",
"tag": "STEP 2",
"q": "What does that cost over many questions?",
"h": "The work is thrown away",
"b": "<p>Ask three related questions and the same digging and comparing happens three times.</p><p>Nothing learned from the first answer is kept for the next.</p>",
"k": "With RAG, nothing is kept between questions.",
"f": "The table shows the idea, not measured work."
},
{
"t": "Compile",
"tag": "STEP 3",
"q": "What if we write the answer down once?",
"h": "Compile once into a page",
"b": "<p>Instead, a model reads the three notes <b>once</b> and writes a page: <b>Refunds: 30 days, then store credit. Earlier rule was 14 days.</b></p><p>When a new source arrives, the model updates the page. This kept, maintained page is <b>compiled knowledge</b>.</p>",
"k": "Do the reconciling once and keep the result.",
"f": "Real systems keep links back to the source notes so pages can be checked."
},
{
"t": "Compare",
"tag": "STEP 4",
"q": "What changes when someone asks?",
"h": "Side by side",
"b": "<p>With compiled knowledge the question reads one finished page.</p><p>Because pages link to each other, knowledge builds up instead of staying a pile.</p>",
"k": "RAG repeats work; compiled knowledge accumulates it."
},
{
"t": "When",
"tag": "STEP 5",
"q": "So which should I use?",
"h": "When each fits",
"b": "<p>RAG fits huge or fast-changing collections and exact quotes.</p><p>Compiled knowledge fits topics asked about again and again that need a connected view.</p>",
"k": "Choose by repeat questions and how fast sources change."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "So what is our refund rule?",
"h": "One page, one answer",
"b": "<p>The question now reads the refunds page that already settled 14 versus 30 days.</p><p>The next question starts from that page, not from three raw notes.</p>",
"k": "Write it once, keep it current, answer from it."
}
];
const LEARN=["How RAG answers a question", "What repeats with RAG", "What compiled knowledge is", "Re-finding versus maintaining", "When each approach fits", "The refund question solved"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["Compiled knowledge, because the reconciling is done once and kept", 1, "Right. Compiling pays the work once; answers then read finished pages."], ["RAG, because it never needs updating", 0, "No. RAG avoids page upkeep but repeats the work on every question."], ["Neither can answer repeated questions", 0, "No. Both can; they differ in where the work happens."]];

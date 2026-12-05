/* Running example: Mia and Sam, colleagues who move cities. Invented people and places. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const tb0=panel(svg,20,140,560,222,"Flat memory (example)","list",{head:"#dbe7ff"});
txt(tb0,34,202,"Saved fact",{fs:12,fill:MUTE,wt:600});
txt(tb0,363,202,"Status",{fs:12,fill:MUTE,wt:600});
const r0_0=mk("g",{},svg);
txt(r0_0,34,242,"Mia lives in Lisbon",{fs:13,fill:TXT,wt:700});
txt(r0_0,363,242,"old, still there",{fs:13,fill:BAD,wt:500});
const r0_1=mk("g",{},svg);
txt(r0_1,34,276,"Mia works with Sam",{fs:13,fill:TXT,wt:700});
txt(r0_1,363,276,"unknown",{fs:13,fill:TXT,wt:500});
const r0_2=mk("g",{},svg);
txt(r0_2,34,310,"Sam lives in Lisbon",{fs:13,fill:TXT,wt:700});
txt(r0_2,363,310,"unknown",{fs:13,fill:TXT,wt:500});
const r0_3=mk("g",{},svg);
txt(r0_3,34,344,"Mia lives in Berlin",{fs:13,fill:TXT,wt:700});
txt(r0_3,363,344,"conflicts",{fs:13,fill:BAD,wt:500});
const nt0_0=txt(svg,300,512,"Two facts disagree and nothing says which is current.",{fs:13,fill:MUTE,a:"middle"});
E0.push(tb0,r0_0,r0_1,r0_2,r0_3,nt0_0);
Object.assign(W,{tb0,r0_0,r0_1,r0_2,r0_3,nt0_0});
const E1=[];W.s1=E1;
const g1_m=pill(svg,"Mia",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user"});S(g1_m,{x:110,y:220});
const g1_s=pill(svg,"Sam",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user"});S(g1_s,{x:330,y:220});
const g1_l=pill(svg,"Lisbon",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"map"});S(g1_l,{x:480,y:380});
const g1_b=pill(svg,"Berlin",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"map"});S(g1_b,{x:110,y:380});
(()=>{const A=g1_m,B=g1_s;const dx=220,dy=0;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,110+dx*ta,220+dy*ta,330-dx*tb,220-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=10*7.2+10;mk("rect",{x:220.0-lw/2,y:220.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,220.0,224.0,"works with",{fs:12,a:"middle",fill:TXT});E1.push(l);E1.push(lg);W.eg1_0=[l,lg];})();
(()=>{const A=g1_s,B=g1_l;const dx=150,dy=160;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,330+dx*ta,220+dy*ta,480-dx*tb,380-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=8*7.2+10;mk("rect",{x:405.0-lw/2,y:300.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,405.0,304.0,"lives in",{fs:12,a:"middle",fill:TXT});E1.push(l);E1.push(lg);W.eg1_1=[l,lg];})();
(()=>{const A=g1_m,B=g1_b;const dx=0,dy=160;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,110+dx*ta,220+dy*ta,110-dx*tb,380-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=8*7.2+10;mk("rect",{x:110.0-lw/2,y:300.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,110.0,304.0,"lives in",{fs:12,a:"middle",fill:TXT});E1.push(l);E1.push(lg);W.eg1_2=[l,lg];})();

E1.push(g1_m,g1_s,g1_l,g1_b);
Object.assign(W,{g1_m,g1_s,g1_l,g1_b});
const E2=[];W.s2=E2;
const g2_m=pill(svg,"Mia",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user"});S(g2_m,{x:300,y:200});
const g2_l=pill(svg,"Lisbon",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"map"});S(g2_l,{x:120,y:380});
const g2_b=pill(svg,"Berlin",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"map"});S(g2_b,{x:480,y:380});
(()=>{const A=g2_m,B=g2_l;const dx=-180,dy=180;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,200+dy*ta,120-dx*tb,380-dy*tb,{stroke:BAD,dash:true});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=16*7.2+10;mk("rect",{x:210.0-lw/2,y:290.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,210.0,294.0,"lived in (ended)",{fs:12,a:"middle",fill:BAD});E2.push(l);E2.push(lg);W.eg2_0=[l,lg];})();
(()=>{const A=g2_m,B=g2_b;const dx=180,dy=180;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,200+dy*ta,480-dx*tb,380-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=14*7.2+10;mk("rect",{x:390.0-lw/2,y:290.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,390.0,294.0,"lives in (now)",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_1=[l,lg];})();

E2.push(g2_m,g2_l,g2_b);
Object.assign(W,{g2_m,g2_l,g2_b});
const E3=[];W.s3=E3;
const n3_0=pill(svg,"Start at Mia",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user"});S(n3_0,{x:170,y:121});
const a3_0=arrow(svg,170,138,170,200);
const n3_1=pill(svg,"works with: Sam",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"user"});S(n3_1,{x:170,y:217});
const a3_1=arrow(svg,170,234,170,296);
const t3_1=mk("g",{},svg);
txt(t3_1,330,221,"first hop",{fs:13,fill:MUTE});
const n3_2=pill(svg,"lives in: Lisbon",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"map"});S(n3_2,{x:170,y:313});
const a3_2=arrow(svg,170,330,170,392);
const t3_2=mk("g",{},svg);
txt(t3_2,330,317,"second hop, matches",{fs:13,fill:MUTE});
const n3_3=pill(svg,"Answer: Sam",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n3_3,{x:170,y:409});
const pk3=dot(svg);
E3.push(n3_0,a3_0,n3_1,a3_1,t3_1,n3_2,a3_2,t3_2,n3_3);
E3.push(pk3);
Object.assign(W,{n3_0,a3_0,n3_1,a3_1,t3_1,n3_2,a3_2,t3_2,n3_3,pk3});
const E4=[];W.s4=E4;
const tb4=panel(svg,20,140,560,188,"Edges after Sam moves (example)","table-2",{head:"#dbe7ff"});
txt(tb4,34,202,"Edge",{fs:12,fill:MUTE,wt:600});
txt(tb4,380,202,"Status",{fs:12,fill:MUTE,wt:600});
const r4_0=mk("g",{},svg);
txt(r4_0,34,242,"Sam lives in Lisbon",{fs:13,fill:TXT,wt:700});
txt(r4_0,380,242,"ended",{fs:13,fill:BAD,wt:500});
const r4_1=mk("g",{},svg);
mk("rect",{x:28,y:256,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r4_1);
txt(r4_1,34,276,"Sam lives in Berlin",{fs:13,fill:TXT,wt:700});
txt(r4_1,380,276,"current",{fs:13,fill:GOOD,wt:500});
const r4_2=mk("g",{},svg);
txt(r4_2,34,310,"Mia works with Sam",{fs:13,fill:TXT,wt:700});
txt(r4_2,380,310,"current",{fs:13,fill:GOOD,wt:500});
E4.push(tb4,r4_0,r4_1,r4_2);
Object.assign(W,{tb4,r4_0,r4_1,r4_2});
const E5=[];W.s5=E5;
const c5_0=panel(svg,20,140,272,132,"Flat memory","list",{head:"#dbe7ff"});
txt(c5_0,34,206,"simple and cheap",{fs:13,fill:GOOD,wt:600});
txt(c5_0,34,232,"good for preferences",{fs:13,fill:GOOD,wt:600});
txt(c5_0,34,258,"cannot join facts",{fs:13,fill:BAD,wt:600});
const c5_1=panel(svg,308,140,272,132,"Graph memory","network",{head:"#d9ecc6"});
txt(c5_1,322,206,"follows links",{fs:13,fill:GOOD,wt:600});
txt(c5_1,322,232,"tracks time",{fs:13,fill:GOOD,wt:600});
txt(c5_1,322,258,"costly to build",{fs:13,fill:BAD,wt:600});
E5.push(c5_0,c5_1);
Object.assign(W,{c5_0,c5_1});
const E6=[];W.s6=E6;
const g6_m=pill(svg,"Mia",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user"});S(g6_m,{x:110,y:220});
const g6_s=pill(svg,"Sam",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(g6_s,{x:330,y:220});
const g6_l=pill(svg,"Lisbon",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"map"});S(g6_l,{x:480,y:380});
(()=>{const A=g6_m,B=g6_s;const dx=220,dy=0;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,110+dx*ta,220+dy*ta,330-dx*tb,220-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=10*7.2+10;mk("rect",{x:220.0-lw/2,y:220.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,220.0,224.0,"works with",{fs:12,a:"middle",fill:TXT});E6.push(l);E6.push(lg);W.eg6_0=[l,lg];})();
(()=>{const A=g6_s,B=g6_l;const dx=150,dy=160;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,330+dx*ta,220+dy*ta,480-dx*tb,380-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=8*7.2+10;mk("rect",{x:405.0-lw/2,y:300.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,405.0,304.0,"lives in",{fs:12,a:"middle",fill:TXT});E6.push(l);E6.push(lg);W.eg6_1=[l,lg];})();

const bd6=pill(svg,"Answer: Sam",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(g6_m,g6_s,g6_l,bd6);
Object.assign(W,{g6_m,g6_s,g6_l,bd6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {tb0,r0_0,r0_1,r0_2,r0_3,nt0_0}=W;inn(tl,tb0,0.50);inn(tl,r0_0,0.65);inn(tl,r0_1,0.95);inn(tl,r0_2,1.25);inn(tl,r0_3,1.55);inn(tl,nt0_0,2.05);},
tl=>{const {g1_m,g1_s,g1_l,g1_b}=W;out(tl,[...W.s0],0,.35);inn(tl,g1_m,0.50,{x:110,y0:220});at_=0;inn(tl,g1_s,0.71,{x:330,y0:220});at_=0;inn(tl,g1_l,0.92,{x:480,y0:380});at_=0;inn(tl,g1_b,1.13,{x:110,y0:380});at_=0;tl.to(W.eg1_0,{autoAlpha:1,duration:.5},1.54);tl.to(W.eg1_1,{autoAlpha:1,duration:.5},1.84);tl.to(W.eg1_2,{autoAlpha:1,duration:.5},2.14);},
tl=>{const {g2_m,g2_l,g2_b}=W;out(tl,[...W.s1],0,.35);inn(tl,g2_m,0.50,{x:300,y0:200});at_=0;inn(tl,g2_l,0.71,{x:120,y0:380});at_=0;inn(tl,g2_b,0.92,{x:480,y0:380});at_=0;tl.to(W.eg2_0,{autoAlpha:1,duration:.5},1.33);tl.to(W.eg2_1,{autoAlpha:1,duration:.5},1.63);},
tl=>{const {n3_0,a3_0,n3_1,a3_1,t3_1,n3_2,a3_2,t3_2,n3_3,pk3}=W;out(tl,[...W.s2],0,.35);inn(tl,n3_0,0.50,{x:170,y0:121});inn(tl,a3_0,0.80);inn(tl,n3_1,0.95,{x:170,y0:217});inn(tl,a3_1,1.25);inn(tl,t3_1,1.40);inn(tl,n3_2,1.55,{x:170,y0:313});inn(tl,a3_2,1.85);inn(tl,t3_2,2.00);inn(tl,n3_3,2.15,{x:170,y0:409});tl.set(pk3,{x:170,y:121,autoAlpha:1},2.45);tl.to(pk3,{y:409,duration:1.40,ease:"power1.inOut"},2.45);tl.to(pk3,{autoAlpha:0,duration:.2},3.85);},
tl=>{const {tb4,r4_0,r4_1,r4_2}=W;out(tl,[...W.s3],0,.35);inn(tl,tb4,0.50);inn(tl,r4_0,0.65);inn(tl,r4_1,0.95);inn(tl,r4_2,1.25);},
tl=>{const {c5_0,c5_1}=W;out(tl,[...W.s4],0,.35);inn(tl,c5_0,0.50);inn(tl,c5_1,0.80);},
tl=>{const {g6_m,g6_s,g6_l,bd6}=W;out(tl,[...W.s5],0,.35);inn(tl,g6_m,0.50,{x:110,y0:220});at_=0;inn(tl,g6_s,0.71,{x:330,y0:220});at_=0;inn(tl,g6_l,0.92,{x:480,y0:380});at_=0;tl.to(W.eg6_0,{autoAlpha:1,duration:.5},1.33);tl.to(W.eg6_1,{autoAlpha:1,duration:.5},1.63);inn(tl,bd6,1.93,{x:300,y0:482});}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why is a flat list of facts weak?",
"h": "Loose facts do not connect",
"b": "<p>A flat memory holds sentences: Mia lives in Lisbon. Mia works with Sam. Sam lives in Lisbon. Later: Mia lives in Berlin.</p><p>Which one is true now, and who is in Mia's team and lives in Lisbon?</p>",
"k": "A list cannot join facts or tell which is current."
},
{
"t": "Graph",
"tag": "STEP 1",
"q": "How do we connect them?",
"h": "Facts as a graph",
"b": "<p>Store people and places as nodes and facts as edges.</p><p>Mia connects to Sam, and Sam connects to Lisbon.</p>",
"k": "Edges make the connections explicit."
},
{
"t": "Time",
"tag": "STEP 2",
"q": "What about the move?",
"h": "Edges carry time",
"b": "<p>Mia used to live in Lisbon. Instead of deleting that fact, the edge is marked as ended and a new edge to Berlin is added.</p><p>Some systems call this a temporal graph: each fact has a valid time.</p>",
"k": "Old facts end; they are not erased.",
"f": "Details differ between systems."
},
{
"t": "Follow",
"tag": "STEP 3",
"q": "How is it used?",
"h": "Follow the relationships",
"b": "<p>The question: which colleague of Mia lives in Lisbon? Start at Mia, follow works with to Sam, then follow lives in to Lisbon.</p><p>Two hops give the answer: Sam.</p>",
"k": "Questions become walks along edges."
},
{
"t": "Update",
"tag": "STEP 4",
"q": "What happens when facts change again?",
"h": "Updating the graph",
"b": "<p>Sam moves to Berlin. The graph ends the edge to Lisbon and adds one to Berlin.</p><p>History stays, and the current view is simply the edges not yet ended.</p>",
"k": "Updates add and end edges; history is kept."
},
{
"t": "Trade-off",
"tag": "STEP 5",
"q": "When is a graph worth it?",
"h": "Flat or graph",
"b": "<p>A flat list is simple and cheap, and enough for preferences like I am vegetarian.</p><p>A graph pays off when relationships and change over time matter.</p>",
"k": "Choose by how much your questions depend on links."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "So who is Mia's Lisbon colleague?",
"h": "Sam, as of the facts we hold",
"b": "<p>Walking the graph gives Sam, and the ended edge shows Mia herself moved.</p><p>The answer is current and explainable.</p>",
"k": "Memory as a graph joins facts and keeps history."
}
];
const LEARN=["Facts as graphs", "Time on edges", "Following relationships", "Update by ending, not erasing", "Flat versus graph memory", "The question answered"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["It can follow Mia to her colleague and then to the colleague's city", 1, "Right. Two linked facts are joined by walking the graph."], ["It stores more text", 0, "No. It stores structure, not more text."], ["It makes the model larger", 0, "No. The model is unchanged."]];

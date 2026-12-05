/* Running example: a coffee shop's data. Class and property names are invented examples. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const tb0=panel(svg,20,140,560,188,"Words in three sources","table-2",{head:"#dbe7ff"});
txt(tb0,34,202,"Source",{fs:12,fill:MUTE,wt:600});
txt(tb0,300,202,"Word used",{fs:12,fill:MUTE,wt:600});
const r0_0=mk("g",{},svg);
txt(r0_0,34,242,"Order system",{fs:13,fill:TXT,wt:700});
txt(r0_0,300,242,"customer",{fs:13,fill:TXT,wt:500});
const r0_1=mk("g",{},svg);
txt(r0_1,34,276,"Loyalty app",{fs:13,fill:TXT,wt:700});
txt(r0_1,300,276,"client",{fs:13,fill:TXT,wt:500});
const r0_2=mk("g",{},svg);
txt(r0_2,34,310,"Website login",{fs:13,fill:TXT,wt:700});
txt(r0_2,300,310,"user",{fs:13,fill:TXT,wt:500});
const nt0_0=txt(svg,300,512,"Nothing says whether these are one kind of thing or three.",{fs:13,fill:MUTE,a:"middle"});
E0.push(tb0,r0_0,r0_1,r0_2,nt0_0);
Object.assign(W,{tb0,r0_0,r0_1,r0_2,nt0_0});
const E1=[];W.s1=E1;
const g1_d=pill(svg,"Drink",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"package"});S(g1_d,{x:300,y:130});
const g1_c=pill(svg,"Coffee",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT});S(g1_c,{x:160,y:260});
const g1_t=pill(svg,"Tea",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT});S(g1_t,{x:440,y:260});
const g1_e=pill(svg,"Espresso",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD});S(g1_e,{x:90,y:390});
const g1_l=pill(svg,"Latte",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD});S(g1_l,{x:250,y:390});
(()=>{const A=g1_c,B=g1_d;const dx=140,dy=-130;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,160+dx*ta,260+dy*ta,300-dx*tb,130-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=7*7.2+10;mk("rect",{x:230.0-lw/2,y:195.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,230.0,199.0,"kind of",{fs:12,a:"middle",fill:TXT});E1.push(l);E1.push(lg);W.eg1_0=[l,lg];})();
(()=>{const A=g1_t,B=g1_d;const dx=-140,dy=-130;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,440+dx*ta,260+dy*ta,300-dx*tb,130-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=7*7.2+10;mk("rect",{x:370.0-lw/2,y:195.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,370.0,199.0,"kind of",{fs:12,a:"middle",fill:TXT});E1.push(l);E1.push(lg);W.eg1_1=[l,lg];})();
(()=>{const A=g1_e,B=g1_c;const dx=70,dy=-130;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,90+dx*ta,390+dy*ta,160-dx*tb,260-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=7*7.2+10;mk("rect",{x:125.0-lw/2,y:325.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,125.0,329.0,"kind of",{fs:12,a:"middle",fill:TXT});E1.push(l);E1.push(lg);W.eg1_2=[l,lg];})();
(()=>{const A=g1_l,B=g1_c;const dx=-90,dy=-130;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,250+dx*ta,390+dy*ta,160-dx*tb,260-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=7*7.2+10;mk("rect",{x:205.0-lw/2,y:325.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,205.0,329.0,"kind of",{fs:12,a:"middle",fill:TXT});E1.push(l);E1.push(lg);W.eg1_3=[l,lg];})();

E1.push(g1_d,g1_c,g1_t,g1_e,g1_l);
Object.assign(W,{g1_d,g1_c,g1_t,g1_e,g1_l});
const E2=[];W.s2=E2;
const c2_0=panel(svg,20,140,176,184,"Person","user",{head:"#fde68a"});
txt(c2_0,34,206,"Mia",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,232,"Sam",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,258,"also called",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,284,"customer, client,",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,310,"user",{fs:13,fill:TXT,wt:500});
const c2_1=panel(svg,212,140,176,184,"Drink","package",{head:"#d9ecc6"});
txt(c2_1,226,206,"Latte",{fs:13,fill:TXT,wt:500});
txt(c2_1,226,232,"Espresso",{fs:13,fill:TXT,wt:500});
txt(c2_1,226,258,"Tea",{fs:13,fill:TXT,wt:500});
const c2_2=panel(svg,404,140,176,184,"Order","list",{head:"#dbe7ff"});
txt(c2_2,418,206,"Order 17",{fs:13,fill:TXT,wt:500});
txt(c2_2,418,232,"Order 18",{fs:13,fill:TXT,wt:500});
E2.push(c2_0,c2_1,c2_2);
Object.assign(W,{c2_0,c2_1,c2_2});
const E3=[];W.s3=E3;
const tb3=panel(svg,20,140,560,188,"Properties","link",{head:"#dbe7ff"});
txt(tb3,34,202,"From class",{fs:12,fill:MUTE,wt:600});
txt(tb3,202,202,"Property",{fs:12,fill:MUTE,wt:600});
txt(tb3,370,202,"To",{fs:12,fill:MUTE,wt:600});
const r3_0=mk("g",{},svg);
txt(r3_0,34,242,"Person",{fs:13,fill:TXT,wt:700});
txt(r3_0,202,242,"orders",{fs:13,fill:TXT,wt:500});
txt(r3_0,370,242,"Drink",{fs:13,fill:TXT,wt:500});
const r3_1=mk("g",{},svg);
txt(r3_1,34,276,"Drink",{fs:13,fill:TXT,wt:700});
txt(r3_1,202,276,"has price",{fs:13,fill:TXT,wt:500});
txt(r3_1,370,276,"Number",{fs:13,fill:TXT,wt:500});
const r3_2=mk("g",{},svg);
txt(r3_2,34,310,"Latte",{fs:13,fill:TXT,wt:700});
txt(r3_2,202,310,"kind of",{fs:13,fill:TXT,wt:500});
txt(r3_2,370,310,"Drink",{fs:13,fill:TXT,wt:500});
E3.push(tb3,r3_0,r3_1,r3_2);
Object.assign(W,{tb3,r3_0,r3_1,r3_2});
const E4=[];W.s4=E4;
const c4_0=panel(svg,20,140,272,132,"Taxonomy","network",{head:"#dbe7ff"});
txt(c4_0,34,206,"tree of kinds",{fs:13,fill:TXT,wt:500});
txt(c4_0,34,232,"latte kind of coffee",{fs:13,fill:TXT,wt:500});
txt(c4_0,34,258,"only is a kind of",{fs:13,fill:TXT,wt:500});
const c4_1=panel(svg,308,140,272,132,"Ontology","book-open",{head:"#d9ecc6"});
txt(c4_1,322,206,"tree of kinds",{fs:13,fill:TXT,wt:500});
txt(c4_1,322,232," properties",{fs:13,fill:GOOD,wt:600});
txt(c4_1,322,258," rules for links",{fs:13,fill:GOOD,wt:600});
E4.push(c4_0,c4_1);
Object.assign(W,{c4_0,c4_1});
const E5=[];W.s5=E5;
const tb5=panel(svg,20,140,560,154,"New facts checked","shield-check",{head:"#dbe7ff"});
txt(tb5,34,202,"Fact",{fs:12,fill:MUTE,wt:600});
txt(tb5,287,202,"Verdict",{fs:12,fill:MUTE,wt:600});
const r5_0=mk("g",{},svg);
mk("rect",{x:28,y:222,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r5_0);
txt(r5_0,34,242,"Mia orders Latte",{fs:13,fill:TXT,wt:700});
txt(r5_0,287,242,"accepted: Person, Drink",{fs:13,fill:GOOD,wt:500});
const r5_1=mk("g",{},svg);
mk("rect",{x:28,y:256,width:544,height:30,rx:6,fill:"#fbd5c8","fill-opacity":.8},r5_1);
txt(r5_1,34,276,"Latte orders Mia",{fs:13,fill:TXT,wt:700});
txt(r5_1,287,276,"rejected: Drink cannot order",{fs:13,fill:BAD,wt:500});
E5.push(tb5,r5_0,r5_1);
Object.assign(W,{tb5,r5_0,r5_1});
const E6=[];W.s6=E6;
const tb6=panel(svg,20,140,560,188,"Mapped to the ontology","table-2",{head:"#dbe7ff"});
txt(tb6,34,202,"Word in data",{fs:12,fill:MUTE,wt:600});
txt(tb6,300,202,"Class",{fs:12,fill:MUTE,wt:600});
const r6_0=mk("g",{},svg);
mk("rect",{x:28,y:222,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r6_0);
txt(r6_0,34,242,"customer",{fs:13,fill:TXT,wt:700});
txt(r6_0,300,242,"Person",{fs:13,fill:TXT,wt:500});
const r6_1=mk("g",{},svg);
mk("rect",{x:28,y:256,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r6_1);
txt(r6_1,34,276,"client",{fs:13,fill:TXT,wt:700});
txt(r6_1,300,276,"Person",{fs:13,fill:TXT,wt:500});
const r6_2=mk("g",{},svg);
mk("rect",{x:28,y:290,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r6_2);
txt(r6_2,34,310,"user",{fs:13,fill:TXT,wt:700});
txt(r6_2,300,310,"Person",{fs:13,fill:TXT,wt:500});
const bd6=pill(svg,"One meaning, many sources",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(tb6,r6_0,r6_1,r6_2,bd6);
Object.assign(W,{tb6,r6_0,r6_1,r6_2,bd6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {tb0,r0_0,r0_1,r0_2,nt0_0}=W;inn(tl,tb0,0.50);inn(tl,r0_0,0.65);inn(tl,r0_1,0.95);inn(tl,r0_2,1.25);inn(tl,nt0_0,1.75);},
tl=>{const {g1_d,g1_c,g1_t,g1_e,g1_l}=W;out(tl,[...W.s0],0,.35);inn(tl,g1_d,0.50,{x:300,y0:130});at_=0;inn(tl,g1_c,0.71,{x:160,y0:260});at_=0;inn(tl,g1_t,0.92,{x:440,y0:260});at_=0;inn(tl,g1_e,1.13,{x:90,y0:390});at_=0;inn(tl,g1_l,1.34,{x:250,y0:390});at_=0;tl.to(W.eg1_0,{autoAlpha:1,duration:.5},1.75);tl.to(W.eg1_1,{autoAlpha:1,duration:.5},2.05);tl.to(W.eg1_2,{autoAlpha:1,duration:.5},2.35);tl.to(W.eg1_3,{autoAlpha:1,duration:.5},2.65);},
tl=>{const {c2_0,c2_1,c2_2}=W;out(tl,[...W.s1],0,.35);inn(tl,c2_0,0.50);inn(tl,c2_1,0.80);inn(tl,c2_2,1.10);},
tl=>{const {tb3,r3_0,r3_1,r3_2}=W;out(tl,[...W.s2],0,.35);inn(tl,tb3,0.50);inn(tl,r3_0,0.65);inn(tl,r3_1,0.95);inn(tl,r3_2,1.25);},
tl=>{const {c4_0,c4_1}=W;out(tl,[...W.s3],0,.35);inn(tl,c4_0,0.50);inn(tl,c4_1,0.80);},
tl=>{const {tb5,r5_0,r5_1}=W;out(tl,[...W.s4],0,.35);inn(tl,tb5,0.50);inn(tl,r5_0,0.65);inn(tl,r5_1,0.95);},
tl=>{const {tb6,r6_0,r6_1,r6_2,bd6}=W;out(tl,[...W.s5],0,.35);inn(tl,tb6,0.50);inn(tl,r6_0,0.65);inn(tl,r6_1,0.95);inn(tl,r6_2,1.25);inn(tl,bd6,1.75,{x:300,y0:482});}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why do we need an agreed vocabulary?",
"h": "One thing, three names",
"b": "<p>Our coffee shop has three data sources. One says customer, another says client, a third says user.</p><p>They all mean the same kind of thing, but a program cannot tell.</p>",
"k": "Without agreed words, data cannot be combined."
},
{
"t": "Taxonomy",
"tag": "STEP 1",
"q": "How do we organise kinds?",
"h": "A taxonomy is a tree of kinds",
"b": "<p>A <b>taxonomy</b> arranges kinds from general to specific. A latte is a kind of coffee, and coffee is a kind of drink.</p><p>Each link means is a kind of.</p>",
"k": "A taxonomy says what is a kind of what."
},
{
"t": "Classes",
"tag": "STEP 2",
"q": "What are the boxes called?",
"h": "Classes",
"b": "<p>Each box is a <b>class</b>: a type of thing that many individual things belong to.</p><p>Mia is one Person. Latte is a Drink. Order 17 is one Order.</p>",
"k": "A class is a type; individuals belong to classes."
},
{
"t": "Properties",
"tag": "STEP 3",
"q": "How do classes relate?",
"h": "Properties",
"b": "<p>A <b>property</b> says how things relate or what they have. A Person orders a Drink. A Drink has a price.</p><p>The property also fixes what may sit on each side.</p>",
"k": "Properties give the vocabulary its relations."
},
{
"t": "Ontology",
"tag": "STEP 4",
"q": "So what is an ontology?",
"h": "Taxonomy plus properties",
"b": "<p>An <b>ontology</b> is the whole agreed vocabulary: the class hierarchy plus the properties and their rules.</p><p>A taxonomy is the tree part only.</p>",
"k": "Ontology = classes + hierarchy + properties."
},
{
"t": "Checking",
"tag": "STEP 5",
"q": "What does it do for new data?",
"h": "It checks new facts",
"b": "<p>A new fact arrives: Mia orders Latte. Mia is a Person, Latte is a Drink, and Person orders Drink is allowed, so it is accepted.</p><p>Latte orders Mia is rejected.</p>",
"k": "The ontology can accept or reject facts."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "What happened to customer, client, user?",
"h": "One class, Person",
"b": "<p>All three words now map to the class <b>Person</b>.</p><p>Data from the three sources combines because they share meaning.</p>",
"k": "A shared vocabulary lets sources agree."
}
];
const LEARN=["Taxonomy", "Classes", "Properties", "Ontology versus taxonomy", "Rules at work", "Three words, one class"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["Properties and rules about how classes relate", 1, "Right. A taxonomy only arranges kinds in a tree."], ["A bigger tree", 0, "No. It adds relations, not just more levels."], ["Faster search", 0, "No. Its job is shared meaning, not speed."]];

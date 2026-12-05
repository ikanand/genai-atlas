/* Running example: one concept file about espresso. Contents are invented examples. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const c0_0=panel(svg,20,140,272,132,"Team A notes","folder",{head:"#fde68a"});
txt(c0_0,34,206,"headings: Why / How",{fs:13,fill:TXT,wt:500});
txt(c0_0,34,232,"metadata inside text",{fs:13,fill:TXT,wt:500});
txt(c0_0,34,258,"custom layout",{fs:13,fill:BAD,wt:600});
const c0_1=panel(svg,308,140,272,132,"Team B notes","folder",{head:"#fde68a"});
txt(c0_1,322,206,"headings: About",{fs:13,fill:TXT,wt:500});
txt(c0_1,322,232,"metadata in a table",{fs:13,fill:TXT,wt:500});
txt(c0_1,322,258,"another layout",{fs:13,fill:BAD,wt:600});
const nt0_0=txt(svg,300,512,"A reader tool for A fails on B.",{fs:13,fill:MUTE,a:"middle"});
E0.push(c0_0,c0_1,nt0_0);
Object.assign(W,{c0_0,c0_1,nt0_0});
const E1=[];W.s1=E1;
const tb1=panel(svg,20,140,560,222,"A bundle (example)","folder",{head:"#dbe7ff"});
txt(tb1,34,202,"Path",{fs:12,fill:MUTE,wt:600});
txt(tb1,276,202,"What it is",{fs:12,fill:MUTE,wt:600});
const r1_0=mk("g",{},svg);
txt(r1_0,34,242,"index.md",{fs:13,fill:TXT,wt:700});
txt(r1_0,276,242,"optional directory listing",{fs:13,fill:TXT,wt:500});
const r1_1=mk("g",{},svg);
txt(r1_1,34,276,"log.md",{fs:13,fill:TXT,wt:700});
txt(r1_1,276,276,"optional update history",{fs:13,fill:TXT,wt:500});
const r1_2=mk("g",{},svg);
txt(r1_2,34,310,"coffee/espresso.md",{fs:13,fill:TXT,wt:700});
txt(r1_2,276,310,"one concept",{fs:13,fill:TXT,wt:500});
const r1_3=mk("g",{},svg);
txt(r1_3,34,344,"coffee/grinder.md",{fs:13,fill:TXT,wt:700});
txt(r1_3,276,344,"one concept",{fs:13,fill:TXT,wt:500});
E1.push(tb1,r1_0,r1_1,r1_2,r1_3);
Object.assign(W,{tb1,r1_0,r1_1,r1_2,r1_3});
const E2=[];W.s2=E2;
const c2_0=panel(svg,20,140,272,184,"Frontmatter","tag",{head:"#dbe7ff"});
txt(c2_0,34,206,"---",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,232,"type: Concept",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,258,"title: Espresso",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,284,"tags: [coffee]",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,310,"---",{fs:13,fill:TXT,wt:500});
const c2_1=panel(svg,308,140,272,184,"Body (markdown)","file-text",{head:"#d9ecc6"});
txt(c2_1,322,206,"# Espresso",{fs:13,fill:TXT,wt:500});
txt(c2_1,322,232,"Strong coffee made by",{fs:13,fill:TXT,wt:500});
txt(c2_1,322,258,"forcing hot water through",{fs:13,fill:TXT,wt:500});
txt(c2_1,322,284,"fine grounds.",{fs:13,fill:TXT,wt:500});
txt(c2_1,322,310,"See grinder.md",{fs:13,fill:TXT,wt:500});
E2.push(c2_0,c2_1);
Object.assign(W,{c2_0,c2_1});
const E3=[];W.s3=E3;
const tb3=panel(svg,20,140,560,222,"Frontmatter fields","tag",{head:"#dbe7ff"});
txt(tb3,34,202,"Field",{fs:12,fill:MUTE,wt:600});
txt(tb3,164,202,"Status",{fs:12,fill:MUTE,wt:600});
txt(tb3,305,202,"Use",{fs:12,fill:MUTE,wt:600});
const r3_0=mk("g",{},svg);
mk("rect",{x:28,y:222,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r3_0);
txt(r3_0,34,242,"type",{fs:13,fill:TXT,wt:700});
txt(r3_0,164,242,"required",{fs:13,fill:GOOD,wt:500});
txt(r3_0,305,242,"kind of concept",{fs:13,fill:TXT,wt:500});
const r3_1=mk("g",{},svg);
txt(r3_1,34,276,"title",{fs:13,fill:TXT,wt:700});
txt(r3_1,164,276,"optional",{fs:13,fill:TXT,wt:500});
txt(r3_1,305,276,"display name",{fs:13,fill:TXT,wt:500});
const r3_2=mk("g",{},svg);
txt(r3_2,34,310,"description",{fs:13,fill:TXT,wt:700});
txt(r3_2,164,310,"optional",{fs:13,fill:TXT,wt:500});
txt(r3_2,305,310,"one-line summary",{fs:13,fill:TXT,wt:500});
const r3_3=mk("g",{},svg);
txt(r3_3,34,344,"tags",{fs:13,fill:TXT,wt:700});
txt(r3_3,164,344,"optional",{fs:13,fill:TXT,wt:500});
txt(r3_3,305,344,"grouping labels",{fs:13,fill:TXT,wt:500});
E3.push(tb3,r3_0,r3_1,r3_2,r3_3);
Object.assign(W,{tb3,r3_0,r3_1,r3_2,r3_3});
const E4=[];W.s4=E4;
const g4_e=pill(svg,"espresso.md",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"file-text"});S(g4_e,{x:300,y:200});
const g4_g=pill(svg,"grinder.md",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"file-text"});S(g4_g,{x:120,y:360});
const g4_b=pill(svg,"beans.md",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"file-text"});S(g4_b,{x:480,y:360});
(()=>{const A=g4_e,B=g4_g;const dx=-180,dy=160;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,200+dy*ta,120-dx*tb,360-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=4*7.2+10;mk("rect",{x:210.0-lw/2,y:280.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,210.0,284.0,"uses",{fs:12,a:"middle",fill:TXT});E4.push(l);E4.push(lg);W.eg4_0=[l,lg];})();
(()=>{const A=g4_e,B=g4_b;const dx=180,dy=160;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,200+dy*ta,480-dx*tb,360-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=9*7.2+10;mk("rect",{x:390.0-lw/2,y:280.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,390.0,284.0,"made from",{fs:12,a:"middle",fill:TXT});E4.push(l);E4.push(lg);W.eg4_1=[l,lg];})();

const nt4_0=txt(svg,300,512,"Each box is a file; each arrow is a link written in the body.",{fs:13,fill:MUTE,a:"middle"});
E4.push(g4_e,g4_g,g4_b,nt4_0);
Object.assign(W,{g4_e,g4_g,g4_b,nt4_0});
const E5=[];W.s5=E5;
const n5_0=pill(svg,"Team A bundle",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"folder",w:123});S(n5_0,{x:100,y:190});
const a5_0=arrow(svg,184,190,216,190);
const n5_1=pill(svg,"One reader tool",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"search",w:123});S(n5_1,{x:300,y:190});
const a5_1=arrow(svg,384,190,416,190);
const n5_2=pill(svg,"Team B bundle",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"folder",w:123});S(n5_2,{x:500,y:190});
const nt5_0=txt(svg,300,512,"The same tool reads both.",{fs:13,fill:MUTE,a:"middle"});
E5.push(n5_0,a5_0,n5_1,a5_1,n5_2,nt5_0);
Object.assign(W,{n5_0,a5_0,n5_1,a5_1,n5_2,nt5_0});
const E6=[];W.s6=E6;
const n6_0=pill(svg,"espresso.md with type",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"file-text"});S(n6_0,{x:170,y:154});
const a6_0=arrow(svg,170,171,170,233);
const n6_1=pill(svg,"Any OKF-aware agent",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"bot"});S(n6_1,{x:170,y:250});
const a6_1=arrow(svg,170,267,170,329);
const t6_1=mk("g",{},svg);
txt(t6_1,330,254,"reads type and links",{fs:13,fill:MUTE});
const n6_2=pill(svg,"Answer or update",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n6_2,{x:170,y:346});
const pk6=dot(svg);
const bd6=pill(svg,"Markdown + frontmatter + links",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6);
E6.push(pk6);
Object.assign(W,{n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {c0_0,c0_1,nt0_0}=W;inn(tl,c0_0,0.50);inn(tl,c0_1,0.80);inn(tl,nt0_0,1.30);},
tl=>{const {tb1,r1_0,r1_1,r1_2,r1_3}=W;out(tl,[...W.s0],0,.35);inn(tl,tb1,0.50);inn(tl,r1_0,0.65);inn(tl,r1_1,0.95);inn(tl,r1_2,1.25);inn(tl,r1_3,1.55);},
tl=>{const {c2_0,c2_1}=W;out(tl,[...W.s1],0,.35);inn(tl,c2_0,0.50);inn(tl,c2_1,0.80);},
tl=>{const {tb3,r3_0,r3_1,r3_2,r3_3}=W;out(tl,[...W.s2],0,.35);inn(tl,tb3,0.50);inn(tl,r3_0,0.65);inn(tl,r3_1,0.95);inn(tl,r3_2,1.25);inn(tl,r3_3,1.55);},
tl=>{const {g4_e,g4_g,g4_b,nt4_0}=W;out(tl,[...W.s3],0,.35);inn(tl,g4_e,0.50,{x:300,y0:200});at_=0;inn(tl,g4_g,0.71,{x:120,y0:360});at_=0;inn(tl,g4_b,0.92,{x:480,y0:360});at_=0;tl.to(W.eg4_0,{autoAlpha:1,duration:.5},1.33);tl.to(W.eg4_1,{autoAlpha:1,duration:.5},1.63);inn(tl,nt4_0,1.93);},
tl=>{const {n5_0,a5_0,n5_1,a5_1,n5_2,nt5_0}=W;out(tl,[...W.s4],0,.35);inn(tl,n5_0,0.50,{x:100,y0:190});inn(tl,a5_0,0.80);inn(tl,n5_1,0.95,{x:300,y0:190});inn(tl,a5_1,1.25);inn(tl,n5_2,1.40,{x:500,y0:190});inn(tl,nt5_0,1.90);},
tl=>{const {n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6}=W;out(tl,[...W.s5],0,.35);inn(tl,n6_0,0.50,{x:170,y0:154});inn(tl,a6_0,0.80);inn(tl,n6_1,0.95,{x:170,y0:250});inn(tl,a6_1,1.25);inn(tl,t6_1,1.40);inn(tl,n6_2,1.55,{x:170,y0:346});inn(tl,bd6,2.05,{x:300,y0:482});tl.set(pk6,{x:170,y:154,autoAlpha:1},2.25);tl.to(pk6,{y:346,duration:1.05,ease:"power1.inOut"},2.25);tl.to(pk6,{autoAlpha:0,duration:.2},3.30);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why do we need a shared format?",
"h": "Every wiki looks different",
"b": "<p>Team A keeps notes with one heading style. Team B uses another layout and its own metadata.</p><p>A tool built to read one team's notes cannot read the other's.</p>",
"k": "Without a shared format, knowledge cannot move between tools."
},
{
"t": "Bundle",
"tag": "STEP 1",
"q": "What is the simplest shared shape?",
"h": "A folder of markdown files",
"b": "<p>The <b>Open Knowledge Format</b> (OKF) says: a <b>bundle</b> is a folder of markdown files. Each file is one <b>concept</b>.</p><p>Folders group concepts. Two optional special files exist: index.md and log.md.</p>",
"k": "If you can open a text file, you can read OKF.",
"f": "The spec has had several versions (0.1, 0.2, 0.3). Check the current one before building."
},
{
"t": "Frontmatter",
"tag": "STEP 2",
"q": "How does a tool know what a file is about?",
"h": "Frontmatter plus body",
"b": "<p>Each file starts with <b>frontmatter</b>: a small YAML block between two lines of three dashes. Below it comes a normal markdown body.</p><p>Tools read the frontmatter; people read the body.</p>",
"k": "Metadata on top, free text below.",
"f": "The lines shown are a simplified example."
},
{
"t": "Type",
"tag": "STEP 3",
"q": "Which field is mandatory?",
"h": "The type field",
"b": "<p>Only <b>type</b> is required. It says what kind of concept the file is, so tools can filter and route it.</p><p>Other fields such as title, description and tags are optional. Type names are not registered anywhere; you choose clear ones.</p>",
"k": "A file with just a type is already valid."
},
{
"t": "Links",
"tag": "STEP 4",
"q": "How do concepts connect?",
"h": "Concepts link to each other",
"b": "<p>A link between concepts is an ordinary markdown link. Folders give a parent and child structure; links add every other relationship.</p><p>The result is a small graph of files.</p>",
"k": "Files plus links make a graph anyone can follow."
},
{
"t": "Exchange",
"tag": "STEP 5",
"q": "What does the shared format buy us?",
"h": "Bundles travel",
"b": "<p>Because every bundle has the same shape, one reader tool works for any team's bundle.</p><p>You can ship a bundle as a git repository, a zip file or a folder inside a larger repository.</p>",
"k": "One format, many producers and readers.",
"f": "Optional fields can also record sources and trust, but the format does not prove content is true."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "So how does espresso.md travel?",
"h": "Same file, any tool",
"b": "<p>Our espresso concept has a type, a title and links, written as plain markdown.</p><p>Any tool that understands OKF can read it, with no custom converter.</p>",
"k": "A folder of typed markdown files is knowledge any agent can read."
}
];
const LEARN=["The bundle", "One concept file", "The one required key", "Concepts as files", "Why a standard", "The espresso file shared"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["type", 1, "Right. type is the only always-required key."], ["title", 0, "No. title is recommended but optional."], ["tags", 0, "No. tags are optional."]];

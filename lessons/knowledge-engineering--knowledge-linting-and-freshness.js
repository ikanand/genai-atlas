/* Running example: a small coffee wiki with five pages. Pages and problems are invented. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const tb0=panel(svg,20,140,560,256,"Five pages (hidden problems)","book-open",{head:"#dbe7ff"});
txt(tb0,34,202,"Page",{fs:12,fill:MUTE,wt:600});
txt(tb0,276,202,"State",{fs:12,fill:MUTE,wt:600});
const r0_0=mk("g",{},svg);
txt(r0_0,34,242,"espresso.md",{fs:13,fill:TXT,wt:700});
txt(r0_0,276,242,"looks fine",{fs:13,fill:TXT,wt:500});
const r0_1=mk("g",{},svg);
txt(r0_1,34,276,"refunds.md",{fs:13,fill:TXT,wt:700});
txt(r0_1,276,276,"looks fine",{fs:13,fill:TXT,wt:500});
const r0_2=mk("g",{},svg);
txt(r0_2,34,310,"faq.md",{fs:13,fill:TXT,wt:700});
txt(r0_2,276,310,"looks fine",{fs:13,fill:TXT,wt:500});
const r0_3=mk("g",{},svg);
txt(r0_3,34,344,"grinder.md",{fs:13,fill:TXT,wt:700});
txt(r0_3,276,344,"looks fine",{fs:13,fill:TXT,wt:500});
const r0_4=mk("g",{},svg);
txt(r0_4,34,378,"old-promo.md",{fs:13,fill:TXT,wt:700});
txt(r0_4,276,378,"looks fine",{fs:13,fill:TXT,wt:500});
const nt0_0=txt(svg,300,512,"Each page looks fine on its own.",{fs:13,fill:MUTE,a:"middle"});
E0.push(tb0,r0_0,r0_1,r0_2,r0_3,r0_4,nt0_0);
Object.assign(W,{tb0,r0_0,r0_1,r0_2,r0_3,r0_4,nt0_0});
const E1=[];W.s1=E1;
const c1_0=panel(svg,20,140,272,106,"refunds.md","file-text",{head:"#fde68a"});
txt(c1_0,34,206,"refund window:",{fs:13,fill:TXT,wt:500});
txt(c1_0,34,232,"30 days",{fs:13,fill:TXT,wt:500});
const c1_1=panel(svg,308,140,272,106,"faq.md","file-text",{head:"#fbd5c8"});
txt(c1_1,322,206,"refund window:",{fs:13,fill:TXT,wt:500});
txt(c1_1,322,232,"14 days",{fs:13,fill:TXT,wt:500});
const nt1_0=txt(svg,300,512,"Lint reports the pair so one source of truth is chosen.",{fs:13,fill:MUTE,a:"middle"});
E1.push(c1_0,c1_1,nt1_0);
Object.assign(W,{c1_0,c1_1,nt1_0});
const E2=[];W.s2=E2;
const tb2=panel(svg,20,140,560,188,"Freshness check (example)","clock",{head:"#dbe7ff"});
txt(tb2,34,202,"Page",{fs:12,fill:MUTE,wt:600});
txt(tb2,219,202,"Checked",{fs:12,fill:MUTE,wt:600});
txt(tb2,381,202,"Source changed",{fs:12,fill:MUTE,wt:600});
const r2_0=mk("g",{},svg);
mk("rect",{x:28,y:222,width:544,height:30,rx:6,fill:"#fbd5c8","fill-opacity":.8},r2_0);
txt(r2_0,34,242,"espresso.md",{fs:13,fill:TXT,wt:700});
txt(r2_0,219,242,"March",{fs:13,fill:TXT,wt:500});
txt(r2_0,381,242,"yes, June",{fs:13,fill:BAD,wt:500});
const r2_1=mk("g",{},svg);
txt(r2_1,34,276,"grinder.md",{fs:13,fill:TXT,wt:700});
txt(r2_1,219,276,"June",{fs:13,fill:TXT,wt:500});
txt(r2_1,381,276,"no",{fs:13,fill:TXT,wt:500});
const r2_2=mk("g",{},svg);
txt(r2_2,34,310,"refunds.md",{fs:13,fill:TXT,wt:700});
txt(r2_2,219,310,"June",{fs:13,fill:TXT,wt:500});
txt(r2_2,381,310,"no",{fs:13,fill:TXT,wt:500});
E2.push(tb2,r2_0,r2_1,r2_2);
Object.assign(W,{tb2,r2_0,r2_1,r2_2});
const E3=[];W.s3=E3;
const g3_i=pill(svg,"index.md",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"list"});S(g3_i,{x:300,y:150});
const g3_e=pill(svg,"espresso.md",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"file-text"});S(g3_e,{x:140,y:290});
const g3_g=pill(svg,"grinder.md",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"file-text"});S(g3_g,{x:460,y:290});
const g3_o=pill(svg,"old-promo.md",{fs:13,fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD,icon:"x"});S(g3_o,{x:300,y:420});
(()=>{const A=g3_i,B=g3_e;const dx=-160,dy=140;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,150+dy*ta,140-dx*tb,290-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:220.0-lw/2,y:220.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,220.0,224.0,"links",{fs:12,a:"middle",fill:TXT});E3.push(l);E3.push(lg);W.eg3_0=[l,lg];})();
(()=>{const A=g3_i,B=g3_g;const dx=160,dy=140;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,150+dy*ta,460-dx*tb,290-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:380.0-lw/2,y:220.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,380.0,224.0,"links",{fs:12,a:"middle",fill:TXT});E3.push(l);E3.push(lg);W.eg3_1=[l,lg];})();
(()=>{const A=g3_e,B=g3_g;const dx=320,dy=0;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,140+dx*ta,290+dy*ta,460-dx*tb,290-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:300.0-lw/2,y:290.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,300.0,294.0,"links",{fs:12,a:"middle",fill:TXT});E3.push(l);E3.push(lg);W.eg3_2=[l,lg];})();

const nt3_0=txt(svg,300,512,"No arrow reaches old-promo.md.",{fs:13,fill:MUTE,a:"middle"});
E3.push(g3_i,g3_e,g3_g,g3_o,nt3_0);
Object.assign(W,{g3_i,g3_e,g3_g,g3_o,nt3_0});
const E4=[];W.s4=E4;
const tb4=panel(svg,20,140,560,188,"Mentions without links (example)","link",{head:"#dbe7ff"});
txt(tb4,34,202,"In page",{fs:12,fill:MUTE,wt:600});
txt(tb4,220,202,"Mentions",{fs:12,fill:MUTE,wt:600});
txt(tb4,406,202,"Linked",{fs:12,fill:MUTE,wt:600});
const r4_0=mk("g",{},svg);
txt(r4_0,34,242,"faq.md",{fs:13,fill:TXT,wt:700});
txt(r4_0,220,242,"grinder",{fs:13,fill:TXT,wt:500});
txt(r4_0,406,242,"no",{fs:13,fill:BAD,wt:500});
const r4_1=mk("g",{},svg);
txt(r4_1,34,276,"espresso.md",{fs:13,fill:TXT,wt:700});
txt(r4_1,220,276,"beans",{fs:13,fill:TXT,wt:500});
txt(r4_1,406,276,"no",{fs:13,fill:BAD,wt:500});
const r4_2=mk("g",{},svg);
txt(r4_2,34,310,"grinder.md",{fs:13,fill:TXT,wt:700});
txt(r4_2,220,310,"espresso",{fs:13,fill:TXT,wt:500});
txt(r4_2,406,310,"yes",{fs:13,fill:GOOD,wt:500});
E4.push(tb4,r4_0,r4_1,r4_2);
Object.assign(W,{tb4,r4_0,r4_1,r4_2});
const E5=[];W.s5=E5;
const n5_0=pill(svg,"Scan",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"search",w:88});S(n5_0,{x:82,y:190});
const t5_0=mk("g",{},svg);
txt(t5_0,82,226,"all pages",{fs:12,fill:MUTE,a:"middle"});
const a5_0=arrow(svg,149,190,161,190);
const n5_1=pill(svg,"Report",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"list",w:88});S(n5_1,{x:228,y:190});
const t5_1=mk("g",{},svg);
txt(t5_1,228,226,"4 problem",{fs:12,fill:MUTE,a:"middle"});
txt(t5_1,228,244,"types",{fs:12,fill:MUTE,a:"middle"});
const a5_1=arrow(svg,294,190,306,190);
const n5_2=pill(svg,"Propose fix",{fs:13,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain",w:88});S(n5_2,{x:372,y:190});
const t5_2=mk("g",{},svg);
txt(t5_2,372,226,"by the model",{fs:12,fill:MUTE,a:"middle"});
const a5_2=arrow(svg,439,190,451,190);
const n5_3=pill(svg,"Review",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user",w:88});S(n5_3,{x:518,y:190});
const t5_3=mk("g",{},svg);
txt(t5_3,518,226,"person",{fs:12,fill:MUTE,a:"middle"});
txt(t5_3,518,244,"approves",{fs:12,fill:MUTE,a:"middle"});
E5.push(n5_0,t5_0,a5_0,n5_1,t5_1,a5_1,n5_2,t5_2,a5_2,n5_3,t5_3);
Object.assign(W,{n5_0,t5_0,a5_0,n5_1,t5_1,a5_1,n5_2,t5_2,a5_2,n5_3,t5_3});
const E6=[];W.s6=E6;
const bx6=mk("g",{},svg);box(bx6,20,136,560,266);txt(bx6,40,164,"Issues found (example)",{fs:12,fill:MUTE,wt:600});
const bars6=[];
const br6_0=mk("g",{},svg);txt(br6_0,40,207,"Contradictions",{fs:13.5,wt:700});mk("rect",{x:215,y:193,width:260,height:18,rx:5,fill:"#e8dfd2"},br6_0);const bf6_0=mk("rect",{x:215,y:193,width:0,height:18,rx:5,fill:"#b4561c"},br6_0);const bt6_0=txt(br6_0,560,207,"0",{fs:14,wt:700,a:"end"});bars6.push({f:bf6_0,t:bt6_0,v:1,m:5,u:""});
const br6_1=mk("g",{},svg);txt(br6_1,40,261,"Stale claims",{fs:13.5,wt:700});mk("rect",{x:215,y:247,width:260,height:18,rx:5,fill:"#e8dfd2"},br6_1);const bf6_1=mk("rect",{x:215,y:247,width:0,height:18,rx:5,fill:"#b4561c"},br6_1);const bt6_1=txt(br6_1,560,261,"0",{fs:14,wt:700,a:"end"});bars6.push({f:bf6_1,t:bt6_1,v:1,m:5,u:""});
const br6_2=mk("g",{},svg);txt(br6_2,40,315,"Orphan pages",{fs:13.5,wt:700});mk("rect",{x:215,y:301,width:260,height:18,rx:5,fill:"#e8dfd2"},br6_2);const bf6_2=mk("rect",{x:215,y:301,width:0,height:18,rx:5,fill:"#1d4ed8"},br6_2);const bt6_2=txt(br6_2,560,315,"0",{fs:14,wt:700,a:"end"});bars6.push({f:bf6_2,t:bt6_2,v:1,m:5,u:""});
const br6_3=mk("g",{},svg);txt(br6_3,40,369,"Missing links",{fs:13.5,wt:700});mk("rect",{x:215,y:355,width:260,height:18,rx:5,fill:"#e8dfd2"},br6_3);const bf6_3=mk("rect",{x:215,y:355,width:0,height:18,rx:5,fill:"#3f7a22"},br6_3);const bt6_3=txt(br6_3,560,369,"0",{fs:14,wt:700,a:"end"});bars6.push({f:bf6_3,t:bt6_3,v:2,m:5,u:""});
const nt6_0=txt(svg,300,512,"A short, fixable list.",{fs:13,fill:MUTE,a:"middle"});
E6.push(bx6,br6_0,br6_1,br6_2,br6_3,nt6_0);
Object.assign(W,{bx6,br6_0,br6_1,br6_2,br6_3,nt6_0,bars6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {tb0,r0_0,r0_1,r0_2,r0_3,r0_4,nt0_0}=W;inn(tl,tb0,0.50);inn(tl,r0_0,0.65);inn(tl,r0_1,0.95);inn(tl,r0_2,1.25);inn(tl,r0_3,1.55);inn(tl,r0_4,1.85);inn(tl,nt0_0,2.35);},
tl=>{const {c1_0,c1_1,nt1_0}=W;out(tl,[...W.s0],0,.35);inn(tl,c1_0,0.50);inn(tl,c1_1,0.80);inn(tl,nt1_0,1.30);},
tl=>{const {tb2,r2_0,r2_1,r2_2}=W;out(tl,[...W.s1],0,.35);inn(tl,tb2,0.50);inn(tl,r2_0,0.65);inn(tl,r2_1,0.95);inn(tl,r2_2,1.25);},
tl=>{const {g3_i,g3_e,g3_g,g3_o,nt3_0}=W;out(tl,[...W.s2],0,.35);inn(tl,g3_i,0.50,{x:300,y0:150});at_=0;inn(tl,g3_e,0.71,{x:140,y0:290});at_=0;inn(tl,g3_g,0.92,{x:460,y0:290});at_=0;inn(tl,g3_o,1.13,{x:300,y0:420});at_=0;tl.to(W.eg3_0,{autoAlpha:1,duration:.5},1.54);tl.to(W.eg3_1,{autoAlpha:1,duration:.5},1.84);tl.to(W.eg3_2,{autoAlpha:1,duration:.5},2.14);inn(tl,nt3_0,2.44);},
tl=>{const {tb4,r4_0,r4_1,r4_2}=W;out(tl,[...W.s3],0,.35);inn(tl,tb4,0.50);inn(tl,r4_0,0.65);inn(tl,r4_1,0.95);inn(tl,r4_2,1.25);},
tl=>{const {n5_0,t5_0,a5_0,n5_1,t5_1,a5_1,n5_2,t5_2,a5_2,n5_3,t5_3}=W;out(tl,[...W.s4],0,.35);inn(tl,n5_0,0.50,{x:82,y0:190});inn(tl,t5_0,1.00);inn(tl,a5_0,1.25);inn(tl,n5_1,1.50,{x:228,y0:190});inn(tl,t5_1,2.00);inn(tl,a5_1,2.25);inn(tl,n5_2,2.50,{x:372,y0:190});inn(tl,t5_2,3.00);inn(tl,a5_2,3.25);inn(tl,n5_3,3.50,{x:518,y0:190});inn(tl,t5_3,4.00);},
tl=>{const {bx6,br6_0,br6_1,br6_2,br6_3,nt6_0,bars6}=W;out(tl,[...W.s5],0,.35);tl.to(bx6,{autoAlpha:1,duration:.4},.4);tl.to(br6_0,{autoAlpha:1,duration:.3},0.90);tl.to(bars6[0].f,{attr:{width:260*bars6[0].v/bars6[0].m},duration:.7,ease:"power2.out"},0.90);count(tl,bars6[0].t,0,bars6[0].v,0.90,.7,v=>Math.round(v).toLocaleString("en-US")+bars6[0].u);tl.to(br6_1,{autoAlpha:1,duration:.3},1.70);tl.to(bars6[1].f,{attr:{width:260*bars6[1].v/bars6[1].m},duration:.7,ease:"power2.out"},1.70);count(tl,bars6[1].t,0,bars6[1].v,1.70,.7,v=>Math.round(v).toLocaleString("en-US")+bars6[1].u);tl.to(br6_2,{autoAlpha:1,duration:.3},2.50);tl.to(bars6[2].f,{attr:{width:260*bars6[2].v/bars6[2].m},duration:.7,ease:"power2.out"},2.50);count(tl,bars6[2].t,0,bars6[2].v,2.50,.7,v=>Math.round(v).toLocaleString("en-US")+bars6[2].u);tl.to(br6_3,{autoAlpha:1,duration:.3},3.30);tl.to(bars6[3].f,{attr:{width:260*bars6[3].v/bars6[3].m},duration:.7,ease:"power2.out"},3.30);count(tl,bars6[3].t,0,bars6[3].v,3.30,.7,v=>Math.round(v).toLocaleString("en-US")+bars6[3].u);inn(tl,nt6_0,4.30);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why does a wiki rot?",
"h": "Problems nobody notices",
"b": "<p>A coffee wiki starts clean. Months later, new facts have been added in some places and not others.</p><p>Nobody reads every page, so the problems stay hidden.</p>",
"k": "Knowledge decays silently."
},
{
"t": "Contradictions",
"tag": "STEP 1",
"q": "What if two pages disagree?",
"h": "Contradictions",
"b": "<p>Refunds.md says 30 days. Faq.md says 14 days. A reader, or an agent, gets a different answer depending on the page it opens.</p><p>Lint compares claims across pages and flags the pair.</p>",
"k": "Same fact, two answers: flag it."
},
{
"t": "Stale",
"tag": "STEP 2",
"q": "What if the world changed?",
"h": "Stale claims",
"b": "<p>Espresso.md was written from a source that was later updated. The page was never revisited, so it is out of date.</p><p>Lint compares each page's last-checked date with its sources.</p>",
"k": "A claim can be old without being wrong yet."
},
{
"t": "Orphans",
"tag": "STEP 3",
"q": "What if no page points to a page?",
"h": "Orphan pages",
"b": "<p>An <b>orphan page</b> is one that no other page links to. In a linked wiki it is almost invisible.</p><p>Old-promo.md is an orphan: either link it or archive it.</p>",
"k": "Unlinked pages are lost pages."
},
{
"t": "Missing links",
"tag": "STEP 4",
"q": "What if a link should exist and does not?",
"h": "Missing links",
"b": "<p>Faq.md mentions the word grinder but does not link to grinder.md. A reader cannot jump to the detail.</p><p>Lint finds mentions of known page names that are not links.</p>",
"k": "Mention a known page, link it."
},
{
"t": "Schedule",
"tag": "STEP 5",
"q": "When does linting run?",
"h": "Run it on a schedule",
"b": "<p>Run lint after each ingest or on a timer. A model reports problems and proposes fixes, and a person approves the changes.</p><p>On a big wiki, check in parts so one pass fits in the context window.</p>",
"k": "Lint is routine upkeep, not a one-off."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "What did the lint find?",
"h": "Problems found",
"b": "<p>One pass over our five pages found problems of all four types.</p><p>Each is now a to-do with a page name, instead of a hidden fault.</p>",
"k": "Lint turns silent decay into a short list.",
"f": "Counts are example numbers for our small wiki."
}
];
const LEARN=["Contradictions", "Stale claims", "Orphan pages", "Missing links", "The lint loop", "The lint report"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["An orphan page", 1, "Right. Nothing links to it, so it is hard to find."], ["A stale claim", 0, "No. A stale claim is out of date, not unlinked."], ["A contradiction", 0, "No. A contradiction is two pages that disagree."]];

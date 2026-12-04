const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c";
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},OK={fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:BADBG,stroke:BAD,tc:BAD,ic:BAD},WARN={fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG};
const G=[];
const add=(i,...es)=>{(G[i]=G[i]||[]).push(...es.flat());return es[0]};
const at=(g,x,y)=>{S(g,{x,y});g._p=[x,y];return g};
const note=(i,x,y,lines,o={})=>lines.forEach((s,k)=>add(i,txt(svg,x,y+k*22,s,{fs:13,fill:MUTE,a:"middle",...o})));
const show=(tl,i,gap=.4,t0=.6)=>{if(i>0)out(tl,G.slice(0,i).flat(),0,.4);G[i].forEach((e,j)=>inn(tl,e,t0+j*gap,e._p?{x:e._p[0],y0:e._p[1]}:{}))};
/* Running example: an invented dishwasher manual. Error codes, ids and token counts are made up for teaching. */
const C1="Error E4 means the water inlet is blocked.",C2="Turn off the machine and close the tap.",C3="Clean the inlet filter under the sink, then restart.";
function buildWorld(){resetWorld();G.length=0;
/* 0 problem */
add(0,ck(svg,50,24,500,40,"Question: Why does it show E4, and what do I do?",{fill:AMBER,stroke:ORG}));
W.cols=[[30,"Small chunk","one sentence"],[310,"Big chunk","the whole Troubleshooting chapter"]];
W.cols.forEach((c,i)=>{const g=panel(svg,c[0],100,260,250,c[1],i?"file-text":"scissors",{head:i?"#fde9d6":BLUE});add(0,g)});
add(0,ck(svg,44,152,232,64,"",{fill:"#fffdf8"}),txt(svg,160,180,"Error E4 means the",{fs:12.5,a:"middle"}),txt(svg,160,200,"water inlet is blocked.",{fs:12.5,a:"middle"}));
add(0,at(pill(svg,"matches the question well",{fs:12,icon:"circle-check",...OK}),160,246));
add(0,at(pill(svg,"but the fix is not in it",{fs:12,icon:"x",...NO}),160,286));
add(0,ck(svg,324,152,232,64,"",{fill:"#fffdf8"}),txt(svg,440,176,"12 error codes, tips,",{fs:12.5,a:"middle"}),txt(svg,440,196,"warnings, spare parts...",{fs:12.5,a:"middle"}));
add(0,at(pill(svg,"has the fix inside",{fs:12,icon:"circle-check",...OK}),440,246));
add(0,at(pill(svg,"but matches weakly",{fs:12,icon:"x",...NO}),440,286));
note(0,300,400,["A small chunk searches well but may leave out the next sentence.","A big chunk holds the answer but its vector blurs 12 topics together.","Can we have both?"].slice(0,2));
add(0,at(pill(svg,"We want precise search and complete context",{fs:13,icon:"lightbulb",...WARN}),300,470));
/* 1 idea */
W.par=mk("g",{},svg);box(W.par,30,60,540,330,{flat:1,fill:"#fffdf8"});txt(W.par,48,90,"Parent: the whole section on error E4 (about 600 tokens, example)",{fs:12.5,wt:700});add(1,W.par);
const KID=[[C1,GB,GOOD,"child 1"],[C2,"#fffdf8",EDGE,"child 2"],[C3,"#fffdf8",EDGE,"child 3"]];
KID.forEach((k,i)=>{const y=114+i*86;add(1,ck(svg,50,y+14,500,44,k[0],{fs:12.5,fill:k[1],stroke:k[2]}),txt(svg,52,y+8,k[3]+" (about 100 tokens)",{fs:12,fill:MUTE,wt:600}))});
add(1,at(pill(svg,"1. search matches this child",{fs:13,icon:"search",...OK}),230,422));
add(1,at(pill(svg,"2. send the whole parent",{fs:13,icon:"arrow-up-from-line",...DK}),400,472));
note(1,300,520,["Search the small children; hand the model their larger parent."],{fs:13});
/* 2 link */
W.tb=panel(svg,30,30,540,290,"The link: every child stores its parent's id","table-2");add(2,W.tb);
add(2,txt(svg,60,92,"child",{fs:12,fill:MUTE,wt:600}),txt(svg,120,92,"text starts with",{fs:12,fill:MUTE,wt:600}),txt(svg,520,92,"parent id",{fs:12,fill:MUTE,wt:600,a:"end"}));
const RW=[["c1","Error E4 means the water...","p1"],["c2","Turn off the machine and...","p1"],["c3","Clean the inlet filter...","p1"],["c4","Error E7 means the door...","p2"]];
W.rw=RW.map((r,i)=>{const y=100+i*52;const g=mk("g",{},svg);mk("rect",{x:44,y,width:512,height:42,rx:8,fill:["#e6f1dc","#e6f1dc","#e6f1dc","#fde9d6"][i]},g);txt(g,60,y+27,r[0],{fs:14,wt:700});txt(g,120,y+27,r[1],{fs:13});txt(g,520,y+27,r[2],{fs:15,wt:700,a:"end"});add(2,g);return g});
add(2,at(pill(svg,"children: embedded and searched",{fs:13,icon:"search",fill:BLUE}),300,366));
add(2,at(pill(svg,"parents: stored whole, looked up by id",{fs:13,icon:"database",...OK}),300,410));
note(2,300,462,["The parent id is one extra field next to each child's vector."],{fs:13});
/* 3 flow */
add(3,ck(svg,70,24,460,36,"Search the children, take the top 3 (example)",{fs:13,fill:BLUE}));
add(3,arrow(svg,300,62,300,84));
["c1","c3","c4"].forEach((c,i)=>{const p=at(pill(svg,c,{fs:15,fill:"#fffdf8",w:40}),150+i*150,108);add(3,p)});
add(3,arrow(svg,300,132,300,168));add(3,txt(svg,316,156,"look up each parent",{fs:12.5,fill:MUTE}));
["p1","p1","p2"].forEach((c,i)=>{const p=at(pill(svg,c,{fs:15,fill:i<2?GB:"#fde9d6",stroke:i<2?GOOD:ORG,w:40}),150+i*150,196);add(3,p)});
add(3,arrow(svg,300,220,300,256));add(3,txt(svg,316,244,"remove repeats",{fs:12.5,fill:MUTE}));
[["p1",210],["p2",390]].forEach(c=>add(3,at(pill(svg,c[0],{fs:15,fill:GB,stroke:GOOD,w:40}),c[1],284)));
add(3,arrow(svg,300,308,300,344));
add(3,at(pill(svg,"prompt gets 2 parents, not 3",{fs:14,icon:"message-square",...DK}),300,370));
note(3,300,430,["Two children came from the same parent, so it is sent only once.","Ids here are examples."],{fs:13});
/* 4 sizes */
W.sz=mk("g",{},svg);txt(W.sz,40,44,"Tokens (example sizes)",{fs:12.5,fill:MUTE,wt:600});
W.zb=[["child",100,"#a8c8ee"],["parent",600,"#7fae6a"],["5 parents in the prompt",3000,"#e0b052"]].map((r,i)=>{const y=70+i*70;txt(W.sz,40,y+14,r[0],{fs:13.5,wt:700});mk("rect",{x:40,y:y+24,width:430,height:24,rx:6,fill:"#e8dfd2"},W.sz);const f=mk("rect",{x:40,y:y+24,width:0,height:24,rx:6,fill:r[2]},W.sz);const t=txt(W.sz,560,y+43,"0",{fs:15,wt:700,a:"end"});return{f,t,v:r[1]}});add(4,W.sz);
[["child","one idea: a few sentences, so its vector stays sharp"],["parent","a whole section or page, still small enough to send several"]].forEach((r,i)=>{add(4,at(pill(svg,r[0],{fs:13,fill:i?GB:BLUE}),70,306+i*50),txt(svg,126,311+i*50,r[1],{fs:12.5}))});
note(4,300,430,["5 parents of 600 tokens is 3,000 tokens in the prompt.","Pick sizes so that a few parents still fit comfortably."],{fs:13});
/* 5 tradeoffs */
W.g=panel(svg,30,40,260,270,"You gain","circle-check",{head:GB});W.c=panel(svg,310,40,260,270,"You pay","coins",{head:"#fde9d6"});add(5,W.g,W.c);
["Exact search on small","children","","The whole fix reaches","the model","","Answers are not","cut in the middle"].forEach((s,i)=>add(5,txt(svg,50,96+i*28,s,{fs:13})));
["More tokens per hit,","so more cost and delay","","Two kinds of records","to keep in sync","","A parent may hold","unrelated text"].forEach((s,i)=>add(5,txt(svg,330,96+i*28,s,{fs:13})));
note(5,300,370,["If most answers are one sentence, plain small chunks may be enough.","Test both on your own questions."],{fs:13});
/* 6 solved */
add(6,ck(svg,50,24,500,40,"Question: Why does it show E4, and what do I do?",{fill:AMBER,stroke:ORG}));
add(6,arrow(svg,300,66,300,96));add(6,at(pill(svg,"child 1 matches best",{fs:13,icon:"search",...OK}),300,118));add(6,arrow(svg,300,140,300,170));
KID.forEach((k,i)=>add(6,ck(svg,50,180+i*54,500,44,k[0],{fs:12.5,fill:GB,stroke:GOOD})));
add(6,at(pill(svg,"parent p1 goes to the model",{fs:13,icon:"brain",...DK}),300,362));add(6,arrow(svg,300,384,300,414));
add(6,ck(svg,50,422,500,44,"Turn off, close the tap, clean the inlet filter",{fs:13,fill:GB,stroke:GOOD,wt:700}));
note(6,300,508,["The match was one sentence; the answer used all three."],{fs:13});
hid(G.flat());
}
const STEPS=[
tl=>{show(tl,0,.4,.3)},
tl=>{show(tl,1,.5)},
tl=>{show(tl,2,.45)},
tl=>{show(tl,3,.4)},
tl=>{show(tl,4,.5);W.zb.forEach((r,i)=>{tl.to(r.f,{attr:{width:430*r.v/3000},duration:.7,ease:"power2.out"},1.0+i*.5);count(tl,r.t,0,r.v,1.0+i*.5,.7,v=>Math.round(v).toLocaleString("en-US"))})},
tl=>{show(tl,5,.12,.5)},
tl=>{show(tl,6,.45)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does a good match still give an incomplete answer?",h:"Small chunks search well but lack context",b:`<p>Our example is a dishwasher manual. A user asks <b>"Why does it show E4, and what do I do?"</b>.</p><p>A one-sentence chunk matches the question well, but the fix is in the next sentence. A whole chapter holds the fix, but its vector blurs 12 error codes together.</p>`,k:"Small is good for finding; big is good for answering.",f:"The manual and its error codes are invented."},
{t:"Idea",tag:"STEP 1",q:"Can we use small for one job and big for the other?",h:"Search small, answer with big",b:`<p>Cut a section into small <b>child</b> chunks and keep the section itself as their <b>parent</b>.</p><p>Search matches the children. Once a child matches, we send its whole parent to the model.</p>`,k:"Search the child, return the parent.",f:"Token sizes are examples."},
{t:"The link",tag:"STEP 2",q:"How does a child know its parent?",h:"Each child stores its parent's id",b:`<p>Only the children are embedded and searched. Each child record carries one extra field, the id of its parent.</p><p>The parents are stored whole and looked up by that id.</p>`,k:"One extra field links every child to its parent."},
{t:"Retrieval",tag:"STEP 3",q:"What if several children share one parent?",h:"Look up the parents and remove repeats",b:`<p>The search returns the top children. For each one we look up its parent.</p><p>If two children share a parent, we send that parent only once, so the prompt does not repeat itself.</p>`,k:"Match on children, deduplicate on parents.",f:"Ids and the number of results are examples."},
{t:"Sizes",tag:"STEP 4",q:"How big should each one be?",h:"Child: one idea. Parent: one section",b:`<p>A child should hold one idea, a few sentences, so its vector stays sharp. A parent should hold the whole section around it.</p><p>The parent size sets the cost: 5 parents of 600 tokens is 3,000 tokens in the prompt.</p>`,k:"Choose sizes so a few parents still fit in the prompt.",f:"Sizes are examples; test what works on your documents."},
{t:"Trade-offs",tag:"STEP 5",q:"What does it cost?",h:"Better context, more tokens",b:`<p>You gain precise search and complete context. You pay with more tokens per hit and two kinds of records to keep in sync.</p><p>A parent may also carry sentences unrelated to the question.</p>`,k:"Use it when answers need the text around the match."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did our user get?",h:"The whole fix reached the model",b:`<p>Child 1, "Error E4 means the water inlet is blocked", matched best. We sent its parent, which also holds the two steps that follow.</p><p>The model answers with the meaning and the fix.</p>`,k:"Search small, return big."}];
const LEARN=["Why small and big both fail","Child and parent","Linking by id","Retrieval and repeats","Choosing sizes","The trade-offs"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Search the small child chunks, then send the larger parent to the model",1,"Right. Small for matching, large for context."],["Embed only the whole chapters",0,"No. Their vectors blur many topics and match weakly."],["Make every chunk 5 words long",0,"No. Tiny chunks lose even more context."]];

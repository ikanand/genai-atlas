const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c";
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},OK={fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:BADBG,stroke:BAD,tc:BAD,ic:BAD},WARN={fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG};
const G=[];
const add=(i,...es)=>{(G[i]=G[i]||[]).push(...es.flat());return es[0]};
const at=(g,x,y)=>{S(g,{x,y});g._p=[x,y];return g};
const note=(i,x,y,lines,o={})=>lines.forEach((s,k)=>add(i,txt(svg,x,y+k*22,s,{fs:13,fill:MUTE,a:"middle",...o})));
const show=(tl,i,gap=.4,t0=.6)=>{if(i>0)out(tl,G.slice(0,i).flat(),0,.4);G[i].forEach((e,j)=>inn(tl,e,t0+j*gap,e._p?{x:e._p[0],y0:e._p[1]}:{}))};
/* Running example: an invented company leave policy. Policy numbers and all percentages are made up for teaching. */
const WD="Employees get 20 days of paid leave per year. Unused days carry over up to 5 days. Leave must be booked two weeks ahead.".split(" ");
const CW=7.2;
const cr=(x,y,a,b,o={})=>{const g=mk("g",{},svg);const ws=WD.slice(a,b),s=ws.join(" "),w=s.length*CW+24;mk("rect",{x,y,width:w,height:38,rx:8,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":1.8},g);
(o.hl||[]).forEach(([i,j])=>{const off=ws.slice(0,i).join(" ").length+(i?1:0),len=ws.slice(i,j).join(" ").length;mk("rect",{x:x+12+off*CW-2,y:y+8,width:len*CW+4,height:22,rx:4,fill:"#f3c970"},g)});
txt(g,x+12,y+24,s,{fs:12});if(o.tag)txt(g,x,y-6,o.tag,{fs:12,fill:o.tc||MUTE,wt:600});return g};
const topcard=i=>{const g=mk("g",{},svg);box(g,40,36,520,98,{flat:1,fill:"#fffdf8"});txt(g,52,58,"Leave policy (invented example)",{fs:12,fill:MUTE,wt:600});["Employees get 20 days of paid leave per year.","Unused days carry over up to 5 days.","Leave must be booked two weeks ahead."].forEach((s,k)=>txt(g,52,82+k*20,s,{fs:12.5}));add(i,g)};
function buildWorld(){resetWorld();G.length=0;
/* 0 */
add(0,ck(svg,60,24,480,38,"Question: How many unused days carry over?",{fill:AMBER,stroke:ORG}));
W.doc=mk("g",{},svg);box(W.doc,60,90,230,300,{flat:1,fill:"#fffdf8"});txt(W.doc,76,116,"Whole policy",{fs:13,wt:700});for(let k=0;k<12;k++)mk("rect",{x:76,y:132+k*18,width:150+((k*37)%60),height:8,rx:3,fill:"#d9cfbf"},W.doc);
mk("rect",{x:76,y:240,width:198,height:12,rx:3,fill:"#f3c970"},W.doc);add(0,W.doc);
add(0,at(pill(svg,"one vector for everything",{fs:13,icon:"hash",...DK}),440,150));
add(0,ck(svg,320,190,220,46,"vector blurs many topics",{fs:13,fill:BADBG,stroke:BAD,tc:BAD}));
add(0,ck(svg,320,252,220,46,"sends about 9,000 tokens",{fs:13,fill:BADBG,stroke:BAD,tc:BAD}));
add(0,ck(svg,320,314,220,46,"answer needs about 10",{fs:13,fill:GB,stroke:GOOD}));
note(0,300,440,["Token counts are examples. One vector for a long document","mixes many topics, and sending it all wastes the prompt.","So we cut it into small chunks and search those."]);
/* 1 fixed */
topcard(1);
add(1,at(pill(svg,"cut every 10 words (example size)",{fs:13,icon:"scissors",...DK}),300,170));
add(1,cr(40,226,0,10,{tag:"chunk 1"}),cr(40,296,10,20,{tag:"chunk 2"}),cr(40,366,20,24,{tag:"chunk 3"}));
add(1,at(pill(svg,"rule split",{fs:12.5,icon:"x",...NO}),520,246),at(pill(svg,"no subject",{fs:12.5,icon:"x",...NO}),520,316));
note(1,300,450,["The cut ignores meaning. Chunk 1 ends with the word 'Unused'","and chunk 2 starts with 'days carry over', so no chunk","holds the whole rule."]);
/* 2 overlap */
topcard(2);
add(2,at(pill(svg,"repeat 2 words at each cut (example)",{fs:13,icon:"layers",...DK}),300,170));
add(2,cr(40,226,0,10,{tag:"chunk 1"}),cr(40,296,8,18,{tag:"chunk 2",hl:[[0,2]],fill:GB,stroke:GOOD}),cr(40,366,16,24,{tag:"chunk 3",hl:[[0,2]]}));
add(2,at(pill(svg,"whole rule",{fs:12.5,icon:"circle-check",...OK}),480,316));
note(2,300,450,["Overlap (yellow) repeats the end of one chunk at the start of the next.","Now chunk 2 holds the whole rule. The price is some repeated text,","so a bit more to store and search."]);
/* 3 recursive */
W.rt=panel(svg,40,30,520,276,"Try the biggest separator first","list-tree");add(3,W.rt);
[["1","blank line between paragraphs","first choice"],["2","line break","if still too big"],["3","end of a sentence","if still too big"],["4","space between words","last resort"]].forEach((r,i)=>{const y=84+i*52;const g=mk("g",{},svg);mk("rect",{x:54,y,width:492,height:42,rx:8,fill:["#dbe7ff","#e6f1dc","#fde9d6","#e4dcf7"][i],"fill-opacity":.8},g);txt(g,68,y+27,r[0],{fs:15,wt:700});txt(g,98,y+27,r[1],{fs:13,wt:600});txt(g,534,y+27,r[2],{fs:12,fill:MUTE,a:"end"});add(3,g)});
add(3,at(pill(svg,"chunk = biggest piece that fits the size limit",{fs:13.5,icon:"circle-check",...OK}),300,356));
note(3,300,410,["Split on 1. If a piece is still over the limit, split that piece on 2,","and so on. Paragraphs and sentences stay whole when they can."]);
/* 4 structure */
[["Leave policy > Paid leave",0],["Leave policy > Days by service",1],["Leave policy > Booking",2]].forEach((r,i)=>{const y=40+i*130;const p=pill(svg,r[0],{fs:12.5,icon:"folder-tree",fill:BLUE});at(p,160,y+14);add(4,p);
if(i==1){const g=mk("g",{},svg);box(g,40,y+36,400,84,{flat:1,fill:GB,stroke:GOOD});["Years of service|Days","0 to 2|20","3 to 5|22"].forEach((t,k)=>{const c=t.split("|");txt(g,58,y+60+k*24,c[0],{fs:13,wt:k?500:700});txt(g,330,y+60+k*24,c[1],{fs:13,wt:k?500:700})});mk("line",{x1:52,y1:y+68,x2:428,y2:y+68,stroke:EDGE,"stroke-width":1},g);add(4,g);add(4,at(pill(svg,"table kept whole",{fs:12.5,icon:"table-2",...OK}),516,y+78))}
else{add(4,ck(svg,40,y+36,400,50,["Unused days carry over up to 5 days.","","Leave must be booked two weeks ahead."][i],{fs:12.5,fill:GB,stroke:GOOD}))}});
note(4,300,440,["Cut at headings and keep each table in one piece.","Put the heading path on every chunk, so a chunk about","'5 days' still says it is about leave."]);
/* 5 semantic */
W.sm=mk("g",{},svg);txt(W.sm,40,44,"How similar each sentence is to the one before (example values)",{fs:12.5,fill:MUTE,wt:600});
const SV=[.9,.85,.3,.88,.9,.2,.8];W.sb=SV.map((v,i)=>{const x=82+i*66,h=v*200;const r=mk("rect",{x:x-20,y:300-h,width:40,height:h,rx:5,fill:v<.5?BAD:GOOD,"fill-opacity":.85},W.sm);txt(W.sm,x,292-h+0,"",{});txt(W.sm,x,320,v.toFixed(2),{fs:12,a:"middle",wt:700});return{r,h}});
mk("line",{x1:40,y1:300,x2:560,y2:300,stroke:EDGE,"stroke-width":1.5},W.sm);
for(let i=0;i<8;i++){const p=pill(W.sm,"S"+(i+1),{fs:12});S(p,{x:49+i*66,y:352})}
mk("line",{x1:40,y1:200,x2:560,y2:200,stroke:BAD,"stroke-width":1.5,"stroke-dasharray":"5 4"},W.sm);txt(W.sm,40,70,"Red dashed line: limit 0.50. Bars below it mark a cut.",{fs:12.5,fill:BAD,wt:600});
[[1,3,"chunk 1"],[4,6,"chunk 2"],[7,8,"chunk 3"]].forEach(c=>{const cn=i=>49+(i-1)*66,x1=Math.max(30,cn(c[0])-29),x2=Math.min(570,cn(c[1])+29);mk("rect",{x:x1,y:384,width:x2-x1,height:30,rx:8,fill:"#dbe7ff",stroke:EDGE,"stroke-width":1.6},W.sm);txt(W.sm,(x1+x2)/2,404,c[2],{fs:12.5,a:"middle",wt:700})});
add(5,W.sm);note(5,300,460,["Embed each sentence; where the similarity drops below the limit,","the topic changed, so cut there. It follows meaning, but costs","one embedding per sentence and the limit needs tuning."]);
/* 6 test */
W.ts=panel(svg,40,30,520,250,"Questions answered from the top 5 chunks","gauge");add(6,W.ts);
W.tb=[["100 tokens",62,"#a8c8ee"],["300 tokens",81,GOOD],["600 tokens",74,"#a8c8ee"]].map((r,i)=>{const y=92+i*58;const g=mk("g",{},svg);txt(g,58,y+22,r[0],{fs:14,wt:700});mk("rect",{x:190,y:y+4,width:280,height:26,rx:6,fill:"#e8dfd2"},g);const f=mk("rect",{x:190,y:y+4,width:0,height:26,rx:6,fill:r[2]},g);const t=txt(g,540,y+24,"0%",{fs:16,wt:700,a:"end"});add(6,g);return{f,t,v:r[1]}});
note(6,300,330,["Example numbers: yours will differ.","Too small: facts get split. Too big: vectors blur and the prompt fills up.","Run your own test questions at a few sizes and keep what wins."],{fs:12.5});
add(6,at(pill(svg,"test on your own questions",{fs:14,icon:"flask-conical",...WARN}),300,430));
/* 7 solved */
add(7,ck(svg,60,30,480,38,"Question: How many unused days carry over?",{fill:AMBER,stroke:ORG}));
add(7,arrow(svg,300,70,300,102));add(7,at(pill(svg,"search the small chunks",{fs:14,icon:"search",...DK}),300,126));add(7,arrow(svg,300,150,300,182));
add(7,at(pill(svg,"Leave policy > Paid leave",{fs:12.5,icon:"folder-tree",fill:BLUE}),300,206));
add(7,ck(svg,60,230,480,50,"Unused days carry over up to 5 days.",{fill:GB,stroke:GOOD}));
add(7,arrow(svg,300,284,300,318));add(7,at(pill(svg,"Answer: up to 5 days",{fs:16,icon:"circle-check",...OK}),300,346));
note(7,300,420,["The whole rule sits in one small chunk, with its heading,","so the model gets about 10 relevant tokens, not 9,000."]);
hid(G.flat());
}
const STEPS=[
tl=>{show(tl,0,.5,.3)},
tl=>{show(tl,1,.45)},
tl=>{show(tl,2,.45)},
tl=>{show(tl,3,.45)},
tl=>{show(tl,4,.4)},
tl=>{show(tl,5,.5);W.sb.forEach((b,i)=>tl.fromTo(b.r,{attr:{height:0,y:300}},{attr:{height:b.h,y:300-b.h},duration:.6,ease:"power2.out"},1.0+i*.12))},
tl=>{show(tl,6,.4);W.tb.forEach((r,i)=>{tl.to(r.f,{attr:{width:280*r.v/100},duration:.7,ease:"power2.out"},1.0+i*.5);count(tl,r.t,0,r.v,1.0+i*.5,.7,v=>Math.round(v)+"%")})},
tl=>{show(tl,7,.45)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why not index each document as one piece?",h:"A whole document is too big to search well",b:`<p>Our example is a company leave policy. A user asks <b>"How many unused days carry over?"</b>.</p><p>One vector for the whole policy blurs many topics together, and sending the whole policy to the model wastes the prompt. We cut documents into <b>chunks</b>, small pieces that are searched one by one.</p>`,k:"Search small pieces; send only the right piece.",f:"The policy is invented. Token counts are examples."},
{t:"Fixed size",tag:"STEP 1",q:"What is the simplest way to cut?",h:"Cut every fixed number of words",b:`<p>Fixed-size chunking cuts after every N words or tokens, here 10 words. It is fast and easy to predict.</p><p>But it ignores meaning: the carry-over rule is split across two chunks, and neither one holds it all.</p>`,k:"Simple, but cuts may land in the middle of a fact.",f:"Real chunk sizes are usually hundreds of tokens; 10 words keeps the picture readable."},
{t:"Overlap",tag:"STEP 2",q:"How do we stop a cut from splitting a fact?",h:"Repeat a little text at each cut",b:`<p><b>Overlap</b> repeats the last words of one chunk at the start of the next. Here 2 words are repeated.</p><p>Chunk 2 now contains the whole rule. The cost is a little more text to store and search.</p>`,k:"Overlap protects facts that sit on a boundary."},
{t:"Recursive",tag:"STEP 3",q:"Can we cut at natural places instead?",h:"Split on the biggest natural break that fits",b:`<p><b>Recursive</b> chunking tries a list of separators from the biggest to the smallest: paragraph, line, sentence, word.</p><p>It uses the biggest one that keeps each piece under the size limit, so paragraphs and sentences stay whole when they can.</p>`,k:"Respect natural breaks first; fall back to smaller ones."},
{t:"Structure",tag:"STEP 4",q:"What about headings and tables?",h:"Follow the document's own structure",b:`<p><b>Structure-aware</b> chunking cuts at headings and keeps each table in one piece, because half a table loses its header row.</p><p>It also adds the heading path, such as "Leave policy > Paid leave", so a short chunk still says what it is about.</p>`,k:"Use headings, tables and lists as the cut lines.",f:"This needs the structure to be extracted first (covered in Parsing, OCR and layout)."},
{t:"Semantic",tag:"STEP 5",q:"Can the cuts follow meaning, not layout?",h:"Cut where the topic changes",b:`<p><b>Semantic</b> chunking embeds each sentence and compares it with the one before. Where the similarity drops below a limit, the topic has changed, so we cut.</p><p>It follows meaning, but costs an embedding per sentence and the limit needs tuning.</p>`,k:"Cut where neighbouring sentences stop being similar.",f:"The similarity values are examples."},
{t:"Testing",tag:"STEP 6",q:"Which size should I choose?",h:"Measure it on your own questions",b:`<p>No size is best everywhere. Too small splits facts, too big blurs the vector and fills the prompt.</p><p>Try a few sizes on test questions and count how often the right chunk is in the top 5.</p>`,k:"Pick the chunk size by measuring, not by guessing.",f:"The percentages are example numbers; real results depend on your data."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to our question now?",h:"The right small chunk is found",b:`<p>The policy was cut at its headings into small chunks. The question finds "Leave policy > Paid leave", which holds the whole rule.</p><p>The model reads about 10 relevant tokens and answers: up to 5 days.</p>`,k:"Good chunks put one whole idea in one piece."}];
const LEARN=["Why documents are cut","Fixed size","Overlap","Recursive splitting","Structure-aware","Semantic chunking","Testing the size"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["Try several sizes on your own test questions and keep the one that finds the right chunk most often",1,"Right. The best size depends on your documents and questions."],["Always use the largest chunk that fits the model",0,"No. Big chunks blur the vector and waste prompt space."],["Always cut at exactly 10 words",0,"No. That was only to keep the picture small."]];

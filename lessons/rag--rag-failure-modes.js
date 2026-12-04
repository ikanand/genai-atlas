const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c";
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},OK={fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:BADBG,stroke:BAD,tc:BAD,ic:BAD},WARN={fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG};
const G=[];
const add=(i,...es)=>{(G[i]=G[i]||[]).push(...es.flat());return es[0]};
const at=(g,x,y)=>{S(g,{x,y});g._p=[x,y];return g};
const note=(i,x,y,lines,o={})=>lines.forEach((s,k)=>add(i,txt(svg,x,y+k*22,s,{fs:13,fill:MUTE,a:"middle",...o})));
const show=(tl,i,gap=.4,t0=.6)=>{if(i>0)out(tl,G.slice(0,i).flat(),0,.4);G[i].forEach((e,j)=>inn(tl,e,t0+j*gap,e._p?{x:e._p[0],y0:e._p[1]}:{}))};
/* Running example: an invented company handbook assistant. Ranks, dates and policy numbers are made up for teaching. */
const Q="How many days can I work from abroad?";
const ST=[["Index","database"],["Retrieve","search"],["Prompt","message-square"],["Answer","brain"]];
const strip=(i,a)=>{ST.forEach((s,k)=>{const x=40+k*136,bad=a.includes(k);const g=mk("g",{},svg);mk("rect",{x,y:20,width:124,height:40,rx:10,fill:bad?BADBG:"#fffdf8",stroke:bad?BAD:EDGE,"stroke-width":bad?2.6:1.6},g);const ic=iconEl(s[1],16);ic.setAttribute("x",x+10);ic.setAttribute("y",32);ic.setAttribute("color",bad?BAD:TXT);g.appendChild(ic);txt(g,x+34,45,s[0],{fs:13,wt:700,fill:bad?BAD:TXT});add(i,g);if(k<3)add(i,arrow(svg,x+126,40,x+134,40))})};
const wrap=(s,n)=>{const L=[""];let k=0;s.split(" ").forEach(w=>{if((L[k]+" "+w).trim().length>n){k++;L[k]=""}L[k]=(L[k]+" "+w).trim()});return L};
function buildWorld(){resetWorld();G.length=0;
/* 0 problem */
add(0,ck(svg,50,24,500,40,"Question: "+Q,{fill:AMBER,stroke:ORG,fs:12.5}));
add(0,arrow(svg,300,66,300,96));
add(0,ck(svg,50,100,500,44,"Bot: The handbook does not say.",{fill:BADBG,stroke:BAD,tc:BAD,fs:13}));
add(0,txt(svg,50,186,"But the handbook says: remote work abroad, up to 20 days per year.",{fs:12.5,fill:MUTE,wt:600}));
add(0,at(pill(svg,"Where did it go wrong?",{fs:14,icon:"circle-help",...WARN}),300,236));
strip(0,[]);
G[0].forEach(()=>{});
/* 1 missed */
strip(1,[1]);
add(1,txt(svg,40,98,"Search results for the question (example ranks)",{fs:12.5,fill:MUTE,wt:600}));
[["1","Home office allowance",0],["2","Booking flights for work",0],["3","Visa help for new hires",0],["4","Working hours and breaks",0],["5","Holiday: 25 days per year",0]].forEach((r,i)=>{const y=110+i*34;const g=mk("g",{},svg);mk("rect",{x:40,y,width:330,height:28,rx:6,fill:"#f3ece0"},g);txt(g,52,y+19,r[0],{fs:12.5,wt:700});txt(g,80,y+19,r[1],{fs:12.5});add(1,g)});
add(1,mk("line",{x1:40,y1:286,x2:370,y2:286,stroke:BAD,"stroke-width":2,"stroke-dasharray":"5 4"},svg),txt(svg,380,290,"only the top 5 reach the model",{fs:12,fill:BAD,wt:600}));
{const g=mk("g",{},svg);mk("rect",{x:40,y:300,width:330,height:34,rx:6,fill:GB,stroke:GOOD,"stroke-width":2},g);txt(g,52,322,"14",{fs:12.5,wt:700});txt(g,80,322,"Remote work abroad: 20 days",{fs:12.5,wt:700});add(1,g)}
add(1,at(pill(svg,"Cause: wording differs, weak ranking",{fs:12.5,icon:"search-x",...NO}),300,372));
add(1,at(pill(svg,"hybrid search",{fs:12,fill:BLUE}),130,430),at(pill(svg,"query rewriting",{fs:12,fill:BLUE}),300,430),at(pill(svg,"reranking",{fs:12,fill:BLUE}),460,430));
add(1,txt(svg,40,478,"Fixes, each covered in its own lesson",{fs:12.5,fill:MUTE}));
/* 2 chunk size */
strip(2,[0]);
add(2,panel(svg,30,90,260,260,"Too small","scissors",{head:"#fde9d6"}),panel(svg,310,90,260,260,"Too big","file-text",{head:"#fde9d6"}));
add(2,ck(svg,50,150,220,44,"Up to 20 days per year.",{fs:12.5,fill:"#fffdf8"}));
add(2,at(pill(svg,"no topic: what is limited",{fs:12,icon:"x",...NO}),160,230));
{const g=mk("g",{},svg);for(let k=0;k<9;k++)mk("rect",{x:330,y:146+k*18,width:150+((k*37)%60),height:8,rx:3,fill:"#d9cfbf"},g);mk("rect",{x:330,y:218,width:190,height:10,rx:3,fill:"#f3c970"},g);add(2,g)}
add(2,at(pill(svg,"vector blurs, prompt fills",{fs:12,icon:"x",...NO}),440,320));
add(2,at(pill(svg,"test sizes, use parent-child chunks",{fs:13,icon:"flask-conical",...OK}),300,390));
note(2,300,440,["A chunk should hold one whole idea.","Covered in Chunking strategies and Parent-child chunking."],{fs:12.5});
/* 3 lost in middle */
strip(3,[2]);
add(3,txt(svg,40,98,"Ten chunks in the prompt; the right one is in the middle",{fs:12.5,fill:MUTE,wt:600}));
W.sl=[];for(let k=0;k<10;k++){const x=40+k*52;const g=mk("g",{},svg);mk("rect",{x,y:112,width:46,height:46,rx:8,fill:k==4?GB:"#f3ece0",stroke:k==4?GOOD:EDGE,"stroke-width":k==4?2.6:1.5},g);txt(g,x+23,141,String(k+1),{fs:14,a:"middle",wt:700});add(3,g)}
add(3,txt(svg,40,200,"How well a model uses a fact, by position (shape only, not measured)",{fs:12.5,fill:MUTE,wt:600}));
W.lb=[];for(let k=0;k<10;k++){const x=40+k*52,v=.45+.55*Math.pow(Math.abs(k-4.5)/4.5,1.6),h=v*110;const r=mk("rect",{x:x,y:340-h,width:46,height:0,rx:5,fill:k==4?BAD:"#a8c8ee"},svg);add(3,r);W.lb.push({r,h,y:340})}
add(3,mk("line",{x1:40,y1:340,x2:560,y2:340,stroke:EDGE,"stroke-width":1.5},svg));
add(3,at(pill(svg,"put the best chunks first or last, send fewer",{fs:13,icon:"arrow-up-down",...OK}),300,392));
note(3,300,440,["Research found that models use facts at the start and end of a long","prompt better than facts in the middle (Lost in the Middle)."],{fs:12.5});
/* 4 stale */
strip(4,[0]);
add(4,txt(svg,40,98,"Timeline (example dates)",{fs:12.5,fill:MUTE,wt:600}));
add(4,mk("line",{x1:50,y1:170,x2:550,y2:170,stroke:EDGE,"stroke-width":3},svg));
[[110,"1 Feb","index built","says 20 days","#a8c8ee"],[300,"1 Mar","handbook edited","now says 30 days",GB],[490,"15 Mar","user asks","",AMBER]].forEach(r=>{add(4,at(dot(svg,9,r[4]),r[0],170));add(4,txt(svg,r[0],140,r[1],{fs:13,a:"middle",wt:700}),txt(svg,r[0],204,r[2],{fs:12,a:"middle",fill:MUTE}));if(r[3])add(4,txt(svg,r[0],224,r[3],{fs:12,a:"middle",fill:MUTE}))});
add(4,arrow(svg,300,250,300,282));
add(4,ck(svg,50,290,500,44,"Bot: Up to 20 days per year. (source dated 1 Feb)",{fill:BADBG,stroke:BAD,tc:BAD,fs:12.5}));
add(4,at(pill(svg,"update on change, store versions, show dates",{fs:13,icon:"refresh-cw",...OK}),300,378));
note(4,300,424,["The index only knows the world as of its last update.","Covered in Keeping the index fresh."],{fs:12.5});
/* 5 leak */
strip(5,[1]);
add(5,at(pill(svg,"User Alex, group: all-staff",{fs:13,icon:"user",...WARN}),300,100));
add(5,arrow(svg,300,122,300,150));
add(5,at(pill(svg,"search, no permission filter",{fs:13,icon:"search",...DK}),300,172));
add(5,arrow(svg,300,194,300,222));
add(5,ck(svg,50,226,500,40,"Top result: Salary bands (allowed group: hr)",{fill:BADBG,stroke:BAD,tc:BAD,fs:12.5,sw:2.4}));
add(5,arrow(svg,300,270,300,298));
add(5,ck(svg,50,302,500,40,"Bot shows Alex the salary bands",{fill:BADBG,stroke:BAD,tc:BAD,fs:13}));
add(5,at(pill(svg,"filter by the user's groups before ranking",{fs:13,icon:"shield-check",...OK}),300,386));
note(5,300,432,["Test with a low-permission account on purpose.","Covered in Security trimming."],{fs:12.5});
/* 6 solved */
W.tb=panel(svg,20,20,560,340,"Trace a wrong answer back to its stage","table-2");add(6,W.tb);
[["Right fact not in top results","Retrieve","Where is it ranked?",BLUE],["Fact cut in half or buried","Index","Read the chunk",GB],["Fact retrieved, ignored","Prompt","Its position in the prompt","#fde9d6"],["Answer is out of date","Index","Date of the source","#e4dcf7"],["User saw a secret","Retrieve","Filter and groups","#ffe3e3"]].forEach((r,i)=>{const y=70+i*56;const g=mk("g",{},svg);mk("rect",{x:32,y,width:536,height:46,rx:8,fill:r[3],"fill-opacity":.85},g);txt(g,44,y+28,r[0],{fs:12,wt:600});txt(g,300,y+28,r[1],{fs:12.5,wt:700});txt(g,390,y+28,r[2],{fs:12,fill:MUTE});add(6,g)});
add(6,txt(svg,44,64,"",{}));
add(6,at(pill(svg,"Our bot: right chunk at rank 14, so rerank, then test again",{fs:13,icon:"circle-check",...OK}),300,400));
note(6,300,450,["Check the retrieved chunks first: most wrong answers","are found before the model is blamed."],{fs:13});
hid(G.flat());
}
const STEPS=[
tl=>{show(tl,0,.45,.3)},
tl=>{show(tl,1,.2,.4)},
tl=>{show(tl,2,.35)},
tl=>{show(tl,3,.12,.4);W.lb.forEach((b,i)=>tl.fromTo(b.r,{attr:{height:0,y:340}},{attr:{height:b.h,y:340-b.h},duration:.5,ease:"power2.out"},1.8+i*.06))},
tl=>{show(tl,4,.25,.4)},
tl=>{show(tl,5,.35)},
tl=>{show(tl,6,.12,.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does a RAG system give a wrong answer?",h:"A wrong answer could come from five places",b:`<p>A company handbook assistant is asked <b>"How many days can I work from abroad?"</b> and answers "The handbook does not say." But the handbook does say: 20 days per year.</p><p>The pipeline has four stages: index, retrieve, prompt and answer. The fault could be in any of them.</p>`,k:"Find the stage first, then fix that stage.",f:"The handbook and its numbers are invented."},
{t:"Missed retrieval",tag:"STEP 1",q:"Was the right chunk found?",h:"Failure 1: the right chunk ranks too low",b:`<p>The chunk with the answer exists, but it ranks 14th. Only the top 5 are sent to the model, so the model never sees it.</p><p>The usual causes are different wording and weak ranking.</p>`,k:"If the chunk is not in the prompt, the model cannot use it.",f:"The ranks are examples."},
{t:"Chunk size",tag:"STEP 2",q:"Was the chunk a good piece of text?",h:"Failure 2: chunks too small or too big",b:`<p>Too small: "Up to 20 days per year" no longer says what is limited. Too big: the answer is one line inside a long chapter, so the vector blurs and the prompt fills up.</p><p>Test several sizes, and use parent-child chunks when needed.</p>`,k:"A chunk should hold one whole idea."},
{t:"Lost in the middle",tag:"STEP 3",q:"Was it in the prompt but ignored?",h:"Failure 3: a fact buried in the middle",b:`<p>Models use facts at the start and end of a long prompt better than facts in the middle. This is called <b>lost in the middle</b>.</p><p>Send fewer chunks, and put the best ones first or last.</p>`,k:"Position in the prompt matters, not only presence.",f:"Bar heights show the shape of the effect found in research, not measured numbers."},
{t:"Stale data",tag:"STEP 4",q:"Is the answer out of date?",h:"Failure 4: the index is behind",b:`<p>The handbook changed on 1 March, from 20 days to 30. The index was last built on 1 February, so the bot still says 20.</p><p>Update the index when documents change, keep versions, and show the source date.</p>`,k:"An index is a copy, and copies go out of date.",f:"Dates and numbers are examples."},
{t:"Leaking",tag:"STEP 5",q:"Did the user see something they should not?",h:"Failure 5: restricted chunks reach the wrong user",b:`<p>Alex is in all-staff. The search had no permission filter, so the HR-only salary bands ranked first, and the bot showed them.</p><p>Filter by the user's groups before ranking, and test with a low-permission account.</p>`,k:"Permissions must be applied at retrieval, not after the answer.",f:"Alex and the salary bands are invented."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what was wrong with our bot?",h:"Trace it back, stage by stage",b:`<p>Check the retrieved chunks first. For our bot, the right chunk ranked 14th, so the fix is reranking and a test question to prove it.</p><p>The table maps each symptom to a stage and a first check.</p>`,k:"Symptom, stage, first check, fix.",f:"This is a debugging order, not a guarantee: more than one failure can happen at once."}];
const LEARN=["The four stages","Missed retrieval","Wrong chunk size","Lost in the middle","Stale data","Leaking restricted documents"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Look at which chunks were retrieved and where the right one ranked",1,"Right. Retrieval is the first stage to check."],["Switch to a bigger model straight away",0,"Not yet. If the right chunk never reached the prompt, a bigger model cannot fix it."],["Add more instructions to the system prompt",0,"Not yet. Find the failing stage before changing the prompt."]];

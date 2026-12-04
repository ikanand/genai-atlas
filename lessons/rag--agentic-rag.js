const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c";
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},OK={fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:BADBG,stroke:BAD,tc:BAD,ic:BAD},WARN={fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG};
const G=[];
const add=(i,...es)=>{(G[i]=G[i]||[]).push(...es.flat());return es[0]};
const at=(g,x,y)=>{S(g,{x,y});g._p=[x,y];return g};
const note=(i,x,y,lines,o={})=>lines.forEach((s,k)=>add(i,txt(svg,x,y+k*22,s,{fs:13,fill:MUTE,a:"middle",...o})));
const show=(tl,i,gap=.4,t0=.6)=>{if(i>0)out(tl,G.slice(0,i).flat(),0,.4);G[i].forEach((e,j)=>inn(tl,e,t0+j*gap,e._p?{x:e._p[0],y0:e._p[1]}:{}))};
/* Running example: an invented company assistant with a handbook and an office directory. Policy text, offices and counts are made up for teaching. */
const Q="How many days can I work from abroad, and can I do it from Berlin?";
const wrap=(s,n)=>{const L=[""];let k=0;s.split(" ").forEach(w=>{if((L[k]+" "+w).trim().length>n){k++;L[k]=""}L[k]=(L[k]+" "+w).trim()});return L};
const lines=(i,x,y,s,n,o={})=>wrap(s,n).forEach((l,k)=>add(i,txt(svg,x,y+k*20,l,{fs:12.5,...o})));
function buildWorld(){resetWorld();G.length=0;
/* 0 problem */
add(0,ck(svg,30,24,540,40,Q,{fill:AMBER,stroke:ORG,fs:12}));
add(0,arrow(svg,300,66,300,98));add(0,at(pill(svg,"one search with the whole question",{fs:13,icon:"search",...DK}),300,120));add(0,arrow(svg,300,142,300,174));
add(0,ck(svg,30,178,540,50,"",{fill:"#f3ece0"}));add(0,txt(svg,44,200,"Handbook: working abroad is allowed up to 20 days a year,",{fs:12.5,wt:600}),txt(svg,44,218,"only in countries where the company has an entity.",{fs:12.5,wt:600}));
add(0,arrow(svg,300,232,300,262));
add(0,ck(svg,30,266,540,44,"Bot: 20 days. I cannot tell whether Berlin counts.",{fill:BADBG,stroke:BAD,tc:BAD,fs:12.5}));
add(0,at(pill(svg,"the second half needs a different source",{fs:13,icon:"x",...NO}),300,350));
note(0,300,400,["A fixed pipeline searches once, in one place.","It cannot notice that something is still missing."],{fs:13});
/* 1 tool */
add(1,at(pill(svg,"Assistant (an LLM)",{fs:15,icon:"bot",...DK}),300,70));
[[30,"search_handbook","book-open","find text in policies"],[310,"lookup_office","building-2","get one office record"]].forEach((c,i)=>{add(1,arrow(svg,i?380:220,94,i?440:160,150));add(1,box(svg,c[0],154,260,92,{flat:1,fill:i?"#e6f1dc":BLUE}));const ic=iconEl(c[2],20);ic.setAttribute("x",c[0]+14);ic.setAttribute("y",168);svg.appendChild(ic);add(1,ic);add(1,txt(svg,c[0]+42,184,c[1],{fs:13.5,wt:700}),txt(svg,c[0]+14,218,c[3],{fs:12.5,fill:MUTE}))});
add(1,ck(svg,30,290,250,40,"User: Hi!",{fs:12.5}));add(1,at(pill(svg,"no search needed",{fs:12.5,icon:"circle-check",...OK}),420,310));
add(1,ck(svg,30,346,250,40,"User: What is the abroad rule?",{fs:12.5}));add(1,at(pill(svg,"call search_handbook",{fs:12.5,icon:"search",...DK}),430,366));
note(1,300,430,["Retrieval becomes a tool the model chooses to call, or not.","It reads each tool's description to decide. Tools are covered","in How tool calling works."],{fs:12.5});
/* 2 sequence */
[[100,"Assistant","bot",DK],[300,"Handbook","book-open",{fill:BLUE}],[500,"Directory","building-2",{fill:"#e6f1dc"}]].forEach(l=>{add(2,at(pill(svg,l[1],{fs:13,icon:l[2],...l[3]}),l[0],36));add(2,mk("line",{x1:l[0],y1:58,x2:l[0],y2:470,stroke:"#b4a68e","stroke-width":1.5,"stroke-dasharray":"5 5"},svg))});
const MS=[[100,300,92,"1 search: work abroad days",0],[300,100,146,"20 days, needs an entity",1],[100,500,254,"3 lookup: Berlin",0],[500,100,308,"Germany, entity: yes",1]];
MS.forEach(m=>{add(2,arrow(svg,m[0]+(m[0]<m[1]?4:-4),m[2],m[1]+(m[0]<m[1]?-4:4),m[2],m[4]?{dash:1}:{}));add(2,txt(svg,(m[0]+m[1])/2,m[2]-8,m[3],{fs:12,a:"middle",wt:600}))});
add(2,ck(svg,20,178,200,52,"2 think: does Berlin count?",{fs:11.5,fill:AMBER,stroke:ORG}));
add(2,ck(svg,20,344,200,52,"4 enough: write answer",{fs:11.5,fill:GB,stroke:GOOD}));
add(2,at(pill(svg,"each result decides the next step",{fs:13,icon:"repeat",...WARN}),300,440));
note(2,300,500,["The first result raised a new need, so the assistant searched again."],{fs:12.5});
/* 3 sources */
W.t3=panel(svg,20,24,560,300,"Pick the source that fits the question","route");add(3,W.t3);
[["policy wording","Handbook search","book-open",BLUE],["one exact record, such as an office","Directory lookup","building-2","#e6f1dc"],["what happened recently","Ticket system","ticket","#fde9d6"]].forEach((r,i)=>{const y=76+i*80;const g=mk("g",{},svg);mk("rect",{x:34,y,width:532,height:66,rx:10,fill:r[3],"fill-opacity":.85},g);txt(g,50,y+27,r[0],{fs:12.5,wt:600});const ic=iconEl(r[2],20);ic.setAttribute("x",330);ic.setAttribute("y",y+22);g.appendChild(ic);txt(g,360,y+39,r[1],{fs:13,wt:700});add(3,g)});
add(3,arrow(svg,300,328,300,356));
add(3,at(pill(svg,"the tool descriptions tell the model which is which",{fs:12.5,icon:"book-open-text",...DK}),300,380));
note(3,300,430,["Each source has its own permissions, so the assistant must not","reach more than the user could (covered in Least-privilege tools)."],{fs:12.5});
/* 4 stopping */
add(4,at(pill(svg,"search",{fs:14,icon:"search",...DK}),90,120),at(pill(svg,"read the result",{fs:14,icon:"file-text",fill:BLUE}),260,120),at(pill(svg,"enough to answer",{fs:14,icon:"circle-help",...WARN}),470,120));
add(4,arrow(svg,138,120,172,120),arrow(svg,346,120,378,120));
add(4,arrow(svg,470,146,470,200),txt(svg,482,180,"yes",{fs:13,wt:700,fill:GOOD}));
add(4,at(pill(svg,"write the answer",{fs:14,icon:"circle-check",...OK}),470,224));
add(4,mk("path",{d:"M470 146 L470 168 L90 168 L90 148",fill:"none",stroke:BAD,"stroke-width":2.2,"stroke-dasharray":"6 5","marker-end":"url(#ar)"},svg),txt(svg,280,188,"no: search again",{fs:13,wt:700,fill:BAD,a:"middle"}));
add(4,txt(svg,40,290,"Stop when any of these is true",{fs:12.5,fill:MUTE,wt:600}));
[["The evidence answers the question","circle-check"],["The step limit is reached (example: 4 searches)","hash"],["A new search finds nothing new","x"]].forEach((r,i)=>{const y=304+i*52;const g=mk("g",{},svg);box(g,40,y,520,42,{flat:1,fill:"#fffdf8"});const ic=iconEl(r[1],18);ic.setAttribute("x",54);ic.setAttribute("y",y+12);g.appendChild(ic);txt(g,86,y+26,r[0],{fs:12.5,wt:600});add(4,g)});
/* 5 cost */
W.cb=mk("g",{},svg);txt(W.cb,40,44,"Work done for our one question (example)",{fs:12.5,fill:MUTE,wt:600});
W.cbs=[["Plain RAG","model calls",1,1,"#a8c8ee"],["Agentic RAG","model calls",3,3,"#e0b052"],["Plain RAG","searches",1,2,"#a8c8ee"],["Agentic RAG","searches",2,2,"#e0b052"]].map((r,i)=>{const y=70+i*54;txt(W.cb,40,y+18,r[0]+": "+r[1],{fs:13,wt:700});mk("rect",{x:250,y:y+2,width:240,height:24,rx:6,fill:"#e8dfd2"},W.cb);const f=mk("rect",{x:250,y:y+2,width:0,height:24,rx:6,fill:r[4]},W.cb);const t=txt(W.cb,560,y+20,"0",{fs:15,wt:700,a:"end"});return{f,t,v:r[2]}});
W.cbs[2].v=1;W.cbs[3].v=2;add(5,W.cb);
[["timer","Every loop is a model call: more delay and cost"],["route","It can wander or loop, so set limits and log each step"],["scale","Start with plain RAG; add this for multi-step questions"]].forEach((r,i)=>{const y=300+i*56;const g=mk("g",{},svg);box(g,40,y,520,44,{flat:1,fill:"#fffdf8"});const ic=iconEl(r[0],20);ic.setAttribute("x",54);ic.setAttribute("y",y+12);g.appendChild(ic);txt(g,90,y+27,r[1],{fs:12.5,wt:600});add(5,g)});
/* 6 solved */
add(6,ck(svg,30,24,540,40,Q,{fill:AMBER,stroke:ORG,fs:12}));
[["1","search handbook","20 days a year, only where we have an entity","book-open"],["2","lookup Berlin","Germany, company entity: yes","building-2"]].forEach((r,i)=>{const y=92+i*92;add(6,arrow(svg,300,y-26,300,y-2));const g=mk("g",{},svg);box(g,30,y,540,72,{flat:1,fill:i?"#e6f1dc":BLUE});const ic=iconEl(r[3],20);ic.setAttribute("x",44);ic.setAttribute("y",y+12);g.appendChild(ic);txt(g,76,y+28,"step "+r[0]+": "+r[1],{fs:13,wt:700});txt(g,76,y+54,r[2],{fs:12.5});add(6,g)});
add(6,arrow(svg,300,266,300,292));
add(6,ck(svg,30,296,540,56,"",{fill:GB,stroke:GOOD}),txt(svg,300,320,"Answer: up to 20 days a year, and Berlin is fine,",{fs:12.5,a:"middle",wt:600}),txt(svg,300,340,"because the company has an entity in Germany.",{fs:12.5,a:"middle",wt:600}));
add(6,at(pill(svg,"both facts cited, from two sources",{fs:13.5,icon:"circle-check",...OK}),300,394));
note(6,300,440,["The assistant noticed what was missing and went to get it."],{fs:13});
hid(G.flat());
}
const STEPS=[
tl=>{show(tl,0,.4,.3)},
tl=>{show(tl,1,.2,.4)},
tl=>{show(tl,2,.3,.4)},
tl=>{show(tl,3,.4)},
tl=>{show(tl,4,.2,.4)},
tl=>{show(tl,5,.4);W.cbs.forEach((r,i)=>{tl.to(r.f,{attr:{width:240*r.v/3},duration:.7,ease:"power2.out"},1.0+i*.4);count(tl,r.t,0,r.v,1.0+i*.4,.7,v=>Math.round(v))})},
tl=>{show(tl,6,.35)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why can a normal RAG pipeline give half an answer?",h:"One fixed search cannot notice what is missing",b:`<p>A user asks <b>"How many days can I work from abroad, and can I do it from Berlin?"</b>. The pipeline searches once and finds the handbook rule: 20 days a year.</p><p>The Berlin half lives in a different source, and nothing tells the pipeline to look there.</p>`,k:"A fixed pipeline runs the same steps every time.",f:"The assistant, handbook text and offices are invented."},
{t:"Retrieval as a tool",tag:"STEP 1",q:"How can the model decide what to search?",h:"Give the model search as a tool",b:`<p>In <b>agentic RAG</b>, an LLM agent decides <b>when</b>, <b>what</b> and <b>where</b> to retrieve. Each source is a tool with a name and a description.</p><p>For "Hi!" it calls nothing. For a policy question it calls the handbook search.</p>`,k:"Retrieval is something the agent chooses to do.",f:"Tools and the agent loop are covered in How tool calling works and The agent loop."},
{t:"Iterate",tag:"STEP 2",q:"What if the first result is not enough?",h:"Search, read, then search again",b:`<p>The agent reads the handbook result and sees it still lacks the Berlin rule. So it calls the office directory with "Berlin".</p><p>Each result decides the next step, which a fixed pipeline cannot do.</p>`,k:"Loop until the evidence covers the question."},
{t:"Sources",tag:"STEP 3",q:"How does it choose a source?",h:"Match the question to the right tool",b:`<p>Policy wording suits text search. One exact record, such as an office, suits a database lookup. Recent events may live in a ticket system.</p><p>The agent picks from the tool descriptions, so write them clearly.</p>`,k:"Clear tool descriptions steer the agent to the right source."},
{t:"Stopping",tag:"STEP 4",q:"When does it stop?",h:"Enough evidence, or a limit",b:`<p>After each result the agent asks: do I have enough to answer? If yes, it answers.</p><p>It must also stop at a step limit, or when a new search finds nothing new, so it cannot loop forever.</p>`,k:"Always set a step limit.",f:"The limit of 4 searches is an example setting."},
{t:"Cost",tag:"STEP 5",q:"What does this cost?",h:"More model calls and more to go wrong",b:`<p>For our question, plain RAG makes 1 model call and 1 search. The agent makes 3 model calls and 2 searches: decide, decide again, then answer.</p><p>It can also wander, so log every step and test it. Start with plain RAG.</p>`,k:"Use agents when one search cannot answer the question.",f:"Counts are for this one example."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did our question get answered?",h:"Two sources, one answer",b:`<p>The agent searched the handbook for 20 days, saw the Berlin gap, looked up Berlin in the directory, and found a company entity in Germany.</p><p>The answer covers both halves, each with its source.</p>`,k:"Search, read, decide, repeat, answer."}];
const LEARN=["Why a fixed pipeline falls short","Retrieval as a tool","Iterative search","Choosing sources","When to stop","The cost"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Let the agent search again, in the directory, because the first result left a gap",1,"Right. The agent decides the next retrieval from what it found."],["Search the handbook again with the same words",0,"No. The missing fact is in another source."],["Remove the step limit so it can keep searching",0,"No. Without a limit an agent can loop forever."]];

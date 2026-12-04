const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c";
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},OK={fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:BADBG,stroke:BAD,tc:BAD,ic:BAD},WARN={fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG};
const G=[];
const add=(i,...es)=>{(G[i]=G[i]||[]).push(...es.flat());return es[0]};
const at=(g,x,y)=>{S(g,{x,y});g._p=[x,y];return g};
const note=(i,x,y,lines,o={})=>lines.forEach((s,k)=>add(i,txt(svg,x,y+k*22,s,{fs:13,fill:MUTE,a:"middle",...o})));
const show=(tl,i,gap=.4,t0=.6)=>{if(i>0)out(tl,G.slice(0,i).flat(),0,.4);G[i].forEach((e,j)=>inn(tl,e,t0+j*gap,e._p?{x:e._p[0],y0:e._p[1]}:{}))};
/* Running example: invented incident notes of a company. All services, teams, people and call counts are made up for teaching. */
const Q="Who leads the team that owns the service behind the March outage?";
const D=["Incident 12: The March outage was caused by the Billing API.","Service list: The Billing API is owned by the Payments team.","Org notes: The Payments team is led by Dana."];
const wrap=(s,n)=>{const L=[""];let k=0;s.split(" ").forEach(w=>{if((L[k]+" "+w).trim().length>n){k++;L[k]=""}L[k]=(L[k]+" "+w).trim()});return L};
const lines=(i,x,y,s,n,o={})=>wrap(s,n).forEach((l,k)=>add(i,txt(svg,x,y+k*20,l,{fs:12.5,...o})));
const ln=(i,x1,y1,x2,y2,c,sw)=>add(i,mk("line",{x1,y1,x2,y2,stroke:c||"#5c5248","stroke-width":sw||2},svg));
function buildWorld(){resetWorld();G.length=0;
/* 0 problem */
add(0,ck(svg,40,24,520,40,Q,{fill:AMBER,stroke:ORG,fs:12}));
D.forEach((d,i)=>{const y=100+i*74;const g=mk("g",{},svg);mk("rect",{x:30,y,width:540,height:50,rx:9,fill:i?"#f3ece0":GB,stroke:i?EDGE:GOOD,"stroke-width":1.7},g);const h=d.indexOf(":");txt(g,44,y+20,d.slice(0,h+1),{fs:12,fill:MUTE,wt:600});txt(g,44,y+39,d.slice(h+2),{fs:12.5,wt:600});add(0,g);
const p=pill(g,i?"not found":"found",{fs:12,icon:i?"x":"circle-check",...(i?NO:OK)});S(p,{x:510,y:y+25})});
add(0,at(pill(svg,"the answer needs all three facts",{fs:14,icon:"link",...WARN}),300,350));
note(0,300,400,["Plain search finds text that looks like the question.","Here the answer is spread over three notes, one hop at a time."],{fs:13});
/* 1 extraction */
D.forEach((d,i)=>{const y=34+i*60;const g=mk("g",{},svg);mk("rect",{x:30,y,width:540,height:46,rx:9,fill:"#fffdf8",stroke:EDGE,"stroke-width":1.5},g);txt(g,44,y+28,d.slice(d.indexOf(":")+2),{fs:12.5,wt:600});add(1,g)});
add(1,arrow(svg,300,216,300,244));add(1,at(pill(svg,"LLM reads each chunk and lists entities and relations",{fs:12.5,icon:"brain",...DK}),300,264));add(1,arrow(svg,300,286,300,314));
W.tr=panel(svg,30,322,540,140,"Entities and relations found","list-tree",{head:BLUE});add(1,W.tr);
[["March outage","caused by","Billing API"],["Billing API","owned by","Payments team"],["Payments team","led by","Dana"]].forEach((r,i)=>{const y=378+i*28;add(1,txt(svg,50,y,r[0],{fs:12.5,wt:700}),txt(svg,210,y,r[1],{fs:12.5,fill:MUTE}),txt(svg,320,y,r[2],{fs:12.5,wt:700}))});
/* 2 graph */
const NP=[["March outage",300,70],["Billing API",300,160],["Payments team",300,250],["Dana",300,340]];
NP.forEach((n,i)=>{add(2,at(pill(svg,n[0],{fs:13,fill:i==0?AMBER:GB,stroke:i==0?ORG:GOOD}),n[1],n[2]));if(i<3){add(2,arrow(svg,300,n[2]+17,300,NP[i+1][2]-17));add(2,txt(svg,314,n[2]+49,["caused by","owned by","led by"][i],{fs:12.5,fill:MUTE}))}});
add(2,at(pill(svg,"Login API",{fs:12.5}),480,160),at(pill(svg,"Identity team",{fs:12.5}),480,250),at(pill(svg,"Lee",{fs:12.5}),480,340));
add(2,arrow(svg,480,177,480,233),arrow(svg,480,267,480,323));
add(2,at(pill(svg,"Start at the question's entity, follow the edges",{fs:13,icon:"route",...DK}),300,420));
note(2,300,470,["A graph is a set of entities (nodes) joined by relations (edges).","Three hops reach Dana. Other facts sit in other parts of the graph."],{fs:12.5});
/* 3 communities */
const CL=[[20,"#dbe7ff",[["March outage",95,80],["Billing API",205,128],["Payments team",100,176],["Dana",225,224]],"Community report 1","Billing API caused the March outage. The Payments team owns it and is led by Dana."],[310,"#e6f1dc",[["Login API",395,80],["login failures",505,128],["Identity team",400,176],["Lee",520,224]],"Community report 2","Login API had repeated login failures. The Identity team owns it and is led by Lee."]];
CL.forEach(c=>{add(3,box(svg,c[0],30,270,240,{flat:1,fill:c[1],rx:16}));const p=c[2];ln(3,p[0][1],p[0][2]+10,p[1][1],p[1][2]+10,EDGE,1.6);ln(3,p[1][1],p[1][2]+10,p[2][1],p[2][2]+10,EDGE,1.6);ln(3,p[2][1],p[2][2]+10,p[3][1],p[3][2]+10,EDGE,1.6);c[2].forEach(n=>add(3,at(pill(svg,n[0],{fs:12.5}),n[1],n[2]+10)));
const cx=c[0];add(3,panel(svg,cx,290,270,150,c[3],"file-text",{head:"#fff3d6"}));lines(3,cx+14,344,c[4],30,{})});
add(3,at(pill(svg,"1. group closely related entities",{fs:12.5,icon:"layers",...DK}),300,472));add(3,at(pill(svg,"2. an LLM writes a report for each group",{fs:12.5,icon:"brain",...DK}),300,510));
note(3,300,550,["Reports are written once, at indexing time. Microsoft's GraphRAG","uses a community detection method for step 1."],{fs:12});
/* 4 local vs global */
[[30,"Local question","target",BLUE,"Which team owns the service behind the March outage?",["Find matching entities","Walk to their neighbours","Add the matching text chunks","Answer about specific things"]],[310,"Global question","globe",GB,"What are the main themes across all the notes?",["Read every community report","Answer from each report","Combine the partial answers","Answer about the whole set"]]].forEach(c=>{add(4,panel(svg,c[0],30,260,360,c[1],c[2],{head:c[3]}));lines(4,c[0]+14,92,c[4],28,{wt:700});c[5].forEach((s,i)=>{add(4,at(dot(svg,5,"#7fae6a"),c[0]+20,172+i*40),txt(svg,c[0]+34,177+i*40,s,{fs:12,wt:500}))})});
note(4,300,440,["Plain RAG suits local questions when one chunk holds the answer.","Whole-set questions are hard for it: no single chunk holds them."],{fs:12.5});
/* 5 cost */
W.cb=mk("g",{},svg);txt(W.cb,40,44,"LLM calls needed to build the index, 1,000 chunks (example)",{fs:12.5,fill:MUTE,wt:600});
W.cbs=[["Plain RAG index",0,"#a8c8ee","embedding model only"],["GraphRAG index",1040,"#e0b052","at least 1 per chunk + 1 per community"]].map((r,i)=>{const y=70+i*84;txt(W.cb,40,y+14,r[0],{fs:13.5,wt:700});mk("rect",{x:40,y:y+24,width:420,height:24,rx:6,fill:"#e8dfd2"},W.cb);const f=mk("rect",{x:40,y:y+24,width:0,height:24,rx:6,fill:r[2]},W.cb);const t=txt(W.cb,560,y+43,"0",{fs:15,wt:700,a:"end"});txt(W.cb,40,y+68,r[3],{fs:12,fill:MUTE});return{f,t,v:r[1]}});add(5,W.cb);
[["coins","Many model calls, paid before the first question"],["refresh-cw","Redo parts when documents change"],["scale","Use it when questions need links or the whole set"]].forEach((r,i)=>{const y=262+i*56;const g=mk("g",{},svg);box(g,40,y,520,44,{flat:1,fill:"#fffdf8"});const ic=iconEl(r[0],20);ic.setAttribute("x",54);ic.setAttribute("y",y+12);g.appendChild(ic);txt(g,90,y+27,r[1],{fs:12.5,wt:600});add(5,g)});
/* 6 solved */
add(6,ck(svg,40,24,520,40,Q,{fill:AMBER,stroke:ORG,fs:12}));
{const NM=["March outage","Billing API","Payments team","Dana"];const P=NM.map((n,i)=>pill(svg,n,{fs:12,fill:i==3?GB:"#f3ece0",stroke:i==3?GOOD:EDGE}));const tot=P.reduce((a,p)=>a+p.pw,0)+3*34;let x=300-tot/2;P.forEach((p,i)=>{add(6,at(p,x+p.pw/2,120));if(i<3)add(6,arrow(svg,x+p.pw+4,120,x+p.pw+30,120));x+=p.pw+34})}
add(6,arrow(svg,300,150,300,184));add(6,at(pill(svg,"Answer: Dana, who leads the Payments team",{fs:14,icon:"circle-check",...OK}),300,210));
add(6,ck(svg,40,262,520,40,"What are the main themes across all the notes?",{fill:AMBER,stroke:ORG,fs:12}));
add(6,ck(svg,40,322,250,52,"Report 1: Billing API outage",{fs:12,fill:"#dbe7ff"}));add(6,ck(svg,310,322,250,52,"Report 2: login failures",{fs:12,fill:"#e6f1dc"}));
add(6,arrow(svg,300,380,300,410));add(6,at(pill(svg,"Themes: outages and login failures, by owner",{fs:13,icon:"circle-check",...OK}),300,436));
note(6,300,488,["Both questions are answered by the graph, one by walking it,","the other by reading its summaries."],{fs:12.5});
hid(G.flat());
}
const STEPS=[
tl=>{show(tl,0,.4,.3)},
tl=>{show(tl,1,.35,.3)},
tl=>{show(tl,2,.3,.4)},
tl=>{show(tl,3,.08,.4)},
tl=>{show(tl,4,.1,.4)},
tl=>{show(tl,5,.4);W.cbs.forEach((r,i)=>{tl.to(r.f,{attr:{width:420*r.v/1040},duration:.7,ease:"power2.out"},1.0+i*.5);count(tl,r.t,0,r.v,1.0+i*.5,.7,v=>Math.round(v).toLocaleString("en-US"))})},
tl=>{show(tl,6,.3)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why can plain RAG miss an answer that is in the documents?",h:"The answer is spread over several notes",b:`<p>We ask <b>"Who leads the team that owns the service behind the March outage?"</b>. The answer needs three facts from three notes.</p><p>Search finds the outage note because it shares words with the question. The other two notes share almost none, so they are not found.</p>`,k:"Questions that follow links between facts need more than similar text.",f:"The notes, services, teams and people are invented."},
{t:"Entities",tag:"STEP 1",q:"How do we capture the links?",h:"An LLM lists entities and relations",b:`<p>An LLM reads every chunk and lists the <b>entities</b> (things such as services, teams and people) and the <b>relations</b> between them.</p><p>Our three notes give three facts: the outage was caused by the Billing API, the Billing API is owned by the Payments team, the team is led by Dana.</p>`,k:"Turn text into a list of who or what is linked to whom."},
{t:"Graph",tag:"STEP 2",q:"What do we do with the list?",h:"Join them into a graph",b:`<p>Entities become nodes and relations become edges. Starting at "March outage" we follow the edges: Billing API, Payments team, Dana.</p><p>Following edges answers questions that need several hops, which plain search cannot do.</p>`,k:"A graph lets you walk from fact to fact.",f:"Knowledge graphs in general are covered later in Knowledge graphs."},
{t:"Communities",tag:"STEP 3",q:"What about questions about the whole collection?",h:"Group the graph and summarize each group",b:`<p>Groups of closely connected entities form <b>communities</b>. Here, one community is about the Billing API outage and one about login failures.</p><p>An LLM writes a short report for each community, once, at indexing time.</p>`,k:"Community reports are ready-made summaries of parts of the data."},
{t:"Local vs global",tag:"STEP 4",q:"How are questions answered with this?",h:"Local questions walk, global questions summarize",b:`<p>A <b>local</b> question is about specific entities: start at them, walk to their neighbours and add the matching text.</p><p>A <b>global</b> question is about the whole set: read every community report, write a partial answer from each, then combine them.</p>`,k:"Walk the graph for specifics; read the reports for the big picture."},
{t:"Cost",tag:"STEP 5",q:"Is it worth using everywhere?",h:"Indexing is expensive",b:`<p>Building the graph needs at least one LLM call per chunk, plus calls for the reports. For 1,000 chunks that is about 1,040 calls (example), before any question is asked.</p><p>Documents that change mean redoing parts of it. Try plain RAG first.</p>`,k:"Use GraphRAG when questions need links or whole-set answers.",f:"Call counts are an example: 1,000 chunks plus 40 communities. Real systems may use more than one call per chunk."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how is our question answered?",h:"Walk three hops to Dana",b:`<p>Starting at "March outage" we reach the Billing API, the Payments team and Dana: the Payments team is led by Dana.</p><p>The same graph also answers "What are the main themes?" from its community reports.</p>`,k:"Entities, graph, communities: walk for specifics, summarize for themes."}];
const LEARN=["Why plain search misses linked facts","Extracting entities and relations","Walking a graph","Community reports","Local and global questions","The cost"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Use the graph: walk from the outage to the service to the team to the person",1,"Right. Each hop follows a relation."],["Search again with the same words",0,"No. The other notes share almost no words with the question."],["Send every note to the model",0,"That works only for tiny collections and does not scale."]];

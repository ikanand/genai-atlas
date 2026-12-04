const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c";
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},OK={fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:BADBG,stroke:BAD,tc:BAD,ic:BAD},WARN={fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG};
const G=[];
const add=(i,...es)=>{(G[i]=G[i]||[]).push(...es.flat());return es[0]};
const at=(g,x,y)=>{S(g,{x,y});g._p=[x,y];return g};
const note=(i,x,y,lines,o={})=>lines.forEach((s,k)=>add(i,txt(svg,x,y+k*22,s,{fs:13,fill:MUTE,a:"middle",...o})));
const show=(tl,i,gap=.4,t0=.6)=>{if(i>0)out(tl,G.slice(0,i).flat(),0,.4);G[i].forEach((e,j)=>inn(tl,e,t0+j*gap,e._p?{x:e._p[0],y0:e._p[1]}:{}))};
/* Running example: an invented tenancy guide. The passage, the draft and all ranks are made up for teaching. */
const Q="How long can I pay late without being charged?";
const wrap=(s,n)=>{const L=[""];let k=0;s.split(" ").forEach(w=>{if((L[k]+" "+w).trim().length>n){k++;L[k]=""}L[k]=(L[k]+" "+w).trim()});return L};
const lines=(i,x,y,s,n,o={})=>wrap(s,n).forEach((l,k)=>add(i,txt(svg,x,y+k*20,l,{fs:12.5,...o})));
function buildWorld(){resetWorld();G.length=0;
/* 0 problem */
W.m0=panel(svg,30,20,540,360,"Meaning map (simplified to 2 axes)","map");add(0,W.m0);
add(0,at(dot(svg,9,"#e0b052"),90,300),at(pill(svg,"our question",{fs:12,fill:AMBER,stroke:ORG}),120,336));
add(0,at(dot(svg,8,"#c9b99c"),210,300),at(pill(svg,"FAQ: How do I pay rent?",{fs:12}),335,300),at(pill(svg,"close, but not the answer",{fs:12,...NO}),335,342));
add(0,at(dot(svg,8,"#7fae6a"),500,150),at(pill(svg,"passage: grace period",{fs:12}),460,112));
add(0,mk("line",{x1:98,y1:297,x2:492,y2:153,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"3 6"},svg),at(pill(svg,"far away",{fs:12,...WARN}),300,225));
note(0,300,425,["Our question is: 'How long can I pay late without being charged?'","Search lands on another question, not on the passage that answers it."],{fs:13});
/* 1 question vs answer */
[[30,"Question","circle-help",BLUE],[310,"Real passage","file-text",GB]].forEach((c,i)=>add(1,panel(svg,c[0],30,260,230,c[1],c[2],{head:c[3]})));
lines(1,46,96,"How long can I pay late without being charged?",25);
lines(1,326,96,"Tenants have a grace period of five days after the due date. A late fee applies from day six.",25);
add(1,at(pill(svg,"short, asks",{fs:12,fill:BLUE}),100,256),at(pill(svg,"long, states",{fs:12,fill:GB}),380,256));
add(1,arrow(svg,300,300,300,330));
add(1,at(pill(svg,"only one shared word: late",{fs:13.5,icon:"x",...NO}),300,358));
note(1,300,410,["A question and its answer are written in different shapes and words.","Embeddings put similar meanings close, but this pair is a hard match."],{fs:13});
/* 2 generate */
const NODES=[["q","ck",Q,{fill:AMBER,stroke:ORG,fs:12}],["l","pill","LLM writes a short passage that answers it",{icon:"brain",...DK}],["d","ck","Most leases allow a grace period of three days, then a late fee.",{fill:"#e0d0f4",fs:11.5}],["e","pill","embed the draft",{icon:"hash",fill:BLUE}],["s","pill","search with the draft's vector",{icon:"search",...DK}],["r","ck","real chunks that read like the draft",{fill:GB,stroke:GOOD,fs:12}]];
let ny=30;NODES.forEach((n,i)=>{const y=30+i*78;if(n[1]=="ck")add(2,ck(svg,50,y-4,500,44,n[2],n[3]));else add(2,at(pill(svg,n[2],{fs:13,...n[3]}),300,y+18));if(i<5)add(2,arrow(svg,300,y+(n[1]=="ck"?42:36),300,y+72-(NODES[i+1][1]=="ck"?4:0)))});
add(2,txt(svg,40,538,"The draft is a guess, written only to be searched with.",{fs:12.5,fill:MUTE}));
/* 3 ranks */
[[30,"With the question","#fde9d6"],[310,"With the draft",GB]].forEach((c,i)=>add(3,panel(svg,c[0],30,260,300,c[1],"list-ordered",{head:c[2]})));
const RL=[[["1","FAQ: How do I pay rent?",BADBG],["2","FAQ: Can I pay by card?",BADBG],["3","Rent is due on the 1st",BADBG],["...","",null],["7","Grace period passage",GB]],[["1","Grace period passage",GB],["2","Late fee schedule","#f3ece0"],["3","Rent is due on the 1st","#f3ece0"]]];
RL.forEach((rows,c)=>rows.forEach((r,i)=>{const y=88+i*46;const g=mk("g",{},svg);if(r[2]){mk("rect",{x:[42,322][c],y,width:236,height:38,rx:7,fill:r[2],stroke:r[0]=="7"||(c==1&&i==0)?GOOD:"none","stroke-width":2},g)}txt(g,[52,332][c],y+24,r[0],{fs:13,wt:700});if(r[1])txt(g,[78,358][c],y+24,r[1],{fs:11.5,wt:600});add(3,g)}));
add(3,at(pill(svg,"rank 7 is probably never read",{fs:12,icon:"x",...NO}),160,360));add(3,at(pill(svg,"rank 1",{fs:12.5,icon:"circle-check",...OK}),440,260));
note(3,300,420,["Ranks are examples. The draft reads like a tenancy guide,","so it lands next to the real passage, not next to the FAQ."],{fs:13});
/* 4 when */
[[30,"Helps when","circle-check",GB,["Questions are short or vague","Users and documents use different words","You have no labelled training data"]],[310,"Helps less when","triangle-alert","#fde9d6",["The topic is private jargon the model has never seen","Exact codes or names matter, so keep keyword search too","Speed matters most"]]].forEach((c,i)=>{add(4,panel(svg,c[0],30,260,330,c[1],c[2],{head:c[3]}));c[4].forEach((s,k)=>{lines(4,c[0]+18,100+k*92,s,27,{wt:600});add(4,at(dot(svg,5,i?"#e0b052":"#7fae6a"),c[0]+8,95+k*92))})});
note(4,300,420,["HyDE needs the model to know the topic well enough to write","a believable draft. Search with the plain question as well,","then merge the results (covered in Hybrid search and RRF)."],{fs:12.5});
/* 5 risk */
add(5,ck(svg,50,24,500,48,"Draft: ... grace period of three days ...",{fill:"#e0d0f4",stroke:BAD,fs:12.5,sw:2}));
add(5,at(pill(svg,"wrong: guide says five",{fs:12,icon:"x",...NO}),440,104));
add(5,arrow(svg,300,76,300,130));add(5,at(pill(svg,"search only, never shown",{fs:12,icon:"eye-off",...WARN}),150,104));
add(5,ck(svg,50,138,500,48,"Real passage: ... grace period of five days ...",{fill:GB,stroke:GOOD,fs:12.5,sw:2}));
add(5,arrow(svg,300,190,300,224));
add(5,at(pill(svg,"Answer: five days, then a late fee",{fs:14,icon:"circle-check",...OK}),300,250));
[["timer","One extra model call: more delay and cost"],["triangle-alert","A bad draft can steer the search the wrong way"],["scale","The answer is written from the real passage, not the draft"]].forEach((r,i)=>{const y=300+i*60;const g=mk("g",{},svg);box(g,50,y,500,46,{flat:1,fill:"#fffdf8"});const ic=iconEl(r[0],20);ic.setAttribute("x",64);ic.setAttribute("y",y+13);g.appendChild(ic);txt(g,98,y+28,r[1],{fs:12.5,wt:600});add(5,g)});
/* 6 solved */
add(6,ck(svg,50,24,500,40,Q,{fill:AMBER,stroke:ORG,fs:12.5}));add(6,arrow(svg,300,66,300,96));
add(6,at(pill(svg,"LLM writes a draft answer",{fs:13,icon:"brain",...DK}),300,118));
add(6,ck(svg,436,100,124,36,"thrown away",{fill:"#ece4d6",fs:11.5,stroke:"#b4a68e"}));
add(6,arrow(svg,300,142,300,172));add(6,at(pill(svg,"search with the draft's vector",{fs:13,icon:"search",...DK}),300,194));
add(6,arrow(svg,300,218,300,250));
add(6,ck(svg,50,254,500,50,"Tenants have a grace period of five days after the due date.",{fs:12,fill:GB,stroke:GOOD}));
add(6,arrow(svg,300,308,300,340));add(6,at(pill(svg,"Answer: five days, then a late fee",{fs:14,icon:"circle-check",...OK}),300,366));
note(6,300,420,["A made-up answer found the real one. The user only sees","the real passage and the answer built from it."],{fs:13});
hid(G.flat());
}
const STEPS=[
tl=>{show(tl,0,.45,.3)},
tl=>{show(tl,1,.4)},
tl=>{show(tl,2,.35,.4)},
tl=>{show(tl,3,.3,.4)},
tl=>{show(tl,4,.15,.4)},
tl=>{show(tl,5,.4)},
tl=>{show(tl,6,.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the search not find the passage?",h:"A question looks unlike its answer",b:`<p>A tenant asks <b>"How long can I pay late without being charged?"</b>. The answer is in a tenancy guide, but the search lands on another question, an FAQ about paying rent.</p><p>The question and the passage are far apart on the meaning map.</p>`,k:"Questions often match other questions better than their answers.",f:"The tenancy guide, the FAQ and the map positions are invented; the map is simplified to two axes."},
{t:"Question vs answer",tag:"STEP 1",q:"Why are they far apart?",h:"Different shape, different words",b:`<p>The question is short and asks. The passage is long and states facts in formal words. They share only one word: "late".</p><p>An embedding puts similar meanings close, but a question and its answer are a harder match than two passages.</p>`,k:"An answer is closer to another answer than to the question."},
{t:"Generate then embed",tag:"STEP 2",q:"Can we search with an answer instead?",h:"Ask the LLM for a made-up answer",b:`<p><b>HyDE</b> (hypothetical document embeddings) asks an LLM to write a short passage that answers the question, even though it does not know the guide.</p><p>We embed that draft and search with its vector instead of the question's vector.</p>`,k:"Search with a draft answer, not with the question.",f:"The draft here says three days; the real guide says five. It does not need to be right."},
{t:"Result",tag:"STEP 3",q:"Does it find the real passage?",h:"The draft lands next to the real passage",b:`<p>The draft reads like a tenancy guide, so it lands near real tenancy guide text. The grace period passage moves up from rank 7 to rank 1 in our example.</p><p>The search finds real documents. The draft is not used again.</p>`,k:"A draft that looks like a document finds documents.",f:"Ranks are examples, not measurements."},
{t:"When it helps",tag:"STEP 4",q:"Should we always use it?",h:"It helps short, vague questions most",b:`<p>It helps when questions are short, when users and documents use different words, and when you have no labelled examples to train on.</p><p>It helps less when the model does not know the topic, or when exact codes and names matter.</p>`,k:"Use it where question and document styles differ."},
{t:"Risks",tag:"STEP 5",q:"What if the draft is wrong?",h:"The draft is a guess, so never show it",b:`<p>The draft said three days and the guide says five. That is fine for searching, but it must never be shown or used as the answer.</p><p>It also adds one model call, and a bad draft can steer the search to the wrong place.</p>`,k:"Use the draft only to search; answer from real passages.",f:"The original HyDE paper notes the draft may contain false details."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did the tenant get the right answer?",h:"A made-up answer found the real one",b:`<p>The question became a draft, the draft found the real grace period passage, and the model answered from that passage: five days, then a late fee.</p><p>The draft was thrown away.</p>`,k:"Question, draft, search, real passage, answer."}];
const LEARN=["Why questions miss answers","Question vs answer wording","Generate then embed","What the search returns","When it helps","Risks of the draft"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The draft is only used to search, and the answer is written from the real passages",1,"Right. The draft may be wrong, so it is never shown."],["Show the draft to the user as the answer",0,"No. The draft is a guess and can contain false details."],["Embed the draft and store it in the index",0,"No. It is a throwaway query, not a document."]];

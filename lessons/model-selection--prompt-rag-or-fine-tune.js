let GS=[];
const kids=g=>Array.from(g.children);
const mkG=p=>mk("g",{},p||svg);
const DK={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"};
const BADP={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const GOODP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD};
const BLUEP={fill:"#dbe7ff",stroke:"#1d4ed8",tc:"#1e3a8a",ic:"#1d4ed8"};
const AMBP={fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"};
const P=(g,text,x,y,o)=>{const p=pill(g,text,o);S(p,{x,y});return p};
function lane(g,x,top,bot,name,icon,o){mk("line",{x1:x,y1:top+16,x2:x,y2:bot,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 5"},g);return P(g,name,x,top,{fs:14,icon,...o})}
function msg(g,x1,x2,y,label,o={}){const m=mkG(g);arrow(m,x1,y,x2,y,{stroke:o.stroke});txt(m,(x1+x2)/2,y-8,label,{fs:o.fs||13,fill:o.fill||TXT,a:"middle",wt:600});if(o.sub)txt(m,(x1+x2)/2,y+17,o.sub,{fs:12,fill:MUTE,a:"middle"});return m}
function note(g,x,y,lines,o={}){const m=mkG(g);lines.forEach((s,i)=>txt(m,x,y+i*(o.lh||20),s,{fs:o.fs||13.5,fill:o.fill||MUTE,a:o.a||"middle",wt:o.wt||500}));return m}
function card(g,x,y,w,h,o={}){const m=mkG(g);box(m,x,y,w,h,{fill:o.fill||PAPER,flat:o.flat});return m}
/* horizontal bars: items [label,value,color,text] ; value 0..1 */
function bars(g,x,y,w,items,o={}){const lw=o.lw||110,bw=w-lw-70,gap=o.gap||30;items.forEach((it,i)=>{const yy=y+i*gap;txt(g,x,yy+5,it[0],{fs:o.fs||13.5,wt:700,fill:it[2]||TXT});mk("rect",{x:x+lw,y:yy-8,width:bw,height:16,rx:5,fill:"#e8dfd2"},g);mk("rect",{x:x+lw,y:yy-8,width:Math.max(2,bw*it[1]),height:16,rx:5,fill:it[2]||BLUE},g);txt(g,x+w,yy+5,it[3],{fs:o.fs||13.5,wt:700,a:"end"})})}
/* Running example: an HR assistant that must answer from the company's leave policy, in a friendly house style. Policy text and replies are made up. */
const Q="How many leave days do I get?";
function buildWorld(){resetWorld();GS=[];
/* 0 problem */
let g=mkG();GS.push(g);
P(g,Q,300,40,{fs:15,icon:"message-square",fill:AMBER,stroke:"#b4561c"});arrow(g,300,62,300,100);
P(g,"base model",300,122,{fs:14,icon:"brain",...DK,w:170});arrow(g,300,144,300,184);
let c=card(g,30,190,540,120);txt(c,48,218,"Reply",{fs:14,wt:700,fill:BAD});txt(c,48,250,"\"Most companies give 20 to 25 days a year.\"",{fs:14});txt(c,48,280,"Generic. It has never seen our policy.",{fs:13,fill:MUTE});
note(g,300,360,["We have three tools: change the prompt, add retrieval,","or train the model further. Which one fixes this?"],{fs:14});
note(g,300,420,["(Policy numbers and replies in this lesson are made up.)"],{fs:12.5});
/* 1 prompt */
g=mkG();GS.push(g);
P(g,"1  Prompt",150,44,{fs:14,icon:"pencil",...BLUEP,w:170});
c=card(g,30,76,540,170);txt(c,48,104,"Change what we send",{fs:14,wt:700});["Add instructions: be friendly, short, one policy per answer.","Add two example answers in our style.","Paste the short leave policy into the prompt."].forEach((s,i)=>txt(c,48,140+i*28,"+ "+s,{fs:13.5}));
c=card(g,30,266,260,110);txt(c,48,294,"Good for",{fs:14,wt:700,fill:GOOD});txt(c,48,320,"style, rules, format,",{fs:13.5});txt(c,48,342,"small amounts of facts",{fs:13.5});
c=card(g,310,266,260,110);txt(c,328,294,"Limits",{fs:14,wt:700,fill:BAD});txt(c,328,320,"prompt size is limited",{fs:13.5});txt(c,328,342,"and costs every call",{fs:13.5});
note(g,300,420,["Try this first: it is the cheapest and fastest to change."],{fs:14});
/* 2 RAG */
g=mkG();GS.push(g);
P(g,"2  RAG",150,44,{fs:14,icon:"search",...BLUEP,w:170});
P(g,"question",110,110,{fs:13,icon:"message-square",fill:AMBER,stroke:"#b4561c"});arrow(g,110,132,110,168);
c=card(g,30,172,160,90);P(g,"documents",110,198,{fs:12.5,icon:"database",...GOODP});txt(c,48,244,"leave policy v7",{fs:12.5,fill:MUTE});
arrow(g,192,214,238,214);
c=card(g,240,150,330,130);txt(c,258,178,"Prompt now contains",{fs:14,wt:700});txt(c,258,206,"+ the question",{fs:13.5});txt(c,258,230,"+ the matching policy page:",{fs:13.5});txt(c,258,254,"  \"25 days, plus 3 for 5 years\"",{fs:13,fill:GOOD,wt:700});
note(g,300,330,["RAG (retrieval-augmented generation) looks up the right","documents at question time and puts them in the prompt.","Edit a document and the next answer changes."],{fs:13.5});
note(g,300,420,["Good for knowledge that is large or changes often.","Covered in RAG end to end."],{fs:13.5});
/* 3 fine tune */
g=mkG();GS.push(g);
P(g,"3  Fine-tune",150,44,{fs:14,icon:"sliders-horizontal",...BLUEP,w:190});
c=card(g,30,76,540,150);txt(c,48,104,"Train the model further on example pairs",{fs:14,wt:700});txt(c,48,138,"question: \"Can I carry over days?\"",{fs:13.5});txt(c,48,162,"answer in house style: \"Yes! Up to 5 days, hooray.\"",{fs:13.5,fill:GOOD,wt:700});txt(c,48,196,"(thousands of pairs like this)",{fs:12.5,fill:MUTE});
c=card(g,30,246,260,110);txt(c,48,274,"Good for",{fs:14,wt:700,fill:GOOD});txt(c,48,300,"behaviour, tone, format,",{fs:13.5});txt(c,48,322,"cost (small model)",{fs:13.5});
c=card(g,310,246,260,110);txt(c,328,274,"Limits",{fs:14,wt:700,fill:BAD});txt(c,328,300,"needs data and effort,",{fs:13.5});txt(c,328,322,"facts go stale",{fs:13.5});
note(g,300,400,["Fine-tuning changes how the model behaves, not a live","library of facts. Covered in When to fine-tune."],{fs:13.5});
/* 4 decision */
g=mkG();GS.push(g);
P(g,"Fails with a good prompt?",300,42,{fs:13.5,icon:"help-circle",...AMBP,w:260});
arrow(g,300,64,300,92);txt(g,310,84,"no: ship it",{fs:12,fill:GOOD});
P(g,"What is missing?",300,114,{fs:13.5,icon:"search",...BLUEP,w:200});
arrow(g,230,136,110,190);arrow(g,370,136,490,190);
c=card(g,30,196,220,150);txt(c,48,224,"Knowledge",{fs:14,wt:700,fill:GOOD});txt(c,48,252,"facts it lacks or that",{fs:13});txt(c,48,272,"change often",{fs:13});P(g,"RAG",110,320,{fs:14,...GOODP,w:60});
c=card(g,350,196,220,150);txt(c,368,224,"Behaviour",{fs:14,wt:700,fill:"#7c3aed"});txt(c,368,252,"tone, format, or cost",{fs:13});txt(c,368,272,"at high volume",{fs:13});P(g,"Fine-tune",450,320,{fs:14,...BLUEP,w:110});
note(g,300,400,["Prompt first. RAG for missing knowledge.","Fine-tune for behaviour, format or cost."],{fs:14});
/* 5 combine and cost */
g=mkG();GS.push(g);
c=card(g,30,40,540,250);txt(c,48,68,"Relative effort and running cost (qualitative)",{fs:14,wt:700});
[["Job",48,"start"],["setup effort",330,"end"],["each call",552,"end"]].forEach(([s,x,a])=>txt(g,x,100,s,{fs:12.5,fill:MUTE,wt:600,a}));
[["Prompt","low","tokens you add"],["RAG","medium","adds retrieved text"],["Fine-tune","high","can shorten prompts"]].forEach(([n,e,ca],i)=>{const y=140+i*48;txt(g,48,y,n,{fs:15,wt:700});txt(g,330,y,e,{fs:14,a:"end"});txt(g,552,y,ca,{fs:13,a:"end",fill:MUTE})});
txt(g,48,278,"Real costs depend on your data and provider.",{fs:12.5,fill:MUTE});
note(g,300,340,["They combine. A prompt for tone, RAG for facts, and a","fine-tuned small model when volume makes cost matter.","Add them one at a time, only when the last one is not enough."],{fs:13.5});
/* 6 solved */
g=mkG();GS.push(g);
P(g,Q,300,40,{fs:15,icon:"message-square",fill:AMBER,stroke:"#b4561c"});
c=card(g,30,80,540,180);txt(c,48,108,"Our HR assistant",{fs:14,wt:700});
txt(c,48,140,"Prompt: friendly, short, two example answers",{fs:13.5});txt(c,48,166,"RAG: finds leave policy v7 at question time",{fs:13.5});txt(c,48,192,"Fine-tune: not needed yet",{fs:13.5,fill:MUTE});
txt(c,48,236,"\"You get 25 days a year, plus 3 after 5 years.\"",{fs:14,wt:700,fill:GOOD});
note(g,300,320,["The reply now uses our policy, in our style.","We added only what the problem needed."],{fs:14});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we make the model know our policy?",h:"A generic answer to our question",b:`<p>Our HR assistant is asked "How many leave days do I get?" The base model answers with a generic guess. It has never seen our policy.</p><p>We have three tools: change the prompt, add retrieval, or train the model further.</p>`,k:"Pick the lightest tool that fixes the problem.",f:"Policy numbers and replies are made up."},
{t:"Prompt",tag:"STEP 1",q:"What is the cheapest thing to try?",h:"Prompt first",b:`<p>Add instructions, a couple of example answers and the short policy text to the prompt.</p><p>It fixes style and rules fast, but the prompt has a size limit and every call pays for the words you add.</p>`,k:"Start with the prompt: cheapest and quickest to change."},
{t:"RAG",tag:"STEP 2",q:"What if the knowledge is too big or changes?",h:"RAG for knowledge",b:`<p><b>RAG</b> looks up the matching policy page when a question arrives and puts it in the prompt.</p><p>Edit the document and the next answer changes, with no retraining.</p>`,k:"RAG brings missing or changing facts to the model.",f:"RAG is covered in detail in RAG end to end."},
{t:"Fine-tune",tag:"STEP 3",q:"What if the problem is behaviour, not facts?",h:"Fine-tuning for behaviour",b:`<p><b>Fine-tuning</b> trains the model further on example question-and-answer pairs, so it learns a tone or a format by heart.</p><p>It needs data and effort, and facts learned this way go stale.</p>`,k:"Fine-tune for how it answers, not for what is true today.",f:"Covered in When to fine-tune."},
{t:"Decision",tag:"STEP 4",q:"How do we decide?",h:"A short decision path",b:`<p>Try a good prompt. If it still fails, ask what is missing.</p><p>Missing knowledge points to RAG. Missing behaviour, format or a lower cost at high volume points to fine-tuning.</p>`,k:"Diagnose what is missing, then pick the tool.",f:"A rule of thumb, not a law; research compares the two on knowledge tasks (see Papers)."},
{t:"Combine",tag:"STEP 5",q:"Can we use more than one?",h:"They combine, and they cost differently",b:`<p>Prompt, RAG and fine-tune stack. Effort rises from prompt to RAG to fine-tune.</p><p>Add one at a time and only when the last one is not enough.</p>`,k:"Layer the tools; stop when the answers are good.",f:"Effort levels are qualitative; real costs depend on data and provider."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did our HR assistant need?",h:"A prompt and RAG, no fine-tune",b:`<p>The prompt sets a friendly, short style. RAG finds leave policy v7. The reply now says 25 days plus 3 after 5 years.</p><p>We added only what the problem needed.</p>`,k:"Prompt first, RAG for knowledge, fine-tune for behaviour."}];
const LEARN=["Why a generic answer fails","What a prompt can fix","What RAG adds","What fine-tuning changes","How to decide","How they combine"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Fine-tune to keep up with a policy that changes weekly",0,"No. Facts learned in training go stale; retrieval suits changing knowledge."],["Use RAG when the model lacks knowledge that changes",1,"Right. RAG looks up current text at question time."],["Always start by fine-tuning",0,"No. Start with the prompt: it is cheapest and fastest to change."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*.45));});

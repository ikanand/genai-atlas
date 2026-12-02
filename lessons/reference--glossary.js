/* Running example: one jargon-heavy sentence from a colleague. Definitions are short on purpose; each links to a lesson by name. */
const THEMES=[
{n:"Talking to a model",c:"#dbe7ff",cards:[["Token","A small piece of text, often part of a word, that the model reads and writes.","Token"],["Context window","The most tokens a model can handle in one call, question and answer together.","Context window"],["Temperature","A setting: low gives steadier answers, high gives more varied ones.","Temperature"],["System prompt","Standing instructions that tell the model how to behave in every reply.","System prompt"]]},
{n:"Finding facts",c:"#e6f1dc",cards:[["Embedding","A list of numbers that stands for the meaning of a piece of text.","Embedding"],["Semantic search","Finding text by its meaning, not by matching the exact words.","Semantic search"],["RAG","Search first, then give the best passages to the model so it answers from them.","RAG end to end"],["Reranking","A second pass that re-orders search results so the best come first.","Reranking"]]},
{n:"Agents and tools",c:"#fdf3c9",cards:[["Agent","A model that chooses its own next steps and uses tools until the job is done.","What an agent is"],["Tool calling","The model asks your code to run a function and gets the result back.","How tool calling works"],["MCP","A shared standard for connecting models to tools and data.","What MCP is and why"],["Human in the loop","A person approves risky steps before they run.","Human-in-the-loop"]]},
{n:"Quality and safety",c:"#fde9d6",cards:[["Hallucination","A fluent answer that is false or not backed by sources.","Hallucination"],["Guardrails","Checks that block or fix unsafe inputs and outputs.","Guardrails"],["Evaluation","Testing answers against a fixed set of questions so changes can be measured.","Why evaluate"],["Red teaming","Attacking your own system on purpose to find weak spots first.","Red teaming"]]}];
const ABBR=[["LLM","large language model","What an LLM is"],["RAG","retrieval-augmented generation","RAG end to end"],["MCP","Model Context Protocol","What MCP is and why"],["RLHF","reinforcement learning from human feedback","RLHF"],["PII","personally identifiable information","PII redaction"],["API","application programming interface","OpenAI-compatible APIs"]];
const wrap=(s,n)=>{const w=s.split(" ");const L=[];let c="";w.forEach(x=>{if((c+" "+x).trim().length>n){L.push(c);c=x}else c=(c+" "+x).trim()});L.push(c);return L};
const CX=[25,310],CY=[84,300],CW=265,CH=200;
function termCard(parent,x,y,w,h,term,def,link,head){const g=mk("g",{},parent);box(g,x,y,w,h);mk("rect",{x,y,width:w,height:40,rx:12,fill:head,stroke:EDGE,"stroke-width":1.8},g);mk("rect",{x:x+1,y:y+26,width:w-2,height:14,fill:head},g);mk("line",{x1:x,y1:y+40,x2:x+w,y2:y+40,stroke:EDGE,"stroke-width":1.8},g);
txt(g,x+14,y+27,term,{fs:16,wt:700});wrap(def,31).forEach((l,i)=>txt(g,x+14,y+68+i*20,l,{fs:13,fill:TXT}));
const p=pill(g,link,{fs:12.5,icon:"book-open",fill:"#dbe7ff",w:link.length*7.5});S(p,{x:x+14+p.pw/2,y:y+h-24});return g}
function buildWorld(){resetWorld();
/* step 0 */
W.msg=panel(svg,40,70,520,150,"A message from a colleague","message-square",{head:"#fde9d6"});
["“The agent hallucinated because RAG","missed the right passage and the","context window was full.”"].forEach((l,i)=>txt(W.msg,60,126+i*28,l,{fs:15.5,wt:600}));
const J=["agent","hallucinated","RAG","context window"];W.jp=J.map((j,i)=>{const g=pill(svg,j,{fs:14,fill:"#fde9d6",stroke:BAD,tc:BAD});S(g,{x:[95,230,330,470][i],y:290});return g});
W.jn=txt(svg,300,350,"Four words you may have forgotten.",{fs:15,a:"middle",wt:600});
W.jn2=txt(svg,300,384,"A glossary gives each word a one-line meaning",{fs:14,fill:MUTE,a:"middle"});W.jn3=txt(svg,300,406,"and tells you which lesson teaches it.",{fs:14,fill:MUTE,a:"middle"});
/* step 1: anatomy */
W.an=termCard(svg,100,110,400,230,"Token","A small piece of text, often part of a word, that the model reads and writes.","Token","#dbe7ff");
W.an1=pill(svg,"1  the term",{fs:13,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});S(W.an1,{x:300,y:392});
W.an2=pill(svg,"2  one plain line",{fs:13,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});S(W.an2,{x:300,y:432});
W.an3=pill(svg,"3  the lesson that teaches it",{fs:13,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});S(W.an3,{x:300,y:472});
W.anx=txt(svg,300,520,"The line is a reminder. The lesson shows how it works.",{fs:13.5,fill:MUTE,a:"middle"});
/* steps 2-5: themes */
W.th=THEMES.map((t,k)=>{const g=mk("g",{},svg);const hd=txt(g,25,62,`Theme ${k+1} of 4: ${t.n}`,{fs:15,wt:700});const cards=t.cards.map((c,i)=>{const cg=termCard(g,CX[i%2],CY[Math.floor(i/2)]-6+0,CW,CH,c[0],c[1],c[2],t.c);return cg});
return{g,hd,cards}});
/* tracker (themes 1-4) */
W.tt=THEMES.map((t,i)=>{const g=pill(svg,["Talking","Finding","Agents","Safety"][i],{fs:13,fill:PAPER});S(g,{x:[110,230,355,480][i],y:566});return g});
/* step 6: abbreviations */
W.ab=ABBR.map((a,i)=>{const g=mk("g",{},svg);const x=25+(i%2)*285,y=100+Math.floor(i/2)*136;box(g,x,y,275,116);txt(g,x+14,y+34,a[0],{fs:22,wt:700,fill:GOOD});txt(g,x+14,y+58,a[1].length>30?a[1].slice(0,a[1].lastIndexOf(" ",30)):a[1],{fs:12,fill:MUTE});if(a[1].length>30)txt(g,x+14,y+74,a[1].slice(a[1].lastIndexOf(" ",30)+1),{fs:12,fill:MUTE});
const p=pill(g,a[2],{fs:12,icon:"book-open",fill:"#dbe7ff",w:a[2].length*7.2});S(p,{x:x+14+p.pw/2,y:y+98});return g});
W.abh=txt(svg,300,66,"Abbreviations: the short name, the long name, the lesson",{fs:14,wt:700,a:"middle"});
/* step 7: solved */
W.sl=panel(svg,40,70,520,110,"In plain words","message-square-text",{head:GREENBG});
["The assistant made things up because the search","step missed the right passage and there was no","room left in the model's input."].forEach((l,i)=>txt(W.sl,56,122+i*22,l,{fs:13.5,wt:600}));
const SL=[["agent","What an agent is"],["hallucinated","Hallucination"],["RAG","RAG end to end"],["context window","Context window"]];
W.sr=SL.map((r,i)=>{const g=mk("g",{},svg);const y=232+i*66;const a=pill(g,r[0],{fs:14,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,w:150});S(a,{x:40+a.pw/2,y});arrow(g,40+a.pw+8,y,300,y);const b=pill(g,r[1],{fs:13,icon:"book-open",fill:"#dbe7ff",w:r[1].length*7.8});S(b,{x:310+b.pw/2,y});return g});
W.sn=txt(svg,300,534,"Each unknown word now points to a lesson.",{fs:14,fill:MUTE,a:"middle"});
const all=[W.msg,...W.jp,W.jn,W.jn2,W.jn3,W.an,W.an1,W.an2,W.an3,W.anx,...W.th.map(t=>t.g),...W.tt,...W.ab,W.abh,W.sl,...W.sr,W.sn];hid(...all);
}
const lit=(tl,i,at)=>{tl.to(W.tt[i].firstChild,{attr:{fill:"#cfe5b4",stroke:GOOD},duration:.4},at)};
const showTheme=(tl,k)=>{const t=W.th[k];tl.to(t.g,{autoAlpha:1,duration:.1},.5);tl.set([t.hd,...t.cards],{autoAlpha:0},.5);inn(tl,t.hd,.6);t.cards.forEach((c,i)=>tl.fromTo(c,{autoAlpha:0,y:16,scale:.97,svgOrigin:`${CX[i%2]+CW/2} ${CY[Math.floor(i/2)]+CH/2}`},{autoAlpha:1,y:0,scale:1,duration:.55,ease:"power2.out"},1.2+i*1.0));lit(tl,k,5.6)};
const prior=(tl,k)=>{for(let j=0;j<k;j++)tl.set(W.tt[j].firstChild,{attr:{fill:"#cfe5b4",stroke:GOOD}},0)};
const STEPS=[
tl=>{inn(tl,W.msg,.3);W.jp.forEach((g,i)=>inn(tl,g,2.6+i*.4,{x:[95,230,330,470][i],y0:290}));inn(tl,W.jn,4.8);inn(tl,W.jn2,5.6);inn(tl,W.jn3,5.9)},
tl=>{out(tl,[W.msg,...W.jp,W.jn,W.jn2,W.jn3],0,.4);tl.to(W.an,{autoAlpha:1,duration:.5},.6);inn(tl,W.an1,1.8,{x:300,y0:392});inn(tl,W.an2,2.8,{x:300,y0:432});inn(tl,W.an3,3.8,{x:300,y0:472});inn(tl,W.anx,5.0)},
tl=>{out(tl,[W.an,W.an1,W.an2,W.an3,W.anx],0,.4);tl.to(W.tt,{autoAlpha:1,duration:.4},.6);showTheme(tl,0)},
tl=>{out(tl,[W.th[0].g],0,.4);tl.set(W.tt,{autoAlpha:1},0);prior(tl,1);showTheme(tl,1)},
tl=>{out(tl,[W.th[1].g],0,.4);tl.set(W.tt,{autoAlpha:1},0);prior(tl,2);showTheme(tl,2)},
tl=>{out(tl,[W.th[2].g],0,.4);tl.set(W.tt,{autoAlpha:1},0);prior(tl,3);showTheme(tl,3)},
tl=>{out(tl,[W.th[3].g],0,.4);tl.set(W.tt,{autoAlpha:1},0);prior(tl,4);inn(tl,W.abh,.6);W.ab.forEach((g,i)=>inn(tl,g,1.0+i*.7))},
tl=>{out(tl,[...W.ab,W.abh,...W.tt],0,.4);inn(tl,W.sl,.6);W.sr.forEach((g,i)=>inn(tl,g,1.8+i*.8));inn(tl,W.sn,5.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why do AI messages feel like another language?",h:"A sentence full of unknown words",b:`<p>A colleague writes: <b>"The agent hallucinated because RAG missed the right passage and the context window was full."</b></p><p>Four words you may have met in lessons but forgotten, or not met yet. Where do you look them up?</p>`,k:"Unknown words make a whole message unreadable."},
{t:"One entry",tag:"STEP 1",q:"What does a glossary give me?",h:"Term, one line, and a lesson",b:`<p>Each entry has the <b>term</b>, one <b>plain line</b> saying what it means, and the <b>lesson</b> that teaches it by name.</p><p>The line is a reminder; the lesson shows how the idea works.</p>`,k:"A glossary entry points you to the lesson."},
{t:"Talking",tag:"STEP 2",q:"Which words describe calling a model?",h:"Talking to a model",b:`<p>A <b>token</b> is a small piece of text. The <b>context window</b> is how many tokens fit in one call. <b>Temperature</b> and the <b>system prompt</b> shape how it answers.</p>`,k:"Tokens, context window, temperature, system prompt."},
{t:"Finding",tag:"STEP 3",q:"Which words describe finding facts?",h:"Finding facts",b:`<p>An <b>embedding</b> is a list of numbers for meaning, which allows <b>semantic search</b>. <b>RAG</b> searches first, then the model answers from the results. <b>Reranking</b> puts the best results first.</p>`,k:"Embedding, semantic search, RAG, reranking."},
{t:"Agents",tag:"STEP 4",q:"Which words describe agents and tools?",h:"Agents and tools",b:`<p>An <b>agent</b> chooses its own steps. <b>Tool calling</b> lets it ask your code to run a function. <b>MCP</b> is a shared standard for tools and data. A <b>human in the loop</b> approves risky steps.</p>`,k:"Agent, tool calling, MCP, human in the loop."},
{t:"Safety",tag:"STEP 5",q:"Which words describe quality and safety?",h:"Quality and safety",b:`<p>A <b>hallucination</b> is a fluent answer that is false. <b>Guardrails</b> block unsafe input and output. <b>Evaluation</b> tests answers on fixed questions. <b>Red teaming</b> attacks your own system first.</p>`,k:"Hallucination, guardrails, evaluation, red teaming."},
{t:"Short names",tag:"STEP 6",q:"What do the abbreviations stand for?",h:"Common abbreviations",b:`<p>Many terms arrive as letters: <b>LLM</b>, <b>RAG</b>, <b>MCP</b>, <b>RLHF</b>, <b>PII</b> and <b>API</b>. Each is the short name of an idea with its own lesson.</p>`,k:"Abbreviations are short names for ideas you can look up."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did the colleague say?",h:"The message, in plain words",b:`<p>The assistant made things up (<b>hallucinated</b>) because the search step (<b>RAG</b>) missed the right passage and there was no room left in the model's input (the <b>context window</b>).</p><p>The <b>agent</b> is the assistant that chose those steps. Each word now points to a lesson.</p>`,k:"Look up a word, find its lesson, then use it.",f:"The plain-words version simplifies; the lessons give the real causes."}];
const LEARN=["Why jargon blocks reading","How a glossary entry works","Talking-to-a-model terms","Finding-facts terms","Agent and tool terms","Quality and safety terms","Common abbreviations"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["The lessons on RAG, Hallucination, Context window and What an agent is",1,"Right. Each unfamiliar word points to the lesson that teaches it."],["Only the abbreviation list",0,"Not quite. Abbreviations are short names; the lessons explain the ideas."],["Nothing, the sentence has no real meaning",0,"Not quite. It describes a real failure; the words just need decoding."]];

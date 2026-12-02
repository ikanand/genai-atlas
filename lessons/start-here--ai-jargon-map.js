/* Running example: "Let's build an agent for leave questions." (staff ask how many leave days they have) */
const PEOPLE=[["Ana","a chat window","where people type questions"],["Ben","a model choosing","its own steps and tools"],["Cai","a fixed pipeline","search, then answer, always"]];
function buildWorld(){resetWorld();
W.say=pill(svg,"“Let's build an agent for leave questions”",{fs:14.5,icon:"megaphone",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.say,{x:300,y:60});
W.pp=PEOPLE.map((p,i)=>{const x=30+i*185;const g=panel(svg,x,110,170,190,p[0]+" hears","user",{head:["#dbe7ff","#e6f1dc","#fde9d6"][i]});txt(g,x+14,172,p[1],{fs:14.5,wt:700});txt(g,x+14,200,p[2].split(" ").slice(0,2).join(" "),{fs:12.5,fill:MUTE});txt(g,x+14,220,p[2].split(" ").slice(2).join(" "),{fs:12.5,fill:MUTE});return g});
W.pbad=pill(svg,"three plans, one word",{fs:15,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.pbad,{x:300,y:350});
W.pn=txt(svg,300,400,"Each person will build something different.",{fs:14,fill:MUTE,a:"middle"});W.pn2=txt(svg,300,424,"This lesson sorts the words so they stop clashing.",{fs:14,fill:MUTE,a:"middle"});
/* step 1: nested rings */
W.ho=mk("g",{},svg);box(W.ho,30,100,540,410,{fill:"#eaf1fb",flat:true});txt(W.ho,50,132,"HARNESS: the code around the model",{fs:14,wt:700});txt(W.ho,50,154,"runs the loop, tools, limits and checks",{fs:12.5,fill:MUTE});txt(W.ho,50,174,"building all of it well is harness engineering",{fs:12.5,fill:MUTE});
W.hc=mk("g",{},svg);box(W.hc,60,192,480,278,{fill:"#e6f1dc",flat:true});txt(W.hc,80,222,"CONTEXT: everything the model sees",{fs:14,wt:700});txt(W.hc,80,244,"instructions, documents, chat history, tool results",{fs:12.5,fill:MUTE});txt(W.hc,80,264,"choosing all of it well is context engineering",{fs:12.5,fill:MUTE});
W.hp=mk("g",{},svg);box(W.hp,90,282,420,170,{fill:"#fdf3c9",flat:true});txt(W.hp,110,312,"PROMPT: the instruction text",{fs:14,wt:700});txt(W.hp,110,352,"“Answer from the leave policy.",{fs:14.5,wt:600});txt(W.hp,110,378,"Say so if you do not know.”",{fs:14.5,wt:600});txt(W.hp,110,422,"writing this well is prompt engineering",{fs:12.5,fill:MUTE});
W.hn=txt(svg,300,545,"Each ring contains the one inside it.",{fs:14,fill:MUTE,a:"middle"});
/* step 2: workflow vs agent */
W.wf=panel(svg,30,110,540,170,"Workflow: your code decides","git-branch",{head:"#dbe7ff"});
W.wfs=["search","answer","send"].map((s,i)=>{const g=pill(svg,s,{fs:14,fill:PAPER});S(g,{x:100+i*190,y:215});return g});
W.wfa=[0,1].map(i=>arrow(svg,150+i*190,215,235+i*190,215));
W.wfn=txt(svg,50,262,"Always these steps, in this order.",{fs:12.5,fill:MUTE});
W.ag=panel(svg,30,310,540,200,"Agent: the model decides","bot",{head:"#e6f1dc"});
W.agm=pill(svg,"model picks next action",{fs:14,icon:"brain",fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.agm,{x:300,y:380});
W.agt=["search policy","check calendar","ask a question","stop"].map((s,i)=>{const g=pill(svg,s,{fs:12.5,fill:PAPER});S(g,{x:[95,255,415,525][i]+((i==3)?0:0),y:455});return g});
W.aga=[95,255,415,525].map((x,i)=>arrow(svg,300+(x-300)*.25,398,x,436));
W.agn=txt(svg,50,497,"Repeats until it decides the job is done.",{fs:12.5,fill:MUTE});
W.sp=txt(svg,300,545,"Agentic: any system with some model-chosen steps.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 3: search / rag / memory */
const CL=[["Search","search","#dbe7ff","a ranked list of","documents",["Leave policy","Holiday FAQ","Payroll guide"],"You read them."],["RAG","book-open-check","#e6f1dc","search first, then","the model answers","“25 days a year.”","Source: policy"],["Memory","brain","#fdf3c9","facts kept from","earlier sessions",["Ana is in Berlin","short answers"],"Reused next time."]];
W.cl=CL.map((c,i)=>{const x=30+i*185;const g=panel(svg,x,110,170,330,c[0],c[1],{head:c[2]});txt(g,x+14,172,c[3],{fs:12,fill:MUTE});txt(g,x+14,190,c[4],{fs:12,fill:MUTE});
if(Array.isArray(c[5]))c[5].forEach((s,j)=>{box(g,x+12,214+j*50,146,40,{fill:PAPER,flat:true,rx:8});txt(g,x+22,239+j*50,s,{fs:12,wt:600})});else{box(g,x+12,214,146,96,{fill:GREENBG,flat:true,rx:8});txt(g,x+22,248,c[5],{fs:12,wt:700});txt(g,x+22,278,c[6],{fs:11.5,fill:MUTE});}
if(Array.isArray(c[5]))txt(g,x+14,c[0]=="Memory"?400:410,c[6],{fs:12,fill:MUTE,wt:600});return g});
W.cln=txt(svg,300,480,"They combine: memory and search can both feed",{fs:13.5,fill:MUTE,a:"middle"});W.cln2=txt(svg,300,502,"the context the model sees.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 4: model / system / product */
const LY=[["Product: HR Helper","layout-dashboard","#fde9d6","staff open it and use it",130,"adds a screen, login, support"],["System","blocks","#e6f1dc","model + search + tools + rules",260,"adds our documents and checks"],["Model","brain","#4b4339","text in, text out",390,"knows nothing about our leave policy"]];
W.ly=LY.map((l,i)=>{const g=mk("g",{},svg);const dark=i==2;box(g,30,l[4],330,100,{fill:l[2]});const ic=iconEl(l[1],20);ic.setAttribute("x",46);ic.setAttribute("y",l[4]+16);ic.setAttribute("color",dark?"#fffaf3":TXT);g.appendChild(ic);txt(g,76,l[4]+33,l[0],{fs:15,wt:700,fill:dark?"#fffaf3":TXT});txt(g,46,l[4]+68,l[3],{fs:12.5,fill:dark?"#e8dfd2":MUTE});
const a=arrow(g,375,l[4]+50,395,l[4]+50);const t=txt(g,402,l[4]+44,l[5].split(" ").slice(0,2).join(" "),{fs:12.5,wt:600});txt(g,402,l[4]+64,l[5].split(" ").slice(2,4).join(" "),{fs:12.5,wt:600});txt(g,402,l[4]+84,l[5].split(" ").slice(4).join(" "),{fs:12.5,wt:600});return g});
W.lyn=txt(svg,300,525,"A model that scores well can still sit in a weak system.",{fs:13,fill:MUTE,a:"middle"});
/* step 5: solved - bubbles get labels */
W.rs=PEOPLE.map((p,i)=>{const g=mk("g",{},svg);const x=30+i*185;const names=["product","agent","workflow"];const q=pill(g,names[i],{fs:15,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(q,{x:x+85,y:335});return g});
W.rq=pill(svg,"ask: who decides the steps?",{fs:15,icon:"help-circle",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.rq,{x:300,y:405});
W.rn=txt(svg,300,455,"Then ask what it includes: prompt, context,",{fs:14,fill:MUTE,a:"middle"});W.rn2=txt(svg,300,477,"search, memory, screen. Now the plans can match.",{fs:14,fill:MUTE,a:"middle"});
hid(W.say,...W.pp,W.pbad,W.pn,W.pn2,W.ho,W.hc,W.hp,W.hn,W.wf,...W.wfs,...W.wfa,W.wfn,W.ag,W.agm,...W.agt,...W.aga,W.agn,W.sp,...W.cl,W.cln,W.cln2,...W.ly,W.lyn,...W.rs,W.rq,W.rn,W.rn2);
}
const STEPS=[
tl=>{inn(tl,W.say,.3,{x:300,y0:60});W.pp.forEach((g,i)=>inn(tl,g,1.4+i*.8));inn(tl,W.pbad,4.2,{x:300,y0:350});inn(tl,W.pn,5.2);inn(tl,W.pn2,5.6)},
tl=>{out(tl,[W.say,...W.pp,W.pbad,W.pn,W.pn2],0,.4);inn(tl,W.hp,.8);inn(tl,W.hc,2.2);inn(tl,W.ho,3.6);inn(tl,W.hn,5.2)},
tl=>{out(tl,[W.ho,W.hc,W.hp,W.hn],0,.4);tl.to(W.wf,{autoAlpha:1,duration:.5},.6);W.wfs.forEach((g,i)=>inn(tl,g,1.0+i*.6,{x:100+i*190,y0:215}));W.wfa.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.4},1.3+i*.6));inn(tl,W.wfn,2.8);
tl.to(W.ag,{autoAlpha:1,duration:.5},3.4);inn(tl,W.agm,4.0,{x:300,y0:380});W.aga.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.3},4.6+i*.3));W.agt.forEach((g,i)=>inn(tl,g,4.8+i*.3,{x:[95,255,415,525][i],y0:455}));inn(tl,W.agn,6.2);inn(tl,W.sp,7.0)},
tl=>{out(tl,[W.wf,...W.wfs,...W.wfa,W.wfn,W.ag,W.agm,...W.agt,...W.aga,W.agn,W.sp],0,.4);W.cl.forEach((g,i)=>inn(tl,g,.8+i*1.4));inn(tl,W.cln,5.2);inn(tl,W.cln2,5.5)},
tl=>{out(tl,[...W.cl,W.cln,W.cln2],0,.4);W.ly.slice().reverse().forEach((g,i)=>inn(tl,g,.8+i*1.4));inn(tl,W.lyn,5.4)},
tl=>{out(tl,[...W.ly,W.lyn],0,.4);inn(tl,W.say,.6,{x:300,y0:60});tl.set(W.pp,{autoAlpha:1,y:0},.5);W.pp.forEach((g,i)=>inn(tl,g,.8+i*.3));W.rs.forEach((g,i)=>inn(tl,g,2.2+i*.7));inn(tl,W.rq,4.6,{x:300,y0:405});inn(tl,W.rn,5.8);inn(tl,W.rn2,6.1)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why do the same AI words cause confusion?",h:"One word, three different plans",b:`<p>A colleague says, <b>"Let's build an agent for leave questions."</b> Ana pictures a chat window. Ben pictures a model that picks its own steps. Cai pictures a fixed pipeline.</p><p>All three say "agent" and mean different things. Let's sort the words.</p>`,k:"A shared word is not a shared meaning."},
{t:"Three rings",tag:"STEP 1",q:"What is the difference between prompt, context and harness?",h:"Prompt, context and harness",b:`<p>The <b>prompt</b> is the instruction text. The <b>context</b> is everything the model sees in one call: instructions, documents, chat history and tool results.</p><p>The <b>harness</b> is the code around the model that runs loops, tools, limits and checks.</p>`,k:"Prompt inside context, context inside harness.",f:"People draw these lines differently. This is a common reading, not an official standard. Covered in Prompt vs context vs harness engineering."},
{t:"Agent",tag:"STEP 2",q:"So who decides the steps?",h:"Workflow or agent",b:`<p>In a <b>workflow</b> your code fixes the steps: always search, then answer, then send. In an <b>agent</b> the model chooses the next action and repeats until it decides it is done.</p><p>"Agentic" is the loose word for any system with some model-chosen steps.</p>`,k:"Who decides the steps? Code means workflow, model means agent.",f:"This follows a widely used split; some writers define the words more loosely. Covered in Workflow vs agent."},
{t:"RAG and memory",tag:"STEP 3",q:"How do search, RAG and memory differ?",h:"Search, RAG and memory",b:`<p><b>Search</b> returns a ranked list of documents. <b>RAG</b> (retrieval-augmented generation) searches first, then the model writes an answer from what it found.</p><p><b>Memory</b> keeps facts from earlier sessions so they can be reused.</p>`,k:"Search finds, RAG finds then answers, memory remembers.",f:"Example answer text is made up. Covered in RAG end to end and Memory types."},
{t:"Layers",tag:"STEP 4",q:"Is the model the same as the product?",h:"Model, system and product",b:`<p>The <b>model</b> turns text in into text out and knows nothing about our leave policy. The <b>system</b> wraps it with search, tools and rules. The <b>product</b> adds the screen, login and support people use.</p>`,k:"Model, system and product are three layers, not one thing.",f:"Real products can blur these layers; the split is to help you ask the right question."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did the colleague mean?",h:"Ask who decides the steps",b:`<p>Ana described a <b>product</b>, Ben an <b>agent</b>, Cai a <b>workflow</b>. Each word is fine; the plans only differ.</p><p>Next time, ask who decides the steps and what the system includes, and the plans can match.</p>`,k:"Ask who decides the steps, and what the system includes."}];
const LEARN=["Same word, different plans","Prompt, context, harness","Workflow vs agent","Search, RAG, memory","Model, system, product"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Who decides the steps: our code or the model?",1,"Right. That one question separates a workflow from an agent."],["Which company made the model?",0,"Not quite. That does not tell you how the steps are chosen."],["How many tokens does it use?",0,"Not quite. Cost matters, but it does not clear up what they mean by agent."]];

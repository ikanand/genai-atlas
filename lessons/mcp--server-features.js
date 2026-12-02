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
/* Running example: a notes server. The user says "What is due this week? Also add buy milk." Task counts are examples. */
let GS=[];
function buildWorld(){resetWorld();GS=[];
/* 0 problem */
let g=mkG();GS.push(g);
P(g,"Assistant",300,56,{fs:16,icon:"bot",...DK});
let pn=panel(g,60,100,480,230,"Notes server offers","plug");
[["create_task(title)",160],["today's task list",218],["weekly review template",276]].forEach(([s,y])=>{box(pn,84,y-22,432,44,{fill:"#efe6d6",flat:true});txt(pn,104,y+5,s,{fs:15,wt:600})});
note(g,300,380,["Three different kinds of thing sit in one pile.","The host cannot tell who should decide","when each one is used."],{fs:14});
P(g,"no kinds, no owners",300,480,{fs:15,icon:"x",...BADP});
/* 1 tools */
g=mkG();GS.push(g);
lane(g,120,50,452,"Host","bot",DK);lane(g,480,50,452,"Notes server","plug",BLUEP);
msg(g,120,480,130,"tools/list");
msg(g,480,120,195,"create_task, search_tasks");
msg(g,120,480,270,"tools/call create_task",{sub:"title: buy milk"});
msg(g,480,120,350,"result: task created");
P(g,"who decides: the model",300,428,{fs:15,icon:"brain",...AMBP});
note(g,300,480,["Tool: an action with a name and an input schema."],{fs:13.5});
/* 2 resources */
g=mkG();GS.push(g);
pn=panel(g,40,60,520,230,"Resources: data to read (example data)","database",{head:"#cfe5b4"});
[["tasks://today","3 open tasks",122],["tasks://week","11 open tasks",172]].forEach(([u,d,y])=>{box(pn,60,y-4,480,40,{fill:"#efe6d6",flat:true});txt(pn,78,y+22,u,{fs:15,wt:700});txt(pn,520,y+22,d,{fs:13.5,fill:MUTE,a:"end"})});
box(pn,60,222,480,44,{fill:"#fff7e0",flat:true});txt(pn,78,242,"tasks://{date}",{fs:15,wt:700});txt(pn,78,259,"resource template: fill in any date",{fs:12,fill:MUTE});
note(g,300,336,["resources/list shows what exists.","resources/read tasks://week returns its contents."],{fs:14});
P(g,"who decides: the app",300,430,{fs:15,icon:"layout-dashboard",...AMBP});
note(g,300,480,["The app picks what to put in front of the model."],{fs:13.5});
/* 3 prompts */
g=mkG();GS.push(g);
pn=panel(g,100,50,400,160,"Prompt menu in the app","message-square",{head:"#fde9d6"});
box(pn,120,108,360,38,{fill:"#fde68a",flat:true});txt(pn,138,133,"/weekly_review",{fs:15,wt:700});txt(pn,466,133,"week",{fs:13,fill:MUTE,a:"end"});
txt(pn,138,176,"/plan_day",{fs:15,wt:600,fill:MUTE});
arrow(g,300,214,300,262);txt(g,316,244,"prompts/get weekly_review",{fs:13,wt:600});
pn=panel(g,60,270,480,140,"Messages sent to the model (example)","file-text");
txt(pn,84,332,"Review my tasks for week 12.",{fs:14.5});txt(pn,84,358,"List what is overdue and what can wait.",{fs:14.5});txt(pn,84,390,"The server wrote this text once, for everyone.",{fs:12.5,fill:MUTE});
P(g,"who decides: the user",300,462,{fs:15,icon:"user",...AMBP});
note(g,300,510,["Prompt: a reusable template the server offers."],{fs:13.5});
/* 4 annotations */
g=mkG();GS.push(g);
pn=panel(g,30,50,540,200,"Tools and their hints (examples)","wrench");
[["search_tasks","readOnlyHint: true",110],["create_task","readOnlyHint: false, destructiveHint: false",160],["delete_task","destructiveHint: true",210]].forEach(([n,h,y])=>{txt(pn,50,y+14,n,{fs:14,wt:700});txt(pn,200,y+14,h,{fs:13,fill:MUTE})});
note(g,300,296,["Defaults when a hint is missing:","not read-only, destructive, not idempotent, open world."],{fs:13.5});
note(g,300,368,["idempotent: calling twice with the same input","changes nothing more. open world: reaches outside","the server, for example the web."],{fs:13.5});
P(g,"hints are advice, not proof",300,468,{fs:15,icon:"triangle-alert",...AMBP});
note(g,300,512,["Do not rely on hints from a server you do not trust."],{fs:13.5});
/* 5 solved */
g=mkG();GS.push(g);
[["user","Prompt /weekly_review","picked from the menu",70],["app","Resource tasks://week","attached as context",180],["model","Tool create_task","called with title: buy milk",290]].forEach(([who,a,b,y])=>{const c=card(g,40,y,520,90);const pl=pill(c,who,{fs:14,...AMBP,w:50});S(pl,{x:112,y:y+45});txt(c,200,y+40,a,{fs:16,wt:700});txt(c,200,y+64,b,{fs:13.5,fill:MUTE})});
P(g,"one server, three kinds, three owners",300,430,{fs:15,icon:"circle-check",...GOODP});
note(g,300,486,["The question was answered with all three:","a template, some data, and an action."],{fs:13.5});
hid(GS.flatMap(kids));
}
const NSTEP=6;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What does a server actually offer?",h:"One pile of things, no owner",b:`<p>Our notes server can create a task, show today's task list and offer a weekly review text. The user says: <b>"What is due this week? Also add buy milk."</b></p><p>If the host sees one flat list, it cannot tell who should decide when each item is used.</p>`,k:"A server offers different kinds of things, and each kind has a different decider."},
{t:"Tools",tag:"STEP 1",q:"How does the assistant do something?",h:"Tools are actions the model calls",b:`<p>A <b>tool</b> is an action with a name and an input schema (a description of the allowed inputs). The host asks <b>tools/list</b>, then the model chooses one and the host sends <b>tools/call</b>.</p><p>Here the model calls create_task with the title "buy milk".</p>`,k:"Tools are model-controlled: the model decides when to call them.",f:"Messages are trimmed to the main fields. Real replies carry more detail."},
{t:"Resources",tag:"STEP 2",q:"How does it get data without an action?",h:"Resources are data to read",b:`<p>A <b>resource</b> is a piece of data with a URI, an address such as tasks://week. <b>resources/list</b> shows what exists and <b>resources/read</b> returns the contents.</p><p>A <b>resource template</b> is an address with a blank, like tasks://{date}.</p>`,k:"Resources are application-controlled: the app chooses what to attach.",f:"The task counts are example data. Real apps may also let the user pick resources."},
{t:"Prompts",tag:"STEP 3",q:"What about instructions the server wrote?",h:"Prompts are templates the user picks",b:`<p>A <b>prompt</b> is a reusable message template. The app lists them with <b>prompts/list</b> and often shows them as a slash menu.</p><p>When the user picks one, <b>prompts/get</b> returns the finished messages, with arguments such as the week filled in.</p>`,k:"Prompts are user-controlled: the user chooses them on purpose.",f:"The message text is an example."},
{t:"Hints",tag:"STEP 4",q:"How can a host tell safe tools from risky ones?",h:"Tool annotations are hints",b:`<p>A tool can carry <b>annotations</b>, small hints such as <b>readOnlyHint</b> and <b>destructiveHint</b>. A host can ask for confirmation on delete_task but not on search_tasks.</p><p>They are only the server's claims, so do not trust them from an unknown server.</p>`,k:"Annotations help the user interface. They are not a security control.",f:"Defaults are those documented for tool annotations (readOnlyHint false, destructiveHint true). Check the revision you target."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how was our request handled?",h:"Three kinds, three deciders",b:`<p>The user picked the weekly_review prompt. The app attached the tasks://week resource. The model then called the create_task tool for "buy milk".</p><p>Each kind had a clear owner, so the host knew who decides.</p>`,k:"Tools: model. Resources: app. Prompts: user."}];
const LEARN=["Why a server needs kinds of features","What a tool is","What a resource is","What a prompt is","What tool annotations mean"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The model chooses tools, the app chooses resources, the user chooses prompts",1,"Right. Each kind has its own decider."],["Tools are data, resources are actions",0,"No. Tools are actions; resources are data to read."],["Annotations make a tool safe to run",0,"No. They are hints from the server and can be wrong or false."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*(i==0?.5:.65)))});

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
/* Running example: a repo-helper server inside a coding assistant. File and branch names are examples. */
let GS=[];
function needCards(g,done){[["Summarize a long file","needs a model; the server has none","sampling",110],["Stay inside allowed folders","needs the list; the server cannot see it","roots",210],["Know which branch to review","needs the user; the server cannot ask","elicitation",310]].forEach(([a,b,c,y])=>{const k=card(g,40,y,520,80);txt(k,60,y+34,a,{fs:16,wt:700});txt(k,60,y+58,b,{fs:13,fill:MUTE});const p=pill(k,done?c:"cannot",done?{fs:13,icon:"check",...GOODP}:{fs:13,icon:"x",...BADP});S(p,{x:480,y:y+40})})}
function buildWorld(){resetWorld();GS=[];
/* 0 */
let g=mkG();GS.push(g);
P(g,"repo-helper server",300,56,{fs:16,icon:"plug",...BLUEP});
needCards(g,false);
note(g,300,440,["The server runs on its own, so three things","are out of its reach."],{fs:14});
P(g,"only the client can help",300,510,{fs:15,icon:"plug",...AMBP});
/* 1 sampling */
g=mkG();GS.push(g);
lane(g,120,50,330,"Server","plug",BLUEP);lane(g,480,50,330,"Host + model","bot",DK);
msg(g,120,480,125,"sampling/createMessage",{sub:"summarize this file"});
P(g,"user can review the request",300,200,{fs:14,icon:"user",...AMBP});
msg(g,480,120,285,"reply from the model",{sub:"a short summary"});
P(g,"server never sees the model key",300,395,{fs:15,icon:"lock",...GOODP});
note(g,300,448,["Sampling: the server asks the host to","run one request on the host's own model."],{fs:14});
/* 2 roots */
g=mkG();GS.push(g);
let pn=panel(g,50,50,500,170,"Roots the user allowed (examples)","folder",{head:"#cfe5b4"});
[["file:///home/me/project",110],["file:///home/me/notes",160]].forEach(([u,y])=>{box(pn,70,y-4,460,38,{fill:"#efe6d6",flat:true});txt(pn,88,y+20,u,{fs:15,wt:700})});
P(g,"file:///home/me/.ssh",300,290,{fs:15,icon:"x",...BADP});
txt(g,300,327,"outside the roots: the server should stay away",{fs:13,fill:MUTE,a:"middle"});
note(g,300,420,["The server asks roots/list and gets these.","Roots tell it where it may work.","They are guidance: the server is asked to respect","them, and the host may not enforce them."],{fs:13.5});
/* 3 elicitation */
g=mkG();GS.push(g);
pn=panel(g,70,50,460,230,"The server asks the user","user",{head:"#fde9d6"});
txt(pn,94,112,"Which branch should I review?",{fs:16,wt:700});box(pn,94,130,412,40,{fill:"#fffdf7",flat:true});txt(pn,110,156,"main",{fs:15});
[["Accept",150],["Decline",300],["Cancel",450]].forEach(([s,x])=>{const p=pill(pn,s,{fs:14,w:60,...(s=="Accept"?GOODP:{})});S(p,{x,y:240})});
note(g,300,328,["elicitation/create sends a small form.","The user answers, declines or cancels."],{fs:14});
note(g,300,396,["Form mode is not for passwords or keys.","A URL mode sends the user to a web page","for that kind of input."],{fs:13.5});
P(g,"the user stays in control",300,490,{fs:15,icon:"user",...GOODP});
/* 4 capabilities */
g=mkG();GS.push(g);
pn=panel(g,90,50,420,230,"Client capabilities at start","sliders-horizontal");
[["{",0],["roots: { listChanged: true },",1],["sampling: {},",1],["elicitation: {}",1],["}",0]].forEach(([s,d],i)=>txt(pn,120+d*24,112+i*30,s,{fs:16,wt:600}));
note(g,300,336,["During the handshake (covered in Lifecycle and","capability negotiation) the client lists what it supports."],{fs:13.5});
P(g,"server uses only what is declared",300,420,{fs:15,icon:"circle-check",...GOODP});
note(g,300,470,["A client that did not declare sampling","will not be asked to run one."],{fs:13.5});
/* 5 revision */
g=mkG();GS.push(g);
pn=panel(g,40,50,520,210,"Feature status by revision","scale");
txt(pn,60,108,"feature",{fs:12,fill:MUTE,wt:600});txt(pn,250,108,"2025-11-25",{fs:12,fill:MUTE,wt:600});txt(pn,410,108,"2026-07-28",{fs:12,fill:MUTE,wt:600});
[["roots","supported","deprecated",150],["sampling","supported","deprecated",200],["elicitation","supported","kept",250]].forEach(([a,b,c,y])=>{txt(pn,60,y-2,a,{fs:15,wt:700});txt(pn,250,y-2,b,{fs:14});txt(pn,410,y-2,c,{fs:14,wt:700,fill:c=="kept"?GOOD:BAD})});
note(g,300,330,["Deprecated means still defined, but planned","for removal. Pass folders and inputs as tool","arguments and use elicitation instead."],{fs:13.5});
P(g,"check which revision your host speaks",300,440,{fs:14,icon:"triangle-alert",...AMBP});
note(g,300,490,["Revisions differ, so read the changelog","before you depend on a client feature."],{fs:13.5});
/* 6 solved */
g=mkG();GS.push(g);
P(g,"repo-helper server",300,56,{fs:16,icon:"plug",...BLUEP});
needCards(g,true);
note(g,300,440,["Each gap was filled by a client feature,","with the user able to review or refuse."],{fs:14});
P(g,"server asks, client decides",300,510,{fs:15,icon:"circle-check",...GOODP});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What can a server not do alone?",h:"A server cannot reach the model, the folders or the user",b:`<p>Our <b>repo-helper</b> server runs inside a coding assistant. It must summarize a long file, stay inside the folders the user allowed, and learn which branch to review.</p><p>It has no model, no list of folders and no way to talk to the user.</p>`,k:"Some things only the client side can provide."},
{t:"Sampling",tag:"STEP 1",q:"How does it get a summary?",h:"Sampling: ask the host's model",b:`<p><b>Sampling</b> lets a server send <b>sampling/createMessage</b>, asking the client to run one request on its model. The user can review the request and the answer.</p><p>The server gets text back and never holds the model key.</p>`,k:"Sampling borrows the host's model, under the user's eye.",f:"Real requests also carry model preferences and token limits."},
{t:"Roots",tag:"STEP 2",q:"How does it know where it may work?",h:"Roots: the allowed folders",b:`<p>A <b>root</b> is a folder or other location the client says the server may work in. The server asks <b>roots/list</b> and gets addresses such as file:///home/me/project.</p><p>Roots are guidance. A server should stay inside them, but they are not a lock.</p>`,k:"Roots say where to work. They do not enforce it.",f:"Folder names are examples."},
{t:"Elicitation",tag:"STEP 3",q:"How does it ask the user something?",h:"Elicitation: ask the user",b:`<p><b>Elicitation</b> lets a server ask the user for missing input with <b>elicitation/create</b>. The client shows a small form, and the user can accept, decline or cancel.</p><p>Secrets such as passwords do not belong in that form.</p>`,k:"The server asks through the client, and the user can say no.",f:"The no-secrets rule is how I read the spec; check the exact wording for your revision."},
{t:"Declared",tag:"STEP 4",q:"How does a server know what the client supports?",h:"Clients declare capabilities",b:`<p>In the handshake the client lists its features as <b>capabilities</b>. The server may only use features it declared.</p><p>This keeps old clients working when new features appear.</p>`,k:"No declared capability, no request.",f:"Shown fields are simplified; roots can also announce changes with listChanged."},
{t:"Revisions",tag:"STEP 5",q:"Is this still current?",h:"Newer revisions change the list",b:`<p>In revision <b>2026-07-28</b>, roots and sampling are marked <b>deprecated</b>, meaning planned for removal. Elicitation stays.</p><p>Older hosts still speak the older revision, so check which one you target.</p>`,k:"Elicitation is the safest feature to rely on for new work.",f:"Based on the MCP client-concepts docs for 2026-07-28 as seen in search results. I could not open the spec pages directly."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did repo-helper get unstuck?",h:"Each gap has a client feature",b:`<p>Sampling summarized the file with the host's model. Roots told the server which folders it may use. Elicitation asked the user for the branch.</p><p>Throughout, the client stayed in charge.</p>`,k:"Server features offer capabilities. Client features let the server ask back."}];
const LEARN=["What a server cannot do alone","What sampling is","What roots are","What elicitation is","How capabilities gate features","Which features are deprecated"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Sampling asks the host's model, so the server needs no model key",1,"Right. The host runs the request and returns text."],["Roots stop a server from reading other folders",0,"No. Roots are guidance; a server should respect them but the host may not enforce them."],["Elicitation is the place to ask for a password",0,"No. Use a URL flow for secrets, not a form."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*(i==0?.5:.65)))});

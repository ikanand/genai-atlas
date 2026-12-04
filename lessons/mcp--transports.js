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
/* Running example: a notes MCP server used in two places: on one person's laptop, and as a shared service for a team. Addresses, counts and messages are examples. */
const MSG='{"jsonrpc":"2.0","id":1,"method":"tools/list"}';
function buildWorld(){resetWorld();GS=[];
/* 0 problem */
let g=mkG();GS.push(g);
P(g,"notes MCP server",300,42,{fs:14,icon:"plug",...GOODP,w:200});
arrow(g,230,66,130,120);arrow(g,370,66,470,120);
let c=card(g,30,126,250,150);txt(c,48,154,"Case A: on my laptop",{fs:14,wt:700});txt(c,48,184,"one user, one machine,",{fs:13.5});txt(c,48,206,"no network needed",{fs:13.5});P(g,"laptop",150,250,{fs:13,icon:"laptop",...BLUEP,w:110});
c=card(g,320,126,250,150);txt(c,338,154,"Case B: shared service",{fs:14,wt:700});txt(c,338,184,"many users, on a company",{fs:13.5});txt(c,338,206,"server, over the network",{fs:13.5});P(g,"server",450,250,{fs:13,icon:"server",...BLUEP,w:110});
note(g,300,330,["The messages are the same JSON-RPC ones. The question is","how to carry them. A transport is the way messages travel","between client and server."],{fs:13.5});
note(g,300,420,["MCP defines two standard transports."],{fs:14});
/* 1 stdio */
g=mkG();GS.push(g);
c=card(g,30,40,540,210);txt(c,48,68,"stdio (standard input and output)",{fs:14,wt:700});
P(g,"client",120,130,{fs:14,icon:"bot",...DK,w:110});P(g,"server process",480,130,{fs:14,icon:"plug",...GOODP,w:180});
arrow(g,190,118,400,118);txt(g,295,108,"stdin",{fs:12.5,a:"middle",fill:MUTE,wt:600});arrow(g,400,142,190,142);txt(g,295,164,"stdout",{fs:12.5,a:"middle",fill:MUTE,wt:600});
txt(c,48,196,"The client starts the server as a child process.",{fs:13.5});txt(c,48,222,"One JSON message per line.",{fs:13.5});
note(g,300,290,["stdout carries only MCP messages. Logs go to stderr.","No network, so no web security to set up."],{fs:13.5});
note(g,300,350,["Good for local tools run by one user."],{fs:14});
/* 2 streamable http request */
g=mkG();GS.push(g);
lane(g,120,40,250,"Client","bot",DK);lane(g,480,40,250,"Server","server",BLUEP);
msg(g,120,480,110,"HTTP POST  /mcp",{sub:"body: the JSON-RPC request",fs:13});
msg(g,480,120,200,"response",{sub:"JSON, or a stream of events"});
note(g,300,300,["Streamable HTTP has one web address for the server."],{fs:13.5});
note(g,300,350,["The client POSTs each message. The server answers with","one JSON reply, or opens a stream (server-sent events)","when it has several messages to send, like progress."],{fs:13.5});
/* 3 session details */
g=mkG();GS.push(g);
c=card(g,30,40,540,120);txt(c,48,68,"Request headers (simplified)",{fs:14,wt:700});txt(c,48,100,"Accept: application/json, text/event-stream",{fs:13});txt(c,48,126,"Mcp-Session-Id: abc123   (2025 revisions, optional)",{fs:13});
c=card(g,30,180,260,150);txt(c,48,208,"Reply type 1",{fs:14,wt:700,fill:GOOD});txt(c,48,236,"Content-Type:",{fs:13,fill:MUTE});txt(c,48,258,"application/json",{fs:13.5,wt:700});txt(c,48,288,"one answer, done",{fs:13});
c=card(g,310,180,260,150);txt(c,328,208,"Reply type 2",{fs:14,wt:700,fill:"#7c3aed"});txt(c,328,236,"Content-Type:",{fs:13,fill:MUTE});txt(c,328,258,"text/event-stream",{fs:13.5,wt:700});txt(c,328,288,"many events, then done",{fs:13});
note(g,300,380,["Sessions changed with revision 2026-07-28, which removes the","session ID. Scaling and sessions are covered in Scaling MCP."],{fs:13.5});
/* 4 security */
g=mkG();GS.push(g);
[["Check the Origin header","Reject requests from unexpected web pages.","shield-check"],["Local servers: bind to 127.0.0.1","Do not listen on every network address.","lock"],["Use HTTPS and authorization","Needed for shared servers; covered in Authorization (OAuth 2.1).","key-round"]].forEach(([a,b,ic],i)=>{const y=40+i*104;const k=card(g,30,y,540,92);P(g,a,30+ (a.length*8.2+60)/2+14,y+28,{fs:13.5,icon:ic,...GOODP});txt(k,48,y+70,b,{fs:12.5,fill:MUTE})});
note(g,300,380,["A server open to the network needs more care","than a program started by the client."],{fs:14});
/* 5 choose */
g=mkG();GS.push(g);
c=card(g,30,40,540,290);txt(c,48,68,"Which transport?",{fs:14,wt:700});
[["Need",48,"start"],["stdio",340,"middle"],["Streamable HTTP",500,"middle"]].forEach(([s,x,a])=>txt(g,x,100,s,{fs:12.5,fill:MUTE,wt:600,a}));
[["One user, local tools","best","ok"],["Shared by a team","no","best"],["Hosted for many clients","no","best"],["No network allowed","best","no"]].forEach(([n,a,b],i)=>{const y=140+i*44;txt(g,48,y,n,{fs:13.5,wt:600});[[340,a],[500,b]].forEach(([x,v])=>txt(g,x,y,v,{fs:13.5,wt:700,a:"middle",fill:v=="best"?GOOD:v=="no"?BAD:MUTE}))});
txt(g,48,314,"Clients are advised to support stdio where they can.",{fs:12.5,fill:MUTE});
note(g,300,380,["The older HTTP+SSE transport was replaced by Streamable HTTP","in the 2025-03-26 revision."],{fs:13.5});
/* 6 solved */
g=mkG();GS.push(g);
c=card(g,30,40,260,180);txt(c,48,68,"Case A: laptop",{fs:14,wt:700});P(g,"stdio",160,120,{fs:14,icon:"terminal",...BLUEP,w:110});txt(c,48,170,"client starts the server,",{fs:13});txt(c,48,192,"messages through pipes",{fs:13});
c=card(g,310,40,260,180);txt(c,328,68,"Case B: team service",{fs:14,wt:700});P(g,"Streamable HTTP",440,120,{fs:13,icon:"globe",...GOODP,w:170});txt(c,328,170,"POST to one address,",{fs:13});txt(c,328,192,"with HTTPS and auth",{fs:13});
note(g,300,290,["Same notes server, same JSON-RPC messages,","two ways to carry them."],{fs:14});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do messages travel between client and server?",h:"One server, two situations",b:`<p>Our notes server runs on one person's laptop, and also as a shared service for a team.</p><p>A <b>transport</b> is the way messages travel between client and server. MCP defines two standard ones.</p>`,k:"Same messages, different ways to carry them."},
{t:"stdio",tag:"STEP 1",q:"What is the simplest way for a local server?",h:"stdio: a child process",b:`<p>With <b>stdio</b> the client starts the server as a child process. It writes messages to the server's standard input and reads replies from its standard output, one JSON message per line.</p><p>The server may write logs to standard error, never to standard output.</p>`,k:"stdio is pipes between two local programs.",f:"Based on the MCP transports specification (not re-checked live for this lesson); verify against the revision you use."},
{t:"HTTP",tag:"STEP 2",q:"What if the server is on another machine?",h:"Streamable HTTP: POST to one address",b:`<p>A server on the network offers one web address. The client sends each message as an HTTP POST.</p><p>The reply is either a single JSON answer or a stream of events, which lets the server send progress while it works.</p>`,k:"Streamable HTTP carries the same messages over the web.",f:"The address /mcp is an example."},
{t:"Replies",tag:"STEP 3",q:"How does the client read either reply?",h:"Two reply types",b:`<p>The client says it accepts both JSON and an event stream. The reply's content type tells which one came.</p><p>In the 2025 revisions a server may also hand out a session ID header. Revision 2026-07-28 removes it.</p>`,k:"Read the content type, then handle one answer or many.",f:"Header details simplified; sessions are covered in Scaling MCP."},
{t:"Safety",tag:"STEP 4",q:"Is a network server safe by default?",h:"Network servers need extra care",b:`<p>A server must check the <b>Origin</b> header so a random web page cannot talk to it. A local server should listen only on 127.0.0.1, the machine itself.</p><p>Shared servers also need HTTPS and sign-in, covered in Authorization (OAuth 2.1).</p>`,k:"Network exposure brings web security duties.",f:"Based on the transport security guidance in the specification; verify for your revision."},
{t:"Choosing",tag:"STEP 5",q:"Which one should we pick?",h:"Match the transport to who uses it",b:`<p>One user with local tools: stdio. A team or many clients: Streamable HTTP.</p><p>You may meet the older HTTP+SSE transport; Streamable HTTP replaced it in the 2025-03-26 revision.</p>`,k:"Local and personal: stdio. Shared: Streamable HTTP.",f:"Revision dates as recalled from the specification history; verify."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does our notes server run in both places?",h:"Same server, two transports",b:`<p>On the laptop the client launches it over stdio. For the team it runs as a service reached by POST over HTTPS.</p><p>The tools and messages are identical.</p>`,k:"A transport changes the pipe, not the protocol."}];
const LEARN=["What a transport is","How stdio works","How Streamable HTTP works","Reply types","Transport security","Choosing a transport"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["stdio is for a client that starts a local server as a child process",1,"Right. Messages go through the process's input and output."],["A stdio server may print logs to standard output",0,"No. Standard output carries only MCP messages; logs go to standard error."],["Streamable HTTP servers do not need to check the Origin header",0,"They must. It protects against web pages that should not reach the server."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*.45));});

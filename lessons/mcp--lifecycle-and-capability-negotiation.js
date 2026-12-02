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
/* Running example: a notes app (client) connecting to a notes server. Version and feature names follow revision 2025-11-25; the example values are ours. */
let GS=[];
function buildWorld(){resetWorld();GS=[];
/* 0 problem */
let g=mkG();GS.push(g);
lane(g,120,50,330,"Client","bot",DK);lane(g,480,50,330,"Server","plug",BLUEP);
msg(g,120,480,130,"tools/call create_task",{sub:"sent straight away"});
P(g,"the server may not understand",300,230,{fs:14,icon:"x",...BADP});
note(g,300,390,["The client does not know which protocol version","the server speaks, or which features it has."],{fs:14});
note(g,300,450,["Both sides need to agree before real work starts."],{fs:13.5});
/* 1 initialize */
g=mkG();GS.push(g);
let c=card(g,40,50,520,250);txt(c,60,82,"First message from the client",{fs:14,wt:700,fill:"#1d4ed8"});
['"method": "initialize",','"protocolVersion": "2025-11-25",','"capabilities": { "elicitation": {} },','"clientInfo": { "name": "notes-app", "version": "1.0" }'].forEach((s,i)=>txt(c,i==0?64:96,124+i*38,s,{fs:14,wt:600}));
note(g,300,350,["The client must send initialize first.","It says which version it wants, which optional","features it supports, and who it is."],{fs:14});
P(g,"nothing else is allowed before it",300,460,{fs:14,icon:"circle-alert",...AMBP});
/* 2 version */
g=mkG();GS.push(g);
P(g,"client asks for 2025-11-25",300,60,{fs:14,icon:"bot",...DK});
c=card(g,30,120,260,150);txt(c,48,152,"Server supports it",{fs:14.5,wt:700,fill:GOOD});txt(c,48,184,"It answers with the same",{fs:13.5,fill:MUTE});txt(c,48,204,"version. Agreement.",{fs:13.5,fill:MUTE});
c=card(g,310,120,260,150);txt(c,328,152,"Server does not",{fs:14.5,wt:700,fill:"#b4561c"});txt(c,328,184,"It answers with another",{fs:13.5,fill:MUTE});txt(c,328,204,"version it does support.",{fs:13.5,fill:MUTE});
arrow(g,200,78,160,118);arrow(g,400,78,440,118);
note(g,300,330,["If the client cannot work with the version","the server named, it disconnects."],{fs:14});
P(g,"one version for the whole connection",300,430,{fs:14,icon:"circle-check",...GOODP});
/* 3 capabilities */
g=mkG();GS.push(g);
let a=panel(g,30,50,260,230,"Client declares","user"),b=panel(g,310,50,260,230,"Server declares","plug",{head:"#cfe5b4"});
["roots","sampling","elicitation"].forEach((s,i)=>txt(a,52,116+i*38,s,{fs:15,wt:600}));
["tools (listChanged)","resources","prompts","logging"].forEach((s,i)=>txt(b,332,116+i*38,s,{fs:15,wt:600}));
note(g,300,325,["A capability is an optional feature a side offers."],{fs:14});
P(g,"each side uses only what the other declared",300,400,{fs:14,icon:"circle-check",...GOODP});
note(g,300,455,["Lists are examples; each side picks its own.","Notice details such as listChanged are covered","in Notifications."],{fs:13.5});
/* 4 sequence */
g=mkG();GS.push(g);
lane(g,120,40,370,"Client","bot",DK);lane(g,480,40,370,"Server","plug",BLUEP);
msg(g,120,480,100,"initialize",{sub:"version and client features"});
msg(g,480,120,170,"result",{sub:"version and server features"});
msg(g,120,480,240,"notifications/initialized",{sub:"one-way, no reply"});
msg(g,120,480,320,"tools/list");
P(g,"normal work can begin",300,420,{fs:14,icon:"circle-check",...GOODP});
note(g,300,470,["Until initialized arrives, the server should","send only pings and log messages."],{fs:13.5});
/* 5 shutdown */
g=mkG();GS.push(g);
a=panel(g,30,50,260,330,"Local program (stdio)","terminal");b=panel(g,310,50,260,330,"Over the network (HTTP)","globe",{head:"#cfe5b4"});
["1  close the server's input","2  wait for it to exit","3  ask it to stop","4  force it to stop"].forEach((s,i)=>txt(a,48,120+i*48,s,{fs:13.5,wt:600}));
txt(a,48,330,"Step 4 only if 2 and 3 fail.",{fs:12.5,fill:MUTE});
txt(b,328,120,"The client closes its",{fs:14,wt:600});txt(b,328,144,"HTTP connections.",{fs:14,wt:600});
note(g,300,430,["MCP defines no shutdown message.","The transport ends the connection;","both transports are covered in Transports."],{fs:14});
/* 6 revision */
g=mkG();GS.push(g);
[["No initialize, no initialized","each request carries the protocol version","and the client's capabilities",60],["No session to remember","any server copy can answer any request","(covered in Scaling MCP)",160],["Same idea, different place","agreement happens on every message,","not once at the start",260]].forEach(([x,y,z,yy])=>{const k=card(g,40,yy,520,86);txt(k,60,yy+30,x,{fs:15.5,wt:700});txt(k,60,yy+54,y,{fs:13.5,fill:MUTE});txt(k,60,yy+72,z,{fs:13.5,fill:MUTE})});
P(g,"revision 2026-07-28",300,400,{fs:14,icon:"triangle-alert",...AMBP});
note(g,300,450,["Clients and servers on older revisions","still use the handshake. Check which","revision you target."],{fs:13.5});
/* 7 solved */
g=mkG();GS.push(g);
lane(g,120,40,260,"Client","bot",DK);lane(g,480,40,260,"Server","plug",BLUEP);
msg(g,120,480,100,"initialize");msg(g,480,120,160,"result");msg(g,120,480,220,"initialized");
c=card(g,60,290,480,120);txt(c,80,322,"Agreed on this connection (example)",{fs:13,fill:MUTE,wt:600});txt(c,80,352,"version 2025-11-25",{fs:14.5,wt:700});txt(c,80,378,"server offers tools; client offers elicitation",{fs:14,wt:600});
P(g,"now tools/call create_task is safe",300,460,{fs:14.5,icon:"circle-check",...GOODP});
note(g,300,510,["Version and features were agreed first,","so neither side is surprised."],{fs:13.5});
hid(GS.flatMap(kids));
}
const NSTEP=8;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What goes wrong if a client just starts calling?",h:"Calling before agreeing",b:`<p>A notes app (the <b>client</b>) wants to call <b>create_task</b> on a notes <b>server</b>. It sends the call straight away.</p><p>But it does not know which protocol version the server speaks, or which features the server has.</p>`,k:"Both sides must agree before real work starts."},
{t:"initialize",tag:"STEP 1",q:"How does the client start the agreement?",h:"The client speaks first",b:`<p>The first message is always <b>initialize</b>. It carries the protocol version the client wants, its optional features (called <b>capabilities</b>) and its name and version.</p>`,k:"Nothing else may come before initialize.",f:"JSON is shortened: the id and the jsonrpc field are left out to fit the box."},
{t:"Version",tag:"STEP 2",q:"What if the server speaks a different version?",h:"Agree on one version",b:`<p>If the server supports the asked version it repeats it. If not, it answers with another version it does support.</p><p>If the client cannot use that one, it disconnects.</p>`,k:"One version is used for the whole connection."},
{t:"Capabilities",tag:"STEP 3",q:"How do both sides learn what the other can do?",h:"Say which features you offer",b:`<p>The server's answer lists its capabilities, such as tools, resources, prompts or logging. The client listed its own in initialize.</p><p>From then on each side may use only what the other declared.</p>`,k:"Capabilities stop a side from using a feature that is not there.",f:"The two lists are examples; real ones vary."},
{t:"initialized",tag:"STEP 4",q:"When does the real work start?",h:"initialized, then normal work",b:`<p>When the client has read the answer, it sends <b>notifications/initialized</b>. That is a <b>notification</b>: a one-way message with no reply (covered in JSON-RPC 2.0 messages).</p><p>Now it can send tools/list and the rest.</p>`,k:"Two messages plus one notice make the handshake."},
{t:"Shutdown",tag:"STEP 5",q:"How does the connection end?",h:"No goodbye message",b:`<p>MCP defines no shutdown message. The <b>transport</b>, the channel that carries the messages, ends the connection.</p><p>For a local program the client closes its input and waits, then asks it to stop, and forces it as a last resort.</p>`,k:"Shutdown belongs to the transport, not the protocol.",f:"The step order for local programs follows the 2025-11-25 spec as I understand it; I could only read it through search summaries."},
{t:"Revision",tag:"STEP 6",q:"Is this still the newest design?",h:"Newer revision, no handshake",b:`<p>In revision <b>2026-07-28</b> the initialize exchange and the session ID are removed. Each request carries the version and the client's capabilities instead.</p><p>This lesson shows the handshake because older revisions still use it.</p>`,k:"The idea stays: agree on version and features. Only the place changes.",f:"Checked against the MCP project's release post for 2026-07-28 as shown in search results. One third-party article also mentions a discovery call; I could not confirm it."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So is the notes call safe now?",h:"Agreed first, then called",b:`<p>The client and server settled on one version and one set of features. Only then did the client send <b>tools/call create_task</b>.</p>`,k:"Negotiate once, then work with no surprises."}];
const LEARN=["Why agreement comes first","What initialize carries","How versions are agreed","What capabilities are","How the handshake finishes","How a connection ends","What the newest revision changes"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["The client sends initialize first, then notifications/initialized after reading the answer",1,"Right. Then normal requests can follow."],["The client calls tools/list and the server replies with its version",0,"No. The version is agreed in initialize, before anything else."],["The server sends initialized to the client",0,"No. The client sends it."]];

const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*(i==0?.5:.65)));if(typeof XTRA!=="undefined"&&XTRA[i])XTRA[i](tl)});

/* Running example: a chat app that connects to a calendar server and a files server. Names are examples. */
function buildWorld(){resetWorld();
W.host=panel(svg,15,90,330,420,"Host: the AI app","bot",{head:AMBER});
W.chat=pill(svg,"Chat window",{fs:14,icon:"message-square"});S(W.chat,{x:100,y:165});
W.mdl=pill(svg,"Model",{fs:14,icon:"brain",fill:DARK,tc:"#fffaf3",ic:"#fffaf3"});S(W.mdl,{x:100,y:300});
W.perm=pill(svg,"Permissions",{fs:14,icon:"shield-check",fill:AMBER,stroke:"#b4561c"});S(W.perm,{x:100,y:440});
W.c1=pill(svg,"Client 1",{fs:14,icon:"plug",fill:BLUE});S(W.c1,{x:265,y:230});
W.c2=pill(svg,"Client 2",{fs:14,icon:"plug",fill:BLUE});S(W.c2,{x:265,y:380});
W.s1=pill(svg,"Calendar server",{fs:14,icon:"calendar",fill:GREENBG,stroke:GOOD});S(W.s1,{x:498,y:230});
W.s2=pill(svg,"Files server",{fs:14,icon:"folder",fill:GREENBG,stroke:GOOD});S(W.s2,{x:498,y:380});
W.k1=arrow(svg,325,230,430,230);W.k2=arrow(svg,325,380,430,380);
W.ar1=arrow(svg,150,300,208,245,{});W.ar2=arrow(svg,150,310,208,372,{});
/* step 0 tangle */
W.t0=txt(svg,300,60,"Two servers, each with its own separate conversation",{fs:13.5,fill:MUTE,a:"middle",wt:600});
W.d1=mk("line",{x1:345,y1:250,x2:430,y2:230,stroke:BAD,"stroke-width":2,"stroke-dasharray":"6 5"},svg);W.d2=mk("line",{x1:345,y1:330,x2:430,y2:380,stroke:BAD,"stroke-width":2,"stroke-dasharray":"6 5"},svg);
W.q0=pill(svg,"who keeps the two apart?",{fs:14,icon:"x",fill:AMBER,stroke:BAD,tc:BAD,ic:BAD});S(W.q0,{x:300,y:555});
/* step 3 tools */
W.tl1=pill(svg,"tool: list_events",{fs:12.5,icon:"wrench",fill:PAPER});S(W.tl1,{x:498,y:285});
W.tl2=pill(svg,"tool: read_file",{fs:12.5,icon:"wrench",fill:PAPER});S(W.tl2,{x:498,y:435});
W.n3=txt(svg,498,320,"a program that offers",{fs:12,fill:MUTE,a:"middle"});W.n3b=txt(svg,498,338,"abilities to the app",{fs:12,fill:MUTE,a:"middle"});
/* step 4 one to one */
W.o1=pill(svg,"1 : 1",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(W.o1,{x:378,y:210});
W.o2=pill(svg,"1 : 1",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(W.o2,{x:378,y:360});
W.cx=mk("line",{x1:320,y1:250,x2:430,y2:365,stroke:BAD,"stroke-width":2.2,"stroke-dasharray":"6 5"},svg);
W.cxp=pill(svg,"no sharing",{fs:12.5,icon:"x",fill:AMBER,stroke:BAD,tc:BAD,ic:BAD});S(W.cxp,{x:392,y:300});
W.n4=txt(svg,300,545,"Each client has one server, so connections never mix.",{fs:13.5,wt:600,a:"middle"});
W.n4b=txt(svg,300,568,"A new server means the host starts one more client.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 5 journey */
W.ask=pill(svg,"What is on my calendar tomorrow?",{fs:13,icon:"message-square",fill:AMBER,stroke:"#b4561c"});S(W.ask,{x:300,y:50});
W.pk=dot(svg,8);
W.j=[txt(svg,300,540,"1 You ask. 2 The model picks the calendar tool.",{fs:12.5,fill:MUTE,a:"middle"}),txt(svg,300,562,"3 Client 1 sends it. 4 The calendar server answers.",{fs:12.5,fill:MUTE,a:"middle"})];
/* recap */
W.rc=pill(svg,"host runs clients, each client talks to one server",{fs:13,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rc,{x:300,y:555});
hid(W.host,W.chat,W.mdl,W.perm,W.c1,W.c2,W.s1,W.s2,W.k1,W.k2,W.ar1,W.ar2,W.t0,W.d1,W.d2,W.q0,W.tl1,W.tl2,W.n3,W.n3b,W.o1,W.o2,W.cx,W.cxp,W.n4,W.n4b,W.ask,W.pk,...W.j,W.rc)}
const STEPS=[
tl=>{inn(tl,W.t0,.2);tl.to(W.host,{autoAlpha:1,duration:.5},.5);tl.to([W.s1,W.s2],{autoAlpha:1,duration:.5},1.0);[W.d1,W.d2].forEach((d,i)=>tl.to(d,{autoAlpha:1,duration:.4},1.8+i*.3));inn(tl,W.q0,3.0,{x:300,y0:555})},
tl=>{out(tl,[W.d1,W.d2,W.q0,W.t0],0);tl.to(W.host,{x:0},0);[W.chat,W.mdl,W.perm].forEach((g,i)=>inn(tl,g,.6+i*.6,{x:100,y0:[165,300,440][i]}))},
tl=>{[W.c1,W.c2].forEach((g,i)=>inn(tl,g,.6+i*.7,{x:265,y0:[230,380][i]}));tl.to([W.ar1,W.ar2],{autoAlpha:1,duration:.4},2.0);tl.to([W.k1,W.k2],{autoAlpha:1,duration:.5},2.8)},
tl=>{tl.to(W.host,{autoAlpha:.35,duration:.4},0);tl.to([W.chat,W.mdl,W.perm,W.c1,W.c2,W.ar1,W.ar2,W.k1,W.k2],{autoAlpha:.25,duration:.4},0);inn(tl,W.tl1,.8,{x:498,y0:285});inn(tl,W.tl2,1.6,{x:498,y0:435});inn(tl,W.n3,2.6);inn(tl,W.n3b,3.0)},
tl=>{out(tl,[W.tl1,W.tl2,W.n3,W.n3b],0);tl.to(W.host,{autoAlpha:1,duration:.4},.2);tl.to([W.chat,W.mdl,W.perm,W.c1,W.c2,W.ar1,W.ar2,W.k1,W.k2],{autoAlpha:1,duration:.4},.2);inn(tl,W.o1,.8,{x:378,y0:210});inn(tl,W.o2,1.2,{x:378,y0:360});tl.to(W.cx,{autoAlpha:1,duration:.4},2.0);inn(tl,W.cxp,2.4,{x:392,y0:300});inn(tl,W.n4,3.4);inn(tl,W.n4b,3.9)},
tl=>{out(tl,[W.o1,W.o2,W.cx,W.cxp,W.n4,W.n4b],0);inn(tl,W.ask,.5,{x:300,y0:50});travel(tl,W.pk,160,70,100,150,1.2,.5);travel(tl,W.pk,100,185,100,285,2.0,.6);travel(tl,W.pk,150,295,215,240,2.8,.6);travel(tl,W.pk,320,230,440,230,3.6,.7);travel(tl,W.pk,440,236,320,236,4.6,.7);inn(tl,W.j[0],1.0);inn(tl,W.j[1],3.0)},
tl=>{out(tl,[W.ask,...W.j],0);inn(tl,W.rc,.8,{x:300,y0:555})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Who talks to whom when one app uses many servers?",h:"One app, two servers, two separate conversations",b:`<p>Our chat app wants to use a calendar and a file store. Each is its own program, with its own connection and its own list of abilities.</p><p>If the app mixes everything into one tangle, it cannot tell which answer came from which program.</p>`,k:"MCP gives each part a clear role, so connections stay separate.",f:"Names such as Calendar server and Files server are examples."},
{t:"Host",tag:"STEP 1",q:"Which part is the app the user sees?",h:"The host is the AI app",b:`<p>The <b>host</b> is the AI app itself, such as a chat app or a code editor. It shows the chat window, runs the model and asks the user for permission.</p><p>The host is in charge of everything that connects to it.</p>`,k:"Host = the AI app that the user uses."},
{t:"Client",tag:"STEP 2",q:"How does the host talk to each server?",h:"The host runs one client per server",b:`<p>Inside the host, a <b>client</b> is a small piece of code that holds one connection to one server and speaks MCP for it.</p><p>The host starts two clients here: Client 1 for the calendar and Client 2 for the files.</p>`,k:"Client = the host's piece of code that keeps one server connection."},
{t:"Server",tag:"STEP 3",q:"What is on the other end?",h:"A server offers abilities",b:`<p>An <b>MCP server</b> is a program that offers abilities to the app. The calendar server offers a tool to list events, and the file server offers a tool to read a file.</p><p>A <b>tool</b> is an action the model can ask for. Servers can offer other kinds of things too, covered in Server features.</p>`,k:"Server = a program that offers tools and more to any host."},
{t:"One to one",tag:"STEP 4",q:"Can one client talk to both servers?",h:"One client for each server connection",b:`<p>In MCP each client has exactly one server. Client 1 only talks to the calendar server, and Client 2 only talks to the files server.</p><p>This keeps the conversations apart. A new server means the host starts one more client.</p>`,k:"Each client has a 1:1 connection with one server."},
{t:"Journey",tag:"STEP 5",q:"What happens when the user asks something?",h:"A request travels host to client to server",b:`<p>The user asks "What is on my calendar tomorrow?". The model picks the calendar tool, and the host hands the request to Client 1.</p><p>Client 1 sends it to the calendar server, which sends the answer back the same way.</p>`,k:"The host decides, the client carries, the server answers.",f:"Simplified: the exact messages are covered in JSON-RPC 2.0 messages."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So who keeps the conversations apart?",h:"The host runs clients, each client has one server",b:`<p>The chat app is the host. It runs one client per server, so the calendar conversation and the files conversation never mix.</p><p>Each server just offers its abilities to whichever host connects.</p>`,k:"Host, client, server: three roles, one connection per client-server pair."}];
const LEARN=["What the host is","What a client is","What a server is","Why there is one client per server","How a request travels"];
const LMAP=[0,1,2,3,4,5,5];
const MQ=[["The client, which holds one connection to one server",1,"Right. The host runs one client per server."],["The server, which talks to all hosts at once",0,"No. Each connection is held by a client inside the host."],["The model, which talks to the servers directly",0,"No. The host and its clients carry the messages."]];

/* Running example: an AI app wants "tomorrow's calendar events". Endpoint and tool names are examples. */
const G=(...a)=>mk("g",{},svg);
function seq(y,x1,x2,label,o={}){const g=mk("g",{},svg);arrow(g,x1,y,x2,y,{stroke:o.stroke});txt(g,(x1+x2)/2,y-7,label,{fs:o.fs||12.5,wt:600,a:"middle",fill:o.fill||TXT});return g}
function buildWorld(){resetWorld();
/* step 0: REST needs hardcoding */
W.app0=pill(svg,"AI app",{fs:15,icon:"bot",fill:AMBER,stroke:"#b4561c"});S(W.app0,{x:90,y:210});
W.api=panel(svg,200,100,380,230,"A calendar REST API","server");
W.eps=["GET /calendars/42/events","POST /calendars/42/events","DELETE /events/{id}"].map((s,i)=>{const g=mk("g",{},svg);mk("rect",{x:218,y:158+i*50,width:344,height:36,rx:8,fill:"#f3ead9"},g);txt(g,232,181+i*50,s,{fs:14,wt:600});return g});
W.dev=pill(svg,"a developer reads the docs and codes each call by hand",{fs:13,icon:"user",fill:AMBER,stroke:"#b4561c"});S(W.dev,{x:300,y:400});
W.dev2=txt(svg,300,445,"Another service has other URLs, so more hand-written code.",{fs:13,fill:MUTE,a:"middle"});
W.dev3=txt(svg,300,468,"The model cannot discover them on its own.",{fs:13,fill:MUTE,a:"middle"});
/* step 1 messages vs endpoints */
W.pr=panel(svg,20,100,270,230,"REST: verb + address","link");W.pm=panel(svg,310,100,270,230,"MCP: method + name","message-square",{head:"#e6f1dc"});
W.r1=txt(svg,40,190,"GET /events?day=tomorrow",{fs:13.5,wt:700});W.r2=txt(svg,40,225,"The address names the thing.",{fs:12.5,fill:MUTE});W.r3=txt(svg,40,248,"The verb (GET, POST) says",{fs:12.5,fill:MUTE});W.r4=txt(svg,40,268,"what to do with it.",{fs:12.5,fill:MUTE});
W.m1=txt(svg,330,175,'"method": "tools/call"',{fs:13.5,wt:700});W.m1b=txt(svg,330,200,'"name": "list_events"',{fs:13.5,wt:700});W.m2=txt(svg,330,235,"One connection carries every",{fs:12.5,fill:MUTE});W.m3=txt(svg,330,255,"call. A message names the",{fs:12.5,fill:MUTE});W.m4=txt(svg,330,275,"method and the tool to run.",{fs:12.5,fill:MUTE});
W.s1n=txt(svg,300,390,"Same job, two styles: many addresses versus one message channel.",{fs:13,fill:MUTE,a:"middle",wt:600});
/* step 2 session vs stateless */
W.pa=panel(svg,20,70,560,190,"REST: every request stands alone","repeat");W.pb=panel(svg,20,285,560,200,"MCP (revisions up to 2025-11-25): start with a handshake","handshake",{head:"#e6f1dc"});
W.ra=[pill(svg,"app",{fs:13}),pill(svg,"server",{fs:13})];S(W.ra[0],{x:70,y:185});S(W.ra[1],{x:530,y:185});
W.rq=[seq(150,110,490,"GET /events"),seq(185,110,490,"GET /events"),seq(220,110,490,"POST /events")];
W.rn=txt(svg,300,248,"No memory between calls.",{fs:12,fill:MUTE,a:"middle"});
W.ma=[pill(svg,"app",{fs:13}),pill(svg,"server",{fs:13})];S(W.ma[0],{x:70,y:395});S(W.ma[1],{x:530,y:395});
W.mq=[seq(360,110,490,"initialize: agree on versions and features",{stroke:GOOD,fill:"#2c4a17"}),seq(395,110,490,"tools/list"),seq(430,110,490,"tools/call")];
W.mn=txt(svg,300,470,"Both sides remember what was agreed.",{fs:12,fill:MUTE,a:"middle"});
W.nw=pill(svg,"2026-07-28 revision: no handshake, each message carries the version",{fs:12,icon:"info",fill:AMBER,stroke:"#b4561c"});S(W.nw,{x:300,y:535});
/* step 3 discovery */
W.ap3=pill(svg,"App asks: tools/list",{fs:14,icon:"bot",fill:AMBER,stroke:"#b4561c"});S(W.ap3,{x:300,y:55});
W.ps=panel(svg,40,100,520,270,"The server answers with its tools","wrench",{head:"#e6f1dc"});
const TL=[["list_events","events on a given day"],["create_event","add an event"],["delete_event","remove an event"]];
W.tr=TL.map((t,i)=>{const g=mk("g",{},svg);mk("rect",{x:58,y:152+i*58,width:484,height:46,rx:8,fill:i==2?"#cfe5b4":"#f3ead9"},g);txt(g,74,172+i*58,t[0],{fs:14.5,wt:700});txt(g,74,190+i*58,t[1]+" (inputs listed too)",{fs:12.5,fill:MUTE});return g});
W.nt=pill(svg,"new",{fs:12,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(W.nt,{x:512,y:271});
W.d1=txt(svg,300,410,"The app learns what exists while it runs.",{fs:14,wt:600,a:"middle"});W.d2=txt(svg,300,436,"A new tool appears in the list, and the app code did not change.",{fs:13,fill:MUTE,a:"middle"});W.d3=txt(svg,300,462,"REST can have machine-readable docs, but does not require them.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 4 when REST is enough */
W.ca=panel(svg,20,90,270,260,"REST is enough when","check");W.cb=panel(svg,310,90,270,260,"MCP helps when","plug",{head:"#e6f1dc"});
const ca=["one app calls one service","the calls are fixed in code","no model chooses at runtime"],cb=["many apps share a tool","the model picks tools itself","tools change over time"];
W.la=ca.map((s,i)=>{const g=mk("g",{},svg);txt(g,38,150+i*70,s,{fs:13.5,wt:600});return g});W.lb=cb.map((s,i)=>{const g=mk("g",{},svg);txt(g,328,150+i*70,s,{fs:13.5,wt:600});return g});
W.cm=pill(svg,"They combine: an MCP server can wrap a REST API",{fs:13,icon:"link",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.cm,{x:300,y:400});
W.cm2=txt(svg,300,440,"Wrapping an API is covered in Exposing REST APIs as MCP tools.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 5 solved */
W.la5=pill(svg,"AI app",{fs:14,icon:"bot",fill:AMBER,stroke:"#b4561c"});S(W.la5,{x:110,y:70});W.ls5=pill(svg,"Calendar MCP server",{fs:14,icon:"calendar",fill:GREENBG,stroke:GOOD});S(W.ls5,{x:470,y:70});
W.l1=mk("line",{x1:110,y1:95,x2:110,y2:470,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 5"},svg);W.l2=mk("line",{x1:470,y1:95,x2:470,y2:470,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 5"},svg);
W.q=[seq(150,112,468,"tools/list"),seq(215,468,112,"list_events, create_event, ...",{stroke:GOOD}),seq(290,112,468,"tools/call: list_events"),seq(355,468,112,"2 events tomorrow (example)",{stroke:GOOD})];
W.sv=pill(svg,"found at runtime, no hardcoded URL",{fs:13,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.sv,{x:300,y:520});
hid(W.app0,W.api,W.eps,W.dev,W.dev2,W.dev3,W.pr,W.pm,W.r1,W.r2,W.r3,W.r4,W.m1,W.m1b,W.m2,W.m3,W.m4,W.s1n,W.pa,W.pb,W.ra,W.rq,W.rn,W.ma,W.mq,W.mn,W.nw,W.ap3,W.ps,W.tr,W.nt,W.d1,W.d2,W.d3,W.ca,W.cb,W.la,W.lb,W.cm,W.cm2,W.la5,W.ls5,W.l1,W.l2,W.q,W.sv)}
const STEPS=[
tl=>{inn(tl,W.app0,.3,{x:90,y0:210});tl.to(W.api,{autoAlpha:1,duration:.5},.8);W.eps.forEach((g,i)=>inn(tl,g,1.4+i*.4));inn(tl,W.dev,3.2,{x:300,y0:400});inn(tl,W.dev2,4.2);inn(tl,W.dev3,4.7)},
tl=>{out(tl,[W.app0,W.api,...W.eps,W.dev,W.dev2,W.dev3],0);tl.to(W.pr,{autoAlpha:1,duration:.5},.5);inn(tl,W.r1,1.0);inn(tl,W.r2,1.6);inn(tl,W.r3,1.9);inn(tl,W.r4,2.2);tl.to(W.pm,{autoAlpha:1,duration:.5},2.8);inn(tl,W.m1,3.3);inn(tl,W.m1b,3.6);inn(tl,W.m2,4.2);inn(tl,W.m3,4.5);inn(tl,W.m4,4.8);inn(tl,W.s1n,5.8)},
tl=>{out(tl,[W.pr,W.pm,W.r1,W.r2,W.r3,W.r4,W.m1,W.m1b,W.m2,W.m3,W.m4,W.s1n],0);tl.to(W.pa,{autoAlpha:1,duration:.5},.4);tl.to(W.ra,{autoAlpha:1,duration:.4},.7);W.rq.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},1.0+i*.5));inn(tl,W.rn,2.8);tl.to(W.pb,{autoAlpha:1,duration:.5},3.4);tl.to(W.ma,{autoAlpha:1,duration:.4},3.7);W.mq.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},4.0+i*.5));inn(tl,W.mn,5.6);inn(tl,W.nw,6.6,{x:300,y0:535})},
tl=>{out(tl,[W.pa,W.pb,...W.ra,...W.ma,...W.rq,...W.mq,W.rn,W.mn,W.nw],0);inn(tl,W.ap3,.5,{x:300,y0:55});tl.to(W.ps,{autoAlpha:1,duration:.5},1.2);W.tr.slice(0,2).forEach((g,i)=>inn(tl,g,1.8+i*.4));inn(tl,W.tr[2],3.6);inn(tl,W.nt,4.0,{x:512,y0:271});inn(tl,W.d1,4.6);inn(tl,W.d2,5.1);inn(tl,W.d3,5.6)},
tl=>{out(tl,[W.ap3,W.ps,...W.tr,W.nt,W.d1,W.d2,W.d3],0);tl.to(W.ca,{autoAlpha:1,duration:.5},.4);W.la.forEach((g,i)=>inn(tl,g,.9+i*.4));tl.to(W.cb,{autoAlpha:1,duration:.5},2.4);W.lb.forEach((g,i)=>inn(tl,g,2.9+i*.4));inn(tl,W.cm,4.6,{x:300,y0:400});inn(tl,W.cm2,5.2)},
tl=>{out(tl,[W.ca,W.cb,...W.la,...W.lb,W.cm,W.cm2],0);tl.to([W.la5,W.ls5,W.l1,W.l2],{autoAlpha:1,duration:.5},.4);W.q.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},1.0+i*.9));inn(tl,W.sv,4.8,{x:300,y0:520})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How does an app learn what a service can do?",h:"With REST, a person hard-codes each call",b:`<p>Our AI app wants tomorrow's calendar events. A <b>REST API</b> offers fixed web addresses (URLs) and verbs like GET and POST. A developer reads the docs and writes code for each call.</p><p>Another service has other URLs, so the work repeats, and the model cannot find them alone.</p>`,k:"REST works, but a person has to wire in every endpoint.",f:"The URLs shown are made-up examples."},
{t:"Messages",tag:"STEP 1",q:"What does MCP do differently?",h:"Messages with a method name, not many addresses",b:`<p>REST names the thing in the address and the action in the verb: GET /events.</p><p>MCP keeps one connection and sends <b>messages</b>. Each message names a <b>method</b>, like tools/call, and the tool to run, like list_events.</p>`,k:"REST: many addresses. MCP: one channel and named methods.",f:"Message details are covered in JSON-RPC 2.0 messages."},
{t:"Session",tag:"STEP 2",q:"Does MCP remember anything between calls?",h:"Session or stateless",b:`<p>REST requests stand alone: the server remembers nothing between them. In MCP revisions up to 2025-11-25 a connection starts with a handshake where both sides agree on versions and features, so it works like a <b>session</b>.</p><p>The newer 2026-07-28 revision removes that handshake; each message carries the version instead.</p>`,k:"Classic MCP agrees features up front; the newest revision makes each message self-contained.",f:"Checked against the 2026-07-28 changelog and versioning page; the handshake itself is covered in Lifecycle and capability negotiation."},
{t:"Discovery",tag:"STEP 3",q:"How does the app find out what tools exist?",h:"The server describes its tools at runtime",b:`<p>An MCP client can ask the server for its tools with a message called tools/list. The answer gives each tool's name, a description and the inputs it accepts.</p><p>If the server adds a tool, it simply shows up in the list. The app code does not change.</p>`,k:"MCP is self-describing: the app asks what is available while it runs."},
{t:"REST enough",tag:"STEP 4",q:"So should I always use MCP?",h:"When REST is enough",b:`<p>No. If one app calls one service with fixed calls and no model choosing, plain REST is simpler.</p><p>MCP pays off when many apps share a tool, the model picks tools itself, or tools change often. The two also combine, because an MCP server can wrap a REST API.</p>`,k:"Use REST for fixed calls; use MCP when apps and models must discover and share tools."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"How does the app get tomorrow's events now?",h:"The app finds the tool and calls it",b:`<p>The app sends tools/list and learns that list_events exists. It then sends tools/call for list_events.</p><p>No developer hard-coded a calendar URL; the tool was found at runtime.</p>`,k:"Discover with tools/list, run with tools/call.",f:"The reply content is an example."}];
const LEARN=["Why REST needs hand-written calls","How MCP messages differ from endpoints","What changes between session and stateless","How tools are discovered at runtime","When REST is enough"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The app can ask the server which tools exist while it runs",1,"Right. tools/list returns names, descriptions and inputs."],["MCP does not need any server code",0,"No. A server still implements the tools."],["MCP replaces every REST API",0,"No. REST is fine for fixed calls, and MCP servers often wrap REST APIs."]];

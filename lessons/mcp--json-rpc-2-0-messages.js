/* Running example: the app asks a calendar server to run list_events. Result text is an example. */
function code(x,y,w,title,icon,lines,head){const g=mk("g",{},svg);const h=38+lines.length*22+22;panel(g,x,y,w,h,title,icon,{head});lines.forEach((s,i)=>txt(g,x+16,y+66+i*22,s,{fs:14,wt:600}));g.h=h;return g}
function seq(y,x1,x2,label,o={}){const g=mk("g",{},svg);arrow(g,x1,y,x2,y,{stroke:o.stroke});txt(g,(x1+x2)/2,y-7,label,{fs:12.5,wt:600,a:"middle",fill:o.fill||TXT});return g}
function note(x,y,text,o={}){const g=pill(svg,text,{fs:12.5,fill:o.fill||"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(g,{x,y});return g}
function buildWorld(){resetWorld();
/* step 0 plain text */
W.p0=panel(svg,40,90,520,270,"Plain text over one pipe","terminal");
W.a0=pill(svg,"app",{fs:14,icon:"bot",fill:AMBER,stroke:"#b4561c"});S(W.a0,{x:110,y:190});W.s0=pill(svg,"server",{fs:14,icon:"server",fill:GREENBG,stroke:GOOD});S(W.s0,{x:490,y:190});
W.t1=seq(180,170,425,"list events");W.t2=seq(222,170,425,"read file");W.t3=seq(290,425,170,"done",{stroke:BAD});
W.x0=pill(svg,"not clear which request this answers",{fs:13,icon:"x",fill:AMBER,stroke:BAD,tc:BAD,ic:BAD});S(W.x0,{x:300,y:400});
W.x1=txt(svg,300,440,"Two requests can be in flight at once, and the server needs to know what is a request, an answer or a news item.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 1 request */
W.rq=code(20,70,360,"Request","arrow-right",["{",'  "jsonrpc": "2.0",','  "id": 1,','  "method": "tools/call",','  "params": {','    "name": "list_events",','    "arguments": { "day": "tomorrow" }',"  }","}"]);
W.an1=[note(485,126+22*1,"version 2.0"),note(485,126+22*2,"request number"),note(485,126+22*3,"method to run"),note(485,126+22*5,"inputs for it")];
W.q1=txt(svg,300,385,"A request is a small JSON object. JSON is text made of named fields.",{fs:13,fill:MUTE,a:"middle"});W.q2=txt(svg,300,410,"The id lets the answer find its way back.",{fs:13,wt:600,a:"middle"});
/* step 2 response */
W.rs=code(20,70,390,"Response","arrow-left",["{",'  "jsonrpc": "2.0",','  "id": 1,','  "result": {','    "content": [','      { "type": "text", "text": "2 events" }','    ]',"  }","}"],"#e6f1dc");
W.an2=[note(500,126+22*2,"same id",{}),note(500,126+22*3,"success"),note(500,126+22*5,"the answer")];
W.r1=txt(svg,300,385,"A response repeats the request's id, so answers can come back in any order.",{fs:13,fill:MUTE,a:"middle"});W.r2=txt(svg,300,410,"It holds either a result or an error, never both.",{fs:13,wt:600,a:"middle"});
/* step 3 notification */
W.nf=code(20,70,440,"Notification","bell",["{",'  "jsonrpc": "2.0",','  "method": "notifications/tools/list_changed"',"}"],"#fde68a");
W.an3=[note(525,126+22*2,"no id"),];
W.n1=pill(svg,"one way: no reply is sent",{fs:14,icon:"arrow-right",fill:AMBER,stroke:"#b4561c"});S(W.n1,{x:300,y:260});
W.n2=txt(svg,300,320,"Use it to say something happened, such as the tool list changed.",{fs:13,fill:MUTE,a:"middle"});W.n3=txt(svg,300,344,"Notifications get their own lesson later in this chapter.",{fs:13,fill:MUTE,a:"middle"});
/* step 4 error */
W.er=code(20,70,340,"Error response","triangle-alert",["{",'  "jsonrpc": "2.0",','  "id": 3,','  "error": {','    "code": -32601,','    "message": "Method not found"',"  }","}"],"#fde9d6");
W.ct=panel(svg,380,70,205,270,"Standard codes","list");
const CD=[["-32700","parse error"],["-32600","invalid request"],["-32601","method not found"],["-32602","invalid params"],["-32603","internal error"]];
W.cr=CD.map((c,i)=>{const g=mk("g",{},svg);if(i==2)mk("rect",{x:388,y:122+i*38-20,width:189,height:34,rx:6,fill:"#fde68a"},g);txt(g,396,122+i*38-4,c[0],{fs:13,wt:700});txt(g,396,122+i*38+13,c[1],{fs:12.5,fill:MUTE});return g});
W.e1=txt(svg,300,400,"An error answers a request that failed, with a number and a message.",{fs:13,fill:MUTE,a:"middle"});W.e2=txt(svg,300,424,"The codes come from the JSON-RPC 2.0 standard.",{fs:13,wt:600,a:"middle"});
/* step 5 recap */
W.la=pill(svg,"app",{fs:14,icon:"bot",fill:AMBER,stroke:"#b4561c"});S(W.la,{x:110,y:60});W.ls=pill(svg,"server",{fs:14,icon:"server",fill:GREENBG,stroke:GOOD});S(W.ls,{x:490,y:60});
W.v1=mk("line",{x1:110,y1:85,x2:110,y2:470,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 5"},svg);W.v2=mk("line",{x1:490,y1:85,x2:490,y2:470,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 5"},svg);
W.sq=[seq(130,114,486,"request id 1: tools/call list_events"),seq(190,486,114,"response id 1: 2 events",{stroke:GOOD}),seq(250,486,114,"notification: tool list changed",{stroke:"#b4561c"}),seq(310,114,486,"request id 2: tools/call nope"),seq(370,486,114,"error id 2: -32601 not found",{stroke:BAD})];
W.sv=pill(svg,"request, response, notification, error",{fs:13.5,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.sv,{x:300,y:530});
W.sv2=txt(svg,300,500,"The method name is an example; real servers answer with errors like this.",{fs:12,fill:MUTE,a:"middle"});
hid(W.p0,W.a0,W.s0,W.t1,W.t2,W.t3,W.x0,W.x1,W.rq,W.an1,W.q1,W.q2,W.rs,W.an2,W.r1,W.r2,W.nf,W.an3,W.n1,W.n2,W.n3,W.er,W.ct,W.cr,W.e1,W.e2,W.la,W.ls,W.v1,W.v2,W.sq,W.sv,W.sv2)}
const STEPS=[
tl=>{tl.to([W.p0,W.a0,W.s0],{autoAlpha:1,duration:.5},.3);tl.to(W.t1,{autoAlpha:1,duration:.4},1.0);tl.to(W.t2,{autoAlpha:1,duration:.4},1.6);tl.to(W.t3,{autoAlpha:1,duration:.4},2.4);inn(tl,W.x0,3.4,{x:300,y0:400});inn(tl,W.x1,4.2)},
tl=>{out(tl,[W.p0,W.a0,W.s0,W.t1,W.t2,W.t3,W.x0,W.x1],0);tl.to(W.rq,{autoAlpha:1,duration:.5},.5);W.an1.forEach((g,i)=>inn(tl,g,1.4+i*.6,{x:485,y0:[148,170,192,236][i]}));inn(tl,W.q1,4.2);inn(tl,W.q2,4.8)},
tl=>{out(tl,[W.rq,...W.an1,W.q1,W.q2],0);tl.to(W.rs,{autoAlpha:1,duration:.5},.5);W.an2.forEach((g,i)=>inn(tl,g,1.4+i*.6,{x:500,y0:[170,192,236][i]}));inn(tl,W.r1,3.8);inn(tl,W.r2,4.5)},
tl=>{out(tl,[W.rs,...W.an2,W.r1,W.r2],0);tl.to(W.nf,{autoAlpha:1,duration:.5},.5);inn(tl,W.an3[0],1.4,{x:525,y0:170});inn(tl,W.n1,2.4,{x:300,y0:260});inn(tl,W.n2,3.4);inn(tl,W.n3,3.9)},
tl=>{out(tl,[W.nf,...W.an3,W.n1,W.n2,W.n3],0);tl.to(W.er,{autoAlpha:1,duration:.5},.5);tl.to(W.ct,{autoAlpha:1,duration:.5},1.4);W.cr.forEach((g,i)=>inn(tl,g,1.9+i*.35));inn(tl,W.e1,4.2);inn(tl,W.e2,4.8)},
tl=>{out(tl,[W.er,W.ct,...W.cr,W.e1,W.e2],0);tl.to([W.la,W.ls,W.v1,W.v2],{autoAlpha:1,duration:.5},.4);W.sq.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},1.0+i*.8));inn(tl,W.sv2,5.4);inn(tl,W.sv,6.0,{x:300,y0:530})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do two programs keep their messages straight?",h:"Plain text is ambiguous",b:`<p>Our app sends the server two lines of text: "list events" and "read file". The server answers "done".</p><p>Which request does "done" belong to? And how does the server tell a request from an answer? The messages need a shared shape.</p>`,k:"Without a message format, requests and answers get mixed up.",f:"Example strings only."},
{t:"Request",tag:"STEP 1",q:"What does a message look like?",h:"A request names a method and has an id",b:`<p>MCP uses <b>JSON-RPC 2.0</b>, a small standard for messages written as <b>JSON</b> (text with named fields). A <b>request</b> has a version, an <b>id</b>, a <b>method</b> to run and its <b>params</b>.</p><p>Here the method is tools/call and the tool is list_events.</p>`,k:"Request = jsonrpc version + id + method + params.",f:"MCP adds one rule to the standard: the id must be a string or an integer, never null."},
{t:"Response",tag:"STEP 2",q:"How does the answer find its request?",h:"A response repeats the id",b:`<p>The server's <b>response</b> carries the same id as the request, so the app knows which question it answers, even if answers arrive out of order.</p><p>It contains a <b>result</b> when things went well.</p>`,k:"Same id in, same id out. A response has a result or an error, never both.",f:"The result text is an example."},
{t:"Notification",tag:"STEP 3",q:"What if nobody needs an answer?",h:"A notification has no id",b:`<p>Sometimes one side only wants to say that something happened, such as "my tool list changed". That is a <b>notification</b>: a message with a method but no id.</p><p>Because there is no id, the receiver sends no reply.</p>`,k:"Notification = a one-way message with no id and no reply.",f:"What each notification means is covered in Notifications."},
{t:"Errors",tag:"STEP 4",q:"What if the request fails?",h:"An error response has a code and a message",b:`<p>If the server cannot do what was asked, it replies with the same id and an <b>error</b> instead of a result: a number and a message.</p><p>The standard defines codes such as -32601 for "method not found" and -32602 for "invalid params".</p>`,k:"Failure answers the same id with an error, not a result.",f:"A tool that runs but fails is normally reported inside a normal result, flagged as an error. This lesson shows protocol-level errors."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how are our messages kept straight now?",h:"Every message has a clear kind",b:`<p>Requests carry an id, responses repeat it, notifications have none and errors answer a failed request.</p><p>Our "done" now arrives as a response with id 1, so there is no doubt which request it answers.</p>`,k:"Four kinds of message, matched by id.",f:"The exchange shown is an illustration, not a recorded session."}];
const LEARN=["Why messages need a shared shape","What a request contains","How a response matches a request","What a notification is","How errors are reported"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The id, which the response repeats",1,"Right. The id ties each answer to its request."],["The order the messages arrive in",0,"No. Answers can arrive in any order, so the id is used."],["The method name in the response",0,"No. A response carries the id and a result or error."]];

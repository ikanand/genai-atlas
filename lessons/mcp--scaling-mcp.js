/* Running example: a weather MCP server (tool get_forecast) used by many agents. Session IDs, counts and timings are examples. */
const REG=[];const R=e=>(REG.push(e),e);
const BADP={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD},GOODP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},AMBP={fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"},PROC={fill:"#dbe7ff"};
const P=(t,x,y,o)=>{const g=R(pill(svg,t,o));S(g,{x,y});g._x=x;g._y=y;return g};
const T=(x,y,s,o={})=>R(txt(svg,x,y,s,{a:"middle",fs:13.5,fill:MUTE,...o}));
const A=(x1,y1,x2,y2,o)=>R(arrow(svg,x1,y1,x2,y2,o));
const LN=(x1,y1,x2,y2)=>R(mk("line",{x1,y1,x2,y2,stroke:MUTE,"stroke-width":1.6,"stroke-dasharray":"5 5"},svg));
const G=()=>R(mk("g",{},svg));
function run(tl,items){const keep=new Set(items.map(a=>a[0]));out(tl,REG.filter(e=>!keep.has(e)),0,.4);
items.forEach(([e,at])=>{if(at==null)tl.set(e,{autoAlpha:1},0);else if(e._x!==undefined)inn(tl,e,at,{x:e._x,y0:e._y});else inn(tl,e,at)})}
function buildWorld(){resetWorld();REG.length=0;
/* 0 problem */
W.ag=[105,235,365,495].map(x=>P("agent",x,95,{fs:14,icon:"bot"}));
W.ar0=W.ag.map(a=>A(a._x,118,300,232));
W.sv=P("weather MCP server, 1 copy",300,260,{fs:16,icon:"plug",...PROC});
W.bl=T(300,345,"Memory and connections in use (example)",{fs:13});
W.bar=G();mk("rect",{x:80,y:360,width:440,height:24,rx:8,fill:"#e8dfd2",stroke:EDGE,"stroke-width":1.5},W.bar);W.fill=mk("rect",{x:80,y:360,width:20,height:24,rx:8,fill:GOOD},W.bar);
W.cnt=T(300,430,"1 session",{fs:20,wt:700,fill:TXT});
W.sl=P("slow or crashing",300,490,{fs:15,icon:"x",...BADP});
/* 1 session sequence */
W.hA=P("agent",150,80,{fs:15,icon:"bot"});W.hS=P("server copy",450,80,{fs:15,icon:"plug",...PROC});
W.l1=LN(150,104,150,365);W.l2=LN(450,104,450,365);
const M=[[150,450,150,"initialize"],[450,150,205,"reply with session ID abc"],[150,450,260,"tools/call get_forecast + ID abc"],[450,150,315,"result"]];
W.msg=M.map(m=>{const g=G();const a=mk("line",{x1:m[0],y1:m[2],x2:m[1],y2:m[2],stroke:"#5c5248","stroke-width":2.2,"marker-end":"url(#ar)"},g);txt(g,300,m[2]-9,m[3],{fs:13,a:"middle",fill:TXT,wt:600});return g});
W.mem=panel(svg,40,395,520,160,"Server keeps for session abc","history");R(W.mem);
txt(W.mem,64,456,"what both sides agreed in initialize",{fs:14});txt(W.mem,64,490,"open streams and subscriptions",{fs:14});txt(W.mem,64,524,"usually held in this copy's memory",{fs:14,fill:MUTE});
/* 2 two copies */
W.agb=P("agent",70,300,{fs:15,icon:"bot"});W.lb=P("load balancer",225,300,{fs:15,icon:"split",...PROC});
W.cp=[["copy A",160],["copy B",300],["copy C",440]].map(c=>P(c[0],450,c[1],{fs:15,icon:"plug",...PROC}));
W.a2=[A(114,300,145,300)].concat([160,300,440].map(y=>A(305,300,398,y)));
W.kn=P("knows session abc",450,198,{fs:12.5,...GOODP});W.nk=P("404 unknown session",450,338,{fs:12.5,icon:"x",...BADP});
W.pk=R(dot(svg));
W.t2a=T(300,520,"A request that lands on copy B is rejected,",{fs:14});W.t2b=T(300,545,"so the agent must start over with initialize.",{fs:14});
/* 3 affinity */
W.rt=panel(svg,40,90,520,250,"Balancer routing table (example)","table-2");R(W.rt);
txt(W.rt,70,160,"session ID",{fs:12,fill:MUTE,wt:600});txt(W.rt,300,160,"goes to",{fs:12,fill:MUTE,wt:600});
W.rows=[["abc","copy A"],["def","copy B"],["ghi","copy C"]].map((r,i)=>{const g=mk("g",{},W.rt);const y=200+i*44;W.rt.appendChild(g);mk("rect",{x:56,y:y-18,width:488,height:36,rx:8,fill:["#dbe7ff","#e6f1dc","#fde9d6"][i],"fill-opacity":.8},g);txt(g,74,y+5,r[0],{fs:16,wt:700});txt(g,300,y+5,r[1],{fs:16,wt:700});return g});
W.down=P("copy A is down",455,200,{fs:12.5,icon:"x",...BADP});
W.hdr=T(300,362,"The balancer reads the session ID header on each request.",{fs:13});
W.g1=P("same copy every time: simple",300,405,{fs:14,icon:"check",...GOODP});W.g2=P("uneven load: busy copies cannot share",300,450,{fs:14,icon:"scale",...AMBP});W.g3=P("a copy dies: its sessions are lost",300,495,{fs:14,icon:"x",...BADP});
/* 4 shared store */
W.cs=[120,300,480].map((x,i)=>P("copy "+"ABC"[i],x,120,{fs:15,icon:"plug",...PROC}));
W.st=P("shared session store",300,330,{fs:17,icon:"database",w:230,fill:GREENBG,stroke:GOOD});
W.a4=[[120,140,235,308],[300,140,300,306],[480,140,365,308]].map(a=>A(...a));
W.t4a=T(300,405,"Any copy can read session abc from the store,",{fs:14});W.t4b=T(300,428,"so the balancer may pick any copy.",{fs:14});
W.c4a=P("cost: one extra lookup per request",300,480,{fs:14,icon:"timer",...AMBP});W.c4b=P("the store itself must scale too",300,522,{fs:14,icon:"database",...AMBP});
/* 5 load test */
W.lt=panel(svg,40,90,520,250,"Load test: p95 latency (example)","gauge");R(W.lt);
W.bars=[["1,000 sessions",40,GOOD],["10,000 sessions",45,GOOD],["50,000 sessions",110,"#d98a1c"],["100,000 sessions",215,BAD]].map((r,i)=>{const y=160+i*44;const g=mk("g",{},W.lt);txt(g,58,y+5,r[0],{fs:13,wt:700});mk("rect",{x:222,y:y-10,width:240,height:20,rx:6,fill:"#e8dfd2"},g);const f=mk("rect",{x:222,y:y-10,width:0,height:20,rx:6,fill:r[2]},g);const t=txt(g,540,y+5,"0 ms",{fs:14,wt:700,a:"end"});return{f,t,v:r[1]}});
W.t5=T(300,372,"p95: 95 of 100 requests are faster than this number.",{fs:13});
W.p5a=P("test many sessions open at once",300,420,{fs:14,icon:"users"});W.p5b=P("watch memory per session",300,462,{fs:14,icon:"gauge"});W.p5c=P("watch open connections and restarts",300,504,{fs:14,icon:"activity"});
/* 6 newer spec */
W.cl=G();box(W.cl,40,100,245,230);txt(W.cl,56,130,"2025 versions",{fs:14,wt:700});["initialize handshake","server may issue a session ID","next calls carry the ID","sticky routing or a store"].forEach((s,i)=>txt(W.cl,56,168+i*38,s,{fs:12.5}));
W.cr=G();box(W.cr,315,100,245,230);txt(W.cr,331,130,"2026-07-28 version",{fs:14,wt:700});["no handshake, no session ID","each request carries version","and client capabilities","any copy can answer"].forEach((s,i)=>txt(W.cr,331,168+i*38,s,{fs:12.5}));
W.n6a=P("app data still needs a store",300,385,{fs:14,icon:"database",...AMBP});W.n6b=T(300,425,"For example a shopping cart: you choose where it lives.",{fs:13});W.n6c=T(300,470,"Check which spec version your SDK and clients speak.",{fs:13,wt:600,fill:TXT});
/* 7 recap */
W.rp=panel(svg,40,90,520,360,"Scaling recipe","layers");R(W.rp);
W.rr=[["a session is memory on one copy","history"],["route by session ID (sticky)","route"],["or keep sessions in a shared store","database"],["load test many open sessions","gauge"]].map((r,i)=>P(r[0],300,170+i*66,{fs:15,icon:r[1],...(i==0?PROC:{})}));
W.rc=P("same weather server, now many copies",300,500,{fs:14,icon:"sparkles",...GOODP});
hid(REG);
}
const STEPS=[
tl=>{run(tl,[[W.ag[0],.2],[W.ag[1],.35],[W.ag[2],.5],[W.ag[3],.65],[W.sv,.9],[W.bl,1.6],[W.bar,1.6],[W.cnt,1.6],[W.sl,5.6]]);W.ar0.forEach((a,i)=>inn(tl,a,.8+i*.1));
tl.fromTo(W.fill,{attr:{width:20,fill:GOOD}},{attr:{width:430,fill:BAD},duration:3,ease:"power2.in"},2);count(tl,W.cnt.firstChild?W.cnt:W.cnt,1,10000,2,3,v=>Math.round(v).toLocaleString("en-US")+(v<1.5?" session":" sessions (example)"))},
tl=>{run(tl,[[W.hA,.2],[W.hS,.2],[W.l1,.4],[W.l2,.4],[W.msg[0],1],[W.msg[1],2.4],[W.msg[2],4.2],[W.msg[3],5.4],[W.mem,6.4]])},
tl=>{run(tl,[[W.agb,.2],[W.lb,.4],[W.cp[0],.6],[W.cp[1],.7],[W.cp[2],.8],[W.a2[0],.5],[W.a2[1],.9],[W.a2[2],1],[W.a2[3],1.1],[W.kn,3.4],[W.nk,6],[W.t2a,6.6],[W.t2b,7.2]]);
travel(tl,W.pk,70,300,225,300,1.6,.6);travel(tl,W.pk,225,300,450,160,2.3,.8);travel(tl,W.pk,70,300,225,300,4,.6);travel(tl,W.pk,225,300,450,300,4.7,.8)},
tl=>{run(tl,[[W.rt,.3],[W.rows[0],.9],[W.rows[1],1.4],[W.rows[2],1.9],[W.hdr,2.6],[W.g1,3.4],[W.g2,4.4],[W.down,5.4],[W.g3,5.6]])},
tl=>{run(tl,[[W.cs[0],.3],[W.cs[1],.4],[W.cs[2],.5],[W.st,.9],[W.a4[0],1.5],[W.a4[1],1.6],[W.a4[2],1.7],[W.t4a,2.6],[W.t4b,3],[W.c4a,4.4],[W.c4b,5.2]])},
tl=>{run(tl,[[W.lt,.3],[W.t5,4.2],[W.p5a,5],[W.p5b,5.6],[W.p5c,6.2]]);tl.set(W.bars.map(b=>b.f),{attr:{width:0}},0);W.bars.forEach((b,i)=>{const at=.9+i*.8;tl.to(b.f,{attr:{width:b.v},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.7,v=>Math.round(v)+" ms")});W.bars.forEach(b=>tl.set(b.t,{autoAlpha:1},0));tl.set(W.lt,{autoAlpha:1},0)},
tl=>{run(tl,[[W.cl,.3],[W.cr,1.6],[W.n6a,3.4],[W.n6b,3.8],[W.n6c,5]])},
tl=>{run(tl,[[W.rp,.3],[W.rr[0],.8],[W.rr[1],1.8],[W.rr[2],2.8],[W.rr[3],3.8],[W.rc,5]])}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens when many agents use one MCP server?",h:"One copy cannot serve everyone",b:`<p>Our running example is a weather <b>MCP server</b> with one tool, <b>get_forecast</b>. At first one copy of the server handles one agent.</p><p>Now thousands of agents connect. Each connection takes memory, so the single copy slows down and may crash.</p>`,k:"Use more copies of the server. But copies bring a new problem.",f:"Counts are examples; real capacity depends on your server."},
{t:"Sessions",tag:"STEP 1",q:"Why can't any copy answer any request?",h:"The server remembers a session",b:`<p>A <b>session</b> is the memory of one connection. In the 2025 versions of the Streamable HTTP transport, the server may hand out a <b>session ID</b> in the reply to initialize, and the agent sends it back with every later request.</p><p>The server keeps what was agreed, and often open streams, in memory.</p>`,k:"A stateful server ties a session ID to data held by one copy.",f:"The ID \"abc\" is an example. Sessions are optional in those versions; see step 6 for the newer spec."},
{t:"Two copies",tag:"STEP 2",q:"What breaks when we add copies?",h:"A load balancer may pick the wrong copy",b:`<p>A <b>load balancer</b> spreads requests across copies. Session abc was created on copy A.</p><p>If the next request lands on copy B, B has never heard of abc. It answers 404, and the agent must start over with initialize.</p>`,k:"A request must reach the copy that knows its session."},
{t:"Affinity",tag:"STEP 3",q:"How do we send a request to the right copy?",h:"Session affinity: stick to one copy",b:`<p><b>Session affinity</b> (sticky routing) means the balancer reads the session ID header and always sends that session to the same copy.</p><p>It is simple, but load can become uneven, and if a copy dies its sessions are lost.</p>`,k:"Sticky routing keeps a session on one copy, at the cost of balance and resilience."},
{t:"Shared store",tag:"STEP 4",q:"Can we avoid sticking?",h:"Keep sessions in a shared store",b:`<p>Instead, every copy saves session data in a shared <b>session store</b>, such as a database or cache. Any copy can load session abc.</p><p>The price is an extra lookup on each request, and the store must scale too.</p>`,k:"Move the memory out of the copy, so any copy can answer."},
{t:"Load test",tag:"STEP 5",q:"How do we know it holds up?",h:"Load test many sessions at once",b:`<p>Test with many sessions open at the same time, not only many quick requests. Watch memory per session, open connections and what happens when a copy restarts.</p><p>Measure <b>p95 latency</b>: the time that 95 of 100 requests beat.</p>`,k:"Sessions cost memory, so test them, not just requests.",f:"The bars are example numbers, not a benchmark."},
{t:"Newer spec",tag:"STEP 6",q:"Is this problem permanent?",h:"The 2026-07-28 spec removes protocol sessions",b:`<p>The MCP specification version 2026-07-28 removes the initialize handshake and the session ID. Each request carries the protocol version and client capabilities, so any copy can answer.</p><p>Data your own app keeps, like a cart, still needs a store you choose.</p>`,k:"Newer clients and servers make scaling simpler; older ones still need steps 3 or 4.",f:"From the 2026-07-28 changelog (stateless requests, no session ID). Check which version your SDK supports."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does the weather server serve thousands of agents?",h:"Many copies, with sessions handled",b:`<p>We run many copies of the weather server. Sessions are either routed stickily or kept in a shared store, or avoided with the newer spec.</p><p>A load test with many open sessions shows when to add more copies.</p>`,k:"Plan where session state lives, then load test it."}];
const LEARN=["Why one copy is not enough","What an MCP session is","Why a wrong copy returns 404","Session affinity","A shared session store","How to load test sessions","What the 2026-07-28 spec changes"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["Any copy must be able to find the session, by sticky routing or a shared store",1,"Right. The session data must be reachable from the copy that gets the request."],["Add copies and ignore sessions",0,"No. A copy that does not know the session returns 404."],["Run one big copy, because MCP cannot scale",0,"No. MCP servers scale out when session state is planned for."]];

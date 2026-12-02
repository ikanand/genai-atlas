/* Running example: an agent that needs tools from three MCP servers (tickets, wiki, payments). Roles, limits, log lines and timings are examples. */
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
/* 0 direct */
W.ag0=P("agent",75,300,{fs:15,icon:"bot"});
W.sv0=[["tickets server",140],["wiki server",300],["payments server",460]].map(s=>P(s[0],470,s[1],{fs:15,icon:"plug",...PROC}));
W.ar0=[140,300,460].map(y=>A(120,300,378,y));
W.tg0=[140,300,460].map(y=>P("own URL, own login",470,y+34,{fs:12.5,...AMBP}));
W.t0a=T(300,535,"Three URLs, three sign-ins, and nobody sees the whole picture.",{fs:13});
/* 1 gateway */
W.ag1=P("agent",65,300,{fs:15,icon:"bot"});W.gw=P("MCP gateway",235,300,{fs:16,icon:"shield-check",...PROC});
W.sv1=[["tickets server",140],["wiki server",300],["payments server",460]].map(s=>P(s[0],480,s[1],{fs:15,icon:"plug",...PROC}));
W.ar1=[A(108,300,166,300)].concat([140,300,460].map(y=>A(305,300,388,y)));
W.tg1=P("one URL, one sign-in",200,370,{fs:12.5,...GOODP});
W.t1a=T(300,535,"The agent knows one address. The gateway knows the servers.",{fs:13});
/* 2 auth */
W.pl=panel(svg,40,90,520,210,"Policy (example)","scale");R(W.pl);
const cx=[270,390,500],tools=["tickets.create","wiki.read","payments.refund"];
tools.forEach((t,i)=>txt(W.pl,cx[i],160,t,{fs:12,wt:600,fill:MUTE,a:"middle"}));
const roles=[["support agent",[1,1,0]],["finance agent",[0,1,1]]];
W.pl_r=roles.map((r,ri)=>{const y=205+ri*50;txt(W.pl,60,y+5,r[0],{fs:13.5,wt:700});return r[1].map((v,i)=>P(v?"yes":"no",cx[i],y,{fs:12,icon:v?"check":"x",...(v?GOODP:BADP)}))}).flat();
W.s1=P("1  check the token: who is this",300,345,{fs:14,icon:"key-round"});W.s2=P("2  check the policy: may they call this",300,390,{fs:14,icon:"scale"});
W.t2a=T(300,450,"Then the gateway calls the server with its own credential.",{fs:12.5});W.t2b=T(300,472,"It should not just forward the agent's token (see MCP security risks).",{fs:12.5});
/* 3 limits */
W.lm=panel(svg,40,90,520,240,"Calls in the last minute (limit 60, example)","gauge");R(W.lm);
W.lb=[["agent A",12,GOOD],["agent B",48,"#d98a1c"],["agent C",60,BAD]].map((r,i)=>{const y=160+i*52;const g=mk("g",{},W.lm);txt(g,60,y+5,r[0],{fs:14,wt:700});mk("rect",{x:170,y:y-11,width:300,height:22,rx:7,fill:"#e8dfd2"},g);const f=mk("rect",{x:170,y:y-11,width:0,height:22,rx:7,fill:r[2]},g);const t=txt(g,540,y+5,"0",{fs:16,wt:700,a:"end"});return{f,t,v:r[1]}});
W.rej=P("call 61 from agent C is rejected",300,375,{fs:14,icon:"x",...BADP});
W.t3a=T(300,420,"The gateway answers HTTP 429, the standard code for too many requests.",{fs:12.5});W.t3b=T(300,446,"Limits can be per user, per agent or per tool.",{fs:13});
/* 4 log */
W.lg=panel(svg,30,90,540,300,"Audit log (example)","activity");R(W.lg);
[["time",52],["who",132],["tool",215],["result",360],["latency",470]].forEach(c=>txt(W.lg,c[1],160,c[0],{fs:12,fill:MUTE,wt:600}));
W.lrows=[["10:02:11","agent A","tickets.create","allowed","120 ms",GOODP.stroke],["10:02:12","agent B","wiki.read","allowed","85 ms",GOODP.stroke],["10:02:15","agent A","payments.refund","denied","4 ms",BAD],["10:02:16","agent C","wiki.read","limited","2 ms","#b45309"]].map((r,i)=>{const y=200+i*42;const g=mk("g",{},W.lg);mk("rect",{x:42,y:y-17,width:516,height:34,rx:7,fill:i%2?"#f6efe3":"#fffaf3"},g);[52,132,215,360,470].forEach((x,k)=>txt(g,x,y+5,r[k],{fs:12.5,wt:k==3?700:500,fill:k==3?r[5]:TXT}));return g});
W.t4a=T(300,430,"Who called which tool, when, and what happened.",{fs:13.5});W.t4b=P("feeds dashboards and alerts",300,475,{fs:14,icon:"activity"});
/* 5 routing */
W.srv5=[["tickets",110],["wiki",300],["payments",490]].map(s=>P(s[0]+" server",s[1],70,{fs:13.5,icon:"plug",...PROC}));
W.tl5=[["create_ticket",110],["read_page",300],["refund",490]].map(s=>P(s[0],s[1],130,{fs:13}));
W.ar5=[110,300,490].map((x,i)=>A(x,150,[250,300,350][i],222));
W.gw5=P("MCP gateway",300,245,{fs:15,icon:"shield-check",...PROC});
W.mg=panel(svg,50,300,500,120,"One merged tool list for the agent","list");R(W.mg);
W.mgp=[["tickets_create",140],["wiki_read_page",300],["payments_refund",460]].map(s=>P(s[0],s[1],375,{fs:13,fill:GREENBG,stroke:GOOD}));
W.rt=P("a call to tickets_create goes to the tickets server",300,470,{fs:13,icon:"route"});
W.t5=T(300,515,"A prefix keeps tool names from clashing across servers.",{fs:12.5});
/* 6 recap */
W.ag6=P("agent calls create_ticket",300,50,{fs:14,icon:"bot"});
W.pn=panel(svg,60,95,480,335,"MCP gateway","shield-check");R(W.pn);
W.st6=[["1  sign-in: check the token","key-round"],["2  policy: may this role call it","scale"],["3  limit: under the quota","gauge"],["4  log: write the audit line","activity"],["5  route: pick the server","route"]].map((s,i)=>P(s[0],300,170+i*52,{fs:14,icon:s[1]}));
W.a6=[A(300,74,300,93),A(300,432,300,468)];W.sv6=P("tickets server",300,490,{fs:15,icon:"plug",...PROC});
W.pk=R(dot(svg));W.rc=P("one entry point, many rules",300,555,{fs:14,icon:"sparkles",...GOODP});
hid(REG);
}
const STEPS=[
tl=>{run(tl,[[W.ag0,.2],[W.sv0[0],.5],[W.sv0[1],.7],[W.sv0[2],.9],[W.ar0[0],1.2],[W.ar0[1],1.4],[W.ar0[2],1.6],[W.tg0[0],2.4],[W.tg0[1],2.8],[W.tg0[2],3.2],[W.t0a,4.4]])},
tl=>{run(tl,[[W.ag1,.2],[W.gw,.5],[W.sv1[0],.9],[W.sv1[1],1],[W.sv1[2],1.1],[W.ar1[0],1.4],[W.ar1[1],1.8],[W.ar1[2],1.9],[W.ar1[3],2],[W.tg1,3.2],[W.t1a,4.4]])},
tl=>{run(tl,[[W.pl,.3],...W.pl_r.map((p,i)=>[p,1+i*.35]),[W.s1,4],[W.s2,5],[W.t2a,6.2],[W.t2b,6.6]])},
tl=>{run(tl,[[W.lm,.3],[W.rej,5],[W.t3a,5.8],[W.t3b,6.4]]);tl.set(W.lb.flatMap(b=>[b.f]),{attr:{width:0}},0);W.lb.forEach((b,i)=>{const at=.9+i*1;tl.to(b.f,{attr:{width:b.v*5},duration:.8,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.8,v=>Math.round(v))})},
tl=>{run(tl,[[W.lg,.3],...W.lrows.map((r,i)=>[r,1+i*.9]),[W.t4a,5],[W.t4b,5.8]])},
tl=>{run(tl,[[W.srv5[0],.2],[W.srv5[1],.3],[W.srv5[2],.4],[W.tl5[0],.8],[W.tl5[1],.9],[W.tl5[2],1],[W.ar5[0],1.4],[W.ar5[1],1.5],[W.ar5[2],1.6],[W.gw5,2],[W.mg,3],...W.mgp.map((p,i)=>[p,3.6+i*.4]),[W.rt,5.6],[W.t5,6.4]])},
tl=>{run(tl,[[W.ag6,.2],[W.pn,.5],...W.st6.map((p,i)=>[p,1+i*.5]),[W.a6[0],.8],[W.a6[1],3.6],[W.sv6,3.8],[W.rc,6]]);travel(tl,W.pk,300,75,300,490,3.2,1.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What goes wrong when an agent talks to many MCP servers directly?",h:"Every server has its own door",b:`<p>Our agent needs a tickets server, a wiki server and a payments server. Each has its own address and its own sign-in.</p><p>Every team repeats the same security and logging work, and no one sees all the calls in one place.</p>`,k:"Direct connections multiply addresses, logins and blind spots."},
{t:"One entry",tag:"STEP 1",q:"Can we give the agent one door?",h:"A gateway is the single entry point",b:`<p>An <b>MCP gateway</b> is a proxy that sits in front of the servers. The agent connects to the gateway only.</p><p>The gateway knows where each server lives, so the agent needs one address and one sign-in.</p>`,k:"One door in front of many servers."},
{t:"Auth",tag:"STEP 2",q:"How does the gateway decide who may do what?",h:"Authentication and authorization",b:`<p><b>Authentication</b> checks who is calling, using the token on the request. <b>Authorization</b> checks a policy: may this role call this tool?</p><p>Here a support agent may create tickets but not refund payments.</p>`,k:"First who are you, then what are you allowed to do.",f:"Roles and tools are examples. The gateway should use its own credential toward each server, not forward the agent's token (covered in MCP security risks)."},
{t:"Limits",tag:"STEP 3",q:"What if one agent calls too often?",h:"Rate limits and quotas",b:`<p>A <b>rate limit</b> caps how many calls an identity may make in a time window. Agent C reached 60 calls in the last minute.</p><p>Call 61 is rejected with HTTP 429, so one runaway agent cannot starve the others.</p>`,k:"Limits protect the servers and the budget.",f:"The limit of 60 and the counts are examples. Real gateways let you choose them."},
{t:"Logs",tag:"STEP 4",q:"How do we see what happened?",h:"Logging and monitoring",b:`<p>Because every call passes through the gateway, it can write one <b>audit log</b> line per call: who, which tool, the result and the time taken.</p><p>Dashboards and alerts read these lines.</p>`,k:"One place to answer who did what.",f:"Log lines are examples. Take care not to log secrets from tool inputs."},
{t:"Routing",tag:"STEP 5",q:"How does a call reach the right server?",h:"Routing to many servers",b:`<p>The gateway can collect each server's tool list into one merged list for the agent, often with a prefix so names do not clash.</p><p>When the agent calls <b>tickets_create</b>, the gateway forwards it to the tickets server.</p>`,k:"The agent sees one list; the gateway does the forwarding.",f:"Merging and prefixes are common gateway features, not part of the MCP protocol. Products differ."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to one call now?",h:"One call, checked once",b:`<p>The agent calls create_ticket. The gateway checks the token, the policy and the limit, writes a log line and routes the call to the tickets server.</p><p>The three servers no longer repeat that work.</p>`,k:"Sign-in, policy, limits, logs and routing in one place."}];
const LEARN=["Why direct connections hurt","What a gateway is","Authentication and authorization","Rate limits","Audit logs","Routing to servers"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It puts sign-in, policy, limits, logs and routing for many servers in one place",1,"Right. Servers stay simple and the rules are consistent."],["It makes each tool run faster",0,"No. A gateway adds a hop; its value is control, not speed."],["It replaces the MCP servers",0,"No. The gateway forwards calls to the servers, which still do the work."]];

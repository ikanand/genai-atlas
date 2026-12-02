/* Running example: an agent asked "Where is order ord_1042?" and an existing Orders REST API. Names, IDs and results are examples. */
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
W.q=P("Where is order ord_1042?",300,55,{fs:15,icon:"message-square",...AMBP});
W.ag=P("agent",300,160,{fs:15,icon:"bot"});W.a0=A(300,78,300,138);
W.api=P("Orders REST API",300,335,{fs:15,icon:"globe",...PROC});
W.dx=R(arrow(svg,300,182,300,312,{stroke:BAD,dash:1}));W.nx=P("no tool list to read",450,250,{fs:13,icon:"x",...BADP});
W.t0a=T(300,420,"A REST API has URLs and HTTP verbs, not tools.",{fs:14,fill:TXT,wt:600});W.t0b=T(300,446,"The agent cannot discover what it can do,",{fs:13});W.t0c=T(300,468,"and custom code for every API is slow to write.",{fs:13});
/* 1 openapi */
W.oa=panel(svg,40,90,520,340,"OpenAPI document (excerpt)","file-text");R(W.oa);
W.oal=["paths:","  /orders/{id}:","    get:","      operationId: get_order","      summary: Get one order","      parameters: id (string)","  /orders:","    post:","      operationId: create_order"].map((s,i)=>{const t=txt(W.oa,64,150+i*30,s,{fs:13.5,wt:i==0||i==1||i==6?700:500,fill:(i==3||i==4||i==5)?"#1d4ed8":TXT});return t});
W.t1a=T(300,468,"OpenAPI is a standard file that lists every operation:",{fs:13});W.t1b=T(300,491,"its path, HTTP method, parameters and a short summary.",{fs:13});
/* 2 mapping */
W.lf=G();box(W.lf,30,100,240,210);txt(W.lf,46,132,"REST operation",{fs:14,wt:700});
[["GET /orders/{id}",182],["operationId: get_order",216],["summary: Get one order",250],["parameter: id (string)",284]].forEach(r=>txt(W.lf,46,r[1],r[0],{fs:12.5}));
W.rg=G();box(W.rg,330,100,240,210,{fill:"#eef5ff"});txt(W.rg,346,132,"MCP tool",{fs:14,wt:700});
[["one operation, one tool",182,MUTE],["name: get_order",216,TXT],["description: Get one order",250,TXT],["inputSchema: id string",284,TXT]].forEach(r=>txt(W.rg,346,r[1],r[0],{fs:12.5,fill:r[2]}));
W.ma=[212,246,280].map(y=>A(272,y,326,y));
W.t2a=P("the server turns each operation into a tool",300,365,{fs:14,icon:"wrench"});
W.t2b=T(300,412,"Some gateways and tools can generate this automatically",{fs:13});W.t2c=T(300,434,"from the OpenAPI file. Azure API Management is one example.",{fs:13});
/* 3 choose */
W.ch=panel(svg,40,90,520,340,"Which operations become tools? (example)","list");R(W.ch);
W.chr=[["GET /orders/{id}",1,"reads one order"],["GET /orders?customer=",1,"reads a list"],["POST /orders/{id}/cancel",1,"changes data: care"],["DELETE /orders/{id}",0,"too destructive"],["GET /health",0,"no use for an agent"],["POST /admin/reset",0,"admin only"]].map((r,i)=>{const y=165+i*42;const g=G();mk("rect",{x:50,y:y-18,width:500,height:36,rx:7,fill:r[1]?"#eef6e4":"#fdeee3","fill-opacity":.9},g);txt(g,60,y+5,r[0],{fs:12.5,wt:700});txt(g,420,y+5,r[2],{fs:12,fill:MUTE});g.appendChild(P(r[1]?"tool":"skip",345,y,{fs:12,icon:r[1]?"check":"x",...(r[1]?GOODP:BADP)}));return g});
W.t3a=T(300,462,"Every tool name and description is sent to the model,",{fs:13});W.t3b=T(300,485,"so fewer, well chosen tools work better.",{fs:13});
/* 4 descriptions */
W.bf=panel(svg,40,90,520,150,"Before: vague","x",{head:"#fde9d6"});R(W.bf);
txt(W.bf,60,170,"name: get_order",{fs:13});txt(W.bf,60,198,"description: Gets order",{fs:13});txt(W.bf,60,226,"id: (no description)",{fs:13,fill:MUTE});
W.af=panel(svg,40,270,520,210,"After: clear","check",{head:"#cfe5b4"});R(W.af);
txt(W.af,60,348,"description:",{fs:13,wt:700});txt(W.af,60,372,"Look up one order by its ID. Returns status, items",{fs:12.5});txt(W.af,60,394,"and total. Use it before cancelling an order.",{fs:12.5});
txt(W.af,60,428,"id:",{fs:13,wt:700});txt(W.af,60,452,"Order ID from the receipt, like ord_1042 (example)",{fs:12.5});
W.t4=T(300,515,"The model reads these words to decide when to call a tool.",{fs:13});
/* 5 flow */
W.h=[["agent",80,"bot",""],["MCP server",300,"plug",PROC],["Orders API",520,"globe",PROC]].map(h=>P(h[0],h[1],62,{fs:14,icon:h[2],...(h[3]||{})}));
W.ln=[80,300,520].map(x=>LN(x,88,x,400));
const MS=[[80,300,130,"tools/call get_order","id = ord_1042"],[300,520,205,"GET /orders/ord_1042",""],[520,300,280,"JSON reply","shipped, 3 items"],[300,80,355,"tool result","shipped, 3 items"]];
W.ms=MS.map(m=>{const g=G();const mx=(m[0]+m[1])/2;mk("line",{x1:m[0],y1:m[2],x2:m[1],y2:m[2],stroke:"#5c5248","stroke-width":2.2,"marker-end":"url(#ar)"},g);txt(g,mx,m[2]-9,m[3],{fs:12.5,a:"middle",fill:TXT,wt:600});if(m[4])txt(g,mx,m[2]+20,m[4],{fs:12,a:"middle",fill:MUTE});return g});
W.t5a=T(300,440,"The server calls the API with its own credentials,",{fs:13});W.t5b=T(300,462,"and should check the input before it sends it.",{fs:13});
/* 6 recap */
W.q6=P("Where is order ord_1042?",300,45,{fs:14,icon:"message-square",...AMBP});
W.p6=panel(svg,40,95,520,260,"Orders API as MCP tools","plug");R(W.p6);
W.tp6=[["get_order","look up one order"],["list_orders","list a customer's orders"],["cancel_order","cancel (writes data)"]].map((r,i)=>{const g=G();const y=165+i*52;mk("rect",{x:56,y:y-20,width:488,height:40,rx:8,fill:"#eef6e4"},g);txt(g,72,y+5,r[0],{fs:14,wt:700});txt(g,230,y+5,r[1],{fs:13,fill:MUTE});return g});
W.t6=T(300,335,"3 of the 6 operations became tools",{fs:13});
W.a6=[A(300,68,300,93),A(300,357,300,415)];
W.an=P("Order ord_1042: shipped, 3 items (example)",300,445,{fs:14,icon:"circle-check",...GOODP});
hid(REG);
}
const STEPS=[
tl=>{run(tl,[[W.q,.2],[W.a0,.6],[W.ag,.8],[W.api,1.4],[W.dx,2.2],[W.nx,2.8],[W.t0a,4],[W.t0b,4.8],[W.t0c,5.4]])},
tl=>{run(tl,[[W.oa,.3],...W.oal.map((t,i)=>[t,.9+i*.45]),[W.t1a,5.6],[W.t1b,6.2]])},
tl=>{run(tl,[[W.lf,.3],[W.rg,2.6],...W.ma.map((a,i)=>[a,3+i*.7]),[W.t2a,5.4],[W.t2b,6.2],[W.t2c,6.6]])},
tl=>{run(tl,[[W.ch,.3],...W.chr.map((r,i)=>[r,.9+i*.6]),[W.t3a,5.2],[W.t3b,5.8]])},
tl=>{run(tl,[[W.bf,.3],[W.af,3],[W.t4,5.6]])},
tl=>{run(tl,[...W.h.map((p,i)=>[p,.2+i*.1]),...W.ln.map(l=>[l,.5]),...W.ms.map((m,i)=>[m,1+i*1.4]),[W.t5a,6.6],[W.t5b,7.2]])},
tl=>{run(tl,[[W.q6,.2],[W.a6[0],.5],[W.p6,.8],...W.tp6.map((r,i)=>[r,1.4+i*.5]),[W.t6,3.2],[W.a6[1],3.8],[W.an,4.4]])}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How can an agent use an API that already exists?",h:"A REST API is not a tool list",b:`<p>Our agent is asked <b>"Where is order ord_1042?"</b>. The answer sits behind the company's Orders <b>REST API</b>, which has URLs and HTTP verbs such as GET.</p><p>The agent cannot ask the API what it can do, and writing custom code for every API takes time.</p>`,k:"Agents expect a list of tools, not a pile of URLs."},
{t:"OpenAPI",tag:"STEP 1",q:"Does the API describe itself anywhere?",h:"Most APIs already have an OpenAPI file",b:`<p><b>OpenAPI</b> is a standard file format that describes a REST API. It lists each operation with its path, HTTP method, parameters and a short summary.</p><p>That is almost the information a tool needs.</p>`,k:"The API's description file is the raw material for tools.",f:"The excerpt is simplified and the API is an example."},
{t:"To tools",tag:"STEP 2",q:"How does an operation become a tool?",h:"One operation becomes one tool",b:`<p>An MCP <b>tool</b> has a name, a description and an input schema (covered in Server features). Each piece comes from the operation: its ID, its summary and its parameters.</p><p>The server publishes the result in its tool list, and calls the API when the tool is called.</p>`,k:"Operation ID is the name, summary the description, parameters the input schema.",f:"Some gateways and tools generate this automatically; Azure API Management is one example. Check what yours supports."},
{t:"Choose",tag:"STEP 3",q:"Should every operation become a tool?",h:"Expose only the useful and safe ones",b:`<p>Not every operation belongs to an agent. Skip destructive ones, admin ones, and ones with no use for an agent, like a health check.</p><p>Fewer tools also means less text for the model to read and fewer wrong choices.</p>`,k:"Choose operations on purpose; do not export them all.",f:"Which operations to keep is a design choice for your API. The examples here are ours."},
{t:"Describe",tag:"STEP 4",q:"How does the model know when to use a tool?",h:"Write descriptions for the model",b:`<p>The model decides from the words only. "Gets order" is vague. A clear description says what it returns and when to use it.</p><p>Describe each parameter too, with an example value.</p>`,k:"Tool names and descriptions are prompts. Write them carefully.",f:"Based on guidance in Anthropic's engineering post on writing tools for agents."},
{t:"A call",tag:"STEP 5",q:"What happens when the agent calls the tool?",h:"The server translates the call",b:`<p>The agent sends <b>tools/call</b> with the tool name and the ID. The server turns it into <b>GET /orders/ord_1042</b>, using its own API credentials.</p><p>It passes the JSON reply back as the tool result.</p>`,k:"MCP call in, REST call out, REST reply back as a tool result.",f:"The reply \"shipped, 3 items\" is an example."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did the agent answer the question?",h:"Existing API, three clear tools",b:`<p>We turned 3 of the 6 operations into tools with clear descriptions. The agent called <b>get_order</b> for ord_1042.</p><p>It answered the user, and the Orders API did not change.</p>`,k:"Wrap the API you have; pick, describe and guard the tools."}];
const LEARN=["Why a REST API is not enough for an agent","What OpenAPI describes","How an operation maps to a tool","Which operations to expose","How to write tool descriptions","How a tool call becomes a REST call"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Pick the useful, safe operations and write clear names and descriptions",1,"Right. The model chooses tools from those words, so they matter."],["Turn every operation into a tool, including admin ones",0,"No. That adds risk and gives the model too many choices."],["Keep the API as is; agents will guess the URLs",0,"No. An agent has no way to discover or safely call URLs it was not told about."]];

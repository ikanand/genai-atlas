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
/* Running example: the gateway in front of the tickets, wiki and payments servers (from MCP gateway). Latency numbers are example values, not measurements. */
const DIRECT=120,HOP=15,CALLS=5;
function buildWorld(){resetWorld();GS=[];
/* 0 problem */
let g=mkG();GS.push(g);
P(g,"agent",300,40,{fs:14,icon:"bot",...DK,w:110});arrow(g,300,62,300,92);
P(g,"gateway",300,114,{fs:14,icon:"shield",...BLUEP,w:140});
arrow(g,240,134,110,184);arrow(g,300,136,300,184);arrow(g,360,134,490,184);
[["tickets",110],["wiki",300],["payments",490]].forEach(([n,x])=>P(g,n,x,206,{fs:13,icon:"server",...GOODP,w:n.length*8+30}));
const c=card(g,30,250,540,150);txt(c,48,280,"The gateway solved sign-in, limits and logs. But:",{fs:14,wt:700});["- Does it pass everything the servers offer?","- How much time does the extra hop add?","- What about sessions and long streams?","- What if we want to switch gateways?"].forEach((s,i)=>txt(c,48,308+i*22,s,{fs:13.5}));
note(g,300,440,["Before adopting a gateway, know its limits. Four to check."],{fs:14});
/* 1 coverage */
g=mkG();GS.push(g);
const c1=card(g,30,40,540,200);txt(c1,48,68,"MCP servers can offer three kinds of feature",{fs:14,wt:700});
[["tools","wrench","actions the model can call",GOODP],["resources","file-text","data the app can read",AMBP],["prompts","message-square","ready-made prompt templates",BLUEP]].forEach(([n,ic,d,o],i)=>{const y=108+i*44;P(g,n,130,y,{fs:13,icon:ic,...o,w:100});txt(g,230,y+5,d,{fs:13.5});});
const c1b=card(g,30,260,540,100);txt(c1b,48,288,"Some gateways pass only tools",{fs:14,wt:700,fill:BAD});txt(c1b,48,316,"Resources and prompts may be missing or limited.",{fs:13.5});txt(c1b,48,340,"Check each feature your servers use.",{fs:13.5});
note(g,300,410,["Server features were covered in Server features."],{fs:13});
/* 2 latency */
g=mkG();GS.push(g);
const c2=card(g,30,40,540,250);txt(c2,48,68,"One tool call, then five in a row (example ms)",{fs:14,wt:700});
bars(g,48,116,510,[["direct x1",DIRECT/(DIRECT*CALLS+HOP*CALLS),"#1d4ed8",DIRECT+" ms"],["gateway x1",(DIRECT+HOP)/(DIRECT*CALLS+HOP*CALLS),"#b4561c",(DIRECT+HOP)+" ms"],["direct x"+CALLS,DIRECT*CALLS/(DIRECT*CALLS+HOP*CALLS),"#1d4ed8",(DIRECT*CALLS)+" ms"],["gateway x"+CALLS,1,"#b4561c",((DIRECT+HOP)*CALLS)+" ms"]],{lw:120,gap:40});
txt(g,48,268,"Each call pays the extra hop: +"+HOP+" ms x "+CALLS+" = +"+(HOP*CALLS)+" ms.",{fs:13,wt:700});
note(g,300,340,["Example numbers only. Measure your own: policy checks,","logging and TLS all add time at the gateway."],{fs:13.5});
/* 3 sessions */
g=mkG();GS.push(g);
lane(g,100,40,250,"Agent","bot",DK);lane(g,300,40,250,"Gateway","shield",BLUEP);lane(g,500,40,250,"Server","server",GOODP);
msg(g,100,300,100,"request");msg(g,300,500,150,"forward + session",{fs:12.5});msg(g,500,100,210,"long stream of events",{fs:12.5,sub:"held open through the gateway"});
note(g,300,290,["The gateway must keep session state, or route to the right","server copy, and keep long streams open. Idle timeouts","in the path can cut a stream."],{fs:13.5});
note(g,300,370,["Revision 2026-07-28 removes protocol sessions, which eases this."],{fs:13});
/* 4 lock-in */
g=mkG();GS.push(g);
let c4=card(g,30,40,260,200);txt(c4,48,68,"Portable",{fs:14,wt:700,fill:GOOD});["standard MCP on both sides","policies written down in","plain words and tests","export of config and logs"].forEach((s,i)=>txt(c4,48,102+i*24,s,{fs:13}));
c4=card(g,310,40,260,200);txt(c4,328,68,"Locked in",{fs:14,wt:700,fill:BAD});["a policy language only","one product reads","features you cannot copy","no way to export logs"].forEach((s,i)=>txt(c4,328,102+i*24,s,{fs:13}));
note(g,300,300,["Gateway features are product-specific, not part of MCP.","Keep an exit plan: know what you would move and how."],{fs:13.5});
/* 5 decide */
g=mkG();GS.push(g);
const c5=card(g,30,40,540,270);txt(c5,48,68,"Do we need a gateway? (rule of thumb)",{fs:14,wt:700});
[["Many servers, many teams","yes",GOOD],["Central security and audit needed","yes",GOOD],["One server, one team","probably not",BAD],["Needs resources and prompts everywhere","check coverage","#b4561c"]].forEach(([q,a,col],i)=>{const y=112+i*48;txt(g,48,y,q,{fs:13.5,wt:600});txt(g,552,y,a,{fs:13.5,wt:700,a:"end",fill:col})});
note(g,300,360,["A gateway is a trade: central control against","extra hop, limits and a dependency."],{fs:14});
/* 6 solved */
g=mkG();GS.push(g);
const c6=card(g,30,40,540,280);txt(c6,48,68,"Our adoption checklist",{fs:14,wt:700});
[["Coverage","test every feature our servers use"],["Latency","measure p95 with and without it"],["Sessions","test streams, timeouts, restarts"],["Exit plan","keep policies and config portable"]].forEach(([a,b],i)=>{const y=108+i*50;P(g,String(i+1),66,y-4,{fs:13,w:16,...GOODP});txt(g,100,y,a,{fs:14,wt:700});txt(g,100,y+22,b,{fs:13,fill:MUTE})});
note(g,300,360,["We still use the gateway, now knowing what it does not cover."],{fs:14});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Is a gateway free of downsides?",h:"The gateway has limits too",b:`<p>Our gateway sits in front of the tickets, wiki and payments servers. It gave us one sign-in, limits and logs.</p><p>Before we rely on it, we check four things: coverage, delay, sessions and lock-in.</p>`,k:"Every proxy has trade-offs.",f:"Same setup as in MCP gateway."},
{t:"Coverage",tag:"STEP 1",q:"Does it pass everything a server offers?",h:"Feature coverage",b:`<p>A server can offer <b>tools</b>, <b>resources</b> and <b>prompts</b>. A gateway may support only some of them.</p><p>For example, Microsoft's docs say API Management supports tools but not resources or prompts for REST APIs exposed as MCP servers.</p>`,k:"Check each feature your servers use against the gateway.",f:"Product features change and its own pages differ by server type; verify in the current docs. Product named only as an example."},
{t:"Latency",tag:"STEP 2",q:"What does the extra hop cost in time?",h:"Added latency",b:`<p>Every call now goes agent to gateway to server. Say the hop adds ${HOP} ms.</p><p>One call costs ${HOP} ms more. Five calls in a row cost ${HOP*CALLS} ms more.</p>`,k:"A hop is small once and large in long chains.",f:"All millisecond values are example numbers, not measurements."},
{t:"Sessions",tag:"STEP 3",q:"What about connections that stay open?",h:"Session handling",b:`<p>Some servers keep a session, and some replies stream for a while. The gateway must keep session state or route to the right copy, and hold streams open.</p><p>Idle timeouts along the path can cut a stream.</p>`,k:"A proxy must carry state and streams, not only single calls.",f:"Revision 2026-07-28 removes protocol sessions (covered in Scaling MCP)."},
{t:"Lock-in",tag:"STEP 4",q:"Can we change gateways later?",h:"Vendor lock-in",b:`<p>The protocol is standard, but gateway policies, settings and extra features are product-specific.</p><p>Write down policies in plain words, keep tests, and know how to export configuration and logs.</p>`,k:"Plan the exit before you commit."},
{t:"Deciding",tag:"STEP 5",q:"So do we need one?",h:"A trade, not a default",b:`<p>Many servers and many teams, or a need for central security and audit, favour a gateway.</p><p>One server and one team may not need it.</p>`,k:"Control against an extra hop and a dependency.",f:"A rule of thumb."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What do we do before adopting one?",h:"A checklist",b:`<p>Test every feature our servers use, measure latency with and without the gateway, test streams and restarts, and keep an exit plan.</p><p>We keep the gateway, knowing its limits.</p>`,k:"Adopt a gateway with open eyes."}];
const LEARN=["Why check gateway limits","Feature coverage","Latency","Sessions and streams","Lock-in","When a gateway pays off"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Some gateways pass only part of what a server offers",1,"Right. Check coverage of tools, resources and prompts."],["A gateway adds no delay",0,"It adds an extra hop. Measure it."],["Gateway policies always move easily to another product",0,"They are often product-specific. Plan an exit."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*.4));});

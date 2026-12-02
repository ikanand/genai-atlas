/* Running example: three AI apps that all want to use the same calendar tool. App and tool names are examples. */
const APPS=[["Chat app","message-square",190],["Code editor","code",310],["Agent app","bot",430]];
const TOOLS=[["Calendar","calendar",130],["Files","folder",250],["Database","database",370],["Tickets","ticket",490]];
function buildWorld(){resetWorld();
W.apps=APPS.map(a=>{const g=pill(svg,a[0],{fs:15,icon:a[1],fill:AMBER,stroke:"#b4561c"});S(g,{x:100,y:a[2]});return g});
W.tools=TOOLS.map(t=>{const g=pill(svg,t[0],{fs:15,icon:t[1],fill:GREENBG,stroke:GOOD});S(g,{x:500,y:t[2]});return g});
/* custom connectors: every app to every tool */
W.lines=[];APPS.forEach((a,i)=>TOOLS.forEach((t,j)=>{const l=mk("line",{x1:165,y1:a[2],x2:435,y2:t[2],stroke:BAD,"stroke-width":2,"stroke-opacity":.75},svg);l.j=j;W.lines.push(l)}));
W.cnt=mk("g",{},svg);txt(W.cnt,300,556,"custom connectors to build:",{fs:14,fill:MUTE,a:"end"});W.cn=txt(W.cnt,312,558,"9",{fs:26,wt:700,fill:BAD});
W.t0=txt(svg,300,70,"Every app needs its own code for every tool",{fs:14,fill:MUTE,a:"middle",wt:600});
W.t1=txt(svg,300,70,"A new tool means new code in every app",{fs:14,fill:MUTE,a:"middle",wt:600});
/* MCP hub */
W.hub=mk("g",{},svg);box(W.hub,250,100,100,420,{fill:BLUE});txt(W.hub,300,300,"MCP",{fs:24,wt:700,a:"middle"});txt(W.hub,300,328,"one shared",{fs:12.5,fill:MUTE,a:"middle"});txt(W.hub,300,346,"language",{fs:12.5,fill:MUTE,a:"middle"});
W.l2=[];APPS.forEach(a=>W.l2.push(mk("line",{x1:165,y1:a[2],x2:250,y2:a[2],stroke:GOOD,"stroke-width":2.5},svg)));TOOLS.forEach(t=>W.l2.push(mk("line",{x1:350,y1:t[2],x2:435,y2:t[2],stroke:GOOD,"stroke-width":2.5},svg)));
W.t2=txt(svg,300,70,"Each app and each tool learns the shared language once",{fs:14,fill:MUTE,a:"middle",wt:600});
W.cnt2=mk("g",{},svg);txt(W.cnt2,300,556,"MCP adapters to build: 3 + 4 =",{fs:14,fill:MUTE,a:"end"});txt(W.cnt2,312,558,"7",{fs:26,wt:700,fill:GOOD});
/* step 3: one server, many clients */
W.srv=pill(svg,"Calendar MCP server",{fs:15,icon:"plug",fill:GREENBG,stroke:GOOD});S(W.srv,{x:460,y:310});
W.l3=APPS.map(a=>mk("line",{x1:165,y1:a[2],x2:360,y2:310,stroke:GOOD,"stroke-width":2.5},svg));
W.pk=[0,1,2].map(()=>dot(svg,7));
W.n3=txt(svg,300,500,"Written once, used by all three apps",{fs:15,wt:700,a:"middle"});W.n3b=txt(svg,300,526,"A fourth app only needs to speak MCP",{fs:13,fill:MUTE,a:"middle"});
/* step 4: open spec */
W.sp=panel(svg,60,90,480,300,"The specification: dated revisions","file-text");
const REV=[["2024-11-05","first public revision"],["2025-03-26","later revision"],["2025-06-18","later revision"],["2025-11-25","later revision"],["2026-07-28","newest listed here"]];
W.rv=REV.map((r,i)=>{const g=mk("g",{},svg);const y=160+i*48;mk("rect",{x:76,y:y-20,width:448,height:38,rx:8,fill:i==4?"#cfe5b4":"#f3ead9"},g);txt(g,92,y+5,r[0],{fs:16,wt:700});txt(g,230,y+5,r[1],{fs:14,fill:MUTE});return g});
W.sdk=pill(svg,"SDKs: TypeScript, Python, Java, Go, C#, Ruby",{fs:13,icon:"package",fill:PAPER});S(W.sdk,{x:300,y:440});
W.n4=txt(svg,300,485,"Anyone can read it and build to it. No single app owns it.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 5: where it sits */
const chain=[["Model","brain",70,DARK,"#fffaf3"],["AI app","bot",220,AMBER,TXT],["MCP","plug",360,BLUE,TXT],["Calendar","calendar",505,GREENBG,TXT]];
W.ch=chain.map(c=>{const g=pill(svg,c[0],{fs:15,icon:c[1],fill:c[3],tc:c[4],ic:c[4]==TXT?TXT:"#fffaf3"});S(g,{x:c[2],y:250});return g});
W.cl=[0,1,2].map(i=>arrow(svg,chain[i][2]+W.ch[i].pw/2+4,250,chain[i+1][2]-W.ch[i+1].pw/2-4,250));
W.m1=txt(svg,300,340,"The model decides which tool it wants.",{fs:14,wt:600,a:"middle"});
W.m2=txt(svg,300,368,"The app carries the request out, using MCP to talk to the tool.",{fs:14,wt:600,a:"middle"});
W.m3=txt(svg,300,410,"MCP is not a model and not a prompt format.",{fs:13,fill:MUTE,a:"middle"});W.m4=txt(svg,300,432,"It is the connection between app and tool.",{fs:13,fill:MUTE,a:"middle"});
/* recap */
W.rc=pill(svg,"12 custom connectors became 7 MCP adapters",{fs:14,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rc,{x:300,y:556});
W.rc2=txt(svg,300,50,"A new app adds 1 adapter, a new tool adds 1 adapter",{fs:14,wt:600,a:"middle"});
hid(W.apps,W.tools,W.lines,W.cnt,W.t0,W.t1,W.hub,W.l2,W.t2,W.cnt2,W.srv,W.l3,W.pk,W.n3,W.n3b,W.sp,W.rv,W.sdk,W.n4,W.ch,W.cl,W.m1,W.m2,W.m3,W.m4,W.rc,W.rc2);
S(W.tools[3],{autoAlpha:0})}
const STEPS=[
tl=>{W.apps.forEach((g,i)=>inn(tl,g,.3+i*.2,{x:100,y0:APPS[i][2]}));[0,1,2].forEach(i=>inn(tl,W.tools[i],.9+i*.2,{x:500,y0:TOOLS[i][2]}));
inn(tl,W.t0,.4);W.lines.filter(l=>l.j<3).forEach((l,k)=>tl.to(l,{autoAlpha:.75,duration:.3},1.8+k*.2));inn(tl,W.cnt,3.8,{y0:0});count(tl,W.cn,0,9,3.9,.8,v=>Math.round(v))},
tl=>{out(tl,[W.t0],0);inn(tl,W.t1,.2);inn(tl,W.tools[3],.4,{x:500,y0:490});W.lines.filter(l=>l.j==3).forEach((l,k)=>tl.to(l,{autoAlpha:.75,duration:.3},1.2+k*.25));count(tl,W.cn,9,12,1.2,.9,v=>Math.round(v))},
tl=>{out(tl,[...W.lines,W.t1,W.cnt],0,.5);tl.to(W.hub,{autoAlpha:1,duration:.5},.6);W.l2.forEach((l,i)=>tl.to(l,{autoAlpha:1,duration:.3},1.2+i*.15));inn(tl,W.t2,.6);inn(tl,W.cnt2,2.8,{y0:0})},
tl=>{out(tl,[W.hub,...W.l2,W.t2,W.cnt2,W.tools[1],W.tools[2],W.tools[3]],0,.5);out(tl,[W.tools[0]],0,.2);
inn(tl,W.srv,.7,{x:460,y0:310});W.l3.forEach((l,i)=>tl.to(l,{autoAlpha:1,duration:.3},1.3+i*.2));W.pk.forEach((p,i)=>travel(tl,p,165,APPS[i][2],360,310,2.2+i*.7,.8));inn(tl,W.n3,4.8,{y0:0});inn(tl,W.n3b,5.3,{y0:0})},
tl=>{out(tl,[...W.apps,W.srv,...W.l3,W.n3,W.n3b],0,.4);tl.to(W.sp,{autoAlpha:1,duration:.5},.6);W.rv.forEach((g,i)=>inn(tl,g,1+i*.4));inn(tl,W.sdk,3.5,{x:300,y0:440});inn(tl,W.n4,4.2)},
tl=>{out(tl,[W.sp,...W.rv,W.sdk,W.n4],0,.4);W.ch.forEach((g,i)=>inn(tl,g,.5+i*.35,{x:[70,220,360,505][i],y0:250}));W.cl.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.3},1.0+i*.35));inn(tl,W.m1,2.4);inn(tl,W.m2,3.2);inn(tl,W.m3,4.4);inn(tl,W.m4,4.8)},
tl=>{out(tl,[...W.ch,...W.cl,W.m1,W.m2,W.m3,W.m4],0,.4);APPS.forEach((a,i)=>{tl.to(W.apps[i],{autoAlpha:1,duration:.4},.6)});TOOLS.forEach((t,i)=>tl.to(W.tools[i],{autoAlpha:1,duration:.4},.6));tl.to(W.hub,{autoAlpha:1,duration:.5},.8);W.l2.forEach(l=>tl.to(l,{autoAlpha:1,duration:.3},1.2));inn(tl,W.rc2,1.8,{y0:0});inn(tl,W.rc,2.8,{x:300,y0:556})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does every AI app need its own code for every tool?",h:"Every app needs its own connector to every tool",b:`<p>Take three AI apps, say a chat app, a code editor and an agent app. All three want to use the same tools, like a calendar.</p><p>Today each app needs its own <b>connector</b>, which is custom code that lets one app talk to one tool. Three apps and three tools means 9 connectors.</p>`,k:"Without a shared standard, every app-and-tool pair needs its own code.",f:"The apps and tools shown are examples."},
{t:"N times M",tag:"STEP 1",q:"What happens when one more tool arrives?",h:"The work multiplies",b:`<p>A fourth tool appears, a ticket system. Now every app needs a new connector for it, so we go from 9 to 12.</p><p>With N apps and M tools you build N × M connectors, and every tool is written again for every app.</p>`,k:"N apps and M tools mean N × M custom connectors.",f:"Counts are for this example: 3 apps and 4 tools."},
{t:"Shared language",tag:"STEP 2",q:"How can the work stop multiplying?",h:"Agree on one shared language",b:`<p>Instead of one language per pair, everyone agrees on one. That standard is the <b>Model Context Protocol</b>, or <b>MCP</b>: a set of rules for how an AI app asks a tool to do something.</p><p>Each app learns MCP once, each tool learns MCP once. That is 3 + 4 = 7 pieces, not 12.</p>`,k:"With a shared protocol the work adds up (N + M) instead of multiplying (N × M)."},
{t:"One server",tag:"STEP 3",q:"What does a tool builder write?",h:"Write the server once, every app can use it",b:`<p>The tool side of MCP is called an <b>MCP server</b>: a small program that offers a tool, like the calendar, in MCP's language.</p><p>The calendar server is written once. The chat app, the code editor and the agent app can all connect to it. Who is who is covered in the next lesson.</p>`,k:"One MCP server works with every app that speaks MCP."},
{t:"Open spec",tag:"STEP 4",q:"Who decides what MCP says?",h:"It is an open specification",b:`<p>MCP is written down in a public <b>specification</b>, the document that says exactly how messages look and what each side must do. Anthropic introduced it in November 2024, and anyone can build to it.</p><p>The spec changes over time, so each revision is named by a date. Ready-made SDKs (code libraries) exist for several languages.</p>`,k:"MCP is an open, dated specification, not one company's private API.",f:"Revision dates come from the official spec site. Check the current revision before you build."},
{t:"Where it sits",tag:"STEP 5",q:"Does MCP replace tool calling?",h:"MCP is the link between app and tool",b:`<p>No. The model still decides that it wants a tool, as in "How tool calling works". MCP is how the app then reaches that tool.</p><p>So MCP is not a model and not a prompt format. It is the connection between app and tool.</p>`,k:"The model chooses a tool; MCP is how the app talks to it."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did we gain for our three apps?",h:"12 connectors became 7 adapters",b:`<p>Three apps and four tools needed 12 custom connectors. With MCP each app and each tool speaks the shared language once, which is 7 pieces.</p><p>A new app adds one piece. A new tool adds one piece.</p>`,k:"MCP turns N × M integrations into N + M.",f:"Real integrations still need care for security and quality; MCP removes the repeated glue, not all the work."}];
const LEARN=["The N × M integration problem","Why a shared protocol helps","What an MCP server is","That MCP is an open, dated spec","Where MCP sits next to tool calling"];
const LMAP=[0,1,2,3,4,5,5];
const MQ=[["It turns N × M custom connectors into N + M adapters",1,"Right. Each app and each tool learns the shared language once."],["It makes the model smarter at choosing tools",0,"No. The model still chooses tools; MCP is the link between the app and the tool."],["It replaces the need for any tool code",0,"No. Someone still writes the server; it just only needs writing once."]];

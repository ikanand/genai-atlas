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
/* Running example: a small notes server with one tool, search_notes. The code is simplified pseudo-code in the style of an official SDK; notes and results are made up. */
function buildWorld(){resetWorld();GS=[];
/* 0 problem */
let g=mkG();GS.push(g);
P(g,"assistant",100,44,{fs:14,icon:"bot",...DK});P(g,"our notes database",480,44,{fs:13.5,icon:"database",...GOODP});txt(g,290,50,"no link",{fs:12.5,fill:BAD,a:"middle",wt:700});
let c=card(g,30,100,540,120);txt(c,48,128,"User: \"Find my notes about the Berlin trip.\"",{fs:14,wt:700});txt(c,48,162,"The assistant has no tool for our notes.",{fs:13.5});txt(c,48,188,"It can only guess from what it was trained on.",{fs:13.5,fill:BAD});
note(g,300,280,["We build an MCP server that offers a tool called","search_notes. Any MCP client can then use it."],{fs:14});
note(g,300,350,["(Code and notes here are simplified examples.)"],{fs:12.5});
/* 1 SDK */
g=mkG();GS.push(g);
c=card(g,30,40,540,230);txt(c,48,68,"With an official SDK (pseudo-code)",{fs:14,wt:700,fill:"#1d4ed8"});
[["server = new_server(\"notes\")",0,"#7c3aed"],["",0],["@server.tool",0,"#b4561c"],["def search_notes(query: text, limit: number = 5):",0],["    \"\"\"Find notes that contain the query.\"\"\"",0,MUTE],["    return db.search(query, limit)",0],["",0],["server.run(transport)",0,"#7c3aed"]].forEach(([s,_,col],i)=>txt(c,48,102+i*22,s,{fs:13,fill:col||TXT,wt:600}));
note(g,300,320,["An SDK handles the protocol for you: messages, the handshake,","and listing tools. You write ordinary functions.","Official SDKs exist for several languages, such as Python and TypeScript."],{fs:13.5});
/* 2 names descriptions schemas */
g=mkG();GS.push(g);
c=card(g,30,40,260,170);txt(c,48,68,"What the SDK sends",{fs:14,wt:700});txt(c,48,100,"name:",{fs:12.5,fill:MUTE});txt(c,100,100,"search_notes",{fs:13.5,wt:700});txt(c,48,128,"description:",{fs:12.5,fill:MUTE});txt(c,48,148,"Find notes that contain",{fs:13});txt(c,48,166,"the query.",{fs:13});txt(c,48,194,"input schema: query, limit",{fs:12.5,fill:MUTE});
c=card(g,310,40,260,170);txt(c,328,68,"What the model does",{fs:14,wt:700});txt(c,328,100,"reads it, then decides",{fs:13});txt(c,328,122,"whether to call the tool",{fs:13});txt(c,328,144,"and with which values.",{fs:13});
arrow(g,292,125,308,125);
c=card(g,30,230,260,110);txt(c,48,256,"Weak",{fs:14,wt:700,fill:BAD});txt(c,48,284,"name: do_it",{fs:13.5});txt(c,48,308,"description: (none)",{fs:13.5});
c=card(g,310,230,260,110);txt(c,328,256,"Strong",{fs:14,wt:700,fill:GOOD});txt(c,328,284,"name: search_notes",{fs:13.5});txt(c,328,308,"says what and when",{fs:13.5});
note(g,300,390,["The model picks tools from these words alone, so write them","for the model: clear name, one-line purpose, typed inputs."],{fs:13.5});
/* 3 hosting */
g=mkG();GS.push(g);
c=card(g,30,40,260,200);txt(c,48,68,"Local",{fs:14,wt:700});P(g,"stdio",160,108,{fs:13.5,icon:"terminal",...BLUEP,w:110});txt(c,48,150,"The client launches your",{fs:13});txt(c,48,172,"program from its config.",{fs:13});txt(c,48,198,"Fine for one user.",{fs:13,fill:MUTE});
c=card(g,310,40,260,200);txt(c,328,68,"Remote",{fs:14,wt:700});P(g,"Streamable HTTP",440,108,{fs:13,icon:"globe",...GOODP,w:170});txt(c,328,150,"Deploy as a web service",{fs:13});txt(c,328,172,"with HTTPS and sign-in.",{fs:13});txt(c,328,198,"For teams and many clients.",{fs:13,fill:MUTE});
note(g,300,290,["Both transports were covered in Transports. Remote","servers also need authorization (Authorization (OAuth 2.1))."],{fs:13.5});
note(g,300,360,["Start local while you build, move to remote when it is shared."],{fs:13.5});
/* 4 inspector */
g=mkG();GS.push(g);
c=card(g,30,40,540,250);txt(c,48,68,"MCP Inspector (official debugging tool)",{fs:14,wt:700});
[["1","Connect to your server"],["2","List tools: search_notes appears"],["3","Call it: query = \"Berlin\", limit = 3"],["4","Read the raw result and any error"]].forEach(([n,t],i)=>{const y=108+i*40;P(g,n,70,y,{fs:13,w:18,...AMBP});txt(c,100,y+5,t,{fs:14})});
txt(c,48,274,"Try it before any model is involved.",{fs:12.5,fill:MUTE});
note(g,300,340,["Testing the tool alone shows whether a failure is in your","server or in the model's choices. Then test with a real client."],{fs:13.5});
/* 5 results and errors */
g=mkG();GS.push(g);
c=card(g,30,40,260,200);txt(c,48,68,"Good result",{fs:14,wt:700,fill:GOOD});["3 notes, short:","- Berlin: flights","- Berlin: hotel","- Berlin: museums"].forEach((s,i)=>txt(c,48,102+i*26,s,{fs:13}));
c=card(g,310,40,260,200);txt(c,328,68,"Helpful error",{fs:14,wt:700,fill:"#b4561c"});txt(c,328,102,"isError: true",{fs:13,wt:700});txt(c,328,128,"\"limit must be 1 to 20,",{fs:13});txt(c,328,150,"you sent 500\"",{fs:13});
note(g,300,290,["Keep results short; they fill the model's context.","Report tool errors inside the result, with a clear message,","so the model can fix the input and try again."],{fs:13.5});
/* 6 solved */
g=mkG();GS.push(g);
P(g,"\"Find my notes about the Berlin trip.\"",300,40,{fs:13,icon:"message-square",fill:AMBER,stroke:"#b4561c",w:370});
lane(g,100,90,300,"Client","bot",DK);lane(g,500,90,300,"notes server","plug",GOODP);
msg(g,100,500,160,"tools/call search_notes",{sub:"query: Berlin"});
msg(g,500,100,240,"3 notes");
note(g,300,350,["The assistant answers from our own notes, through a server","we built, tested and hosted."],{fs:14});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we give the assistant our notes?",h:"The assistant cannot reach our notes",b:`<p>A user asks "Find my notes about the Berlin trip." The assistant has no way to look in our notes database.</p><p>We will build an <b>MCP server</b>: a small program that offers a tool the assistant can call.</p>`,k:"A server turns our data into a tool any MCP client can use.",f:"Code and notes are simplified examples."},
{t:"SDK",tag:"STEP 1",q:"Do we write the protocol ourselves?",h:"Use an official SDK",b:`<p>An <b>SDK</b> is a code library. The official MCP SDKs handle the messages, the handshake and tool listing.</p><p>You write an ordinary function, mark it as a tool and run the server.</p>`,k:"Write the function; the SDK speaks MCP.",f:"Pseudo-code in the style of an SDK, not tied to one exact API. Check your SDK's docs."},
{t:"Describe it",tag:"STEP 2",q:"How does the model know when to call it?",h:"Name, description and schema",b:`<p>The SDK sends the tool's <b>name</b>, a <b>description</b> and a <b>schema</b>, a typed list of inputs.</p><p>The model decides from these words alone, so "search_notes" with a clear description beats "do_it".</p>`,k:"The model can only use what the description tells it."},
{t:"Hosting",tag:"STEP 3",q:"Where does the server run?",h:"Local first, remote when shared",b:`<p>For one user, the client launches your program over stdio. For a team, deploy it as a web service over Streamable HTTP.</p><p>Remote servers need HTTPS and sign-in.</p>`,k:"Pick the transport from who will use it."},
{t:"Testing",tag:"STEP 4",q:"How do we know it works?",h:"Test with an inspector",b:`<p>The <b>MCP Inspector</b> is a debugging tool that connects to your server. It lists tools and lets you call one with your own values.</p><p>This tests the server before any model is involved.</p>`,k:"Test the tool alone first, then with a real client.",f:"The Inspector is the project's own tool; check its current usage in the official docs."},
{t:"Results",tag:"STEP 5",q:"What should the tool return?",h:"Short results and useful errors",b:`<p>Keep results short because they fill the model's context. When something fails, return the error in the result with a clear message.</p><p>The model can then fix the input and try again.</p>`,k:"Short results, clear errors."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So did the assistant find the notes?",h:"The assistant uses our server",b:`<p>The client calls <b>search_notes</b> with query "Berlin". The server returns three notes.</p><p>The assistant answers from our own data.</p>`,k:"A tested, described, hosted server makes our data usable.",f:"The three notes are made up."}];
const LEARN=["Why we need a server","What an SDK does","How to describe a tool","Where to host","How to test","How to return results"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The model chooses tools from their names, descriptions and schemas",1,"Right. Write them clearly for the model."],["You must implement the JSON-RPC messages yourself",0,"No. An official SDK handles them."],["A remote server needs no sign-in",0,"Remote servers need HTTPS and authorization."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*.45));});

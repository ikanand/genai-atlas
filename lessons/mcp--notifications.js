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
/* Running example: a notes server that adds a tool while connected, and runs a long export. Counts and log lines are examples. */
let GS=[];
function lists(g,synced){const a=panel(g,30,70,260,200,"Client remembers","user");const b=panel(g,310,70,260,200,"Server now has","plug",{head:"#cfe5b4"});
["create_task","search_tasks"].forEach((s,i)=>{txt(a,52,132+i*36,s,{fs:14,wt:600});txt(b,332,132+i*36,s,{fs:14,wt:600})});
txt(b,332,204,"archive_task",{fs:14,wt:700,fill:GOOD});txt(b,500,204,"new",{fs:12,fill:GOOD,wt:700});
if(synced)txt(a,52,204,"archive_task",{fs:14,wt:700,fill:GOOD});}
let BAR;
function buildWorld(){resetWorld();GS=[];
/* 0 */
let g=mkG();GS.push(g);
lists(g,false);
note(g,300,330,["The server added archive_task while connected.","The client still shows the old list."],{fs:14});
P(g,"the client does not know",300,420,{fs:15,icon:"x",...BADP});
note(g,300,480,["Asking again and again would waste calls,","and still be late."],{fs:13.5});
/* 1 */
g=mkG();GS.push(g);
let c=card(g,40,60,520,170);txt(c,60,92,"Request",{fs:14,wt:700,fill:"#1d4ed8"});txt(c,60,134,'{ "id": 7, "method": "tools/list" }',{fs:15,wt:600});txt(c,60,170,"It has an id, so the receiver must answer.",{fs:13.5,fill:MUTE});txt(c,60,200,"The answer carries the same id.",{fs:13.5,fill:MUTE});
c=card(g,40,260,520,170);txt(c,60,292,"Notification",{fs:14,wt:700,fill:"#b4561c"});txt(c,60,334,'{ "method": "notifications/progress" }',{fs:15,wt:600});txt(c,60,370,"No id, so nobody answers it.",{fs:13.5,fill:MUTE});txt(c,60,400,"It only tells the other side something.",{fs:13.5,fill:MUTE});
note(g,300,490,["Both are JSON-RPC messages (covered in","JSON-RPC 2.0 messages)."],{fs:13.5});
/* 2 */
g=mkG();GS.push(g);
lane(g,120,50,330,"Server","plug",BLUEP);lane(g,480,50,330,"Client","bot",DK);
msg(g,120,480,120,"notifications/tools/list_changed",{sub:"no reply needed"});
msg(g,480,120,200,"tools/list");
msg(g,120,480,280,"create_task, search_tasks, archive_task");
P(g,"server declared tools.listChanged",300,385,{fs:14,icon:"circle-check",...GOODP});
note(g,300,435,["The notification carries no list. It only says","the list changed, so the client asks again."],{fs:14});
/* 3 progress */
g=mkG();GS.push(g);
lane(g,120,50,250,"Client","bot",DK);lane(g,480,50,250,"Server","plug",BLUEP);
msg(g,120,480,115,"tools/call export_all",{sub:"_meta progressToken: abc"});
msg(g,480,120,195,"notifications/progress",{sub:"token abc, progress 60 of 100"});
c=card(g,100,290,400,90);txt(c,120,318,"Export progress (example)",{fs:12.5,fill:MUTE,wt:600});
mk("rect",{x:120,y:334,width:280,height:20,rx:6,fill:"#e8dfd2"},c);BAR=mk("rect",{x:120,y:334,width:0,height:20,rx:6,fill:GOOD},c);W.pc=txt(c,480,350,"0 / 100",{fs:14,wt:700,a:"end"});
note(g,300,430,["The token ties each update to the request","that asked for it. The caller opts in by sending one."],{fs:13.5});
/* 4 logging */
g=mkG();GS.push(g);
let pn=panel(g,40,50,520,210,"notifications/message (examples)","file-text");
[["info","indexed 120 notes",112,BLUEP],["warning","disk is slow",160,AMBP],["error","could not open file",208,BADP]].forEach(([l,m,y,o])=>{const p=pill(pn,l,{fs:13,w:62,...o});S(p,{x:100,y});txt(pn,160,y+5,m,{fs:14.5})});
note(g,300,316,["Levels run from debug up to emergency.","The client can raise the minimum level","with logging/setLevel."],{fs:13.5});
P(g,"server declared the logging capability",300,420,{fs:14,icon:"circle-check",...GOODP});
note(g,300,470,["Logs are for people and tools reading","the server's output, not for the model."],{fs:13.5});
/* 5 revision */
g=mkG();GS.push(g);
[["list_changed updates","now arrive on a stream the client opens","with subscriptions/listen",60],["progress and log messages","stay on the response stream","of the request they belong to",160],["ping and logging/setLevel","are removed; the log level is","set on each request instead",260]].forEach(([a,b,d,y])=>{const k=card(g,40,y,520,86);txt(k,60,y+30,a,{fs:15.5,wt:700});txt(k,60,y+54,b,{fs:13.5,fill:MUTE});txt(k,60,y+72,d,{fs:13.5,fill:MUTE})});
P(g,"revision 2026-07-28 (verify)",300,400,{fs:14,icon:"triangle-alert",...AMBP});
note(g,300,450,["Older revisions send list_changed on the","long-lived connection. Check which revision","your client and server speak."],{fs:13.5});
/* 6 */
g=mkG();GS.push(g);
lists(g,true);
note(g,300,330,["list_changed told the client to ask again.","Now both sides show the same three tools."],{fs:14});
P(g,"client and server in sync",300,420,{fs:15,icon:"circle-check",...GOODP});
note(g,300,480,["Progress and logs use the same idea:","a small message that needs no answer."],{fs:13.5});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const XTRA={3:tl=>{tl.set(BAR,{attr:{width:0}},0);tl.to(BAR,{attr:{width:168},duration:1.2,ease:"power2.out"},3.0);count(tl,W.pc,0,60,3.0,1.2,v=>Math.round(v)+" / 100")}};
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How does a client find out about a change?",h:"The client's list goes stale",b:`<p>Our notes server adds a new tool, <b>archive_task</b>, while a client is connected. The client still shows only two tools.</p><p>Polling (asking again and again) wastes calls and is still late.</p>`,k:"The server needs a way to say something without being asked."},
{t:"Messages",tag:"STEP 1",q:"What kind of message can do that?",h:"A notification needs no answer",b:`<p>A <b>request</b> has an id and must be answered. A <b>notification</b> has no id, so nobody replies; it only tells the other side something.</p><p>Both are JSON-RPC messages.</p>`,k:"Notifications are one-way messages.",f:"The field \"jsonrpc\": \"2.0\" is left out to keep the boxes short."},
{t:"list_changed",tag:"STEP 2",q:"How does the client learn the list changed?",h:"list_changed: go and look again",b:`<p>The server sends <b>notifications/tools/list_changed</b>. It holds no list; it only says the list changed.</p><p>The client then sends <b>tools/list</b> again and sees archive_task. The server must have declared the <b>listChanged</b> capability first.</p>`,k:"A short notice triggers a fresh request.",f:"Resources and prompts have matching list_changed notices."},
{t:"Progress",tag:"STEP 3",q:"What about a slow job?",h:"Progress updates for long calls",b:`<p>The client can add a <b>progress token</b> to a request. While the server works it sends <b>notifications/progress</b> with that token and how far it got.</p><p>The client can draw a bar. It is optional on both sides.</p>`,k:"The token ties updates to the request.",f:"60 of 100 is an example. Servers choose their own units."},
{t:"Logging",tag:"STEP 4",q:"How does the server report what it is doing?",h:"Log messages with levels",b:`<p>A server that declares the <b>logging</b> capability can send <b>notifications/message</b>, each with a level such as info, warning or error.</p><p>The client can ask for a minimum level with <b>logging/setLevel</b>.</p>`,k:"Logging is for people and tools, not for the model.",f:"The log lines are examples."},
{t:"Revisions",tag:"STEP 5",q:"Is this how it works in every revision?",h:"Newer revisions move the stream",b:`<p>In revision <b>2026-07-28</b>, list_changed notices are sent only on a stream the client opens with <b>subscriptions/listen</b>. Progress and logs stay on the request's own response.</p><p>ping and logging/setLevel are removed there.</p>`,k:"Same idea, different delivery. Check your revision.",f:"I could not open the spec pages. This step comes from search results quoting blogs and SDK notes, so treat it as to be verified."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did the client learn about archive_task?",h:"The server spoke first",b:`<p>The server sent <b>list_changed</b>. The client asked again and now shows all three tools.</p><p>Progress and logging work the same way: small messages that need no answer.</p>`,k:"Notifications let a server push news without being asked."}];
const LEARN=["Why a client's list goes stale","The difference between request and notification","What list_changed does","What progress notifications do","What logging notifications do","How newer revisions differ"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It tells the client the list changed, and the client asks again with tools/list",1,"Right. The notice carries no data; the request fetches it."],["It contains the new list of tools",0,"No. The notification only says something changed."],["The client must reply with a result",0,"No. Notifications have no id, so nobody answers them."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*(i==0?.5:.65)));if(typeof XTRA!=="undefined"&&XTRA[i])XTRA[i](tl)});

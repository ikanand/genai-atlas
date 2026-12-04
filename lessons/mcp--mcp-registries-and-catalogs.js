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
/* Running example: a company where three teams each built their own calendar MCP server. Team names, versions and entries are made up. */
function row(g,y,cells,cols,o={}){cells.forEach((s,i)=>txt(g,cols[i][0],y,s,{fs:o.fs||13,wt:o.wt||600,a:cols[i][1]||"start",fill:o.fill||TXT}))}
function buildWorld(){resetWorld();GS=[];
/* 0 problem */
let g=mkG();GS.push(g);
[["Team Sales","calendar-sales"],["Team Support","calendar-help"],["Team HR","calendar-hr"]].forEach(([t,s],i)=>{const x=30+i*190;const c=card(g,x,40,170,120);txt(c,x+14,68,t,{fs:14,wt:700});P(g,s,x+85,106,{fs:12,icon:"calendar",...AMBP,w:s.length*7.2});txt(c,x+14,144,"built it alone",{fs:12.5,fill:MUTE})});
P(g,"three servers, one job",300,200,{fs:14,icon:"copy",...BADP,w:260});
const c=card(g,30,240,540,100);txt(c,48,268,"A security fix is needed in one of them.",{fs:14,wt:700});txt(c,48,296,"Which one? Who owns it? Who uses it?",{fs:14,fill:BAD,wt:700});txt(c,48,322,"Nobody can say.",{fs:13.5,fill:MUTE});
note(g,300,400,["A registry is a central list of the MCP servers that exist.","A catalog is the same list organised for people to browse."],{fs:13.5});
/* 1 what to register */
g=mkG();GS.push(g);
const c1=card(g,30,40,540,330);txt(c1,48,68,"One registry entry (example)",{fs:14,wt:700});
[["name","calendar-shared"],["description","Read and create calendar events"],["owner","Platform team, platform@example.com"],["endpoint","https://mcp.example.com/calendar"],["transport","Streamable HTTP"],["tools","list_events, create_event"],["auth","OAuth, scope calendar.read"],["data","staff calendars (internal)"],["version","1.2.0"],["status","approved"]].forEach(([k,v],i)=>{const y=102+i*25;txt(g,48,y,k,{fs:12.5,fill:MUTE,wt:600});txt(g,150,y,v,{fs:13,wt:i==9?700:600,fill:i==9?GOOD:TXT})});
note(g,300,410,["Enough to answer: what is it, who owns it, how do I reach it,","what can it touch, and is it allowed?"],{fs:13.5});
/* 2 owners and approval */
g=mkG();GS.push(g);
const st=[["proposed",60,AMBP],["in review",190,BLUEP],["approved",320,GOODP],["deprecated",450,BADP]];
st.forEach(([n,x,o],i)=>{P(g,n,x+10,70,{fs:13,...o,w:96});if(i<3)arrow(g,x+68,70,st[i+1][1]-48,70)});
let c2=card(g,30,120,540,170);txt(c2,48,148,"Review checks (examples)",{fs:14,wt:700});["owner named and reachable","tools and data access listed","security review passed","uses authorization, not shared keys"].forEach((s,i)=>txt(c2,48,180+i*26,"- "+s,{fs:13.5}));
note(g,300,340,["Every entry has a named owner who answers for it.","Only approved entries may be connected in production."],{fs:13.5});
note(g,300,400,["Risks to check are in MCP security risks."],{fs:13});
/* 3 versioning */
g=mkG();GS.push(g);
["1.0.0","1.1.0","1.2.0","2.0.0"].forEach((v,i)=>{const x=80+i*145;P(g,v,x,70,{fs:14,...(i==2?GOODP:i==3?AMBP:BLUEP),w:70});if(i<3)arrow(g,x+42,70,x+101,70)});
txt(g,80,108,"initial",{fs:12,fill:MUTE,a:"middle"});txt(g,225,108,"new tool",{fs:12,fill:MUTE,a:"middle"});txt(g,370,108,"approved",{fs:12,fill:GOOD,a:"middle",wt:700});txt(g,515,108,"breaking change",{fs:12,fill:"#b4561c",a:"middle"});
let c3=card(g,30,140,540,170);txt(c3,48,168,"Rules (examples)",{fs:14,wt:700});["clients pin an approved version","a changed tool description needs a new review","breaking changes bump the major number","old versions get a retirement date"].forEach((s,i)=>txt(c3,48,200+i*26,"- "+s,{fs:13.5}));
note(g,300,360,["A description is text the model reads, so changing it","can change behaviour. That is why it needs review."],{fs:13.5});
/* 4 discovery */
g=mkG();GS.push(g);
const c4=card(g,30,40,540,60);txt(c4,48,76,"search: calendar",{fs:14,wt:700});
[["calendar-shared","approved","Platform team","create events"],["calendar-help","deprecated","Support team","use calendar-shared"]].forEach(([n,s,o,d],i)=>{const y=120+i*100;const k=card(g,30,y,540,86);txt(k,48,y+28,n,{fs:14.5,wt:700});P(g,s,500,y+24,{fs:12,w:s.length*7.2,...(i==0?GOODP:BADP)});txt(k,48,y+54,"owner: "+o,{fs:12.5,fill:MUTE});txt(k,48,y+74,d,{fs:12.5})});
note(g,300,340,["Teams search first and reuse what exists, instead of","building a fourth calendar server."],{fs:13.5});
/* 5 public vs private */
g=mkG();GS.push(g);
let c5=card(g,30,40,260,220);txt(c5,48,68,"Public registry",{fs:14,wt:700});["lists servers for the world","entries point to where the","code is published","you still review them"].forEach((s,i)=>txt(c5,48,102+i*24,s,{fs:13}));
c5=card(g,310,40,260,220);txt(c5,328,68,"Private catalog",{fs:14,wt:700});["lists what your company","has approved","owners, status, versions","feeds the gateway"].forEach((s,i)=>txt(c5,328,102+i*24,s,{fs:13}));
note(g,300,320,["A company often browses public listings for ideas but only","connects servers that passed its own private catalog.","An MCP gateway can enforce this (covered in MCP gateway)."],{fs:13.5});
note(g,300,400,["The official public MCP Registry is one example."],{fs:13});
/* 6 solved */
g=mkG();GS.push(g);
[["calendar-shared","approved","owner: Platform team"],["calendar-sales","retiring","owner: Sales team"],["calendar-help","retiring","owner: Support team"],["calendar-hr","retiring","owner: HR team"]].forEach(([n,s,o],i)=>{const y=40+i*66;const k=card(g,30,y,540,56);txt(k,48,y+34,n,{fs:14,wt:700});txt(k,250,y+34,o,{fs:12.5,fill:MUTE});P(g,s,505,y+28,{fs:12,w:s.length*7.2,...(i==0?GOODP:AMBP)})});
note(g,300,330,["One approved server with a named owner. When a fix is needed,","we know who to call and who uses it."],{fs:14});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why do teams build the same server three times?",h:"Three calendar servers, no map",b:`<p>Three teams each built their own calendar MCP server. A security fix is needed in one of them, and nobody knows which, who owns it or who uses it.</p><p>A <b>registry</b> is a central list of the servers that exist.</p>`,k:"Without a list, servers multiply and nobody owns them.",f:"Team names and servers are made up."},
{t:"What to register",tag:"STEP 1",q:"What goes in the list?",h:"One entry per server",b:`<p>Each entry says what the server is, who owns it, how to reach it, which tools and data it touches, its version and its status.</p><p>A <b>catalog</b> is the same list presented so people can browse it.</p>`,k:"An entry answers what, who, where, what it can touch.",f:"Field names are an example, not a standard format."},
{t:"Owners",tag:"STEP 2",q:"Who decides what is allowed?",h:"Owners and approval",b:`<p>Every entry has a named <b>owner</b>. New servers are proposed, reviewed and then approved. Old ones are deprecated.</p><p>Review checks the owner, the tools, the data access and the sign-in method.</p>`,k:"Only approved, owned servers go to production.",f:"The states are an example workflow."},
{t:"Versions",tag:"STEP 3",q:"What happens when a server changes?",h:"Versioning",b:`<p>Each release gets a version number. Clients pin an approved version, so an update does not slip in unseen.</p><p>If a tool description changes, review again: the model reads it and may behave differently.</p>`,k:"Pin versions and re-review changes.",f:"Version numbers are examples."},
{t:"Discovery",tag:"STEP 4",q:"How do other teams find it?",h:"Search before you build",b:`<p>Teams search the catalog by what they need. They find <b>calendar-shared</b>, its owner and its status.</p><p>The old calendar-help entry points to the replacement.</p>`,k:"Discovery turns duplicates into reuse."},
{t:"Public and private",tag:"STEP 5",q:"What about servers from outside?",h:"Public registry, private catalog",b:`<p>Public registries list servers made by others. Your private catalog lists only what your company approved.</p><p>A gateway can allow only the approved ones.</p>`,k:"Browse public listings; connect only approved servers.",f:"Public listings are not a safety guarantee; review before approving. Check the official registry's current rules."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So who owns the calendar server now?",h:"One owned, approved server",b:`<p>The Platform team owns calendar-shared. The other three are retiring.</p><p>When a fix is needed, we know who owns it and who must update.</p>`,k:"A registry gives every server an owner and a status."}];
const LEARN=["Why a registry","What an entry holds","Owners and approval","Versioning","Discovery","Public vs private"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Every entry should have a named owner",1,"Right. Someone must answer for each server."],["A public listing means a server is safe to connect",0,"No. Review it yourself before approving."],["A changed tool description needs no review",0,"It does. The model reads it and may behave differently."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*.4));});

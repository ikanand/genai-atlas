const OKB="#cfe5b4",BADB="#fde9d6";
const K={ok:{fill:OKB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},bad:{fill:BADB,stroke:BAD,tc:BAD,ic:BAD},amb:{fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"},blue:{fill:"#dbe7ff",stroke:EDGE,tc:"#1e3a8a",ic:"#1e3a8a"},dark:{fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},plain:{fill:PAPER,stroke:EDGE}};
const P=(t,x,y,k,o={})=>{const g=pill(svg,t,{fs:14,...K[k||"plain"],...o});S(g,{x,y});g._p={x,y0:y};return g};
const G=()=>mk("g",{},svg);
const CARD=(x,y,w,h,title,icon,o)=>{const g=G();panel(g,x,y,w,h,title,icon,o);return g};
const NOTE=(y,s,o={})=>txt(svg,300,y,s,{fs:13,fill:MUTE,a:"middle",...o});
const add=(i,...e)=>{(W.s[i]=W.s[i]||[]).push(...e);return e[0]};
const PL=(g,t,x,y,k,o={})=>{const p=pill(g,t,{fs:13,...K[k||"plain"],...o});S(p,{x,y});return p};
const DT=(c)=>{const d=dot(svg,8,c);W.hd.push(d);return d};
const RECT=(g,x,y,w,h,f,o={})=>mk("rect",{x,y,width:w,height:h,rx:o.rx??5,fill:f,stroke:o.stroke||"none","stroke-width":o.sw||1.5},g);
const ROW=(g,x,y,w,f)=>RECT(g,x,y-14,w,28,f,{rx:6});
function initW(){resetWorld();W.s=[];W.hd=[]}
function fin(){hid(...W.s.flat(),...W.hd)}
function mkSteps(n,X={}){return Array.from({length:n},(_,i)=>tl=>{if(i)out(tl,W.s[i-1],0);W.s[i].forEach((e,j)=>inn(tl,e,.4+j*.5,e._p||{}));if(X[i])X[i](tl)})}
const BARS=(tl,arr,at,gap=.5)=>arr.forEach(([r,w],i)=>tl.to(r,{attr:{width:w},duration:.7,ease:"power2.out"},at+i*gap));
const BAR=(g,x,y,h,f)=>RECT(g,x,y,0,h,f,{stroke:EDGE,sw:1.5});
function TBL(g,x,y,ws,rows,o={}){const h=o.h||26,W0=ws.reduce((a,b)=>a+b,0);rows.forEach((r,i)=>{let cx=x;RECT(g,x,y+i*h,W0,h,i==0?"#e8dfd2":(o.hl&&o.hl.includes(i)?"#fde68a":(i%2?"#fffaf3":"#f6efe3")),{rx:0,stroke:EDGE,sw:1});r.forEach((c,j)=>{txt(g,cx+8,y+i*h+h/2+4.5,c,{fs:o.fs||12.5,wt:i?500:700});cx+=ws[j]})})}
const NB=n=>" ".repeat(n);
/* Running example: an AI chat app stores users and their messages. Names and values are examples. */
function buildWorld(){initW();let g;
/* 0 problem: one big file */
g=add(0,CARD(30,90,540,230,"One big file of messages","file-text"));
TBL(g,50,145,[110,200,170],[["name","email","message"],["Ana","ana@mail.com","hi"],["Ben","ben@mail.com","help"],["Ana","ana@mail.com","thanks"],["Ana","ana@mail.com","bye"]],{hl:[1,3,4],h:30});
add(0,P("Ana changes her email: edit every one of her rows",300,375,"bad",{icon:"x",fs:13}));
add(0,NOTE(430,"The same facts are copied into every row."));add(0,NOTE(453,"One missed row and the file contradicts itself."));
/* 1 tables */
g=add(1,CARD(30,90,250,200,"users","table-2"));TBL(g,40,140,[40,60,140],[["id","name","email"],["1","Ana","ana@mail.com"],["2","Ben","ben@mail.com"]]);
g=add(1,CARD(310,90,260,200,"messages","table-2"));TBL(g,320,140,[40,70,130],[["id","user_id","text"],["1","1","hi"],["2","2","help"],["3","1","thanks"],["4","1","bye"]]);
add(1,P("Ana's email is stored once",300,345,"ok",{icon:"check",fs:13}));
add(1,NOTE(400,"A relational database keeps data in tables of rows and columns."));add(1,NOTE(423,"The schema is the fixed list of columns and their types."));add(1,NOTE(446,"user_id points to the id of a row in users."));
/* 2 joins */
g=add(2,CARD(30,90,540,130,"A join in SQL","search"));
txt(g,50,150,"SELECT name, text FROM messages",{fs:14,wt:600});txt(g,50,178,NB(2)+"JOIN users ON messages.user_id = users.id",{fs:14,wt:600});
g=add(2,CARD(30,240,540,200,"Result","table-2"));TBL(g,50,292,[150,330],[["name","text"],["Ana","hi"],["Ben","help"],["Ana","thanks"],["Ana","bye"]],{h:26});
add(2,NOTE(480,"A join matches rows from two tables using a shared value."));add(2,NOTE(503,"Names stay in one place; messages only hold the user_id."));
/* 3 documents */
g=add(3,CARD(30,90,250,230,"Document 1","file-text"));["{",NB(2)+'"user": "Ana",',NB(2)+'"messages": [',NB(4)+'"hi", "thanks"',NB(2)+"]","}"].forEach((s,i)=>txt(g,50,150+i*26,s,{fs:13,wt:600}));
g=add(3,CARD(320,90,250,230,"Document 2","file-text"));["{",NB(2)+'"user": "Ben",',NB(2)+'"model": "small-1",',NB(2)+'"messages": ["help"]',"}"].forEach((s,i)=>txt(g,340,150+i*26,s,{fs:13,wt:600}));
add(3,P("one read returns the whole chat",170,370,"ok",{icon:"check",fs:13}));add(3,P("each document may have its own fields",300,420,"amb",{icon:"shuffle",fs:13}));
add(3,NOTE(480,"A document store keeps JSON-like documents, found by id or field."));add(3,NOTE(503,"Names such as small-1 are made up."));
/* 4 key-value */
g=add(4,CARD(30,90,540,180,"A key-value store","key-round"));TBL(g,50,145,[200,290],[["key","value"],["session:7f3a","user Ana, step 2"],["chat:41","the whole chat as one blob"],["limit:ana","17 requests today"]],{h:30});
add(4,P("get by key: very fast",190,330,"ok",{icon:"check",fs:13}));add(4,P("find all keys for Ana: not what it is for",340,385,"bad",{icon:"x",fs:13}));
add(4,NOTE(445,"Redis is a common example, covered in Caching with Redis."));add(4,NOTE(468,"Graph databases store links between things."));add(4,NOTE(491,"Our example does not need one."));
/* 5 consistency and scale */
g=add(5,CARD(30,90,250,260,"Relational (typical)","database"));["One main server,","strict rules: a change is","saved fully or not at all","(see Transactions and ACID).","Scale up: a bigger machine."].forEach((s,i)=>txt(g,48,152+i*26,s,{fs:12.5}));
g=add(5,CARD(320,90,250,260,"Many NoSQL (typical)","database"));["Data spread over servers.","Scale out: add machines."].forEach((s,i)=>txt(g,338,152+i*26,s,{fs:12.5}));PL(g,"copy A: new value",445,240,"ok");PL(g,"copy B: old value",445,285,"amb");txt(g,338,322,"copies may briefly differ",{fs:12.5,fill:MUTE});
add(5,NOTE(400,"This is a tendency, not a law. Many SQL databases also scale out,"));add(5,NOTE(423,"and some NoSQL databases offer strict rules."));
/* 6 solved */
g=add(6,CARD(30,90,540,320,"Our app, each need to a store","scale"));
[["Users, plans, billing","rows that link to each other","SQL","ok"],["Chat history","shape changes over time","Document","blue"],["Login sessions","looked up by id only","Key-value","amb"],["Meaning-based search","needs vectors, a different tool","Vector DB","plain"]].forEach((r,i)=>{const y=162+i*60;txt(g,50,y,r[0],{fs:14,wt:700});txt(g,50,y+20,r[1],{fs:12,fill:MUTE});PL(g,r[2],490,y+8,r[3],{fs:13})});
add(6,P("Ana's email is now stored once, in users",300,455,"ok",{icon:"circle-check",fs:13}));add(6,NOTE(505,"Real apps often use more than one store."));
fin();}
const STEPS=mkSteps(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Where do we keep an AI app's data?",h:"One big file gets messy",b:`<p>Our chat app must remember who said what. If we write everything into one big file, every row repeats the user's name and email.</p><p>When Ana changes her email, we must find and fix every one of her rows.</p>`,k:"Copying the same facts everywhere makes changes error-prone."},
{t:"Tables",tag:"STEP 1",q:"How do we store each fact only once?",h:"Relational tables",b:`<p>A <b>relational database</b> keeps data in tables of rows and columns. Users go in one table, messages in another.</p><p>A message holds only a <b>user_id</b>, the id of its user. The <b>schema</b> is the fixed list of columns and types.</p>`,k:"Store each fact once and refer to it by id."},
{t:"Joins",tag:"STEP 2",q:"How do we get the name back next to a message?",h:"A join matches rows",b:`<p>A <b>join</b> combines two tables by matching a shared value: the message's user_id with the user's id.</p><p>SQL, the standard query language for relational databases, does this in one query.</p>`,k:"A join puts split data back together when you ask."},
{t:"Documents",tag:"STEP 3",q:"What if the data does not fit fixed columns?",h:"Document stores",b:`<p>A <b>document store</b> keeps a whole chat as one JSON-like document. One read returns everything about that chat.</p><p>Documents need no fixed schema, so one chat can carry fields another does not have.</p>`,k:"Documents keep related data together and allow changing shapes.",f:"Field names and the model name are examples."},
{t:"Key-value",tag:"STEP 4",q:"What if we only look things up by one id?",h:"Key-value stores",b:`<p>A <b>key-value store</b> is the simplest kind: give it a key, get back a value. That is very fast.</p><p>It cannot easily answer questions such as "which keys belong to Ana".</p>`,k:"Fastest when you always know the key."},
{t:"Consistency and scale",tag:"STEP 5",q:"What do we trade away?",h:"Strict rules versus easy scaling",b:`<p>Relational databases usually enforce strict rules, so data is never half saved. NoSQL databases often spread data over many servers and may let copies differ for a moment.</p><p><b>Consistency</b> means everyone sees the same data.</p>`,k:"Strictness and easy scaling usually pull in opposite directions.",f:"This is a general tendency. Individual products differ and keep changing."},
{t:"Choosing",tag:"PROBLEM SOLVED",q:"So what do we pick for our app?",h:"Pick by how the data is used",b:`<p>Users and billing are linked records, so they go in SQL. Chat history changes shape, so it fits documents. Login sessions are looked up by id, so key-value.</p><p>Ana's email now lives in one row.</p>`,k:"Choose the store from the questions you will ask of the data.",f:"This split is one reasonable example, not the only correct one."}];
const LEARN=["Why one big file breaks","Tables, rows and schemas","What a join does","Document stores","Key-value stores","Consistency versus scale"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Pick the store that fits how you will read and change the data",1,"Right. Usage decides, and apps often mix stores."],["Always pick NoSQL because it is newer",0,"No. Newer is not better; relational databases suit linked data well."],["Always pick SQL because it is older",0,"No. Documents and key-value stores fit some data better."]];

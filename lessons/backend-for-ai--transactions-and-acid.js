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
/* Running example: an AI app charges 10 credits for one request. Two changes: lower the balance, add a usage record. Numbers are examples. */
function buildWorld(){initW();let g;
/* 0 problem */
g=add(0,CARD(30,90,300,210,"Charge 10 credits","coins"));
W.p0a=PL(g,"1 subtract 10 from balance",180,160,"ok",{icon:"check"});W.p0b=PL(g,"2 add a usage record",150,225,"bad",{icon:"x"});W.p0c=PL(g,"crash",270,270,"bad",{icon:"zap"});
g=add(0,CARD(350,90,220,210,"Database now","database"));txt(g,370,170,"balance: 90",{fs:15,wt:700});txt(g,370,210,"usage records: 0",{fs:15,wt:700});txt(g,370,250,"10 credits gone,",{fs:12.5,fill:BAD});txt(g,370,270,"nothing recorded",{fs:12.5,fill:BAD});
add(0,NOTE(350,"The server crashed between the two changes."));add(0,NOTE(373,"Each change alone is fine. Together they are half done."));
/* 1 atomicity */
g=add(1,CARD(150,90,300,200,"A transaction","layers"));["BEGIN","  subtract 10 from balance","  add a usage record","COMMIT"].forEach((s,i)=>txt(g,170,150+i*34,s,{fs:14,wt:i%3?500:700}));
add(1,P("COMMIT reached: both changes saved",300,335,"ok",{icon:"check",fs:13}));
add(1,P("crash before COMMIT: both undone",300,385,"amb",{icon:"rotate-ccw",fs:13}));
add(1,NOTE(440,"A transaction groups changes: all happen, or none do."));add(1,NOTE(463,"This is atomicity. After an undo the balance is 100 again."));
/* 2 consistency */
g=add(2,CARD(30,90,540,230,"Rule kept by the database: balance is never below 0","shield"));
[["Spend 10 credits","balance 100 becomes 90","saved","ok"],["Spend 150 credits","balance would become -50","rejected, nothing saved","bad"]].forEach((r,i)=>{const y=165+i*70;txt(g,50,y,r[0],{fs:14,wt:700});txt(g,50,y+22,r[1],{fs:12.5,fill:MUTE});PL(g,r[2],440,y+8,r[3],{fs:12.5,icon:i?"x":"check"})});
add(2,NOTE(370,"Consistency: a transaction may only move the data from one"));add(2,NOTE(393,"valid state to another. Rules you define are checked, and a"));add(2,NOTE(416,"transaction that breaks one is rolled back."));
/* 3 isolation */
g=add(3,CARD(30,90,255,250,"Without isolation","x",{head:BADB}));TBL(g,40,140,[245],[["both read 100"],["A writes 90"],["B writes 90"],["final: 90"]],{h:30});txt(g,45,296,"should be 80: one charge lost",{fs:12,fill:BAD,wt:700});
g=add(3,CARD(315,90,255,250,"With isolation","check",{head:OKB}));TBL(g,325,140,[235],[["A reads 100, writes 90"],["B waits, then reads 90"],["B writes 80"],["final: 80"]],{h:30});txt(g,330,296,"correct: both charges counted",{fs:12,fill:"#2c4a17",wt:700});
add(3,NOTE(380,"Two requests charge Ana at the same moment."));add(3,NOTE(403,"Isolation: transactions running together must not see each"));add(3,NOTE(426,"other's half-finished work. Details differ by isolation level."));
/* 4 durability */
add(4,P("COMMIT",70,150,"amb",{fs:13}));add(4,P("written to a log on disk",270,150,"blue",{icon:"hard-drive",fs:13}));add(4,P("OK sent to app",500,150,"ok",{icon:"check",fs:13}));
g=add(4,G());arrow(g,112,150,150,150);arrow(g,391,150,424,150);
add(4,P("power cut",150,260,"bad",{icon:"zap",fs:13}));add(4,P("after restart: balance 90, record present",380,330,"ok",{icon:"check",fs:13}));
add(4,NOTE(420,"Durability: once the database says committed, the change"));add(4,NOTE(443,"survives a crash. Most databases write a log to disk first."));
/* 5 short */
g=add(5,CARD(30,90,540,270,"How long locks are held (example numbers)","timer"));
txt(g,50,160,"LLM call inside the transaction",{fs:13,wt:700});RECT(g,50,172,480,22,"#e8dfd2",{stroke:EDGE});W.b5a=BAR(g,50,172,22,BAD);W.t5a=txt(g,530,214,"8 s",{fs:13,wt:700,fill:BAD,a:"end"});
txt(g,50,250,"LLM call first, short transaction after",{fs:13,wt:700});RECT(g,50,262,480,22,"#e8dfd2",{stroke:EDGE});W.b5b=BAR(g,50,262,22,GOOD);W.t5b=txt(g,530,304,"0.01 s",{fs:13,wt:700,fill:"#2c4a17",a:"end"});
add(5,NOTE(410,"Open transactions hold locks that make other requests wait."));add(5,NOTE(433,"Do slow work such as an LLM call before BEGIN or after COMMIT."));
/* 6 solved */
g=add(6,CARD(30,90,540,330,"Charging 10 credits, safely","circle-check"));
[["A","Atomic","balance and record, together or not at all"],["C","Consistent","balance never below 0"],["I","Isolated","two charges at once both count"],["D","Durable","after COMMIT a crash loses nothing"]].forEach((r,i)=>{const y=160+i*62;PL(g,r[0],72,y,"dark",{fs:16,w:12});txt(g,110,y-2,r[1],{fs:14,wt:700});txt(g,110,y+20,r[2],{fs:12.5,fill:MUTE})});
add(6,NOTE(470,"These four guarantees together are called ACID."));
fin();}
const STEPS=mkSteps(7,{5:tl=>{tl.to(W.b5a,{attr:{width:480},duration:1.2},1.8);tl.to(W.b5b,{attr:{width:4},duration:.3},3.2)}});
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if a task needs two changes and stops in the middle?",h:"Half done is worse than not done",b:`<p>Our AI app charges 10 credits per request. That takes two changes: lower the balance, and add a usage record.</p><p>If the server crashes between them, Ana lost 10 credits and nothing shows why.</p>`,k:"Several related changes must not be left half finished."},
{t:"Atomicity",tag:"STEP 1",q:"How do we make the two changes one unit?",h:"Wrap them in a transaction",b:`<p>A <b>transaction</b> groups changes. When you say COMMIT, all of them are saved. If something fails before that, all are undone.</p><p>That all-or-nothing property is <b>atomicity</b>.</p>`,k:"Atomicity: all of the changes happen, or none of them."},
{t:"Consistency",tag:"STEP 2",q:"What stops a change that breaks our rules?",h:"The database checks your rules",b:`<p>We can tell the database a rule, for example that a balance never goes below 0. A transaction that would break it is rejected and undone.</p><p>This is <b>consistency</b>: data moves from one valid state to another.</p>`,k:"Consistency: rules you define are never left broken."},
{t:"Isolation",tag:"STEP 3",q:"What if two requests charge Ana at once?",h:"Transactions must not trip each other",b:`<p>Both read a balance of 100, both write 90, and one charge is lost. It should be 80.</p><p><b>Isolation</b> keeps transactions running at the same time from seeing each other's half-done work. The strictest level makes them behave as if they ran one after another.</p>`,k:"Isolation: concurrent transactions do not see each other's half-done work.",f:"Real databases offer several isolation levels that trade strictness for speed. Check your database's default."},
{t:"Durability",tag:"STEP 4",q:"What if the power goes out right after commit?",h:"Committed means kept",b:`<p><b>Durability</b> means that once the database confirms a commit, the change survives a crash or power cut.</p><p>Most databases achieve this by writing a log to disk before they confirm.</p>`,k:"Durability: a confirmed commit is not lost."},
{t:"Keep it short",tag:"STEP 5",q:"Can we put the LLM call inside the transaction?",h:"Never hold a transaction open while waiting",b:`<p>An open transaction can hold locks that make other requests wait. An LLM call may take many seconds.</p><p>Do the slow call first, then open a short transaction for the quick changes.</p>`,k:"Keep transactions short. No slow external calls inside.",f:"8 s and 0.01 s are example numbers."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to Ana's 10 credits now?",h:"ACID for one charge",b:`<p>Balance and usage record change together or not at all. The balance never goes below 0. Two charges at once both count. A crash after commit loses nothing.</p><p>Those four guarantees are called <b>ACID</b>.</p>`,k:"ACID: atomic, consistent, isolated, durable."}];
const LEARN=["Why half-done changes are dangerous","What a transaction and atomicity are","What consistency means","What isolation means","What durability means","Why to keep transactions short"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Both changes are undone, so nothing is half done",1,"Right. That is atomicity."],["Only the first change stays",0,"No. A transaction never leaves just part of its changes."],["The database retries until it works",0,"No. It undoes the changes; retrying is the app's decision."]];

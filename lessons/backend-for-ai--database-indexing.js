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
/* Running example: find all messages of user 1 (Ana) in a table of 1,000,000 rows. Numbers are examples. */
const fmtN=v=>Math.round(v).toLocaleString("en-US");
function buildWorld(){initW();let g;
/* 0 full scan */
g=add(0,CARD(30,90,540,250,"Table messages: 1,000,000 rows (example)","table-2"));
W.cells=[];W.ana=[];for(let r=0;r<5;r++)for(let c=0;c<12;c++){const i=r*12+c;const rc=RECT(g,56+c*42,150+r*30,36,22,"#f6efe3",{stroke:EDGE,sw:1.2});W.cells.push(rc);if(i%7==3)W.ana.push(rc)}
txt(g,56,325,"rows checked:",{fs:13,fill:MUTE});W.c0=txt(g,170,326,"0",{fs:15,wt:700});
add(0,P("the database reads every row to find Ana's",300,385,"bad",{icon:"x",fs:13}));
add(0,NOTE(440,"This is a full scan. It gets slower as the table grows."));add(0,NOTE(463,"Only 60 rows are drawn here, standing for the whole table."));
/* 1 index */
g=add(1,CARD(30,90,540,200,"Index on user_id (sorted)","list-ordered"));TBL(g,50,145,[110,370],[["user_id","where its rows are stored"],["1","rows 17, 902, 40113"],["2","rows 5, 88"],["3","rows 6, 311"]],{h:30,hl:[1]});
add(1,P("look up user 1, jump straight to its rows",300,345,"ok",{icon:"check",fs:13}));
add(1,NOTE(400,"An index is a separate sorted list of one column's values."));add(1,NOTE(423,"Like the index at the back of a book: find the entry, go to the page."));
/* 2 b-tree */
g=add(2,G());
const nd=(t,x,y,k)=>{const p=pill(g,t,{fs:13,...K[k]});S(p,{x,y});return p};
[[300,150,110,230],[300,150,300,230],[300,150,490,230],[110,250,70,330],[110,250,140,330],[110,250,210,330],[140,350,200,420]].forEach(a=>{arrow(g,a[0],a[1],a[2],a[3]-16,{stroke:a[0]==300&&a[2]!=110?"#c9bfae":"#5c5248"})});
nd("user_id 1 to 99",300,130,"ok");nd("1-33",110,230,"ok");nd("34-66",300,230,"plain");nd("67-99",490,230,"plain");nd("1-11",70,330,"plain");nd("12-22",140,330,"ok");nd("23-33",210,330,"plain");nd("user 12: rows 17, 902",200,420,"ok",{});
add(2,NOTE(480,"Each hop throws away most of the remaining rows."));add(2,NOTE(503,"Real nodes hold hundreds of keys, so 1,000,000 rows need"));add(2,NOTE(526,"only about 3 to 4 hops (it depends on key size)."));
/* 3 composite */
g=add(3,CARD(30,90,540,250,"Index on user_id and day, in that order","list-ordered"));TBL(g,50,145,[120,120,240],[["user_id","day","row"],["1","Mon","17"],["1","Tue","902"],["1","Wed","40113"],["2","Mon","5"],["2","Tue","88"],["3","Mon","6"]],{hl:[1,2,3],h:26});
add(3,P("user_id = 1 and day = Tue: fast",300,385,"ok",{icon:"check",fs:13}));add(3,P("user_id = 1 alone: fast",300,430,"ok",{icon:"check",fs:13}));add(3,P("day = Tue alone: weak, first column missing",300,475,"bad",{icon:"x",fs:13}));
add(3,NOTE(525,"The list is sorted by the first column, then the second."));
/* 4 hurts */
g=add(4,G());
add(4,P("1 new message",300,125,"amb",{icon:"message-square",fs:14}));
["table","index 1","index 2","index 3"].forEach((t,i)=>{const x=90+i*140;arrow(g,300,145,x,225,{});add(4,P(t,x,250,i?"blue":"ok",{fs:13}))});
W.w4=add(4,txt(svg,300,340,"writes for one insert: 0",{fs:17,wt:700,a:"middle"}));
add(4,P("every index must be updated on every write",300,400,"bad",{icon:"x",fs:13}));
add(4,NOTE(455,"Each index also takes disk space. Counts are examples:"));add(4,NOTE(478,"one table write plus three index writes."));
/* 5 what to index */
g=add(5,CARD(30,90,540,330,"Which columns to index","list-checks"));
[["user_id","filtered in every query","index","ok"],["day","filtered together with user_id","add to the index","blue"],["text","searched by meaning, not by equality","skip","bad"],["is_deleted","only two values, matches half the rows","skip","bad"]].forEach((r,i)=>{const y=160+i*62;txt(g,50,y,r[0],{fs:14,wt:700});txt(g,50,y+21,r[1],{fs:12,fill:MUTE});PL(g,r[2],470,y+8,r[3],{fs:12.5})});
add(5,NOTE(465,"Check, do not guess: ask the database for its query plan"));add(5,NOTE(488,"(often written EXPLAIN) to see whether an index is used."));
/* 6 solved */
g=add(6,CARD(30,90,540,260,"Find all messages of Ana (example numbers)","search"));
txt(g,50,160,"Without index",{fs:13,wt:700});RECT(g,50,172,400,22,"#e8dfd2",{stroke:EDGE});W.b6a=BAR(g,50,172,22,BAD);W.t6a=txt(g,470,189,"0",{fs:13,wt:700,fill:BAD});
txt(g,50,240,"With index",{fs:13,wt:700});RECT(g,50,252,400,22,"#e8dfd2",{stroke:EDGE});W.b6b=BAR(g,50,252,22,GOOD);W.t6b=txt(g,470,269,"0",{fs:13,wt:700,fill:GOOD});
txt(g,50,312,"rows or nodes read to find Ana's rows",{fs:12,fill:MUTE});
add(6,P("same answer, a fraction of the work",300,395,"ok",{icon:"circle-check",fs:14}));
add(6,NOTE(450,"The price: slower writes and more disk space."));
fin();}
const STEPS=mkSteps(7,{
0:tl=>{tl.to(W.cells,{attr:{fill:"#fde68a"},stagger:.04,duration:.2},1.2);count(tl,W.c0,0,1000000,1.2,2.5,fmtN);tl.to(W.ana,{attr:{fill:"#9ccf6a"},duration:.4},4.2)},
4:tl=>count(tl,W.w4,1,4,2.6,1.2,v=>"writes for one insert: "+Math.round(v)),
6:tl=>{tl.to(W.b6a,{attr:{width:400},duration:1.2},1.4);count(tl,W.t6a,0,1000000,1.4,1.2,fmtN);tl.to(W.b6b,{attr:{width:4},duration:.4},2.8);count(tl,W.t6b,0,4,2.8,.6,v=>Math.round(v))}});
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is a simple lookup slow?",h:"The database reads every row",b:`<p>Our messages table has 1,000,000 rows. We ask for all messages of user 1, Ana.</p><p>With no help, the database checks row after row until the end. That is a <b>full scan</b>, and it slows down as the table grows.</p>`,k:"Without an index, finding a few rows means reading all rows.",f:"1,000,000 is an example size. The 60 squares only stand for the whole table."},
{t:"Index",tag:"STEP 1",q:"How can it skip the rows that do not matter?",h:"An index is a sorted lookup list",b:`<p>An <b>index</b> is a separate list of one column's values, kept sorted, with the place where each value's rows are stored.</p><p>To find Ana's rows, look her up in the list and jump straight to them.</p>`,k:"Sorted lookup list: find the entry, then jump to the rows."},
{t:"B-tree",tag:"STEP 2",q:"How is the list searched quickly?",h:"A tree of ranges",b:`<p>Most databases store the index as a <b>B-tree</b>: a tree where each node splits the values into ranges. Start at the top, pick the range that contains 12, go down.</p><p>Each hop throws away most of the remaining rows.</p>`,k:"A few hops down the tree replace a scan of everything.",f:"The ranges are simplified. Real nodes hold hundreds of keys, so about 3 to 4 levels cover millions of rows."},
{t:"Composite index",tag:"STEP 3",q:"What if we filter on two columns?",h:"One index on two columns",b:`<p>A <b>composite index</b> covers several columns in a fixed order. This one is sorted by user_id, then by day.</p><p>It works best when the query uses the first column. Asking only about day skips the first column, so the sorted order barely helps.</p>`,k:"Column order matters: the first column leads.",f:"Exact behaviour differs between databases. Check your database's documentation."},
{t:"Costs",tag:"STEP 4",q:"So should we index everything?",h:"Indexes make writes slower",b:`<p>Every index is a separate sorted list that must be updated whenever a row is added, changed or removed. It also takes disk space.</p><p>One message with three indexes means four writes: the table and three indexes.</p>`,k:"Indexes speed up reads and cost writes and space.",f:"Three indexes is an example."},
{t:"What to index",tag:"STEP 5",q:"Which columns deserve one?",h:"Index what you filter on",b:`<p>Index columns that many queries filter on and that narrow the result a lot, like user_id.</p><p>Skip a column with only two values: the index still matches about half the table. Message text searched by meaning needs a different tool, covered in later lessons on vector search.</p>`,k:"Index columns that narrow the result. Measure, do not guess."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did we gain for Ana's query?",h:"Same answer, far less work",b:`<p>With an index on user_id, the database walks a few nodes and jumps to Ana's rows. Without it, it read 1,000,000 rows.</p><p>The price is slower writes and extra disk space.</p>`,k:"An index trades write cost and space for fast reads.",f:"Both counts are example numbers, not measurements."}];
const LEARN=["What a full scan is","What an index is","How a B-tree finds a value","How composite indexes work","What indexes cost","Which columns to index"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Reads get faster, writes get slower and use more space",1,"Right. Every index must be kept up to date on each write."],["Everything gets faster, so index every column",0,"No. Each extra index slows writes and uses disk space."],["Indexes only matter for tiny tables",0,"No. They matter most for big tables."]];

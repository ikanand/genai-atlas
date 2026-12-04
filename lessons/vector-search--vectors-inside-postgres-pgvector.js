/* Running example: an "articles" table in Postgres (1,000,000 rows, example) that needs "5 nearest articles for this question, for tenant 7". SQL follows the pgvector extension. Row counts and percentages are examples. */
let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...k)=>{const kk=k.flat();out(tl,ALL.filter(e=>!kk.includes(e)),0,.4)};
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const G=()=>reg(mk("g",{},svg));
/* code block: lines = strings; hi = index of highlighted line(s) */
function code(x,y,w,lines,hi,title){const g=G();const h=lines.length*24+24;box(g,x,y,w,h,{fill:"#fbf3e2"});lines.forEach((l,i)=>{if(hi&&hi.includes(i))mk("rect",{x:x+6,y:y+10+i*24,width:w-12,height:22,rx:5,fill:"#fde68a"},g);txt(g,x+16,y+26+i*24,l,{fs:13,wt:hi&&hi.includes(i)?700:500})});return g}
function buildWorld(){resetWorld();ALL=[];
/* 0 */
W.t0=P("1,000,000 articles, already in Postgres",300,56,{fs:15,icon:"database",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.pg=G();panel(W.pg,40,100,230,130,"Postgres","database",{head:GREENBG});txt(W.pg,56,166,"articles table",{fs:14,wt:700});txt(W.pg,56,190,"id, tenant_id, title, body",{fs:12.5,fill:MUTE});txt(W.pg,56,212,"transactions, backups",{fs:12.5,fill:MUTE});
W.vdb=G();panel(W.vdb,330,100,230,130,"Vector database","scatter-chart",{head:"#fde9d6"});txt(W.vdb,346,166,"copy of the ids",{fs:14,wt:700});txt(W.vdb,346,190,"+ their vectors",{fs:12.5,fill:MUTE});txt(W.vdb,346,212,"another system to run",{fs:12.5,fill:MUTE});
W.sy=G();arrow(W.sy,270,150,330,150);arrow(W.sy,330,190,270,190);W.syl=pill(W.sy,"sync job",{fs:12.5,fill:"#fff3d1",stroke:EDGE});S(W.syl,{x:300,y:260});
W.x0=P("copies can drift apart",300,310,{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});
W.n0=T(300,372,"A new article is added, edited or deleted in Postgres.",{fs:13,fill:MUTE,a:"middle"});
W.n0b=T(300,394,"The vector copy must be updated too, or search returns stale results.",{fs:13,fill:MUTE,a:"middle"});
W.n0c=T(300,416,"Can Postgres store the vectors itself?",{fs:13,fill:MUTE,a:"middle"});
/* 1 column */
W.c1=code(40,96,520,["CREATE EXTENSION vector;","","ALTER TABLE articles","  ADD COLUMN embedding vector(768);"],[3]);
W.tb=G();panel(W.tb,40,236,520,200,"articles (3 rows shown)","table-2");
txt(W.tb,56,296,"id",{fs:12,fill:MUTE,wt:600});txt(W.tb,100,296,"tenant_id",{fs:12,fill:MUTE,wt:600});txt(W.tb,200,296,"title",{fs:12,fill:MUTE,wt:600});txt(W.tb,380,296,"embedding vector(768)",{fs:12,fill:"#2c4a17",wt:700});
W.tbr=[["1","7","Reset your password","[0.12, -0.03, 0.88, ...]"],["2","7","Fix login problems","[0.10, -0.01, 0.79, ...]"],["3","9","Billing FAQ","[-0.45, 0.31, 0.02, ...]"]].map((r,i)=>{const g=mk("g",{},W.tb);const y=326+i*34;mk("rect",{x:50,y:y-17,width:500,height:28,rx:5,fill:i<2?"#e6f1dc":"#f2ead9","fill-opacity":.7},g);txt(g,56,y+2,r[0],{fs:13,wt:700});txt(g,120,y+2,r[1],{fs:13,wt:700,a:"middle"});txt(g,200,y+2,r[2],{fs:12.5});txt(g,380,y+2,r[3],{fs:12,fill:"#2c4a17"});return g});
W.n1=T(300,470,"An extension adds a new column type: a vector of fixed length.",{fs:13,fill:MUTE,a:"middle"});
W.n1b=T(300,492,"The 768 must match the embedding model that makes the vectors.",{fs:13,fill:MUTE,a:"middle"});
W.n1c=T(300,514,"The vectors live in the same row as the article.",{fs:13,fill:MUTE,a:"middle"});
/* 2 operators */
W.c2=code(40,96,520,["SELECT id, title","FROM articles","ORDER BY embedding <=> $1","LIMIT 5;"],[2]);
W.op=G();panel(W.op,40,236,520,180,"Distance operators in pgvector","ruler");
[["<=>","cosine distance","smaller is closer"],["<->","Euclidean (L2) distance","straight-line"],["<#>","negative inner product","sign flipped"]].forEach((r,i)=>{const y=296+i*38;mk("rect",{x:52,y:y-18,width:496,height:32,rx:6,fill:i==0?"#fde68a":"#f2ead9","fill-opacity":.8},W.op);txt(W.op,64,y+3,r[0],{fs:15,wt:700});txt(W.op,120,y+3,r[1],{fs:13,wt:700});txt(W.op,330,y+3,r[2],{fs:11.5,fill:MUTE})});
W.n2=T(300,454,"$1 is the query's vector, from the same embedding model.",{fs:13,fill:MUTE,a:"middle"});
W.n2b=T(300,476,"With no index, Postgres compares every row: exact, but slow",{fs:13,fill:MUTE,a:"middle"});
W.n2c=T(300,498,"at a million rows. Distances are in Similarity and distance.",{fs:13,fill:MUTE,a:"middle"});
/* 3 indexes */
W.c3=code(40,96,520,["CREATE INDEX ON articles","  USING hnsw (embedding vector_cosine_ops);"],[1]);
W.ix=G();[["HNSW","Layered graph (HNSW lesson)","Better speed and recall; slower to build; more memory; can be created on an empty table","hnsw.ef_search","#cfe5b4"],["IVFFlat","Lists of vectors (IVF lesson)","Faster to build, less memory; build it after the data is loaded; needs the lists setting","ivfflat.probes","#dbe7ff"]].forEach((o,i)=>{const x=40+i*270;box(W.ix,x,190,250,238,{fill:o[4]});txt(W.ix,x+16,222,o[0],{fs:18,wt:700});txt(W.ix,x+16,246,o[1],{fs:12,fill:MUTE});
const words=o[2].split(" ");let line="",ln=0;words.forEach(w=>{if((line+" "+w).trim().length>28){txt(W.ix,x+16,280+ln*22,line.trim(),{fs:13});ln++;line=w}else line+=" "+w});txt(W.ix,x+16,280+ln*22,line.trim(),{fs:13});
txt(W.ix,x+16,386,"query-time setting:",{fs:12,fill:MUTE});txt(W.ix,x+16,408,o[3],{fs:14,wt:700})});
W.n3=T(300,462,"An index makes the search approximate: faster, with a small recall loss.",{fs:13,fill:MUTE,a:"middle"});
W.n3b=T(300,484,"Use cosine, L2 or inner-product index options to match your operator.",{fs:13,fill:MUTE,a:"middle"});
/* 4 filter funnel */
W.c4=code(40,96,520,["SELECT id, title FROM articles","WHERE tenant_id = 7","ORDER BY embedding <=> $1 LIMIT 5;"],[1]);
const FN=[["index scan returns candidates","40",520,"#dbe7ff"],["filter keeps tenant 7 only","4",52,"#fde68a"],["we asked for","5",0,"#fde9d6"]];
W.fn=G();FN.forEach((r,i)=>{const y=222+i*54;txt(W.fn,60,y,r[0],{fs:13.5,wt:700});if(i<2){mk("rect",{x:60,y:y+10,width:420,height:20,rx:6,fill:"#e8dfd2"},W.fn);mk("rect",{x:60,y:y+10,width:i==0?420:42,height:20,rx:6,fill:r[3]},W.fn)}txt(W.fn,540,y+26,r[1],{fs:20,wt:700,a:"end",fill:i==1?BAD:TXT})});
W.fx=P("only 4 rows come back, not 5",300,418,{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});
W.n4=T(300,462,"The approximate index is scanned first, then the filter runs.",{fs:13,fill:MUTE,a:"middle"});
W.n4b=T(300,484,"Example: tenant 7 owns 10% of rows, so about 4 of 40 remain.",{fs:13,fill:MUTE,a:"middle"});
W.n4c=T(300,506,"Fixes: iterative scans (pgvector 0.8.0), larger ef_search, partitions.",{fs:13,fill:MUTE,a:"middle"});
/* 5 when enough */
W.wn=G();[["Good fit","Data already in Postgres; you want joins, transactions and one backup","#e6f1dc","circle-check"],["Also useful","Filters on ordinary columns, plus row-level access rules in the same database","#dbe7ff","filter"],["Look further","Very large collections or heavy search load that needs its own scaling","#fff3d1","arrow-up-right"]].forEach((o,i)=>{const y=100+i*104;box(W.wn,40,y,520,88,{fill:o[2]});const ic=iconEl(o[3],20);ic.setAttribute("x",58);ic.setAttribute("y",y+14);W.wn.appendChild(ic);txt(W.wn,92,y+30,o[0],{fs:15,wt:700});
const w=o[1].split(" ");let line="",ln=0;w.forEach(x=>{if((line+" "+x).trim().length>60){txt(W.wn,60,y+56+ln*20,line.trim(),{fs:13});ln++;line=x}else line+=" "+x});txt(W.wn,60,y+56+ln*20,line.trim(),{fs:13})});
W.n5=T(300,430,"Many teams start inside Postgres and move only if measurements say so.",{fs:13,fill:MUTE,a:"middle"});
W.n5b=T(300,452,"Compare options in Choosing a vector store.",{fs:13,fill:MUTE,a:"middle"});
/* 6 solved */
W.c6=code(40,96,520,["SELECT id, title FROM articles","WHERE tenant_id = 7","ORDER BY embedding <=> $1","LIMIT 5;"],null);
W.res=G();panel(W.res,40,236,520,150,"Result (example rows)","list",{head:"#cfe5b4"});
W.resr=[["1","Reset your password","0.08"],["2","Fix login problems","0.11"],["3","Account lockout rules","0.19"]].map((r,i)=>{const g=mk("g",{},W.res);const y=296+i*30;mk("rect",{x:52,y:y-16,width:496,height:26,rx:5,fill:"#e6f1dc","fill-opacity":.8},g);txt(g,64,y+2,r[0],{fs:13,wt:700});txt(g,90,y+2,r[1],{fs:13,wt:700});txt(g,540,y+2,"distance "+r[2],{fs:12.5,a:"end",fill:MUTE});return g});
W.n6=T(300,424,"One database, one copy of each article, one transaction when it changes.",{fs:13,fill:MUTE,a:"middle"});
W.n6b=T(300,446,"Distances are example numbers. Rows 4 and 5 are omitted here.",{fs:13,fill:MUTE,a:"middle"});
hid(ALL);
}
const STEPS=[
tl=>{only(tl,[W.t0,W.pg,W.vdb,W.sy,W.x0,W.n0,W.n0b,W.n0c]);inn(tl,W.t0,.3,{x:300,y0:56});tl.to(W.pg,{autoAlpha:1,duration:.5},.8);tl.to(W.vdb,{autoAlpha:1,duration:.5},1.6);tl.to(W.sy,{autoAlpha:1,duration:.5},2.4);inn(tl,W.x0,3.4,{x:300,y0:310});inn(tl,W.n0,4.4);inn(tl,W.n0b,5.1);inn(tl,W.n0c,5.9)},
tl=>{only(tl,[W.c1,W.tb,W.n1,W.n1b,W.n1c]);tl.to(W.c1,{autoAlpha:1,duration:.5},.3);tl.to(W.tb,{autoAlpha:1,duration:.5},1.6);W.tbr.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,x:14},{autoAlpha:1,x:0,duration:.35},2.0+i*.3));inn(tl,W.n1,3.6);inn(tl,W.n1b,4.3);inn(tl,W.n1c,5.0)},
tl=>{only(tl,[W.c2,W.op,W.n2,W.n2b,W.n2c]);tl.to(W.c2,{autoAlpha:1,duration:.5},.3);tl.to(W.op,{autoAlpha:1,duration:.5},1.8);inn(tl,W.n2,3.6);inn(tl,W.n2b,4.3);inn(tl,W.n2c,5.0)},
tl=>{only(tl,[W.c3,W.ix,W.n3,W.n3b]);tl.to(W.c3,{autoAlpha:1,duration:.5},.3);tl.to(W.ix,{autoAlpha:1,duration:.5},1.6);inn(tl,W.n3,3.6);inn(tl,W.n3b,4.3)},
tl=>{only(tl,[W.c4,W.fn,W.fx,W.n4,W.n4b,W.n4c]);tl.to(W.c4,{autoAlpha:1,duration:.5},.3);tl.to(W.fn,{autoAlpha:1,duration:.5},1.4);inn(tl,W.fx,3.2,{x:300,y0:418});inn(tl,W.n4,4.2);inn(tl,W.n4b,4.9);inn(tl,W.n4c,5.6)},
tl=>{only(tl,[W.wn,W.n5,W.n5b]);tl.to(W.wn,{autoAlpha:1,duration:.5},.4);inn(tl,W.n5,2.6);inn(tl,W.n5b,3.3)},
tl=>{only(tl,[W.c6,W.res,W.n6,W.n6b]);tl.to(W.c6,{autoAlpha:1,duration:.5},.3);tl.to(W.res,{autoAlpha:1,duration:.5},1.4);W.resr.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,x:14},{autoAlpha:1,x:0,duration:.35},1.9+i*.3));inn(tl,W.n6,3.6);inn(tl,W.n6b,4.3)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Do I need a second database just to search by meaning?",h:"Articles live in Postgres already",b:`<p>Our 1,000,000 articles are rows in a <b>Postgres</b> table, a relational database. For search by meaning we could add a separate vector database.</p><p>That means two copies to keep in sync, and stale vectors whenever they drift.</p>`,k:"Every extra copy of the data is something to keep correct.",f:"1,000,000 rows is an example size."},
{t:"Column",tag:"STEP 1",q:"Can Postgres hold a vector?",h:"A vector column in the article row",b:`<p>The <b>pgvector</b> extension, an add-on for Postgres, adds a <b>vector</b> column type. We add <b>embedding vector(768)</b>, a list of 768 numbers per row.</p><p>The vector sits in the same row as the article text, so they change together.</p>`,k:"pgvector stores embeddings as an ordinary column.",f:"768 is an example; it must equal your embedding model's length."},
{t:"Query",tag:"STEP 2",q:"How do I ask for the nearest rows?",h:"Order by distance",b:`<p>Write an ordinary query: <b>ORDER BY embedding &lt;=&gt; $1 LIMIT 5</b>. The operator <b>&lt;=&gt;</b> is cosine distance, and $1 is the query's vector.</p><p>Without an index, Postgres compares every row. The answer is exact but slow at scale.</p>`,k:"Nearest-vector search is just ORDER BY distance LIMIT n.",f:"Other operators: &lt;-&gt; for Euclidean distance and &lt;#&gt; for negative inner product."},
{t:"Index",tag:"STEP 3",q:"How do I make it fast?",h:"Add an HNSW or IVFFlat index",b:`<p>Create an index with <b>USING hnsw</b> or <b>USING ivfflat</b>. Both are the approximate indexes from the earlier lessons.</p><p>HNSW usually gives a better speed and recall balance but builds slower and uses more memory. Each has a query-time setting.</p>`,k:"An index trades a little recall for much more speed.",f:"Build and memory comparisons follow the pgvector documentation. Check the version you run."},
{t:"Filter",tag:"STEP 4",q:"What about WHERE clauses?",h:"Filters can leave too few rows",b:`<p>Add <b>WHERE tenant_id = 7</b> and the index is scanned first, then the filter runs. If the scan finds 40 candidates and tenant 7 owns 10% of rows, about <b>4</b> survive, not 5.</p><p>Newer pgvector versions can keep scanning (iterative scans), or you can partition by tenant.</p>`,k:"With an approximate index, filtering happens after the scan.",f:"The 10% share is an example. Iterative scans came in pgvector 0.8.0; check your version."},
{t:"Enough?",tag:"STEP 5",q:"When is Postgres enough?",h:"Often, until scale says otherwise",b:`<p>It fits well when your data is already in Postgres and you want joins, transactions and one backup.</p><p>Very large collections or heavy search traffic may need a dedicated store. Measure before moving.</p>`,k:"Start where your data is; move when measurements demand it.",f:"No single size limit applies. It depends on hardware, index and workload."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did we end up with?",h:"One query, one database",b:`<p>The same table holds the article, its tenant and its vector. One SQL statement returns the 5 nearest articles for tenant 7.</p><p>No sync job, no second copy to keep correct.</p>`,k:"pgvector: vector search as a feature of the database you already run.",f:"The result rows are example data."}];
const LEARN=["Why a second copy is a cost","What the vector column is","How a nearest query is written","How indexes speed it up","Why filters can return too few rows","When Postgres is enough"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["ORDER BY embedding <=> $1 LIMIT 5",1,"Right. Order by the distance operator and limit the rows."],["SELECT MAX(embedding)",0,"No. A maximum of vectors does not find nearest neighbours."],["GROUP BY embedding",0,"No. Grouping does not rank rows by distance."]];

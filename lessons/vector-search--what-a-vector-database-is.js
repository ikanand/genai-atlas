/* Running example: a tiny help centre. Vectors have 3 numbers so you can see them; real ones have hundreds. All numbers are examples. */
const R=[[1,[.9,.1,.2],"Reset your password","account"],[2,[.1,.9,.1],"Update billing address","billing"],[3,[.7,.2,.6],"Change login email","account"],[4,[.2,.1,.9],"Export your data","privacy"]];
const Q=[.8,.2,.1];
const dotp=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),nrm=a=>Math.sqrt(dotp(a,a)),cosv=(a,b)=>dotp(a,b)/(nrm(a)*nrm(b));
const f2=v=>"["+v.map(x=>x.toFixed(1)).join(", ")+"]";
const CS=R.map(r=>cosv(Q,r[1]));
let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...keep)=>{const k=keep.flat();out(tl,ALL.filter(e=>!k.includes(e)),0,.4)};
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});g.px=x;g.py=y;return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const G=()=>reg(mk("g",{},svg));
function buildWorld(){resetWorld();ALL=[];
/* 0 problem: bare vectors */
W.raw=G();panel(W.raw,40,110,520,250,"A file of vectors","file-text");
W.rawRows=R.map((r,i)=>{const g=mk("g",{},W.raw);txt(g,64,176+i*44,"row "+i,{fs:14,fill:MUTE,wt:600});txt(g,150,176+i*44,f2(r[1]),{fs:17,wt:700});return g});
W.q0=P("I forgot my password",300,60,{fs:16,icon:"message-square",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});
W.x0=P("which text is row 2?",300,410,{fs:15,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});
W.n0a=T(300,470,"A vector is only numbers. It does not say which article it came from,",{fs:13,fill:MUTE,a:"middle"});
W.n0b=T(300,492,"or when it changed, or who may read it.",{fs:13,fill:MUTE,a:"middle"});
/* 1 one record */
W.rec=G();panel(W.rec,40,110,520,300,"One record","database",{head:GREENBG});
const RL=[["id","1"],["vector",f2(R[0][1])],["text","Reset your password"],["metadata","topic = account, date = 2025-03-02"]];
RL.forEach((r,i)=>{const y=180+i*58;mk("rect",{x:60,y:y-24,width:480,height:46,rx:8,fill:["#fffaf3","#dbe7ff","#fff3d1","#e6f1dc"][i],stroke:EDGE,"stroke-width":1.4},W.rec);txt(W.rec,76,y+4,r[0],{fs:13,fill:MUTE,wt:600});txt(W.rec,176,y+5,r[1],{fs:i==3?14:17,wt:700})});
W.n1a=T(300,456,"Search uses the vector. You show the user the text.",{fs:13.5,fill:MUTE,a:"middle"});
W.n1b=T(300,478,"The metadata lets you filter and tell sources apart.",{fs:13.5,fill:MUTE,a:"middle"});
W.n1c=T(300,500,"The id lets you find, update or delete the record later.",{fs:13.5,fill:MUTE,a:"middle"});
/* 2 collection + index */
W.col=G();panel(W.col,30,180,540,250,"Collection: help_articles","table-2",{head:GREENBG});
["id","vector","text","topic"].forEach((h,i)=>txt(W.col,[48,86,216,414][i],226,h,{fs:12,fill:MUTE,wt:600}));W.cosh=T(552,226,"cosine",{fs:12,fill:MUTE,wt:600,a:"end"});
W.crow=R.map((r,i)=>{const g=mk("g",{},W.col);const y=258+i*40;mk("rect",{x:40,y:y-16,width:520,height:32,rx:6,fill:["#e6f1dc","#fff3d1","#e4dcf7","#dbe7ff"][i],"fill-opacity":.75},g);
txt(g,48,y+5,r[0],{fs:13,wt:700});txt(g,86,y+5,f2(r[1]),{fs:13,wt:600});txt(g,216,y+5,r[2],{fs:13,wt:600});txt(g,414,y+5,r[3],{fs:13,fill:MUTE});return g});
W.cos=R.map((r,i)=>T(552,258+i*40+5,"0.000",{fs:13,wt:700,a:"end"}));
W.ixp=P("index: a shortcut for finding near vectors fast",300,126,{fs:13.5,icon:"zap",fill:BLUE,stroke:EDGE,tc:TXT,ic:TXT});
W.c2a=T(300,468,"A collection holds records that share one vector size, like a table.",{fs:13,fill:MUTE,a:"middle"});
W.c2b=T(300,490,"The index is built over the collection (how: next lessons).",{fs:13,fill:MUTE,a:"middle"});
/* 3 query */
W.q3=P("I forgot my password",300,70,{fs:16,icon:"message-square",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});
W.qv=P("embedding "+f2(Q),300,128,{fs:15,icon:"hash",fill:"#dbe7ff",stroke:EDGE});
W.qa=reg(arrow(svg,300,90,300,108));
W.res=R.map((r,i)=>{const g=mk("rect",{x:36,y:258+i*40-18,width:528,height:36,rx:8,fill:"none",stroke:GOOD,"stroke-width":3},svg);return reg(g)});
W.n3a=T(300,468,"The database scores the query against the records and keeps the top 2.",{fs:13,fill:MUTE,a:"middle"});
W.n3b=T(300,490,"Cosine similarity, from the numbers above: 1.0 means same direction.",{fs:13,fill:MUTE,a:"middle"});
/* 4 CRUD */
W.ops=G();[["Create / upsert","Add a record. Upsert means","insert it, or replace it if","the id already exists.","square-plus"],["Read","Get a record by id, or","search for the nearest","records to a query vector.","search"],["Update","The text changed, so embed","it again and upsert the new","vector under the same id.","pencil"],["Delete","Remove a record by id, so","outdated articles never come","back in search results.","trash-2"]].forEach((o,i)=>{const x=40+(i%2)*270,y=110+Math.floor(i/2)*170;panel(W.ops,x,y,250,150,o[0],o[4]);o.slice(1,4).forEach((l,j)=>txt(W.ops,x+14,y+68+j*22,l,{fs:12.5,fill:i==99?TXT:TXT}))});
W.n4=T(300,480,"A database changes one record without rewriting a whole file.",{fs:13,fill:MUTE,a:"middle"});
W.n4b=T(300,502,"The index is updated too, so search sees the change.",{fs:13,fill:MUTE,a:"middle"});
/* 5 compare */
W.cmp=G();[["Vector library","icon:code","Index only, inside your program (Faiss is one). You store text and handle updates yourself.","#fff3d1"],["Vector database","database","Stores vectors, text and metadata, with index, filters and updates behind an API.","#e6f1dc"],["Search engine","search","Built for keyword search; many also store vectors now, so one system can do both.","#dbe7ff"]].forEach((o,i)=>{const y=110+i*130;box(W.cmp,40,y,520,112,{fill:o[3]});txt(W.cmp,60,y+30,o[0],{fs:16,wt:700});const words=o[2].split(" ");let ln="",ls=[];words.forEach(w=>{if((ln+" "+w).length>56){ls.push(ln);ln=w}else ln=(ln?ln+" ":"")+w});ls.push(ln);ls.forEach((l,j)=>txt(W.cmp,60,y+58+j*22,l,{fs:13,fill:TXT}))});
W.n5=T(300,520,"Which one fits depends on what you already run (see Choosing a vector store).",{fs:12.5,fill:MUTE,a:"middle"});
/* 6 solved */
W.q6=P("I forgot my password",300,60,{fs:14,icon:"message-square",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});
W.db6=P("vector database",300,130,{fs:15,icon:"database",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.a6a=reg(arrow(svg,300,82,300,106));W.a6b=reg(arrow(svg,300,152,300,170));
W.out6=G();box(W.out6,40,220,520,200,{fill:"#e6f1dc"});txt(W.out6,60,254,"Top result, cosine "+CS[0].toFixed(3),{fs:13,fill:MUTE,wt:600});txt(W.out6,60,296,R[0][2],{fs:22,wt:700});txt(W.out6,60,336,"topic = account, date = 2025-03-02",{fs:14,fill:TXT});txt(W.out6,60,376,"Second: "+R[2][2]+" ("+CS[2].toFixed(3)+")",{fs:14,fill:MUTE});
W.out6b=P("answer",300,190,{fs:14,icon:"circle-check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.n6=T(300,460,"One store keeps vector, text and metadata together.",{fs:12.5,fill:MUTE,a:"middle"});
hid(ALL);
}
const STEPS=[
tl=>{inn(tl,W.q0,.3,{x:300,y0:60});tl.to(W.raw,{autoAlpha:1,duration:.5},.8);W.rawRows.forEach((g,i)=>inn(tl,g,1.2+i*.3));inn(tl,W.x0,3.0,{x:300,y0:410});inn(tl,W.n0a,3.8);inn(tl,W.n0b,4.3)},
tl=>{only(tl,[]);tl.to(W.rec,{autoAlpha:1,duration:.5},.6);inn(tl,W.n1a,2.0);inn(tl,W.n1b,3.2);inn(tl,W.n1c,4.4)},
tl=>{only(tl,[W.col]);tl.to(W.col,{autoAlpha:1,duration:.5},.5);W.crow.forEach((g,i)=>inn(tl,g,.9+i*.25));inn(tl,W.ixp,2.8,{x:300,y0:126});inn(tl,W.c2a,4.0);inn(tl,W.c2b,4.6)},
tl=>{only(tl,[W.col,W.cosh,...W.cos,W.q3,W.qv,W.qa,W.res[0],W.res[2],W.n3a,W.n3b]);tl.set(W.col,{autoAlpha:1},0);tl.set(W.ixp,{autoAlpha:0},0);tl.to(W.cosh,{autoAlpha:1,duration:.3},1.8);W.cos.forEach(c=>tl.to(c,{autoAlpha:1,duration:.2},2.2));inn(tl,W.q3,.4,{x:300,y0:70});tl.to(W.qa,{autoAlpha:1,duration:.3},1.0);inn(tl,W.qv,1.2,{x:300,y0:128});
CS.forEach((c,i)=>count(tl,W.cos[i],0,c,2.2+i*.3,.6,v=>v.toFixed(3)));
[0,2].forEach((i,j)=>tl.to(W.res[i],{autoAlpha:1,duration:.4},4.0+j*.3));inn(tl,W.n3a,4.6);inn(tl,W.n3b,5.2)},
tl=>{only(tl,[W.ops,W.n4,W.n4b]);tl.to(W.ops,{autoAlpha:1,duration:.5},.5);inn(tl,W.n4,2.5);inn(tl,W.n4b,3.2)},
tl=>{only(tl,[W.cmp,W.n5]);tl.to(W.cmp,{autoAlpha:1,duration:.5},.5);inn(tl,W.n5,3.0)},
tl=>{only(tl,[W.q6,W.db6,W.a6a,W.a6b,W.out6,W.out6b,W.n6]);inn(tl,W.q6,.4,{x:300,y0:60});tl.to(W.a6a,{autoAlpha:1,duration:.3},1.0);inn(tl,W.db6,1.2,{x:300,y0:130});tl.to(W.a6b,{autoAlpha:1,duration:.3},2.0);inn(tl,W.out6b,2.2,{x:300,y0:190});inn(tl,W.out6,2.8);inn(tl,W.n6,4.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"We have embeddings. Where do we keep them?",h:"Numbers alone are not enough",b:`<p>A user asks <b>"I forgot my password"</b>. We saved one embedding (a list of numbers that captures meaning) per help article, in a plain file.</p><p>Row 2 is just numbers. Which article is it, and can we change it later?</p>`,k:"A bare vector has lost its text and its context.",f:"Vectors here have 3 numbers so you can read them. Real embeddings have hundreds."},
{t:"A record",tag:"STEP 1",q:"What do we store with the vector?",h:"A record keeps four things together",b:`<p>A <b>record</b> holds an id, the vector, the original text, and <b>metadata</b>: extra fields such as topic or date.</p><p>Search runs on the vector. The text is what we show, and metadata lets us filter later.</p>`,k:"Vector database record = id + vector + text + metadata."},
{t:"Collection",tag:"STEP 2",q:"Where do many records live?",h:"Collections and an index",b:`<p>Records live in a <b>collection</b>, like a table. All vectors in it have the same length.</p><p>Next to it the database builds an <b>index</b>, a structure that finds near vectors without checking every record. How it works is the next lessons.</p>`,k:"Collection = the records. Index = the shortcut to search them."},
{t:"Query",tag:"STEP 3",q:"How do we find the right article?",h:"Embed the query, return the nearest",b:`<p>The query becomes a vector with the same embedding model. The database scores it against the records: for our example, <b>${CS[0].toFixed(3)}</b> for "Reset your password" and ${CS[2].toFixed(3)} for "Change login email".</p><p>It returns the top 2 with their text and metadata.</p>`,k:"Search = embed the query, take the nearest vectors, return their records.",f:"Cosine values are computed from the 3-number vectors shown. Here we score all 4; the index (next lessons) avoids that at scale."},
{t:"Updates",tag:"STEP 4",q:"What if the articles change?",h:"Create, read, update, delete",b:`<p>Content changes every day. The database supports <b>CRUD</b>: create, read, update and delete records by id.</p><p><b>Upsert</b> means insert, or replace if the id exists. When an article's text changes, embed it again and upsert.</p>`,k:"Re-embed changed text, then upsert under the same id."},
{t:"Which tool",tag:"STEP 5",q:"Is this just a search library?",h:"Library, database or search engine",b:`<p>A <b>vector library</b> is only the index, inside your program. A <b>vector database</b> adds storage, metadata, updates and an API.</p><p>A <b>search engine</b> started with keywords, and many now store vectors too.</p>`,k:"Pick by what you already run and how much you need around the index.",f:"Categories blur: products move between them. Check the features you need."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to our question?",h:"The password article comes back with its context",b:`<p>"I forgot my password" was embedded, matched to record 1 at <b>${CS[0].toFixed(3)}</b>, and returned with its text and metadata.</p><p>Every record stays findable, updatable and filterable.</p>`,k:"A vector database finds the nearest vectors and gives back the whole record."}];
const LEARN=["Why vectors need their text","What a record holds","Collection and index","How a query finds records","CRUD and upsert","Library vs database vs engine"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Re-embed the new text and upsert it under the same id",1,"Right. The vector must match the new text, and upsert replaces the old record."],["Leave the old vector, since the id is the same",0,"No. The old vector describes the old text, so search would match the wrong meaning."],["Delete the whole collection and start again",0,"No. Records can be changed one at a time."]];

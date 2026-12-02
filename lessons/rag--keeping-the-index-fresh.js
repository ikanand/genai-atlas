/* Running example: a help-center article about refunds is edited. The article, hashes and counts are made up for teaching. */
const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c",YEL="#fde68a",GREY="#ece4d6";
const mp=(t,x,y,o)=>{const p=pill(svg,t,o);S(p,{x,y});return p};
function buildWorld(){resetWorld();
/* 0 problem */
W.sp=panel(svg,30,30,260,170,"Source: help article","file-text");txt(W.sp,48,104,"Refund requests:",{fs:14,wt:700});txt(W.sp,48,128,"25 days",{fs:20,wt:700,fill:GOOD});txt(W.sp,48,170,"edited today (v2)",{fs:12,fill:MUTE});
W.ip=panel(svg,310,30,260,170,"Index used by search","database");txt(W.ip,328,104,"Refund requests:",{fs:14,wt:700});txt(W.ip,328,128,"20 days",{fs:20,wt:700,fill:BAD});txt(W.ip,328,170,"built last week (v1)",{fs:12,fill:MUTE});
W.gap=arrow(svg,150,204,150,204);W.gx=mp("not copied over",300,222,{fs:13,icon:"x",fill:BADBG,stroke:BAD,tc:BAD,ic:BAD});
W.q0=ck(svg,60,270,480,40,"How many days do I have to request a refund?",{fs:13,fill:AMBER,stroke:ORG});
W.a0=arrow(svg,300,312,300,342);W.ans0=mp("20 days (out of date)",300,368,{fs:15,icon:"x",fill:BADBG,stroke:BAD,tc:BAD,ic:BAD});
W.n0=txt(svg,300,426,"The article changed, but the index still holds the old chunk.",{fs:13,fill:MUTE,a:"middle"});W.n0b=txt(svg,300,448,"The answer is confident and wrong.",{fs:13,fill:MUTE,a:"middle"});
/* 1 rebuild all */
W.gp=panel(svg,40,28,520,300,"Rebuild everything every night","refresh-cw");
W.cells=[];W.grid=mk("g",{},svg);for(let r=0;r<10;r++)for(let c=0;c<10;c++){W.cells.push(mk("rect",{x:70+c*29,y:90+r*29,width:23,height:23,rx:4,fill:PAPER,stroke:EDGE,"stroke-width":1.2},W.grid))}
W.chg=W.cells[34];
W.rl=txt(svg,400,128,"chunks re-embedded",{fs:12,fill:MUTE});W.rn=txt(svg,400,172,"0",{fs:36,wt:700,fill:BLUE==="x"?TXT:"#2f5fb3"});
W.cl=txt(svg,400,224,"chunks that changed",{fs:12,fill:MUTE});W.cn=txt(svg,400,268,"1",{fs:36,wt:700,fill:ORG});
W.n1=txt(svg,300,372,"Example: 100 chunks. Real indexes hold millions,",{fs:13,fill:MUTE,a:"middle"});W.n1b=txt(svg,300,394,"so the waste (time and embedding cost) grows with size.",{fs:13,fill:MUTE,a:"middle"});
/* 2 incremental */
W.tp=panel(svg,30,26,540,284,"Compare fingerprints (hashes)","hash");
txt(W.tp,50,84,"document",{fs:12,fill:MUTE,wt:600});txt(W.tp,170,84,"stored hash",{fs:12,fill:MUTE,wt:600});txt(W.tp,290,84,"new hash",{fs:12,fill:MUTE,wt:600});txt(W.tp,410,84,"action",{fs:12,fill:MUTE,wt:600});
const TR=[["Doc A","a41f","a41f","skip",GREY,EDGE],["Doc B (refunds)","7c02","e9d3","re-embed",YEL,ORG],["Doc C","55b8","55b8","skip",GREY,EDGE],["Doc D (new)","none","0d6e","add",GB,GOOD]];
W.tr=TR.map((r,i)=>{const g=mk("g",{},svg);const y=96+i*50;mk("rect",{x:42,y,width:516,height:42,rx:8,fill:"#fffdf8",stroke:EDGE,"stroke-width":1.2},g);txt(g,50,y+26,r[0],{fs:12.5,wt:700});txt(g,170,y+26,r[1],{fs:13});txt(g,290,y+26,r[2],{fs:13,wt:700,fill:r[3]==="skip"?MUTE:TXT});const p=pill(g,r[3],{fs:12.5,fill:r[4],stroke:r[5]});S(p,{x:455,y:y+21});return g});
W.n2=txt(svg,300,350,"A hash is a short fingerprint of the text: same text, same hash.",{fs:13,fill:MUTE,a:"middle"});W.n2b=txt(svg,300,372,"Only the changed and new documents are re-embedded.",{fs:13,fill:MUTE,a:"middle"});W.n2c=txt(svg,300,394,"Ways to detect changes: see Ingestion and connectors. Hashes are examples.",{fs:12,fill:MUTE,a:"middle"});
/* 3 deletes and orphans */
W.l3=txt(svg,50,40,"Index before the edit: document B had 4 chunks",{fs:12.5,fill:MUTE,wt:600});
W.old=[0,1,2,3].map(i=>ck(svg,50+i*130,52,110,42,"B"+(i+1),{fill:BLUE}));
W.a3=arrow(svg,300,98,300,134);W.t3=txt(svg,312,122,"edited: now 3 chunks",{fs:12,fill:MUTE});
W.new=[0,1,2].map(i=>ck(svg,50+i*130,140,110,42,"B"+(i+1)+" (new)",{fill:GB,stroke:GOOD}));
W.orph=ck(svg,440,140,110,42,"B4 (old)",{fill:BADBG,stroke:BAD,tc:BAD,dash:1});
W.p3=mp("old B4 is still searchable",300,222,{fs:13,icon:"x",fill:BADBG,stroke:BAD,tc:BAD,ic:BAD});
W.f3=mp("fix: delete by document ID, then insert",300,284,{fs:14,icon:"trash-2",fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.n3=txt(svg,300,340,"Every chunk stores its document ID, so one delete removes them all.",{fs:12.5,fill:MUTE,a:"middle"});W.n3b=txt(svg,300,362,"The same delete is needed when a document is removed at the source.",{fs:12.5,fill:MUTE,a:"middle"});
/* 4 versions */
W.l4=txt(svg,300,40,"Each version has a status. Search only sees active.",{fs:13,fill:MUTE,a:"middle",wt:600});
W.v1=ck(svg,40,70,330,60,"v1: Refund requests 20 days",{fill:BLUE});W.v2=ck(svg,40,160,330,60,"v2: Refund requests 25 days",{fill:GB,stroke:GOOD});
W.s1a=mp("active",470,100,{fs:14,icon:"circle-check",fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});W.s1b=mp("retired",470,100,{fs:14,icon:"archive",fill:GREY,stroke:EDGE,tc:MUTE,ic:MUTE});
W.s2a=mp("pending",470,190,{fs:14,icon:"loader",fill:YEL,stroke:ORG});W.s2b=mp("active",470,190,{fs:14,icon:"circle-check",fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.sw=mp("switch when v2 is complete",300,268,{fs:14,icon:"arrow-left-right",fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG});
W.n4=txt(svg,300,322,"Searches never see a half-written version.",{fs:13,fill:MUTE,a:"middle"});W.n4b=txt(svg,300,344,"The old version stays a while so you can roll back.",{fs:13,fill:MUTE,a:"middle"});
W.n4c=txt(svg,300,366,"A new embedding model needs a whole new index built the same way.",{fs:12,fill:MUTE,a:"middle"});
/* 5 scheduling */
W.bp=panel(svg,30,26,540,262,"Longest wait before a fix shows up","timer");
const BR=[["Weekly batch",330,"up to 7 days","#c9a56a"],["Nightly batch",230,"up to 24 hours","#d9a24a"],["Hourly batch",120,"up to 1 hour","#7fae6a"],["On change",36,"minutes","#3f7a22"]];
W.br=BR.map((r,i)=>{const g=mk("g",{},svg);const y=86+i*48;txt(g,48,y+4,r[0],{fs:13,wt:700});mk("rect",{x:48,y:y+14,width:r[1],height:16,rx:5,fill:r[3],stroke:EDGE,"stroke-width":1.2},g);txt(g,56+r[1]+4,y+28,r[2],{fs:12.5,fill:TXT});return g});
W.n5=txt(svg,300,332,"Bar lengths are not to scale. The wait is the schedule gap",{fs:12.5,fill:MUTE,a:"middle"});W.n5b=txt(svg,300,354,"plus processing time, and event-driven timing varies by setup.",{fs:12.5,fill:MUTE,a:"middle"});
W.n5c=txt(svg,300,382,"Faster means more runs and more plumbing to run.",{fs:13,fill:MUTE,a:"middle"});W.n5d=txt(svg,300,404,"A price list needs minutes; a style guide can wait.",{fs:13,fill:MUTE,a:"middle"});
/* 6 recap */
W.rc=[["File edited at the source","file-text"],["Hash differs: change spotted","hash"],["Old chunks deleted by document ID","trash-2"],["New chunks written as v2, pending","database"],["v2 switched to active, v1 retired","circle-check"]].map((r,i)=>{const g=mk("g",{},svg);const y=24+i*52;mk("rect",{x:60,y,width:480,height:42,rx:10,fill:GREENBG,stroke:GOOD,"stroke-width":1.6},g);const e=iconEl(r[1],20);e.setAttribute("x",76);e.setAttribute("y",y+11);e.setAttribute("color",GOOD);g.appendChild(e);txt(g,110,y+27,r[0],{fs:13.5,wt:700});return g});
W.rq=ck(svg,60,300,480,38,"How many days do I have to request a refund?",{fs:12.5,fill:AMBER,stroke:ORG});
W.rar=arrow(svg,300,340,300,364);W.rans=mp("25 days (current)",300,390,{fs:15,icon:"circle-check",fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
W.rn=txt(svg,300,444,"Only what changed was touched, and search stayed correct.",{fs:13,fill:MUTE,a:"middle"});
hid(W.sp,W.ip,W.gx,W.q0,W.a0,W.ans0,W.n0,W.n0b,W.gp,W.grid,W.rl,W.rn,W.cl,W.cn,W.n1,W.n1b,W.tp,W.tr,W.n2,W.n2b,W.n2c,W.l3,W.old,W.a3,W.t3,W.new,W.orph,W.p3,W.f3,W.n3,W.n3b,W.l4,W.v1,W.v2,W.s1a,W.s1b,W.s2a,W.s2b,W.sw,W.n4,W.n4b,W.n4c,W.bp,W.br,W.n5,W.n5b,W.n5c,W.n5d,W.rc,W.rq,W.rar,W.rans,W.rn,W.gap);
}
const STEPS=[
tl=>{tl.to(W.sp,{autoAlpha:1,duration:.5},.3);tl.to(W.ip,{autoAlpha:1,duration:.5},1.4);inn(tl,W.gx,2.6,{x:300,y0:222});inn(tl,W.q0,3.4);inn(tl,W.a0,4.2);inn(tl,W.ans0,4.6,{x:300,y0:368});inn(tl,W.n0,5.6);inn(tl,W.n0b,5.9)},
tl=>{out(tl,[W.sp,W.ip,W.gx,W.q0,W.a0,W.ans0,W.n0,W.n0b],0,.4);tl.to(W.gp,{autoAlpha:1,duration:.5},.5);tl.to(W.grid,{autoAlpha:1,duration:.3},.8);tl.set(W.chg,{attr:{fill:YEL,stroke:ORG}},1.4);inn(tl,W.cl,1.4);inn(tl,W.cn,1.4);
inn(tl,W.rl,2.4);tl.to(W.cells,{attr:{fill:"#cfe0ff"},duration:.2,stagger:.03},2.6);tl.set(W.chg,{attr:{fill:YEL}},5.9);W.cells.forEach(c=>0);inn(tl,W.rn,2.4);count(tl,W.rn,0,100,2.6,3.0,v=>Math.round(v));inn(tl,W.n1,6.0);inn(tl,W.n1b,6.3)},
tl=>{out(tl,[W.gp,W.grid,W.rl,W.rn,W.cl,W.cn,W.n1,W.n1b],0,.4);tl.to(W.tp,{autoAlpha:1,duration:.5},.5);W.tr.forEach((g,i)=>inn(tl,g,1.0+i*.9));inn(tl,W.n2,4.8);inn(tl,W.n2b,5.2);inn(tl,W.n2c,5.6)},
tl=>{out(tl,[W.tp,W.tr,W.n2,W.n2b,W.n2c].flat(),0,.4);inn(tl,W.l3,.6);W.old.forEach((g,i)=>inn(tl,g,.9+i*.2));inn(tl,W.a3,2.2);inn(tl,W.t3,2.4);W.new.forEach((g,i)=>inn(tl,g,3.0+i*.2));inn(tl,W.orph,3.8);inn(tl,W.p3,4.4,{x:300,y0:222});inn(tl,W.f3,5.4,{x:300,y0:284});inn(tl,W.n3,6.2);inn(tl,W.n3b,6.5)},
tl=>{out(tl,[W.l3,W.old,W.a3,W.t3,W.new,W.orph,W.p3,W.f3,W.n3,W.n3b].flat(),0,.4);inn(tl,W.l4,.6);inn(tl,W.v1,1.0);inn(tl,W.s1a,1.2,{x:470,y0:100});inn(tl,W.v2,2.2);inn(tl,W.s2a,2.4,{x:470,y0:190});
tl.to(W.s2a,{autoAlpha:0,duration:.3},4.2);tl.to(W.s1a,{autoAlpha:0,duration:.3},4.2);inn(tl,W.sw,3.6,{x:300,y0:268});tl.to(W.s2b,{autoAlpha:1,duration:.4},4.4);tl.to(W.s1b,{autoAlpha:1,duration:.4},4.4);inn(tl,W.n4,5.4);inn(tl,W.n4b,5.8);inn(tl,W.n4c,6.2)},
tl=>{out(tl,[W.l4,W.v1,W.v2,W.s1a,W.s1b,W.s2a,W.s2b,W.sw,W.n4,W.n4b,W.n4c],0,.4);tl.to(W.bp,{autoAlpha:1,duration:.5},.5);W.br.forEach((g,i)=>inn(tl,g,1.0+i*.7));inn(tl,W.n5,4.2);inn(tl,W.n5b,4.5);inn(tl,W.n5c,5.2);inn(tl,W.n5d,5.5)},
tl=>{out(tl,[W.bp,W.br,W.n5,W.n5b,W.n5c,W.n5d].flat(),0,.4);W.rc.forEach((g,i)=>inn(tl,g,.6+i*.6));inn(tl,W.rq,3.8);inn(tl,W.rar,4.4);inn(tl,W.rans,4.8,{x:300,y0:390});inn(tl,W.rn,5.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is the answer out of date?",h:"The article changed, the index did not",b:`<p>Last week we indexed a help article that said refunds can be requested within 20 days. Today it was edited to 25 days.</p><p>The index still holds the old chunk, so a user asking about refunds gets 20 days.</p>`,k:"An index is a copy. A copy goes stale when the source changes.",f:"The article and its numbers are made up for this lesson."},
{t:"Rebuild all",tag:"STEP 1",q:"Why not rebuild the whole index every night?",h:"Re-embedding everything wastes work",b:`<p>You can, and it works. But one chunk changed and 100 were processed again: split, embedded and written.</p><p>Embedding every chunk costs time and money, and the waste grows with the size of the index.</p>`,k:"Rebuilding all is simple but wasteful.",f:"100 chunks is a small example; real indexes are far bigger."},
{t:"Incremental",tag:"STEP 2",q:"How do we find only what changed?",h:"Compare fingerprints, process the difference",b:`<p>Store a <b>hash</b> for each document: a short fingerprint of its text. Each run, compute the new hash and compare.</p><p>Same hash means skip. Different means re-embed. No stored hash means a new document, so add it.</p>`,k:"Incremental indexing = process only new and changed documents.",f:"Hash values are examples. Other change signals exist, covered in Ingestion and connectors."},
{t:"Deletes",tag:"STEP 3",q:"What about text that disappears?",h:"Delete old chunks by document ID",b:`<p>Document B had 4 chunks and now has 3. If we only write the 3 new ones, the old fourth chunk stays and is still searchable.</p><p>So every chunk stores its document ID. First delete all chunks with that ID, then insert the new ones. The same delete handles removed documents.</p>`,k:"Update means delete by document ID, then insert."},
{t:"Versioning",tag:"STEP 4",q:"What if a search runs in the middle of an update?",h:"Give each version a status",b:`<p>Write the new version as <b>pending</b>, which search ignores. When it is complete, flip it to <b>active</b> and mark the old one <b>retired</b>.</p><p>Searches only ever see a complete version, and the retired one allows a rollback.</p>`,k:"Switch versions only when the new one is complete.",f:"Exact mechanics depend on your vector store; the idea is the same."},
{t:"Schedule",tag:"STEP 5",q:"How often should this run?",h:"Match the schedule to how fresh you need it",b:`<p>A weekly job can leave a fix hidden for up to 7 days. A nightly one, up to a day. A job triggered by each change can take minutes.</p><p>Faster costs more to run. A price list needs minutes; a style guide can wait.</p>`,k:"Worst-case staleness is the gap between runs plus processing time.",f:"Bars are not to scale; times are typical, not guaranteed."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to the refund article?",h:"Only the change was processed",b:`<p>The job spotted the new hash, deleted the old chunks, wrote the new ones as v2 and switched them live.</p><p>A user asking about refunds now gets 25 days, and no other document was touched.</p>`,k:"Detect, delete, write, switch."}];
const LEARN=["Why an index goes stale","Why full rebuilds waste work","Incremental indexing with hashes","Deleting by document ID","Version status and switching","Choosing a schedule"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The old fourth chunk stays in the index and can still be retrieved",1,"Right. Delete all chunks by document ID first, then insert the new ones."],["Search stops working until the next rebuild",0,"No. Search keeps working, which is the danger: it keeps returning old text."],["The new chunks are stored twice",0,"No. The problem is the leftover old chunk, not duplicates of the new ones."]];

const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c";
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},OK={fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:BADBG,stroke:BAD,tc:BAD,ic:BAD},WARN={fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG};
const G=[];
const add=(i,...es)=>{(G[i]=G[i]||[]).push(...es.flat());return es[0]};
const at=(g,x,y)=>{S(g,{x,y});g._p=[x,y];return g};
const note=(i,x,y,lines,o={})=>lines.forEach((s,k)=>add(i,txt(svg,x,y+k*22,s,{fs:13,fill:MUTE,a:"middle",...o})));
const show=(tl,i,gap=.4,t0=.6)=>{if(i>0)out(tl,G.slice(0,i).flat(),0,.4);G[i].forEach((e,j)=>inn(tl,e,t0+j*gap,e._p?{x:e._p[0],y0:e._p[1]}:{}))};
/* Running example: a support-docs search in two languages, 1,000,000 chunks. Models A, B, C are invented stand-ins; all scores, sizes and prices are examples. */
const MD=[["Model A","384","English only",14,"$0.01"],["Model B","1,024","many languages",17,"$0.05"],["Model C","3,072","many languages",16,"$0.13"]];
function buildWorld(){resetWorld();G.length=0;
/* 0 problem */
W.lb=panel(svg,40,30,520,200,"Public leaderboard (example)","trophy");add(0,W.lb);
[["1","Model C","3,072 numbers per vector"],["2","Model B","1,024 numbers per vector"],["3","Model A","384 numbers per vector"]].forEach((r,i)=>{const y=82+i*48;const g=mk("g",{},svg);mk("rect",{x:54,y,width:492,height:38,rx:8,fill:i?"#f3ece0":GB},g);txt(g,68,y+25,r[0],{fs:15,wt:700});txt(g,100,y+25,r[1],{fs:14,wt:700});txt(g,230,y+25,r[2],{fs:12.5,fill:MUTE});add(0,g)});
add(0,arrow(svg,300,234,300,274));add(0,txt(svg,316,260,"team picks the winner",{fs:12.5,fill:MUTE}));
add(0,at(pill(svg,"Model C, in production",{fs:14,icon:"server",...DK}),300,300));add(0,arrow(svg,300,324,300,360));
add(0,at(pill(svg,"misses many answers on our own questions",{fs:13.5,icon:"x",...NO}),300,386));
note(0,300,440,["A public ranking measures other people's data and tasks.","It cannot tell you how a model does on yours."],{fs:13});
/* 1 quality */
W.q=panel(svg,30,30,540,250,"Our test: 20 real questions (example)","flask-conical");add(1,W.q);
W.qb=MD.map((m,i)=>{const y=92+i*58;const g=mk("g",{},svg);txt(g,50,y+22,m[0],{fs:14,wt:700});mk("rect",{x:150,y:y+4,width:320,height:26,rx:6,fill:"#e8dfd2"},g);const f=mk("rect",{x:150,y:y+4,width:0,height:26,rx:6,fill:i==1?GOOD:"#a8c8ee"},g);const t=txt(g,550,y+24,"0 of 20",{fs:15,wt:700,a:"end"});add(1,g);return{f,t,v:m[3]}});
note(1,300,330,["Score: right chunk in the top 5. Same questions, same chunks;","only the embedding model changes. Model C is not the best here."],{fs:13});
add(1,at(pill(svg,"shortlist with a benchmark, decide with your test",{fs:12.5,icon:"gauge",...WARN}),300,420));
/* 2 dims */
W.dm=mk("g",{},svg);txt(W.dm,40,40,"Storage for 1,000,000 chunks (4 bytes per number)",{fs:13,wt:700});
W.db=MD.map((m,i)=>{const y=70+i*84;txt(W.dm,40,y+14,m[0]+": "+m[1]+" numbers per vector",{fs:13,wt:700});mk("rect",{x:40,y:y+26,width:420,height:26,rx:6,fill:"#e8dfd2"},W.dm);const f=mk("rect",{x:40,y:y+26,width:0,height:26,rx:6,fill:["#a8c8ee","#7fae6a","#e0b052"][i]},W.dm);const t=txt(W.dm,560,y+46,"0 GB",{fs:15,wt:700,a:"end"});return{f,t,v:[1.536,4.096,12.288][i]}});add(2,W.dm);
add(2,at(pill(svg,"1,000,000 x 1,024 x 4 bytes = 4.1 GB",{fs:13.5,icon:"database",...OK}),300,346));
note(2,300,396,["More dimensions can hold more detail, but they cost memory","and make every search slower. Some models let you cut the","vector shorter; check the model's documentation."],{fs:12.5});
/* 3 cost */
W.cc=panel(svg,40,30,520,330,"Cost to embed everything once (example prices)","coins");add(3,W.cc);
add(3,txt(svg,60,92,"1,000,000 chunks x 300 tokens = 300 million tokens",{fs:13.5,wt:700}));
W.cr=MD.map((m,i)=>{const y=120+i*62;const g=mk("g",{},svg);mk("rect",{x:54,y,width:492,height:50,rx:8,fill:["#dbe7ff","#e6f1dc","#fde9d6"][i]},g);txt(g,68,y+31,m[0],{fs:14,wt:700});txt(g,200,y+31,m[4]+" per million",{fs:13});const t=txt(g,530,y+32,"$0",{fs:17,wt:700,a:"end"});add(3,g);return{t,v:[3,15,39][i]}});
note(3,300,410,["Every question is embedded too, with the same model.","A self-hosted open model swaps the price for your own GPU cost."],{fs:13});
/* 4 languages */
[[30,"English-only model","x"],[310,"Multilingual model","ok"]].forEach((c,i)=>{add(4,panel(svg,c[0],40,260,300,c[1],"map",{head:i?GB:"#fde9d6"}))});
add(4,at(dot(svg,8,"#e0b052"),75,170),at(dot(svg,8,"#6aa5d6"),245,270));
add(4,at(pill(svg,"Reset my password",{fs:12}),150,140),at(pill(svg,"Passwort zurücksetzen",{fs:12}),150,310));
add(4,mk("line",{x1:82,y1:176,x2:238,y2:264,stroke:BAD,"stroke-width":2,"stroke-dasharray":"6 5"},svg),at(pill(svg,"far apart",{fs:12,...NO}),172,222));
add(4,at(dot(svg,8,"#e0b052"),375,170),at(dot(svg,8,"#6aa5d6"),405,232));
add(4,at(pill(svg,"Reset my password",{fs:12}),450,140),at(pill(svg,"Passwort zurücksetzen",{fs:12}),470,284));
add(4,mk("line",{x1:378,y1:176,x2:402,y2:226,stroke:GOOD,"stroke-width":2.4},svg),at(pill(svg,"close",{fs:12,...OK}),362,212));
note(4,300,400,["A model trained mostly on one language places other languages badly.","Our users write in two languages, so we need a multilingual model.","Maps are simplified to two axes."],{fs:12.5});
/* 5 reembed */
W.i1=ck(svg,30,30,250,56,"Index built with Model B",{fs:13,fill:GB,stroke:GOOD});W.i2=ck(svg,320,30,250,56,"Query embedded with Model C",{fs:13,fill:"#e0d0f4"});add(5,W.i1,W.i2);
add(5,at(pill(svg,"cannot be compared",{fs:13,icon:"x",...NO}),300,122));
[["Store the model name and version with every vector"],["Changing model means embedding every chunk again"],["Build the new index beside the old one"],["Switch queries over, then delete the old index"]].forEach((r,i)=>{const y=162+i*68;const g=mk("g",{},svg);mk("circle",{cx:56,cy:y+22,r:16,fill:BLUE,stroke:EDGE,"stroke-width":1.8},g);txt(g,56,y+28,String(i+1),{fs:15,wt:700,a:"middle"});box(g,84,y,486,44,{flat:1,fill:"#fffdf8"});txt(g,100,y+27,r[0],{fs:13,wt:600});add(5,g)});
/* 6 solved */
W.sc=panel(svg,20,24,560,300,"Scorecard for our 1,000,000 chunks (examples)","clipboard-check");add(6,W.sc);
const HD=["","quality","vector","storage","embed cost","languages"],CX=[40,128,214,292,380,470];
HD.forEach((h,i)=>add(6,txt(svg,CX[i],84,h,{fs:12,fill:MUTE,wt:600})));
MD.forEach((m,i)=>{const y=98+i*70;const g=mk("g",{},svg);mk("rect",{x:32,y,width:536,height:58,rx:8,fill:i==1?GB:"#f3ece0",stroke:i==1?GOOD:"none","stroke-width":2},g);
[m[0],m[3]+" of 20",m[1],["1.5 GB","4.1 GB","12.3 GB"][i],["$3","$15","$39"][i],i?"yes":"no"].forEach((v,k)=>txt(g,CX[k],y+34,v,{fs:k?13:14,wt:k?600:700,fill:(k==5&&!i)?BAD:TXT}));add(6,g)});
add(6,at(pill(svg,"Model B: best on our questions, covers both languages",{fs:13.5,icon:"circle-check",...OK}),300,372));
note(6,300,420,["Model C is bigger and dearer, and not better here.","We record 'Model B' with every vector so a later change is safe."],{fs:13});
hid(G.flat());
}
const STEPS=[
tl=>{show(tl,0,.5,.3)},
tl=>{show(tl,1,.5);W.qb.forEach((r,i)=>{tl.to(r.f,{attr:{width:320*r.v/20},duration:.7,ease:"power2.out"},1.0+i*.5);count(tl,r.t,0,r.v,1.0+i*.5,.7,v=>Math.round(v)+" of 20")})},
tl=>{show(tl,2,.5);W.db.forEach((r,i)=>{tl.to(r.f,{attr:{width:420*r.v/12.288},duration:.7,ease:"power2.out"},1.0+i*.5);count(tl,r.t,0,r.v,1.0+i*.5,.7,v=>v.toFixed(1)+" GB")})},
tl=>{show(tl,3,.5);W.cr.forEach((r,i)=>count(tl,r.t,0,r.v,1.6+i*.5,.7,v=>"$"+Math.round(v)))},
tl=>{show(tl,4,.35)},
tl=>{show(tl,5,.4)},
tl=>{show(tl,6,.12,.5)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why not just pick the top model on a leaderboard?",h:"A public ranking is not your data",b:`<p>A team builds support-docs search and picks the number one model from a public leaderboard.</p><p>In production it misses many answers. The ranking measured other people's text and tasks, not this team's.</p>`,k:"A leaderboard shortlists models; it does not decide for you.",f:"Models A, B and C are stand-ins, not real products. All numbers are examples."},
{t:"Quality",tag:"STEP 1",q:"How do we find out which model is good for us?",h:"Test on your own questions",b:`<p>Write 20 real questions and mark the chunk that answers each. For every candidate model, embed the chunks and count how often the right chunk is in the top 5.</p><p>Here model B wins, even though model C ranked higher publicly.</p>`,k:"Measure quality on your own documents and questions.",f:"The scores are example numbers; use many more questions in practice."},
{t:"Dimensions",tag:"STEP 2",q:"What does a bigger vector cost?",h:"More numbers per vector, more memory",b:`<p>The <b>dimensions</b> of a model are how many numbers it gives for each chunk. Each number takes 4 bytes.</p><p>For 1,000,000 chunks, 1,024 numbers is 1,000,000 x 1,024 x 4 bytes, about 4.1 GB. 3,072 numbers is three times that.</p>`,k:"Storage and search time grow with the vector size.",f:"Dimensions of A, B and C are examples. 4 bytes per number assumes a standard 32-bit float."},
{t:"Cost",tag:"STEP 3",q:"What does it cost to embed everything?",h:"Priced per million tokens",b:`<p>Hosted embedding models charge per million tokens, like other model calls. At 300 tokens per chunk, 1,000,000 chunks is 300 million tokens.</p><p>Every user question is embedded as well. A self-hosted model replaces the price with your own GPU cost.</p>`,k:"Compute the one-time cost and the per-question cost before choosing.",f:"Prices are examples; check current price lists."},
{t:"Languages",tag:"STEP 4",q:"What if our users write in two languages?",h:"Check the languages it was trained on",b:`<p>A model trained mostly on English places other languages badly: the same meaning lands far apart.</p><p>A multilingual model puts "Reset my password" and its German translation close together, so a question in one language finds chunks in the other.</p>`,k:"Test in every language your users write in.",f:"The map is simplified to two axes."},
{t:"Changing",tag:"STEP 5",q:"Can we switch to another model later?",h:"A new model means embedding everything again",b:`<p>Vectors from different models live in different spaces, and may even have a different length. They cannot be compared.</p><p>So store the model name with every vector, build the new index beside the old one, then switch queries over.</p>`,k:"Switching models means re-embedding every chunk."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So which model did we choose?",h:"The best on our own questions",b:`<p>Model B found the right chunk most often, handles both languages, and needs a third of model C's storage and costs under half as much to embed.</p><p>We recorded its name with every vector, so a later change is safe.</p>`,k:"Choose by quality on your data, then size, cost and languages.",f:"Compares the example values: 4.1 GB with 12.3 GB, and $15 with $39."}];
const LEARN=["Why leaderboards are not enough","Testing on your data","Dimensions and storage","Cost","Languages","Re-embedding on change"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Run your own questions through each candidate and count how often the right chunk is found",1,"Right. Only your data shows how a model performs for you."],["Always pick the one with the most dimensions",0,"No. More dimensions cost more and are not always better."],["Mix vectors from two models in one index",0,"No. Vectors from different models cannot be compared."]];

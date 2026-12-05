/* Running example: for the question "return after 40 days?" the retriever returned 5 chunks. Which chunks are relevant is known from the golden dataset. Example data. */
const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
const CH=["Shipping times","Return window: 30 days","How to request refund","Gift card terms","Item must be unused"];
const REL=[0,3,2,0,1],TOTREL=3;
const hits=k=>REL.slice(0,k).filter(v=>v>0).length;
const recall=k=>hits(k)/TOTREL,prec=k=>hits(k)/k;
const dcg=a=>a.reduce((s,r,i)=>s+r/Math.log2(i+2),0);
const IDEAL=[...REL].sort((a,b)=>b-a),NDCG=dcg(REL)/dcg(IDEAL);
const RR=[[ "return after 40 days",2],["where is my parcel",1],["reset my password",4]];const MRR=RR.reduce((s,r)=>s+1/r[1],0)/RR.length;
function buildWorld(){resetWorld();
W.lst=panel(svg,30,90,280,330,"Retrieved, best match first","list-ordered");
W.rows=CH.map((c,i)=>{const g=mk("g",{},svg),y=140+i*54;mk("rect",{x:42,y,width:256,height:44,rx:8,fill:"#fbf5ea",stroke:"#d6ccbb","stroke-width":1.2},g);txt(g,54,y+27,String(i+1),{fs:14,fill:MUTE,wt:700});txt(g,80,y+27,c,{fs:13,wt:600});return g});
W.mk=CH.map((c,i)=>{const g=mk("g",{},svg),y=140+i*54,ok=REL[i]>0;mk("rect",{x:42,y,width:256,height:44,rx:8,fill:ok?"#cfe5b4":"#f3ebdd",stroke:ok?GOOD:"#c8bfae","stroke-width":1.6},g);txt(g,54,y+27,String(i+1),{fs:14,fill:MUTE,wt:700});txt(g,80,y+27,c,{fs:13,wt:600});ic(g,ok?"check":"minus",278,y+22,16,ok?GOOD:MUTE);return g});
W.b3=mk("rect",{x:38,y:136,width:264,height:152,rx:10,fill:"none",stroke:"#b4561c","stroke-width":3,"stroke-dasharray":"7 5"},svg);W.b5=mk("rect",{x:36,y:134,width:268,height:260,rx:10,fill:"none",stroke:"#2b5f94","stroke-width":3,"stroke-dasharray":"7 5"},svg);
const card=(title,lines)=>{const g=mk("g",{},svg);box(g,330,90,240,330);txt(g,346,120,title,{fs:12,fill:MUTE,wt:600});return g};
/* step 0 */
W.c0=card();txt(W.c0,346,120,"The bot answered:",{fs:12,fill:MUTE,wt:600});txt(W.c0,346,150,"Returns are not",{fs:15,wt:700});txt(W.c0,346,172,"possible.",{fs:15,wt:700});txt(W.c0,346,214,"Wrong. Was it the",{fs:13});txt(W.c0,346,234,"retriever, or the",{fs:13});txt(W.c0,346,254,"model?",{fs:13});txt(W.c0,346,300,"First, score the list.",{fs:13,wt:700});txt(W.c0,346,326,"We know which chunks",{fs:12.5,fill:MUTE});txt(W.c0,346,346,"are relevant from the",{fs:12.5,fill:MUTE});txt(W.c0,346,366,"golden dataset.",{fs:12.5,fill:MUTE});
/* step 1 recall */
W.c1=card();txt(W.c1,346,120,"recall@k",{fs:17,wt:700});txt(W.c1,346,146,"relevant found in the top k",{fs:12,fill:MUTE});txt(W.c1,346,164,"divided by all relevant (3)",{fs:12,fill:MUTE});
txt(W.c1,346,214,"k = 3",{fs:13,fill:"#b4561c",wt:700});W.r3=txt(W.c1,346,246,"0",{fs:26,wt:700});txt(W.c1,346,268,"2 of 3 found",{fs:12,fill:MUTE});
txt(W.c1,346,318,"k = 5",{fs:13,fill:"#2b5f94",wt:700});W.r5=txt(W.c1,346,350,"0",{fs:26,wt:700});txt(W.c1,346,372,"3 of 3 found",{fs:12,fill:MUTE});
W.n1=txt(svg,300,470,"Did we find everything the answer needs? Raising k can only raise recall.",{fs:13,fill:MUTE,a:"middle"});
/* step 2 precision */
W.c2=card();txt(W.c2,346,120,"precision@k",{fs:17,wt:700});txt(W.c2,346,146,"relevant in the top k",{fs:12,fill:MUTE});txt(W.c2,346,164,"divided by k",{fs:12,fill:MUTE});
txt(W.c2,346,214,"k = 3",{fs:13,fill:"#b4561c",wt:700});W.p3=txt(W.c2,346,246,"0",{fs:26,wt:700});txt(W.c2,346,268,"2 of 3 are relevant",{fs:12,fill:MUTE});
txt(W.c2,346,318,"k = 5",{fs:13,fill:"#2b5f94",wt:700});W.p5=txt(W.c2,346,350,"0",{fs:26,wt:700});txt(W.c2,346,372,"3 of 5 are relevant",{fs:12,fill:MUTE});
W.n2=txt(svg,300,470,"How much of what we retrieved is useful? Raising k tends to lower precision.",{fs:13,fill:MUTE,a:"middle"});
/* step 3 MRR */
W.c3=card();txt(W.c3,346,120,"MRR",{fs:17,wt:700});txt(W.c3,346,146,"mean reciprocal rank:",{fs:12,fill:MUTE});txt(W.c3,346,164,"average of 1 / rank of the",{fs:12,fill:MUTE});txt(W.c3,346,182,"first relevant chunk",{fs:12,fill:MUTE});
W.rr=RR.map((r,i)=>{const g=mk("g",{},W.c3),y=206+i*38;txt(g,346,y,r[0],{fs:12.5,wt:600});txt(g,346,y+18,"first relevant at rank "+r[1],{fs:11.5,fill:MUTE});txt(g,556,y+10,"1/"+r[1]+" = "+(1/r[1]).toFixed(2),{fs:13,wt:700,a:"end"});return g});
txt(W.c3,346,350,"MRR",{fs:13,wt:700});W.mrr=txt(W.c3,556,352,"0.00",{fs:26,wt:700,a:"end",fill:GOOD});
W.n3=txt(svg,300,470,"How early does the first useful chunk appear? Only the first one counts.",{fs:13,fill:MUTE,a:"middle"});
/* step 4 nDCG */
W.c4=card();txt(W.c4,346,120,"nDCG@5",{fs:17,wt:700});txt(W.c4,346,142,"graded relevance (0 to 3),",{fs:12,fill:MUTE});txt(W.c4,346,158,"discounted by rank",{fs:12,fill:MUTE});
txt(W.c4,346,188,"rank",{fs:11.5,fill:MUTE,wt:600});txt(W.c4,396,188,"grade",{fs:11.5,fill:MUTE,wt:600});txt(W.c4,456,188,"grade / log2(rank+1)",{fs:11.5,fill:MUTE,wt:600});
W.nr=REL.map((v,i)=>{const g=mk("g",{},W.c4),y=210+i*24;txt(g,346,y,String(i+1),{fs:13,wt:600});txt(g,402,y,String(v),{fs:13,wt:600});txt(g,556,y,(v/Math.log2(i+2)).toFixed(2),{fs:13,wt:600,a:"end"});return g});
mk("line",{x1:346,y1:326,x2:556,y2:326,stroke:"#d6ccbb","stroke-width":1.5},W.c4);txt(W.c4,346,346,"this order: DCG",{fs:12.5});W.dg=txt(W.c4,556,346,"0.00",{fs:13,wt:700,a:"end"});txt(W.c4,346,368,"best order: DCG",{fs:12.5});W.id=txt(W.c4,556,368,"0.00",{fs:13,wt:700,a:"end"});txt(W.c4,346,400,"nDCG",{fs:13,wt:700});W.nd=txt(W.c4,556,402,"0.00",{fs:22,wt:700,a:"end",fill:GOOD});
W.n4=txt(svg,300,470,"Is the best chunk ranked first? nDCG = this order's DCG / best order's DCG.",{fs:13,fill:MUTE,a:"middle"});W.n4b=txt(svg,300,492,"This is one common form of the formula; some use 2^grade - 1.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 5 summary table */
W.sm=panel(svg,30,90,540,330,"Which metric answers which question","table-2");
const SM=[["recall@k","Did we find everything needed?"],["precision@k","How much of it is useful?"],["MRR","How early is the first good one?"],["nDCG","Is the order right, by grade?"]];
W.sr=SM.map((r,i)=>{const g=mk("g",{},svg),y=148+i*64;mk("rect",{x:42,y,width:516,height:54,rx:8,fill:i%2?"#f3ebdd":"#fbf5ea"},g);txt(g,58,y+33,r[0],{fs:15,wt:700});txt(g,200,y+33,r[1],{fs:13.5});return g});
W.sn=txt(svg,300,460,"All four need a list of relevant chunks per question, from the golden dataset.",{fs:13,fill:MUTE,a:"middle"});
/* step 6 before/after */
W.ba=panel(svg,40,90,520,300,"Same 5 chunks, reranked (example)","gauge");
txt(W.ba,300,150,"before",{fs:12,fill:MUTE,wt:600,a:"middle"});txt(W.ba,440,150,"after rerank",{fs:12,fill:MUTE,wt:600,a:"middle"});
const IDL=dcg(IDEAL);const BA=[["recall@5",recall(5),recall(5)],["precision@5",prec(5),prec(5)],["first relevant rank 1/r",0.5,1],["nDCG@5",NDCG,1]];
W.br=BA.map((r,i)=>{const g=mk("g",{},svg),y=190+i*48;txt(g,60,y+4,r[0],{fs:14,wt:700});txt(g,300,y+4,r[1].toFixed(2),{fs:18,wt:700,a:"middle"});txt(g,440,y+4,r[2].toFixed(2),{fs:18,wt:700,a:"middle",fill:r[2]>r[1]?GOOD:TXT});return g});
W.bn=txt(svg,300,430,"Reranking reorders the same chunks, so recall and precision stay the same.",{fs:13,wt:700,a:"middle"});W.bn2=txt(svg,300,456,"Rank-aware metrics (first relevant rank, nDCG) show the gain.",{fs:13,fill:MUTE,a:"middle"});
hid(W.lst,...W.rows,...W.mk,W.b3,W.b5,W.c0,W.c1,W.n1,W.c2,W.n2,W.c3,W.n3,W.c4,W.n4,W.n4b,W.sm,...W.sr,W.sn,W.ba,...W.br,W.bn,W.bn2);
}
const STEPS=[
tl=>{tl.to(W.lst,{autoAlpha:1,duration:.5},.3);W.rows.forEach((g,i)=>inn(tl,g,.8+i*.3));tl.to(W.c0,{autoAlpha:1,duration:.5},2.6)},
tl=>{out(tl,[W.c0],0,.4);W.mk.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.4+i*.2));tl.to(W.c1,{autoAlpha:1,duration:.5},1.6);tl.to(W.b3,{autoAlpha:1,duration:.4},2.2);count(tl,W.r3,0,recall(3),2.4,.7,v=>v.toFixed(2));tl.to(W.b3,{autoAlpha:0,duration:.3},3.6);tl.to(W.b5,{autoAlpha:1,duration:.4},3.8);count(tl,W.r5,0,recall(5),4.0,.7,v=>v.toFixed(2));inn(tl,W.n1,5.0)},
tl=>{out(tl,[W.c1,W.n1],0,.4);tl.to(W.b5,{autoAlpha:0,duration:.2},0);tl.to(W.c2,{autoAlpha:1,duration:.5},.6);tl.to(W.b3,{autoAlpha:1,duration:.4},1.0);count(tl,W.p3,0,prec(3),1.4,.7,v=>v.toFixed(2));tl.to(W.b3,{autoAlpha:0,duration:.3},2.8);tl.to(W.b5,{autoAlpha:1,duration:.4},3.0);count(tl,W.p5,0,prec(5),3.2,.7,v=>v.toFixed(2));inn(tl,W.n2,4.4)},
tl=>{out(tl,[W.c2,W.n2,W.b5,W.b3],0,.4);tl.to(W.c3,{autoAlpha:1,duration:.5},.6);W.rr.forEach((g,i)=>inn(tl,g,1.2+i*.7));count(tl,W.mrr,0,MRR,3.6,.8,v=>v.toFixed(2));inn(tl,W.n3,4.8)},
tl=>{out(tl,[W.c3,W.n3],0,.4);tl.to(W.c4,{autoAlpha:1,duration:.5},.6);W.nr.forEach((g,i)=>inn(tl,g,1.2+i*.3));count(tl,W.dg,0,dcg(REL),3.0,.7,v=>v.toFixed(2));count(tl,W.id,0,dcg(IDEAL),3.8,.7,v=>v.toFixed(2));count(tl,W.nd,0,NDCG,4.6,.7,v=>v.toFixed(2));inn(tl,W.n4,5.6);inn(tl,W.n4b,6.0)},
tl=>{out(tl,[W.lst,...W.rows,...W.mk,W.c4,W.n4,W.n4b],0,.4);tl.to(W.sm,{autoAlpha:1,duration:.5},.6);W.sr.forEach((g,i)=>inn(tl,g,1.2+i*.6));inn(tl,W.sn,4.2)},
tl=>{out(tl,[W.sm,...W.sr,W.sn],0,.4);tl.to(W.ba,{autoAlpha:1,duration:.5},.6);W.br.forEach((g,i)=>inn(tl,g,1.2+i*.6));inn(tl,W.bn,4.0);inn(tl,W.bn2,4.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"The bot answered wrongly. Did retrieval fail?",h:"We need to score the retrieved list",b:`<p>For "return after 40 days?" the retriever returned five chunks. The bot then said returns are not possible, which is wrong.</p><p>Before blaming the model, check the list it was given.</p>`,k:"Retrieval is a ranked list. Score the list itself.",f:"Chunks and ratings are made-up examples. Retrieval itself is covered in RAG end to end."},
{t:"recall@k",tag:"STEP 1",q:"Did the list contain what the answer needs?",h:"recall@k: did we find it?",b:`<p>Three chunks are relevant: the window, the refund steps and the unused condition. The top 3 hold 2 of them, so <b>recall@3</b> is 2 of 3, or 0.67.</p><p>The top 5 hold all 3, so recall@5 is 1.00.</p>`,k:"recall@k = relevant found in the top k, divided by all relevant.",f:"Recall rises when you raise k, so compare systems at the same k."},
{t:"precision@k",tag:"STEP 2",q:"How much junk came with it?",h:"precision@k: how much is useful?",b:`<p><b>Precision@3</b> is the relevant share of the top 3: 2 of 3, or 0.67.</p><p>Precision@5 is 3 of 5, or 0.60. Extra chunks that do not help also cost tokens and can distract the model.</p>`,k:"precision@k = relevant in the top k, divided by k.",f:"There is a trade-off: a larger k finds more but adds more junk."},
{t:"MRR",tag:"STEP 3",q:"Does it matter where the first good chunk is?",h:"MRR: how early is the first good one?",b:`<p>The <b>rank</b> is the position in the list. The <b>reciprocal rank</b> is 1 divided by the rank of the first relevant chunk: rank 2 gives 0.50.</p><p><b>MRR</b> is the average over many questions: here 0.58 over three.</p>`,k:"MRR rewards putting one good chunk near the top.",f:"The other two questions and their ranks are made up to show the average."},
{t:"nDCG",tag:"STEP 4",q:"What if some chunks are more useful than others?",h:"nDCG: is the order right?",b:`<p>Give each chunk a grade from 0 to 3. <b>DCG</b> adds the grades, with lower ranks counting less: grade divided by log2(rank + 1).</p><p><b>nDCG</b> divides by the DCG of the best possible order, so 1.00 is perfect. Here it is 0.69.</p>`,k:"nDCG scores the whole order using graded relevance.",f:"One common form of the formula. Grades are examples and need labelers or a judge."},
{t:"Which one",tag:"STEP 5",q:"Which metric should I look at?",h:"Each metric answers a different question",b:`<p>Recall says whether the answer's ingredients were found. Precision says how clean the list is.</p><p>MRR and nDCG say whether the good chunks are near the top. All four need the relevant chunks marked per question.</p>`,k:"Use recall to find gaps and nDCG or MRR to judge the order.",f:"These metrics test retrieval only. Whether the answer is correct is covered in Answer metrics."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So was retrieval the problem?",h:"Retrieval ranked the best chunk second",b:`<p>Recall@5 was 1.00, so the right chunks were found. But the best one sat at rank 2 and nDCG was 0.69.</p><p>Reranking the same five chunks puts the window first: nDCG becomes 1.00 while recall and precision stay equal.</p>`,k:"Metrics show where retrieval is weak: finding, or ordering.",f:"Reranking is covered in Reranking. Numbers are computed from the example list."}];
const LEARN=["Why score the retrieved list","What recall@k means","What precision@k means","What MRR measures","What nDCG measures","Which metric answers which question"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The right chunks were found but ranked low, so fix the ordering",1,"Right. High recall with lower nDCG points to ordering."],["Recall is low, so ranking cannot matter",0,"No. Here recall is high, and the problem is order."],["Precision at 5 shows the order of the chunks",0,"No. Precision only counts how many are relevant, not their order."]];

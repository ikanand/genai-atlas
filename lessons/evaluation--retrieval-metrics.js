let ALL;
const R=e=>{ALL.push(e);return e};
const P=(text,o,x,y)=>{const g=pill(svg,text,o);S(g,{x,y});g.px=x;g.py=y;ALL.push(g);return g};
const shw=(tl,g,at)=>inn(tl,g,at,{x:g.px,y0:g.py});
const clr=(tl,keep=[],at=0)=>out(tl,ALL.filter(e=>!keep.flat().includes(e)),at);
const T=(x,y,s,o={})=>R(txt(svg,x,y,s,o));
const RC=(x,y,w,h,fill,o={})=>R(mk("rect",{x,y,width:w,height:h,rx:o.rx??6,fill,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},svg));
const LN=(x1,y1,x2,y2,o={})=>R(mk("line",{x1,y1,x2,y2,stroke:o.stroke||EDGE,"stroke-width":o.sw||2,...(o.dash?{"stroke-dasharray":"6 4"}:{})},svg));
const G=()=>R(mk("g",{},svg));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const f2=v=>v.toFixed(2);
/* Running example: "How long do I have to return a jacket?" Chunk names, ranks and the 2 extra queries are invented for illustration. */
/* [chunk title, relevant according to the golden dataset] */
const LA=[["Shipping times",0],["Return window: 30 days",1],["Store opening hours",0],["Refund timing",1],["Gift card terms",0]];
const LB=[["Return window: 30 days",1],["Refund timing",1],["Exchange rules",1],["Shipping times",0],["Store opening hours",0]];
const TOTAL=3,K=5;
const wt=i=>1/Math.log2(i+2); /* weight for zero-based rank i = 1 / log2(rank + 1) */
function metrics(L){const rel=L.map(r=>r[1]);const hits=rel.reduce((a,b)=>a+b,0);const first=rel.indexOf(1);
const dcg=rel.reduce((s,r,i)=>s+r*wt(i),0);let ideal=0;for(let i=0;i<Math.min(TOTAL,K);i++)ideal+=wt(i);
return{hits,recall:hits/TOTAL,prec:hits/K,rr:first<0?0:1/(first+1),first:first+1,dcg,ideal,ndcg:dcg/ideal}}
const MA=metrics(LA),MB=metrics(LB);
const RANKS=[MA.first,1,3]; /* first-hit rank for this query and two made-up ones */
const RRS=RANKS.map(r=>1/r),MRR=RRS.reduce((a,b)=>a+b,0)/RRS.length;
const RX=312,RW=268,Y0=88,DY=54;
function buildWorld(){resetWorld();ALL=[];
W.q=P("How long do I have to return a jacket?",{fs:13,icon:"message-square"},300,38);
W.lh=T(20,76,"retriever A, top 5 results",{fs:12,fill:MUTE,wt:600});
W.rows=[];W.bd=[];W.hl=[];
LA.forEach((c,i)=>{const y=Y0+i*DY;const g=G();box(g,20,y,270,44,{flat:1});txt(g,36,y+28,String(i+1),{fs:15,wt:700,fill:MUTE});txt(g,60,y+28,c[0],{fs:13,wt:600});W.rows.push(g);
const b=G();const ic=iconEl(c[1]?"circle-check":"circle-x",20);ic.setAttribute("x",260);ic.setAttribute("y",y+12);ic.setAttribute("color",c[1]?GOOD:"#a39a8e");b.appendChild(ic);W.bd.push(b);
W.hl.push(c[1]?RC(20,y,270,44,"none",{rx:12,stroke:GOOD,sw:3.2}):null)});
W.mis=G();box(W.mis,20,Y0+5*DY+6,270,44,{flat:1,fill:"#f4f0e8"});txt(W.mis,36,Y0+5*DY+26,"Exchange rules",{fs:13,wt:600});txt(W.mis,36,Y0+5*DY+42,"relevant, but ranked 9th: not in the top 5",{fs:11,fill:BAD});
{const ic=iconEl("circle-check",20);ic.setAttribute("x",260);ic.setAttribute("y",Y0+5*DY+18);ic.setAttribute("color",GOOD);W.mis.appendChild(ic)}
W.mis.setAttribute("opacity",1);
W.hf=RC(20,Y0+1*DY,270,44,"none",{rx:12,stroke:"#1d4ed8",sw:3.2});
/* step 0 card */
W.p0=G();box(W.p0,RX,Y0,RW,236);txt(W.p0,RX+16,Y0+30,"Golden dataset says",{fs:15,wt:700});
["3 chunks answer this","question. Retriever A put","2 of them in its top 5."].forEach((l,i)=>txt(W.p0,RX+16,Y0+62+i*21,l,{fs:13}));
["Retriever B might be better.","By eye we cannot tell by","how much. We need numbers","from the ranked list."].forEach((l,i)=>txt(W.p0,RX+16,Y0+142+i*21,l,{fs:13,fill:MUTE}));
/* step 1 recall */
W.p1=G();box(W.p1,RX,Y0,RW,300);txt(W.p1,RX+16,Y0+30,"Recall@5",{fs:18,wt:700});
txt(W.p1,RX+16,Y0+56,"relevant chunks found in top 5",{fs:12.5,fill:MUTE});txt(W.p1,RX+16,Y0+75,"divided by relevant chunks that exist",{fs:12.5,fill:MUTE});
W.p1c=[0,1,2].map(i=>{const g=pill(W.p1,i<MA.hits?"found":"missed",{fs:12.5,icon:i<MA.hits?"check":"x",...(i<MA.hits?OK:NO)});S(g,{x:RX+52+i*82,y:Y0+118});return g});
txt(W.p1,RX+RW/2,Y0+182,`${MA.hits} / ${TOTAL} =`,{fs:20,wt:700,a:"middle"});
W.p1v=txt(W.p1,RX+RW/2,Y0+226,f2(MA.recall),{fs:40,wt:700,a:"middle",fill:GOOD});
txt(W.p1,RX+RW/2,Y0+262,"did the evidence reach the model",{fs:12.5,fill:MUTE,a:"middle"});
W.p1.setAttribute("opacity",1);ALL.push(W.p1);
/* step 2 precision */
W.p2=G();box(W.p2,RX,Y0,RW,300);txt(W.p2,RX+16,Y0+30,"Precision@5",{fs:18,wt:700});
txt(W.p2,RX+16,Y0+56,"relevant chunks in the top 5",{fs:12.5,fill:MUTE});txt(W.p2,RX+16,Y0+75,"divided by chunks retrieved (5)",{fs:12.5,fill:MUTE});
LA.forEach((c,i)=>{const x=RX+16+i*50;mk("rect",{x,y:Y0+100,width:40,height:40,rx:8,fill:c[1]?"#cfe5b4":"#f4f0e8",stroke:c[1]?GOOD:EDGE,"stroke-width":1.8},W.p2);txt(W.p2,x+20,Y0+126,String(i+1),{fs:14,wt:700,a:"middle",fill:c[1]?"#2c4a17":MUTE})});
txt(W.p2,RX+RW/2,Y0+182,`${MA.hits} / ${K} =`,{fs:20,wt:700,a:"middle"});
W.p2v=txt(W.p2,RX+RW/2,Y0+226,f2(MA.prec),{fs:40,wt:700,a:"middle",fill:"#b4561c"});
txt(W.p2,RX+RW/2,Y0+262,"how much of the prompt is useful",{fs:12.5,fill:MUTE,a:"middle"});
/* step 3 MRR */
W.p3=G();box(W.p3,RX,Y0,RW,300);txt(W.p3,RX+16,Y0+30,"MRR",{fs:18,wt:700});
txt(W.p3,RX+16,Y0+56,"reciprocal rank = 1 divided by",{fs:12.5,fill:MUTE});txt(W.p3,RX+16,Y0+75,"the rank of the first relevant chunk",{fs:12.5,fill:MUTE});
["this question","question 2","question 3"].forEach((n,i)=>{const y=Y0+120+i*34;txt(W.p3,RX+16,y,n,{fs:13,wt:i?500:700,fill:i?MUTE:TXT});txt(W.p3,RX+138,y,`first hit rank ${RANKS[i]}`.replace("first hit ","rank "),{fs:13,fill:i?MUTE:TXT});txt(W.p3,RX+RW-16,y,`1/${RANKS[i]} = ${f2(RRS[i])}`,{fs:13,wt:700,a:"end",fill:i?MUTE:TXT})});
LN(RX+16,Y0+210,RX+RW-16,Y0+210);ALL.pop();mk("line",{x1:RX+16,y1:Y0+210,x2:RX+RW-16,y2:Y0+210,stroke:EDGE,"stroke-width":1.6},W.p3);
txt(W.p3,RX+16,Y0+240,"MRR = mean of the three",{fs:13,wt:600});
W.p3v=txt(W.p3,RX+RW/2,Y0+280,f2(MRR),{fs:34,wt:700,a:"middle",fill:"#1d4ed8"});
/* step 4 DCG */
W.p4h=T(RX+8,Y0-12,"weight",{fs:12,fill:MUTE,wt:600});W.p4h2=T(RX+112,Y0-12,"adds to score",{fs:12,fill:MUTE,wt:600});
W.p4=LA.map((c,i)=>{const y=Y0+i*DY;const g=G();box(g,RX,y,RW,44,{flat:1,fill:c[1]?"#e6f1dc":"#f4f0e8",stroke:c[1]?GOOD:EDGE});
txt(g,RX+8,y+28,f2(wt(i)),{fs:15,fill:MUTE,wt:600});txt(g,RX+112,y+28,c[1]?"+ "+f2(wt(i)):"0 (not relevant)",{fs:c[1]?15:12.5,wt:c[1]?700:500,fill:c[1]?"#2c4a17":MUTE});return g});
W.p4s=G();txt(W.p4s,RX,Y0+5*DY+22,`DCG@5 = ${f2(wt(1))} + ${f2(wt(3))} = ${f2(MA.dcg)}`,{fs:15,wt:700});
txt(W.p4s,RX,Y0+5*DY+48,"weight is 1 divided by log2(rank + 1)",{fs:12,fill:MUTE});
/* step 5 nDCG */
W.p5=G();box(W.p5,RX,Y0,RW,330);txt(W.p5,RX+16,Y0+30,"nDCG@5",{fs:18,wt:700});
txt(W.p5,RX+16,Y0+56,"ideal list: all 3 relevant first",{fs:12.5,fill:MUTE});txt(W.p5,RX+16,Y0+75,`${f2(wt(0))} + ${f2(wt(1))} + ${f2(wt(2))} = ${f2(MA.ideal)}`,{fs:14,wt:700});
txt(W.p5,RX+16,Y0+112,"ideal DCG",{fs:12.5,fill:MUTE});RC(RX+16,Y0+120,RW-32,22,"#cfe5b4",{rx:7,stroke:GOOD});ALL.pop();mk("rect",{x:RX+16,y:Y0+120,width:RW-32,height:22,rx:7,fill:"#cfe5b4",stroke:GOOD,"stroke-width":1.6},W.p5);
txt(W.p5,RX+16,Y0+170,"retriever A",{fs:12.5,fill:MUTE});mk("rect",{x:RX+16,y:Y0+178,width:(RW-32)*MA.dcg/MA.ideal,height:22,rx:7,fill:"#ffd9a8",stroke:"#b4561c","stroke-width":1.6},W.p5);
txt(W.p5,RX+RW/2,Y0+240,`${f2(MA.dcg)} / ${f2(MA.ideal)} =`,{fs:20,wt:700,a:"middle"});
W.p5v=txt(W.p5,RX+RW/2,Y0+284,f2(MA.ndcg),{fs:38,wt:700,a:"middle",fill:"#1d4ed8"});
txt(W.p5,RX+RW/2,Y0+312,"1.00 means a perfect order",{fs:12.5,fill:MUTE,a:"middle"});
/* step 6 comparison */
const sq=(g,L,x0,y0)=>L.forEach((c,i)=>{const x=x0+i*46;mk("rect",{x,y:y0,width:36,height:36,rx:8,fill:c[1]?"#cfe5b4":"#f4f0e8",stroke:c[1]?GOOD:EDGE,"stroke-width":1.8},g);txt(g,x+18,y0+23,String(i+1),{fs:14,wt:700,a:"middle",fill:c[1]?"#2c4a17":MUTE})});
W.s6=G();txt(W.s6,36,Y0+8,"A",{fs:18,wt:700});sq(W.s6,LA,70,Y0-14);txt(W.s6,36,Y0+56,"B",{fs:18,wt:700});sq(W.s6,LB,70,Y0+34);
txt(W.s6,340,Y0+10,"green = relevant chunk",{fs:12,fill:MUTE});
txt(W.s6,340,Y0+58,"A ranks 2 and 4, B ranks 1 to 3",{fs:12,fill:MUTE});
W.t6=G();box(W.t6,20,Y0+100,560,300,{flat:1});
txt(W.t6,430,Y0+126,"A",{fs:15,wt:700,a:"middle",fill:MUTE});txt(W.t6,520,Y0+126,"B",{fs:15,wt:700,a:"middle",fill:GOOD});
const ROWS=[["Recall@5","evidence found",MA.recall,MB.recall],["Precision@5","useful share of the list",MA.prec,MB.prec],["Reciprocal rank","where the first hit sits",MA.rr,MB.rr],["nDCG@5","quality of the order",MA.ndcg,MB.ndcg]];
ROWS.forEach((r,i)=>{const y=Y0+136+i*64;mk("line",{x1:36,y1:y,x2:564,y2:y,stroke:"#d8cfc2","stroke-width":1.4},W.t6);txt(W.t6,36,y+30,r[0],{fs:15,wt:700});txt(W.t6,36,y+50,r[1],{fs:12,fill:MUTE});txt(W.t6,430,y+40,f2(r[2]),{fs:22,wt:700,a:"middle",fill:MUTE});txt(W.t6,520,y+40,f2(r[3]),{fs:22,wt:700,a:"middle",fill:GOOD})});
W.n6=T(300,Y0+428,"Real evaluations average each metric over many questions.",{fs:12.5,fill:MUTE,a:"middle"});
W.n6b=T(300,Y0+449,"Here we use one question so every number can be checked.",{fs:12.5,fill:MUTE,a:"middle"});
hid(ALL);
}
const LST=()=>[W.q,W.lh,W.rows,W.bd,W.mis];
const STEPS=[
tl=>{inn(tl,W.q,.3);inn(tl,W.lh,.6);W.rows.forEach((g,i)=>inn(tl,g,.9+i*.35));W.bd.forEach((g,i)=>inn(tl,g,3.2+i*.2));inn(tl,W.mis,4.6);inn(tl,W.p0,5.6)},
tl=>{clr(tl,LST());tl.to(W.rows.filter((g,i)=>!LA[i][1]),{opacity:.4,duration:.4},.2);W.hl.forEach((h,i)=>h&&inn(tl,h,.5));inn(tl,W.p1,1);W.p1c.forEach((g,i)=>inn(tl,g,2+i*.6,{x:g.getAttribute?undefined:undefined}));count(tl,W.p1v,0,MA.recall,3.8,.9);tl.to(W.p1,{opacity:1},0)},
tl=>{clr(tl,LST());tl.set(W.rows,{opacity:1},0);tl.to(W.rows.filter((g,i)=>!LA[i][1]),{opacity:.4,duration:.3},.1);W.hl.forEach(h=>h&&tl.to(h,{autoAlpha:1,duration:.3},.2));inn(tl,W.p2,.8);count(tl,W.p2v,0,MA.prec,3.2,.9)},
tl=>{clr(tl,LST());tl.set(W.rows,{opacity:1},0);inn(tl,W.hf,.5);inn(tl,W.p3,1.2);count(tl,W.p3v,0,MRR,4.8,.9)},
tl=>{clr(tl,LST());tl.set(W.rows,{opacity:1},0);W.hl.forEach(h=>h&&tl.to(h,{autoAlpha:1,duration:.3},.2));inn(tl,W.p4h,.4);inn(tl,W.p4h2,.4);W.p4.forEach((g,i)=>inn(tl,g,.8+i*.5));inn(tl,W.p4s,4)},
tl=>{clr(tl,LST());tl.set(W.rows,{opacity:1},0);inn(tl,W.p5,.6);count(tl,W.p5v,0,MA.ndcg,4.6,.9)},
tl=>{clr(tl,[W.q]);inn(tl,W.s6,.5);inn(tl,W.t6,1.6);inn(tl,W.n6,5.8);inn(tl,W.n6b,6.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Is this retriever any good?",h:"A list that looks fine",b:`<p>A shop bot answers from its help pages. A search step returns a <b>ranked list</b> of 5 chunks (small pieces of text), best guess first. Our golden dataset marks which chunks are <b>relevant</b>, meaning they help answer the question.</p><p>Three exist; retriever A got 2 into its list. Retriever B might be better, but we cannot tell by how much.</p>`,k:"To compare retrievers we need numbers computed from the ranked list.",f:"Chunk names and ranks are made up for this lesson."},
{t:"Recall@k",tag:"STEP 1",q:"How many of the right chunks did we find?",h:"Recall@k: did we find them",b:`<p><b>Recall@5</b> counts the relevant chunks inside the top 5 (so k is 5) and divides by all relevant chunks that exist.</p><p>We found 2 of 3, so 2 / 3 = 0.67. It tells us whether the evidence reached the model at all.</p>`,k:"Recall@k is the share of relevant chunks that made it into the top k."},
{t:"Precision@k",tag:"STEP 2",q:"Is the list full of junk?",h:"Precision@k: how much is useful",b:`<p><b>Precision@5</b> counts the relevant chunks in the top 5 and divides by 5, the number we retrieved.</p><p>2 of 5 gives 0.40. The other three chunks fill the prompt and can distract the model.</p>`,k:"Precision@k is the share of what we retrieved that is useful.",f:"Recall and precision ignore the order inside the top 5."},
{t:"MRR",tag:"STEP 3",q:"Does it matter where the first right chunk sits?",h:"MRR: how high is the first hit",b:`<p>The <b>reciprocal rank</b> is 1 divided by the rank of the first relevant chunk. Ours is at rank 2, so 1 / 2 = 0.50.</p><p><b>MRR</b> (mean reciprocal rank) averages this over many questions. For our three it is 0.61.</p>`,k:"MRR rewards putting the first relevant chunk near the top.",f:"Questions 2 and 3 are made up so there is something to average. MRR looks only at the first hit."},
{t:"DCG",tag:"STEP 4",q:"Can one score reward good order for every hit?",h:"nDCG part 1: top ranks count more",b:`<p>Give each rank a weight that falls as you go down: 1.00, 0.63, 0.50, 0.43, 0.39. A relevant chunk adds the weight of its rank.</p><p>Hits at ranks 2 and 4 add 0.63 + 0.43 = 1.06. This sum is the <b>DCG</b>, the discounted cumulative gain.</p>`,k:"A hit near the top is worth more than a hit lower down."},
{t:"nDCG",tag:"STEP 5",q:"Is 1.06 good or bad?",h:"nDCG part 2: compare with the ideal",b:`<p>A score alone means little. The best possible list puts all three relevant chunks first and scores 1.00 + 0.63 + 0.50 = 2.13.</p><p><b>nDCG</b> (normalised DCG) divides ours by that ideal: 1.06 / 2.13 = 0.50. A perfect order gives 1.00.</p>`,k:"nDCG is the DCG divided by the best DCG possible.",f:"We use yes or no relevance. Some setups use grades such as 0, 1 and 2 instead."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So which retriever is better?",h:"Retriever B wins on every number",b:`<p>Retriever B puts all three relevant chunks first. Recall rises to 1.00, precision to 0.60, the reciprocal rank to 1.00 and nDCG to 1.00.</p><p>The comparison is now a table, not an opinion. Low recall points to missing evidence; low MRR or nDCG points to poor order.</p>`,k:"Recall finds the evidence, precision keeps it clean, MRR and nDCG check the order.",f:"Real evaluations average each metric over many questions. Here one question keeps every number checkable."}];
const LEARN=["Recall@k","Precision@k","MRR","DCG weights","nDCG"];
const LMAP=[0,1,2,3,4,5,5];
const MQ=[["Recall@10 stays 1.00 but MRR drops to about 0.11",1,"Right. All relevant chunks are in the top 10, so recall is perfect, but the first hit is at rank 9 and 1 / 9 is about 0.11."],["Recall@10 drops and MRR stays 1.00",0,"No. Recall counts which relevant chunks are in the top 10; they all are. MRR looks at the first hit, which is low."],["Precision@10 is the only number that changes",0,"No. Precision is 2 / 10 either way, and it ignores order, but MRR and nDCG do change."]];

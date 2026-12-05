/* Running example: the query "login failed ERR-4012" against 6 help articles. The two ranked lists are made-up examples; all RRF numbers are computed from them with k = 60. */
const ART={A:"ERR-4012 explained",B:"Fix login problems",C:"Reset password",D:"Sign-in help",E:"Lockout rules",F:"Billing FAQ"};
const DC={A:"#e58f8f",B:"#9ccc7e",C:"#f0a56b",D:"#b9a2e6",E:"#e8c64f",F:"#8fb8e8"};
const KW=["A","B","E","C","F"],KWS=[11.2,7.9,6.1,4.4,2.0],VEC=["D","B","C","A","E"],VECS=[.83,.80,.77,.74,.71];
const KK=60;
const rrf=(wk,wv)=>{const m={};Object.keys(ART).forEach(d=>{const a=KW.indexOf(d),b=VEC.indexOf(d);m[d]=(a>=0?wk/(KK+a+1):0)+(b>=0?wv/(KK+b+1):0)});return Object.entries(m).sort((x,y)=>y[1]-x[1])};
const R1=rrf(1,1),R2=rrf(2,1);
const rk=(L,d)=>L.indexOf(d)>=0?L.indexOf(d)+1:null;
let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...k)=>{const kk=k.flat();out(tl,ALL.filter(e=>!kk.includes(e)),0,.4)};
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const G=()=>reg(mk("g",{},svg));
/* a ranked list panel; rows: [docId,rightText] ; returns {g,rows} */
function lst(x,y,w,title,icon,rows,head,hi){const g=G();panel(g,x,y,w,50+rows.length*40,title,icon,{head});const rs=rows.map((r,i)=>{const e=mk("g",{},g);const yy=y+72+i*40;mk("rect",{x:x+10,y:yy-18,width:w-20,height:32,rx:6,fill:DC[r[0]],"fill-opacity":hi&&hi.includes(r[0])?.75:.35,stroke:hi&&hi.includes(r[0])?EDGE:"none","stroke-width":1.4},e);txt(e,x+20,yy+4,String(i+1),{fs:13,wt:700,fill:MUTE});txt(e,x+42,yy+4,ART[r[0]],{fs:12.5,wt:700});if(r[1]!=null)txt(e,x+w-18,yy+4,r[1],{fs:12.5,a:"end",fill:MUTE,wt:600});return e});return{g,rs}}
function buildWorld(){resetWorld();ALL=[];
W.q=P("search: login failed ERR-4012",300,56,{fs:15,icon:"search",fill:"#fff3d1",stroke:EDGE});
/* 0 */
const k0=lst(30,92,260,"Keyword search (BM25)","book-open",KW.map(d=>[d,null]),"#fde9d6");const v0=lst(310,92,260,"Vector search","scatter-chart",VEC.map(d=>[d,null]),BLUE);
W.k0=k0.g;W.k0r=k0.rs;W.v0=v0.g;W.v0r=v0.rs;
W.n0=T(300,376,"Keyword search ranks the exact code article A first, but misses D,",{fs:13,fill:MUTE,a:"middle"});
W.n0b=T(300,398,"which says the same in other words. Vector search ranks D first, A fourth.",{fs:13,fill:MUTE,a:"middle"});
W.n0c=T(300,420,"Each list is missing something the other has. (Example lists.)",{fs:13,fill:MUTE,a:"middle"});
/* 1 scales */
const k1=lst(30,92,260,"Keyword score","book-open",KW.map((d,i)=>[d,KWS[i].toFixed(1)]),"#fde9d6");const v1=lst(310,92,260,"Vector similarity","scatter-chart",VEC.map((d,i)=>[d,VECS[i].toFixed(2)]),BLUE);
W.k1=k1.g;W.v1=v1.g;
W.sc=P("11.2 + 0.83 = ?  Different units",300,376,{fs:15,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});
W.n1=T(300,420,"Keyword scores can be any size; cosine similarity stays between -1 and 1.",{fs:13,fill:MUTE,a:"middle"});
W.n1b=T(300,442,"Adding or averaging the scores would let one list drown the other.",{fs:13,fill:MUTE,a:"middle"});
W.n1c=T(300,464,"What can we compare? The positions in the lists, the ranks.",{fs:13,fill:MUTE,a:"middle"});
/* 2 rrf one doc */
W.rr=G();panel(W.rr,40,92,520,150,"Article B: Fix login problems","calculator",{head:"#cfe5b4"});
txt(W.rr,60,160,"keyword list: rank "+rk(KW,"B")+"  gives 1 / (60 + "+rk(KW,"B")+") =",{fs:14});txt(W.rr,540,160,(1/(KK+rk(KW,"B"))).toFixed(4),{fs:15,wt:700,a:"end"});
txt(W.rr,60,192,"vector list:  rank "+rk(VEC,"B")+"  gives 1 / (60 + "+rk(VEC,"B")+") =",{fs:14});txt(W.rr,540,192,(1/(KK+rk(VEC,"B"))).toFixed(4),{fs:15,wt:700,a:"end"});
mk("line",{x1:60,y1:206,x2:540,y2:206,stroke:EDGE,"stroke-width":1.4},W.rr);txt(W.rr,60,230,"RRF score",{fs:14,wt:700});W.rrT=txt(W.rr,540,230,"0",{fs:20,wt:700,a:"end",fill:GOOD});
W.rr2=G();panel(W.rr2,40,262,520,120,"Article D: Sign-in help","calculator",{head:"#e4dcf7"});
txt(W.rr2,60,330,"keyword list: not found, adds 0",{fs:14});txt(W.rr2,60,358,"vector list:  rank "+rk(VEC,"D")+"  gives 1 / (60 + "+rk(VEC,"D")+") =",{fs:14});txt(W.rr2,540,358,(1/(KK+rk(VEC,"D"))).toFixed(4),{fs:15,wt:700,a:"end"});
W.n2=T(300,420,"Reciprocal Rank Fusion: each list gives 1 / (k + rank). Sum over the lists.",{fs:13,fill:MUTE,a:"middle"});
W.n2b=T(300,442,"k = 60 is the constant from the original paper. Rank 1 counts most.",{fs:13,fill:MUTE,a:"middle"});
/* 3 table */
W.tb=G();panel(W.tb,40,92,520,360,"All articles, sorted by RRF score","list-ordered");
txt(W.tb,60,160,"article",{fs:12,fill:MUTE,wt:600});txt(W.tb,290,160,"keyword rank",{fs:12,fill:MUTE,wt:600,a:"middle"});txt(W.tb,395,160,"vector rank",{fs:12,fill:MUTE,wt:600,a:"middle"});txt(W.tb,540,160,"RRF",{fs:12,fill:MUTE,wt:600,a:"end"});
W.tbr=R1.map((r,i)=>{const d=r[0],g=mk("g",{},W.tb);const y=196+i*40;mk("rect",{x:52,y:y-18,width:496,height:32,rx:6,fill:DC[d],"fill-opacity":.4},g);txt(g,64,y+4,d+"  "+ART[d],{fs:12.5,wt:700});txt(g,290,y+4,rk(KW,d)||"none",{fs:13.5,wt:700,a:"middle",fill:rk(KW,d)?TXT:"#b8a995"});txt(g,395,y+4,rk(VEC,d)||"none",{fs:13.5,wt:700,a:"middle",fill:rk(VEC,d)?TXT:"#b8a995"});txt(g,540,y+4,r[1].toFixed(4),{fs:14,wt:700,a:"end",fill:i==0?GOOD:TXT});return g});
W.n3=T(300,486,"B is second in both lists, so it beats A (first and fourth)",{fs:13,fill:MUTE,a:"middle"});
W.n3b=T(300,508,"and D (first in one list, missing from the other). Agreement wins.",{fs:13,fill:MUTE,a:"middle"});
/* 4 weights */
const a4=lst(30,92,260,"Equal weights","scale",R1.map(r=>[r[0],r[1].toFixed(5)]),GREENBG);const b4=lst(310,92,260,"Keyword counts double","sliders-horizontal",R2.map(r=>[r[0],r[1].toFixed(5)]),"#fde9d6");
W.a4=a4.g;W.b4=b4.g;
W.n4=T(300,420,"Multiply each list's part by a weight to trust one list more.",{fs:13,fill:MUTE,a:"middle"});
W.n4b=T(300,442,"Here doubling keyword moves "+R2[0][0]+" ahead of "+R2[1][0]+". Choose weights by testing.",{fs:13,fill:MUTE,a:"middle"});
/* 5 when */
W.wn=G();[["Keyword list earns its place","Exact ids, error codes, names, rare terms","#fde9d6","book-open"],["Vector list earns its place","Paraphrases, synonyms, long natural questions","#dbe7ff","scatter-chart"],["Hybrid adds cost","Two indexes, two queries and a merge step","#fff3d1","layers"]].forEach((o,i)=>{const y=100+i*100;box(W.wn,40,y,520,84,{fill:o[2]});const ic=iconEl(o[3],20);ic.setAttribute("x",58);ic.setAttribute("y",y+14);W.wn.appendChild(ic);txt(W.wn,92,y+30,o[0],{fs:15,wt:700});txt(W.wn,60,y+60,o[1],{fs:13})});
W.n5=T(300,420,"Compare keyword only, vector only and hybrid on your own questions.",{fs:13,fill:MUTE,a:"middle"});
W.n5b=T(300,442,"Use real questions and check whether the right article is in the top results.",{fs:13,fill:MUTE,a:"middle"});
/* 6 solved */
W.sv=G();box(W.sv,40,100,520,300,{fill:PAPER});
[["Keyword top 3",KW.slice(0,3),"book-open"],["Vector top 3",VEC.slice(0,3),"scatter-chart"],["Hybrid top 3 (RRF)",R1.slice(0,3).map(r=>r[0]),"git-merge"]].forEach((r,i)=>{const y=134+i*88;txt(W.sv,60,y,r[0],{fs:13.5,wt:700,fill:i==2?GOOD:TXT});r[1].forEach((d,j)=>{const g=mk("g",{},W.sv);mk("rect",{x:52+j*168,y:y+12,width:156,height:38,rx:7,fill:DC[d],"fill-opacity":i==2?.8:.4,stroke:i==2?GOOD:EDGE,"stroke-width":i==2?2.2:1.2},g);txt(g,60+j*168,y+36,d+" "+ART[d],{fs:12,wt:700})})});
W.n6=T(300,440,"Hybrid puts both the exact-code article and the meaning article",{fs:13,fill:MUTE,a:"middle"});
W.n6b=T(300,462,"near the top, using only ranks. Lists are the example ones.",{fs:13,fill:MUTE,a:"middle"});
hid(ALL);
}
const STEPS=[
tl=>{only(tl,[W.q,W.k0,W.v0,W.n0,W.n0b,W.n0c]);inn(tl,W.q,.3,{x:300,y0:56});tl.to(W.k0,{autoAlpha:1,duration:.5},.8);W.k0r.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,x:-14},{autoAlpha:1,x:0,duration:.35},1.2+i*.2));tl.to(W.v0,{autoAlpha:1,duration:.5},2.8);W.v0r.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,x:14},{autoAlpha:1,x:0,duration:.35},3.2+i*.2));inn(tl,W.n0,4.8);inn(tl,W.n0b,5.5);inn(tl,W.n0c,6.3)},
tl=>{only(tl,[W.q,W.k1,W.v1,W.sc,W.n1,W.n1b,W.n1c]);tl.set(W.q,{autoAlpha:1},0);tl.to([W.k1,W.v1],{autoAlpha:1,duration:.5},.4);inn(tl,W.sc,1.8,{x:300,y0:376});inn(tl,W.n1,3.0);inn(tl,W.n1b,3.7);inn(tl,W.n1c,4.5)},
tl=>{only(tl,[W.q,W.rr,W.rr2,W.n2,W.n2b]);tl.set(W.q,{autoAlpha:1},0);tl.to(W.rr,{autoAlpha:1,duration:.5},.4);count(tl,W.rrT,0,1/(KK+rk(KW,"B"))+1/(KK+rk(VEC,"B")),1.6,.9,v=>v.toFixed(4));tl.to(W.rr2,{autoAlpha:1,duration:.5},3.0);inn(tl,W.n2,4.4);inn(tl,W.n2b,5.1)},
tl=>{only(tl,[W.q,W.tb,W.n3,W.n3b]);tl.set(W.q,{autoAlpha:1},0);tl.to(W.tb,{autoAlpha:1,duration:.5},.4);W.tbr.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,x:16},{autoAlpha:1,x:0,duration:.35},1.0+i*.4));inn(tl,W.n3,3.8);inn(tl,W.n3b,4.5)},
tl=>{only(tl,[W.q,W.a4,W.b4,W.n4,W.n4b]);tl.set(W.q,{autoAlpha:1},0);tl.to(W.a4,{autoAlpha:1,duration:.5},.4);tl.to(W.b4,{autoAlpha:1,duration:.5},1.8);inn(tl,W.n4,3.4);inn(tl,W.n4b,4.1)},
tl=>{only(tl,[W.wn,W.n5,W.n5b]);tl.to(W.wn,{autoAlpha:1,duration:.5},.4);inn(tl,W.n5,2.4);inn(tl,W.n5b,3.1)},
tl=>{only(tl,[W.q,W.sv,W.n6,W.n6b]);tl.set(W.q,{autoAlpha:1},0);tl.to(W.sv,{autoAlpha:1,duration:.5},.4);inn(tl,W.n6,2.6);inn(tl,W.n6b,3.3)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if keyword and vector search disagree?",h:"Two searches, two different lists",b:`<p>A user searches <b>login failed ERR-4012</b>. Keyword search matches the exact code and ranks article A first. Vector search matches the meaning and ranks D first.</p><p>Each list misses something the other finds. How do we get one list?</p>`,k:"Keyword search finds exact words; vector search finds meaning.",f:"The two lists are made-up examples."},
{t:"Scales",tag:"STEP 1",q:"Can we just add the scores?",h:"The scores are not comparable",b:`<p>Keyword scores such as 11.2 and vector similarities such as 0.83 use different scales. Adding them would let one list drown the other.</p><p>What both lists do share is <b>rank</b>: first, second, third.</p>`,k:"Compare positions, not raw scores.",f:"The scores are example numbers."},
{t:"RRF",tag:"STEP 2",q:"How do we merge by rank?",h:"Reciprocal Rank Fusion, one article at a time",b:`<p><b>RRF</b> gives each list's rank r the score 1 / (k + r), with k = 60, and adds them up. B is second in both lists: 1/62 + 1/62 = <b>${(2/(KK+2)).toFixed(4)}</b>.</p><p>An article missing from a list adds nothing for that list.</p>`,k:"RRF score = sum over lists of 1 / (k + rank).",f:"k = 60 is the value used in the original paper. Many stores let you change it."},
{t:"Merged",tag:"STEP 3",q:"What does the merged list look like?",h:"Articles that both lists like rise to the top",b:`<p>Sort by RRF score: <b>${R1.map(r=>r[0]).slice(0,3).join(", ")}</b> lead. B is second in both lists, so it wins.</p><p>An article with a top rank in only one list can lose to one that is good in both.</p>`,k:"Agreement between searches beats a single strong vote.",f:"Computed from the two example lists."},
{t:"Weights",tag:"STEP 4",q:"What if I trust one search more?",h:"Weight the lists",b:`<p>Multiply one list's part by a weight. With keyword counted double, <b>${R2[0][0]}</b> moves ahead of ${R2[1][0]}.</p><p>Pick the weights by testing on your own questions, not by guessing.</p>`,k:"Weights shift trust between keyword and vector results.",f:"Not every store supports weights; some only offer plain RRF."},
{t:"When",tag:"STEP 5",q:"When is hybrid worth it?",h:"When both kinds of match matter",b:`<p>Hybrid wins when questions mix exact terms such as codes and names with natural language.</p><p>It costs two indexes and a merge, so check that it beats either search alone on your data.</p>`,k:"Use hybrid when exact words and meaning both matter.",f:"No rule is universal. Measure on your own test questions."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What did the user get?",h:"One list with both kinds of answer",b:`<p>For <b>login failed ERR-4012</b>, the hybrid top 3 is ${R1.slice(0,3).map(r=>r[0]).join(", ")}.</p><p>The exact-code article ${R1.slice(0,3).some(r=>r[0]=="A")?"A is in the top 3":"A is not in the top 3"}, and so is the general login fix, from ranks alone.</p>`,k:"Hybrid search: two ranked lists merged by rank with RRF.",f:"Lists and ranks are examples; real results depend on your data."}];
const LEARN=["Why two searches disagree","Why scores cannot be added","How RRF scores one article","How the merged list is ordered","What weights do","When hybrid is worth it"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Each list gives 1 / (k + rank) and the parts are added",1,"Right. RRF uses only ranks, so score scales do not matter."],["Raw keyword and vector scores are added",0,"No. Those scores are on different scales; RRF uses ranks."],["Only the first result of each list is kept",0,"No. Every rank in every list adds to the score."]];

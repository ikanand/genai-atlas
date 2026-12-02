/* Running example: a chat about returns at an example shop. All shop rules and numbers are made up for teaching. */
const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c";
function buildWorld(){resetWorld();
/* step 0 */
W.hq=ck(svg,150,30,300,38,"Can I return a jacket?",{fill:"#ece4d6"});W.l1=txt(svg,140,54,"earlier",{fs:12,fill:MUTE,a:"end"});
W.q=ck(svg,150,92,300,40,"What about sale items?",{fill:AMBER,stroke:ORG});W.l2=txt(svg,140,117,"now",{fs:12,fill:MUTE,a:"end"});
W.a0=arrow(svg,300,134,300,166);
W.s0=pill(svg,"search with this alone",{fs:14,icon:"search"});S(W.s0,{x:300,y:190});
W.r0=[["Shipping: sale orders ship in 3 days",250],["Gift cards never expire",306],["Jackets run one size small",362]].map(r=>ck(svg,70,r[1],460,42,r[0],{fill:BADBG,stroke:BAD}));
W.x0=pill(svg,"wrong chunks",{fs:14,icon:"x",fill:BADBG,stroke:BAD,tc:BAD,ic:BAD});S(W.x0,{x:300,y:432});
W.n0=txt(svg,300,486,"The search never sees the earlier message,",{fs:13,fill:MUTE,a:"middle"});W.n1=txt(svg,300,508,"so it cannot tell what 'items' are.",{fs:13,fill:MUTE,a:"middle"});
/* step 1 rewrite */
W.llm=pill(svg,"LLM rewrites the question",{fs:14,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.llm,{x:300,y:200});
W.a1=arrow(svg,300,134,300,174);W.t1=txt(svg,312,160,"with the chat history",{fs:12,fill:MUTE});
W.a1b=arrow(svg,300,222,300,250);W.t1b=txt(svg,312,242,"standalone",{fs:12,fill:MUTE});
W.rw=ck(svg,100,254,400,42,"Can sale items be returned?",{fill:GB,stroke:GOOD});
W.a1c=arrow(svg,300,298,300,330);
W.g1=ck(svg,70,334,460,42,"Returns: unworn items within 30 days",{fill:GREENBG,stroke:GOOD});
W.m1=ck(svg,70,392,460,42,"Missed: Sale items: 14 days, store credit",{fill:"#fff",stroke:BAD,tc:BAD,dash:1});
W.p1=pill(svg,"better, but one wording missed a chunk",{fs:13,fill:AMBER,stroke:ORG,tc:"#7a3410"});S(W.p1,{x:300,y:480});
/* step 2 multi-query */
W.top2=ck(svg,150,26,300,38,"Can sale items be returned?",{fill:GB,stroke:GOOD});
W.a2=arrow(svg,300,66,300,92);
W.llm2=pill(svg,"LLM writes 3 wordings",{fs:14,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.llm2,{x:300,y:116});
const QX=[14,212,410],QS=["return sale items","discount item refund","store credit for sale"];
W.qs=QX.map((x,i)=>ck(svg,x,172,176,40,QS[i],{fs:12,fill:BLUE}));
W.fan=QX.map((x,i)=>arrow(svg,300,136,x+88,170));
W.rs=[["Returns: 30 days",GREENBG,GOOD],["same chunk again","#ece4d6",EDGE],["Sale items: 14 days",GB,GOOD]].map((r,i)=>ck(svg,QX[i],262,176,40,r[0],{fs:12,fill:r[1],stroke:r[2]}));
W.sa=QX.map((x,i)=>arrow(svg,x+88,214,x+88,260));
W.ma=[0,1,2].map(i=>arrow(svg,QX[i]+88,304,300,356));
W.mg=pill(svg,"2 different chunks kept",{fs:14,icon:"layers",fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.mg,{x:300,y:380});
W.n2=txt(svg,300,440,"The general rule and the sale rule are both found.",{fs:13,fill:MUTE,a:"middle"});W.n3=txt(svg,300,462,"Duplicates are removed before the model reads.",{fs:13,fill:MUTE,a:"middle"});
/* step 3 HyDE */
W.map=panel(svg,40,30,520,320,"Meaning map (simplified to 2 axes)","map");
W.dq=dot(svg,8,"#e0b052");S(W.dq,{x:110,y:290});W.lq=pill(svg,"short question",{fs:12});S(W.lq,{x:130,y:320});
W.dc=dot(svg,8,"#7fae6a");S(W.dc,{x:450,y:140});W.lc=pill(svg,"chunk: sale rule",{fs:12});S(W.lc,{x:440,y:106});
W.far=mk("line",{x1:118,y1:285,x2:442,y2:145,stroke:BAD,"stroke-width":2,"stroke-dasharray":"6 5"},svg);W.farT=txt(svg,240,212,"far",{fs:13,fill:BAD,a:"middle",wt:700});
W.dh=dot(svg,8,"#6aa5d6");S(W.dh,{x:370,y:235});W.lh=pill(svg,"draft answer",{fs:12});S(W.lh,{x:370,y:265});
W.near=mk("line",{x1:376,y1:229,x2:444,y2:148,stroke:GOOD,"stroke-width":2.4},svg);W.nearT=txt(svg,424,214,"close",{fs:13,fill:GOOD,a:"middle",wt:700});
W.hy=pill(svg,"Draft: Sale items can be returned within 7 days.",{fs:13,icon:"file-text",fill:BLUE,stroke:EDGE});S(W.hy,{x:300,y:392});
W.h1=txt(svg,300,448,"The draft is wrong (the real rule says 14 days),",{fs:13,fill:MUTE,a:"middle"});W.h2=txt(svg,300,470,"but it sounds like a document, so it lands near one.",{fs:13,fill:MUTE,a:"middle"});W.h3=txt(svg,300,492,"It is only used to search, then thrown away.",{fs:13,fill:MUTE,a:"middle"});
/* step 4 decomposition */
W.big=ck(svg,40,26,520,42,"Can I return a sale jacket, and how long until I get my money back?",{fs:12,fill:AMBER,stroke:ORG});
W.a4=arrow(svg,300,70,300,98);W.llm4=pill(svg,"LLM splits it in two",{fs:14,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.llm4,{x:300,y:122});
W.sq=[ck(svg,30,170,265,42,"Can sale items be returned?",{fs:12,fill:BLUE}),ck(svg,305,170,265,42,"How long does a refund take?",{fs:12,fill:BLUE})];
W.f4=[arrow(svg,260,142,162,168),arrow(svg,340,142,438,168)];
W.sr=[ck(svg,30,262,265,42,"Sale items: 14 days",{fs:12,fill:GB,stroke:GOOD}),ck(svg,305,262,265,42,"Refunds: paid in 5 to 7 days",{fs:12,fill:GB,stroke:GOOD})];
W.s4=[arrow(svg,162,214,162,260),arrow(svg,438,214,438,260)];
W.m4=[arrow(svg,162,306,270,352),arrow(svg,438,306,330,352)];
W.mg4=pill(svg,"both parts answered",{fs:14,icon:"layers",fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.mg4,{x:300,y:376});
W.d1=txt(svg,300,440,"A single search for the whole sentence may find",{fs:13,fill:MUTE,a:"middle"});W.d2=txt(svg,300,462,"only one of the two parts.",{fs:13,fill:MUTE,a:"middle"});
/* step 5 table */
W.tb=panel(svg,30,40,540,290,"What each technique costs","table-2");
txt(W.tb,48,92,"technique",{fs:12,fill:MUTE,wt:600});txt(W.tb,200,92,"LLM calls",{fs:12,fill:MUTE,wt:600,a:"middle"});txt(W.tb,290,92,"searches",{fs:12,fill:MUTE,wt:600,a:"middle"});txt(W.tb,340,92,"helps when",{fs:12,fill:MUTE,wt:600});
const TR=[["Rewrite","1","1","chat follow-up"],["Multi-query","1","3","wording differs"],["HyDE","1","1","question is short"],["Decomposition","1","2","two questions in one"]];
W.tr=TR.map((r,i)=>{const g=mk("g",{},W.tb);const y=120+i*48;mk("rect",{x:44,y,width:512,height:38,rx:7,fill:["#dbe7ff","#e6f1dc","#fde9d6","#e4dcf7"][i],"fill-opacity":.7},g);txt(g,56,y+24,r[0],{fs:14,wt:700});txt(g,200,y+24,r[1],{fs:15,wt:700,a:"middle"});txt(g,290,y+24,r[2],{fs:15,wt:700,a:"middle"});txt(g,340,y+24,r[3],{fs:12.5});return g});
W.t5=pill(svg,"every one adds a model call and waiting time",{fs:13,icon:"timer",fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG});S(W.t5,{x:300,y:376});
W.t5b=txt(svg,300,430,"Search counts are examples (3 wordings, 2 parts).",{fs:12.5,fill:MUTE,a:"middle"});W.t5c=txt(svg,300,452,"Use the cheapest one that fixes a failure you measured.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 6 recap */
W.rq=ck(svg,150,24,300,38,"What about sale items?",{fill:AMBER,stroke:ORG});
W.rr=pill(svg,"rewrite: standalone question",{fs:13.5,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.rr,{x:300,y:112});
W.ro=[["multi-query",100],["HyDE",300],["split",490]].map(r=>{const p=pill(svg,r[0],{fs:12.5,fill:BLUE});S(p,{x:r[1],y:182});return p});
W.rsr=pill(svg,"search",{fs:14,icon:"search"});S(W.rsr,{x:300,y:250});
W.rc=[["30-day rule",30],["sale rule",215],["refund time",400]].map(r=>ck(svg,r[1],296,170,40,r[0],{fs:12.5,fill:GB,stroke:GOOD}));
W.ra=[arrow(svg,300,64,300,92),arrow(svg,300,134,300,160),arrow(svg,300,204,300,228),arrow(svg,300,272,300,292)];
W.ans=pill(svg,"Sale items: 14 days, store credit only",{fs:14,icon:"circle-check",fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.ans,{x:300,y:394});
W.rt=txt(svg,300,456,"The question was fixed before the search,",{fs:13,fill:MUTE,a:"middle"});W.rt2=txt(svg,300,478,"so the right chunks reached the model.",{fs:13,fill:MUTE,a:"middle"});
hid(W.hq,W.l1,W.q,W.l2,W.a0,W.s0,W.r0,W.x0,W.n0,W.n1,W.llm,W.a1,W.t1,W.a1b,W.t1b,W.rw,W.a1c,W.g1,W.m1,W.p1,W.top2,W.a2,W.llm2,W.qs,W.fan,W.rs,W.sa,W.ma,W.mg,W.n2,W.n3,W.map,W.dq,W.lq,W.dc,W.lc,W.far,W.farT,W.dh,W.lh,W.near,W.nearT,W.hy,W.h1,W.h2,W.h3,W.big,W.a4,W.llm4,W.sq,W.f4,W.sr,W.s4,W.m4,W.mg4,W.d1,W.d2,W.tb,W.tr,W.t5,W.t5b,W.t5c,W.rq,W.rr,W.ro,W.rsr,W.rc,W.ra,W.ans,W.rt,W.rt2);
}
const P=(g,x,y)=>({x,y});
const STEPS=[
tl=>{inn(tl,W.hq,.3);inn(tl,W.l1,.3);inn(tl,W.q,1.2);inn(tl,W.l2,1.2);inn(tl,W.a0,2.2);inn(tl,W.s0,2.6,{x:300,y0:190});W.r0.forEach((g,i)=>inn(tl,g,3.4+i*.3));inn(tl,W.x0,4.8,{x:300,y0:432});inn(tl,W.n0,5.6);inn(tl,W.n1,5.9)},
tl=>{out(tl,[W.a0,W.s0,W.r0,W.x0,W.n0,W.n1].flat(),0,.4);
inn(tl,W.a1,.6);inn(tl,W.t1,.8);inn(tl,W.llm,1.0,{x:300,y0:200});inn(tl,W.a1b,2.0);inn(tl,W.t1b,2.2);inn(tl,W.rw,2.4);inn(tl,W.a1c,3.4);inn(tl,W.g1,3.8);inn(tl,W.m1,4.8);inn(tl,W.p1,5.8,{x:300,y0:480})},
tl=>{out(tl,[W.hq,W.l1,W.q,W.l2,W.a1,W.t1,W.llm,W.a1b,W.t1b,W.rw,W.a1c,W.g1,W.m1,W.p1],0,.4);
inn(tl,W.top2,.6);inn(tl,W.a2,1.0);inn(tl,W.llm2,1.3,{x:300,y0:116});W.fan.forEach((a,i)=>inn(tl,a,2.0+i*.15));W.qs.forEach((g,i)=>inn(tl,g,2.2+i*.2));
W.sa.forEach((a,i)=>inn(tl,a,3.4+i*.15));W.rs.forEach((g,i)=>inn(tl,g,3.6+i*.25));W.ma.forEach((a,i)=>inn(tl,a,5.0+i*.1));inn(tl,W.mg,5.5,{x:300,y0:380});inn(tl,W.n2,6.3);inn(tl,W.n3,6.6)},
tl=>{out(tl,[W.top2,W.a2,W.llm2,W.qs,W.fan,W.rs,W.sa,W.ma,W.mg,W.n2,W.n3].flat(),0,.4);
tl.to(W.map,{autoAlpha:1,duration:.5},.5);inn(tl,W.dq,.9,{x:110,y0:290});inn(tl,W.lq,1.0,{x:130,y0:320});inn(tl,W.dc,1.3,{x:450,y0:140});inn(tl,W.lc,1.4,{x:440,y0:106});
tl.to(W.far,{autoAlpha:1,duration:.4},2.0);tl.to(W.farT,{autoAlpha:1,duration:.4},2.1);
inn(tl,W.hy,3.0,{x:300,y0:392});inn(tl,W.dh,4.2,{x:370,y0:235});inn(tl,W.lh,4.3,{x:370,y0:265});tl.to(W.near,{autoAlpha:1,duration:.4},4.8);tl.to(W.nearT,{autoAlpha:1,duration:.4},4.9);
inn(tl,W.h1,5.6);inn(tl,W.h2,6.0);inn(tl,W.h3,6.4)},
tl=>{out(tl,[W.map,W.dq,W.lq,W.dc,W.lc,W.far,W.farT,W.dh,W.lh,W.near,W.nearT,W.hy,W.h1,W.h2,W.h3],0,.4);
inn(tl,W.big,.6);inn(tl,W.a4,1.2);inn(tl,W.llm4,1.5,{x:300,y0:122});W.f4.forEach((a,i)=>inn(tl,a,2.3+i*.1));W.sq.forEach((g,i)=>inn(tl,g,2.5+i*.2));
W.s4.forEach((a,i)=>inn(tl,a,3.7+i*.1));W.sr.forEach((g,i)=>inn(tl,g,3.9+i*.3));W.m4.forEach((a,i)=>inn(tl,a,5.0+i*.1));inn(tl,W.mg4,5.4,{x:300,y0:376});inn(tl,W.d1,6.2);inn(tl,W.d2,6.5)},
tl=>{out(tl,[W.big,W.a4,W.llm4,W.sq,W.f4,W.sr,W.s4,W.m4,W.mg4,W.d1,W.d2].flat(),0,.4);
tl.to(W.tb,{autoAlpha:1,duration:.5},.5);W.tr.forEach((g,i)=>inn(tl,g,1.0+i*.5));inn(tl,W.t5,3.6,{x:300,y0:376});inn(tl,W.t5b,4.4);inn(tl,W.t5c,4.8)},
tl=>{out(tl,[W.tb,W.tr,W.t5,W.t5b,W.t5c].flat(),0,.4);
inn(tl,W.rq,.6);inn(tl,W.ra[0],1.2);inn(tl,W.rr,1.5,{x:300,y0:112});inn(tl,W.ra[1],2.4);W.ro.forEach((p,i)=>inn(tl,p,2.6+i*.2,{x:[100,300,490][i],y0:182}));inn(tl,W.ra[2],3.6);inn(tl,W.rsr,3.9,{x:300,y0:250});inn(tl,W.ra[3],4.6);W.rc.forEach((g,i)=>inn(tl,g,4.8+i*.2));inn(tl,W.ans,5.8,{x:300,y0:394});inn(tl,W.rt,6.6);inn(tl,W.rt2,6.9)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the search miss?",h:"The follow-up question means nothing alone",b:`<p>A shopper asks <b>"Can I return a jacket?"</b> and then <b>"What about sale items?"</b>. The search only receives the second message.</p><p>On its own, "sale items" matches shipping and gift card chunks instead of the returns rules.</p>`,k:"The user's raw words are not always a good search query.",f:"The shop and its rules are made up for this lesson."},
{t:"Rewrite",tag:"STEP 1",q:"How do we give the search the missing context?",h:"Rewrite it into a standalone question",b:`<p>First, a small LLM reads the chat history and the new message. It writes a <b>standalone question</b>: one that makes sense with no chat around it.</p><p>"Can sale items be returned?" now finds the general returns rule. The sale rule is still missed.</p>`,k:"Rewrite = turn the message into a question that stands alone."},
{t:"Multi-query",tag:"STEP 2",q:"What if the document uses other words?",h:"Ask in several wordings",b:`<p>Documents rarely use the user's exact words. In <b>multi-query</b>, the LLM writes several versions of the question, and each one is searched.</p><p>The results are merged and duplicates are dropped. Now the sale rule appears too.</p>`,k:"Several wordings catch chunks that one wording misses.",f:"Three wordings is an example; the number is a setting you choose."},
{t:"HyDE",tag:"STEP 3",q:"What if the question is too short to match anything?",h:"Search with a draft answer (HyDE)",b:`<p>A short question and a long chunk look different to a search. <b>HyDE</b> (hypothetical document embeddings) asks the LLM to write a draft answer first, then searches with that draft.</p><p>The draft looks like a real document, so it lands next to real chunks.</p>`,k:"A fake answer can be a better search query than the question.",f:"The map is simplified to two axes; real embeddings have hundreds of dimensions. The draft may be wrong and is never shown to the user."},
{t:"Split",tag:"STEP 4",q:"What if one message holds two questions?",h:"Decompose into sub-questions",b:`<p>"Can I return a sale jacket, and how long until I get my money back?" asks two things. One search for the whole sentence may find only one of them.</p><p><b>Decomposition</b> splits it, searches each part, and gives the model both answers' chunks.</p>`,k:"One search per question finds more than one search for two."},
{t:"Cost",tag:"STEP 5",q:"Should we use all of them, always?",h:"Each one costs a call and some waiting",b:`<p>Every technique asks an LLM before the search even starts, so the answer arrives later and costs more.</p><p>Pick the cheapest one that fixes a failure you measured. How to measure is covered in Retrieval metrics.</p>`,k:"Rewrite only when the plain question fails."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to our shopper's question?",h:"The right chunks reached the model",b:`<p>"What about sale items?" was made standalone, and where needed widened, drafted or split. The search then found the 30-day rule, the sale rule and the refund time.</p><p>The model can now answer: sale items, 14 days, store credit only.</p>`,k:"Fix the question first, then search."}];
const LEARN=["Why raw questions search badly","Rewrite to a standalone question","Multi-query","HyDE","Decomposition","What each costs"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Rewrite it into a standalone question using the chat history",1,"Right. The follow-up lacks context, so make it standalone first."],["Use HyDE and search with a made-up answer",0,"Not first. The problem is missing context, not a short question."],["Split it into two sub-questions",0,"Not here. It is one question that needs the earlier message."]];

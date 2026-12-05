/* Running example: query "leaking tap fix" and document "how to repair a dripping faucet". All numbers are examples. */
const QW=["leaking","tap","fix"],DW=["repair","dripping","faucet"];
function buildWorld(){resetWorld();
W.q=pill(svg,"query: leaking tap fix",{fs:14,icon:"search"});S(W.q,{x:150,y:50});
W.d=pill(svg,"doc: how to repair a dripping faucet",{fs:13,icon:"file-text"});S(W.d,{x:420,y:50});
/* 1 keyword fail */
W.k=panel(svg,40,100,520,220,"Words in common","list-checks");
const KR=[["leaking","dripping"],["tap","faucet"],["fix","repair"]];
W.kr=KR.map((r,i)=>{const y=160+i*50,g=mk("g",{},W.k);txt(g,70,y+24,r[0],{fs:15,wt:700});txt(g,300,y+24,"vs",{fs:12,fill:MUTE,a:"middle"});txt(g,350,y+24,r[1],{fs:15,wt:700});const p=pill(g,"no match",{fs:12,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(p,{x:490,y:y+18});return g});
W.kx=pill(svg,"keyword score is 0",{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.kx,{x:300,y:370});
W.kn=txt(svg,300,420,"Same meaning, different words. Counting shared words",{fs:13.5,fill:MUTE,a:"middle"});W.kn2=txt(svg,300,442,"finds nothing. We need vectors that capture meaning.",{fs:13.5,fill:MUTE,a:"middle"});
/* 2 dense */
const QV=[.8,.1,.7,.2,.6,.1,.5,.3],DV=[.7,.2,.8,.1,.6,.2,.4,.3],XV=[.1,.9,.2,.8,.1,.7,.9,.1];
function vec(g,x,y,v,label,col){txt(g,x,y-8,label,{fs:12.5,wt:700});v.forEach((a,i)=>{mk("rect",{x:x+i*30,y:y,width:24,height:50,rx:3,fill:"#e8dfd2"},g);mk("rect",{x:x+i*30,y:y+50-a*50,width:24,height:a*50,rx:3,fill:col},g)})}
W.dn=panel(svg,40,100,520,330,"Dense: one vector per text","rows-3");
vec(W.dn,60,170,QV,"query",GOOD);vec(W.dn,60,250,DV,"doc: repair a dripping faucet",GOOD);vec(W.dn,60,330,XV,"doc: tax invoice dates","#8b8378");
const s1=pill(W.dn,"similar 0.98",{fs:13,fill:GREENBG,stroke:GOOD,tc:"#2c4a17"});S(s1,{x:430,y:230});const s2=pill(W.dn,"different 0.47",{fs:13,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});S(s2,{x:430,y:340});
W.dn2=txt(svg,300,470,"Only 8 numbers shown. Real models use hundreds or thousands.",{fs:12.5,fill:MUTE,a:"middle"});
W.dn3=txt(svg,300,495,"Close vectors mean close meaning. Weak spot: rare exact strings.",{fs:12.5,fill:MUTE,a:"middle"});
/* 3 sparse */
W.sp=panel(svg,40,100,520,360,"Sparse: one slot per vocabulary word","hash");
const SPR=[["leaking",1.2,0],["tap",1.1,0],["fix",0.9,0],["faucet",0.8,1],["drip",0.7,1],["repair",0.6,1]];
W.spr=SPR.map((r,i)=>{const y=162+i*40,g=mk("g",{},W.sp);txt(g,60,y+14,r[0],{fs:14,wt:700});mk("rect",{x:170,y:y,width:260,height:18,rx:5,fill:"#e8dfd2"},g);mk("rect",{x:170,y:y,width:260*r[1]/1.3,height:18,rx:5,fill:r[2]?"#b45309":"#1d4ed8"},g);txt(g,440,y+14,r[1].toFixed(1),{fs:13.5,wt:700});if(r[2])txt(g,490,y+14,"added",{fs:12,fill:"#b45309",wt:700});return g});
W.sp2=txt(svg,300,486,"Blue: words in the query. Orange: related words the model added.",{fs:12.5,fill:MUTE,a:"middle"});
W.sp3=txt(svg,300,510,"All other slots (about 30,000 in SPLADE) stay 0, stored in an inverted index.",{fs:12.5,fill:MUTE,a:"middle"});
W.sp4=txt(svg,300,534,"Weights are examples.",{fs:12.5,fill:MUTE,a:"middle"});
/* 4 multi */
W.mv=panel(svg,40,100,520,330,"Multi-vector: one vector per token","align-justify");
W.qt=QW.map((w,i)=>{const g=pill(svg,w,{fs:14,fill:"#cfe5b4",stroke:GOOD});S(g,{x:120,y:190+i*80});return g});
W.dt=DW.map((w,i)=>{const g=pill(svg,w,{fs:14,fill:BLUE,stroke:"#1d4ed8"});S(g,{x:400,y:190+i*80});return g});
const M=[[0,1,.9],[1,2,.8],[2,0,.7]]; /* leaking->dripping, tap->faucet, fix->repair */
W.ml=M.map(m=>{const y1=190+m[0]*80,y2=190+m[1]*80;const l=mk("line",{x1:170,y1,x2:340,y2,stroke:GOOD,"stroke-width":2.2},svg);const t=txt(svg,255,(y1+y2)/2-6,m[2].toFixed(1),{fs:13,wt:700,a:"middle",fill:"#2c4a17"});const bg=mk("rect",{x:238,y:(y1+y2)/2-20,width:34,height:20,rx:5,fill:PAPER},svg);svg.insertBefore(bg,t);return{l,t,bg}});
W.ms=pill(svg,"score = 0.9 + 0.8 + 0.7 = 2.4",{fs:14,icon:"sigma",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.ms,{x:300,y:462});
W.mn=txt(svg,300,505,"Each query token picks its best match in the doc, then the best scores add up.",{fs:12.5,fill:MUTE,a:"middle"});
W.mn2=txt(svg,300,528,"Cost: a 100 token doc stores 100 vectors, not 1. Similarities are examples.",{fs:12.5,fill:MUTE,a:"middle"});
/* 5 compare */
W.cp=panel(svg,30,90,540,330,"Side by side","columns-3");
const H=["","vectors per text","matches","index size"];const CX=[44,150,300,470];
const CR=[["Dense","1","meaning","small"],["Sparse","1, mostly 0","words and learned related words","varies"],["Multi","one per token","token by token","large"]];
H.forEach((h,i)=>txt(W.cp,CX[i],150,h,{fs:12,fill:MUTE,wt:600}));
const cpr=[];CR.forEach((r,i)=>{const y=170+i*80;box(W.cp,40,y,520,70,{flat:1,fill:[BLUE,AMBER,"#e4dcf7"][i]});r.forEach((c,j)=>{if(j==2){const w=c.split(" and ");if(c.length>14){txt(W.cp,CX[j],y+30,i==1?"words and learned":"token by token",{fs:12.5,wt:j==0?700:500});if(i==1)txt(W.cp,CX[j],y+50,"related words",{fs:12.5})}else txt(W.cp,CX[j],y+40,c,{fs:12.5})}else txt(W.cp,CX[j],y+40,c,{fs:j==0?14:12.5,wt:j==0?700:500})})});
W.cp2=txt(svg,300,470,"Index size is relative: multi-vector stores the most numbers.",{fs:12.5,fill:MUTE,a:"middle"});
W.cp3=txt(svg,300,494,"Hybrid search (earlier lesson) can combine any of them.",{fs:12.5,fill:MUTE,a:"middle"});
/* 6 solved */
W.fin=panel(svg,40,100,520,300,"Does it find the doc","circle-check",{head:"#cfe5b4"});
const FR=[["Keyword words only",0,"no shared words"],["Dense",1,"close meaning"],["Sparse (SPLADE)",1,"added faucet, repair"],["Multi-vector (ColBERT)",1,"token pairs match"]];
W.fr=FR.map((r,i)=>{const y=160+i*56,g=mk("g",{},W.fin);box(g,54,y,492,46,{flat:1,fill:r[1]?GREENBG:"#fde9d6",stroke:r[1]?GOOD:BAD});txt(g,66,y+29,r[0],{fs:13.5,wt:700});txt(g,300,y+29,r[2],{fs:12.5,fill:MUTE});const p=pill(g,r[1]?"found":"missed",{fs:12,icon:r[1]?"check":"x",fill:PAPER,stroke:r[1]?GOOD:BAD,tc:r[1]?GOOD:BAD,ic:r[1]?GOOD:BAD});S(p,{x:502,y:y+23});return g});
W.fx=txt(svg,300,445,"Each way has a price: index size, setup and speed.",{fs:13.5,fill:MUTE,a:"middle"});
W.fz=pill(svg,"pick the representation that fits the search",{fs:13,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.fz,{x:300,y:495});
hid(W.q,W.d,W.k,W.kx,W.kn,W.kn2,W.dn,W.dn2,W.dn3,W.sp,W.sp2,W.sp3,W.sp4,W.mv,...W.qt,...W.dt,...W.ml.flatMap(m=>[m.l,m.t,m.bg]),W.ms,W.mn,W.mn2,W.cp,W.cp2,W.cp3,W.fin,W.fx,W.fz);
}
const STEPS=[
tl=>{inn(tl,W.q,.3,{y0:50,x:150});inn(tl,W.d,.7,{y0:50,x:420});inn(tl,W.k,1.4);W.kr.forEach((g,i)=>inn(tl,g,2.0+i*.5));inn(tl,W.kx,3.8,{y0:370});inn(tl,W.kn,4.6);inn(tl,W.kn2,5.0)},
tl=>{out(tl,[W.k,W.kx,W.kn,W.kn2],0,.4);inn(tl,W.dn,.6);inn(tl,W.dn2,4.6);inn(tl,W.dn3,5.0)},
tl=>{out(tl,[W.dn,W.dn2,W.dn3],0,.4);inn(tl,W.sp,.6);W.spr.forEach((g,i)=>inn(tl,g,1.2+i*.6));inn(tl,W.sp2,5.2);inn(tl,W.sp3,5.6);inn(tl,W.sp4,6.0)},
tl=>{out(tl,[W.sp,W.sp2,W.sp3,W.sp4],0,.4);inn(tl,W.mv,.6);W.qt.forEach((g,i)=>inn(tl,g,1.2+i*.2,{x:120,y0:190+i*80}));W.dt.forEach((g,i)=>inn(tl,g,1.6+i*.2,{x:400,y0:190+i*80}));
W.ml.forEach((m,i)=>{tl.to([m.l,m.bg,m.t],{autoAlpha:1,duration:.5},3.0+i*.7)});inn(tl,W.ms,5.4,{y0:462});inn(tl,W.mn,6.2);inn(tl,W.mn2,6.6)},
tl=>{out(tl,[W.mv,...W.qt,...W.dt,...W.ml.flatMap(m=>[m.l,m.t,m.bg]),W.ms,W.mn,W.mn2],0,.4);inn(tl,W.cp,.6);inn(tl,W.cp2,3.0);inn(tl,W.cp3,3.6)},
tl=>{out(tl,[W.cp,W.cp2,W.cp3],0,.4);inn(tl,W.fin,.6);W.fr.forEach((g,i)=>inn(tl,g,1.2+i*.6));inn(tl,W.fx,4.2);inn(tl,W.fz,5.0,{y0:495})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if query and document share no words?",h:"Same meaning, different words",b:`<p>The query <b>"leaking tap fix"</b> should find the document <b>"how to repair a dripping faucet"</b>. But leaking, tap and fix are not the same words as dripping, faucet and repair.</p><p>Keyword scoring (covered in the BM25 lesson) gives 0.</p>`,k:"Matching exact words misses text that says the same thing differently."},
{t:"Dense",tag:"STEP 1",q:"How do we match meaning?",h:"Dense: one vector per text",b:`<p>A <b>dense</b> vector is a list of numbers, usually hundreds, with almost every number non-zero. A model makes one for the whole text.</p><p>Texts with similar meaning get similar vectors, so the query and the faucet document match.</p>`,k:"One vector per text, compared by closeness.",f:"Eight numbers and the scores are examples. Real vectors are much longer."},
{t:"Sparse",tag:"STEP 2",q:"What if exact words matter too?",h:"Sparse: a weight for each word",b:`<p>A <b>sparse</b> vector has one slot for every word in the model's vocabulary and almost all slots are 0. Classic keyword scoring is already like this.</p><p>A learned sparse model such as <b>SPLADE</b> sets the weights with a neural network and also adds related words like faucet and repair.</p>`,k:"Sparse keeps exact words but learns related words too.",f:"Weights are examples. SPLADE uses a vocabulary of about 30,000 word pieces."},
{t:"Multi-vector",tag:"STEP 3",q:"Can one vector hold all the detail?",h:"Multi-vector: one vector per token",b:`<p>One vector must squeeze a whole text into a single point. A <b>multi-vector</b> model such as <b>ColBERT</b> keeps one vector for each token instead.</p><p>Each query token finds its best match among the document's tokens, and those best scores are added up.</p>`,k:"Compare token by token, then add up the best matches.",f:"Similarities are examples. Storing a vector per token makes the index much bigger; ColBERTv2 compresses it."},
{t:"Compare",tag:"STEP 4",q:"How do the three differ?",h:"Choose by what you need",b:`<p>Dense is small and good at meaning. Sparse is good at exact and related words. Multi-vector is the most precise but needs the most storage.</p><p>They can be combined with hybrid search, covered earlier.</p>`,k:"Meaning, words, or detail: each costs something different."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Do they find our document?",h:"Three ways to find the faucet document",b:`<p>Dense finds it by close meaning. Sparse finds it because faucet and repair were added to the query. Multi-vector finds it because each query token has a good partner.</p><p>Plain keyword counting alone missed it.</p>`,k:"Pick the representation that fits your search."}];
const LEARN=["Why exact words miss meaning","Dense vectors","Sparse vectors and SPLADE","Multi-vector and ColBERT","How the three compare"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["It learns weights and adds related words, so a query can match different wording",1,"Right. It stays word based, so exact terms still count, but it can bridge synonyms."],["It makes the index smaller than dense vectors",0,"No. Size depends on the setup; the gain is word matching with learned expansion."],["It stores one vector per token",0,"No. That describes multi-vector models such as ColBERT."]];

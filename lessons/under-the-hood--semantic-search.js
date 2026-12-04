let ALL=[];const reg=(...e)=>{ALL.push(...e.flat());return e[0]};
const only=(tl,...keep)=>{const k=keep.flat();out(tl,ALL.filter(e=>!k.includes(e)),0,.4)};
const G=()=>reg(mk("g",{},svg));
const P=(t,x,y,o)=>{const g=pill(svg,t,o);S(g,{x,y});g._x=x;g._y=y;return reg(g)};
const T=(x,y,s,o)=>reg(txt(svg,x,y,s,o));
const note=(x,y,s,o)=>T(x,y,s,Object.assign({fs:13,fill:MUTE,a:"middle"},o||{}));
const pin=(tl,g,at)=>inn(tl,g,at,{x:g._x,y0:g._y});
const fade=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
/* Running example: help-desk search. All vectors are made-up 2-number examples. */
const QV=[.8,.2];
const DOC=[["How do I reset my login?","reset login",[.6,.4]],["Change my email address","change email",[.4,.6]],["Update billing details","billing",[.5,.9]],["Download an invoice","invoice",[.2,.8]],["Best pizza near me","pizza",[.05,.95]]];
const cosv=(a,b)=>(a[0]*b[0]+a[1]*b[1])/(Math.hypot(...a)*Math.hypot(...b));
const SC=DOC.map(d=>cosv(QV,d[2]));
const MX=v=>80+360*v,MY=v=>480-360*v;
const DST=i=>Math.hypot(DOC[i][2][0]-QV[0],DOC[i][2][1]-QV[1])*360;
function buildWorld(){resetWorld();ALL=[];
const cp=mk("clipPath",{id:"mapclip"},defs);mk("rect",{x:40,y:110,width:520,height:400,rx:12},cp);
/* 0 problem: keyword search */
W.k0=G();box(W.k0,40,40,520,56,{});
{const ic=iconEl("search",20);ic.setAttribute("x",56);ic.setAttribute("y",58);W.k0.appendChild(ic)}
txt(W.k0,88,75,"I forgot my password",{fs:17,wt:700});
W.k0r=DOC.map((d,i)=>{const g=mk("g",{},W.k0);const y=120+i*52;box(g,40,y,520,42,{flat:1});txt(g,58,y+27,d[0],{fs:15,wt:600});const p=pill(g,"no shared word",{fs:12,fill:"#fde9d6",stroke:BAD,tc:BAD});S(p,{x:482,y:y+21});return g});
W.k0x=P("keyword search finds no good result",300,430,Object.assign({fs:15,icon:"x"},NO));
W.k0n=note(300,478,"Only small words like I and my appear in the articles.");W.k0n2=note(300,500,"The answer talks about reset and login, not forgot and password.");
/* 1 index */
W.i1=G();txt(W.i1,300,60,"done once, ahead of time",{fs:13,fill:MUTE,a:"middle",wt:600});
box(W.i1,40,80,206,270,{});W.i1d=DOC.map((d,i)=>{const g=mk("g",{},W.i1);txt(g,52,126+i*52,d[0],{fs:12.5,wt:600});return g});
txt(W.i1,143,100,"5 articles",{fs:12,fill:MUTE,a:"middle",wt:600});
W.i1a=arrow(W.i1,248,215,284,215);
W.i1m=mk("g",{},W.i1);box(W.i1m,286,160,106,110,{fill:DARK});txt(W.i1m,339,208,"embedding",{fs:14,wt:700,fill:"#fff",a:"middle"});txt(W.i1m,339,228,"model",{fs:14,wt:700,fill:"#fff",a:"middle"});
W.i1b=arrow(W.i1,394,215,430,215);
W.i1s=mk("g",{},W.i1);box(W.i1s,432,80,128,270,{fill:GREENBG});txt(W.i1s,496,100,"vector store",{fs:12,fill:"#2c4a17",a:"middle",wt:700});
W.i1v=DOC.map((d,i)=>{const g=mk("g",{},W.i1s);const p=pill(g,"["+d[2][0].toFixed(2).replace(/0$/,"")+", "+d[2][1].toFixed(2).replace(/0$/,"")+"]",{fs:14});S(p,{x:496,y:122+i*52});return g});
W.i1p=P("one saved vector per article",300,420,Object.assign({fs:15,icon:"database"},OK));
W.i1n=note(300,470,"The vector store is a database that keeps vectors.");W.i1n2=note(300,494,"Example vectors with 2 numbers. Real ones have hundreds.");
/* map */
W.mb=G();box(W.mb,40,110,520,400,{fill:"#fbf6ec"});txt(W.mb,56,498,"map of meaning (2 of the many dimensions)",{fs:12,fill:MUTE,wt:600});
const LAB={0:[70,0],1:[74,0],2:[54,0],3:[54,0],4:[46,0]};
W.md=DOC.map((d,i)=>{const g=G();const x=MX(d[2][0]),y=MY(d[2][1]);const c=dot(g,9,i==4?"#c4a25a":"#4a90c8");S(c,{x,y});const l=pill(g,d[1],{fs:13,fill:i==4?"#f4ecdc":PAPER});S(l,{x:x+LAB[i][0],y:y+LAB[i][1]});return g});
W.mq=G();{const x=MX(QV[0]),y=MY(QV[1]);const c=dot(W.mq,11,"#b45309");S(c,{x,y});const l=pill(W.mq,"question  [0.8, 0.2]",{fs:13,fill:"#fff3d1",stroke:"#e0b052"});S(l,{x:x-10,y:y+32})}
/* 2 query */
W.q2=G();{const p=pill(W.q2,"I forgot my password",{fs:14,fill:"#fff3d1",stroke:"#e0b052"});S(p,{x:130,y:64});arrow(W.q2,232,64,300,64);const m=pill(W.q2,"same embedding model",{fs:13,fill:DARK,tc:"#fff",stroke:EDGE});S(m,{x:420,y:64})}
W.q2n=note(300,540,"The question lands on the same map as the stored articles.");
/* 3 nearest */
W.nr=reg(mk("circle",{cx:MX(QV[0]),cy:MY(QV[1]),r:2,fill:"#b45309","fill-opacity":.08,stroke:"#b45309","stroke-width":2.5,"stroke-dasharray":"7 5","clip-path":"url(#mapclip)"},svg));
W.nh=[0,1,2].map(i=>{const g=G();const x=MX(DOC[i][2][0]),y=MY(DOC[i][2][1]);mk("circle",{cx:x,cy:y,r:17,fill:"none",stroke:GOOD,"stroke-width":3},g);const b=pill(g,String(i+1),{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",w:8});S(b,{x:x-22,y:y-22});return g});
W.nrp=P("nearest neighbours = the closest stored vectors",300,548,Object.assign({fs:14,icon:"check"},OK));
/* 4 top-k */
W.tk=G();panel(W.tk,40,50,520,356,"Ranked by closeness to the question","list-ordered");
W.tkr=DOC.map((d,i)=>{const g=mk("g",{},W.tk);const y=96+i*56+(i>2?24:0),top=i<3;box(g,56,y,488,44,{flat:1,fill:top?"#e6f1dc":"#f3ead9",stroke:top?GOOD:"#b8ad9b"});txt(g,76,y+28,(i+1)+"   "+d[0],{fs:15,wt:700,fill:top?TXT:MUTE});txt(g,520,y+29,SC[i].toFixed(2),{fs:18,wt:700,a:"end",fill:top?GOOD:MUTE});return g});
W.tkl=reg(mk("line",{x1:50,y1:270,x2:550,y2:270,stroke:BAD,"stroke-width":2.5,"stroke-dasharray":"8 6"},svg));
W.tkt=T(540,264,"cut after k = 3",{fs:12.5,fill:BAD,a:"end",wt:700});
W.tkp=P("top-k: keep only the k best matches",300,444,Object.assign({fs:15,icon:"list-ordered"},OK));
W.tkn=note(300,492,"You choose k. The other articles are left out of the results.");
/* 5 fail */
W.fl=G();panel(W.fl,40,50,520,300,"Query: E-4012 (an error code)","triangle-alert",{head:"#fde9d6"});
txt(W.fl,404,106,"meaning",{fs:12,fill:MUTE,a:"middle",wt:600});txt(W.fl,504,106,"exact text",{fs:12,fill:MUTE,a:"middle",wt:600});
W.flr=[["E-4011: card expired",.91,0],["E-4012: card declined",.91,1],["E-4015: bank unreachable",.90,0]].map((r,i)=>{const g=mk("g",{},W.fl);const y=120+i*70;box(g,56,y,488,58,{flat:1,fill:r[2]?"#fff3d1":PAPER,stroke:r[2]?"#e0b052":EDGE});txt(g,72,y+35,r[0],{fs:14,wt:700});txt(g,404,y+37,r[1].toFixed(2),{fs:18,wt:700,a:"middle"});if(r[2]){const p=pill(g,"match",{fs:12,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(p,{x:504,y:y+29})}else txt(g,504,y+36,"no",{fs:14,fill:MUTE,a:"middle",wt:600});return g});
W.flx=P("scores nearly equal: the codes look alike",300,410,Object.assign({fs:15,icon:"x"},NO));
W.fln=note(300,458,"Example scores. The model sees an error code,");W.fln3=note(300,478,"but can barely tell the codes apart.");W.fln2=note(300,508,"Exact matching finds E-4012 at once. Using both is");W.fln4=note(300,528,"covered in Dense, sparse and multi-vector.");
/* 6 solved: pipeline */
W.p6=G();W.p6s=[["search","embed","the query"],["scale","compare to","stored vectors"],["list-ordered","keep the","top 3"],["check","use the","best match"]].map((r,i)=>{const g=mk("g",{},W.p6);const x=40+i*136;box(g,x,60,112,96,{fill:i==2?GREENBG:i==1?BLUE:i==0?"#fff3d1":"#cfe5b4"});const ic=iconEl(r[0],22);ic.setAttribute("x",x+45);ic.setAttribute("y",72);g.appendChild(ic);txt(g,x+56,114,r[1],{fs:12,a:"middle",wt:600});txt(g,x+56,132,r[2],{fs:12,a:"middle",wt:700});if(i<3)arrow(g,x+114,108,x+134,108);return g});
W.p6q=P("I forgot my password",300,200,{fs:14,fill:"#fff3d1",stroke:"#e0b052"});
W.p6c=G();panel(W.p6c,40,240,520,210,"Results (cosine similarity, example vectors)","search");
W.p6r=DOC.slice(0,3).map((d,i)=>{const g=mk("g",{},W.p6c);const y=292+i*50;box(g,56,y,488,40,{flat:1,fill:i?PAPER:"#e6f1dc",stroke:i?EDGE:GOOD});txt(g,72,y+26,(i+1)+"   "+d[0],{fs:15,wt:700});txt(g,526,y+27,SC[i].toFixed(2),{fs:17,wt:700,a:"end",fill:i?TXT:GOOD});return g});
W.p6p=P("the reset article comes first",300,496,Object.assign({fs:15,icon:"check"},OK));
hid(ALL);
}
const STEPS=[
tl=>{only(tl,W.k0,W.k0x,W.k0n,W.k0n2);fade(tl,W.k0,.4);pin(tl,W.k0x,3.2);inn(tl,W.k0n,4.2);inn(tl,W.k0n2,4.8)},
tl=>{only(tl,W.i1,W.i1p,W.i1n,W.i1n2);fade(tl,W.i1,.4);pin(tl,W.i1p,4.4);inn(tl,W.i1n,5.2);inn(tl,W.i1n2,5.8)},
tl=>{only(tl,W.mb,W.md,W.q2,W.mq,W.q2n);fade(tl,W.mb,.5);W.md.forEach((g,i)=>fade(tl,g,.9+i*.3,.4));fade(tl,W.q2,2.8);fade(tl,W.mq,4.6,.5);inn(tl,W.q2n,5.4)},
tl=>{only(tl,W.mb,W.md,W.mq,W.nr,W.nh,W.nrp);tl.to(W.nr,{autoAlpha:1,duration:.3},.6);tl.fromTo(W.nr,{attr:{r:2}},{attr:{r:DST(2)+14},duration:5,ease:"none"},.6);[0,1,2].forEach(i=>fade(tl,W.nh[i],.6+DST(i)/(DST(2)+14)*5-.1,.4));pin(tl,W.nrp,6.4)},
tl=>{only(tl,W.tk,W.tkl,W.tkt,W.tkp,W.tkn);fade(tl,W.tk,.5);W.tkr.forEach((g,i)=>inn(tl,g,.9+i*.5));fade(tl,W.tkl,3.8,.5);fade(tl,W.tkt,4.2,.4);pin(tl,W.tkp,5.0);inn(tl,W.tkn,5.8)},
tl=>{only(tl,W.fl,W.flx,W.fln,W.fln2,W.fln3,W.fln4);fade(tl,W.fl,.5);W.flr.forEach((g,i)=>inn(tl,g,1.0+i*.7));pin(tl,W.flx,3.6);inn(tl,W.fln,4.6);inn(tl,W.fln3,5.0);inn(tl,W.fln2,5.8);inn(tl,W.fln4,6.2)},
tl=>{only(tl,W.p6,W.p6q,W.p6c,W.p6p);fade(tl,W.p6,.4);pin(tl,W.p6q,1.0);fade(tl,W.p6c,1.8);W.p6r.forEach((g,i)=>inn(tl,g,2.3+i*.5));pin(tl,W.p6p,4.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is keyword search not enough?",h:"Keyword search misses the answer",b:`<p>A user types <b>I forgot my password</b>. The help desk has five articles, one titled <b>How do I reset my login?</b>.</p><p>Keyword search looks for the same words. The answer says reset and login, not forgot and password, so nothing useful comes back.</p>`,k:"Matching words misses answers that use different words."},
{t:"Index",tag:"STEP 1",q:"How can search use meaning instead of words?",h:"Embed every article ahead of time",b:`<p><b>Semantic search</b> means searching by meaning. First, an embedding model turns each article into a vector (see Embedding).</p><p>This happens once, before anyone searches. The vectors are saved in a <b>vector store</b>, a database that keeps vectors.</p>`,k:"Embed once: one saved vector per article.",f:"Example vectors with 2 numbers; real ones have hundreds. Long articles are usually split into smaller pieces first (covered in Chunking strategies)."},
{t:"Embed query",tag:"STEP 2",q:"What happens when the user searches?",h:"Embed the question with the same model",b:`<p>The question goes through the same embedding model that embedded the articles.</p><p>Its vector lands on the same map as the stored articles. A different model would give a vector that cannot be compared.</p>`,k:"Embed the query with the same model as the documents.",f:"A flat map of 2 example numbers. The positions are made up."},
{t:"Neighbours",tag:"STEP 3",q:"Which articles are closest to the question?",h:"Find the nearest neighbours",b:`<p>The <b>nearest neighbours</b> are the stored vectors closest to the query vector. Picture a circle growing around the question.</p><p>It reaches the reset article first, then the email article, then billing. Closeness is measured as in Similarity and distance.</p>`,k:"Nearest neighbours: the stored vectors closest to the query.",f:"With millions of vectors, checking every one is slow, so real systems use indexes that find close vectors fast (covered in What a vector database is)."},
{t:"Top-k",tag:"STEP 4",q:"How many results do we return?",h:"Top-k: keep the best few",b:`<p>Rank the articles by score and keep only the first <b>k</b>. Here k is 3.</p><p>The reset article scores 0.94, the email article 0.74 and billing 0.68. Invoice and pizza are left out.</p>`,k:"k is how many best matches you keep.",f:"Scores are cosine similarity of the example vectors. You choose k; small values like 3 to 10 are common."},
{t:"Where it fails",tag:"STEP 5",q:"Does meaning always beat exact words?",h:"Where it fails: exact codes and names",b:`<p>Take the query <b>E-4012</b>, an error code. To an embedding model, E-4011, E-4012 and E-4015 can all look like the same kind of thing.</p><p>Their scores can be nearly equal, so the right article may not come first. Plain text matching finds the exact code at once.</p>`,k:"Semantic search finds meaning. Exact codes and names need exact matching.",f:"The scores are made-up examples of the effect, not output of a real model."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So does the user now find the answer?",h:"The question finds the right article",b:`<p>The question is embedded, compared with the stored vectors, and the top 3 are kept.</p><p>The reset article comes first, even though it shares almost no words with the question.</p>`,k:"Embed, compare, keep the top k.",f:"Scores come from the example vectors."}];
const LEARN=["Why keyword search misses","How articles are embedded ahead of time","How the query is embedded","What nearest neighbours are","What top-k means","Where semantic search fails","How the whole search works"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["Embed the query, then return the stored items with the nearest embeddings",1,"Right. The query and the items are compared by meaning, not by words."],["Return the items that contain the same words as the query",0,"No. That is keyword search, which misses answers that use different words."],["Ask the model to write the answer from memory",0,"No. Search finds stored items; it does not generate an answer."]];

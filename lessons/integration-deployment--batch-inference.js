/* helpers (local to this lesson) */
const reg=e=>{(W.all=W.all||[]).push(e);return e};
const G=()=>reg(mk("g",{},svg));
const PL=(x,y,t,o)=>{const g=reg(pill(svg,t,o));S(g,{x,y});return g};
const TX=(x,y,s,o={})=>reg(txt(svg,x,y,s,{a:"middle",fs:13.5,fill:MUTE,...o}));
const PN=(x,y,w,h,t,i,o)=>reg(panel(svg,x,y,w,h,t,i,o));
const show=(tl,g,at,o={})=>inn(tl,g,at,{x:gsap.getProperty(g,"x"),y0:gsap.getProperty(g,"y"),...o});
const clear=(tl,keep=[])=>out(tl,W.all.filter(e=>!keep.flat().includes(e)),0);
const fin=()=>hid(W.all);
const RC=(p,x,y,w,h,fill,o={})=>mk("rect",{x,y,width:w,height:h,rx:o.rx??5,fill,stroke:o.stroke||"none","stroke-width":o.sw||1.8,...(o.a?{"fill-opacity":o.a}:{})},p);
const LN=(p,x1,y1,x2,y2,c="#5c5248",o={})=>mk("line",{x1,y1,x2,y2,stroke:c,"stroke-width":o.sw||2,...(o.dash?{"stroke-dasharray":"5 4"}:{}),...(o.arrow?{"marker-end":"url(#ar)"}:{})},p);
const OKP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},BADP={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD},MDL={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},INP={fill:"#fde68a",stroke:"#b4561c"};
/* Running example: summarise 100,000 product reviews overnight. 300 tokens each. Prices are examples. */
const NR=100000,TOK=300,TOTM=NR*TOK/1e6,PRICE=1,fmt=v=>Math.round(v).toLocaleString("en-US"),rt=TOTM*PRICE,bt=rt/2;
function buildWorld(){resetWorld();
/* 0 problem */
W.pl=PL(300,70,"100,000 product reviews to summarise",{fs:15,icon:"files",...INP});
W.rows=G();for(let r=0;r<5;r++)for(let c=0;c<20;c++)RC(W.rows,100+c*20,130+r*14,16,10,"#fde68a",{stroke:EDGE,sw:1,rx:2});
W.pa=G();LN(W.pa,300,230,300,280,"#5c5248",{arrow:1});W.pm=PL(300,310,"real-time API, one call each",{fs:14,icon:"brain",...MDL});
W.px=[PL(150,390,"hits the quota",{fs:13.5,icon:"x",...BADP}),PL(300,390,"full price",{fs:13.5,icon:"coins",fill:"#fde68a",stroke:"#b4561c"}),PL(450,390,"ties up capacity",{fs:13.5,icon:"clock",fill:"#fde68a",stroke:"#b4561c"})];
W.p0=TX(300,450,"Nobody is waiting for these summaries. Do they need an instant answer?",{fs:13.5});
/* 1 wait or not */
W.w1=PN(30,60,255,330,"Someone is waiting","user");W.w2=PN(315,60,255,330,"Nobody is waiting","moon");
W.w1t=G();["chat answer","autocomplete","voice assistant"].forEach((t,i)=>{const p=pill(W.w1t,t,{fs:13.5,fill:PAPER,stroke:EDGE});S(p,{x:157,y:170+i*60})});
W.w2t=G();["summarise reviews","tag a document archive","build embeddings","run an evaluation set"].forEach((t,i)=>{const p=pill(W.w2t,t,{fs:13.5,fill:GREENBG,stroke:GOOD});S(p,{x:442,y:160+i*52})});
W.w3=TX(300,440,"Real-time calls for the first group. Batch for the second.",{fs:14,fill:TXT,wt:600});W.w4=TX(300,464,"Batch inference means sending many requests together to run later.",{fs:13});
/* 2 flow */
W.f=[["1 upload a file","one request per line","upload",INP,300,70],["2 provider queues the job","runs it when capacity is free","clock",{fill:"#dbe7ff",stroke:EDGE},300,170],["3 job finishes","within the promised window","hourglass",{fill:"#dbe7ff",stroke:EDGE},300,270],["4 download results file","one answer per request","download",OKP,300,370]].map(r=>{const g=G();const p=pill(g,r[0],{fs:15,icon:r[2],...r[3]});S(p,{x:r[4],y:r[5]});txt(g,r[4],r[5]+32,r[1],{fs:12.5,fill:MUTE,a:"middle"});return g});
W.fa=[0,1,2].map(i=>{const g=G();LN(g,300,114+i*100,300,146+i*100,"#5c5248",{arrow:1});return g});
W.f1=TX(300,440,"No one holds a connection open. You submit, go away, come back.",{fs:13.5,fill:TXT,wt:600});W.f2=TX(300,464,"Typical promise: done within 24 hours, often sooner.",{fs:13});
/* 3 cost */
W.k=PN(30,50,540,320,"Cost of "+fmt(NR)+" reviews (example prices)","coins");
txt(W.k,50,120,fmt(NR)+" × "+TOK+" tokens = "+TOTM+" million tokens",{fs:14,wt:600});
txt(W.k,50,170,"Real-time",{fs:14,wt:700});RC(W.k,50,182,460,26,"#e8dfd2",{rx:5});W.kr=RC(W.k,50,182,0,26,"#c2410c",{rx:5});W.krt=txt(W.k,510,230,"$0",{fs:15,wt:700,a:"end"});
txt(W.k,50,270,"Batch",{fs:14,wt:700});RC(W.k,50,282,460,26,"#e8dfd2",{rx:5});W.kb=RC(W.k,50,282,0,26,"#3f7a22",{rx:5});W.kbt=txt(W.k,510,330,"$0",{fs:15,wt:700,a:"end"});
W.k1=TX(300,410,"Providers often give a large discount for batch, because they run it",{fs:13.5});W.k1b=TX(300,432,"in spare capacity. Example here: half price.",{fs:13.5});W.k2=TX(300,464,"Batch jobs usually have their own limits too.",{fs:13.5,fill:TXT,wt:600});
/* 4 results */
W.t=PN(30,50,540,310,"Results come back unordered","table-2");
txt(W.t,50,118,"Request ID",{fs:12.5,fill:MUTE,wt:600});txt(W.t,230,118,"Status",{fs:12.5,fill:MUTE,wt:600});txt(W.t,390,118,"What to do",{fs:12.5,fill:MUTE,wt:600});
const RS=[["review-0003","ok","store the summary"],["review-0001","ok","store the summary"],["review-0004","error","retry in a new batch"],["review-0002","ok","store the summary"]];
W.tr=RS.map((r,i)=>{const g=G();const y=150+i*46;RC(g,46,y-18,508,36,r[1]=="ok"?"#e6f1dc":"#fde9d6",{rx:6});txt(g,60,y+5,r[0],{fs:14,wt:700});txt(g,230,y+5,r[1],{fs:14,wt:700,fill:r[1]=="ok"?GOOD:BAD});txt(g,390,y+5,r[2],{fs:13});return g});
W.t1=TX(300,410,"Each request carries your own ID. Match results by ID, not by order.",{fs:13.5,fill:TXT,wt:600});W.t2=TX(300,434,"A few requests fail. Collect them and run them again.",{fs:13.5});
/* 5 recap */
W.s=[[fmt(NR)+" reviews, nobody waiting","files",INP],["write one request per line, with an ID","file-text",{fill:"#dbe7ff",stroke:EDGE}],["submit the batch, come back later","clock",{fill:"#dbe7ff",stroke:EDGE}],["match results by ID, retry the failures","refresh-cw",{fill:"#dbe7ff",stroke:EDGE}],["summaries done at about half the price","check",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:14,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.pl,.3);tl.to(W.rows,{autoAlpha:1,duration:.5},.8);tl.to(W.pa,{autoAlpha:1,duration:.4},1.6);show(tl,W.pm,2);W.px.forEach((e,i)=>show(tl,e,3+i*.5));show(tl,W.p0,4.8)},
tl=>{clear(tl,[W.w1,W.w2,W.w1t,W.w2t,W.w3,W.w4]);tl.to([W.w1,W.w2],{autoAlpha:1,duration:.5},.3);tl.to(W.w1t,{autoAlpha:1,duration:.5},1);tl.to(W.w2t,{autoAlpha:1,duration:.5},2.4);show(tl,W.w3,4);show(tl,W.w4,4.8)},
tl=>{clear(tl,[W.f,W.fa,W.f1,W.f2]);W.f.forEach((g,i)=>{tl.to(g,{autoAlpha:1,duration:.4},.4+i*1.2);if(i<3)tl.to(W.fa[i],{autoAlpha:1,duration:.4},1+i*1.2)});show(tl,W.f1,5.2);show(tl,W.f2,6)},
tl=>{clear(tl,[W.k,W.k1,W.k1b,W.k2]);tl.to(W.k,{autoAlpha:1,duration:.5},.3);tl.to(W.kr,{attr:{width:460},duration:.8},1.2);count(tl,W.krt,0,rt,1.2,.8,v=>"$"+fmt(v));tl.to(W.kb,{attr:{width:230},duration:.8},2.4);count(tl,W.kbt,0,bt,2.4,.8,v=>"$"+fmt(v));[W.k1,W.k1b,W.k2].forEach((e,i)=>show(tl,e,3.6+i*.8))},
tl=>{clear(tl,[W.t,W.tr,W.t1,W.t2]);tl.to(W.t,{autoAlpha:1,duration:.5},.3);W.tr.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.9+i*.6));show(tl,W.t1,3.6);show(tl,W.t2,4.4)},
tl=>{clear(tl);W.s.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we summarise 100,000 reviews?",h:"A big job with nobody waiting",b:`<p>We must summarise 100,000 product reviews. Sending them one by one to a real-time API hits the quota, costs full price and ties up capacity our live features need.</p><p>But nobody is waiting for these summaries.</p>`,k:"If nobody waits, you should not pay for instant answers.",f:"Review count, token size and prices are examples."},
{t:"Latency",tag:"STEP 1",q:"Which jobs can wait?",h:"Split jobs by who is waiting",b:`<p><b>Latency</b> is how long you wait for an answer. A chat user needs it in seconds.</p><p>Summaries, tagging an archive, building embeddings and running tests can wait hours. That is the case for <b>batch inference</b>, sending many requests together to run later.</p>`,k:"Batch whatever has no human waiting."},
{t:"Batch API",tag:"STEP 2",q:"How does a batch run?",h:"Upload, wait, download",b:`<p>You upload a file with one request per line. The provider queues it and runs it when it has spare capacity.</p><p>Later you download a results file. No connection stays open.</p>`,k:"Submit, leave, collect.",f:"The window is set by each provider; 24 hours is a common one. Check yours."},
{t:"Savings",tag:"STEP 3",q:"What do we gain for waiting?",h:"A big discount",b:`<p>100,000 reviews at 300 tokens each is 30 million tokens, so $30 in real time at our example price of $1 per million.</p><p>Providers often discount batch work, around half in the cases we know of. Here that is $15.</p>`,k:"Waiting is what you pay with; the discount is what you get.",f:"Prices are examples, and discounts change. Check each provider's current batch pricing."},
{t:"Results",tag:"STEP 4",q:"How do we put the answers back together?",h:"Match by ID and retry failures",b:`<p>Results can come back in any order, so every request carries your own <b>ID</b>. Use it to store each summary with the right review.</p><p>A few requests may fail. Collect them and send them in a new batch.</p>`,k:"IDs make a batch safe; a retry batch finishes it."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how were the 100,000 reviews done?",h:"One overnight batch",b:`<p>We wrote the requests to a file with IDs, submitted it and went home. In the morning the results file was ready.</p><p>We matched the answers by ID and re-ran the few failures, at about half the price.</p>`,k:"Batch inference: cheaper, calmer and good enough when no one waits."}];
const LEARN=["Why not use real-time for everything","Which jobs suit batch","How a batch API works","What batch saves","How to handle results"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["The work has no one waiting, so slower, cheaper batch fits",1,"Right. Trade speed you do not need for savings."],["Batch gives faster answers than real-time",0,"No. Batch is slower in exchange for lower cost."],["Batch results arrive in the same order as the requests",0,"No. Match results to requests by ID."]];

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
/* Running example: a 70-billion-parameter model at 16-bit (2 bytes each) = 140 GB of weights, on GPUs with 80 GB each. GPU size is an example; memory counts weights only. */
const GPU=(g,x,y,w,h,label)=>{RC(g,x,y,w,h,"#fffaf3",{stroke:EDGE,sw:2.2,rx:10});txt(g,x+10,y+20,label,{fs:12.5,wt:700,fill:MUTE})};
function buildWorld(){resetWorld();
/* 0 problem */
W.gp=G();GPU(W.gp,60,90,230,150,"one GPU: 80 GB (example)");RC(W.gp,70,140,210,60,"#bcd4f7",{stroke:EDGE,sw:1.8,rx:6});txt(W.gp,175,176,"model part that fits",{fs:12.5,wt:700,a:"middle"});
W.ov=G();RC(W.ov,292,140,166,60,"#f6b9a0",{stroke:BAD,sw:2,rx:6});txt(W.ov,375,176,"does not fit",{fs:12.5,wt:700,a:"middle",fill:BAD});
W.ml=PL(300,290,"model weights: 70 billion × 2 bytes = 140 GB",{fs:14,icon:"database",...MDL});
W.x=PL(300,345,"too big for one 80 GB GPU",{fs:14,icon:"x",...BADP});
W.p0=TX(300,410,"Even if it fit, one GPU may be too slow for all the traffic.",{fs:13.5,fill:TXT,wt:600});W.p1=TX(300,434,"Parallelism spreads the work over GPUs, in four ways.",{fs:13.5});
/* 1 data */
W.d1=G();GPU(W.d1,50,110,240,120,"GPU 1");GPU(W.d1,310,110,240,120,"GPU 2");[0,1].forEach(i=>{RC(W.d1,60+i*260,150,220,60,"#f6b9a0",{stroke:BAD,sw:2,rx:6});txt(W.d1,170+i*260,176,"full copy: 140 GB",{fs:13,wt:700,a:"middle",fill:BAD});txt(W.d1,170+i*260,196,"does not fit in 80 GB",{fs:12,a:"middle",fill:BAD})});
W.dq=PL(300,60,"requests, split between copies",{fs:13.5,icon:"split",...INP});
W.dn=PL(300,290,"data parallel: raises traffic capacity",{fs:14,icon:"copy",fill:"#dbe7ff",stroke:EDGE});
W.d2=TX(300,355,"Each GPU holds a full copy and serves different requests.",{fs:13.5,fill:TXT,wt:600});W.d3=TX(300,379,"It adds capacity, but only once one copy fits on its GPU.",{fs:13.5});W.d4=TX(300,403,"Our 140 GB copy does not. We must split the model itself.",{fs:13.5,fill:BAD,wt:600});
/* 2 tensor */
W.tm=G();txt(W.tm,300,60,"one layer's weight table, cut in two",{fs:13,a:"middle",wt:600,fill:MUTE});RC(W.tm,150,75,150,100,"#bcd4f7",{stroke:EDGE,sw:2,rx:6});RC(W.tm,300,75,150,100,"#d7c3f0",{stroke:EDGE,sw:2,rx:6});txt(W.tm,225,130,"left half",{fs:14,wt:700,a:"middle"});txt(W.tm,375,130,"right half",{fs:14,wt:700,a:"middle"});
W.tg=G();GPU(W.tg,60,230,230,90,"GPU 1: 70 GB");GPU(W.tg,310,230,230,90,"GPU 2: 70 GB");RC(W.tg,72,258,206,48,"#bcd4f7",{stroke:EDGE,sw:1.5,rx:6});RC(W.tg,322,258,206,48,"#d7c3f0",{stroke:EDGE,sw:1.5,rx:6});txt(W.tg,175,288,"left half, all layers",{fs:12.5,wt:700,a:"middle"});txt(W.tg,425,288,"right half, all layers",{fs:12.5,wt:700,a:"middle"});LN(W.tg,225,177,175,228,"#5c5248",{arrow:1});LN(W.tg,375,177,425,228,"#5c5248",{arrow:1});
W.te=G();LN(W.te,295,275,305,275,"#5c5248",{sw:3});W.tp=PL(300,350,"swap partial results every layer",{fs:13.5,icon:"arrow-left-right",fill:"#fde68a",stroke:"#b4561c"});
W.t1=TX(300,405,"Tensor parallel: each GPU does part of every layer's maths.",{fs:13.5,fill:TXT,wt:600});W.t2=TX(300,429,"Both finish the layer, combine, then go on. Needs very fast links.",{fs:13.5});
/* 3 pipeline */
W.pg=G();GPU(W.pg,60,90,230,100,"GPU 1: layers 1 to 40");GPU(W.pg,310,90,230,100,"GPU 2: layers 41 to 80");RC(W.pg,72,120,206,60,"#e8dfd2",{rx:6,a:.6});RC(W.pg,322,120,206,60,"#e8dfd2",{rx:6,a:.6});LN(W.pg,292,140,308,140,"#5c5248",{arrow:1,sw:2.4});
W.pk=["1","2"].map((t,i)=>{const p=pill(svg,"batch "+t,{fs:12.5,fill:COLS(i),stroke:EDGE});S(p,{x:175,y:150});return reg(p)});
function COLS(i){return["#fde68a","#bcd4f7","#d7c3f0"][i]}
W.pq=TX(300,225,"batch = a few requests handled together",{fs:12.5});
W.p3=PL(300,285,"split by layers: GPU 1 then GPU 2",{fs:14,icon:"layers",fill:"#dbe7ff",stroke:EDGE});
W.pt1=TX(300,345,"Pipeline parallel: each GPU holds a block of layers.",{fs:13.5,fill:TXT,wt:600});W.pt2=TX(300,369,"Batch 1 moves on to GPU 2 while GPU 1 starts batch 2, so neither waits.",{fs:13});W.pt3=TX(300,393,"Needs less chatter between GPUs than tensor parallel.",{fs:13.5});
/* 4 expert */
W.mt=PL(300,60,"token",{fs:14,icon:"message-square",...INP});W.mr=PL(300,130,"router: pick 2 of 8 experts",{fs:14,icon:"split",fill:"#dbe7ff",stroke:EDGE});
W.ex=[0,1,2,3,4,5,6,7].map(i=>{const g=G();const x=45+i*65;const gx=Math.floor(i/2);RC(g,x,205,58,50,(i==1||i==6)?"#cfe5b4":"#fffaf3",{stroke:(i==1||i==6)?GOOD:EDGE,sw:(i==1||i==6)?2.6:1.6,rx:6});txt(g,x+29,236,"E"+(i+1),{fs:14,wt:700,a:"middle"});return g});
W.eg=G();[0,1,2,3].forEach(i=>{const x=45+i*130;RC(W.eg,x-2,265,126,26,"none",{stroke:"#b9ad9b",sw:1.5,rx:6});txt(W.eg,x+61,283,"GPU "+(i+1),{fs:12.5,a:"middle",wt:700,fill:MUTE})});
W.ea=G();LN(W.ea,300,90,300,105,"#5c5248",{arrow:1,sw:1.6});LN(W.ea,270,152,112,203,GOOD,{arrow:1,sw:2});LN(W.ea,330,152,468,203,GOOD,{arrow:1,sw:2});
W.e1=TX(300,335,"Expert parallel: spread the experts of a mixture-of-experts model over GPUs.",{fs:13,fill:TXT,wt:600});W.e2=TX(300,359,"Each token goes only to the GPUs holding its chosen experts.",{fs:13.5});W.e3=TX(300,383,"Fits models whose experts do not all fit on one GPU.",{fs:13.5});
/* 5 recap */
W.rc=PN(30,50,540,280,"Our 140 GB model on 4 GPUs (one mix)","server");
W.rr=[["Tensor parallel × 2","each copy split over 2 GPUs: 70 GB each, fits",50],["Data parallel × 2","two such copies, each serving half the requests",50]].forEach((r,i)=>{txt(W.rc,50,125+i*60,r[0],{fs:14,wt:700});txt(W.rc,50,148+i*60,r[1],{fs:12.5,fill:MUTE})});
[0,1].forEach(c=>[0,1].forEach(g=>{RC(W.rc,60+c*270+g*125,250,110,50,c?"#d7c3f0":"#bcd4f7",{stroke:EDGE,sw:1.8,rx:8});txt(W.rc,115+c*270+g*125,280,"GPU "+(c*2+g+1),{fs:13,wt:700,a:"middle"})}));
txt(W.rc,170,325,"copy 1",{fs:12.5,a:"middle",fill:MUTE,wt:700});txt(W.rc,440,325,"copy 2",{fs:12.5,a:"middle",fill:MUTE,wt:700});
W.rq=TX(300,385,"Large pipelines span several machines; experts suit mixture models.",{fs:13.5,fill:TXT,wt:600});W.rq2=TX(300,409,"Real systems mix all four to fit the model and meet the traffic.",{fs:13.5});W.rq3=TX(300,433,"Splitting across GPUs costs communication time, so use as few as fit.",{fs:13});
fin()}
const STEPS=[
tl=>{tl.to(W.gp,{autoAlpha:1,duration:.5},.3);tl.to(W.ov,{autoAlpha:1,duration:.5},1.4);show(tl,W.ml,2.2);show(tl,W.x,3.2);show(tl,W.p0,4);show(tl,W.p1,4.7)},
tl=>{clear(tl,[W.d1,W.dq,W.dn,W.d2,W.d3,W.d4]);show(tl,W.dq,.3);tl.to(W.d1,{autoAlpha:1,duration:.5},.8);show(tl,W.dn,1.8);[W.d2,W.d3,W.d4].forEach((e,i)=>show(tl,e,2.6+i*.8))},
tl=>{clear(tl,[W.tm,W.tg,W.te,W.tp,W.t1,W.t2]);tl.to(W.tm,{autoAlpha:1,duration:.5},.3);tl.to(W.tg,{autoAlpha:1,duration:.5},1.2);show(tl,W.tp,2.2);[W.t1,W.t2].forEach((e,i)=>show(tl,e,3+i*.7))},
tl=>{clear(tl,[W.pg,W.pk,W.pq,W.p3,W.pt1,W.pt2,W.pt3]);tl.to(W.pg,{autoAlpha:1,duration:.5},.3);tl.set(W.pk,{x:175},0);W.pk.forEach((p,i)=>{tl.fromTo(p,{autoAlpha:0},{autoAlpha:1,duration:.3},.8+i*1.4)});tl.to(W.pk[0],{x:425,duration:.9,ease:"power2.inOut"},1.6);show(tl,W.pq,.9);show(tl,W.p3,3.4);[W.pt1,W.pt2,W.pt3].forEach((e,i)=>show(tl,e,3.8+i*.7))},
tl=>{clear(tl,[W.mt,W.mr,W.ex,W.eg,W.ea,W.e1,W.e2,W.e3]);show(tl,W.mt,.3);show(tl,W.mr,.8);W.ex.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.25},1.2+i*.08));tl.to(W.eg,{autoAlpha:1,duration:.4},1.9);tl.to(W.ea,{autoAlpha:1,duration:.5},2.4);[W.e1,W.e2,W.e3].forEach((e,i)=>show(tl,e,3+i*.7))},
tl=>{clear(tl,[W.rc,W.rq,W.rq2,W.rq3]);tl.to(W.rc,{autoAlpha:1,duration:.5},.3);[W.rq,W.rq2,W.rq3].forEach((e,i)=>show(tl,e,1.4+i*.7))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if the model does not fit on one GPU?",h:"140 GB of weights, 80 GB of GPU",b:`<p>Our model has 70 billion parameters at 2 bytes each, which is 140 GB of weights. A GPU with 80 GB (an example size) cannot hold it.</p><p>Even if it fit, one GPU might be too slow for all the traffic. <b>Parallelism</b> spreads the work over several GPUs.</p>`,k:"A big model needs more than one GPU.",f:"Sizes count weights only; real serving also needs memory for the KV cache."},
{t:"Data",tag:"STEP 1",q:"Can we just add GPUs with a copy each?",h:"Data parallel: more copies",b:`<p>With <b>data parallelism</b> every GPU holds a full copy of the model and serves different requests.</p><p>It raises traffic capacity, but only once one copy fits on one GPU. Ours, at 140 GB, does not.</p>`,k:"Data parallel adds capacity, not room."},
{t:"Tensor",tag:"STEP 2",q:"How do we split the model itself?",h:"Tensor parallel: split each layer",b:`<p>With <b>tensor parallelism</b> each layer's weight table is cut in two. Each GPU holds half, 70 GB, does half the maths, then they swap partial results.</p><p>This happens in every layer, so it needs very fast links between the GPUs.</p>`,k:"Each GPU computes a slice of every layer.",f:"The two-way split is an example; real systems use 2, 4, 8 or more."},
{t:"Pipeline",tag:"STEP 3",q:"Is there a way that talks less?",h:"Pipeline parallel: split by layers",b:`<p>With <b>pipeline parallelism</b> GPU 1 holds layers 1 to 40 and GPU 2 holds layers 41 to 80. A batch, a few requests handled together, goes through GPU 1 then GPU 2.</p><p>While GPU 2 works on batch 1, GPU 1 starts batch 2, so neither waits long.</p>`,k:"Each GPU owns a block of layers.",f:"Some idle time at the start and end of a run is unavoidable."},
{t:"Experts",tag:"STEP 4",q:"What about mixture-of-experts models?",h:"Expert parallel: spread the experts",b:`<p>A mixture-of-experts model (covered in Mixture of experts) has many expert sub-networks, and each token uses only a few.</p><p>With <b>expert parallelism</b> the experts live on different GPUs, and each token is sent to the GPUs holding its chosen experts.</p>`,k:"Put different experts on different GPUs.",f:"The 8 experts and 2 chosen are an example."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do we serve our 140 GB model?",h:"Combine the methods",b:`<p>Split each copy over 2 GPUs with tensor parallelism, so each holds 70 GB. Then run two such copies with data parallelism to double the traffic: 4 GPUs in all.</p><p>Real systems mix all four ways, and use as few GPUs as will fit, because splitting costs communication time.</p>`,k:"Tensor or pipeline to fit, data to scale, expert for mixture models.",f:"Which mix is best depends on the model, the hardware links and the traffic."}];
const LEARN=["Why one GPU is not enough","Data parallel","Tensor parallel","Pipeline parallel","Expert parallel"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Split the model with tensor or pipeline parallelism, then add data parallel copies for traffic",1,"Right. Fit first, then scale."],["Data parallelism alone, with one full copy per GPU",0,"No. Each copy still has to fit on its GPU."],["Use as many GPUs as possible",0,"No. Splitting costs communication time."]];

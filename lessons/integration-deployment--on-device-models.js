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
/* Running example: a notes app that summarises your notes on the phone. Memory sizes are computed: parameters x bytes per parameter (weights only). */
const GB=(p,bits)=>p*bits/8/1e9;
function buildWorld(){resetWorld();
/* 0 problem */
W.ph=PL(110,110,"notes app",{fs:14,icon:"smartphone",...INP});W.cd=PL(480,110,"cloud model",{fs:14,icon:"cloud",...MDL});
W.pa=G();LN(W.pa,185,110,410,110,"#5c5248",{arrow:1});txt(W.pa,300,98,"private notes, sent out",{fs:13,wt:600,a:"middle"});
W.pr=[PL(150,230,"needs a connection",{fs:13.5,icon:"wifi-off",...BADP}),PL(450,230,"notes leave the phone",{fs:13.5,icon:"lock-open",...BADP}),PL(300,300,"every call costs money",{fs:13.5,icon:"coins",fill:"#fde68a",stroke:"#b4561c"})];
W.p0=TX(300,390,"On a plane, or with private notes, sending text to the cloud is a problem.",{fs:13.5,fill:TXT,wt:600});W.p1=TX(300,414,"Could the model run on the phone itself?",{fs:13.5});
/* 1 small models */
W.m=PN(30,50,540,330,"Memory for the weights alone (16-bit)","memory-stick");
const MR=[["70 billion parameters",70e9,"#c2410c"],["7 billion parameters",7e9,"#b45309"],["3 billion parameters",3e9,"#3f7a22"]];
const SC=380/150;
W.mb=MR.map((r,i)=>{const y=130+i*72;txt(W.m,100,y,r[0],{fs:14,wt:700});const b=RC(W.m,50,y+12,0,24,r[2],{rx:5});const t=txt(W.m,540,y+30,"0 GB",{fs:15,wt:700,a:"end"});return{b,t,w:Math.max(5,GB(r[1],16)*SC),v:GB(r[1],16),x:Math.max(5,GB(r[1],16)*SC)}});
W.lm=G();LN(W.lm,50+8*SC,100,50+8*SC,360,BAD,{dash:1,sw:2.2});txt(W.lm,50+8*SC+6,352,"phone: 8 GB total",{fs:12.5,wt:700,fill:BAD});
W.m1=TX(300,420,"Each parameter takes 2 bytes at 16-bit, so 70 billion needs 140 GB.",{fs:13.5,fill:TXT,wt:600});W.m2=TX(300,444,"A phone has about 8 GB (example), shared with everything else.",{fs:13});W.m3=TX(300,468,"So on-device models are small ones: about 1 to 4 billion parameters.",{fs:13});
/* 2 quantized */
W.q=PN(30,50,540,300,"A 3-billion-parameter model","scale");
const QR=[["16-bit",16,"#c2410c"],["8-bit",8,"#b45309"],["4-bit",4,"#3f7a22"]];
const QS=400/8;
W.qb=QR.map((r,i)=>{const y=125+i*68;txt(W.q,50,y,r[0],{fs:14,wt:700});const b=RC(W.q,50,y+12,0,24,r[2],{rx:5});const t=txt(W.q,540,y+30,"0 GB",{fs:15,wt:700,a:"end"});return{b,t,w:GB(3e9,r[1])*QS,v:GB(3e9,r[1])}});
W.ql=G();LN(W.ql,50+8*QS,100,50+8*QS,330,BAD,{dash:1,sw:2});
W.q1=TX(300,400,"Quantization stores each number with fewer bits (covered in Quantization).",{fs:13.5,fill:TXT,wt:600});W.q2=TX(300,424,"4-bit shrinks 6 GB to about 1.5 GB, at some cost in quality.",{fs:13.5});W.q3=TX(300,448,"Phone-ready model files come in formats such as GGUF.",{fs:13});W.q4=TX(300,472,"The dashed line is the phone's full 8 GB.",{fs:12.5});
/* 3 privacy and offline */
W.d=PN(40,60,520,200,"Inside the phone","smartphone");
W.dn=PL(130,170,"notes",{fs:14,icon:"file-text",...INP});W.dm=PL(300,170,"small model",{fs:14,icon:"brain",...MDL});W.ds=PL(470,170,"summary",{fs:14,icon:"check",...OKP});
W.da=G();LN(W.da,175,170,245,170,"#5c5248",{arrow:1});LN(W.da,365,170,425,170,"#5c5248",{arrow:1});
W.cl=PL(300,330,"cloud: no call made",{fs:14,icon:"cloud-off",fill:"#ece4d6",stroke:"#b9ad9b",tc:MUTE,ic:MUTE});W.ap=PL(300,390,"works in airplane mode",{fs:14,icon:"plane",...OKP});
W.d1=TX(300,445,"The notes never leave the device, and there is no per-call fee.",{fs:13.5,fill:TXT,wt:600});W.d2=TX(300,469,"No network is needed once the model file is on the phone.",{fs:13});
/* 4 trade-offs */
W.t=PN(30,50,540,330,"On-device versus cloud","scale");
const TR=[["","on-device","cloud"],["privacy","stays on phone","leaves phone"],["offline","works","needs network"],["cost per call","none","per token"],["answer quality","smaller model","largest models"],["battery and heat","used by the model","not on the phone"]];
W.tr=TR.map((r,i)=>{const g=G();const y=120+i*44;if(i>0)RC(g,44,y-18,512,38,i%2?"#f3ebdd":"#fffaf3",{rx:6});txt(g,60,y+5,r[0],{fs:13,wt:700,fill:i?TXT:MUTE});txt(g,230,y+5,r[1],{fs:i?13:12.5,wt:i?600:700,fill:i?GOOD:MUTE});txt(g,400,y+5,r[2],{fs:i?13:12.5,wt:i?600:700,fill:i?(i==1||i==3||i==5?BAD:TXT):MUTE});return g});
W.t1=TX(300,420,"Many apps combine them: the phone for easy, private tasks,",{fs:13.5,fill:TXT,wt:600});W.t1b=TX(300,442,"the cloud for hard ones (routing is covered earlier).",{fs:13.5,fill:TXT,wt:600});
/* 5 recap */
W.r=[["notes app on the phone","smartphone",INP],["pick a model of 1 to 4 billion parameters","brain",{fill:"#dbe7ff",stroke:EDGE}],["shrink it to 4-bit, about 1.5 GB","scale",{fill:"#dbe7ff",stroke:EDGE}],["summarise on the device, offline","plane",OKP],["notes stay private, no per-call cost","shield-check",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:14,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{show(tl,W.ph,.3);show(tl,W.cd,.3);tl.to(W.pa,{autoAlpha:1,duration:.5},.9);W.pr.forEach((e,i)=>show(tl,e,1.8+i*.6));[W.p0,W.p1].forEach((e,i)=>show(tl,e,4+i*.8))},
tl=>{clear(tl,[W.m,W.mb.map(b=>b.b),W.lm,W.m1,W.m2,W.m3]);tl.to(W.m,{autoAlpha:1,duration:.5},.3);W.mb.forEach((r,i)=>{tl.to(r.b,{attr:{width:r.w},duration:.9},.9+i*.7);count(tl,r.t,0,r.v,.9+i*.7,.9,v=>(v<10?v.toFixed(1):Math.round(v))+" GB")});tl.to(W.lm,{autoAlpha:1,duration:.4},3.2);[W.m1,W.m2,W.m3].forEach((e,i)=>show(tl,e,3.6+i*.8))},
tl=>{clear(tl,[W.q,W.qb.map(b=>b.b),W.ql,W.q1,W.q2,W.q3,W.q4]);tl.to(W.q,{autoAlpha:1,duration:.5},.3);tl.to(W.ql,{autoAlpha:1,duration:.4},.6);W.qb.forEach((r,i)=>{tl.to(r.b,{attr:{width:r.w},duration:.9},.9+i*.8);count(tl,r.t,0,r.v,.9+i*.8,.9,v=>v.toFixed(1)+" GB")});[W.q1,W.q2,W.q3,W.q4].forEach((e,i)=>show(tl,e,3.6+i*.7))},
tl=>{clear(tl,[W.d,W.dn,W.dm,W.ds,W.da,W.cl,W.ap,W.d1,W.d2]);tl.to(W.d,{autoAlpha:1,duration:.5},.3);[W.dn,W.dm,W.ds].forEach((e,i)=>show(tl,e,.8+i*.7));tl.to(W.da,{autoAlpha:1,duration:.5},1.6);show(tl,W.cl,3);show(tl,W.ap,3.8);show(tl,W.d1,4.6);show(tl,W.d2,5.2)},
tl=>{clear(tl,[W.t,W.tr,W.t1,W.t1b]);tl.to(W.t,{autoAlpha:1,duration:.5},.3);W.tr.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.8+i*.5));show(tl,W.t1,4);show(tl,W.t1b,4.6)},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why not just call the cloud model?",h:"Private notes, no signal, a bill per call",b:`<p>Our notes app summarises your notes. Sending them to a cloud model needs a connection, moves private text off the phone, and costs money on every call.</p><p>Could the model run on the phone itself?</p>`,k:"Sometimes the model should come to the data."},
{t:"Small",tag:"STEP 1",q:"Does a model fit on a phone?",h:"Only small models fit",b:`<p>A model's weights take parameters × bytes each. At 16-bit, 2 bytes, a 70-billion-parameter model needs 140 GB, a 7-billion one 14 GB, and a 3-billion one 6 GB.</p><p>A phone has maybe 8 GB for everything, so on-device models are small ones.</p>`,k:"Memory decides what runs on a device.",f:"Sizes count weights only; real use needs more memory for working data. The 8 GB phone is an example."},
{t:"Shrink",tag:"STEP 2",q:"Can we shrink a small model further?",h:"Store the numbers with fewer bits",b:`<p>Quantization stores each parameter in 8 or 4 bits instead of 16. Our 3-billion model drops from 6 GB to 3 GB, then to about 1.5 GB.</p><p>Quality falls a little. Files for phones and laptops often come in formats such as GGUF.</p>`,k:"4-bit weights make a 3-billion model phone-sized.",f:"The sizes are computed from parameters × bits and ignore small overheads."},
{t:"Private",tag:"STEP 3",q:"What do we gain by staying on the device?",h:"Privacy, offline use and no per-call fee",b:`<p>The notes go to the small model on the phone, and the summary comes back there. Nothing is sent out, and no network is needed once the model file is installed.</p><p>There is no per-call fee, but you do pay in battery and memory.</p>`,k:"On-device means private, offline and free per call."},
{t:"Trade-offs",tag:"STEP 4",q:"What do we give up?",h:"Smaller models, shared battery",b:`<p>A small model is usually less capable than the largest cloud ones, and it uses the phone's battery and warms it up.</p><p>Many apps combine both: easy, private tasks on the phone, hard ones in the cloud.</p>`,k:"Choose per task, not once for the whole app.",f:"Phone speed varies a lot by hardware and model size."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do the notes get summarised?",h:"On the phone, offline",b:`<p>We picked a model of about 3 billion parameters, shrank it to 4-bit at about 1.5 GB, and ran it on the phone.</p><p>The notes stayed private, it worked on the plane, and each summary was free.</p>`,k:"Small, quantized, local."}];
const LEARN=["Why on-device","What fits in phone memory","How quantization shrinks a model","Privacy and offline gains","What you give up"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Small models, stored in fewer bits, so the weights fit in the phone's memory",1,"Right. Size is the main limit."],["A phone can run any cloud model if it is plugged in",0,"No. The weights alone are far bigger than phone memory."],["On-device models always match cloud quality",0,"No. They are smaller and usually less capable."]];

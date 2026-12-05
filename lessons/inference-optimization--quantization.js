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
/* Running example: a 7-billion-weight model and an 8 GB GPU. Sizes are weights only (no cache, no overhead). */
const WS=[0.12,-0.40,0.03,0.31];
const qz=(ws,bits)=>{const m=Math.max(...ws.map(Math.abs)),L=Math.pow(2,bits-1)-1,s=m/L;return ws.map(w=>{const q=Math.round(w/s);return{w,r:w/s,q,b:q*s,e:Math.abs(q*s-w)}})};
const Q4=qz(WS,4);
const maxErr=bits=>Math.max(...qz(WS,bits).map(r=>r.e));
function buildWorld(){resetWorld();
/* 0 problem */
W.mp=PL(300,60,"7 billion weights",{fs:18,icon:"brain",...MDL});
W.eq=TX(300,110,"7 billion × 2 bytes = 14 GB",{fs:16,fill:TXT,wt:700});
W.mb=G();RC(W.mb,100,170,392,46,"#dbe7ff",{stroke:EDGE,sw:2});txt(W.mb,200,199,"model: 14 GB",{fs:15,wt:700,a:"middle"});
W.gb=G();RC(W.gb,100,260,224,46,"#cfe5b4",{stroke:GOOD,sw:2});txt(W.gb,212,289,"GPU: 8 GB",{fs:15,wt:700,a:"middle"});
W.gl=G();LN(W.gl,324,150,324,330,BAD,{sw:2.5,dash:1});
W.gx=PL(430,285,"does not fit",{fs:14,icon:"x",...BADP});
W.gt=TX(300,380,"Each weight is stored with 16 bits, which is 2 bytes.",{});
W.gt2=TX(300,404,"Weights are the numbers a model learned. Bits are its storage.",{});
W.gt3=TX(300,428,"The model is bigger than the memory it must sit in.",{});
/* 1 what is stored */
W.rows16=G();txt(W.rows16,300,60,"Each weight is stored as 16 bits",{fs:16,wt:700,a:"middle"});
WS.forEach((w,i)=>{const y=100+i*62;txt(W.rows16,40,y+24,(w>0?"+":"")+w.toFixed(2),{fs:18,wt:700});for(let b=0;b<16;b++){RC(W.rows16,150+b*25,y+4,21,32,(b*7+i*5)%3===0?"#fde68a":"#fffaf3",{stroke:EDGE,sw:1.4,rx:4})}});
W.r16a=TX(300,372,"A bit is one 0 or 1. Sixteen of them can hold one weight.",{fs:14});
W.r16b=TX(300,398,"A weight uses 16 bits = 2 bytes. 7 billion of them = 14 GB.",{fs:14});
W.r16c=TX(300,424,"(Which cells are filled is only an illustration.)",{fs:12.5});
W.r16d=PL(300,490,"Fewer bits per weight means less memory",{fs:14,icon:"lightbulb",...INP});
/* 2 quantize */
W.qt=PN(20,60,560,230,"Rounding to 4 bits, group of 4 weights","scissors");
const cx=[40,140,262,372,492];["weight","÷ step size","whole number","back","error"].forEach((h,i)=>txt(W.qt,cx[i],118,h,{fs:12.5,fill:MUTE,wt:600}));
Q4.forEach((r,i)=>{const y=150+i*38;RC(W.qt,32,y-18,536,32,i%2?"#f3ecdf":"#fffaf3",{rx:6,a:.8});[[(r.w>0?"+":"")+r.w.toFixed(2),0],[r.r.toFixed(2),1],[(r.q>0?"+":"")+r.q,2],[(r.b>0?"+":"")+r.b.toFixed(3),3],[r.e.toFixed(3),4]].forEach(([s,c])=>txt(W.qt,cx[c],y+3,s,{fs:15,wt:c==2?700:500,fill:c==2?GOOD:c==4?BAD:TXT}))});
const sc=Math.max(...WS.map(Math.abs))/7;
W.qn=TX(300,330,"Step size = largest weight 0.40 ÷ 7 = "+sc.toFixed(4),{fs:14,fill:TXT,wt:600});
W.qn2=TX(300,362,"Whole numbers from -7 to 7 fit in 4 bits (INT4: 4-bit integers).",{fs:13.5});
W.qn3=TX(300,388,"Store the small whole numbers plus one step size per group.",{fs:13.5});
W.qn4=TX(300,414,"At run time, whole number × step size gives the weight back.",{fs:13.5});
/* 3 memory */
W.mt=G();txt(W.mt,300,50,"Weights memory for 7 billion weights",{fs:15,wt:700,a:"middle"});
[["16-bit",14,"#dbe7ff"],["8-bit",7,"#fde68a"],["4-bit",3.5,"#cfe5b4"]].forEach((r,i)=>{const y=90+i*80;txt(W.mt,30,y+30,r[0],{fs:15,wt:700});RC(W.mt,120,y,r[1]*28,44,r[2],{stroke:EDGE,sw:2});txt(W.mt,r[1]>10?170:120+r[1]*28/2,y+29,r[1]+" GB",{fs:16,wt:700,a:"middle"})});
W.mg=G();LN(W.mg,120+8*28,70,120+8*28,330,BAD,{sw:2.5,dash:1});txt(W.mg,120+8*28,352,"GPU limit: 8 GB",{fs:13.5,a:"middle",fill:BAD,wt:600});
W.ms=TX(300,400,"Decoding reads every weight for each new token.",{});
W.ms2=TX(300,424,"Fewer bytes to read often means faster tokens too.",{});
W.ms3=TX(300,448,"Sizes are weights only; real files add a little for step sizes.",{fs:12.5});
/* 4 quality */
W.ql=G();txt(W.ql,300,50,"Fewer bits, bigger rounding error",{fs:16,wt:700,a:"middle"});txt(W.ql,40,84,"Largest error on our 4 weights",{fs:12.5,fill:MUTE,wt:600});
[8,4,2].forEach((b,i)=>{const y=100+i*50,e=maxErr(b);txt(W.ql,40,y+26,b+"-bit",{fs:15,wt:700});RC(W.ql,120,y+6,e/0.2*300,26,b==4?"#fde68a":"#e8dfd2",{stroke:EDGE,sw:1.6});txt(W.ql,120+e/0.2*300+8,y+25,e.toFixed(4),{fs:14,wt:600})});
const WO=[...WS,3.0],QO=qz(WO,4);
W.qo=G();box(W.qo,30,270,540,170,{flat:1});txt(W.qo,50,298,"One outlier makes the step size larger for everyone",{fs:14,wt:700});
txt(W.qo,50,326,"Add one weight of 3.00: step size becomes "+(3/7).toFixed(3),{fs:14});
txt(W.qo,50,356,"0.03 rounds to whole number "+QO[2].q+", so it comes back as "+QO[2].b.toFixed(2),{fs:14,fill:BAD,wt:600});
txt(W.qo,50,386,"0.12 rounds to "+QO[0].q+", so it comes back as "+QO[0].b.toFixed(2),{fs:14,fill:BAD,wt:600});
txt(W.qo,50,420,"Small weights get flattened. Smarter methods guard against this.",{fs:13,fill:MUTE});
W.qn5=TX(300,478,"Example: 4 weights. Test real quality on your own data.",{fs:12.5});
/* 5 formats */
W.ft=PN(20,60,560,380,"Names you will meet","book-open");
[["INT8, INT4","8 or 4 bit whole numbers, as in our example"],["FP8","8-bit numbers that keep an exponent, like small floats"],["GPTQ","method that rounds one layer at a time, using sample data"],["AWQ","method that protects the weights that matter most"],["GGUF","file format for quantized models (used by llama.cpp)"]].forEach((r,i)=>{const y=114+i*64;RC(W.ft,32,y-4,536,54,i%2?"#f3ecdf":"#fffaf3",{rx:8,a:.8});txt(W.ft,46,y+22,r[0],{fs:17,wt:700,fill:"#1d4ed8"});txt(W.ft,46,y+43,r[1],{fs:12.5,fill:MUTE})});
W.ftn=TX(300,478,"A format is how it is stored. A method is how the rounding is chosen.",{fs:13});
W.ftn2=TX(300,502,"GPTQ and AWQ are covered in the papers below.",{fs:12.5});
/* 6 recap */
W.s1=PL(300,70,"7 billion weights",{fs:17,icon:"brain",...MDL});
W.s2=G();RC(W.s2,100,130,392,40,"#dbe7ff",{stroke:EDGE,sw:2});txt(W.s2,296,156,"16-bit: 14 GB",{fs:15,wt:700,a:"middle"});
W.s3=PL(300,215,"quantize to 4 bits",{fs:15,icon:"scissors",...INP});
W.s4=G();RC(W.s4,100,260,98,40,"#cfe5b4",{stroke:GOOD,sw:2});txt(W.s4,206,286,"4-bit: 3.5 GB",{fs:15,wt:700});
W.s5=G();RC(W.s5,100,330,224,40,"#cfe5b4",{stroke:GOOD,sw:2,a:.35});txt(W.s5,212,356,"GPU: 8 GB",{fs:14,wt:700,a:"middle"});
W.s6=PL(450,350,"fits",{fs:15,icon:"check",...OKP});
W.s7=PL(300,450,"fewer bits, less memory, a little rounding error",{fs:14,icon:"sparkles",...OKP});
fin()}
const STEPS=[
tl=>{show(tl,W.mp,.3);show(tl,W.eq,1.0);tl.to(W.mb,{autoAlpha:1,duration:.5},1.8);tl.to(W.gb,{autoAlpha:1,duration:.5},2.6);tl.to(W.gl,{autoAlpha:1,duration:.4},3.2);show(tl,W.gx,3.6);show(tl,W.gt,4.4);show(tl,W.gt2,5);show(tl,W.gt3,5.6)},
tl=>{clear(tl,[W.rows16]);tl.to(W.rows16,{autoAlpha:1,duration:.6},.5);[W.r16a,W.r16b,W.r16c,W.r16d].forEach((e,i)=>show(tl,e,2+i*1.1))},
tl=>{clear(tl,[W.qt]);tl.to(W.qt,{autoAlpha:1,duration:.5},.5);[W.qn,W.qn2,W.qn3,W.qn4].forEach((e,i)=>show(tl,e,2+i*1.2))},
tl=>{clear(tl,[W.mt,W.mg]);tl.to(W.mt,{autoAlpha:1,duration:.5},.5);tl.to(W.mg,{autoAlpha:1,duration:.5},2.5);[W.ms,W.ms2,W.ms3].forEach((e,i)=>show(tl,e,3.2+i*.9))},
tl=>{clear(tl,[W.ql,W.qo]);tl.to(W.ql,{autoAlpha:1,duration:.5},.5);tl.to(W.qo,{autoAlpha:1,duration:.5},2.8);show(tl,W.qn5,4.5)},
tl=>{clear(tl,[W.ft]);tl.to(W.ft,{autoAlpha:1,duration:.5},.5);show(tl,W.ftn,2.5);show(tl,W.ftn2,3.2)},
tl=>{clear(tl);show(tl,W.s1,.4);tl.to(W.s2,{autoAlpha:1,duration:.4},.9);show(tl,W.s3,1.6);tl.to(W.s4,{autoAlpha:1,duration:.5},2.4);tl.to(W.s5,{autoAlpha:1,duration:.5},3.0);show(tl,W.s6,3.6);show(tl,W.s7,4.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why will this model not run on our GPU?",h:"The model is bigger than the memory",b:`<p>Our model has <b>7 billion weights</b>, the numbers it learned in training. Each is stored with 16 bits, which is 2 bytes, so the model needs 14 GB.</p><p>Our GPU has only 8 GB, so the weights do not fit.</p>`,k:"Weights take memory: number of weights times bytes per weight."},
{t:"Bits",tag:"STEP 1",q:"What takes the space?",h:"Every weight is stored as 16 bits",b:`<p>A <b>bit</b> is a single 0 or 1. A weight such as 0.12 uses 16 of them, one after another.</p><p>If each weight used fewer bits, the model would shrink.</p>`,k:"Memory equals weights times bits per weight.",f:"Real 16-bit formats store a sign, an exponent and a fraction. The cell pattern here is only an illustration."},
{t:"Rounding",tag:"STEP 2",q:"How can a weight use fewer bits?",h:"Round to a whole number and keep a step size",b:`<p><b>Quantization</b> means storing weights with fewer bits. Divide each weight by a step size, round to a whole number from -7 to 7, and keep that whole number (it fits in 4 bits).</p><p>To use the weight, multiply back. The result is close to the original, not identical.</p>`,k:"Store small whole numbers plus a step size, rebuild approximate weights.",f:"Real schemes use a step size per small group of weights and a few variants of this recipe. The numbers in the table are computed from the four example weights."},
{t:"Memory",tag:"STEP 3",q:"How much do we save?",h:"Half the bits, half the memory",b:`<p>8 bits per weight gives 7 GB. 4 bits gives 3.5 GB, which fits in our 8 GB GPU.</p><p>Generating a token reads every weight, so reading fewer bytes usually makes it faster too.</p>`,k:"4-bit weights take a quarter of the memory of 16-bit weights.",f:"Sizes count weights only. The KV cache (next lesson) and the runtime need memory too."},
{t:"Quality",tag:"STEP 4",q:"What do we lose?",h:"Rounding error grows as bits shrink",b:`<p>With fewer bits there are fewer whole numbers to pick from, so the largest rounding error grows. One huge weight can also make the step size so large that small weights collapse to zero.</p><p>Good methods work around this, and you should test quality on your own questions.</p>`,k:"Quantization trades a little accuracy for a lot of memory.",f:"Errors here come from four example weights. How much accuracy a real model loses depends on the model and the method."},
{t:"Formats",tag:"STEP 5",q:"What do people actually download?",h:"Formats and methods have names",b:`<p>INT8 and INT4 are 8 and 4-bit whole numbers. FP8 is an 8-bit number with an exponent.</p><p><b>GPTQ</b> and <b>AWQ</b> are methods that choose the rounding carefully. <b>GGUF</b> is a file format that can hold quantized weights.</p>`,k:"A format says how weights are stored; a method says how they were rounded.",f:"This is a short list, not the full landscape."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So does our model fit now?",h:"3.5 GB fits in 8 GB",b:`<p>The 7-billion-weight model went from 14 GB at 16 bits to 3.5 GB at 4 bits.</p><p>It now fits on the 8 GB GPU, for a small loss in accuracy.</p>`,k:"Fewer bits per weight: smaller, often faster, slightly less exact."}];
const LEARN=["Why weights take memory","What a bit is","How rounding works","How much memory is saved","What quality is lost","Names of formats and methods"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It stores each weight with fewer bits, so the model takes less memory",1,"Right. Fewer bits per weight means a smaller model."],["It removes half of the weights from the model",0,"No. All weights stay; each one is stored less precisely."],["It trains the model again from scratch",0,"No. The trained weights are rounded, not retrained."]];

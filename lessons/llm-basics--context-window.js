/* Running example: a 12,000-token report and an 8,000-token window. All sizes and prices are examples. */
let ALL;
const R=e=>{ALL.push(e);return e};
const P=(text,o,x,y)=>{const g=pill(svg,text,o);S(g,{x,y});g.px=x;g.py=y;ALL.push(g);return g};
const shw=(tl,g,at)=>inn(tl,g,at,{x:g.px,y0:g.py});
const clr=(tl,keep=[],at=0)=>out(tl,ALL.filter(e=>!keep.flat().includes(e)),at);
const T=(x,y,s,o={})=>R(txt(svg,x,y,s,o));
const RC=(x,y,w,h,fill,o={})=>R(mk("rect",{x,y,width:w,height:h,rx:o.rx??6,fill,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},svg));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const AM={fill:AMBER,stroke:"#b4561c",tc:"#7a3410"};
const fmt=v=>Math.round(v).toLocaleString("en-US");
function buildWorld(){resetWorld();ALL=[];
/* step 0 */
W.ask=P("Summarise this report",{fs:15,icon:"file-text"},300,64);
W.l0=T(60,160,"context window: 8,000 tokens (example)",{fs:13,fill:MUTE,wt:600});
W.win0=RC(60,172,320,40,GREENBG);
W.l0b=T(60,262,"your report: 12,000 tokens",{fs:13,fill:MUTE,wt:600});
W.fit0=RC(60,274,320,40,AMBER);W.fit0t=T(220,299,"8,000 fit",{fs:14,wt:700,a:"middle"});
W.over0=RC(380,274,160,40,"#fde9d6",{stroke:BAD,dash:1});W.over0t=T(460,299,"4,000 left over",{fs:13,wt:700,a:"middle",fill:BAD});
W.edge0=R(mk("line",{x1:380,y1:160,x2:380,y2:330,stroke:BAD,"stroke-width":2.2,"stroke-dasharray":"6 4"},svg));
W.x0=P("too long: the call fails",{fs:15,icon:"x",...NO},300,390);
W.n0=T(300,436,"Some chat apps instead drop the oldest text silently.",{fs:13,fill:MUTE,a:"middle"});
W.n0b=T(300,458,"Either way, part of the report never reaches the model.",{fs:13,fill:MUTE,a:"middle"});
/* step 1: prompt + answer share */
W.t1=T(300,110,"One 8,000-token window (example), two requests",{fs:13.5,fill:MUTE,a:"middle",wt:600});
W.r1=[[170,6500,1500,"Request A"],[320,7800,200,"Request B"]].map(r=>{const [y,p,a,l]=r;const s=480/8000;
 const lab=T(60,y-12,l,{fs:14,wt:700});const tr=RC(60,y,480,38,"#e8dfd2");const pr=RC(60,y,0,38,"#fde68a");const an=RC(60+p*s,y,0,38,"#9bd16f");
 const pt=T(60+p*s/2,y+25,"prompt "+fmt(p),{fs:14,wt:700,a:"middle"});const at=T(60+p*s+a*s/2,y+25,a>500?"answer room":"",{fs:12,wt:700,a:"middle"});
 return{lab,tr,pr,an,pt,at,w1:p*s,w2:a*s}});
W.c1a=T(60,242,"answer can use up to 1,500 tokens",{fs:13,fill:GOOD,wt:600});
W.c1b=P("only 200 left: answer stops mid-sentence",{fs:14,icon:"x",...NO},300,392);
W.c1c=T(300,446,"The prompt and the answer are counted together.",{fs:13.5,fill:MUTE,a:"middle"});
W.c1d=T(300,468,"The more you send, the less room the answer has.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 2: sizes (log scale) */
W.box2=R(box(svg,40,100,520,260));
W.rows2=[["Early models, 2020",2048,"2,048 tokens ≈ 1,500 words","a few pages"],["Many models today",128000,"128,000 tokens ≈ 96,000 words","a long novel"],["The largest windows",1000000,"1,000,000+ tokens ≈ 750,000 words","several novels"]].map((r,i)=>{
 const y=150+i*90;const w=(Math.log10(r[1])-3)*140;const g=mk("g",{},svg);ALL.push(g);txt(g,60,y,r[0],{fs:14,wt:700});txt(g,540,y,r[3],{fs:13,fill:MUTE,a:"end"});
 mk("rect",{x:60,y:y+12,width:480,height:24,rx:6,fill:"#e8dfd2"},g);const b=mk("rect",{x:60,y:y+12,width:0,height:24,rx:6,fill:["#fde68a","#9bd16f","#7fb2ea"][i],stroke:EDGE,"stroke-width":1.5},g);
 txt(g,60,y+56,r[2],{fs:12.5,fill:MUTE});return{g,b,w}});
W.mk2=[0,1,2].map(i=>R(mk("line",{x1:211,y1:158+i*90,x2:211,y2:190+i*90,stroke:BAD,"stroke-width":2.5},svg)));
W.mk2t=T(220,179,"our 12,000-token report",{fs:12,fill:BAD,wt:700});
W.n2=T(300,400,"Bars use a log scale. Sizes change fast: check your model's docs.",{fs:12.5,fill:MUTE,a:"middle"});
W.n2b=T(300,422,"Words are estimated with the three-quarters rule from the Token lesson.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 3: lost in the middle */
W.t3=T(300,92,"The report as 10 equal parts",{fs:13,fill:MUTE,a:"middle",wt:600});
W.parts3=[...Array(10)].map((_,i)=>{const g=mk("g",{},svg);ALL.push(g);mk("rect",{x:60+i*48,y:104,width:46,height:34,rx:5,fill:i==4?"#fde68a":PAPER,stroke:EDGE,"stroke-width":1.6},g);txt(g,83+i*48,126,i+1,{fs:14,wt:700,a:"middle"});return g});
W.key3=P("the key fact sits here",{fs:13,icon:"lightbulb",...AM},275,182);
W.ka3=R(arrow(svg,275,162,275,142));
const hs=[92,84,76,70,66,66,70,76,84,90];
W.bars3=hs.map((h,i)=>{const H=h*1.8,x=60+i*48;const b=RC(x+4,430-H,38,H,i>=3&&i<=6?"#f2b36b":"#9bd16f",{rx:4});const t=T(x+23,422-H,h+"",{fs:12.5,wt:700,a:"middle"});S(b,{transformOrigin:"50% 100%",scaleY:0});return{b,t}});
W.base3=R(mk("line",{x1:56,y1:430,x2:544,y2:430,stroke:EDGE,"stroke-width":1.6},svg));
W.ax3=T(300,454,"where the key fact sits in the prompt: start ... middle ... end",{fs:12.5,fill:MUTE,a:"middle"});
W.yl3=T(60,236,"answers right, % (illustrative)",{fs:12,fill:MUTE});
W.n3=T(300,486,"Models tend to use the start and the end of a long prompt best.",{fs:13,fill:MUTE,a:"middle"});
W.n3b=T(300,508,"Put what matters first or last, and do not pad.",{fs:13,fill:MUTE,a:"middle"});
/* step 4: cost */
W.cards4=[["Short prompt","1,000 tokens",.001,"$"],["Long prompt","100,000 tokens",.1,"$"],["50 long calls","5,000,000 tokens",5,"$"]].map((c,i)=>{const x=40+i*190;const g=mk("g",{},svg);ALL.push(g);
 box(g,x,130,140,190);txt(g,x+70,162,c[0],{fs:13,wt:700,a:"middle"});txt(g,x+70,188,c[1],{fs:12,fill:MUTE,a:"middle"});
 const v=txt(g,x+70,262,"$0",{fs:i==2?26:24,wt:700,a:"middle",fill:i==2?BAD:TXT});txt(g,x+70,298,"input cost",{fs:12,fill:MUTE,a:"middle"});return{g,v,t:c[2]}});
W.m4=[0,1].map(i=>{const g=P(i?"× 50":"× 100",{fs:13,...AM},40+i*190+165,225);return g});
W.n4=T(300,370,"Example rate: $1 per million input tokens.",{fs:13,fill:MUTE,a:"middle"});
W.n4b=T(300,396,"Long prompts also take longer: the model reads everything",{fs:13,fill:MUTE,a:"middle"});
W.n4c=T(300,418,"before it writes the first word.",{fs:13,fill:MUTE,a:"middle"});
/* step 5: fit it */
W.t5=T(60,110,"report: 12 parts of about 1,000 tokens",{fs:13,fill:MUTE,a:"middle"});S(W.t5,{});W.t5.setAttribute("text-anchor","start");
const keepI=[1,2,3,7,8];
W.top5=[...Array(12)].map((_,i)=>{const k=keepI.includes(i);const g=mk("g",{},svg);ALL.push(g);mk("rect",{x:60+i*40,y:124,width:38,height:38,rx:5,fill:k?"#9bd16f":"#e8dfd2",stroke:EDGE,"stroke-width":1.5},g);txt(g,79+i*40,148,i+1,{fs:13,wt:700,a:"middle",fill:k?TXT:MUTE});return g});
W.sel5=T(300,194,"keep the 5 parts the question needs",{fs:13.5,fill:GOOD,a:"middle",wt:700});
W.ar5=R(arrow(svg,300,208,300,262));
W.l5=T(60,288,"window: 8,000 tokens",{fs:13,fill:MUTE});
W.win5=RC(60,300,320,44,GREENBG);
W.in5=keepI.map((_,j)=>RC(60+j*40+1,302,38,40,"#9bd16f",{rx:4}));
W.room5=RC(260,302,60,40,"#cfe5b4",{rx:4,dash:1});W.room5t=T(290,328,"answer",{fs:11.5,a:"middle",wt:700});
W.free5=T(350,328,"spare",{fs:11.5,a:"middle",fill:MUTE});
W.s5=P("5,000 report + 1,500 for the answer = 6,500 of 8,000",{fs:13.5,icon:"check",...OK},300,400);
W.h5=T(300,452,"Choosing the parts: search, summaries, trimming old chat.",{fs:13,fill:MUTE,a:"middle"});
W.h5b=T(300,474,"Covered in RAG end to end, Compaction and Conversations longer than the window.",{fs:12,fill:MUTE,a:"middle"});
hid(ALL);
}
const STEPS=[
tl=>{shw(tl,W.ask,.3);inn(tl,W.l0,1);tl.to([W.win0],{autoAlpha:1,duration:.5},1.2);inn(tl,W.l0b,2);tl.to([W.fit0,W.fit0t],{autoAlpha:1,duration:.5},2.2);tl.to([W.over0,W.over0t,W.edge0],{autoAlpha:1,duration:.5},3.2);shw(tl,W.x0,4.4);inn(tl,W.n0,5.4);inn(tl,W.n0b,5.9)},
tl=>{clr(tl,[]);inn(tl,W.t1,.5);W.r1.forEach((r,i)=>{const at=1+i*3;tl.to([r.lab,r.tr,r.pt,r.at],{autoAlpha:1,duration:.4},at);tl.to(r.pr,{autoAlpha:1,attr:{width:r.w1},duration:.8,ease:"power2.out"},at+.3);tl.to(r.an,{autoAlpha:1,attr:{width:r.w2},duration:.5},at+1.1)});
inn(tl,W.c1a,2.8);shw(tl,W.c1b,5.2);inn(tl,W.c1c,6.2);inn(tl,W.c1d,6.7)},
tl=>{clr(tl,[]);tl.to(W.box2,{autoAlpha:1,duration:.4},.3);W.rows2.forEach((r,i)=>{tl.to(r.g,{autoAlpha:1,duration:.4},.8+i*1.2);tl.to(r.b,{attr:{width:r.w},duration:.8,ease:"power2.out"},1+i*1.2)});
tl.to(W.mk2,{autoAlpha:1,duration:.4},4.6);inn(tl,W.mk2t,4.8);inn(tl,W.n2,5.8);inn(tl,W.n2b,6.2)},
tl=>{clr(tl,[]);inn(tl,W.t3,.3);W.parts3.forEach((g,i)=>inn(tl,g,.6+i*.08));shw(tl,W.key3,1.8);tl.to(W.ka3,{autoAlpha:1,duration:.4},2.3);
inn(tl,W.base3,2.6);inn(tl,W.yl3,2.8);W.bars3.forEach((b,i)=>{tl.to([b.b],{autoAlpha:1,scaleY:1,duration:.5,ease:"power2.out"},3+i*.25);tl.to(b.t,{autoAlpha:1,duration:.3},3.4+i*.25)});inn(tl,W.ax3,5.6);inn(tl,W.n3,6.2);inn(tl,W.n3b,6.6)},
tl=>{clr(tl,[]);W.cards4.forEach((c,i)=>{tl.to(c.g,{autoAlpha:1,duration:.5},.5+i*1.6);count(tl,c.v,0,c.t,.9+i*1.6,.9,v=>"$"+(c.t<.01?v.toFixed(3):v.toFixed(2)));if(i<2)shw(tl,W.m4[i],1.7+i*1.6)});
inn(tl,W.n4,4.8);inn(tl,W.n4b,5.5);inn(tl,W.n4c,5.8)},
tl=>{clr(tl,[]);inn(tl,W.t5,.3);W.top5.forEach((g,i)=>inn(tl,g,.5+i*.07));inn(tl,W.sel5,1.9);tl.to(W.ar5,{autoAlpha:1,duration:.4},2.4);inn(tl,W.l5,2.6);tl.to(W.win5,{autoAlpha:1,duration:.4},2.7);
W.in5.forEach((r,j)=>inn(tl,r,3.2+j*.3));tl.to([W.room5,W.room5t,W.free5],{autoAlpha:1,duration:.4},4.9);shw(tl,W.s5,5.6);inn(tl,W.h5,6.6);inn(tl,W.h5b,7.0)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why can't the model read my whole report?",h:"The report is longer than the window",b:`<p>You ask for a summary of a report that is <b>12,000 tokens</b> long. The model can only look at a limited amount of text per call.</p><p>That limit is the <b>context window</b>. In our example it is 8,000 tokens.</p>`,k:"The context window is the most text a model can handle in one call.",f:"8,000 tokens is an example size. Real windows are listed in each model's docs."},
{t:"Shared window",tag:"STEP 1",q:"Does the answer count against the window too?",h:"Prompt and answer share the window",b:`<p>The window holds your <b>prompt</b> (everything you send) and the model's <b>answer</b> together.</p><p>If the prompt takes 7,800 of 8,000 tokens, only 200 are left, and the answer stops early.</p>`,k:"Window size = prompt tokens + answer tokens.",f:"Numbers are examples."},
{t:"Sizes",tag:"STEP 2",q:"How big are real windows?",h:"From a few pages to several novels",b:`<p>Early models had windows of about 2,000 tokens. Many models today handle around 128,000, and some go past a million.</p><p>Our 12,000-token report would fit easily in a large window.</p>`,k:"Bigger windows fit more, but fitting is not the same as using it well.",f:"Sizes are rounded and change quickly. Check your model's documentation."},
{t:"Lost in the middle",tag:"STEP 3",q:"If it fits, will the model use all of it?",h:"The middle gets used less",b:`<p>Researchers asked models questions about a fact placed at different spots in a long prompt. Answers were best when the fact was at the start or the end.</p><p>If the key fact in our report sits in the middle, it is easier to miss.</p>`,k:"Long does not mean equally well read. Put what matters first or last.",f:"The bar heights are illustrative. Only the U shape comes from research (Liu et al., 2023), and it varies by model."},
{t:"Cost",tag:"STEP 4",q:"Why not always send everything?",h:"Long prompts cost money and time",b:`<p>You pay per input token. A 100,000-token prompt costs 100 times a 1,000-token one, and 50 such calls cost 50 times more again.</p><p>The model must also read it all before it starts to answer, so it feels slower.</p>`,k:"Send what the model needs, not everything you have.",f:"The rate is an example. Real prices differ by model. Prompt caching (covered in Prompt caching) can lower repeated cost."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do we summarise the 12,000-token report?",h:"Fit what matters, leave room to answer",b:`<p>Pick the 5 parts of the report the question needs, about 5,000 tokens. That fits the 8,000-token window and still leaves room for a 1,500-token answer.</p><p>Choosing parts well is covered in later lessons.</p>`,k:"Count your tokens: prompt plus room for the answer must fit the window."}];
const LEARN=["What a context window is","Prompt and answer share it","How big windows are","Why the middle gets lost","Why long prompts cost more"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Prompt tokens plus answer tokens must fit in the window",1,"Right. Both are counted together."],["Only the prompt counts; the answer is free",0,"No. The answer uses window space too."],["A bigger window means the model reads every part equally well",0,"No. Information in the middle of a long prompt is used less reliably."]];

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
/* Running example: the help assistant says refunds take 5 to 7 days, but the policy changed to 3 to 5. Counts are examples. */
const BUB=(g,x,y,w,h,f)=>RC(g,x,y,w,h,f||"#fffaf3",{stroke:EDGE,sw:2,rx:12});
function buildWorld(){resetWorld();
/* 0 problem */
W.a=G();BUB(W.a,60,60,480,80);txt(W.a,84,108,"Refunds usually take 5 to 7 working days.",{fs:16,wt:600});
W.us=PL(300,200,"the user knows it is out of date",{fs:14,icon:"user",...INP});W.sil=PL(300,260,"they close the tab, and say nothing",{fs:14,icon:"x",...BADP});
W.te=PL(300,320,"the team never finds out",{fs:14,icon:"eye-off",...BADP});
W.p0=TX(300,390,"Without feedback you learn about bad answers from angry support tickets,",{fs:13,fill:TXT,wt:600});W.p1=TX(300,412,"if you learn at all.",{fs:13,fill:TXT,wt:600});
/* 1 thumbs */
W.a2=G();BUB(W.a2,60,70,480,80);txt(W.a2,84,118,"Refunds usually take 5 to 7 working days.",{fs:16,wt:600});
W.tu=PL(105,185,"helpful",{fs:13,icon:"thumbs-up",fill:PAPER,stroke:EDGE});W.td=PL(265,185,"not helpful",{fs:13,icon:"thumbs-down",fill:"#fde9d6",stroke:BAD,ic:BAD});
W.pr=PL(480,185,"1 click",{fs:13.5,icon:"mouse-pointer-click",...OKP});
W.k1=TX(300,260,"Put thumbs under every answer: one click, so more people use it.",{fs:13.5,fill:TXT,wt:600});W.k2=TX(300,284,"Most still never click, so votes are a sample, not everyone.",{fs:13.5});
/* 2 comment */
W.cm=PN(60,50,480,300,"What went wrong? (after thumbs down)","message-square");
W.ch=["Wrong","Out of date","Unclear","Unsafe"].map((t,i)=>{const p=pill(W.cm,t,{fs:14,fill:i==1?"#fde68a":PAPER,stroke:i==1?"#b4561c":EDGE});S(p,{x:130+i*113,y:150});return p});
W.tb=G();RC(W.tb,80,190,440,70,"#fffaf3",{stroke:EDGE,sw:1.8,rx:8});txt(W.tb,94,222,"Optional: tell us more",{fs:13,fill:MUTE});W.tbt=txt(W.tb,94,246,"",{fs:13,wt:600});
W.sb=PL(470,310,"Send",{fs:14,icon:"send",...OKP});
W.m1=TX(300,400,"Ask only after a thumbs down, with a few choices to tap.",{fs:13.5,fill:TXT,wt:600});W.m2=TX(300,424,"Reasons are easy to count. Free text adds detail but is optional.",{fs:13.5});
/* 3 logging */
W.rc=PN(40,50,520,330,"One feedback record","database");
[["answer id","a-5821"],["rating","thumbs down"],["reason","out of date"],["prompt version","v7"],["model","model-x (example name)"],["sources used","Refund policy, 3 March"],["trace link","opens the full request"]].forEach((r,i)=>{const y=122+i*36;txt(W.rc,60,y,r[0],{fs:13,fill:MUTE,wt:600});txt(W.rc,250,y,r[1],{fs:13.5,wt:700})});
W.l1=TX(300,420,"Store the rating with the context that produced the answer.",{fs:13.5,fill:TXT,wt:600});W.l2=TX(300,444,"Without that link you cannot find the cause. Log only what you need.",{fs:12.5});
/* 4 using it */
W.ba=PN(30,50,540,200,"Thumbs down by reason, this week (example)","bar-chart-3");
[["Out of date",12,"#c2410c"],["Wrong",5,"#b45309"],["Unclear",3,"#b9ad9b"]].forEach((r,i)=>{const y=108+i*44;txt(W.ba,50,y+16,r[0],{fs:13.5,wt:700});W.ba["b"+i]=RC(W.ba,170,y,0,24,r[2],{rx:5});W.ba["n"+i]=txt(W.ba,170,y+17,"",{fs:13,wt:700});W.ba["w"+i]=r[1]*30});
W.fl=[["read the top reason","search"],["fix the cause: update the policy page","file-pen"],["add the case to the test set","list-checks"],["check the next week's votes","chart-line"]].map((r,i)=>{const p=pill(svg,r[0],{fs:13.5,icon:r[1],fill:i==1?"#cfe5b4":"#dbe7ff",stroke:i==1?GOOD:EDGE});S(p,{x:300,y:285+i*42});return reg(p)});
/* 5 recap */
W.r=[["user sees a wrong answer","user",INP],["one click: thumbs down","thumbs-down",{fill:"#dbe7ff",stroke:EDGE}],["tap a reason: out of date","message-square",{fill:"#dbe7ff",stroke:EDGE}],["record kept with prompt, model and sources","database",{fill:"#dbe7ff",stroke:EDGE}],["policy fixed, test added, votes improve","check",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:14,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{tl.to(W.a,{autoAlpha:1,duration:.5},.3);[W.us,W.sil,W.te].forEach((e,i)=>show(tl,e,1+i*.8));show(tl,W.p0,3.6);show(tl,W.p1,4.2)},
tl=>{clear(tl,[W.a2,W.tu,W.td,W.pr,W.k1,W.k2]);tl.to(W.a2,{autoAlpha:1,duration:.5},.3);show(tl,W.tu,1);show(tl,W.td,1.3);show(tl,W.pr,2);show(tl,W.k1,2.8);show(tl,W.k2,3.6)},
tl=>{clear(tl,[W.cm,W.ch,W.tb,W.sb,W.m1,W.m2]);tl.to(W.cm,{autoAlpha:1,duration:.5},.3);W.ch.forEach((e,i)=>show(tl,e,.8+i*.2));tl.to(W.tb,{autoAlpha:1,duration:.4},1.8);count(tl,W.tbt,0,"The policy changed.".length,2.2,1,v=>"The policy changed.".slice(0,Math.round(v)));show(tl,W.sb,3.4);show(tl,W.m1,4);show(tl,W.m2,4.7)},
tl=>{clear(tl,[W.rc,W.l1,W.l2]);tl.to(W.rc,{autoAlpha:1,duration:.5},.3);show(tl,W.l1,2);show(tl,W.l2,2.7)},
tl=>{clear(tl,[W.ba,W.fl]);tl.to(W.ba,{autoAlpha:1,duration:.5},.3);[0,1,2].forEach(i=>{tl.to(W.ba["b"+i],{attr:{width:W.ba["w"+i]},duration:.7},.8+i*.3)});[12,5,3].forEach((v,i)=>{tl.set(W.ba["n"+i],{attr:{x:170+W.ba["w"+i]+8}},.8);count(tl,W.ba["n"+i],0,v,.8+i*.3,.7,x=>String(Math.round(x)))});W.fl.forEach((e,i)=>show(tl,e,2.2+i*.7))},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we find out an answer was wrong?",h:"Users see mistakes, and say nothing",b:`<p>Our assistant says refunds take 5 to 7 days, but the policy changed to 3 to 5. The user knows it is out of date, closes the tab and tells no one.</p><p>The team learns about bad answers late, if at all.</p>`,k:"Silent users hide your errors from you.",f:"The policy example is made up for this lesson."},
{t:"Thumbs",tag:"STEP 1",q:"What is the easiest way to ask?",h:"One-click thumbs up or down",b:`<p>Put thumbs under every answer. A click costs the user almost nothing, so more people use it.</p><p>Most still will not click, so the votes are a sample of users, not all of them.</p>`,k:"Make feedback one click."},
{t:"Comments",tag:"STEP 2",q:"How do we learn why?",h:"Ask for a reason after a thumbs down",b:`<p>After a thumbs down, show a few choices to tap, such as wrong, out of date, unclear or unsafe. Reasons are easy to count.</p><p>A free-text box adds detail, but keep it optional.</p>`,k:"A tapped reason beats a blank comment box."},
{t:"Logging",tag:"STEP 3",q:"What do we store?",h:"The vote plus what produced the answer",b:`<p>Save each vote with the answer ID, the prompt version, the model, the sources used and a link to the full trace.</p><p>Without that context you cannot find the cause. Log only what you need, and respect privacy rules.</p>`,k:"Feedback without context cannot be acted on.",f:"Field names and values are examples. Check what your privacy rules allow you to keep."},
{t:"Improve",tag:"STEP 4",q:"What do we do with the votes?",h:"Count, fix, test, measure",b:`<p>Count the reasons. Here "out of date" leads, so the fix is to update the policy page, not to change the model.</p><p>Add the case to the test set so it cannot return, then watch next week's votes.</p>`,k:"Feedback is only useful if it closes a loop.",f:"The counts are examples."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did we find the out-of-date answer?",h:"The user told us in two taps",b:`<p>A thumbs down and a tap on "out of date" were saved with the prompt, model and sources. The team fixed the policy page and added a test.</p><p>The next votes on refund answers were positive.</p>`,k:"Cheap feedback in, concrete fixes out."}];
const LEARN=["Why silence hides errors","Thumbs up and down","Why ask for a reason","What to log","How to use the votes"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Save the vote with the prompt, model and sources that made the answer",1,"Right. Context lets you find the cause."],["Only ask for long written comments",0,"No. Few users write them; a tap is easier."],["Votes alone prove how good the model is",0,"No. Most users never vote, so the votes are a sample."]];

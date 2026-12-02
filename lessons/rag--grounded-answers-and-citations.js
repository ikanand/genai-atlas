/* Running example: a staff question about vacation days. The handbook and every number are made up for teaching. */
const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c",DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"};
const okp=(t,x,y,fs=12)=>{const p=pill(svg,t,{fs,icon:"check",fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(p,{x,y});return p};
const nop=(t,x,y,fs=12)=>{const p=pill(svg,t,{fs,icon:"x",fill:BADBG,stroke:BAD,tc:BAD,ic:BAD});S(p,{x,y});return p};
function buildWorld(){resetWorld();
/* 0 problem */
W.q=ck(svg,60,30,480,42,"How many vacation days do new employees get?",{fill:AMBER,stroke:ORG});
W.a0=arrow(svg,300,74,300,110);W.m0=pill(svg,"LLM with no documents",{fs:14,icon:"brain",...DK});S(W.m0,{x:300,y:136});
W.a0b=arrow(svg,300,160,300,196);W.ans0=ck(svg,60,200,480,46,"New employees usually get 15 days.",{fill:BADBG,stroke:BAD});
W.b0=nop("no source shown",170,282,13);W.b0b=nop("sounds sure, may be invented",410,282,13);
W.hb=ck(svg,60,336,480,46,"The real handbook says 25 days. The model never saw it.",{fs:12.5,fill:"#fff",stroke:EDGE,dash:1});
W.n0=txt(svg,300,430,"Without your documents the model answers from memory.",{fs:13,fill:MUTE,a:"middle"});W.n0b=txt(svg,300,452,"It cannot know your handbook, and it will not say so.",{fs:13,fill:MUTE,a:"middle"});
/* 1 only from context */
W.pp=panel(svg,40,26,520,274,"Prompt sent to the model","message-square");
W.rows=[["Rule: answer only from the context below.","#fde68a"],["Context [1]: Employees get 25 vacation days a year.","#e6f1dc"],["Context [2]: Vacation requests need 2 weeks notice.","#e6f1dc"],["Question: How many vacation days do new employees get?","#dbe7ff"]].map((r,i)=>{const g=mk("g",{},svg);const y=82+i*52;mk("rect",{x:56,y,width:488,height:40,rx:7,fill:r[1],"fill-opacity":.85,stroke:EDGE,"stroke-width":1.2},g);txt(g,68,y+25,r[0],{fs:12,wt:600});return g});
W.a1=arrow(svg,300,302,300,334);W.m1=pill(svg,"LLM",{fs:14,icon:"brain",...DK});S(W.m1,{x:300,y:356});
W.a1b=arrow(svg,300,378,300,408);W.ans1=pill(svg,"25 days a year, from context [1]",{fs:14,icon:"circle-check",fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.ans1,{x:300,y:432});
W.n1=txt(svg,300,490,"Real prompts use your own wording; this one is a simple example.",{fs:12.5,fill:MUTE,a:"middle"});
/* 2 I don't know */
W.q2=ck(svg,100,24,400,40,"Can I carry unused days over?",{fill:AMBER,stroke:ORG});
W.ctx=txt(svg,300,100,"Context: [1] 25 days a year. [2] 2 weeks notice.",{fs:12.5,fill:MUTE,a:"middle"});W.ctx2=txt(svg,300,120,"Nothing here talks about carrying days over.",{fs:12.5,fill:MUTE,a:"middle"});
W.l=panel(svg,20,150,270,170,"No 'I don't know' rule","x",{head:"#fbd3cc"});W.r=panel(svg,310,150,270,170,"With 'I don't know'","circle-check",{head:"#cfe5b4"});
W.la=ck(svg,34,214,242,64,"Yes, up to 5 days.",{fill:BADBG,stroke:BAD});W.la2=txt(svg,155,300,"invented to fill the gap",{fs:12,fill:BAD,a:"middle"});
W.ra=ck(svg,324,214,242,64,"I do not know.",{fs:13,fill:GB,stroke:GOOD});W.ra2=txt(svg,445,300,"the documents do not say it",{fs:12,fill:GOOD,a:"middle"});
W.n2=txt(svg,300,366,"Tell the model that 'I don't know' is an allowed answer.",{fs:13,fill:MUTE,a:"middle"});W.n2b=txt(svg,300,388,"Then test it with questions the documents cannot answer.",{fs:13,fill:MUTE,a:"middle"});W.n2c=txt(svg,300,414,"Model outputs shown are examples.",{fs:12,fill:MUTE,a:"middle"});
/* 3 citations */
W.ca=ck(svg,40,28,520,46,"New employees get 25 vacation days a year.",{fill:GB,stroke:GOOD,fs:13});
W.cm=pill(svg,"[1]",{fs:14,fill:"#fde68a",stroke:ORG});S(W.cm,{x:512,y:51});
W.ca2=arrow(svg,512,70,512,130);
W.src=panel(svg,60,134,500,150,"Source [1]","file-text");
W.sl=[["HR Handbook, page 4",true],["Employees get 25 vacation days a year.",false],["version 2026-01 (example)",false]].map((r,i)=>{const t=txt(svg,80,194+i*28,r[0],{fs:r[1]?14:12.5,wt:r[1]?700:500,fill:r[1]?TXT:MUTE});return t});
W.fl=txt(svg,300,330,"Common citation formats",{fs:12,fill:MUTE,a:"middle",wt:600});
W.fm=[["numbered marker",110],["quoted sentence",300],["link to page",490]].map(r=>{const p=pill(svg,r[0],{fs:12,fill:BLUE});S(p,{x:r[1],y:362});return p});
W.n3=txt(svg,300,420,"The marker points to a chunk, and the chunk's stored",{fs:13,fill:MUTE,a:"middle"});W.n3b=txt(svg,300,442,"source and page tell the reader where to look.",{fs:13,fill:MUTE,a:"middle"});
/* 4 checking */
W.ck=panel(svg,30,26,540,296,"Check every citation","shield-check");
txt(W.ck,48,86,"claim",{fs:12,fill:MUTE,wt:600});txt(W.ck,410,86,"chunk given?",{fs:12,fill:MUTE,wt:600,a:"middle"});txt(W.ck,512,86,"supports it?",{fs:12,fill:MUTE,wt:600,a:"middle"});
W.cr=[["25 days a year [1]",1,1],["carry over 5 days [2]",1,0],["free flights [7]",0,-1]].map((r,i)=>{const g=mk("g",{},svg);const y=102+i*66;mk("rect",{x:42,y,width:516,height:54,rx:8,fill:"#fffdf8",stroke:EDGE,"stroke-width":1.2},g);txt(g,56,y+32,r[0],{fs:13.5,wt:700});
const a=r[1]?okp("exists",420,y+27):nop("not given",420,y+27);const b=r[2]===1?okp("yes",512,y+27):r[2]===0?nop("no",512,y+27):null;
g.appendChild(a);if(b)g.appendChild(b);else{const t=txt(g,512,y+32,"n/a",{fs:12,fill:MUTE,a:"middle"});}return g});
W.n4=txt(svg,300,356,"Is the number real? Plain code can check that.",{fs:13,fill:MUTE,a:"middle"});W.n4b=txt(svg,300,378,"Does the chunk say it? Needs a second model call.",{fs:13,fill:MUTE,a:"middle"});W.n4c=txt(svg,300,402,"Covered in Hallucination detection.",{fs:12,fill:MUTE,a:"middle"});
/* 5 grounded but wrong */
W.q5=ck(svg,60,26,480,40,"How many vacation days do new employees get?",{fill:AMBER,stroke:ORG});
W.a5=arrow(svg,200,68,200,112);W.a5b=arrow(svg,400,68,400,112,{dash:1,stroke:"#b9afa0"});
W.c5=ck(svg,50,116,300,56,"[2] Handbook 2022: 20 days",{fill:"#fde68a",stroke:ORG});W.c5t=txt(svg,200,192,"retrieved",{fs:12,fill:ORG,a:"middle",wt:700});
W.c5b=ck(svg,390,116,180,56,"[3] 2026: 25 days",{fs:12,fill:"#fff",stroke:EDGE,dash:1,tc:MUTE});W.c5bt=txt(svg,480,192,"not retrieved",{fs:12,fill:MUTE,a:"middle",wt:700});
W.a5c=arrow(svg,200,200,200,242);
W.ans5=pill(svg,"20 days a year [2]",{fs:15,icon:"circle-check",fill:"#fde68a",stroke:ORG});S(W.ans5,{x:200,y:268});
W.v1=okp("citation is valid",140,326,13);W.v2=nop("answer is wrong",360,326,13);
W.n5=txt(svg,300,390,"Grounded means faithful to the context, not correct.",{fs:13,fill:MUTE,a:"middle"});W.n5b=txt(svg,300,412,"Outdated chunks give cited, wrong answers.",{fs:13,fill:MUTE,a:"middle"});W.n5c=txt(svg,300,434,"Fixing that is covered in Keeping the index fresh.",{fs:13,fill:MUTE,a:"middle"});
/* 6 recap */
W.rc=[["Answer only from the context","book-open"],["Allow 'I don't know'","circle-help"],["Cite each claim with a marker","file-text"],["Check the citations","shield-check"]].map((r,i)=>{const g=mk("g",{},svg);const y=30+i*58;mk("rect",{x:70,y,width:460,height:46,rx:10,fill:GREENBG,stroke:GOOD,"stroke-width":1.6},g);const e=iconEl(r[1],20);e.setAttribute("x",86);e.setAttribute("y",y+13);e.setAttribute("color",GOOD);g.appendChild(e);txt(g,120,y+29,r[0],{fs:14,wt:700});return g});
W.rq=ck(svg,70,280,460,40,"How many vacation days do new employees get?",{fs:12.5,fill:AMBER,stroke:ORG});
W.rar=arrow(svg,300,322,300,350);
W.rans=ck(svg,70,354,460,50,"25 days a year [1]  (HR Handbook, page 4)",{fill:GB,stroke:GOOD,fs:13.5});
W.rn=txt(svg,300,448,"A short, sourced answer the reader can verify,",{fs:13,fill:MUTE,a:"middle"});W.rn2=txt(svg,300,470,"instead of a confident guess.",{fs:13,fill:MUTE,a:"middle"});
hid(W.q,W.a0,W.m0,W.a0b,W.ans0,W.b0,W.b0b,W.hb,W.n0,W.n0b,W.pp,W.rows,W.a1,W.m1,W.a1b,W.ans1,W.n1,W.q2,W.ctx,W.ctx2,W.l,W.r,W.la,W.la2,W.ra,W.ra2,W.n2,W.n2b,W.n2c,W.ca,W.cm,W.ca2,W.src,W.sl,W.fl,W.fm,W.n3,W.n3b,W.ck,W.cr,W.n4,W.n4b,W.n4c,W.q5,W.a5,W.a5b,W.c5,W.c5t,W.c5b,W.c5bt,W.a5c,W.ans5,W.v1,W.v2,W.n5,W.n5b,W.n5c,W.rc,W.rq,W.rar,W.rans,W.rn,W.rn2);
}
const STEPS=[
tl=>{inn(tl,W.q,.3);inn(tl,W.a0,1.0);inn(tl,W.m0,1.3,{x:300,y0:136});inn(tl,W.a0b,2.2);inn(tl,W.ans0,2.6);inn(tl,W.b0,3.6,{x:170,y0:282});inn(tl,W.b0b,3.9,{x:410,y0:282});inn(tl,W.hb,4.8);inn(tl,W.n0,5.8);inn(tl,W.n0b,6.1)},
tl=>{out(tl,[W.q,W.a0,W.m0,W.a0b,W.ans0,W.b0,W.b0b,W.hb,W.n0,W.n0b],0,.4);tl.to(W.pp,{autoAlpha:1,duration:.5},.5);W.rows.forEach((g,i)=>inn(tl,g,1.0+i*.7));inn(tl,W.a1,4.0);inn(tl,W.m1,4.3,{x:300,y0:356});inn(tl,W.a1b,5.0);inn(tl,W.ans1,5.4,{x:300,y0:432});inn(tl,W.n1,6.4)},
tl=>{out(tl,[W.pp,W.rows,W.a1,W.m1,W.a1b,W.ans1,W.n1].flat(),0,.4);inn(tl,W.q2,.6);inn(tl,W.ctx,1.2);inn(tl,W.ctx2,1.5);tl.to(W.l,{autoAlpha:1,duration:.5},2.4);tl.to(W.r,{autoAlpha:1,duration:.5},2.4);inn(tl,W.la,3.2);inn(tl,W.la2,3.8);inn(tl,W.ra,4.4);inn(tl,W.ra2,5.0);inn(tl,W.n2,5.8);inn(tl,W.n2b,6.1);inn(tl,W.n2c,6.4)},
tl=>{out(tl,[W.q2,W.ctx,W.ctx2,W.l,W.r,W.la,W.la2,W.ra,W.ra2,W.n2,W.n2b,W.n2c],0,.4);inn(tl,W.ca,.6);inn(tl,W.cm,1.4,{x:512,y0:51});inn(tl,W.ca2,2.2);tl.to(W.src,{autoAlpha:1,duration:.5},2.8);W.sl.forEach((t,i)=>inn(tl,t,3.2+i*.4));inn(tl,W.fl,4.8);W.fm.forEach((p,i)=>inn(tl,p,5.0+i*.2,{x:[110,300,490][i],y0:362}));inn(tl,W.n3,5.9);inn(tl,W.n3b,6.2)},
tl=>{out(tl,[W.ca,W.cm,W.ca2,W.src,W.sl,W.fl,W.fm,W.n3,W.n3b].flat(),0,.4);tl.to(W.ck,{autoAlpha:1,duration:.5},.5);W.cr.forEach((g,i)=>inn(tl,g,1.2+i*1.1));inn(tl,W.n4,4.8);inn(tl,W.n4b,5.2);inn(tl,W.n4c,5.6)},
tl=>{out(tl,[W.ck,W.cr,W.n4,W.n4b,W.n4c].flat(),0,.4);inn(tl,W.q5,.6);inn(tl,W.a5,1.2);inn(tl,W.a5b,1.2);inn(tl,W.c5,1.6);inn(tl,W.c5t,1.9);inn(tl,W.c5b,1.9);inn(tl,W.c5bt,2.2);inn(tl,W.a5c,3.0);inn(tl,W.ans5,3.4,{x:200,y0:268});inn(tl,W.v1,4.4,{x:140,y0:326});inn(tl,W.v2,5.0,{x:360,y0:326});inn(tl,W.n5,5.8);inn(tl,W.n5b,6.1);inn(tl,W.n5c,6.4)},
tl=>{out(tl,[W.q5,W.a5,W.a5b,W.c5,W.c5t,W.c5b,W.c5bt,W.a5c,W.ans5,W.v1,W.v2,W.n5,W.n5b,W.n5c],0,.4);W.rc.forEach((g,i)=>inn(tl,g,.6+i*.6));inn(tl,W.rq,3.4);inn(tl,W.rar,4.0);inn(tl,W.rans,4.4);inn(tl,W.rn,5.4);inn(tl,W.rn2,5.7)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What does a model do with no documents?",h:"It answers from memory, with no source",b:`<p>An employee asks <b>"How many vacation days do new employees get?"</b>. The model has never seen the company handbook.</p><p>It gives a smooth answer, 15 days, with nothing to check it against. The handbook says 25.</p>`,k:"A model without your documents guesses, and sounds sure.",f:"The handbook and the numbers are made up for this lesson."},
{t:"Only context",tag:"STEP 1",q:"How do we make it use the retrieved chunks?",h:"Tell it to answer only from the context",b:`<p>The prompt now holds a rule, the retrieved chunks (the <b>context</b>), and the question. The rule says: answer only from this context.</p><p>This is called <b>grounding</b>: the answer is anchored to text you gave it. The model now says 25 days.</p>`,k:"Grounding = answer from the supplied text, not from memory."},
{t:"I don't know",tag:"STEP 2",q:"What if the context has no answer?",h:"Let it say 'I don't know'",b:`<p>Ask "Can I carry unused days over?" when no chunk covers it. A model that must always answer will invent something.</p><p>Add to the rule that "I don't know" is allowed. The honest answer is easier to fix than an invented one.</p>`,k:"Make 'I don't know' a valid answer.",f:"Outputs shown are examples. Real models can still guess sometimes, so test this."},
{t:"Citations",tag:"STEP 3",q:"How can the reader trust the answer?",h:"Cite the chunk behind each claim",b:`<p>Number the chunks in the prompt and ask the model to put the number after each claim, like <b>[1]</b>.</p><p>The system looks up chunk 1 and shows its stored source and page. The reader can open the handbook and check.</p>`,k:"A citation is a marker that points to a chunk with a known source.",f:"What to store per chunk (source, page, version) is covered in the earlier lesson of this chapter."},
{t:"Check",tag:"STEP 4",q:"Can the citations themselves be wrong?",h:"Check every citation",b:`<p>Yes. A model can cite a number that was never given, or a chunk that does not say what it claims.</p><p>So check two things: does the cited chunk exist in what we sent, and does it support the claim?</p>`,k:"Never trust a citation just because it is there.",f:"The claims in this check are made-up examples."},
{t:"Wrong chunk",tag:"STEP 5",q:"Is a cited answer always right?",h:"Grounded is not the same as correct",b:`<p>Say retrieval returned an old 2022 handbook chunk instead of the 2026 one. The model answers 20 days and cites it correctly.</p><p>The citation is valid, and the answer is wrong. The fault is in the data, not the prompt.</p>`,k:"Grounding makes the model faithful to the context. Right context is a retrieval job."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did we fix the vacation question?",h:"A short answer with a source",b:`<p>We told the model to use only the context, allowed "I don't know", asked for a citation and checked it.</p><p>The employee now reads "25 days a year [1]" and can open the page to verify.</p>`,k:"Context only, honest gaps, citations, checks."}];
const LEARN=["Why a bare model guesses","What grounding is","Allowing 'I don't know'","How citations work","Checking citations","Grounded is not always correct"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The retrieved chunk was out of date, so the answer is faithful but wrong",1,"Right. Grounding checks the answer against the context, not the context against reality."],["The model ignored the citation rule",0,"No. It cited chunk [2] correctly; the chunk itself was old."],["The model needs a larger context window",0,"No. Size is not the problem; the wrong version of the document was retrieved."]];

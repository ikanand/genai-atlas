/* Running example: the support bot team has 15 real questions and needs about 200. Counts are examples. */
const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
function buildWorld(){resetWorld();
/* step 0 */
W.tg=mk("g",{},svg);box(W.tg,40,100,520,190);txt(W.tg,60,130,"Test questions we have (example)",{fs:12,fill:MUTE,wt:600});
txt(W.tg,60,175,"Real questions",{fs:15,wt:700});mk("rect",{x:60,y:190,width:480,height:22,rx:6,fill:"#e8dfd2"},W.tg);W.tgf=mk("rect",{x:60,y:190,width:0,height:22,rx:6,fill:"#6aa5d6"},W.tg);W.tgn=txt(W.tg,540,175,"0",{fs:20,wt:700,a:"end"});
txt(W.tg,60,250,"Needed for a stable pass rate: about 200",{fs:13.5,fill:MUTE});
W.g0=pill(svg,"and none about damaged items",{fs:14,icon:"triangle-alert",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.g0,{x:300,y:350});
W.g0b=txt(svg,300,410,"Writing 185 more by hand is slow. Could a model help?",{fs:13.5,fill:MUTE,a:"middle"});
/* step 1 generate */
W.doc=panel(svg,30,110,200,200,"Policy text","file-text");["Refunds are allowed","within 30 days of","delivery. The item","must be unused.","Damaged items can","be replaced."].forEach((s,i)=>txt(W.doc,46,162+i*24,s,{fs:13}));
W.llm=pill(svg,"LLM",{fs:18,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.llm,{x:300,y:210});
W.out1=panel(svg,370,110,200,200,"New test case","file-question",{head:"#cfe5b4"});txt(W.out1,386,162,"Question",{fs:12,fill:MUTE,wt:600});txt(W.out1,386,184,"Can I return an",{fs:13,wt:600});txt(W.out1,386,204,"opened item?",{fs:13,wt:600});txt(W.out1,386,242,"Expected answer",{fs:12,fill:MUTE,wt:600});txt(W.out1,386,264,"No, it must be",{fs:13,wt:600});txt(W.out1,386,284,"unused.",{fs:13,wt:600});
W.ga=arrow(svg,232,210,262,210);W.gb=arrow(svg,338,210,366,210);
W.pr=mk("g",{},svg);box(W.pr,40,350,520,100,{flat:1});txt(W.pr,60,378,"Instruction to the model (example)",{fs:12,fill:MUTE,wt:600});txt(W.pr,60,406,"Write 5 questions a customer might ask about this text,",{fs:13});txt(W.pr,60,428,"messy like real ones, each with an answer from the text.",{fs:13});
/* step 2 filter */
W.ft=panel(svg,30,90,540,340,"Generated candidates","filter");
const FT=[["What is the refund window?","keep","check",GOOD],["How long do I have for a refund?","duplicate of 1","x",BAD],["Who founded the company?","not in the policy","x",BAD],["Can I return a used item?","keep","check",GOOD],["Refunds take 90 days, right?","wrong answer","x",BAD],["refund?? its broken","keep","check",GOOD]];
W.fr=FT.map((r,i)=>{const g=mk("g",{},svg),y=145+i*46;mk("rect",{x:42,y,width:516,height:38,rx:6,fill:r[1]==="keep"?"#e6f1dc":"#f6c9c4"},g);txt(g,54,y+24,r[0],{fs:13,wt:600});txt(g,370,y+24,r[1],{fs:12.5,fill:r[1]==="keep"?"#2c4a17":BAD,wt:600});ic(g,r[2],538,y+19,16,r[3]);return g});
W.fn=txt(svg,300,470,"Drop duplicates and unanswerable ones. Check every answer against the policy.",{fs:13,fill:MUTE,a:"middle"});W.fn2=txt(svg,300,494,"A person reviews the answers: wrong expected answers poison the test.",{fs:13,fill:MUTE,a:"middle"});
/* step 3 coverage */
W.cv=panel(svg,30,90,540,280,"Cases per topic (example)","layout-grid");
const CV=[["Refunds",8,52],["Shipping",5,45],["Account",2,48],["Damaged item",0,40]];
W.cb=CV.map((c,i)=>{const y=162+i*48;txt(W.cv,50,y,c[0],{fs:14,wt:700});mk("rect",{x:190,y:y-16,width:300,height:20,rx:6,fill:"#e8dfd2"},W.cv);const a=mk("rect",{x:190,y:y-16,width:0,height:20,rx:6,fill:"#6aa5d6"},W.cv);const b=mk("rect",{x:190,y:y-16,width:0,height:20,rx:6,fill:"#e0b052"},W.cv);const t=txt(W.cv,550,y,"0",{fs:15,wt:700,a:"end"});return{a,b,t,r:c[1],s:c[2]}});
W.lg1=mk("g",{},svg);mk("rect",{x:60,y:393,width:14,height:14,fill:"#6aa5d6"},W.lg1);txt(W.lg1,82,405,"real",{fs:13});mk("rect",{x:150,y:393,width:14,height:14,fill:"#e0b052"},W.lg1);txt(W.lg1,172,405,"written by the model",{fs:13});
W.cg=txt(svg,300,445,"Ask the model for the missing topics on purpose:",{fs:13.5,wt:700,a:"middle"});W.cg2=txt(svg,300,470,"40 damaged-item cases now exist where there were none.",{fs:13,fill:MUTE,a:"middle"});
/* step 4 bias */
W.b1=panel(svg,30,90,260,190,"Model-written","bot",{head:"#e4dcf7"});W.b2=panel(svg,310,90,260,190,"Real customers","users",{head:"#fde68a"});
["Could you tell me how to","request a refund for an","item I recently bought?"].forEach((s,i)=>txt(W.b1,46,152+i*26,s,{fs:13}));txt(W.b1,46,244,"polite, complete, similar",{fs:12.5,fill:MUTE});
["refund?? its broken","sent back no $$ yet","return after 40 days?"].forEach((s,i)=>txt(W.b2,326,152+i*26,s,{fs:13}));txt(W.b2,326,244,"short, messy, varied",{fs:12.5,fill:MUTE});
W.br=mk("g",{},svg);box(W.br,40,310,520,170,{flat:1});txt(W.br,60,338,"Guard against it",{fs:12,fill:MUTE,wt:600});["Keep real questions as the reference set","Mark every synthetic row as synthetic","Report real and synthetic scores separately","Ask for messy, short and varied styles"].forEach((s,i)=>{ic(W.br,"check",72,366+i*28,14,GOOD);txt(W.br,90,371+i*28,s,{fs:13.5,wt:600})});
/* step 5 recap */
W.rc=mk("g",{},svg);box(W.rc,40,100,520,150);txt(W.rc,60,130,"The test set now (example)",{fs:12,fill:MUTE,wt:600});
mk("rect",{x:60,y:160,width:480,height:30,rx:6,fill:"#e0b052"},W.rc);mk("rect",{x:60,y:160,width:36,height:30,rx:6,fill:"#6aa5d6"},W.rc);txt(W.rc,60,218,"15 real",{fs:13,wt:700,fill:"#2b5f94"});txt(W.rc,540,218,"185 written by the model, reviewed",{fs:13,wt:700,a:"end",fill:"#7a5410"});
W.rl=mk("g",{},svg);const RL=[["wand-sparkles","Generate from your own documents"],["filter","Filter, then review by a person"],["layout-grid","Fill the coverage gaps"],["scale","Watch for the model's own style"]];RL.forEach((r,i)=>{ic(W.rl,r[0],76,300+i*46,20,"#2b2621");txt(W.rl,104,305+i*46,r[1],{fs:14.5,wt:600})});
hid(W.tg,W.g0,W.g0b,W.doc,W.llm,W.out1,W.ga,W.gb,W.pr,W.ft,...W.fr,W.fn,W.fn2,W.cv,W.lg1,W.cg,W.cg2,W.b1,W.b2,W.br,W.rc,W.rl);
}
const STEPS=[
tl=>{tl.to(W.tg,{autoAlpha:1,duration:.5},.3);tl.to(W.tgf,{attr:{width:480*15/200},duration:.9,ease:"power2.out"},1.0);count(tl,W.tgn,0,15,1.0,.9,v=>Math.round(v));inn(tl,W.g0,3.2,{x:300,y0:350});inn(tl,W.g0b,4.4)},
tl=>{out(tl,[W.tg,W.g0,W.g0b],0,.4);tl.to(W.doc,{autoAlpha:1,duration:.5},.6);inn(tl,W.llm,1.4,{x:300,y0:210});tl.to(W.ga,{autoAlpha:1,duration:.4},2.2);tl.to(W.gb,{autoAlpha:1,duration:.4},2.8);tl.to(W.out1,{autoAlpha:1,duration:.5},3.2);inn(tl,W.pr,4.4)},
tl=>{out(tl,[W.doc,W.llm,W.out1,W.ga,W.gb,W.pr],0,.4);tl.to(W.ft,{autoAlpha:1,duration:.5},.6);W.fr.forEach((g,i)=>inn(tl,g,1.0+i*.6));inn(tl,W.fn,4.8);inn(tl,W.fn2,5.4)},
tl=>{out(tl,[W.ft,...W.fr,W.fn,W.fn2],0,.4);tl.to(W.cv,{autoAlpha:1,duration:.5},.6);W.cb.forEach((c,i)=>{const at=1.2+i*.7,tot=60;tl.to(c.a,{attr:{width:300*c.r/tot},duration:.6,ease:"power2.out"},at);tl.set(c.b,{attr:{x:190+300*c.r/tot}},at);tl.to(c.b,{attr:{width:300*c.s/tot},duration:.6,ease:"power2.out"},at+.5);count(tl,c.t,0,c.r+c.s,at,1.0,v=>Math.round(v))});tl.to(W.lg1,{autoAlpha:1,duration:.4},4.2);inn(tl,W.cg,4.8);inn(tl,W.cg2,5.4)},
tl=>{out(tl,[W.cv,W.lg1,W.cg,W.cg2],0,.4);inn(tl,W.b1,.6);inn(tl,W.b2,1.6);inn(tl,W.br,3.0)},
tl=>{out(tl,[W.b1,W.b2,W.br],0,.4);tl.to(W.rc,{autoAlpha:1,duration:.5},.6);tl.to(W.rl,{autoAlpha:1,duration:.5},1.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if we do not have enough test questions?",h:"15 real questions is too few",b:`<p>The support team has only 15 real test questions. A pass rate on 15 questions can move a lot from luck, and nothing covers damaged items.</p><p>Writing 185 more by hand is slow.</p>`,k:"A small test set gives noisy scores and leaves gaps.",f:"Counts are examples."},
{t:"Generate",tag:"STEP 1",q:"Can a model write test questions for us?",h:"Generate questions from your own documents",b:`<p>Give a model a piece of the policy text and ask for questions a customer might ask, each with an answer taken from the text.</p><p>Data written by a model like this is called <b>synthetic</b>.</p>`,k:"A model can turn your documents into test cases in minutes.",f:"The same idea, models writing their own training examples, is used in Self-Instruct. For training data see the Synthetic data lesson in Fine-tuning."},
{t:"Filter",tag:"STEP 2",q:"Can we trust everything it writes?",h:"Filter and review every case",b:`<p>Some generated cases are duplicates, some ask about things the policy never says, and some have a wrong expected answer.</p><p>Remove those, then have a person check the answers against the policy. A wrong expected answer makes a good bot look bad.</p>`,k:"Generated cases are drafts. Filter, then review.",f:"Rows are examples."},
{t:"Gaps",tag:"STEP 3",q:"What else does the model help with?",h:"Fill the coverage gaps",b:`<p>Compare the topics of your real questions with the policy. Damaged items have no real cases, so ask the model for questions on exactly that topic.</p><p>Now 200 cases cover all four topics.</p>`,k:"Use synthetic cases to cover what real data misses.",f:"Counts are examples."},
{t:"Bias",tag:"STEP 4",q:"What could go wrong?",h:"Watch for bias",b:`<p>Questions written by a model tend to be polite, complete and alike. Real customers write short, messy messages.</p><p>So keep real questions as the reference, label synthetic rows as synthetic and report their scores separately.</p>`,k:"Synthetic data sounds like the model that wrote it, not like your users.",f:"If the same model writes the questions and answers them, scores may look better than they should."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did we get 200 cases?",h:"15 real plus 185 reviewed synthetic cases",b:`<p>We generated cases from the policy, filtered and reviewed them, filled the damaged-item gap and kept real questions as the reference.</p><p>The pass rate now rests on 200 cases instead of 15.</p>`,k:"Generate, filter, review, fill gaps, keep real data as the anchor.",f:"Numbers are examples."}];
const LEARN=["Why a small test set is a problem","How a model generates test cases","Why generated cases need review","How to fill coverage gaps","What bias synthetic data brings"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Generate cases from your documents, filter and review them, and keep real questions as the anchor",1,"Right. Synthetic cases extend the set but do not replace real ones."],["Let the model write the questions and trust them as they are",0,"No. Duplicates and wrong expected answers need to be removed."],["Use only synthetic cases because they are cheaper",0,"No. They sound like a model, not like your users."]];

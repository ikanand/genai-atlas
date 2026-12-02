/* Running example: "A pair of shoes costs $45. Sam buys 3 pairs and uses a $20 coupon. How much does Sam pay?" Correct: 3 x 45 = 135, minus 20 = 115. The wrong direct answer ($105) and token counts are examples. */
const reg=[];const G=()=>{const g=mk("g",{},svg);reg.push(g);return g};
const ok=(g,t,x,y,f=13)=>{const p=pill(g,t,{fs:f,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(p,{x,y});return p};
const no=(g,t,x,y,f=13)=>{const p=pill(g,t,{fs:f,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(p,{x,y});return p};
const note=(g,lines,y)=>lines.forEach((s,i)=>txt(g,300,y+i*22,s,{fs:13.5,fill:MUTE,a:"middle"}));
const llm=(g,y)=>{const m=pill(g,"LLM",{fs:16,w:50,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(m,{x:300,y})};
function block(g,x,y,w,t,f,s){mk("rect",{x,y,width:w,height:40,rx:8,fill:f,stroke:s||EDGE,"stroke-width":s?2.4:1.6},g);txt(g,x+w/2,y+25,t,{fs:12.5,wt:700,a:"middle"})}
function buildWorld(){resetWorld();reg.length=0;
W.q=G();box(W.q,40,40,520,84,{flat:true});txt(W.q,56,62,"QUESTION",{fs:12,fill:MUTE,wt:700});txt(W.q,56,88,"A pair of shoes costs $45. Sam buys 3 pairs and",{fs:14});txt(W.q,56,110,"uses a $20 coupon. How much does Sam pay?",{fs:14});
/* step 0 */
W.a0=G();arrow(W.a0,300,132,300,160);W.m0=G();llm(W.m0,178);W.a0b=G();arrow(W.a0b,300,196,300,222);
W.r0=G();box(W.r0,40,228,520,56,{flat:true});txt(W.r0,56,262,"Answer: $105",{fs:20,wt:700});
W.x0=G();no(W.x0,"wrong: the right answer is $115",300,324);W.x0b=G();no(W.x0b,"no working shown",300,366);
W.n0=G();note(W.n0,["The model starts writing the answer at once,","one token at a time, with no room to work."],414);
/* step 1 */
W.ins=G();box(W.ins,40,132,520,40,{fill:"#fde68a",flat:true,stroke:"#b4561c"});txt(W.ins,56,158,"Think step by step, then give the final answer.",{fs:14,wt:600});
W.a1=G();arrow(W.a1,300,178,300,202);W.m1=G();llm(W.m1,220);W.a1b=G();arrow(W.a1b,300,238,300,262);
W.r1=G();box(W.r1,40,266,520,98,{fill:"#e6f1dc",stroke:GOOD,flat:true});
W.r1l=["Step 1: 3 pairs cost 3 x $45 = $135.","Step 2: take off the coupon: $135 - $20 = $115.","Final answer: $115"].map((s,i)=>{const t=txt(W.r1,56,294+i*26,s,{fs:14,wt:i==2?700:500});return t});
W.ok1=G();ok(W.ok1,"correct: $115",300,398);
W.n1=G();note(W.n1,["The model writes its working first,","then the answer."],440);
/* step 2: two ways */
const pc=(x,title,icon,head,chip,lines,last)=>{const g=G();panel(g,x,60,250,260,title,icon,{head});box(g,x+12,110,226,56,{fill:"#fde68a",flat:true,rx:8,stroke:"#b4561c"});chip.forEach((s,i)=>txt(g,x+22,134+i*20,s,{fs:12.5,wt:600}));lines.forEach((s,i)=>txt(g,x+16,198+i*24,s,{fs:12.5}));txt(g,x+16,300,last,{fs:12.5,wt:700,fill:GOOD});return g};
W.w1=pc(40,"Ask for steps","message-square","#dbe7ff",["Think step by step."],["Easy: one added sentence.","No examples needed.","Zero-shot (no examples)."],"zero-shot CoT");
W.w2=pc(310,"Show the working","book-open","#e6f1dc",["Example: 2 pairs at $5,","minus $3 coupon = $7."],["Examples whose answers","contain the working.","You control the style."],"few-shot CoT");
W.wn=G();note(W.wn,["Both ask for the working before the answer.","CoT is short for chain-of-thought."],370);
/* step 3: why */
W.y1=G();txt(W.y1,40,70,"Writing step 2: the model reads",{fs:13,wt:700});block(W.y1,40,82,100,"Question","#fde68a");block(W.y1,148,82,80,"Step 1","#dbe7ff");arrow(W.y1,236,102,266,102);block(W.y1,274,82,90,"Step 2","#cfe5b4",GOOD);
W.y2=G();txt(W.y2,40,170,"Writing the answer: the model reads",{fs:13,wt:700});block(W.y2,40,182,100,"Question","#fde68a");block(W.y2,148,182,80,"Step 1","#dbe7ff");block(W.y2,236,182,80,"Step 2","#dbe7ff");arrow(W.y2,324,202,354,202);block(W.y2,362,182,90,"Answer","#cfe5b4",GOOD);
W.y3=G();txt(W.y3,40,270,"Without steps: the model reads",{fs:13,wt:700});block(W.y3,40,282,100,"Question","#fde68a");arrow(W.y3,148,302,178,302);block(W.y3,186,282,90,"Answer","#fde9d6",BAD);txt(W.y3,296,308,"whole sum in one jump",{fs:13,fill:BAD,wt:600});
W.yn=G();note(W.yn,["Each new piece is written after reading all text so far.","Written steps join that text: the model's working space."],380);
/* step 4: when it helps */
W.t=G();panel(W.t,40,40,520,222,"Does it help?","list-checks");
const TB=[["Multi-step arithmetic","helps",1],["Logic and planning puzzles","helps",1],["Simple lookup, like a capital city","not needed",0],["Short rewrite or tagging","often not needed",0]];
W.tr=TB.map((r,i)=>{const g=G();const y=104+i*40;txt(g,58,y+5,r[0],{fs:13.5});const p=pill(g,r[1],{fs:12.5,icon:r[2]?"check":"minus",fill:r[2]?"#cfe5b4":"#ece4d8",stroke:r[2]?GOOD:MUTE,tc:r[2]?"#2c4a17":TXT,ic:r[2]?GOOD:MUTE,w:150});S(p,{x:468,y:y});return g});
W.cost=G();panel(W.cost,40,282,520,130,"Words written (example tokens)","coins");
W.cb=[["answer only",6],["with steps",48]].map((r,i)=>{const g=G();const y=346+i*34;txt(g,58,y+5,r[0],{fs:13.5,wt:700});mk("rect",{x:190,y:y-10,width:290,height:22,rx:6,fill:"#e8dfd2"},g);const f=mk("rect",{x:190,y:y-10,width:0,height:22,rx:6,fill:i?"#e0b052":"#6aa5d6"},g);const t=txt(g,540,y+6,"0",{fs:15,wt:700,a:"end"});return{g,f,t,v:r[1]}});
W.cn=G();note(W.cn,["More words written means more time and more cost."],446);
/* step 5: reasoning models */
const lane=(y,title,icon,head,items)=>{const g=G();panel(g,40,y,520,150,title,icon,{head});items.forEach(it=>{const p=pill(g,it[0],{fs:12.5,fill:it[2]||PAPER,tc:it[3]||TXT,stroke:EDGE});S(p,{x:it[1],y:y+95})});return g};
W.l1=lane(50,"Standard model","brain","#dbe7ff",[["you ask for steps",135],["steps appear in reply",338],["answer",494]]);
[[214,244],[432,456]].forEach(a=>arrow(W.l1,a[0],145,a[1],145));
W.l2=lane(230,"Reasoning model","sparkles","#e4dcf7",[["you just ask",116],["hidden thinking tokens",304,DARK,"#fffaf3"],["answer",470]]);
[[176,204],[402,430]].forEach(a=>arrow(W.l2,a[0],325,a[1],325));
W.ln=G();note(W.ln,["A reasoning model (covered in Reasoning models) thinks first on its own.","Its thinking tokens are usually billed as output, so check your provider.","Then asking for steps is often unnecessary: follow its guidance."],416);
/* step 6 */
W.tip=G();const tp=pill(W.tip,"ask for a final answer line, so code can find it",{fs:13,icon:"code",fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"});S(tp,{x:300,y:440});
W.n6=G();note(W.n6,["Steps can still contain mistakes,","so check the final answer."],484);
hid(reg);
}
const ALL1=()=>[W.q,W.ins,W.a1,W.m1,W.a1b,W.r1,W.ok1];
const STEPS=[
tl=>{inn(tl,W.q,.2);tl.to(W.a0,{autoAlpha:1,duration:.4},1.2);tl.to(W.m0,{autoAlpha:1,duration:.4},1.6);tl.to(W.a0b,{autoAlpha:1,duration:.4},2.2);inn(tl,W.r0,2.8);inn(tl,W.x0,4.4,{x:0,y0:0});inn(tl,W.x0b,5.0,{x:0,y0:0});inn(tl,W.n0,5.8)},
tl=>{out(tl,[W.a0,W.m0,W.a0b,W.r0,W.x0,W.x0b,W.n0],0);inn(tl,W.ins,.6);tl.to(W.a1,{autoAlpha:1,duration:.4},1.4);tl.to(W.m1,{autoAlpha:1,duration:.4},1.7);tl.to(W.a1b,{autoAlpha:1,duration:.4},2.2);tl.to(W.r1,{autoAlpha:1,duration:.4},2.6);tl.set(W.r1l,{autoAlpha:0},0);W.r1l.forEach((t,i)=>tl.to(t,{autoAlpha:1,duration:.4},3.0+i*.9));inn(tl,W.ok1,5.8,{x:0,y0:0});inn(tl,W.n1,6.4)},
tl=>{out(tl,[...ALL1(),W.n1],0);inn(tl,W.w1,.6);inn(tl,W.w2,1.8);inn(tl,W.wn,3.4)},
tl=>{out(tl,[W.w1,W.w2,W.wn],0);inn(tl,W.y1,.6);inn(tl,W.y2,2.4);inn(tl,W.y3,4.2);inn(tl,W.yn,5.6)},
tl=>{out(tl,[W.y1,W.y2,W.y3,W.yn],0);inn(tl,W.t,.5);W.tr.forEach((g,i)=>inn(tl,g,1.0+i*.6));inn(tl,W.cost,3.6);W.cb.forEach((r,i)=>{const at=4.2+i*.8;tl.to(r.g,{autoAlpha:1,duration:.4},at);tl.to(r.f,{attr:{width:290*r.v/48},duration:.7,ease:"power2.out"},at);count(tl,r.t,0,r.v,at,.7,v=>Math.round(v))});inn(tl,W.cn,6.2)},
tl=>{out(tl,[W.t,...W.tr.map(r=>r),W.cost,...W.cb.map(r=>r.g),W.cn],0);inn(tl,W.l1,.6);inn(tl,W.l2,2.0);inn(tl,W.ln,3.6)},
tl=>{out(tl,[W.l1,W.l2,W.ln],0);tl.to([W.q,W.ins,W.a1,W.m1,W.a1b,W.r1,W.ok1],{autoAlpha:1,duration:.5},.5);tl.to(W.r1l,{autoAlpha:1,duration:0},.5);inn(tl,W.tip,2.0,{x:0,y0:0});inn(tl,W.n6,3.0)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the model get a simple sum wrong?",h:"It blurts out the answer",b:`<p>We ask: <b>"A pair of shoes costs $45. Sam buys 3 pairs and uses a $20 coupon. How much does Sam pay?"</b></p><p>The model starts writing the answer at once, one token at a time (covered in How an LLM generates text). Here it writes $105. The right answer is $115.</p>`,k:"A model that answers first has no room to work the problem out.",f:"The wrong answer is an illustration. Whether a model slips on a sum like this depends on the model."},
{t:"Think step by step",tag:"STEP 1",q:"How do we make it work the problem out?",h:"Ask for the working first",b:`<p>Add one instruction: <b>"Think step by step, then give the final answer."</b> This is <b>chain-of-thought</b> prompting: the model writes its reasoning before the answer.</p><p>Now it writes 3 x $45 = $135, then $135 - $20 = $115, and ends with the right answer.</p>`,k:"Chain-of-thought: ask for the reasoning, then the answer."},
{t:"Two ways",tag:"STEP 2",q:"Is there more than one way to ask?",h:"An instruction, or a worked example",b:`<p>You can just add the sentence, which needs no examples. Or you can use few-shot examples (covered in Few-shot examples) whose answers include the working.</p><p>The examples give more control over how the reasoning is written.</p>`,k:"Ask for steps, or show steps in your examples.",f:"Wei et al. (2022) used examples with reasoning. Kojima et al. (2022) showed that the plain sentence also works."},
{t:"Why it works",tag:"STEP 3",q:"Why would writing steps change the answer?",h:"Steps become part of the text it reads",b:`<p>The model writes one piece at a time, each after reading all the text before it. Without steps, the answer must come in one jump from the question.</p><p>With steps, each new piece can use the earlier pieces. The written steps are the model's working space.</p>`,k:"The model can only use what is written, so writing steps gives it more to use."},
{t:"When it helps",tag:"STEP 4",q:"Should we use it everywhere?",h:"Use it for multi-step problems",b:`<p>It helps on tasks with several steps, such as arithmetic, logic and planning. A simple lookup does not need it.</p><p>The cost: more words written, so slower and more expensive (output tokens cost more, covered in Token).</p>`,k:"Use it when the task needs several steps, not for simple lookups.",f:"The token counts are examples. In the original paper the gains appeared with large models."},
{t:"Built in",tag:"STEP 5",q:"Do newer models need us to ask?",h:"Reasoning models do it themselves",b:`<p>A <b>reasoning model</b> thinks before it answers, without being asked. Its thinking tokens are usually billed as output tokens.</p><p>For these models, "think step by step" is often unnecessary. Follow your model's guidance.</p>`,k:"Standard model: you ask for steps. Reasoning model: it thinks on its own.",f:"Providers differ in whether the thinking is shown, summarised or hidden, and in how it is billed."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what changed for Sam's coupon sum?",h:"Same question, correct answer",b:`<p>With the instruction, the model worked out 3 x $45 = $135, then took off $20, and answered <b>$115</b>.</p><p>Ask for a final answer line so your code can find it. Steps can still contain mistakes, so check the result.</p>`,k:"Chain-of-thought: let the model write its working before the answer."}];
const LEARN=["What chain-of-thought is","Two ways to ask for it","Why written steps help","When it is worth the cost","How reasoning models differ"];
const LMAP=[0,1,2,3,4,5,5];
const MQ=[["Because the steps it writes become text it can read when it writes the answer",1,"Right. Each written step gives the next piece something to build on."],["Because the model secretly runs a calculator",0,"No. It only writes text; the steps give it more to work with."],["Because step by step answers are always shorter",0,"No. They are longer, which costs more time and tokens."]];
